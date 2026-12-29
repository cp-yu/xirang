import { describe, expect, it } from 'vitest';
import {
  applyRecordPatch,
  compareStructure,
  diffStructure,
  summarizeRecord,
  validateRecordStructure,
} from '../../../src/core/record/structure.js';
import type { DecisionRecordPayload, RecordStructure } from '../../../src/core/record/types.js';
import type { SemanticModel } from '../../../src/core/model/types.js';

const structure = (value: Partial<RecordStructure> = {}): RecordStructure => ({
  elements: [], relationships: [], relationshipKinds: [], ...value,
});
const entry = (identity: string, nature: 'normative' | 'informative' = 'normative') => ({ identity, nature, decision: 'accepted' as const, content: `${identity} 内容` });
const payload = (value: Partial<DecisionRecordPayload> = {}): DecisionRecordPayload => ({
  schemaVersion: 6, context: 'change', entries: [], structure: structure(), ...value,
});

const element = (identity: string, parent: string | null, definition = `${identity} 定义`) => ({
  declaration: { identity, parent, definition }, sections: [],
});
const model: SemanticModel = {
  relationshipKinds: [{ identity: 'depends-on', definition: 'Depends on the target.' }],
  elements: [element('root', null), element('x', 'root'), element('y', 'root'), element('d', 'x')],
  relationships: [{ source: 'x', kind: 'depends-on', target: 'y' }],
};

describe('按部分更新记录', () => {
  const eighteen = payload({ entries: Array.from({ length: 18 }, (_, index) => entry(`e${index}`)) });

  it('只 upsert 与修改提及的条目，其余逐字不变', () => {
    const next = applyRecordPatch(eighteen, {
      entries: { upsert: [{ identity: 'e3', nature: 'normative', decision: 'accepted' as const, content: '修改后' }, { identity: 'new', nature: 'informative', decision: 'accepted' as const, content: '新增' }] },
    });
    expect(next.entries).toHaveLength(19);
    expect(next.entries.filter(item => !['e3', 'new'].includes(item.identity))).toEqual(eighteen.entries.filter(item => item.identity !== 'e3'));
    expect(next.entries[3]).toEqual({ identity: 'e3', nature: 'normative', decision: 'accepted' as const, content: '修改后' });
    expect(summarizeRecord(next)).toEqual({ entries: 19, normativeEntries: 18, decisions: { pending: 0, accepted: 19, excluded: 0 }, elements: 0, relationships: 0, relationshipKinds: 0 });
  });

  it('概况分别统计条目性质与决策，空条目仍报告结构且多次调用不改输入', () => {
    const pending = { ...entry('pending'), decision: 'pending' as const };
    const input = payload({
      entries: [pending, entry('accepted'), { ...entry('excluded'), decision: 'excluded' },
        { ...entry('info-pending', 'informative'), decision: 'pending' }, entry('info-accepted', 'informative'),
        { ...entry('info-excluded', 'informative'), decision: 'excluded' }, pending],
      structure: structure({
        elements: [{ identity: 'x' }],
        relationships: [{ source: 'x', kind: 'uses', target: 'y' }],
        relationshipKinds: [{ identity: 'uses' }],
      }),
    });
    const before = structuredClone(input);
    const first = summarizeRecord(input);
    expect(first).toEqual({ entries: 7, normativeEntries: 4, decisions: { pending: 3, accepted: 2, excluded: 2 }, elements: 1, relationships: 1, relationshipKinds: 1 });
    const second = summarizeRecord(input);
    expect(second).toEqual(first);
    expect(second).not.toBe(first);
    expect(second.decisions).not.toBe(first.decisions);
    expect(summarizeRecord({ ...input, entries: [] })).toEqual({ entries: 0, normativeEntries: 0, decisions: { pending: 0, accepted: 0, excluded: 0 }, elements: 1, relationships: 1, relationshipKinds: 1 });
    expect(input).toEqual(before);
  });

  it('结构对象按字段合并，clear 移除字段而 parent: null 表示 Project Root', () => {
    const before = payload({ structure: structure({ elements: [{ identity: 'd', note: 'Preserved note.', parent: 'x' }] }) });
    const merged = applyRecordPatch(before, { structure: { upsert: { elements: [{ identity: 'd', definition: 'D 定义' }] } } });
    expect(merged.structure.elements).toEqual([{ identity: 'd', note: 'Preserved note.', parent: 'x', definition: 'D 定义' }]);
    const cleared = applyRecordPatch(merged, { structure: { upsert: { elements: [{ identity: 'd', parent: null, clear: ['definition'] }] } } });
    expect(cleared.structure.elements).toEqual([{ identity: 'd', note: 'Preserved note.', parent: null }]);
  });

  it('replaces whole tag sets, preserves equivalent stored tags, and clears optional fields independently', () => {
    const confirmed = { identity: 'd', tags: ['One', 'Two'], note: '' };
    const before = payload({ structure: structure({ elements: [confirmed], relationshipKinds: [{ identity: 'depends-on' }] }) });
    const upsert = (elements: object[]) => applyRecordPatch(before, { structure: { upsert: { elements } } });
    const equivalent = upsert([{ identity: 'd', tags: ['two', 'one'] }]);
    expect(equivalent.structure.elements).toEqual([confirmed]);
    expect(diffStructure(before.structure, equivalent.structure).modified).toEqual([]);
    expect(diffStructure(before.structure, structure({ ...before.structure, elements: [{ ...confirmed, tags: ['two', 'one'] }] })).modified).toEqual([]);
    const emptied = upsert([{ identity: 'd', tags: [], clear: ['note'] }]);
    expect(diffStructure(before.structure, emptied.structure).modified).toEqual([{
      ref: { element: 'd' }, changedFields: [{ field: 'tags', before: ['One', 'Two'], after: [] }],
      addedFields: [], clearedFields: [{ field: 'note', before: '' }],
    }]);
    const completed = applyRecordPatch(emptied, { structure: { upsert: {
      elements: [{ identity: 'd', clear: ['tags'] }],
      relationshipKinds: [{ identity: 'depends-on', definition: 'Confirmed meaning.' }],
    } } });
    expect(diffStructure(emptied.structure, completed.structure).modified).toEqual([
      { ref: { element: 'd' }, addedFields: [], changedFields: [], clearedFields: [{ field: 'tags', before: [] }] },
      { ref: { relationshipKind: 'depends-on' }, addedFields: [{ field: 'definition', after: 'Confirmed meaning.' }], changedFields: [], clearedFields: [] },
    ]);
  });

  it('撤回使对象回到未确认，区别于 removed: true 的目标删除', () => {
    const before = payload({ structure: structure({
      elements: [{ identity: 'd', parent: 'x' }, { identity: 'e', removed: true }],
      relationships: [{ source: 'x', kind: 'depends-on', target: 'y' }],
    }) });
    const withdrawn = applyRecordPatch(before, { structure: { withdraw: { elements: ['e'], relationships: [{ source: 'x', kind: 'depends-on', target: 'y' }] } } });
    expect(withdrawn.structure.elements).toEqual([{ identity: 'd', parent: 'x' }]);
    expect(withdrawn.structure.relationships).toEqual([]);
    const removed = applyRecordPatch(before, { structure: { upsert: { elements: [{ identity: 'd', removed: true, clear: ['parent'] }] } } });
    expect(removed.structure.elements[0]).toEqual({ identity: 'd', removed: true });
  });

  it.each([
    [{}, 'RECORD_PATCH_EMPTY'],
    [{ entries: { remove: ['missing'] } }, 'RECORD_PATCH_TARGET_UNKNOWN'],
    [{ structure: { withdraw: { elements: ['missing'] } } }, 'RECORD_PATCH_TARGET_UNKNOWN'],
    [{ entries: { upsert: [entry('a')], remove: ['a'] } }, 'RECORD_PATCH_CONFLICT'],
    [{ structure: { upsert: { elements: [{ identity: 'a', parent: null, clear: ['parent'] }] } } }, 'RECORD_PATCH_CONFLICT'],
    [{ structure: { upsert: { elements: [{ identity: 'a', clear: ['sections'] }] } } }, 'RECORD_PATCH_INVALID'],
    [{ structure: { upsert: { elements: [{ identity: 'a', title: 'Legacy' }] } } }, 'RECORD_PATCH_INVALID'],
    [{ structure: { upsert: { elements: [{ identity: 'a', clear: ['title'] }] } } }, 'RECORD_PATCH_INVALID'],
    [{ structure: { upsert: { elementKinds: [{ identity: 'x', contractFormat: 'business-specification' }] } } }, 'RECORD_PATCH_INVALID'],
    [{ structure: { upsert: { elementKinds: [{ identity: 'x', clear: ['contractFormat'] }] } } }, 'RECORD_PATCH_INVALID'],
    [{ context: 'build' }, 'RECORD_PATCH_INVALID'],
    [{ entries: { remove: ['a'] } }, 'RECORD_PAYLOAD_EMPTY'],
  ])('拒绝空、冲突、越界或清空记录的补丁 %#', (patch, code) => {
    expect(() => applyRecordPatch(payload({ entries: [entry('a')] }), patch)).toThrow(expect.objectContaining({ code }));
  });
});

describe('返回确认内容的相对变化', () => {
  it('分开报告修改已确认字段、补充新字段与移除字段', () => {
    const before = structure({ elements: [{ identity: 'd', note: 'Preserved note.', parent: 'x' }, { identity: 'gone', parent: 'x' }] });
    const after = structure({
      elements: [{ identity: 'd', parent: 'y', definition: '新定义' }, { identity: 'n', parent: 'x' }],
      relationships: [{ source: 'x', kind: 'depends-on', target: 'd' }],
    });
    expect(diffStructure(before, after)).toEqual({
      added: [
        { ref: { element: 'n' }, after: { identity: 'n', parent: 'x' } },
        { ref: { relationship: { source: 'x', kind: 'depends-on', target: 'd' } }, after: { source: 'x', kind: 'depends-on', target: 'd' } },
      ],
      modified: [{
        ref: { element: 'd' },
        changedFields: [{ field: 'parent', before: 'x', after: 'y' }],
        addedFields: [{ field: 'definition', after: '新定义' }],
        clearedFields: [{ field: 'note', before: 'Preserved note.' }],
      }],
      withdrawn: [{ ref: { element: 'gone' }, before: { identity: 'gone', parent: 'x' } }],
    });
    expect(diffStructure(after, after)).toEqual({ added: [], modified: [], withdrawn: [] });
  });

  it('compares only specified fields and distinguishes an empty tag set from a missing field', () => {
    const tagged = { ...model, elements: [...model.elements, { declaration: { identity: 'tagged', parent: 'root', definition: 'Tagged.', tags: ['CLI', '查询'], note: 'Exact note' }, sections: [] }] };
    expect(compareStructure(structure({ elements: [{ identity: 'tagged', tags: ['查询', 'cli'] }, { identity: 'd', note: '' }, { identity: 'x', tags: [] }] }), tagged)).toEqual([
      { ref: { element: 'tagged' }, status: 'unchanged' },
      { ref: { element: 'd' }, status: 'modified', fields: [{ field: 'note', record: '', model: null }] },
      { ref: { element: 'x' }, status: 'modified', fields: [{ field: 'tags', record: [], model: null }] },
    ]);
  });

  it('对照当前模型推导新增、修改、删除或一致', () => {
    const derived = compareStructure(structure({
      elements: [
        { identity: 'd', parent: 'x' },
        { identity: 'y', parent: 'x' },
        { identity: 'n', parent: 'x' },
        { identity: 'x', removed: true },
        { identity: 'ghost', removed: true },
      ],
      relationships: [{ source: 'x', kind: 'depends-on', target: 'y', removed: true }],
      relationshipKinds: [{ identity: 'depends-on', definition: 'Depends on the target.' }],
    }), model);
    expect(derived.map(item => [item.ref, item.status])).toEqual([
      [{ element: 'd' }, 'unchanged'],
      [{ element: 'y' }, 'modified'],
      [{ element: 'n' }, 'added'],
      [{ element: 'x' }, 'removed'],
      [{ element: 'ghost' }, 'unchanged'],
      [{ relationship: { source: 'x', kind: 'depends-on', target: 'y' } }, 'removed'],
      [{ relationshipKind: 'depends-on' }, 'unchanged'],
    ]);
    expect(derived[1].fields).toEqual([{ field: 'parent', record: 'x', model: 'root' }]);
    expect(compareStructure(structure({ elements: [{ identity: 'd', parent: 'x' }] }), null)[0].status).toBe('added');
  });
});

describe('校验记录结构与上下文', () => {
  it('Relationship Kind、parent 与 Relationship 端点必须解析到当前模型或记录中未删除的对象', () => {
    const diagnostics = validateRecordStructure(structure({
      elements: [
        { identity: 'a', parent: 'ghost-parent' },
        { identity: 'b', parent: 'x' },
        { identity: 'c', parent: 'b' },
        { identity: 'z', parent: null },
        { identity: 'x', removed: true },
      ],
      relationships: [
        { source: 'c', kind: 'depends-on', target: 'nowhere' },
        { source: 'c', kind: 'ghost-rel', target: 'y' },
        { source: 'x', kind: 'depends-on', target: 'y', removed: true },
      ],
    }), model);
    expect(diagnostics.map(({ message: _message, ...diagnostic }) => diagnostic)).toEqual([
      { code: 'ELEMENT_PARENT_UNKNOWN', identity: 'a', field: 'parent' },
      { code: 'ELEMENT_PARENT_UNKNOWN', identity: 'b', field: 'parent' },
      { code: 'RELATIONSHIP_ENDPOINT_UNKNOWN', relationship: { source: 'c', kind: 'depends-on', target: 'nowhere' }, field: 'target' },
      { code: 'RELATIONSHIP_KIND_UNKNOWN', relationship: { source: 'c', kind: 'ghost-rel', target: 'y' }, field: 'kind' },
    ]);
  });

  it('连续校验独立覆盖对象且不修改模型或记录', () => {
    const first = structure({
      elements: [{ identity: 'x', removed: true }, { identity: 'y', parent: 'x' }, { identity: 'root', parent: null }],
      relationships: [{ source: 'd', kind: 'depends-on', target: 'x' }],
      relationshipKinds: [{ identity: 'depends-on', removed: true }],
    });
    const second = structure({
      elements: [{ identity: 'd', parent: 'x' }, { identity: 'n', parent: null }],
      relationships: [{ source: 'd', kind: 'depends-on', target: 'x' }],
    });
    const originalModel = structuredClone(model);
    const originalFirst = structuredClone(first);
    const originalSecond = structuredClone(second);
    const firstDiagnostics = [
      { code: 'ELEMENT_PARENT_UNKNOWN', message: 'Parent Element `x` is not in the current Semantic Model or Decision Record.', identity: 'y', field: 'parent' },
      { code: 'RELATIONSHIP_ENDPOINT_UNKNOWN', message: 'Relationship endpoint `x` is not in the current Semantic Model or Decision Record.', relationship: { source: 'd', kind: 'depends-on', target: 'x' }, field: 'target' },
      { code: 'RELATIONSHIP_KIND_UNKNOWN', message: 'Relationship Kind `depends-on` is not in the current Semantic Model or Decision Record.', relationship: { source: 'd', kind: 'depends-on', target: 'x' }, field: 'kind' },
    ];
    expect(validateRecordStructure(first, model)).toEqual(firstDiagnostics);
    expect(validateRecordStructure(second, model)).toEqual([]);
    expect(validateRecordStructure(first, model)).toEqual(firstDiagnostics);
    expect(validateRecordStructure(structure(), model)).toEqual([]);
    expect(model).toEqual(originalModel);
    expect(first).toEqual(originalFirst);
    expect(second).toEqual(originalSecond);
  });

  it('无 Semantic Model 时只按记录自身解析', () => {
    const own = structure({
      relationshipKinds: [{ identity: 'uses' }],
      elements: [{ identity: 'root', parent: null }, { identity: 'a', parent: 'root' }],
      relationships: [{ source: 'a', kind: 'uses', target: 'root' }],
    });
    expect(validateRecordStructure(own, null)).toEqual([]);
    expect(validateRecordStructure(structure({ elements: [{ identity: 'a', parent: 'x' }] }), null).map(item => item.code))
      .toEqual(['ELEMENT_PARENT_UNKNOWN']);
  });
});
