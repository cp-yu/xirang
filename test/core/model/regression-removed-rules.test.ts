import { describe, expect, it } from 'vitest';
import { applySemanticDelta, parseSemanticDeltaFiles } from '../../../src/core/model/delta.js';
import { parseSemanticModel } from '../../../src/core/model/parser.js';
import { serializeElementUnit } from '../../../src/core/model/serializer.js';
import { validateSemanticModel } from '../../../src/core/model/validator.js';
import type { SemanticModel } from '../../../src/core/model/types.js';
import { createModelRoot } from './fixtures.js';

const MODEL: Record<string, string> = {
  'elements/root.md': '---\nidentity: root\nparent: null\ntitle: Root\ndefinition: Root\n---\n\n## Contract\n\n### Section: Root\n\nRoot intent.\n',
  'elements/cap.a.md': '---\nidentity: cap.a\nparent: root\ntitle: A\ndefinition: A\n---\n\n## Contract\n\n### Section: A\n\nIntent.\n',
};

describe('rules removed by the kernel rebuild', () => {
  it('allows MODIFIED to change the parent while the identity stays', async () => {
    const model = (await parseSemanticModel(await createModelRoot(MODEL))).model;
    const change = parseSemanticDeltaFiles(new Map(Object.entries({
      'elements/cap.a.md': '---\noperation: MODIFIED\nidentity: cap.a\nparent: null\ndefinition: A\n---\n',
    })));

    expect(change.diagnostics).toEqual([]);
    const applied = applySemanticDelta(model, change.delta);
    expect(applied.diagnostics).toEqual([]);
    expect(applied.expected.elements.find(item => item.declaration.identity === 'cap.a')!.declaration.parent).toBeNull();
    expect(validateSemanticModel(applied.expected).map(item => item.code)).toEqual(['PROJECT_ROOT_DUPLICATE']);
  });

  it('cannot express a second Contract for one Element', async () => {
    const root = await createModelRoot({
      ...MODEL,
      'elements/cap.a.md': [
        '---', 'identity: cap.a', 'parent: root', 'definition: A.', '---', '',
        '## Contract', '', '### Section: One', '', 'SHALL hold.', '',
      ].join('\n'),
      'elements/cap.a.second.md': [
        '---', 'identity: cap.a', 'parent: root', 'definition: A.', '---', '',
        '## Contract', '', '### Section: Two', '', 'SHALL also hold.', '',
      ].join('\n'),
    });

    const parsed = await parseSemanticModel(root);
    // Two units claiming one identity is a duplicate identity, not a second contract binding.
    expect(validateSemanticModel(parsed.model).map(item => item.code)).toContain('IDENTITY_DUPLICATE');
    for (const element of parsed.model.elements.filter(item => item.declaration.identity === 'cap.a')) {
      expect(element.sections).toHaveLength(1);
      expect(serializeElementUnit(element).match(/^## Contract$/gm)).toHaveLength(1);
    }
  });

  it('leaves no place to declare a relationship description', async () => {
    const root = await createModelRoot({
      'relationships/invokes.yaml': [
        'identity: invokes', 'definition: Calls.', 'relationships:',
        '  - source: cap.a',
        '    target: root',
        '    description: why it exists',
        '',
      ].join('\n'),
    });
    const parsed = await parseSemanticModel(root);
    expect(parsed.diagnostics.map(item => item.code)).toEqual(['RELATIONSHIP_FIELD_UNSUPPORTED']);
    expect(parsed.model.relationships).toEqual([]);
  });

  it('carries no ownership, capabilityId or spec binding rules', async () => {
    const parsed = await parseSemanticModel(await createModelRoot(MODEL));
    const empty: SemanticModel = parsed.model;
    const codes = [...parsed.diagnostics, ...validateSemanticModel(empty)].map(item => item.code);
    expect(codes).toEqual([]);
    expect(JSON.stringify(empty)).not.toMatch(/capabilityId|metadata|specs/);
  });
});
