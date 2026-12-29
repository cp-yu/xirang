import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { parseDecisionRecord, renderDecisionRecord } from '../../../src/core/record/document.js';
import type { DecisionRecordDocument } from '../../../src/core/record/types.js';

const identity = fc.stringMatching(/^[A-Za-z0-9._-]{1,16}$/);
const content = fc.oneof(fc.string({ minLength: 1, maxLength: 80 }).filter(value => value.trim().length > 0), fc.constantFrom('第一行\n第二行', 'a: b', '<!-- XIRANG:SEMANTIC_MODEL_BASELINE', '- item'));
const document: fc.Arbitrary<DecisionRecordDocument> = fc.record({
  metadata: fc.record({
    entity: fc.constant('decision-record' as const), semanticModelFingerprint: fc.stringMatching(/^[a-f0-9]{64}$/),
  }),
  payload: fc.record({
    schemaVersion: fc.constant(6 as const), context: fc.constant('build' as const),
    entries: fc.uniqueArray(fc.record({ identity, nature: fc.constantFrom('normative' as const, 'informative' as const), decision: fc.constantFrom('pending' as const, 'accepted' as const, 'excluded' as const), content }), { minLength: 1, maxLength: 5, selector: item => item.identity }),
    structure: fc.record({
      elements: fc.uniqueArray(fc.record({
        identity, parent: fc.option(identity, { nil: null }), definition: content,
        tags: fc.uniqueArray(identity, { selector: tag => tag.toLowerCase(), maxLength: 3 }), note: fc.oneof(content, fc.constant('')),
      }, { requiredKeys: ['identity'] }), { maxLength: 4, selector: item => item.identity }),
      relationships: fc.uniqueArray(fc.record({ source: identity, kind: identity, target: identity }), { maxLength: 3, selector: item => `${item.source}\0${item.kind}\0${item.target}` }),
      relationshipKinds: fc.uniqueArray(fc.record({ identity, definition: content }, { requiredKeys: ['identity'] }), { maxLength: 3, selector: item => item.identity }),
    }),
  }),
});

describe('Decision Record 文档属性', () => {
  it('任意合法条目无损往返并确定性序列化', () => {
    fc.assert(fc.property(document, value => {
      const rendered = renderDecisionRecord(value);
      expect(parseDecisionRecord(rendered)).toEqual(value);
      expect(renderDecisionRecord(parseDecisionRecord(rendered))).toBe(rendered);
    }), { numRuns: 150 });
  });
});
