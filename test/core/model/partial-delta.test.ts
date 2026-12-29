import { describe, expect, it } from 'vitest';
import { applySemanticDelta, parseSemanticDeltaFiles } from '../../../src/core/model/delta.js';
import { parseSemanticModelFiles } from '../../../src/core/model/parser.js';

const base = parseSemanticModelFiles(new Map([
  ['elements/root.md', '---\nidentity: root\nparent: null\ndefinition: Root definition.\n---\n'],
  ['elements/item.md', '---\nidentity: item\nparent: root\ndefinition: Item definition.\ntags: [CLI, Model]\nnote: Initial\n---\n\n## Contract\n\n### Section: Rule\n\nOriginal rule.\n'],
])).model;
base.elements.sort((a, b) => a.declaration.identity === 'root' ? -1 : b.declaration.identity === 'root' ? 1 : 0);

function parse(identity: string, fields = '', body = '') {
  return parseSemanticDeltaFiles(new Map([['elements/unit.md', `---\nidentity: ${identity}\n${fields}---\n${body}`]]));
}

function apply(identity: string, fields = '', body = '') {
  const parsed = parse(identity, `operation: MODIFIED\n${fields}`, body);
  expect(parsed.diagnostics).toEqual([]);
  const result = applySemanticDelta(base, parsed.delta);
  expect(result.diagnostics).toEqual([]);
  return result.expected;
}

describe('partial Delta', () => {
  it('accepts a minimal Section locator and leaves the Declaration unchanged', () => {
    const parsed = parse('item', '', '## MODIFIED Sections\n\n### Section: Rule\n\nUpdated rule.\n');
    expect(parsed.diagnostics).toEqual([]);
    const result = applySemanticDelta(base, parsed.delta);
    expect(result.diagnostics).toEqual([]);
    expect(result.expected.elements[1].declaration).toEqual(base.elements[1].declaration);
    expect(result.expected.elements[1].sections).toEqual([{ name: 'Rule', body: 'Updated rule.' }]);
  });

  it.each(['tags: []', 'note: x', 'parent: root', 'definition: Item definition.', 'title: Old', 'owner: Me'])('rejects copied locator field %s even if equal', field => {
    const { diagnostics } = parse('item', field + '\n');
    expect(diagnostics).toHaveLength(1);
    const known = !/^(owner|title):/.test(field);
    expect(diagnostics[0]).toMatchObject({ code: known ? 'DELTA_OPERATION_MISSING' : 'DELTA_FIELD_UNSUPPORTED', identity: 'item', line: 3,
      suggestion: expect.stringContaining(known ? 'operation: MODIFIED' : 'identity'), repair: { field: [field.split(':')[0]] } });
  });

  it('changes only a written Declaration field without mutating the base', () => {
    const snapshot = structuredClone(base);
    const result = apply('item', 'definition: Updated definition.\n');
    expect(result.elements[1].declaration).toEqual({ ...base.elements[1].declaration, definition: 'Updated definition.' });
    expect(base).toEqual(snapshot);
  });

  it('distinguishes omission, deletion and empty values and preserves equivalent tag spelling', () => {
    const declaration = (fields: string) => apply('item', fields).elements[1].declaration;
    expect(declaration('tags: [model, cli]\n')).toEqual(base.elements[1].declaration);
    expect(declaration('tags: []\nnote: ""\n')).toMatchObject({ tags: [], note: '' });
    expect(declaration('tags: null\nnote: null\n')).toEqual({ identity: 'item', parent: 'root', definition: 'Item definition.' });
    expect(declaration('tags: [New]\n')).toMatchObject({ tags: ['New'], note: 'Initial' });
    expect(declaration('parent: null\n').parent).toBeNull();
  });

  it.each([
    ['definition: null', 'ELEMENT_DEFINITION_MISSING'], ['definition: ""', 'ELEMENT_DEFINITION_MISSING'],
    ['tags: [one, ONE]', 'ELEMENT_TAGS_INVALID'], ['note: 2', 'ELEMENT_NOTE_INVALID'],
    ['kind: old', 'ELEMENT_KIND_RETIRED'], ['entity: element-declaration', 'ELEMENT_ENTITY_RETIRED'],
    ['defintion: typo', 'DELTA_FIELD_UNSUPPORTED'],
  ])('rejects invalid supplied value %s', (field, code) => {
    expect(parse('item', `operation: MODIFIED\n${field}\n`).diagnostics).toMatchObject([
      { code, identity: 'item', line: 4 },
    ]);
  });
});
