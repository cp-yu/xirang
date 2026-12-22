import { describe, expect, it } from 'vitest';
import { captureRelevantBaseline, classifyBaselineDrift } from '../../../src/core/record/baseline.js';
import type { DecisionRecordPayload } from '../../../src/core/record/types.js';
import type { SemanticModel } from '../../../src/core/model/types.js';

function model(): SemanticModel {
  return {
    elementKinds: [
      { identity: 'project', contract: 'optional', root: true, children: ['domain'], body: '' },
      { identity: 'domain', contract: 'optional', parents: ['project'], children: ['capability'], body: '' },
      { identity: 'capability', contract: 'required', parents: ['domain'], body: '' },
      { identity: 'unrelated', contract: 'optional', body: '' },
    ],
    relationshipKinds: [
      { identity: 'uses', sourceKinds: ['capability'], targetKinds: ['capability'], body: '' },
    ],
    elements: [
      { declaration: { identity: 'root', kind: 'project', parent: null, definition: 'Root.' }, sections: [] },
      { declaration: { identity: 'domain', kind: 'domain', parent: 'root', definition: 'Domain.' }, sections: [] },
      { declaration: { identity: 'a', kind: 'capability', parent: 'domain', definition: 'A.' }, sections: [] },
      { declaration: { identity: 'b', kind: 'capability', parent: 'domain', definition: 'B.' }, sections: [] },
      { declaration: { identity: 'other', kind: 'unrelated', parent: 'root', definition: 'Other.' }, sections: [] },
    ],
    relationships: [{ source: 'a', kind: 'uses', target: 'b' }],
  };
}

const payload: DecisionRecordPayload = {
  schemaVersion: 4, context: 'change', relatedIdentities: ['a'],
  entries: [{ identity: 'limit', nature: 'normative', decision: 'accepted' as const, content: '最多 5 本，闭馆日顺延。' }],
  structure: { elements: [], relationships: [], elementKinds: [], relationshipKinds: [] },
};

function withElement(base: SemanticModel, identity: string, kind: string, parent: string | null, definition = `${identity}.`): SemanticModel {
  const next = structuredClone(base);
  next.elements.push({ declaration: { identity, kind, parent, definition }, sections: [] });
  return next;
}

function edit(base: SemanticModel, mutate: (value: SemanticModel) => void): SemanticModel {
  const next = structuredClone(base);
  mutate(next);
  return next;
}

const element = (value: SemanticModel, identity: string) => value.elements.find(item => item.declaration.identity === identity)!;

/** A baseline as saved before the scope narrowed: the recursive closure, with full objects and no digests. */
function widerSavedBaseline(value: SemanticModel, identities: string[]) {
  const objects: Record<string, unknown> = {};
  const keep = (key: string, item: unknown) => { objects[key] = JSON.parse(JSON.stringify(item)); };
  for (const item of value.elements) if (identities.includes(item.declaration.identity)) keep(`element:${item.declaration.identity}`, item);
  return { modelState: 'present' as const, objects };
}

describe('关联上下文基准', () => {
  it('记录显式关联对象、直接 parent 与 Kind、直接相连的关系及其 Kind，不沿关系向外递归', () => {
    const baseline = captureRelevantBaseline(model(), payload);
    expect(baseline.modelState).toBe('present');
    expect(Object.keys(baseline.objects).sort()).toEqual([
      'element-kind:capability', 'element:a', 'element:domain',
      'relationship-kind:uses', 'relationship:a\u0000uses\u0000b',
    ].sort());
    expect(baseline.objects['element:a']).toMatchObject({ sections: [] });
    expect(captureRelevantBaseline(model(), { ...payload, relatedIdentities: [] }).objects).toEqual({});
  });

  it('范围外对象只留指纹作为证据，不保存正文', () => {
    const baseline = captureRelevantBaseline(model(), payload);
    expect(Object.keys(baseline.reached!)).toEqual(expect.arrayContaining(['element:b', 'element:root', 'element:other']));
    expect(Object.keys(baseline.reached!).some(key => key in baseline.objects)).toBe(false);
    expect(captureRelevantBaseline(null, payload)).toEqual({ modelState: 'absent', objects: {} });
  });

  it('结构部分引用的对象进入范围，其相关变化报告为 relevant', () => {
    const structural: DecisionRecordPayload = { ...payload, relatedIdentities: [], structure: {
      ...payload.structure,
      elements: [{ identity: 'b', parent: 'domain' }],
      relationships: [{ source: 'a', kind: 'uses', target: 'b', removed: true }],
    } };
    const baseline = captureRelevantBaseline(model(), structural);
    expect(baseline.objects).toHaveProperty('element:b');
    expect(baseline.objects).toHaveProperty('element:a');
    expect(baseline.objects).toHaveProperty('relationship-kind:uses');
    expect(baseline.objects).not.toHaveProperty('element:other');
    const changed = edit(model(), value => { element(value, 'b').declaration.definition = 'B changed.'; });
    expect(classifyBaselineDrift('old', 'new', baseline, changed, structural)).toMatchObject({
      status: 'relevant', related: [{ entity: 'element-declaration', identity: 'b', how: 'modified', fields: ['definition'] }],
    });
    const unrelated = edit(model(), value => { element(value, 'other').declaration.definition = 'Other changed.'; });
    expect(classifyBaselineDrift('old', 'new', baseline, unrelated, structural).status).toBe('unrelated');
  });

  it('uses the entity type of explicit Structure references without matching namesakes', () => {
    const structural: DecisionRecordPayload = { ...payload, relatedIdentities: [], structure: {
      ...payload.structure, elementKinds: [{ identity: 'new-kind', parents: ['domain'] }],
    } };
    const initial = model();
    const baseline = captureRelevantBaseline(initial, structural);
    expect(baseline.objects).toEqual({
      'element-kind:domain': initial.elementKinds[1], 'identity:new-kind': null,
    });
    const changedKind = edit(initial, value => { value.elementKinds[1].body = 'Updated domain Kind.'; });
    expect(classifyBaselineDrift('old', 'new', baseline, changedKind, structural).related).toEqual([
      { entity: 'element-kind', identity: 'domain', how: 'modified', fields: ['body'] },
    ]);
    const changedElement = edit(initial, value => { element(value, 'domain').declaration.definition = 'Different domain.'; });
    expect(classifyBaselineDrift('old', 'new', baseline, changedElement, structural).status).toBe('unrelated');
    const legacy = { modelState: 'present' as const, objects: { 'identity:new-kind': null } };
    expect(classifyBaselineDrift('old', 'new', legacy, changedElement, structural).status).toBe('unrelated');
  });

  it('区分不存在的模型、对象与后续出现的模型', () => {
    const absent = captureRelevantBaseline(null, { ...payload, context: 'build' });
    expect(classifyBaselineDrift('old', 'new', absent, model(), payload)).toMatchObject({
      status: 'relevant', related: expect.arrayContaining([{ entity: 'semantic-model', how: 'added' }]),
    });
    const missing = captureRelevantBaseline(model(), { ...payload, relatedIdentities: ['new'] });
    expect(missing.objects['identity:new']).toBeNull();
    expect(classifyBaselineDrift('same', 'same', missing, model(), { ...payload, relatedIdentities: ['new'] }).status).toBe('none');
    expect(classifyBaselineDrift('old', 'new', missing, withElement(model(), 'new', 'capability', 'domain'), { ...payload, relatedIdentities: ['new'] }))
      .toMatchObject({ status: 'relevant', related: expect.arrayContaining([{ entity: 'element-declaration', identity: 'new', how: 'added' }]) });
  });

  it('直接相关对象、其 parent、Kind、直接关系变化均为 relevant；无关变化为 unrelated', () => {
    const initial = model();
    const baseline = captureRelevantBaseline(initial, payload);
    expect(classifyBaselineDrift('same', 'same', baseline, initial, payload)).toMatchObject({ status: 'none', related: [] });
    const unrelated = edit(initial, value => { element(value, 'other').declaration.definition = '无关变化'; });
    expect(classifyBaselineDrift('old', 'new', baseline, unrelated, payload)).toMatchObject({ status: 'unrelated', related: [] });
    const cases: Array<[string, (value: SemanticModel) => void, object]> = [
      ['Contract', value => { element(value, 'a').sections.push({ name: '上限', body: 'SHALL 最多借阅三本。' }); },
        { entity: 'element-declaration', identity: 'a', how: 'modified', fields: ['sections'] }],
      ['parent', value => { element(value, 'domain').declaration.definition = '关联 parent 变化'; },
        { entity: 'element-declaration', identity: 'domain', how: 'modified', fields: ['definition'] }],
      ['Kind', value => { value.elementKinds.find(item => item.identity === 'capability')!.body = 'Updated Kind semantics.'; },
        { entity: 'element-kind', identity: 'capability', how: 'modified', fields: ['body'] }],
      ['Relationship Kind', value => { value.relationshipKinds[0].body = 'changed'; },
        { entity: 'relationship-kind', identity: 'uses', how: 'modified', fields: ['body'] }],
    ];
    for (const [, mutate, expected] of cases) {
      expect(classifyBaselineDrift('old', 'new', baseline, edit(initial, mutate), payload)).toMatchObject({ status: 'relevant', related: [expected] });
    }
  });

  it('直接相连的 Relationship 被移除时仍为 relevant，新增直接相连的 Relationship 也是', () => {
    const initial = model();
    const baseline = captureRelevantBaseline(initial, payload);
    const removed = edit(initial, value => { value.relationships = []; });
    expect(classifyBaselineDrift('old', 'new', baseline, removed, payload)).toMatchObject({
      status: 'relevant', related: [{ entity: 'relationship', source: 'a', kind: 'uses', target: 'b', how: 'removed' }],
    });
    const added = edit(initial, value => { value.relationships.push({ source: 'other', kind: 'uses', target: 'a' }); });
    expect(classifyBaselineDrift('old', 'new', baseline, added, payload)).toMatchObject({
      status: 'relevant', related: [{ entity: 'relationship', source: 'other', kind: 'uses', target: 'a', how: 'added' }],
    });
  });

  it('compares a new parent without treating the old parent as current context', () => {
    const initial = model();
    const baseline = captureRelevantBaseline(initial, payload);
    const moved = edit(initial, value => { element(value, 'a').declaration.parent = 'root'; element(value, 'domain').declaration.definition = 'Old parent changed.'; });
    const result = classifyBaselineDrift('old', 'new', baseline, moved, payload);
    expect(result.related).toEqual([{ entity: 'element-declaration', identity: 'a', how: 'modified', fields: ['parent'] }]);
    expect(result.reached.changes).toEqual([{ entity: 'element-declaration', identity: 'domain', how: 'modified' }]);
    const newParentChanged = edit(moved, value => { element(value, 'root').declaration.definition = 'New parent changed.'; });
    expect(classifyBaselineDrift('old', 'new', baseline, newParentChanged, payload).related)
      .toEqual([...result.related, { entity: 'element-declaration', identity: 'root', how: 'modified', fields: ['definition'] }]);
  });

  it('两跳以外的变化不阻塞，只作为 reached 证据报告', () => {
    const initial = model();
    const baseline = captureRelevantBaseline(initial, payload);
    const outside = edit(initial, value => {
      element(value, 'b').declaration.definition = 'Neighbor changed.';
      value.relationships.push({ source: 'b', kind: 'uses', target: 'other' });
      value.elements.pop();
    });
    const result = classifyBaselineDrift('old', 'new', baseline, outside, payload);
    expect(result.status).toBe('unrelated');
    expect(result.related).toEqual([]);
    expect(result.reached).toEqual({ complete: true, changes: [
      { entity: 'element-declaration', identity: 'b', how: 'modified' },
      { entity: 'element-declaration', identity: 'other', how: 'removed' },
      { entity: 'relationship', source: 'b', kind: 'uses', target: 'other', how: 'added' },
    ] });
  });

  it('按较宽旧范围保存的基准只按当前范围判定，不因范围外对象误判，也不虚构范围外计数', () => {
    const initial = model();
    // Saved by the recursive scope: a, its neighbor b, domain, root and the relationship between them.
    const legacy = widerSavedBaseline(initial, ['a', 'b', 'domain', 'root']);
    for (const relation of initial.relationships) legacy.objects[`relationship:${relation.source}\u0000${relation.kind}\u0000${relation.target}`] = relation;
    legacy.objects['element-kind:capability'] = initial.elementKinds[2];
    legacy.objects['element-kind:domain'] = initial.elementKinds[1];
    legacy.objects['relationship-kind:uses'] = initial.relationshipKinds[0];
    expect(classifyBaselineDrift('same', 'same', legacy, initial, payload).status).toBe('none');
    for (const [identity, definition] of [['b', 'B changed.'], ['root', 'Root changed.']]) {
      const outside = edit(initial, value => { element(value, identity).declaration.definition = definition; });
      expect(classifyBaselineDrift('old', 'new', legacy, outside, payload)).toEqual({
        status: 'unrelated', related: [],
        reached: { complete: false, changes: [{ entity: 'element-declaration', identity, how: 'modified' }] },
      });
    }
    const removedEdge = edit(initial, value => { value.relationships = []; });
    expect(classifyBaselineDrift('old', 'new', legacy, removedEdge, payload)).toMatchObject({
      status: 'relevant', related: [{ entity: 'relationship', source: 'a', kind: 'uses', target: 'b', how: 'removed' }], reached: { complete: false, changes: [] },
    });
    const changed = edit(initial, value => { element(value, 'a').declaration.definition = 'A changed.'; });
    expect(classifyBaselineDrift('old', 'new', legacy, changed, payload).status).toBe('relevant');
  });

  it('ignores retired fields in full objects and reached digests, without hiding real drift', () => {
    const initial = model();
    const saved = captureRelevantBaseline(initial, payload);
    const a = element(initial, 'a');
    saved.objects['element:a'] = { ...a, declaration: { ...a.declaration, title: 'A legacy' } };
    saved.objects['element-kind:capability'] = { ...initial.elementKinds[2], contractFormat: 'business-specification' };
    saved.reached!['element:b'].title = 'f'.repeat(64);
    saved.reached!['element:root'].title = 'e'.repeat(64);
    expect(classifyBaselineDrift('old', 'new', saved, initial, payload)).toEqual({
      status: 'none', related: [], reached: { complete: true, changes: [] },
    });
    expect(captureRelevantBaseline(initial, payload, saved).reached).toEqual(saved.reached);
    const { reached: _, ...incomplete } = saved;
    expect(classifyBaselineDrift('old', 'new', incomplete, initial, payload)).toEqual({
      status: 'unrelated', related: [], reached: { complete: false, changes: [] },
    });

    const moved = edit(initial, value => { element(value, 'a').declaration.parent = 'root'; });
    expect(classifyBaselineDrift('old', 'new', saved, moved, payload).related).toEqual([
      { entity: 'element-declaration', identity: 'a', how: 'modified', fields: ['parent'] },
    ]);

    const changed = edit(moved, value => {
      element(value, 'a').declaration.definition = 'New A.';
      element(value, 'root').declaration.definition = 'New root.';
      element(value, 'b').declaration.definition = 'New B.';
      value.elementKinds[2].contract = 'optional';
    });
    expect(classifyBaselineDrift('old', 'new', saved, changed, payload)).toEqual({
      status: 'relevant', related: [
        { entity: 'element-kind', identity: 'capability', how: 'modified', fields: ['contract'] },
        { entity: 'element-declaration', identity: 'a', how: 'modified', fields: ['definition', 'parent'] },
        { entity: 'element-declaration', identity: 'root', how: 'modified', fields: ['definition'] },
      ], reached: { complete: true, changes: [{ entity: 'element-declaration', identity: 'b', how: 'modified' }] },
    });
  });

  it('无序 Kind 约束重排不形成语义变化', () => {
    const initial = model();
    initial.elementKinds[2].parents = ['domain', 'project'];
    const saved = captureRelevantBaseline(initial, payload);
    const reordered = structuredClone(initial);
    reordered.elementKinds[2].parents!.reverse();
    expect(classifyBaselineDrift('old', 'new', saved, reordered, payload)).toMatchObject({ status: 'none', related: [] });
  });
});
