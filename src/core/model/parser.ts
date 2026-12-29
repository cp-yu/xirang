import { cliLiteral } from '../../utils/cli-text.js';
import { diagnosticKey, diagnosticKeySource, type KeySource, yamlValue } from '../yaml-diagnostic.js';
import { attachModelRepair, undecodableModelRepair } from './repair.js';
import { ArtifactError, invalidUtf8Line } from '../artifact-repair.js';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { isNode, isSeq, LineCounter } from 'yaml';
import { compareUtf8Bytes } from '../candidate/canonical.js';
import { extractContractSection, isMarkdownBlank, trimMarkdownEdges, type SectionBlock } from '../parsers/section-blocks.js';
import { normalizeLineEndings, readYamlDocument, splitFrontmatter, type YamlWarningSink } from './frontmatter.js';
import { createModelIndex, type IndexedEntity, type IndexedRelationship, type ModelIndex, type SourceModule } from './index-map.js';
import { isIgnoredDeltaFile } from './paths.js';
import {
  isTagSet,
  readDeltaOperation,
  DIAGNOSTIC_UNIT,
  atSource,
  DIAGNOSTIC_SOURCE_OFFSET,
  IDENTITY_PATTERN,
  identityLabel,
  PARTITIONS,
  emptySemanticModel,
  relationshipIdentity,
  relationshipLabel,
  type EntityType,
  type ModelDiagnostic,
  type ModelElement,
  type Partition,
  type Relationship,
  type Section,
  type SemanticModel,
} from './types.js';

export interface ParsedModel {
  sources?: ReadonlyMap<string, string>;
  model: SemanticModel;
  index: ModelIndex;
  diagnostics: ModelDiagnostic[];
}

function error(code: string, file: string, message: string, identity?: string): ModelDiagnostic {
  return { level: 'error', code, path: file, message, ...(identity ? { identity } : {}) };
}

function text(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}

function isIdentity(value: unknown): value is string {
  return typeof value === 'string' && IDENTITY_PATTERN.test(value);
}

export function malformedSectionHeader(file: string, identity: string, line: number): ModelDiagnostic {
  return { ...error('SECTION_HEADER_MALFORMED', file, `Malformed Section header at line ${line}.`, identity), line, suggestion: 'Use the heading format `### Section: <name>`.' };
}

interface ContractSource {
  file: string;
  identity: string;
  bodyStartLine: number;
  diagnostics: ModelDiagnostic[];
}

export function parseSectionBlock({ name, body: { lines, ownedWhitespace } }: SectionBlock): Section {
  return { name, body: trimMarkdownEdges(lines, ownedWhitespace, 0, lines.length) };
}

export interface ParsedContract {
  hasContract: boolean;
  sections: Section[];
  /** True if nonblank Markdown lies outside the representable Sections. */
  hasUnscopedContent: boolean;
}

export function parseContract(body: string, source?: ContractSource): ParsedContract {
  const section = extractContractSection(body);
  if (source) {
    const offset = [
      [section.before, 0], [section.preamble, section.headerIndex + 1], [section.after, section.endIndex],
    ] as const;
    for (const [part, start] of offset) {
      const at = part.split('\n').findIndex(line => !isMarkdownBlank(line));
      if (at < 0) continue;
      source.diagnostics.push({ ...error('ELEMENT_CONTRACT_CONTENT_UNSUPPORTED', source.file,
        'Content appears outside a Section in the Element Contract.', source.identity),
        suggestion: 'Place the content under a `### Section: <name>` heading within `## Contract`.',
        line: source.bodyStartLine + start + at });
      break;
    }
    for (const line of section.malformedSectionLines) {
      source.diagnostics.push(malformedSectionHeader(source.file, source.identity, source.bodyStartLine + line - 1));
    }
  }
  return {
    hasContract: section.headerLine !== '',
    sections: section.bodyBlocks.map(parseSectionBlock),
    hasUnscopedContent: [section.before, section.preamble, section.after].some(part => !isMarkdownBlank(part)),
  };
}

export function atMappingKey(issue: ModelDiagnostic, { field, offset }: KeySource): ModelDiagnostic {
  if (offset !== undefined) issue[DIAGNOSTIC_SOURCE_OFFSET] = offset;
  return atSource(issue, field);
}

export interface UnitParseOutcome {
  entity: 'element-declaration';
  identity: string;
  element: ModelElement;
  diagnostics: ModelDiagnostic[];
}

export function parseUnit(file: string, data: Record<string, unknown>, body: string, bodyStartLine = 1, partial = false): UnitParseOutcome | ModelDiagnostic[] {
  const entity = 'element-declaration';
  const identity = text(data.identity);
  if (!identity) return [atSource(error('IDENTITY_MISSING', file, 'The Element requires an `identity`.', identity), 'identity')];
  const diagnostics: ModelDiagnostic[] = [];
  const { definition, parent, tags, note } = data;
  for (const field of ['entity', 'kind', 'summary']) {
    if (!Object.hasOwn(data, field)) continue;
    diagnostics.push(atSource({ ...error(`ELEMENT_${field.toUpperCase()}_RETIRED`, file,
      `Element ${identityLabel(identity)} field ${cliLiteral(field)} is retired.`, identity),
      suggestion: field === 'summary' ? 'Use `definition` instead.' : `Remove ${cliLiteral(field)}; use Element frontmatter in elements/.` }, field));
  }
  if (parent !== undefined && parent !== null && !isIdentity(parent)) {
    diagnostics.push(atSource(error('ELEMENT_PARENT_INVALID', file, `Element ${identityLabel(identity)} field \`parent\` must be an identity or \`null\`.`, identity), 'parent'));
  }
  if ((!partial || definition !== undefined) && !text(definition)?.trim()) {
    diagnostics.push(atSource(error('ELEMENT_DEFINITION_MISSING', file, `Element ${identityLabel(identity)} has no non-empty \`definition\` field.`, identity), 'definition'));
  }
  if (tags !== undefined && !(partial && tags === null) && !isTagSet(tags)) {
    diagnostics.push(atSource(error('ELEMENT_TAGS_INVALID', file, `Element ${identityLabel(identity)} requires a list of non-empty tags, unique regardless of case.`, identity), 'tags'));
  }
  if (note !== undefined && !(partial && note === null) && typeof note !== 'string') {
    diagnostics.push(atSource(error('ELEMENT_NOTE_INVALID', file, `Element ${identityLabel(identity)} field \`note\` must be text.`, identity), 'note'));
  }
  for (const issue of diagnostics) issue[DIAGNOSTIC_UNIT] = { entity, identity };
  const contract = parseContract(body, { file, identity, bodyStartLine, diagnostics });
  return {
    entity, identity, diagnostics,
    element: {
      declaration: {
        identity, parent: text(parent) ?? null, definition: text(definition) ?? '',
        ...(isTagSet(tags) ? { tags } : {}), ...(typeof note === 'string' ? { note } : {}),
      },
      sections: contract.sections,
    },
  };
}

interface RelationshipItem {
  entry: Record<string, unknown>;
  kind: string;
  index: number;
  line?: number;
}

export interface ParsedRelationshipContainer {
  data?: Record<string, unknown>;
  entries: RelationshipItem[];
  diagnostics: ModelDiagnostic[];
}

/** Parses a `relationships:` list container. */
export function parseRelationshipContainer(file: string, content: string, onWarning?: YamlWarningSink, delta = false): ParsedRelationshipContainer {
  const counter = new LineCounter();
  let document: unknown;
  let lines: (number | undefined)[] = [];
  try {
    const yaml = readYamlDocument(normalizeLineEndings(content), file, onWarning, counter);
    document = yamlValue(yaml);
    const list = yaml.get('relationships', true);
    if (isSeq(list)) lines = list.items.map(node => isNode(node) && node.range ? counter.linePos(node.range[0]).line : undefined);
  } catch (cause) {
    const position = (cause as { pos?: [number, number] }).pos?.[0];
    const line = position === undefined ? undefined : counter.linePos(position).line;
    return { entries: [], diagnostics: [{
      ...error('UNIT_MALFORMED', file, (cause as Error).message), ...(line ? { line } : {}),
      ...(position === undefined ? {} : { [DIAGNOSTIC_SOURCE_OFFSET]: position }),
    }] };
  }
  if (document === null || typeof document !== 'object' || Array.isArray(document)) {
    return { entries: [], diagnostics: [error('UNIT_MALFORMED', file, 'The Relationship container must be a mapping.')] };
  }
  const data = document as Record<string, unknown>;
  const { identity, definition } = data;
  const items = data.relationships ?? (delta && !Object.hasOwn(data, 'relationships') ? [] : undefined);
  const entries: RelationshipItem[] = [];
  const diagnostics: ModelDiagnostic[] = [];
  for (const key of Object.keys(data)) {
    if (['identity', 'definition', 'relationships'].includes(key) || (delta && key === 'operation')) continue;
    if (!delta && !['entity', 'sourceKinds', 'targetKinds', 'operation'].includes(key)) continue;
    const source = diagnosticKeySource(data, key);
    diagnostics.push(atMappingKey(error('RELATIONSHIP_CONTAINER_FIELD_UNSUPPORTED', file,
      `Unsupported field ${cliLiteral(source.field)}; use top-level identity, definition and relationships${delta ? ', with operation for a declaration change' : ''}.`), source));
  }
  if (!isIdentity(identity)) {
    diagnostics.push(atSource(error(text(identity) ? 'IDENTITY_INVALID' : 'IDENTITY_MISSING', file,
      'Declare one Relationship Kind per YAML file with its identity at the top level, not kind in each instance.'), 'identity'));
  }
  if ((!delta || data.operation === 'ADDED' || data.operation === 'MODIFIED') && !text(definition)?.trim()) {
    diagnostics.push(atSource(error('RELATIONSHIP_DEFINITION_MISSING', file,
      'Supply a non-empty top-level Relationship Kind definition.', text(identity)), 'definition'));
  }
  if (!Array.isArray(items)) {
    diagnostics.push(atSource(error('UNIT_MALFORMED', file, 'Supply a `relationships` list of source/target pairs.'), 'relationships'));
    return { data, entries, diagnostics };
  }
  for (const [index, item] of items.entries()) {
    const line = lines[index];
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      diagnostics.push(atSource({ ...error('UNIT_MALFORMED', file, `Entry ${cliLiteral(`relationships[${index}]`)} must be a mapping.`), line }, 'relationships', index));
      continue;
    }
    entries.push({ kind: text(identity) ?? '', entry: item as Record<string, unknown>, index, line });
  }
  return { data, entries, diagnostics };
}

export function readRelationship(file: string, { entry, index, line, kind }: RelationshipItem, delta = false): Relationship | ModelDiagnostic {
  const source = text(entry.source);
  const target = text(entry.target);
  if (!source || !target) {
    const missing = ['source', 'target'].filter(field => !text(entry[field]));
    const names = missing.map(field => `relationships[${index}].${field}`);
    return atSource({ ...error('UNIT_MALFORMED', file, `Expected a non-empty identity at ${names.map(cliLiteral).join(', ')}.`), line },
      'relationships', index, missing.find(field => Object.hasOwn(entry, field)) ?? missing[0]);
  }
  const unsupported = Object.keys(entry).filter(key => key !== 'source' && key !== 'target' && !(delta && key === 'operation')).map(key => diagnosticKey(entry, key));
  if (unsupported.length > 0) {
    return atSource({ ...error('RELATIONSHIP_FIELD_UNSUPPORTED', file,
      `Specify source and target; the Kind comes from the top-level identity. Unsupported fields in relationships[${index}]: ${unsupported.sort().join(', ')}`), line },
      'relationships', index, unsupported[0]);
  }
  const relationship = { source, kind, target };
  for (const [field, identity] of Object.entries({ source, target })) {
    if (!isIdentity(identity)) {
      return atSource({ ...error('IDENTITY_INVALID', file, `Invalid identity at ${cliLiteral(`relationships[${index}].${field}`)}.`), entity: 'relationship', line },
        'relationships', index, field);
    }
  }
  return relationship;
}

function partitionOf(relativePath: string): Partition | undefined {
  const head = relativePath.split('/')[0] as Partition;
  return PARTITIONS.includes(head) ? head : undefined;
}

/** Parses an in-memory partition tree keyed by POSIX paths relative to the model root. */
export function parseSemanticModelFiles(files: Iterable<readonly [string, string]>, onWarning?: YamlWarningSink): ParsedModel {
  const model = emptySemanticModel();
  const diagnostics: ModelDiagnostic[] = [];
  const entities: IndexedEntity[] = [];
  const relationships: IndexedRelationship[] = [];
  const ordered = [...files].sort(([left], [right]) => compareUtf8Bytes(left, right));
  const identityPaths = new Map<string, string>();
  const trackIdentity = (entity: EntityType | 'relationship', identity: string, label: string, file: string) => {
    const key = `${entity}\u0000${identity}`;
    const first = identityPaths.get(key);
    if (first === undefined) identityPaths.set(key, file);
    else diagnostics.push({ ...error('IDENTITY_DUPLICATE', file, `Duplicate ${cliLiteral(entity)} ${entity === 'relationship' ? cliLiteral(label) : identityLabel(label)}; first declared in ${cliLiteral(first)}.`, identity), entity });
  };

  for (const [relativePath, content] of ordered) {
    const partition = partitionOf(relativePath);
    if (relativePath.startsWith('metamodel/') && path.posix.basename(relativePath) !== '.gitkeep') diagnostics.push(retiredPartitionIssue(relativePath));
    if (!partition) continue;
    const module: SourceModule = { partition, path: relativePath };

    if (partition === 'elements') {
      const split = splitFrontmatter(content, relativePath, onWarning);
      const outcome = split.ok ? parseUnit(relativePath, split.data, split.body, split.bodyStartLine)
        : [error(split.code, relativePath, split.message)];
      if (Array.isArray(outcome)) {
        const omittedOwner = split.ok ? omittedUnitOwner(split.data, 'current') : { entity: 'element-declaration' as const };
        diagnostics.push(...outcome.map(item => ({ ...item, omittedOwner, entity: 'element-declaration' as const })));
        continue;
      }
      diagnostics.push(...outcome.diagnostics.map(item => ({ entity: outcome.entity, ...item })));
      trackIdentity(outcome.entity, outcome.identity, outcome.identity, relativePath);
      entities.push({ identity: outcome.identity, declared: outcome.entity, module });
      model.elements.push(outcome.element);
      continue;
    }
    const container = parseRelationshipContainer(relativePath, content, onWarning);
    const identity = container.data?.identity;
    diagnostics.push(...container.diagnostics.map(item => ({ entity: 'relationship-kind' as const,
      ...(!isIdentity(identity) && { omittedOwner: { entity: 'relationship-kind' as const } }), ...item })));
    if (!isIdentity(identity)) continue;
    trackIdentity('relationship-kind', identity, identity, relativePath);
    entities.push({ identity, declared: 'relationship-kind', module });
    model.relationshipKinds.push({ identity, definition: text(container.data?.definition) ?? '' });
    for (const item of container.entries) {
      const relationship = readRelationship(relativePath, item);
      if ('level' in relationship) {
        const { source, target } = item.entry;
        const kind = item.kind;
        const identity = isIdentity(source) && isIdentity(kind) && isIdentity(target)
          ? relationshipIdentity({ source, kind, target }) : undefined;
        diagnostics.push({ ...relationship, omittedOwner: { entity: 'relationship', identity } });
        continue;
      }
      trackIdentity('relationship', relationshipIdentity(relationship), relationshipLabel(relationship), relativePath);
      model.relationships.push(relationship);
      relationships.push({ relationship, module });
    }
  }

  const sources = new Map(ordered);
  if (diagnostics.length) {
    for (const issue of diagnostics) attachModelRepair(issue, sources.get(issue.path)!, false);
  }

  const index = createModelIndex(entities, relationships);
  return { model, index, diagnostics, sources };
}

export function retiredPartitionIssue(relative: string): ModelDiagnostic {
  return { ...error('MODEL_PARTITION_RETIRED', relative, 'The metamodel/ partition is retired.'),
    suggestion: 'Move shared requirements into Element Contracts and declare each Relationship Kind with its instances in relationships/.' };
}

export async function retiredPartitionIssues(root: string): Promise<ModelDiagnostic[]> {
  const issues: ModelDiagnostic[] = [];
  async function inspect(relative: string) {
    const file = path.join(root, relative);
    try {
      const stat = await fs.lstat(file);
      if (stat.isDirectory()) {
        for (const name of (await fs.readdir(file)).sort()) await inspect(`${relative}/${name}`);
      } else if (!stat.isFile() || path.basename(file) !== '.gitkeep') issues.push(retiredPartitionIssue(relative));
    } catch (cause) {
      if ((cause as NodeJS.ErrnoException).code !== 'ENOENT') issues.push(error('MODEL_DIRECTORY_UNREADABLE', relative, (cause as Error).message));
    }
  }
  await inspect('metamodel');
  return issues;
}

export async function readModelTree(root: string, includeHiddenDeltaUnits = false, diagnostics?: ModelDiagnostic[]): Promise<Map<string, Buffer>> {
  const files = new Map<string, Buffer>();
  const reportDirectoryReadFailure = (relative: string, cause: unknown) => {
    if ((cause as NodeJS.ErrnoException).code === 'ENOENT') return;
    if (!diagnostics) throw cause;
    diagnostics.push({ ...error('MODEL_DIRECTORY_UNREADABLE', relative,
      `Cannot inspect or list the Semantic Model directory ${cliLiteral(relative)} (${cliLiteral((cause as Error).message)}).`), suggestion: 'Restore read access to the directory.', omittedOwner: {} });
  };
  const hasSemanticDirectory = async (directory: string, relative: string): Promise<boolean> => {
    const stat = await fs.lstat(directory).catch(cause => { reportDirectoryReadFailure(relative, cause); });
    if (!stat) return false;
    if (stat.isDirectory()) return true;
    const message = `${directory} must be a directory, not a file or symbolic link.`;
    if (!diagnostics) throw new Error(`MODEL_DIRECTORY_INVALID: ${message}`);
    diagnostics.push({ ...error('MODEL_DIRECTORY_INVALID', relative, message), omittedOwner: {} });
    return false;
  };
  const visit = async (directory: string, relative: string): Promise<void> => {
    let entries;
    try {
      entries = process.platform === 'win32'
        ? await fs.readdir(directory, { withFileTypes: true })
        : await fs.readdir(directory, { withFileTypes: true, encoding: 'buffer' });
    } catch (cause) {
      reportDirectoryReadFailure(relative, cause);
      return;
    }
    for (const entry of entries) {
      const name = entry.name.toString();
      if (!entry.isDirectory() && !entry.isFile()) {
        if (!includeHiddenDeltaUnits) {
          const item = error('UNIT_PATH_UNSAFE', `${relative}/${name}`, 'Semantic Model source must be a regular file or directory, not a link or special file.');
          if (!diagnostics) throw new Error(`${item.code}: ${item.path}: ${item.message}`);
          diagnostics.push({ ...item, omittedOwner: {} });
        }
        continue;
      }
      if (name.startsWith('.') && (!includeHiddenDeltaUnits || (entry.isFile() && isIgnoredDeltaFile(name)))) continue;
      if (Buffer.isBuffer(entry.name) && !entry.name.equals(Buffer.from(name))) {
        const message = `Invalid UTF-8 name (bytes: ${entry.name.toString('hex')}); rename the entry before retrying.`;
        if (!diagnostics) throw new Error(`UNIT_PATH_ENCODING_INVALID: ${directory}: ${message}`);
        diagnostics.push({ ...error('UNIT_PATH_ENCODING_INVALID', relative, message), omittedOwner: {} });
        continue;
      }
      const child = `${relative}/${name}`;
      const location = path.join(directory, name);
      if (entry.isDirectory()) await visit(location, child);
      else {
        try {
          files.set(child, await fs.readFile(location));
        } catch (cause) {
          if (!diagnostics) throw cause;
          diagnostics.push({ ...error('UNIT_UNREADABLE', child, `Cannot read Semantic Model unit ${cliLiteral(child)} (${cliLiteral((cause as Error).message)}).`), omittedOwner: {} });
        }
      }
    }
  };
  if (!await hasSemanticDirectory(root, '.')) return files;
  const retired = await retiredPartitionIssues(root);
  if (retired.length && !diagnostics) throw new ArtifactError(`${retired[0].path}: ${retired[0].message} ${retired[0].suggestion ?? ''}`, retired);
  diagnostics?.push(...retired);
  for (const partition of PARTITIONS) {
    const directory = path.join(root, partition);
    if (await hasSemanticDirectory(directory, partition)) await visit(directory, partition);
  }
  return files;
}

export function isUnreadableUnit(item: ModelDiagnostic): boolean {
  return ['MODEL_DIRECTORY_INVALID', 'MODEL_DIRECTORY_UNREADABLE', 'UNIT_PATH_ENCODING_INVALID',
    'UNIT_ENCODING_INVALID', 'UNIT_UNREADABLE', 'UNIT_PATH_UNSAFE'].includes(item.code);
}

/** Only a Delta whose decoded header says ADDED can introduce the addressed identity. */
export function omittedUnitOwner(data: Record<string, unknown>, origin: 'current' | 'delta'): NonNullable<ModelDiagnostic['omittedOwner']> {
  return {
    entity: 'element-declaration',
    ...(typeof data.identity === 'string' && IDENTITY_PATTERN.test(data.identity) ? { identity: data.identity } : {}),
    ...(origin === 'delta' ? { operation: readDeltaOperation(data.operation) ?? null } : {}),
  };
}

export function undecodableUnit(file: string, line: number): ModelDiagnostic {
  return { ...error('UNIT_ENCODING_INVALID', file, 'The semantic unit is not valid UTF-8.'), line, suggestion: 'Save the unit as UTF-8 before retrying.' };
}

export function decodeSemanticFiles(files: ReadonlyMap<string, Buffer>, diagnostics?: ModelDiagnostic[], origin: 'current' | 'delta' = 'current', onWarning?: YamlWarningSink): Map<string, string> {
  const decoded = new Map<string, string>();
  for (const [file, bytes] of files) {
    const invalid = invalidUtf8Line(bytes);
    if (invalid) {
      const issue = undecodableUnit(file, invalid.line);
      issue.omittedOwner = {};
      const content = normalizeLineEndings(bytes.toString('utf8'));
      const split = splitFrontmatter(content, file, onWarning);
      // A decode error in the body does not invalidate an intact header. Never use replacement text as identity.
      if (file.startsWith('elements/') && split.ok && !content.slice(0, content.length - split.body.length).includes('\uFFFD')) {
        issue.omittedOwner = omittedUnitOwner(split.data, origin);
        if (origin === 'delta' && issue.omittedOwner.entity === 'element-declaration' && split.data.operation === undefined) issue.declarationContextOnly = true;
      }
      issue.entity = file.startsWith('relationships/') ? 'relationship-kind' : 'element-declaration';
      issue.repair = undecodableModelRepair(issue, origin === 'delta');
      if (!diagnostics) throw new ArtifactError(`${file}: ${issue.code}: ${issue.message}`, [issue]);
      diagnostics.push(issue);
      continue;
    }
    decoded.set(file, bytes.toString('utf8'));
  }
  return decoded;
}

export async function readModelFiles(root: string): Promise<Map<string, string>> {
  return decodeSemanticFiles(await readModelTree(root));
}

export function readDeltaTree(root: string): Promise<Map<string, Buffer>> {
  return readModelTree(root, true);
}

export async function readDeltaFiles(root: string, diagnostics?: ModelDiagnostic[]): Promise<Map<string, string>> {
  return decodeSemanticFiles(await readModelTree(root, true, diagnostics), diagnostics, 'delta');
}

export async function parseSemanticModel(root: string, isolateUnreadableUnits = false): Promise<ParsedModel> {
  if (!isolateUnreadableUnits) return parseSemanticModelFiles(await readModelFiles(root));
  const diagnostics: ModelDiagnostic[] = [];
  const parsed = parseSemanticModelFiles(decodeSemanticFiles(await readModelTree(root, false, diagnostics), diagnostics));
  return { ...parsed, diagnostics: [...diagnostics, ...parsed.diagnostics] };
}
