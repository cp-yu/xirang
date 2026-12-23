import { cliLiteral } from '../../utils/cli-text.js';
import { diagnosticKeySource } from '../yaml-diagnostic.js';
import { attachModelRepairs } from './repair.js';
import { compareUtf8Bytes } from '../candidate/canonical.js';
import { CONTRACT_STRUCTURE_GUIDANCE } from '../validation/constants.js';
import { isMarkdownBlank, parseDeltaSpec } from '../parsers/section-blocks.js';
import { frontmatterKeys, normalizeLineEndings, splitFrontmatter, type YamlWarningSink } from './frontmatter.js';
import {
  atMappingKey,
  malformedSectionHeader,
  omittedUnitOwner,
  parseRelationshipContainer,
  parseSectionBlock,
  parseUnit,
  readEntity,
  readRelationship,
} from './parser.js';
import {
  atSource,
  IDENTITY_PATTERN,
  relationshipFromIdentity,
  relationshipIdentity,
  relationshipLabel,
  type DiagnosticEntity,
  type DeltaOperation,
  readDeltaOperation,
  type ElementDeclaration,
  type ElementKind,
  type EntityType,
  type ModelDiagnostic,
  type ModelElement,
  type Relationship,
  type RelationshipKind,
  type Section,
  type SemanticModel,
} from './types.js';

export type Operation = DeltaOperation;

export type DeltaEntityType = EntityType | 'section' | 'relationship';

export interface DeltaEntry {
  operation: Operation;
  entity: DeltaEntityType;
  /** section entries use `<element identity>#<title>` */
  identity: string;
  /** MODIFIED units carry only supplied fields. REMOVED carries no content. */
  target?: unknown;
}

export interface SemanticDelta {
  entries: DeltaEntry[];
}

export interface ParsedDelta {
  delta: SemanticDelta;
  sources: Array<{ path: string; entities: Array<{ entity: DeltaEntityType; identity: string }>; navigationOnly?: true }>;
  diagnostics: ModelDiagnostic[];
}

export interface DeltaApplication {
  expected: SemanticModel;
  /** Storage-addressable identities affected by the delta; section entries resolve to their host Element. */
  touched: Set<string>;
  diagnostics: ModelDiagnostic[];
}

function error(code: string, file: string, message: string, identity?: string, entity?: DiagnosticEntity): ModelDiagnostic {
  return {
    level: 'error',
    code,
    path: file,
    message,
    ...(identity ? { identity } : {}),
    ...(entity ? { entity } : {}),
  };
}

function sectionEntry(operation: Operation, element: string, section: Section): DeltaEntry {
  return { operation, entity: 'section', identity: `${element}#${section.name}`, target: section };
}

const REMOVED_FIELDS = new Set(['operation', 'entity', 'identity']);

type DeltaHeader = Extract<ReturnType<typeof splitFrontmatter>, { ok: true }>;

function checkRemovedContent(file: string, entity: EntityType, identity: string, split: DeltaHeader, diagnostics: ModelDiagnostic[]): void {
  const issue = () => ({ ...error('DELTA_REMOVED_CONTENT_UNEXPECTED', file,
    `A \`REMOVED\` Entry for ${cliLiteral(entity)} ${cliLiteral(identity)} contains more than its identity.`, identity, entity),
    suggestion: 'Keep only `operation`, `entity` and `identity` in the frontmatter.' });
  for (const key of Object.keys(split.data)) {
    if (!REMOVED_FIELDS.has(key)) diagnostics.push(atMappingKey(issue(), diagnosticKeySource(split.data, key)));
  }
  // An Element unit may also hold independent Section operations in its body.
  if (entity === 'element-declaration') return;
  const first = split.body.split('\n').findIndex(line => !isMarkdownBlank(line));
  if (first >= 0) diagnostics.push({ ...issue(), line: split.bodyStartLine + first });
}

/** Line-addressed syntax findings shared by notation validation and compilation. */
export function sectionNotationIssues(plan: ReturnType<typeof parseDeltaSpec>, file: string, bodyStartLine: number, identity = ''): ModelDiagnostic[] {
  const diagnostics: ModelDiagnostic[] = [];
  const fileLine = (line: number) => bodyStartLine + line - 1;
  for (const bodyLine of plan.malformedOperationLines) {
    const line = fileLine(bodyLine);
    diagnostics.push({ ...error('DELTA_SECTION_HEADER_MALFORMED', file, `Malformed Section operation heading at line ${line}.`, identity), line,
      suggestion: 'Use `## ADDED Sections`, `## MODIFIED Sections` or `## REMOVED Sections`.' });
  }
  for (const line of plan.malformedSectionLines) {
    diagnostics.push(malformedSectionHeader(file, identity, fileLine(line)));
  }
  for (const bodyLine of plan.unscopedContentLines) {
    const line = fileLine(bodyLine);
    diagnostics.push({ ...error('DELTA_CONTENT_UNSCOPED', file, `Content at line ${line} is outside a Section operation.`, identity), line });
  }
  for (const bodyLine of plan.removedContentLines) {
    const line = fileLine(bodyLine);
    diagnostics.push({ ...error('DELTA_REMOVED_CONTENT_UNEXPECTED', file, `A Section under \`## REMOVED Sections\` contains more than its name at line ${line}.`, identity), line });
  }
  for (const { name, line } of plan.unscopedSections) {
    diagnostics.push({ ...error('DELTA_OPERATION_MISSING', file, `Section ${cliLiteral(name)} is outside a Section operation block.`, identity),
      line: fileLine(line), suggestion: CONTRACT_STRUCTURE_GUIDANCE });
  }
  for (const { name, line } of plan.duplicateSections) {
    diagnostics.push({ ...error('DELTA_OPERATION_BLOCK_DUPLICATE', file, `Duplicate operation block ${cliLiteral(`## ${name}`)}.`, identity), line: fileLine(line) });
  }
  for (const { name, line } of plan.unsupportedSections) {
    diagnostics.push({ ...error('DELTA_OPERATION_UNSUPPORTED', file,
      `Unsupported Section operation heading ${cliLiteral(`## ${name}`)}; expected \`## ADDED Sections\`, \`## MODIFIED Sections\` or \`## REMOVED Sections\`.`, identity),
      line: fileLine(line), suggestion: 'For a rename, remove the old Section under `## REMOVED Sections` and add the new Section under `## ADDED Sections`.' });
  }
  for (const operation of ['added', 'modified', 'removed'] as const) {
    const line = plan.operationLines[operation];
    if (line && plan[operation].length === 0) {
      diagnostics.push({ ...error('DELTA_OPERATION_BLOCK_EMPTY', file,
        `Operation block ${cliLiteral(`## ${operation.toUpperCase()} Sections`)} contains no Sections.`, identity),
        line: fileLine(line), suggestion: CONTRACT_STRUCTURE_GUIDANCE });
    }
  }
  if (!Object.keys(plan.operationLines).length && !plan.unscopedSections.length && !plan.unsupportedSections.length) {
    diagnostics.push({ ...error('DELTA_OPERATION_MISSING', file,
      'Section entries are outside a Section operation block.', identity), line: bodyStartLine, suggestion: CONTRACT_STRUCTURE_GUIDANCE });
  }
  return diagnostics;
}

function parseElementSections(file: string, identity: string, body: string, bodyStartLine: number, entries: DeltaEntry[], diagnostics: ModelDiagnostic[]): void {
  if (isMarkdownBlank(body)) return;
  const plan = parseDeltaSpec(body);
  diagnostics.push(...sectionNotationIssues(plan, file, bodyStartLine, identity));
  for (const block of plan.added) entries.push(sectionEntry('ADDED', identity, parseSectionBlock(block)));
  for (const block of plan.modified) entries.push(sectionEntry('MODIFIED', identity, parseSectionBlock(block)));
  for (const name of plan.removed) entries.push({ operation: 'REMOVED', entity: 'section', identity: `${identity}#${name}` });
}

function parseDeltaUnit(file: string, content: string, entries: DeltaEntry[], diagnostics: ModelDiagnostic[], onWarning?: YamlWarningSink): string | undefined {
  const split = splitFrontmatter(content, file, onWarning);
  if (!split.ok) {
    diagnostics.push({ ...error(split.code, file, split.message), omittedOwner: {} });
    return;
  }
  const entity = readEntity(split.data);
  const identity = split.data.identity;
  // A removal may not have an entity in the target model to validate.
  if (entity && typeof identity === 'string' && identity !== '' && !IDENTITY_PATTERN.test(identity)) {
    diagnostics.push(atSource(error('IDENTITY_INVALID', file, `Invalid identity for unit of type ${cliLiteral(entity)}.`, undefined, entity), 'identity'));
    return;
  }
  const start = diagnostics.length;
  parseFrontmatterEntry(file, split, entries, diagnostics);
  if (entity === 'element-declaration' && split.data.operation === undefined) {
    for (const issue of diagnostics.slice(start)) issue.declarationContextOnly = true;
  }
  if (!entity || typeof identity !== 'string' || identity === '') {
    const omittedOwner = omittedUnitOwner(split.data, 'delta');
    for (const issue of diagnostics.slice(start)) issue.omittedOwner = omittedOwner;
    return;
  }
  // Section ownership depends on the unit type and identity, not on a valid Declaration edit.
  if (entity === 'element-declaration') {
    parseElementSections(file, identity, split.body, split.bodyStartLine, entries, diagnostics);
    if (split.data.operation === undefined && !entries.length && diagnostics.length === start) return identity;
  }
}

function parseFrontmatterEntry(file: string, split: DeltaHeader, entries: DeltaEntry[], diagnostics: ModelDiagnostic[]): void {
  const { data, body } = split;
  const operation = readDeltaOperation(data.operation);
  const partial = operation === 'MODIFIED';
  const outcome = parseUnit(file, data, data.entity === 'element-declaration' ? '' : body, split.bodyStartLine, partial);
  if (Array.isArray(outcome)) {
    diagnostics.push(...outcome);
    return;
  }
  const { entity, identity } = outcome;
  if (operation === 'REMOVED') {
    checkRemovedContent(file, entity, identity, split, diagnostics);
    entries.push({ operation, entity, identity });
    return;
  }
  const locator = entity === 'element-declaration' && data.operation === undefined;
  const fields = frontmatterKeys(entity);
  const allowed = ['operation', 'entity', ...fields];
  const start = diagnostics.length;
  for (const key of Object.keys(data)) {
    const source = diagnosticKeySource(data, key);
    let issue: ModelDiagnostic | undefined;
    if (entity === 'element-declaration' && key === 'summary') {
      const retired = outcome.diagnostics.find(issue => issue.code === 'ELEMENT_SUMMARY_RETIRED')!;
      issue = { ...retired, entity };
    } else if (!allowed.includes(key)) {
      issue = {
        ...error('DELTA_FIELD_UNSUPPORTED', file,
          `Unsupported field ${cliLiteral(source.field)} in ${cliLiteral(entity)} ${cliLiteral(identity)}.`, identity, entity),
        suggestion: `Remove the field or use an allowed field: ${(locator ? ['entity', 'identity'] : allowed).map(cliLiteral).join(', ')}.`,
      };
    } else if (locator && key !== 'identity' && key !== 'entity') {
      issue = {
        ...error('DELTA_OPERATION_MISSING', file,
          `Element ${cliLiteral(identity)} has no operation for field ${cliLiteral(source.field)}.`, identity, entity),
        suggestion: 'Add `operation: MODIFIED` to change this field, or remove it to keep the Declaration unchanged.',
      };
    }
    if (issue) diagnostics.push(atMappingKey(issue, source));
  }
  if (locator || diagnostics.length > start) return;
  if (!operation) {
    diagnostics.push(atSource(error(data.operation === undefined ? 'DELTA_OPERATION_MISSING' : 'DELTA_OPERATION_INVALID',
      file, `${entity} delta unit requires an operation: ADDED, MODIFIED or REMOVED.`, identity, entity), 'operation'));
    return;
  }
  diagnostics.push(...outcome.diagnostics.map(item => ({ ...item, entity })));
  const unit = outcome.element?.declaration ?? outcome.elementKind ?? outcome.relationshipKind!;
  // The model parser supplies defaults for absent fields. Only authored keys belong to a patch.
  const target = partial ? Object.fromEntries([
    ...fields.filter(key => Object.hasOwn(data, key)).map(key => [key, data[key]]),
    ...('body' in unit && unit.body ? [['body', unit.body]] : []),
  ]) : unit;
  entries.push({ operation, entity, identity, target });
}

function parseDeltaContainer(file: string, content: string, entries: DeltaEntry[], diagnostics: ModelDiagnostic[], onWarning?: YamlWarningSink): void {
  const container = parseRelationshipContainer(file, content, onWarning);
  diagnostics.push(...container.diagnostics.map(issue => container.recognized ? issue : { ...issue, omittedOwner: {} }));
  if (!container.entries.length && !container.diagnostics.length) {
    diagnostics.push(atSource(error('DELTA_OPERATION_BLOCK_EMPTY', file, 'The Semantic Delta container has no Relationship entries.'), 'relationships'));
  }
  for (const item of container.entries) {
    const { entry, line } = item;
    const relationship = readRelationship(file, item);
    if ('level' in relationship) {
      diagnostics.push(relationship);
      continue;
    }
    const label = `${relationship.source} -[${relationship.kind}]-> ${relationship.target}`;
    if (entry.operation === 'MODIFIED') {
      diagnostics.push(atSource({ ...error('DELTA_RELATIONSHIP_MODIFIED_UNSUPPORTED', file,
        `Relationship ${cliLiteral(label)} does not support the \`MODIFIED\` operation; expected \`ADDED\` or \`REMOVED\`.`), line }, 'relationships', item.index, 'operation'));
      continue;
    }
    const operation = readDeltaOperation(entry.operation);
    if (!operation) {
      diagnostics.push(atSource({ ...error(
        entry.operation === undefined ? 'DELTA_OPERATION_MISSING' : 'DELTA_OPERATION_INVALID',
        file,
        entry.operation === undefined ? `Relationship ${cliLiteral(label)} is missing an \`operation\` field with value \`ADDED\` or \`REMOVED\`.`
          : `Invalid \`operation\` field for Relationship ${cliLiteral(label)}; expected \`ADDED\` or \`REMOVED\`.`,
      ), line }, 'relationships', item.index, 'operation'));
      continue;
    }
    entries.push({
      operation,
      entity: 'relationship',
      identity: relationshipIdentity(relationship),
      ...(operation === 'REMOVED' ? {} : { target: relationship }),
    });
  }
}

interface DeltaUnit {
  key: string;
  path: string;
  entries: DeltaEntry[];
}

function deltaIdentityLabel({ entity, identity }: DeltaEntry): string {
  return entity === 'relationship' ? relationshipLabel(relationshipFromIdentity(identity)) : identity;
}

function detectConflicts(units: DeltaUnit[], diagnostics: ModelDiagnostic[]): void {
  const seen = new Map<string, { operation: Operation; path: string }>();
  for (const { path, entries } of units) {
    const reported = new Set<string>();
    for (const entry of entries) {
      const key = `${entry.entity}\u0000${entry.identity}`;
      const previous = seen.get(key);
      if (previous) {
        if (reported.has(key)) continue;
        reported.add(key);
        const firstSource = previous.path === path ? '' : `; first declared in ${cliLiteral(previous.path)}`;
        diagnostics.push({ ...error('DELTA_OPERATION_CONFLICT', path,
          `Conflicting operations ${cliLiteral(previous.operation)} and ${cliLiteral(entry.operation)} on ${cliLiteral(entry.entity)} ${cliLiteral(deltaIdentityLabel(entry))}${firstSource}.`, entry.identity, entry.entity),
          suggestion: 'Keep only one operation for this identity in the Change.' });
      } else {
        seen.set(key, { operation: entry.operation, path });
      }
    }
  }
}

export function parseSemanticDeltaFiles(files: ReadonlyMap<string, string>, onWarning?: YamlWarningSink): ParsedDelta {
  const units: DeltaUnit[] = [];
  const sources: ParsedDelta['sources'] = [];
  const diagnostics: ModelDiagnostic[] = [];
  for (const [file, content] of [...files].sort(([left], [right]) => compareUtf8Bytes(left, right))) {
    const entries: DeltaEntry[] = [];
    const start = diagnostics.length;
    let locator: string | undefined;
    if (normalizeLineEndings(content).startsWith('---\n')) locator = parseDeltaUnit(file, content, entries, diagnostics, onWarning);
    else parseDeltaContainer(file, content, entries, diagnostics, onWarning);
    if (diagnostics.length > start) attachModelRepairs(diagnostics.slice(start), content, true);
    // A Declaration edit must not change the order of additions split across files.
    const first = entries.find(entry => entry.entity === 'section') ?? entries[0];
    if (first) units.push({ key: `${first.entity}\u0000${first.identity}`, path: file, entries });
    const entities = entries.map(({ entity, identity }) => ({ entity, identity }));
    if (locator) entities.push({ entity: 'element-declaration', identity: locator });
    if (entities.length > 0) sources.push({ path: file, entities, ...(locator ? { navigationOnly: true } : {}) });
  }
  // Preserve the author's order within each unit, but derive cross-unit order from identity, not path.
  units.sort((left, right) => compareUtf8Bytes(left.key, right.key));
  detectConflicts(units, diagnostics);
  return { delta: { entries: units.flatMap(unit => unit.entries) }, sources, diagnostics };
}

interface ApplyState {
  elements: Map<string, ModelElement>;
  elementKinds: Map<string, ElementKind>;
  relationshipKinds: Map<string, RelationshipKind>;
  relationships: Map<string, Relationship>;
  /** element identities whose state entry is already an independent copy owned by this apply */
  ownedElements: Set<string>;
}

function cloneState(base: SemanticModel): ApplyState {
  return {
    elements: new Map(base.elements.map(item => [item.declaration.identity, item])),
    elementKinds: new Map(base.elementKinds.map(item => [item.identity, item])),
    relationshipKinds: new Map(base.relationshipKinds.map(item => [item.identity, item])),
    relationships: new Map(base.relationships.map(item => [relationshipIdentity(item), item])),
    ownedElements: new Set(),
  };
}

/** Clones a host element plus its sections array on the first section write, so the base is never mutated. */
function ensureOwnedElement(state: ApplyState, host: string): ModelElement | undefined {
  const element = state.elements.get(host);
  if (!element) return undefined;
  if (state.ownedElements.has(host)) return element;
  const owned: ModelElement = {
    declaration: element.declaration,
    sections: [...element.sections],
  };
  state.elements.set(host, owned);
  state.ownedElements.add(host);
  return owned;
}

const missingTargetCode = {
  ADDED: 'DELTA_ADDED_TARGET_MISSING',
  MODIFIED: 'DELTA_MODIFIED_TARGET_MISSING',
  REMOVED: 'DELTA_REMOVED_TARGET_MISSING',
} satisfies Record<Operation, string>;

/** A Kind patch may delete optional fields. A null Element parent instead denotes the Project Root. */
function unitTarget(entry: DeltaEntry, current: unknown): unknown {
  if (entry.operation === 'ADDED') return entry.target;
  const next = { ...current as object, ...entry.target as Record<string, unknown> };
  if (entry.entity !== 'element-declaration') {
    for (const key of Object.keys(next)) if (next[key] === null) delete next[key];
  }
  return next;
}

function applyEntry(state: ApplyState, entry: DeltaEntry, touched: Set<string>, diagnostics: ModelDiagnostic[]): void {
  if (entry.entity === 'section') {
    const [host, ...rest] = entry.identity.split('#');
    const name = rest.join('#');
    const element = state.elements.get(host);
    if (!element) {
      diagnostics.push(error(missingTargetCode[entry.operation], '', `Section ${cliLiteral(name)} has no host Element ${cliLiteral(host)}.`, entry.identity, 'section'));
      return;
    }
    const index = element.sections.findIndex(item => item.name === name);
    if (index >= 0 && element.sections.some((item, position) => position > index && item.name === name)) {
      diagnostics.push(error('SECTION_NAME_DUPLICATE', '', `Duplicate Sections for ${cliLiteral(entry.identity)} in the current Semantic Model.`, entry.identity, 'section'));
      return;
    }
    const owned = ensureOwnedElement(state, host)!;
    if (entry.operation === 'ADDED') {
      if (index >= 0) {
        diagnostics.push({ ...error('DELTA_ADDED_TARGET_EXISTS', '', `Section ${cliLiteral(entry.identity)} already exists and cannot be added.`, entry.identity, 'section'),
          suggestion: 'Use `## MODIFIED Sections` to change an existing Section.' });
        return;
      }
      owned.sections.push(entry.target as Section);
    } else if (index < 0) {
      diagnostics.push({ ...error(missingTargetCode[entry.operation], '', `Section ${cliLiteral(entry.identity)} does not exist for operation ${cliLiteral(entry.operation)}.`, entry.identity, 'section'),
        ...(entry.operation === 'MODIFIED' && { suggestion: 'Use `## ADDED Sections` to create a Section.' }) });
      return;
    } else if (entry.operation === 'REMOVED') {
      owned.sections.splice(index, 1);
    } else {
      owned.sections[index] = entry.target as Section;
    }
    touched.add(host);
    return;
  }

  const collection: Map<string, unknown> = entry.entity === 'element-declaration' ? state.elements
    : entry.entity === 'element-kind' ? state.elementKinds
      : entry.entity === 'relationship-kind' ? state.relationshipKinds
        : state.relationships;
  const exists = collection.has(entry.identity);

  if (entry.operation === 'ADDED' && exists) {
    diagnostics.push(error('DELTA_ADDED_TARGET_EXISTS', '', `Entry of type ${cliLiteral(entry.entity)} and identity ${cliLiteral(deltaIdentityLabel(entry))} already exists.`, entry.identity, entry.entity));
    return;
  }
  if (entry.operation !== 'ADDED' && !exists) {
    diagnostics.push(error(missingTargetCode[entry.operation], '', `Entry of type ${cliLiteral(entry.entity)} and identity ${cliLiteral(deltaIdentityLabel(entry))} does not exist for operation ${cliLiteral(entry.operation)}.`, entry.identity, entry.entity));
    return;
  }

  if (entry.operation === 'REMOVED') collection.delete(entry.identity);
  else if (entry.entity === 'element-declaration') {
    const previous = state.elements.get(entry.identity);
    state.elements.set(entry.identity, {
      declaration: unitTarget(entry, previous?.declaration) as ElementDeclaration,
      sections: previous?.sections ?? [],
    });
  } else collection.set(entry.identity, unitTarget(entry, collection.get(entry.identity)));
  touched.add(entry.identity);
}

export function applySemanticDelta(base: SemanticModel, delta: SemanticDelta): DeltaApplication {
  const state = cloneState(base);
  const touched = new Set<string>();
  const diagnostics: ModelDiagnostic[] = [];
  const sections: DeltaEntry[] = [];
  const removals: DeltaEntry[] = [];
  for (const entry of delta.entries) {
    if (entry.entity === 'section') sections.push(entry);
    else if (entry.entity === 'element-declaration' && entry.operation === 'REMOVED') removals.push(entry);
    else applyEntry(state, entry, touched, diagnostics);
  }
  // Add hosts before applying their Sections; retire hosts only after validating Section removals.
  const removedElements = new Set(removals.map(entry => entry.identity));
  for (const entry of sections) {
    const [host] = entry.identity.split('#', 1);
    if (entry.operation !== 'REMOVED' && removedElements.has(host)) {
      diagnostics.push(error('DELTA_SECTION_HOST_REMOVED', '',
        `Section ${cliLiteral(entry.identity)} targets removed Element ${cliLiteral(host)} with operation ${cliLiteral(entry.operation)}.`, entry.identity, 'section'));
    } else applyEntry(state, entry, touched, diagnostics);
  }
  for (const entry of removals) applyEntry(state, entry, touched, diagnostics);
  return {
    expected: {
      elementKinds: [...state.elementKinds.values()],
      relationshipKinds: [...state.relationshipKinds.values()],
      elements: [...state.elements.values()],
      relationships: [...state.relationships.values()],
    },
    touched,
    diagnostics,
  };
}
