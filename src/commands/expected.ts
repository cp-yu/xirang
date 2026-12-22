import path from 'node:path';
import { exportFailureReason, exportSemanticModel } from '../core/model/export.js';
import { reportDiagnostic, reportIssue, resultData, setExitCode } from '../utils/output.js';
import { cliLiteral } from '../utils/cli-text.js';
import { diffArrays } from 'diff';
import { stringify } from 'yaml';
import { compileChangeDelta } from '../core/change-compiler.js';
import {
  CHANGE_LEGEND, changeCounts, changeObjects, changeObjectsWithBefore, declarationSummary, operationMark, renderChangeIndex, renderCounts, sectionContent,
  type ChangeObject, type ElementChangeObject, type FieldChangeObject, type RelationshipChangeObject,
} from '../core/change-diff-renderer.js';
import type { ChangeDiagnostic } from '../core/semantic-diff.js';
import { relationshipLabel, type SemanticModel } from '../core/model/types.js';
import { nearestMatches } from '../utils/match.js';
import { getAvailableChanges } from './workflow/shared.js';

type Operation = ChangeObject['operation'] | 'UNCHANGED';
type Fields = Record<string, unknown>;
type Membership = 'added' | 'removed' | 'unchanged';
type DetailEntity = ElementChangeObject['entity'] | FieldChangeObject['entity'];

interface SectionDetail { title: string; operation: Operation; content?: string; included?: false }
interface Detail {
  entity: DetailEntity;
  identity: string;
  operation: Operation;
  change: Partial<ElementChangeObject['change'] & FieldChangeObject['change']>;
  target: { declaration?: Fields; sections?: SectionDetail[] } | Fields | null;
  hierarchy?: { basis: 'expected'; parent: string | null; children: { identity: string; membership: Membership }[] } | null;
}
/** What the text form needs beyond the JSON: the complete current and expected field sets. */
interface Rendered {
  detail: Detail;
  fieldsBefore?: Fields;
  fieldsAfter?: Fields;
  sections: { title: string; operation: Operation; before?: string; after?: string; included: boolean }[];
}

class SelectionError extends Error {
  constructor(readonly code: 'IDENTITY_AMBIGUOUS' | 'IDENTITY_UNKNOWN', message: string, readonly candidates: string[]) {
    super(message);
  }
}

const DECLARATION_FIELDS = ['kind', 'parent', 'title', 'definition'] as const;

function catalog(model: SemanticModel) {
  const entries = new Map<string, Fields>();
  for (const element of model.elements) entries.set(`element:${element.declaration.identity}`, element.declaration as unknown as Fields);
  for (const [entity, items] of [['element-kind', model.elementKinds], ['relationship-kind', model.relationshipKinds]] as const) {
    for (const item of items) entries.set(`${entity}:${item.identity}`, item as unknown as Fields);
  }
  return entries;
}

function select(identities: string[], base: SemanticModel, target: SemanticModel): string[] {
  const keys = new Set([...catalog(base).keys(), ...catalog(target).keys()]);
  return identities.map(id => {
    const matches = [...keys].filter(key => key === id || key.slice(key.indexOf(':') + 1) === id);
    if (matches.length === 1) return matches[0];
    if (matches.length) {
      throw new SelectionError('IDENTITY_AMBIGUOUS', `Identity ${cliLiteral(id)} matches more than one semantic object.`, matches.sort());
    }
    const known = [...new Set([...keys].map(key => key.slice(key.indexOf(':') + 1)))];
    throw new SelectionError('IDENTITY_UNKNOWN', `Unknown identity ${cliLiteral(id)} in the current or Expected Semantic Model.`, nearestMatches(id, known));
  });
}

function withoutIdentity(entity: Fields | undefined): Fields | undefined {
  if (!entity) return undefined;
  const { identity: _identity, ...fields } = entity;
  return fields;
}

/** The field values before the Change: the expected ones with every changed field put back. */
function fieldsBeforeChange(operation: Operation, after: Fields | undefined, fields: string[], before: Fields | undefined): Fields | undefined {
  if (operation === 'ADDED') return undefined;
  if (operation === 'REMOVED') return before;
  const result = { ...after };
  for (const field of fields) {
    if (before && field in before) result[field] = before[field];
    else delete result[field];
  }
  return result;
}

function elementDetail(identity: string, index: ElementChangeObject | undefined, base: SemanticModel, target: SemanticModel, all: boolean): Rendered {
  const now = target.elements.find(element => element.declaration.identity === identity);
  const operation: Operation = index?.operation ?? 'UNCHANGED';
  const change = index?.change ?? { declaration: [], sections: [] };
  const after = now && Object.fromEntries(DECLARATION_FIELDS.map(field => [field, now.declaration[field]]));
  const sections: Rendered['sections'] = [];
  for (const section of now?.sections ?? []) {
    const changed = change.sections.find(item => item.title === section.name);
    const sectionOperation: Operation = changed?.operation ?? 'UNCHANGED';
    sections.push({
      title: section.name, operation: sectionOperation, before: changed?.before, after: sectionContent(section),
      included: !(all && sectionOperation === 'UNCHANGED'),
    });
  }
  for (const removed of change.sections.filter(item => item.operation === 'REMOVED')) {
    sections.push({ title: removed.title, operation: 'REMOVED', before: removed.before, included: true });
  }
  const baseChildren = new Set(base.elements.filter(element => element.declaration.parent === identity).map(element => element.declaration.identity));
  const children = new Map<string, Membership>();
  for (const element of target.elements.filter(item => item.declaration.parent === identity)) {
    children.set(element.declaration.identity, baseChildren.has(element.declaration.identity) ? 'unchanged' : 'added');
  }
  for (const child of baseChildren) if (!children.has(child)) children.set(child, 'removed');
  return {
    detail: {
      entity: 'element', identity, operation, change,
      target: now ? {
        declaration: after,
        sections: sections.filter(item => item.operation !== 'REMOVED').map(({ title, operation: op, after: content, included }): SectionDetail =>
          included ? { title, operation: op, content } : { title, operation: op, included: false }),
      } : null,
      hierarchy: now ? {
        basis: 'expected' as const, parent: now.declaration.parent,
        children: [...children].sort(([left], [right]) => left.localeCompare(right)).map(([child, membership]) => ({ identity: child, membership })),
      } : null,
    },
    fieldsAfter: after,
    fieldsBefore: fieldsBeforeChange(operation, after, change.declaration, change.before),
    sections,
  };
}

function fieldDetail(entity: FieldChangeObject['entity'], identity: string, index: FieldChangeObject | undefined, after: Fields | undefined): Rendered {
  const operation: Operation = index?.operation ?? 'UNCHANGED';
  const change = index?.change ?? { fields: [] };
  const target = withoutIdentity(after);
  return {
    detail: { entity, identity, operation, change, target: target ?? null },
    fieldsAfter: target,
    fieldsBefore: fieldsBeforeChange(operation, target, change.fields, change.before),
    sections: [],
  };
}

/** Unified diff with the whole text as context; each unchanged line appears once. */
function textDiff(before: string | undefined, after: string | undefined, indent = ''): string[] {
  if (before === after) return after?.split('\n').map(line => indent + line) ?? [];
  return diffArrays(before?.split('\n') ?? [], after?.split('\n') ?? []).flatMap(({ added, removed, value }) => {
    const prefix = added ? '+' : removed ? '-' : ' ';
    return value.map(line => prefix + indent + line);
  });
}

function fieldText(value: unknown): string | undefined {
  if (value === undefined || typeof value === 'string') return value;
  return stringify(value, { lineWidth: 0, aliasDuplicateObjects: false }).replace(/\n$/, '');
}

function fieldDiff(field: string, before: unknown, after: unknown): string[] {
  const previous = fieldText(before);
  const current = fieldText(after);
  // Multiline strings and nonempty collections share a single label, outside the line comparison.
  const block = [before, after].some(value => typeof value === 'string' ? value.includes('\n')
    : value !== null && typeof value === 'object' && Object.keys(value).length > 0);
  if (block) {
    const prefix = previous === undefined ? '+' : current === undefined ? '-' : '';
    return [`${prefix}${field}:`, ...textDiff(previous, current, '  ')];
  }
  return textDiff(previous === undefined ? undefined : `${field}: ${previous}`, current === undefined ? undefined : `${field}: ${current}`);
}

function renderDetail({ detail, fieldsBefore, fieldsAfter, sections }: Rendered): string[] {
  const mark = operationMark(detail.operation);
  const element = detail.entity === 'element';
  const header = `## ${mark} ${detail.entity} ${detail.identity}`;
  const lines = [element ? `${header}  declaration: ${declarationSummary(detail.change.declaration ?? [])}` : header];
  if (detail.hierarchy) {
    const children = detail.hierarchy.children.map(({ identity, membership }) =>
      identity + (membership === 'added' ? '(+)' : membership === 'removed' ? '(-)' : '')).join(', ') || '(none)';
    lines.push(`hierarchy (expected model; not changes): parent=${detail.hierarchy.parent ?? '(none)'}; children=${children}`);
  }
  const fields = new Set([...Object.keys(fieldsAfter ?? {}), ...Object.keys(fieldsBefore ?? {})]);
  for (const field of fields) lines.push(...fieldDiff(field, fieldsBefore?.[field], fieldsAfter?.[field]));
  for (const section of sections) {
    lines.push('', `### ${operationMark(section.operation)} ${section.title}`);
    if (!section.included) continue;
    lines.push(...textDiff(section.operation === 'UNCHANGED' ? section.after : section.before, section.after));
  }
  return lines;
}

function renderObject(object: RelationshipChangeObject): string[] {
  return [`## ${operationMark(object.operation)} relationship ${relationshipLabel(object)}`];
}

export async function expectedCommand(change: string, identities: string[], options: { all?: boolean; export?: string; json?: boolean }) {
  const fail = () => setExitCode(1);
  if (options.export !== undefined && (identities.length || options.all)) {
    reportDiagnostic({ code: 'ARGUMENT_INVALID', message: '`--export` cannot be combined with explicit identities or `--all`.' });
    return fail();
  }
  if (options.all && identities.length) {
    reportDiagnostic({ code: 'ARGUMENT_INVALID', message: 'Explicit identities cannot be combined with `--all`.',
      suggestion: 'Pass identities to read selected objects, or `--all` to read every changed object.' });
    return fail();
  }
  const root = process.cwd();
  const active = (await getAvailableChanges(root)).sort();
  if (!active.includes(change)) {
    reportDiagnostic({ code: 'CHANGE_UNKNOWN', message: `Unknown active Change ${cliLiteral(change)}.`, candidates: active,
      suggestion: active.length ? `Select an active Change: ${active.map(cliLiteral).join(', ')}.` : undefined });
    return fail();
  }
  const warnings: ChangeDiagnostic[] = [];
  const compiled = await compileChangeDelta(root, change, { onYamlWarning: issue => warnings.push(issue) }).finally(() => {
    for (const warning of warnings) reportIssue(warning);
  });
  for (const issue of compiled.compiled.diagnostics) reportIssue(issue);
  const target = compiled.compiled.valid ? compiled.compiled.target : null;
  if (!target) return fail();

  if (options.export !== undefined) {
    const directory = path.resolve(root, options.export);
    try {
      exportSemanticModel(root, directory, target);
    } catch (error) {
      reportDiagnostic({ code: 'MODEL_EXPORT_FAILED', path: directory,
        message: `Cannot export the Expected Semantic Model to ${cliLiteral(directory)}: ${exportFailureReason(error, directory)}.` });
      return fail();
    }
    if (options.json) resultData({ change, directory });
    else console.log(`Expected Semantic Model — ${change}\ndirectory: ${directory}`);
    return;
  }

  const diff = compiled.compiled.diff;
  const index = changeObjects(diff);
  if (identities.length === 0 && !options.all) {
    const counts = changeCounts(index);
    if (options.json) resultData({ change, counts, objects: index });
    else console.log([
      `Expected changes — ${change}  (${CHANGE_LEGEND})`,
      renderCounts(counts),
      ...(index.length ? renderChangeIndex(index) : ['No change entries.']),
    ].join('\n'));
    return;
  }

  const objects = changeObjectsWithBefore(diff);
  const base = compiled.base.model;
  const detail = (entity: string, identity: string): Rendered => {
    const object = objects.find(item => item.entity === entity && 'identity' in item && item.identity === identity);
    return entity === 'element'
      ? elementDetail(identity, object as ElementChangeObject | undefined, base, target, !!options.all)
      : fieldDetail(entity as FieldChangeObject['entity'], identity, object as FieldChangeObject | undefined,
        catalog(target).get(`${entity}:${identity}`));
  };
  let rendered: (Rendered | RelationshipChangeObject)[];
  try {
    rendered = identities.length
      ? select(identities, base, target).map(key => detail(key.slice(0, key.indexOf(':')), key.slice(key.indexOf(':') + 1)))
      : index.map(object => object.entity === 'relationship' ? object : detail(object.entity, object.identity));
  } catch (error) {
    if (!(error instanceof SelectionError)) throw error;
    reportDiagnostic({ code: error.code, message: error.message, candidates: error.candidates,
      suggestion: error.code === 'IDENTITY_AMBIGUOUS' ? `Use a qualified identity: ${error.candidates.map(cliLiteral).join(', ')}.`
        : error.candidates.length ? `Did you mean: ${error.candidates.map(cliLiteral).join(', ')}?` : undefined });
    return fail();
  }
  const isRelationship = (item: Rendered | RelationshipChangeObject): item is RelationshipChangeObject => 'source' in item;
  if (options.json) {
    resultData({ change, objects: rendered.map(item => isRelationship(item) ? item : item.detail) });
    return;
  }
  const blocks = rendered.map(item => (isRelationship(item) ? renderObject(item) : renderDetail(item)).join('\n'));
  console.log(blocks.length ? blocks.join('\n\n') : 'No change entries.');
}
