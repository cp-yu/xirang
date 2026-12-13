import { issueMessage } from '../utils/output.js';
import { repairSuffix } from '../core/artifact-repair.js';
import { createTwoFilesPatch, OMIT_HEADERS } from 'diff';
import { stringify } from 'yaml';
import { compileChangeDelta } from '../core/change-compiler.js';
import type { ChangeDiagnostic } from '../core/semantic-diff.js';
import type { DeltaEntry } from '../core/model/delta.js';
import { serializeSection } from '../core/model/serializer.js';
import { relationshipIdentity, type DeltaOperation, type ModelElement, type SemanticModel } from '../core/model/types.js';
import { getAvailableChanges } from './workflow/shared.js';

type Operation = DeltaOperation | 'UNCHANGED';
const mark = { ADDED: '+', MODIFIED: '~', REMOVED: '-', UNCHANGED: '=' };
interface Pair<T> { before?: T; after?: T }
interface Entry extends Pair<object> {
  entity: string; identity: string; operation: Operation;
  fields?: string[]; children?: string[];
  sections?: (Pair<string> & { title: string; operation: Operation })[];
}

function catalog(model: SemanticModel) {
  const values = new Map<string, object>();
  const elements = new Map<string, ModelElement>();
  for (const element of model.elements) {
    elements.set(element.declaration.identity, element);
    values.set(`element:${element.declaration.identity}`, element.declaration);
  }
  for (const [type, items] of [['element-kind', model.elementKinds], ['relationship-kind', model.relationshipKinds], ['authored-view', model.views]] as const) {
    for (const item of items) values.set(`${type}:${item.identity}`, item);
  }
  for (const rel of model.relationships) values.set(`relationship:${relationshipIdentity(rel)}`, rel);
  return { values, elements };
}

function projection(base: SemanticModel, target: SemanticModel, delta: DeltaEntry[], identities: string[], all: boolean) {
  const before = catalog(base);
  const after = catalog(target);
  const changes = new Map<string, { op?: DeltaOperation; sections: Map<string, DeltaOperation> }>();
  for (const { identity, entity, operation } of delta) {
    const section = entity === 'section';
    const sep = identity.indexOf('#');
    const key = section ? `element:${identity.slice(0, sep)}` : `${entity === 'element-declaration' ? 'element' : entity}:${identity}`;
    const change = changes.get(key) ?? { sections: new Map<string, DeltaOperation>() };
    if (section) change.sections.set(identity.slice(sep + 1), operation);
    else change.op = operation;
    changes.set(key, change);
  }
  const keys = new Set([...before.values.keys(), ...after.values.keys()]);
  const selected = identities.length ? identities.map(id => {
    const matches = [...keys].filter(k => !k.startsWith('relationship:') && (k === id || k.slice(k.indexOf(':') + 1) === id));
    if (matches.length !== 1) throw new Error(matches.length ? `Ambiguous identity '${id}': ${matches.join(', ')}` : `Unknown identity '${id}'`);
    return matches[0];
  }) : [...changes.keys()].sort();
  const detail = all || identities.length > 0;
  const entries = selected.map((key): Entry => {
    const i = key.indexOf(':');
    const entity = key.slice(0, i), identity = key.slice(i + 1);
    const change = changes.get(key);
    const operation = change?.op ?? (change ? 'MODIFIED' : 'UNCHANGED');
    const prev = before.values.get(key), next = after.values.get(key);
    const entry: Entry = { entity, identity, operation };
    if (entity === 'relationship') return { ...entry, ...(prev ?? next), identity: identity.split('\0').join('|') };
    if (detail) Object.assign(entry, { before: prev, after: next });
    if (entity === 'element') {
      const old = before.elements.get(identity), now = after.elements.get(identity);
      const fields = ['kind', 'parent', 'title', 'definition'] as const;
      entry.fields = fields.filter(f => old?.declaration[f] !== now?.declaration[f]);
      if (detail) entry.children = target.elements.filter(e => e.declaration.parent === identity).map(e => e.declaration.identity).sort();
      const prior = new Map(old?.sections.map(s => [s.name, s])), current = new Map(now?.sections.map(s => [s.name, s]));
      entry.sections = [];
      for (const title of new Set([...current.keys(), ...prior.keys()])) {
        const a = prior.get(title), b = current.get(title);
        const op = change?.sections.get(title) ?? (!a ? 'ADDED' : !b ? 'REMOVED' : 'UNCHANGED');
        if (detail || op !== 'UNCHANGED') entry.sections.push({ title, operation: op, ...(detail ? { before: a && serializeSection(a), after: b && serializeSection(b) } : {}) });
      }
    }
    return entry;
  });
  return { entries };
}

function lines({ before, after }: Pair<string>): string {
  if (before === after) return after ?? '';
  if (before === undefined || after === undefined) return (after ?? before ?? '').split('\n').map(l => (before === undefined ? '+' : '-') + l).join('\n');
  return createTwoFilesPatch('', '', before + '\n', after + '\n', '', '', { context: Infinity, headerOptions: OMIT_HEADERS }).replace(/\n$/, '');
}

function markdown({ entries }: ReturnType<typeof projection>): string {
  if (!entries.length) return 'No change entries.';
  const output: string[] = [];
  for (const e of entries) {
    const header = `${mark[e.operation]} ${e.entity} ${e.identity} (${e.operation})`;
    if (!e.before && !e.after) {
      output.push([header, ...(e.fields ?? []), ...(e.sections ?? []).map(s => `${mark[s.operation]} ${s.title}`)].join('  '));
      continue;
    }
    const yaml = (v?: object) => v && stringify(v, { lineWidth: 0 }).replace(/\n$/, '');
    if (output.length) output.push('');
    output.push(`## ${header}`, lines({ before: yaml(e.before), after: yaml(e.after) }));
    if (e.children) output.push(`Children: ${e.children.join(', ') || '(none)'}`);
    for (const s of e.sections ?? []) output.push(`\n### ${s.operation}: ${s.title}`, lines(s));
  }
  return output.join('\n');
}

export async function expectedCommand(change: string, identities: string[], options: { all?: boolean; json?: boolean }) {
  if (options.all && identities.length) throw new Error('Use either identities or --all, not both.');
  const root = process.cwd();
  const active = await getAvailableChanges(root);
  if (!active.includes(change)) throw new Error(`No active Change '${change}'. Available changes: ${active.sort().join(', ') || '(none)'}`);
  const issues: ChangeDiagnostic[] = [];
  let result: ReturnType<typeof projection> | undefined;
  let failure: string | undefined;
  try {
    const { base, compiled, delta } = await compileChangeDelta(root, change, { onYamlWarning: issue => issues.push(issue) });
    issues.push(...compiled.diagnostics);
    if (compiled.valid && compiled.target) result = projection(base.model, compiled.target, delta.entries, identities, !!options.all);
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    failure = error.message;
  }
  if (issues.length || failure !== undefined) {
    console.error(options.json ? JSON.stringify({
      ...(failure !== undefined && { code: 'COMMAND_ERROR', message: failure }), ...(issues.length && { issues }),
    }) : [...issues.map(i => issueMessage(i) + repairSuffix(i)), ...(failure !== undefined ? [failure] : [])].join('\n'));
  }
  if (result) console.log(options.json ? JSON.stringify(result) : markdown(result));
  else process.exitCode = 1;
}
