import { diagnosticKey, yamlValue } from '../yaml-diagnostic.js';
import { attachModelRepair, undecodableModelRepair } from './repair.js';
import { ArtifactError, invalidUtf8Line } from '../artifact-repair.js';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { isNode, isSeq, LineCounter } from 'yaml';
import { compareUtf8Bytes } from '../candidate/canonical.js';
import { extractSpecificationSection, isMarkdownBlank, trimMarkdownEdges, type SectionBlock } from '../parsers/section-blocks.js';
import { normalizeLineEndings, readYamlDocument, splitFrontmatter, type YamlWarningSink } from './frontmatter.js';
import { createModelIndex, type IndexedEntity, type IndexedRelationship, type ModelIndex, type SourceModule } from './index-map.js';
import { isIgnoredDeltaFile } from './paths.js';
import { validateNodePresentation } from './node-presentation.js';
import { validateRelationshipPresentation } from './relationship-presentation.js';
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
  type AuthoredView,
  type ElementKind,
  type EntityType,
  type ModelDiagnostic,
  type ModelElement,
  type NodePresentation,
  type Partition,
  type Relationship,
  type RelationshipKind,
  type RelationshipPresentation,
  type Section,
  type AcceptanceCase,
  type SemanticModel,
} from './types.js';

export interface ParsedModel {
  sources?: ReadonlyMap<string, string>;
  model: SemanticModel;
  index: ModelIndex;
  contractElementIds: ReadonlySet<string>;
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
  return { level: 'ERROR', code, path: file, message, ...(identity ? { identity } : {}) };
}

function parseNodePresentation(
  raw: unknown,
  file: string,
  identity: string,
  diagnostics: ModelDiagnostic[],
): NodePresentation | undefined {
  const validation = validateNodePresentation(raw);
  if (validation.absent) return undefined;
  if (validation.notMapping) {
    diagnostics.push(atSource(error('INVALID_NODE_PRESENTATION', file, `Element kind ${identityLabel(identity)} nodePresentation must be a mapping`, identity), 'nodePresentation'));
    return undefined;
  }
  if (validation.unknownFields.length > 0) {
    const fields = validation.unknownFields.map(key => diagnosticKey(raw, key));
    diagnostics.push(atSource(error('INVALID_NODE_PRESENTATION', file, `Element kind ${identityLabel(identity)} nodePresentation contains unknown fields: ${[...fields].sort().join(', ')}`, identity), 'nodePresentation', fields[0]));
  }
  for (const invalid of validation.invalidValues) {
    diagnostics.push(atSource(error('INVALID_NODE_PRESENTATION', file, `Element kind ${identityLabel(identity)} nodePresentation.${invalid.field} has an invalid value`, identity), 'nodePresentation', invalid.field));
  }
  return Object.keys(validation.presentation).length > 0 ? validation.presentation : undefined;
}

function parseRelationshipPresentation(
  raw: unknown,
  file: string,
  identity: string,
  diagnostics: ModelDiagnostic[],
): RelationshipPresentation | undefined {
  const validation = validateRelationshipPresentation(raw);
  if (validation.absent) return undefined;
  if (validation.notMapping) {
    diagnostics.push(atSource(error('INVALID_RELATIONSHIP_PRESENTATION', file, `Relationship kind ${identityLabel(identity)} presentation must be a mapping`, identity), 'presentation'));
    return undefined;
  }
  if (validation.unknownFields.length > 0) {
    const fields = validation.unknownFields.map(key => diagnosticKey(raw, key));
    diagnostics.push(atSource(error('INVALID_RELATIONSHIP_PRESENTATION', file, `Relationship kind ${identityLabel(identity)} presentation contains unknown fields: ${[...fields].sort().join(', ')}`, identity), 'presentation', fields[0]));
  }
  for (const invalid of validation.invalidValues) {
    diagnostics.push(atSource(error('INVALID_RELATIONSHIP_PRESENTATION', file, `Relationship kind ${identityLabel(identity)} presentation.${invalid.field} has an invalid value`, identity), 'presentation', invalid.field));
  }
  return Object.keys(validation.presentation).length > 0 ? validation.presentation : undefined;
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
    error('INVALID_KIND_CONSTRAINT', file, `Kind ${identityLabel(identity)} ${field} must be a list of identities`, identity));
}

export function malformedSectionHeader(file: string, identity: string, line: number): ModelDiagnostic {
  return { ...error('MALFORMED_SECTION_HEADER', file, `Malformed Section header at line ${line}; use ### Section: <name>`, identity), line };
}

interface ContractSource {
  file: string;
  identity: string;
  bodyStartLine: number;
  diagnostics: ModelDiagnostic[];
}

export function parseSectionBlock({ name, line: headerLine, body: { lines, ownedWhitespace, acceptanceCases } }: SectionBlock, source?: ContractSource): Section {
  if (source) {
    for (const [index, title] of acceptanceCases) {
      if (title === '') {
        const line = source.bodyStartLine + headerLine + index;
        source.diagnostics.push({
          ...error('MALFORMED_ACCEPTANCE_CASE_HEADER', source.file,
            `Section "${name}" has an untitled Acceptance Case at line ${line}; use #### Acceptance Case: <name>`, source.identity),
          line, [DIAGNOSTIC_UNIT]: { entity: 'section', identity: `${source.identity}#${name}` },
        });
      }
    }
  }
  return assembleSection(name, lines, ownedWhitespace, acceptanceCases);
}

function assembleSection(name: string, lines: string[], ownedWhitespace: boolean[], cases: ReadonlyMap<number, string>): Section {
  const acceptanceCases: AcceptanceCase[] = [];
  const content = (start: number, end: number) => trimMarkdownEdges(lines, ownedWhitespace, start, end);
  let body: string | undefined;
  let previous: { name: string; start: number } | undefined;
  for (const [index, title] of cases) {
    if (previous) acceptanceCases.push({ name: previous.name, body: content(previous.start, index) });
    else body = content(0, index);
    previous = { name: title, start: index + 1 };
  }
  if (previous) acceptanceCases.push({ name: previous.name, body: content(previous.start, lines.length) });
  return { name, body: body ?? content(0, lines.length), acceptanceCases };
}

export interface ParsedContract {
  hasSpecification: boolean;
  sections: Section[];
  /** True if nonblank Markdown lies outside the representable Sections. */
  hasUnscopedContent: boolean;
}

export function parseContract(body: string, source?: ContractSource): ParsedContract {
  const section = extractSpecificationSection(body);
  if (source) {
    const offset = [
      [section.before, 0], [section.preamble, section.headerIndex + 1], [section.after, section.endIndex],
    ] as const;
    for (const [part, start] of offset) {
      const at = part.split('\n').findIndex(line => !isMarkdownBlank(line));
      if (at < 0) continue;
      source.diagnostics.push({ ...error('UNSUPPORTED_CONTRACT_CONTENT', source.file,
        'Place Contract content inside a ### Section: block under ## Specification.', source.identity),
        line: source.bodyStartLine + start + at });
      break;
    }
    for (const line of section.malformedSectionLines) {
      source.diagnostics.push(malformedSectionHeader(source.file, source.identity, source.bodyStartLine + line - 1));
    }
  }
  return {
    hasSpecification: section.headerLine !== '',
    sections: section.bodyBlocks.map(block => parseSectionBlock(block, source)),
    hasUnscopedContent: [section.before, section.preamble, section.after].some(part => !isMarkdownBlank(part)),
  };
}

export function readEntity(data: Record<string, unknown>): EntityType | undefined {
  const declared = text(data.entity);
  return ENTITY_TYPES.includes(declared as EntityType) ? (declared as EntityType) : undefined;
}

export interface UnitParseOutcome {
  entity: EntityType;
  identity: string;
  element?: ModelElement;
  hasSpecification?: boolean;
  elementKind?: ElementKind;
  relationshipKind?: RelationshipKind;
  view?: AuthoredView;
  diagnostics: ModelDiagnostic[];
}

/** Converts one markdown unit into IR. Notation-level checks only; no semantic judgement. */
export function parseUnit(file: string, data: Record<string, unknown>, body: string, bodyStartLine = 1): UnitParseOutcome | ModelDiagnostic[] {
  const entity = readEntity(data);
  if (!entity) {
    return [atSource(error('UNKNOWN_ENTITY', file, 'Unit does not declare a known entity type'), 'entity')];
  }
  const identity = text(data.identity);
  if (identity === undefined || identity === '') {
    return [atSource(error('MISSING_IDENTITY', file, `${entity} unit has no identity`), 'identity')];
  }
  const diagnostics: ModelDiagnostic[] = [];

  if (entity === 'element-declaration') {
    const definition = text(data.definition);
    const parent = text(data.parent);
    const title = text(data.title);
    if (!isIdentity(data.kind)) {
      diagnostics.push(atSource(error('INVALID_ELEMENT_KIND', file, 'Element kind must be one Element Kind identity', identity), 'kind'));
    }
    if (data.parent !== undefined && data.parent !== null && !isIdentity(parent)) {
      diagnostics.push(atSource(error('INVALID_ELEMENT_PARENT', file, `Element ${identityLabel(identity)} parent must be an identity or null`, identity), 'parent'));
    }
    if (data.title !== undefined && title === undefined) {
      diagnostics.push(atSource(error('INVALID_ELEMENT_TITLE', file, `Element ${identityLabel(identity)} title must be a string`, identity), 'title'));
    }
    if (Object.hasOwn(data, 'summary')) {
      diagnostics.push(atSource(error(
        'LEGACY_ELEMENT_SUMMARY',
        file,
        'Legacy Element Declaration field "summary" is not supported; migrate it to "definition".',
        identity,
      ), 'summary'));
    }
    if (definition === undefined || definition.trim() === '') {
      diagnostics.push(atSource(error(
        'MISSING_ELEMENT_DEFINITION',
        file,
        `Element ${identityLabel(identity)} must declare a non-empty definition`,
        identity,
      ), 'definition'));
    }
    for (const issue of diagnostics) issue[DIAGNOSTIC_UNIT] = { entity, identity };
    const contract = parseContract(body, { file, identity, bodyStartLine, diagnostics });
    return {
      entity,
      identity,
      hasSpecification: contract.hasSpecification,
      element: {
        declaration: {
          identity,
          kind: text(data.kind) ?? '',
          parent: parent ?? null,
          title: title ?? '',
          definition: definition ?? '',
        },
        sections: contract.sections,
      },
      diagnostics,
    };
  }

  if (entity === 'element-kind') {
    const contract = text(data.contract);
    if (contract !== 'required' && contract !== 'optional') {
      diagnostics.push(atSource(error('MISSING_CONTRACT', file, `Element kind ${identityLabel(identity)} has no explicit contract`, identity), 'contract'));
    }
    if (data.contractFormat !== undefined && data.contractFormat !== 'business-specification') {
      diagnostics.push(atSource(error('INVALID_CONTRACT_FORMAT', file,
        `Element kind ${identityLabel(identity)} contractFormat must be business-specification when present`, identity), 'contractFormat'));
    }
    if (data.root !== undefined && typeof data.root !== 'boolean') {
      diagnostics.push(atSource(error('INVALID_KIND_ROOT', file, `Element kind ${identityLabel(identity)} root must be a boolean`, identity), 'root'));
    }
    const parents = kindConstraint(data.parents, 'parents', file, identity, diagnostics);
    const children = kindConstraint(data.children, 'children', file, identity, diagnostics);
    const nodePresentation = parseNodePresentation(data.nodePresentation, file, identity, diagnostics);
    return {
      entity,
      identity,
      elementKind: {
        identity,
        contract: contract === 'optional' ? 'optional' : 'required',
        ...(data.contractFormat === 'business-specification' ? { contractFormat: data.contractFormat } : {}),
        ...(typeof data.root === 'boolean' ? { root: data.root } : {}),
        ...(parents ? { parents } : {}),
        ...(children ? { children } : {}),
        ...(nodePresentation === undefined ? {} : { nodePresentation }),
        body: normalizeProse(body),
      },
      diagnostics,
    };
  }

  if (entity === 'relationship-kind') {
    const sourceKinds = kindConstraint(data.sourceKinds, 'sourceKinds', file, identity, diagnostics);
    const targetKinds = kindConstraint(data.targetKinds, 'targetKinds', file, identity, diagnostics);
    const presentation = parseRelationshipPresentation(data.presentation, file, identity, diagnostics);
    return {
      entity,
      identity,
      relationshipKind: {
        identity,
        ...(sourceKinds ? { sourceKinds } : {}),
        ...(targetKinds ? { targetKinds } : {}),
        ...(presentation === undefined ? {} : { presentation }),
        body: normalizeProse(body),
      },
      diagnostics,
    };
  }

  if (normalizeProse(body) !== '') {
    diagnostics.push(error('VIEW_BODY_UNSUPPORTED', file, `Authored view ${identityLabel(identity)} must not carry a body`, identity));
  }
  const include = data.include === '*' ? '*' : identityList(data.include, 'include', diagnostics,
    error('INVALID_VIEW_INCLUDE', file, `Authored view ${identityLabel(identity)} has no valid include`, identity));
  const exclude = data.exclude === undefined ? undefined : identityList(data.exclude, 'exclude', diagnostics,
    error('INVALID_VIEW_EXCLUDE', file, `Authored view ${identityLabel(identity)} exclude must be a list of identities`, identity));
  const of = text(data.of);
  const title = text(data.title);
  const autoLayout = text(data.autoLayout);
  if (data.of !== undefined && !isIdentity(of)) {
    diagnostics.push(atSource(error('INVALID_VIEW_OF', file, `Authored view ${identityLabel(identity)} of must be one Element identity`, identity), 'of'));
  }
  if (data.title !== undefined && title === undefined) {
    diagnostics.push(atSource(error('INVALID_VIEW_TITLE', file, `Authored view ${identityLabel(identity)} title must be a string`, identity), 'title'));
  }
  if (data.autoLayout !== undefined && autoLayout === undefined) {
    diagnostics.push(atSource(error('INVALID_VIEW_AUTO_LAYOUT', file, `Authored view ${identityLabel(identity)} autoLayout must be a string`, identity), 'autoLayout'));
  }
  return {
    entity,
    identity,
    view: {
      identity,
      include: include ?? [],
      ...(exclude !== undefined && exclude.length > 0 ? { exclude } : {}),
      ...(of !== undefined ? { of } : {}),
      ...(title !== undefined ? { title } : {}),
      ...(autoLayout !== undefined ? { autoLayout } : {}),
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
      ...error('MALFORMED_UNIT', file, (cause as Error).message), ...(line ? { line } : {}),
      ...(position === undefined ? {} : { [DIAGNOSTIC_SOURCE_OFFSET]: position }),
    }] };
  }
  if (document === null || typeof document !== 'object' || Array.isArray(document)) {
    return { recognized: false, entries: [], diagnostics: [error('MALFORMED_UNIT', file, 'Relationship container must be a mapping')] };
  }
  const items = (document as Record<string, unknown>).relationships;
  if (!Array.isArray(items)) {
    return { recognized: Object.hasOwn(document, 'relationships'), entries: [], diagnostics: [atSource(error('MALFORMED_UNIT', file, 'Container has no relationships list'), 'relationships')] };
  }
  const entries: RelationshipItem[] = [];
  const diagnostics: ModelDiagnostic[] = [];
  for (const key of Object.keys(document)) {
    if (key === 'relationships') continue;
    const field = diagnosticKey(document, key);
    diagnostics.push(atSource(error('UNSUPPORTED_RELATIONSHIP_CONTAINER_FIELD', file,
      `Relationship container does not support top-level field ${JSON.stringify(field)}`), field));
  }
  for (const [index, item] of items.entries()) {
    const line = lines[index];
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      diagnostics.push(atSource({ ...error('MALFORMED_UNIT', file, `relationships[${index}] must be a mapping`), line }, 'relationships', index));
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
    return atSource({ ...error('MALFORMED_UNIT', file, `Expected a non-empty identity at ${names.join(', ')}`), line },
      'relationships', index, missing.find(field => Object.hasOwn(entry, field)) ?? missing[0]);
  }
  const unsupported = Object.keys(entry).filter(key => !RELATIONSHIP_FIELDS.has(key)).map(key => diagnosticKey(entry, key));
  if (unsupported.length > 0) {
    return atSource({ ...error('UNSUPPORTED_RELATIONSHIP_FIELD', file,
      `A relationship identity is its entire content; unsupported fields in relationships[${index}]: ${unsupported.sort().join(', ')}`), line },
      'relationships', index, unsupported[0]);
  }
  const relationship = { source, kind, target };
  for (const [field, identity] of Object.entries(relationship)) {
    if (!isIdentity(identity)) {
      return atSource({ ...error('INVALID_IDENTITY', file, `Invalid relationships[${index}].${field} identity`), entity: 'relationship', line },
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
    && extractSpecificationSection(split.body ?? content).headerLine !== '';
}

/** Parses an in-memory partition tree keyed by POSIX paths relative to the model root. */
export function parseSemanticModelFiles(files: Iterable<readonly [string, string]>, onWarning?: YamlWarningSink): ParsedModel {
  const model = emptySemanticModel();
  const diagnostics: ModelDiagnostic[] = [];
  const entities: IndexedEntity[] = [];
  const contractElementIds = new Set<string>();
  const relationships: IndexedRelationship[] = [];
  const ordered = [...files].sort(([left], [right]) => compareUtf8Bytes(left, right));
  const identityPaths = new Map<string, string>();
  const trackIdentity = (entity: EntityType | 'relationship', identity: string, label: string, file: string) => {
    const key = `${entity}\u0000${identity}`;
    const first = identityPaths.get(key);
    if (first === undefined) identityPaths.set(key, file);
    else diagnostics.push({ ...error('DUPLICATE_FORMAL_IDENTITY', file, `Duplicate ${entity} ${entity === 'relationship' ? label : identityLabel(label)}, already declared in ${first}`, identity), entity });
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
        const omittedOwner = split.ok ? omittedUnitOwner(split.data, 'formal') : {};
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
      if (outcome.element) {
        model.elements.push(outcome.element);
        if (outcome.hasSpecification || outcome.diagnostics.some(item => item.code === 'UNSUPPORTED_CONTRACT_CONTENT')) {
          contractElementIds.add(outcome.identity);
        }
      }
      if (outcome.elementKind) model.elementKinds.push(outcome.elementKind);
      if (outcome.relationshipKind) model.relationshipKinds.push(outcome.relationshipKind);
      if (outcome.view) model.views.push(outcome.view);
      continue;
    }

    const container = parseRelationshipContainer(relativePath, content, onWarning);
    if (!container.recognized && extractSpecificationSection(content).headerLine) {
      diagnostics.push({ ...error('MALFORMED_FRONTMATTER', relativePath, 'Contract requires YAML frontmatter starting and ending with --- on its own line.'),
        entity: 'element-declaration', omittedOwner: {} });
      continue;
    }
    diagnostics.push(...container.diagnostics.map(item => item.code === 'MALFORMED_UNIT'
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
      trackIdentity('relationship', relationshipIdentity(relationship), `${source} -[${kind}]-> ${target}`, relativePath);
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
    level: 'WARNING' as const, code: 'ENTITY_PARTITION_MISMATCH', path: item.path,
    message: `${item.declared} ${identityLabel(item.identity)} is stored in ${item.partition} instead of ${DEFAULT_PARTITION[item.declared]}`,
    entity: item.declared, identity: item.identity,
  })));
  return { model, index, contractElementIds, diagnostics, sources };
}

/** Reads the four partitions below `root` into a path → bytes map. */
export async function readModelTree(root: string, includeHiddenDeltaUnits = false, diagnostics?: ModelDiagnostic[]): Promise<Map<string, Buffer>> {
  const files = new Map<string, Buffer>();
  const reportDirectoryReadFailure = (relative: string, cause: unknown) => {
    if ((cause as NodeJS.ErrnoException).code === 'ENOENT') return;
    if (!diagnostics) throw cause;
    diagnostics.push({ ...error('UNREADABLE_SEMANTIC_DIRECTORY', relative,
      `Could not inspect or list semantic directory; restore read access. ${(cause as Error).message}`), omittedOwner: {} });
  };
  const hasSemanticDirectory = async (directory: string, relative: string): Promise<boolean> => {
    const stat = await fs.lstat(directory).catch(cause => { reportDirectoryReadFailure(relative, cause); });
    if (!stat) return false;
    if (stat.isDirectory()) return true;
    const message = `${directory} must be a directory, not a file or symbolic link.`;
    if (!diagnostics) throw new Error(`INVALID_SEMANTIC_DIRECTORY: ${message}`);
    diagnostics.push({ ...error('INVALID_SEMANTIC_DIRECTORY', relative, message), omittedOwner: {} });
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
          const item = error('UNSAFE_SEMANTIC_UNIT', `${relative}/${name}`, 'Formal source must be a regular file or directory, not a link or special file.');
          if (!diagnostics) throw new Error(`${item.code}: ${item.path}: ${item.message}`);
          diagnostics.push({ ...item, omittedOwner: {} });
        }
        continue;
      }
      if (name.startsWith('.') && (!includeHiddenDeltaUnits || (entry.isFile() && isIgnoredDeltaFile(name)))) continue;
      if (Buffer.isBuffer(entry.name) && !entry.name.equals(Buffer.from(name))) {
        const message = `Invalid UTF-8 name (bytes: ${entry.name.toString('hex')}); rename the entry before retrying.`;
        if (!diagnostics) throw new Error(`NON_UTF8_UNIT_PATH: ${directory}: ${message}`);
        diagnostics.push({ ...error('NON_UTF8_UNIT_PATH', relative, message), omittedOwner: {} });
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
          diagnostics.push({ ...error('UNREADABLE_SEMANTIC_UNIT', child, `Could not read semantic unit: ${(cause as Error).message}`), omittedOwner: {} });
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
  return ['INVALID_SEMANTIC_DIRECTORY', 'UNREADABLE_SEMANTIC_DIRECTORY', 'NON_UTF8_UNIT_PATH',
    'NON_UTF8_UNIT_CONTENT', 'UNREADABLE_SEMANTIC_UNIT', 'UNSAFE_SEMANTIC_UNIT'].includes(item.code);
}

/** Only a Delta whose decoded header says ADDED can introduce the addressed identity. */
export function omittedUnitOwner(data: Record<string, unknown>, origin: 'formal' | 'delta'): NonNullable<ModelDiagnostic['omittedOwner']> {
  return {
    entity: readEntity(data),
    ...(typeof data.identity === 'string' && IDENTITY_PATTERN.test(data.identity) ? { identity: data.identity } : {}),
    ...(origin === 'delta' ? { operation: readDeltaOperation(data.operation) ?? null } : {}),
  };
}

export function undecodableUnit(file: string, line: number): ModelDiagnostic {
  return { ...error('NON_UTF8_UNIT_CONTENT', file, 'Semantic unit is not valid UTF-8; save it as UTF-8 before retrying.'), line };
}

export function decodeSemanticFiles(files: ReadonlyMap<string, Buffer>, diagnostics?: ModelDiagnostic[], origin: 'formal' | 'delta' = 'formal', onWarning?: YamlWarningSink): Map<string, string> {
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
