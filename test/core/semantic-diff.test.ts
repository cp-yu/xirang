import { describe, expect, it } from 'vitest';
import { parseSemanticModelFiles } from '../../src/core/model/parser.js';
import { createSemanticDiff, semanticModelFingerprint } from '../../src/core/semantic-diff.js';

describe('Semantic Model comparison', () => {
  it('ignores user metadata in comparison and fingerprints', () => {
    const model = (elementMetadata = '', relationshipMetadata = '') => {
      const parsed = parseSemanticModelFiles([
        ['elements/service.md', `---\nidentity: service\ndefinition: Service.\n${elementMetadata}---\n`],
        ['relationships/uses.yaml', `identity: uses\ndefinition: Uses.\nrelationships: []\n${relationshipMetadata}`],
      ]);
      expect(parsed.diagnostics).toEqual([]);
      return parsed.model;
    };
    const base = model('tags: [A, b]\nnodePresentation: { color: blue }\n', 'presentation: { color: red }\n');
    const target = model('tags: [B, a]\nnodePresentation: ignored\n');
    const currentFingerprint = semanticModelFingerprint(base);
    const changeFingerprint = semanticModelFingerprint(target);
    expect(changeFingerprint).toBe(currentFingerprint);
    expect(createSemanticDiff(base, target, {
      change: 'kind-comparison', valid: true, semanticModelFingerprint: currentFingerprint, changeFingerprint, diagnostics: [],
    }).entries).toEqual([]);
  });
});
