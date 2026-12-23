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
  DEFAULT_PARTITION,
  readDeltaOperation,
  DIAGNOSTIC_UNIT,
  atSource,
  DIAGNOSTIC_SOURCE_OFFSET,
  ENTITY_TYPES,
  IDENTITY_PATTERN,
  identityLabel,
  PARTITIONS,
  emptySemanticModel,
  relationshipIdentity,
  relationshipLabel,
  type ElementKind,
  type EntityType,
  type ModelDiagnostic,
  type ModelElement,
  type Partition,
  type Relationship,
  type RelationshipKind,
  type Section,
  type SemanticModel,
} from './types.js';

export interface ParsedModel {
  sources?: ReadonlyMap<string, string>;
  /** Distinguish an authored empty Contract from an omitted optional one. */
  emptyContracts?: ReadonlySet<string>;
  model: SemanticModel;
  index: ModelIndex;
  diagnostics: ModelDiagnostic[];
}

export interface ParsedUnit {
  entity: EntityType;
  data: Record<string, unknown>;
  body: string;
}

export function normalizeProse(body: string): string {
  return normalizeLineEndings(body).replace(/^\n+/, '').trimEnd();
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

function identityList(value: unknown, field: string, diagnostics: ModelDiagnostic[], issue: ModelDiagnostic): string[] | undefined {
  if (!Array.isArray(value)) {
    diagnostics.push(atSource(issue, field));
    return undefined;
  }
  const invalid = value.findIndex(item => !isIdentity(item));
  if (invalid < 0) return value;
  diagnostics.push(atSource(issue, field, invalid));
  return undefined;
}

function kindConstraint(value: unknown, field: string, file: string, identity: string, diagnostics: ModelDiagnostic[]): string[] | undefined {
  if (value === undefined) return undefined;
  return identityList(value, field, diagnostics,
    error('KIND_CONSTRAINT_INVALID', file, `Kind ${identityLabel(identity)} field ${cliLiteral(field)} must be a list of identities.`, identity));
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

export function readEntity(data: Record<string, unknown>): EntityType | undefined {
  const declared = text(data.entity);
  return ENTITY_TYPES.includes(declared as EntityType) ? (declared as EntityType) : undefined;
}

export interface UnitParseOutcome {
  entity: EntityType;
  identity: string;
  element?: ModelElement;
  emptyContract?: boolean;
  elementKind?: ElementKind;
  relationshipKind?: RelationshipKind;
  diagnostics: ModelDiagnostic[];
}

/** Converts one markdown unit into IR. Notation-level checks only; no semantic judgement. */
export function parseUnit(file: string, data: Record<string, unknown>, body: string, bodyStartLine = 1, partial = false): UnitParseOutcome | ModelDiagnostic[] {
  const entity = readEntity(data);
  if (!entity) {
    return [atSource(error('UNIT_ENTITY_UNKNOWN', file, `The unit has an unknown \`entity\` type; expected ${ENTITY_TYPES.map(cliLiteral).join(', ')}.`), 'entity')];
  }
  const identity = text(data.identity);
  if (identity === undefined || identity === '') {
    return [atSource(error('IDENTITY_MISSING', file, `Unit of type ${cliLiteral(entity)} has no identity.`), 'identity')];
  }
  const diagnostics: ModelDiagnostic[] = [];

  if (entity === 'element-declaration') {
    const definition = text(data.definition);
    const parent = text(data.parent);
    if ((!partial || data.kind !== undefined) && !isIdentity(data.kind)) {
      diagnostics.push(atSource(error('ELEMENT_KIND_FIELD_INVALID', file, `Invalid Element \`kind\` field; expected an Element Kind identity.`, identity), 'kind'));
    }
    if (data.parent !== undefined && data.parent !== null && !isIdentity(parent)) {
      diagnostics.push(atSource(error('ELEMENT_PARENT_INVALID', file, `Element ${identityLabel(identity)} field \`parent\` must be an identity or \`null\`.`, identity), 'parent'));
    }
    if (Object.hasOwn(data, 'summary')) {
      diagnostics.push(atSource({ ...error('ELEMENT_SUMMARY_RETIRED', file, `Element ${identityLabel(identity)} field \`summary\` is retired.`, identity),
        suggestion: 'Use `definition` instead.' }, 'summary'));
    }
    if ((!partial || data.definition !== undefined) && !definition?.trim()) {
      diagnostics.push(atSource(error(
        'ELEMENT_DEFINITION_MISSING',
        file,
        `Element ${identityLabel(identity)} has no non-empty \`definition\` field.`,
        identity,
      ), 'definition'));
    }
    for (const issue of diagnostics) issue[DIAGNOSTIC_UNIT] = { entity, identity };
    const contract = parseContract(body, { file, identity, bodyStartLine, diagnostics });
    return {
      entity,
      identity,
      emptyContract: contract.hasContract && contract.sections.length === 0,
      element: {
        declaration: {
          identity,
          kind: text(data.kind) ?? '',
          parent: parent ?? null,
          definition: definition ?? '',
        },
        sections: contract.sections,
      },
      diagnostics,
    };
  }

  const constraint = (key: string) => partial && data[key] === null ? undefined
    : kindConstraint(data[key], key, file, identity, diagnostics);
  if (entity === 'element-kind') {
    const contract = text(data.contract);
    if ((!partial || data.contract !== undefined) && contract !== 'required' && contract !== 'optional') {
      diagnostics.push(atSource(error('ELEMENT_KIND_CONTRACT_MISSING', file, `Element Kind ${identityLabel(identity)} requires a \`contract\` value of \`required\` or \`optional\`.`, identity), 'contract'));
    }
    if (data.root !== undefined && !(partial && data.root === null) && typeof data.root !== 'boolean') {
      diagnostics.push(atSource(error('ELEMENT_KIND_ROOT_INVALID', file, `Element Kind ${identityLabel(identity)} requires a \`root\` value of \`true\` or \`false\`.`, identity), 'root'));
    }
    const parents = constraint('parents');
    const children = constraint('children');
    return {
      entity,
      identity,
      elementKind: {
        identity,
        contract: contract === 'optional' ? 'optional' : 'required',
        ...(typeof data.root === 'boolean' ? { root: data.root } : {}),
        ...(parents ? { parents } : {}),
        ...(children ? { children } : {}),
        body: normalizeProse(body),
      },
      diagnostics,
    };
  }

  const sourceKinds = constraint('sourceKinds');
  const targetKinds = constraint('targetKinds');
  return {
    entity,
    identity,
    relationshipKind: {
      identity,
      ...(sourceKinds ? { sourceKinds } : {}),
      ...(targetKinds ? { targetKinds } : {}),
      body: normalizeProse(body),
    },
    diagnostics,
  };
}

interface RelationshipItem {
  entry: Record<string, unknown>;
  index: number;
  line?: number;
}

export interface ParsedRelationshipContainer {
  recognized: boolean;
  entries: RelationshipItem[];
  diagnostics: ModelDiagnostic[];
}

/** Parses a `relationships:` list container. */
export function parseRelationshipContainer(file: string, content: string, onWarning?: YamlWarningSink): ParsedRelationshipContainer {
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
    return { recognized: false, entries: [], diagnostics: [{
      ...error('UNIT_MALFORMED', file, (cause as Error).message), ...(line ? { line } : {}),
      ...(position === undefined ? {} : { [DIAGNOSTIC_SOURCE_OFFSET]: position }),
    }] };
  }
  if (document === null || typeof document !== 'object' || Array.isArray(document)) {
    return { recognized: false, entries: [], diagnostics: [error('UNIT_MALFORMED', file, 'The Relationship container must be a mapping.')] };
  }
  const items = (document as Record<string, unknown>).relationships;
  if (!Array.isArray(items)) {
    return { recognized: Object.hasOwn(document, 'relationships'), entries: [], diagnostics: [atSource(error('UNIT_MALFORMED', file, 'The container has no `relationships` list.'), 'relationships')] };
  }
  const entries: RelationshipItem[] = [];
  const diagnostics: ModelDiagnostic[] = [];
  for (const key of Object.keys(document)) {
    if (key === 'relationships') continue;
    const source = diagnosticKeySource(document, key);
    diagnostics.push(atMappingKey(error('RELATIONSHIP_CONTAINER_FIELD_UNSUPPORTED', file,
      `Relationship container does not support top-level field ${JSON.stringify(source.field)}`), source));
  }
  for (const [index, item] of items.entries()) {
    const line = lines[index];
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      diagnostics.push(atSource({ ...error('UNIT_MALFORMED', file, `Entry ${cliLiteral(`relationships[${index}]`)} must be a mapping.`), line }, 'relationships', index));
      continue;
    }
    entries.push({ entry: item as Record<string, unknown>, index, line });
  }
  return { recognized: true, entries, diagnostics };
}

const RELATIONSHIP_FIELDS = new Set(['source', 'kind', 'target', 'operation']);

export function readRelationship(file: string, { entry, index, line }: RelationshipItem): Relationship | ModelDiagnostic {
  const source = text(entry.source);
  const kind = text(entry.kind);
  const target = text(entry.target);
  if (!source || !kind || !target) {
    const missing = ['source', 'kind', 'target'].filter(field => !text(entry[field]));
    const names = missing.map(field => `relationships[${index}].${field}`);
    return atSource({ ...error('UNIT_MALFORMED', file, `Expected a non-empty identity at ${names.map(cliLiteral).join(', ')}.`), line },
      'relationships', index, missing.find(field => Object.hasOwn(entry, field)) ?? missing[0]);
  }
  const unsupported = Object.keys(entry).filter(key => !RELATIONSHIP_FIELDS.has(key)).map(key => diagnosticKey(entry, key));
  if (unsupported.length > 0) {
    return atSource({ ...error('RELATIONSHIP_FIELD_UNSUPPORTED', file,
      `A relationship identity is its entire content; unsupported fields in relationships[${index}]: ${unsupported.sort().join(', ')}`), line },
      'relationships', index, unsupported[0]);
  }
  const relationship = { source, kind, target };
  for (const [field, identity] of Object.entries(relationship)) {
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

/** Classifies a damaged unit for diagnostics only; it cannot supply model entities. */
function hasContractNotation(split: ReturnType<typeof splitFrontmatter>, content: string): boolean {
  const declared = split.ok ? readEntity(split.data) : undefined;
  return (!declared || declared === 'element-declaration')
    && extractContractSection(split.body ?? content).headerLine !== '';
}

/** Parses an in-memory partition tree keyed by POSIX paths relative to the model root. */
export function parseSemanticModelFiles(files: Iterable<readonly [string, string]>, onWarning?: YamlWarningSink): ParsedModel {
  const model = emptySemanticModel();
  const diagnostics: ModelDiagnostic[] = [];
  const entities: IndexedEntity[] = [];
  const emptyContracts = new Set<string>();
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
    if (!partition) continue;
    const module: SourceModule = { partition, path: relativePath };

    if (isMarkdownUnit(content)) {
      const split = splitFrontmatter(content, relativePath, onWarning);
      const outcome = split.ok ? parseUnit(relativePath, split.data, split.body, split.bodyStartLine)
        : [error(split.code, relativePath, split.message)];
      if (Array.isArray(outcome)) {
        const omittedOwner = split.ok ? omittedUnitOwner(split.data, 'current') : {};
        const contract = hasContractNotation(split, content);
        diagnostics.push(...outcome.map(item => ({ ...item, omittedOwner,
          ...(contract ? { entity: 'element-declaration' as const } : {}) })));
        continue;
      }
      diagnostics.push(...outcome.diagnostics.map(item => ({
        entity: outcome.entity,
        ...(outcome.entity !== 'element-declaration' ? { [DIAGNOSTIC_UNIT]: { entity: outcome.entity, identity: outcome.identity } } : {}),
        ...item,
      })));
      trackIdentity(outcome.entity, outcome.identity, outcome.identity, relativePath);
      entities.push({ identity: outcome.identity, declared: outcome.entity, module });
      if (outcome.element) model.elements.push(outcome.element);
      if (outcome.emptyContract) emptyContracts.add(outcome.identity);
      if (outcome.elementKind) model.elementKinds.push(outcome.elementKind);
      if (outcome.relationshipKind) model.relationshipKinds.push(outcome.relationshipKind);
      continue;
    }

    const container = parseRelationshipContainer(relativePath, content, onWarning);
    if (!container.recognized && extractContractSection(content).headerLine) {
      diagnostics.push({ ...error('UNIT_FRONTMATTER_MALFORMED', relativePath, 'Contract requires YAML frontmatter starting and ending with `---` on its own line.'),
        entity: 'element-declaration', omittedOwner: {} });
      continue;
    }
    diagnostics.push(...container.diagnostics.map(item => item.code === 'UNIT_MALFORMED'
      ? { ...item, omittedOwner: { entity: container.recognized ? 'relationship' as const : undefined } } : item));
    for (const item of container.entries) {
      const relationship = readRelationship(relativePath, item);
      if ('level' in relationship) {
        const { source, kind, target } = item.entry;
        const identity = isIdentity(source) && isIdentity(kind) && isIdentity(target)
          ? relationshipIdentity({ source, kind, target }) : undefined;
        diagnostics.push({ ...relationship, omittedOwner: { entity: 'relationship', identity } });
        continue;
      }
      const { source, kind, target } = relationship;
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
  diagnostics.push(...index.organizationWarnings().map(item => ({
    level: 'warning' as const, code: 'UNIT_PARTITION_MISMATCH', path: item.path,
    message: `Unit ${identityLabel(item.identity)} of type ${cliLiteral(item.declared)} is stored in ${cliLiteral(item.partition)} instead of ${cliLiteral(DEFAULT_PARTITION[item.declared])}.`,
    entity: item.declared, identity: item.identity,
  })));
  return { model, index, diagnostics, sources, emptyContracts };
}

/** Reads the three partitions below `root` into a path → bytes map. */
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
    entity: readEntity(data),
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
      if (split.ok && !content.slice(0, content.length - split.body.length).includes('\uFFFD')) {
        issue.omittedOwner = omittedUnitOwner(split.data, origin);
        if (origin === 'delta' && issue.omittedOwner.entity === 'element-declaration' && split.data.operation === undefined) issue.declarationContextOnly = true;
      }
      if (hasContractNotation(split, content)) issue.entity = 'element-declaration';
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

/** A unit carries frontmatter; anything else in a partition is a structured list container. */
export function isMarkdownUnit(content: string): boolean {
  return normalizeLineEndings(content).startsWith('---\n');
}

export async function parseSemanticModel(root: string, isolateUnreadableUnits = false): Promise<ParsedModel> {
  if (!isolateUnreadableUnits) return parseSemanticModelFiles(await readModelFiles(root));
  const diagnostics: ModelDiagnostic[] = [];
  const parsed = parseSemanticModelFiles(decodeSemanticFiles(await readModelTree(root, false, diagnostics), diagnostics));
  return { ...parsed, diagnostics: [...diagnostics, ...parsed.diagnostics] };
}
