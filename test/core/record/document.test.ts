import { describe, expect, it } from 'vitest';
import { normalizeRecordPayload, parseDecisionRecord, parseRecordForListing, parseRecordRouting, renderDecisionRecord } from '../../../src/core/record/document.js';
import type { DecisionRecordDocument, DecisionRecordPayload } from '../../../src/core/record/types.js';

const emptyStructure = { elements: [], relationships: [], relationshipKinds: [] };
const payload: DecisionRecordPayload = {
  schemaVersion: 6, context: 'build',
  entries: [
    { identity: 'loan-limit', nature: 'normative', decision: 'accepted' as const, content: '最多借阅 5 本；闭馆日顺延。\n当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行（缺少 C）。' },
    { identity: 'rationale', nature: 'informative', decision: 'accepted' as const, content: '用户要求保留的方案说明：explorationId 和 slug。' },
  ],
  structure: {
    elements: [
      { identity: 'library', parent: null, definition: '借阅服务。', tags: ['全量', 'Library'], note: '历史背景。\n不作承诺。' },
      { identity: 'fines', parent: 'library', tags: [], note: '' },
      { identity: 'legacy', removed: true },
    ],
    relationships: [
      { source: 'library', kind: 'depends-on', target: 'fines' },
      { source: 'library', kind: 'depends-on', target: 'legacy', removed: true },
    ],
    relationshipKinds: [{ identity: 'depends-on', definition: '依赖另一个 Element。' }],
  },
};
const document: DecisionRecordDocument = {
  metadata: { entity: 'decision-record', semanticModelFingerprint: 'f'.repeat(64) },
  payload,
};

describe('Decision Record 文档', () => {
  it.each([40, 64])('round-trips a full %i-character commit and no snapshot', size => {
    const source = { ...document, metadata: { ...document.metadata, baseCommit: '1'.repeat(size) } };
    const rendered = renderDecisionRecord(source);
    expect(rendered).not.toMatch(/relatedIdentities|SEMANTIC_MODEL_BASELINE/);
    expect(parseDecisionRecord(rendered)).toEqual(source);
    expect(parseRecordRouting(Buffer.from(rendered))).toEqual(source.metadata);
    expect(() => parseDecisionRecord(rendered + '<!-- XIRANG:SEMANTIC_MODEL_BASELINE\nobjects: {}\n-->\n')).toThrow();
  });

  it('以条目与结构两部分往返，保留顺序、多行内容与部分字段声明', () => {
    expect(normalizeRecordPayload(payload)).toEqual(payload);
    expect(parseDecisionRecord(renderDecisionRecord(document))).toEqual(document);
  });

  it('rejects the retired entity in full and routing-only reads', () => {
    const current = renderDecisionRecord(document);
    expect(current).toContain('entity: decision-record');
    const oldFormat = current.replace('entity: decision-record', 'entity: confirmed-design-record');
    for (const read of [
      () => parseDecisionRecord(oldFormat, 'old.md'),
      () => parseRecordRouting(Buffer.from(oldFormat), 'old.md'),
    ]) {
      let failure;
      try { read(); } catch (error) { failure = error; }
      expect(failure).toMatchObject({
        code: 'RECORD_METADATA_INVALID',
        repair: { templatePath: expect.stringContaining('record.md') },
      });
    }
  });

  it('lists only a safely identified older version and header even when its payload is not usable', () => {
    const current = renderDecisionRecord({ ...document, metadata: { ...document.metadata, change: 'example' }, payload: { ...payload, context: 'change', structure: emptyStructure } });
    const old = current.slice(0, current.indexOf('schemaVersion:')) + '# comment\n{context: obsolete, schemaVersion: 5, entries: wrong}\n';
    expect(parseRecordForListing(Buffer.from(old), 'old.md')).toEqual({
      metadata: { ...document.metadata, change: 'example' }, unsupportedVersion: 5,
    });
    expect(() => parseDecisionRecord(old, 'old.md')).toThrow(expect.objectContaining({ code: 'RECORD_VERSION_UNSUPPORTED' }));
    for (const invalid of [
      old.replace('schemaVersion: 5', 'schemaVersion: 5, schemaVersion: 6'),
      old.replace('schemaVersion: 5', 'schemaVersion: "5"'),
      old.replace('schemaVersion: 5', 'schemaVersion: 7'),
      old.replace('schemaVersion: 5', 'schemaVersion: [5]'),
      old.replace('change: example', 'change: [example]'),
      old.replace('change: example', '&binding change: uncertain\n*binding : example'),
      old.replace('context: obsolete, schemaVersion: 5', 'name: &ver schemaVersion, *ver : 6, schemaVersion: 5'),
      old.replace('entity: decision-record', 'entity: unknown'),
      old.replace('entries: wrong', 'entries: [wrong'),
    ]) expect(() => parseRecordForListing(Buffer.from(invalid), 'old.md')).toThrow();
  });

  it('rejects retired fields in otherwise current stored records', () => {
    const source = renderDecisionRecord(document);
    expect(() => parseDecisionRecord(source.replace('definition: 借阅服务。', 'kind: module\n      definition: 借阅服务。')))
      .toThrow(expect.objectContaining({ code: 'RECORD_PAYLOAD_INVALID', field: ['structure', 'elements', 0, 'kind'] }));
    expect(() => parseDecisionRecord(source.replace('definition: 借阅服务。', 'title: example\n      definition: 借阅服务。')))
      .toThrow(expect.objectContaining({ code: 'RECORD_PAYLOAD_INVALID', field: ['structure', 'elements', 0, 'title'] }));
  });

  it('只有条目或只有结构都可表达确认内容，缺省部分规范化为空', () => {
    expect(normalizeRecordPayload({ schemaVersion: 6, context: 'build', entries: payload.entries }))
      .toEqual({ ...payload, structure: emptyStructure });
    expect(normalizeRecordPayload({ schemaVersion: 6, context: 'build', structure: { elements: [{ identity: 'a', parent: null }] } }))
      .toEqual({ schemaVersion: 6, context: 'build', entries: [], structure: { ...emptyStructure, elements: [{ identity: 'a', parent: null }] } });
  });

  it.each([
    { ...payload, entries: [], structure: emptyStructure },
    { ...payload, context: 'unknown' },
    { ...payload, entries: [{ identity: 'a', nature: 'normative', content: '内容' }] },
    { ...payload, entries: [{ ...payload.entries[0], decision: 'unknown' }] },
    { ...payload, entries: [{ identity: 'a', nature: 'normative', decision: 'accepted' as const, content: ' ' }] },
    { ...payload, entries: [{ identity: '../a', nature: 'normative', decision: 'accepted' as const, content: '内容' }] },
    { ...payload, entries: [payload.entries[0], payload.entries[0]] },
    { ...payload, entries: [{ ...payload.entries[0], operation: 'REMOVED' }] },
    { ...payload, relatedIdentities: ['root', 'root'] },
    { ...payload, unknown: true },
    { ...payload, structure: { ...emptyStructure, elements: [{ identity: 'a', operation: 'ADDED' }] } },
    { ...payload, structure: { ...emptyStructure, elements: [{ identity: 'a', sections: [] }] } },
    { ...payload, structure: { ...emptyStructure, elements: [{ identity: 'a' }, { identity: 'a', parent: null }] } },
    { ...payload, structure: { ...emptyStructure, elements: [{ identity: 'a', removed: true, parent: null }] } },
    { ...payload, structure: { ...emptyStructure, elements: [{ identity: 'a', removed: false }] } },
    { ...payload, structure: { ...emptyStructure, relationships: [{ source: 'a', kind: 'k' }] } },
    { ...payload, structure: { ...emptyStructure, relationships: [{ source: 'a', kind: 'k', target: 'b' }, { source: 'a', kind: 'k', target: 'b' }] } },
    { ...payload, structure: { ...emptyStructure, elementKinds: [] } },
    { ...payload, structure: { elements: [{ identity: 'a', tags: ['CLI', 'cli'] }] } },
    { ...payload, structure: { elements: [{ identity: 'a', tags: [' '] }] } },
    { ...payload, structure: { elements: [{ identity: 'a', tags: [1] }] } },
    { ...payload, structure: { elements: [{ identity: 'a', tags: null }] } },
    { ...payload, structure: { elements: [{ identity: 'a', note: null }] } },
    { ...payload, structure: { elements: [{ identity: 'a', removed: true, tags: [] }] } },
    { ...payload, structure: { relationshipKinds: [{ identity: 'k', definition: ' ' }] } },
    { ...payload, structure: { relationshipKinds: [{ identity: 'k', removed: true, definition: 'Retired.' }] } },
    { ...payload, structure: { relationshipKinds: [{ identity: 'k', sourceKinds: [] }] } },
    { ...payload, structure: { ...emptyStructure, relationshipKinds: [{ identity: 'k', unsupported: {} }] } },
    { ...payload, structure: { ...emptyStructure, unsupported: [] } },
  ])('拒绝非法、空或携带差量操作的记录 %#', value => {
    expect(() => normalizeRecordPayload(value)).toThrow();
  });

  it('明确拒绝旧版本记录与旧结构格式，不隐式转换', () => {
    for (const value of [
      { elementKinds: [], relationshipKinds: [], elements: [], relationships: [] },
      { ...payload, schemaVersion: 1 },
      { ...payload, schemaVersion: 3 },
      { schemaVersion: 2, context: 'build', entries: payload.entries },
    ]) {
      expect(() => normalizeRecordPayload(value)).toThrow(expect.objectContaining({ code: 'RECORD_VERSION_UNSUPPORTED' }));
    }
    expect(() => parseDecisionRecord('---\nentity: change-structural-definition\n---\nelements: []\n'))
      .toThrow(expect.objectContaining({ code: 'RECORD_VERSION_UNSUPPORTED' }));
  });

  it('拒绝损坏的指纹、提交标识和未知元数据', () => {
    for (const metadata of [
      { ...document.metadata, semanticModelFingerprint: 'invalid' },
      { ...document.metadata, baseCommit: '1'.repeat(39) },
      { ...document.metadata, baseCommit: 'z'.repeat(40) },
      { ...document.metadata, unknown: true },
    ]) expect(() => renderDecisionRecord({ ...document, metadata })).toThrow();
  });
});
