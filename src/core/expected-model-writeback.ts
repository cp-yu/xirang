import { readChangeTasks } from './change-plan.js';
import { invalidUtf8Line } from './artifact-repair.js';
import { attachModelRepair, undecodableModelRepair } from './model/repair.js';
import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { compileChangeDelta } from './change-compiler.js';
import type { DeltaEntityType, DeltaEntry, Operation } from './model/delta.js';
import { renderFrontmatter, splitFrontmatter } from './model/frontmatter.js';
import { parseUnit, readDeltaFiles, undecodableUnit } from './model/parser.js';
import { serializeContract, serializeSemanticModel } from './model/serializer.js';
import { relationshipFromIdentity, type ModelDiagnostic, type ModelElement, type Section } from './model/types.js';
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

const ignoredField = (name: string): IgnoredEdit => ({
  scope: 'field', name, reason: 'Only the `definition` field and Contract Sections are written back; the existing expected value was kept.',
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

function serializeDelta(element: ModelElement, entries: DeltaEntry[], base?: ModelElement): string {
  const declaration = entries.find(entry => entry.entity === 'element-declaration');
  const parts = [renderFrontmatter('element-declaration', {
    identity: element.declaration.identity,
    operation: declaration?.operation,
    ...(declaration && Object.fromEntries(Object.entries(element.declaration).filter(([key, value]) =>
      !base || value !== base.declaration[key as keyof ModelElement['declaration']]))),
  }).trimEnd()];
  for (const operation of ['ADDED', 'MODIFIED', 'REMOVED'] as Operation[]) {
    const sections = entries.filter(entry => entry.entity === 'section' && entry.operation === operation);
    if (!sections.length) continue;
    parts.push(`## ${operation} Sections`);
    for (const entry of sections) {
      parts.push(operation === 'REMOVED' ? `### Section: ${entry.identity.slice(element.declaration.identity.length + 1)}`
        : serializeContract({ declaration: element.declaration, sections: [entry.target as Section] }).replace('## Contract\n\n', ''));
    }
  }
  return `${parts.join('\n\n')}\n`;
}

// The submitted header is editable. Only the selected Delta source determines the unit type.
function decodeInput(input: string | Buffer, entity: DeltaEntityType): string {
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
  const current = await compileChangeDelta(root, change);
  if (!current.compiled.valid || !current.compiled.target) fail('CHANGE_INVALID', `Change ${cliLiteral(change)} is invalid.`, current.compiled.diagnostics);
  const files = await readDeltaFiles(directory);
  const original = files.get(sourcePath);
  if (original === undefined) fail('WRITEBACK_SOURCE_INVALID', `Path ${cliLiteral(source)} is not a Semantic Delta source file for Change ${cliLiteral(change)}.`,
    [], `Select a source file from the output of ${cliLiteral(`xirang show ${change} --editor --json`)}.`);
  const unit = splitFrontmatter(original, sourcePath, null);
  const entities = current.sources.find(item => item.path === sourcePath)?.entities ?? [];
  const entity = entities[0]?.entity;
  const text = decodeInput(submitted, entity === 'section' || !entity ? 'element-declaration' : entity);
  if (!unit.ok || unit.data.entity !== 'element-declaration') {
    const projection = serializeSemanticModel(current.compiled.target);
    const paths = new Set(entities.map(item => {
      if (item.entity === 'relationship') return `relationships/${relationshipFromIdentity(item.identity).kind}.yaml`;
      if (item.entity === 'element-kind' || item.entity === 'relationship-kind') return `metamodel/${item.identity}.md`;
      return `elements/${item.identity.split('#')[0]}.md`;
    }));
    const expectedText = [...paths].map(file => projection.get(file)?.toString('utf8') ?? '').filter(Boolean).join('\n\n');
    const ignored = text === expectedText ? [] : [ignoredSource(sourcePath, 'Only Element edits are written back.')];
    return { source: sourcePath, changed: false, ignored };
  }
  const identity = String(unit.data.identity);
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
  const existingFields = { entity: 'element-declaration', ...expected.declaration };
  const ignored = [...new Set([...Object.keys(input.data), ...Object.keys(existingFields)])]
    .filter(key => key !== 'definition' && !same(input.data[key], existingFields[key as keyof typeof existingFields])).map(ignoredField);
  const parsed = parseUnit('stdin', { ...existingFields, definition: input.data.definition }, input.body, input.bodyStartLine);
  if (Array.isArray(parsed) || !parsed.element || parsed.diagnostics.some(item => item.level === 'error')) {
    const issues = Array.isArray(parsed) ? parsed : parsed.diagnostics;
    for (const issue of issues) {
      issue.entity = 'element-declaration';
      attachModelRepair(issue, text, false);
    }
    throw WritebackError.invalidInput('Cannot parse the submitted Expected Semantic Model source text.', issues);
  }
  const edited = parsed.element;
  const base = current.base.model.elements.find(element => element.declaration.identity === identity);
  const entries: DeltaEntry[] = [];
  if (!base || !same(base.declaration, edited.declaration)) entries.push({
    entity: 'element-declaration', identity, operation: base ? 'MODIFIED' : 'ADDED', target: edited.declaration,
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
  if (same(edited, expected)) return { source: sourcePath, changed: false, ignored };
  const content = serializeDelta(edited, localEntries, base);
  files.set(sourcePath, content);
  const { change: candidate, notation } = await new Validator().compileAndValidateDelta(root, change, {
    base: current.base, deltaFiles: files, contractInput: { identity, path: 'stdin', content: text },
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
  const contentByIdentity = (element: ModelElement) => ({
    declaration: element.declaration,
    sections: [...element.sections].sort((left, right) => left.name.localeCompare(right.name)),
  });
  if (!roundTrip || !same(contentByIdentity(roundTrip), contentByIdentity(edited))) {
    fail('WRITEBACK_TARGET_INVALID', `Cannot write back edits to Element ${cliLiteral(identity)}.`, [{ code: 'DELTA_ROUNDTRIP_MISMATCH', identity,
      message: `The proposed Semantic Delta does not reproduce the submitted content for Element ${cliLiteral(identity)}.` }]);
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
