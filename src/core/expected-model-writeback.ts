import { readChangeTasks } from './change-plan.js';
import { invalidUtf8Line } from './artifact-repair.js';
import { attachModelRepair, undecodableModelRepair } from './model/repair.js';
import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { compileChangeDelta } from './change-compiler.js';
import { editorSourceAddress, editorSourceText } from './editor-projection.js';
import type { DeltaEntry, Operation } from './model/delta.js';
import { renderFrontmatter, splitFrontmatter } from './model/frontmatter.js';
import { parseUnit, readDeltaFiles, undecodableUnit } from './model/parser.js';
import { serializeSection } from './model/serializer.js';
import { tagsEqual, type ElementDeclaration, type ModelDiagnostic, type ModelElement, type Section } from './model/types.js';
import { validateTaskStructure } from './parsers/task-structure.js';
import { canonicalJson } from './semantic-diff.js';
import { validateChangeRecords } from './validation/change-records.js';
import { Validator } from './validation/validator.js';
import { validateChangeName } from '../utils/change-utils.js';
import { getActiveChangeIds } from '../utils/item-discovery.js';
import { cliLiteral } from '../utils/cli-text.js';

function addWritebackUsage(diagnostics: readonly Pick<ModelDiagnostic, 'path' | 'repair'>[]) {
  for (const issue of diagnostics) {
    if (issue.path === 'stdin' && issue.repair) {
      issue.repair.agentPrompt += ' Submit the complete UTF-8 text via xirang delta writeback <change> --source <path> --json on stdin.';
    }
  }
}

export interface IgnoredEdit {
  /** `field` is an unsupported Declaration field; `source` is an edit to a whole non-Element source file. */
  scope: 'field' | 'source';
  name: string;
  reason: string;
}

export interface WritebackResult {
  source: string;
  changed: boolean;
  ignored: IgnoredEdit[];
}

const editableFields = new Set(['definition', 'tags', 'note']);
const ignoredField = (name: string): IgnoredEdit => ({
  scope: 'field', name, reason: 'Only `definition`, `tags`, `note` and Contract Sections are written back; the existing expected value was kept.',
});
const ignoredSource = (name: string, reason: string): IgnoredEdit => ({ scope: 'source', name, reason });

export class WritebackError extends Error {
  static invalidInput(message: string, diagnostics: ModelDiagnostic[]) {
    addWritebackUsage(diagnostics);
    return new WritebackError('INPUT_INVALID', message, diagnostics);
  }

  constructor(readonly code: string, message: string,
    readonly diagnostics: { message: string; code?: string; identity?: string }[] = [], readonly suggestion?: string) {
    super(message);
  }
}

function fail(code: string, message: string, diagnostics?: ConstructorParameters<typeof WritebackError>[2], suggestion?: string): never {
  throw new WritebackError(code, message, diagnostics, suggestion);
}

async function regularPath(root: string, target: string): Promise<void> {
  const relative = path.relative(root, target);
  if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    fail('WRITEBACK_SOURCE_INVALID', `Source path ${cliLiteral(target)} is outside the project root directory ${cliLiteral(root)}.`);
  }
  let current = root;
  for (const part of relative.split(path.sep)) {
    current = path.join(current, part);
    const stat = await fs.lstat(current);
    if (stat.isSymbolicLink()) fail('WRITEBACK_SOURCE_INVALID', `Source path ${cliLiteral(target)} passes through symbolic link ${cliLiteral(current)}.`);
  }
  if (!(await fs.lstat(target)).isFile()) fail('WRITEBACK_SOURCE_INVALID', `Source path ${cliLiteral(target)} is not a regular file.`);
}

function same(left: unknown, right: unknown): boolean {
  return canonicalJson(left) === canonicalJson(right);
}

function sectionEntries(base: Section[], target: Section[], host: string): DeltaEntry[] {
  const previous = new Map(base.map(section => [section.name, section]));
  const next = new Map(target.map(section => [section.name, section]));
  return [
    ...target.flatMap(section => {
      const before = previous.get(section.name);
      return before && same(before, section) ? [] : [{
        entity: 'section' as const, identity: `${host}#${section.name}`,
        operation: before ? 'MODIFIED' as const : 'ADDED' as const, target: section,
      }];
    }),
    ...base.filter(section => !next.has(section.name)).map(section => ({
      entity: 'section' as const, identity: `${host}#${section.name}`, operation: 'REMOVED' as const,
    })),
  ];
}

function declarationChanges(base: ElementDeclaration, target: ElementDeclaration) {
  return {
    ...(base.parent !== target.parent && { parent: target.parent }),
    ...(base.definition !== target.definition && { definition: target.definition }),
    ...(!tagsEqual(base.tags, target.tags) && { tags: target.tags ?? null }),
    ...(base.note !== target.note && { note: target.note ?? null }),
  };
}

function serializeDelta(element: ModelElement, entries: DeltaEntry[]): string {
  const declaration = entries.find(entry => entry.entity === 'element-declaration');
  const parts = [renderFrontmatter('element-declaration', {
    identity: element.declaration.identity,
    operation: declaration?.operation,
    ...(declaration?.target as Record<string, unknown> | undefined),
  }).trimEnd()];
  for (const operation of ['ADDED', 'MODIFIED', 'REMOVED'] as Operation[]) {
    const sections = entries.filter(entry => entry.entity === 'section' && entry.operation === operation);
    if (!sections.length) continue;
    parts.push(`## ${operation} Sections`);
    for (const entry of sections) {
      parts.push(operation === 'REMOVED' ? `### Section: ${entry.identity.slice(element.declaration.identity.length + 1)}`
        : serializeSection(entry.target as Section));
    }
  }
  return `${parts.join('\n\n')}\n`;
}

// The submitted header is editable. Only the selected Delta source determines the unit type.
function decodeInput(input: string | Buffer, entity: 'element-declaration' | 'relationship-kind'): string {
  if (typeof input === 'string') return input;
  const invalid = invalidUtf8Line(input);
  if (!invalid) return input.toString('utf8');
  const issue = undecodableUnit('stdin', invalid.line);
  issue.entity = entity;
  issue.repair = undecodableModelRepair(issue, false);
  throw WritebackError.invalidInput(issue.message, [issue]);
}

export async function writebackExpectedModel(
  projectRoot: string, change: string, source: string, submitted: string | Buffer,
  replace: typeof fs.rename = fs.rename,
): Promise<WritebackResult> {
  if (!validateChangeName(change).valid || change === 'archive') fail('CHANGE_NAME_INVALID', `Invalid active Change name ${cliLiteral(change)}.`);
  const root = path.resolve(projectRoot);
  if (!(await getActiveChangeIds(root)).includes(change)) fail('CHANGE_UNKNOWN', `Unknown active Change ${cliLiteral(change)}.`);
  const directory = path.join(root, '.xirang', 'changes', change);
  const target = path.resolve(directory, source);
  await regularPath(root, target);
  const relative = path.relative(directory, target);
  if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    fail('WRITEBACK_SOURCE_INVALID', `Source path ${cliLiteral(source)} is outside Change ${cliLiteral(change)}.`);
  }
  const sourcePath = relative.split(path.sep).join('/');
  const deltaReadDiagnostics: ModelDiagnostic[] = [];
  const files = await readDeltaFiles(directory, deltaReadDiagnostics);
  const current = await compileChangeDelta(root, change, { deltaFiles: files, deltaReadDiagnostics });
  if (!current.compiled.valid || !current.compiled.target) fail('CHANGE_INVALID', `Change ${cliLiteral(change)} is invalid.`, current.compiled.diagnostics);
  const selected = current.sources.find(item => item.path === sourcePath);
  if (!selected) fail('WRITEBACK_SOURCE_INVALID', `Path ${cliLiteral(source)} is not a Semantic Delta source file for Change ${cliLiteral(change)}.`,
    [], `Select a source file from the output of ${cliLiteral(`xirang show ${change} --editor --json`)}.`);
  const address = editorSourceAddress(selected.entities[0]);
  const { identity } = address;
  const text = decodeInput(submitted, address.partition === 'elements' ? 'element-declaration' : 'relationship-kind');
  if (address.partition === 'relationships') {
    const expectedText = editorSourceText(current.compiled.target, address);
    const ignored = text === expectedText ? [] : [ignoredSource(sourcePath, 'Only Element edits are written back.')];
    return { source: sourcePath, changed: false, ignored };
  }
  const expected = current.compiled.target.elements.find(element => element.declaration.identity === identity);
  if (!expected) {
    const ignored = text.trim() ? [ignoredSource(sourcePath, 'The Element is removed in the Expected Semantic Model.')] : [];
    return { source: sourcePath, changed: false, ignored };
  }
  const input = splitFrontmatter(text, 'stdin');
  if (!input.ok) {
    const issue: ModelDiagnostic = { level: 'error', code: input.code, message: input.message, path: 'stdin', entity: 'element-declaration' };
    attachModelRepair(issue, text, false);
    throw WritebackError.invalidInput(input.message, [issue]);
  }
  const existingFields = expected.declaration;
  const ignored = [...new Set([...Object.keys(input.data), ...Object.keys(existingFields)])]
    .filter(key => !editableFields.has(key) && !same(input.data[key], existingFields[key as keyof typeof existingFields])).map(ignoredField);
  const parsed = parseUnit('stdin', {
    identity, parent: existingFields.parent,
    ...Object.fromEntries(Object.entries(input.data).filter(([key]) => editableFields.has(key))),
  }, input.body, input.bodyStartLine);
  if (Array.isArray(parsed) || !parsed.element || parsed.diagnostics.some(item => item.level === 'error')) {
    const issues = Array.isArray(parsed) ? parsed : parsed.diagnostics;
    for (const issue of issues) {
      issue.entity = 'element-declaration';
      attachModelRepair(issue, text, false);
    }
    throw WritebackError.invalidInput('Cannot parse the submitted Expected Semantic Model source text.', issues);
  }
  const edited = parsed.element;
  // Equivalent tag edits keep the spelling and order already in the Expected Semantic Model.
  if (tagsEqual(existingFields.tags, edited.declaration.tags) && existingFields.tags !== undefined) {
    edited.declaration.tags = existingFields.tags;
  }
  if (same(edited, expected)) return { source: sourcePath, changed: false, ignored };
  const base = current.base.model.elements.find(element => element.declaration.identity === identity);
  const entries: DeltaEntry[] = [];
  const fields = base ? declarationChanges(base.declaration, edited.declaration) : edited.declaration;
  if (!base || Object.keys(fields).length) entries.push({
    entity: 'element-declaration', identity, operation: base ? 'MODIFIED' : 'ADDED', target: { identity, ...fields },
  });
  entries.push(...sectionEntries(base?.sections ?? [], edited.sections, identity));
  const entryKey = (entry: Pick<DeltaEntry, 'entity' | 'identity'>) => JSON.stringify([entry.entity, entry.identity]);
  const otherEntries = new Set(current.sources.filter(item => !item.navigationOnly && item.path !== sourcePath)
    .flatMap(item => item.entities.map(entryKey)));
  const existingEntries = new Map(current.delta.entries.map(entry => [entryKey(entry), entry]));
  const localEntries = entries.filter(entry => {
    const key = entryKey(entry);
    const existing = existingEntries.get(key);
    if (!otherEntries.has(key) || !existing) return true;
    return entry.entity === 'element-declaration' ? !same(expected.declaration, edited.declaration) : !same(existing, entry);
  });
  const content = serializeDelta(edited, localEntries);
  files.set(sourcePath, content);
  const { change: candidate, notation } = await new Validator().compileAndValidateDelta(root, change, {
    base: current.base, deltaFiles: files, editedElement: { identity, path: 'stdin', content: text, editableFields },
  });
  const tasks = await readChangeTasks(directory);
  const taskErrors = tasks === undefined ? [] : validateTaskStructure(tasks, candidate.taskSectionLookup()).issues
    .filter(issue => issue.level === 'error').map(issue => ({ ...issue, path: 'tasks.md' }));
  const recordIssues = candidate.compiled.valid && candidate.compiled.target
    ? (await validateChangeRecords(root, change, candidate.compiled.target)).issues : [];
  if (!candidate.compiled.valid || !notation.valid || taskErrors.length || recordIssues.length) {
    addWritebackUsage(candidate.compiled.diagnostics);
    fail('WRITEBACK_TARGET_INVALID', `Cannot write back edits that make Change ${cliLiteral(change)} invalid.`,
      [...candidate.compiled.diagnostics, ...notation.issues, ...taskErrors, ...recordIssues]);
  }
  const roundTrip = candidate.compiled.target?.elements.find(element => element.declaration.identity === identity);
  if (!roundTrip || Object.keys(declarationChanges(roundTrip.declaration, edited.declaration)).length || !same(roundTrip.sections, edited.sections)) {
    fail('WRITEBACK_TARGET_INVALID', `Cannot write back edits to Element ${cliLiteral(identity)}.`, [{ code: 'DELTA_ROUNDTRIP_MISMATCH', identity,
      message: `The proposed Semantic Delta does not reproduce the submitted content and Section order for Element ${cliLiteral(identity)}.` }]);
  }
  const temporary = path.join(path.dirname(target), `.${path.basename(target)}.${randomUUID()}.tmp`);
  try {
    await fs.writeFile(temporary, content, { encoding: 'utf8', flag: 'wx' });
    await replace(temporary, target);
  } finally {
    await fs.rm(temporary, { force: true });
  }
  return { source: sourcePath, changed: true, ignored };
}
