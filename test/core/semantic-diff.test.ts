import { describe, expect, it } from 'vitest';
import { parseSemanticModelFiles } from '../../src/core/model/parser.js';
import { createSemanticDiff, semanticModelFingerprint } from '../../src/core/semantic-diff.js';

describe('Semantic Model comparison', () => {
  it('ignores legacy presentation fields in Kind comparison and fingerprints', () => {
    const model = (elementMetadata = '', relationshipMetadata = '') => {
      const parsed = parseSemanticModelFiles([
        ['metamodel/service.md', `---\nentity: element-kind\nidentity: service\ncontract: optional\n${elementMetadata}---\n`],
        ['metamodel/uses.md', `---\nentity: relationship-kind\nidentity: uses\n${relationshipMetadata}---\n`],
      ]);
      expect(parsed.diagnostics).toEqual([]);
      return parsed.model;
    };
    const base = model('nodePresentation: { color: blue }\n', 'presentation: { color: red }\n');
    const target = model('nodePresentation: ignored\n');
    const currentFingerprint = semanticModelFingerprint(base);
    const changeFingerprint = semanticModelFingerprint(target);
    expect(changeFingerprint).toBe(currentFingerprint);
    expect(createSemanticDiff(base, target, {
      change: 'kind-comparison', valid: true, semanticModelFingerprint: currentFingerprint, changeFingerprint, diagnostics: [],
    }).entries).toEqual([]);
  });
});
