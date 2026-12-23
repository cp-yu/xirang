import { describe, expect, it } from 'vitest';
import { applySemanticDelta, parseSemanticDeltaFiles } from '../../../src/core/model/delta.js';
import { parseSemanticModelFiles } from '../../../src/core/model/parser.js';

const base = parseSemanticModelFiles(new Map([
  ['metamodel/project.md', '---\nentity: element-kind\nidentity: project\ncontract: optional\nroot: true\n---\nRoot prose.\n'],
  ['metamodel/component.md', '---\nentity: element-kind\nidentity: component\ncontract: optional\nparents: [project]\nchildren: []\n---\nComponent prose.\n'],
  ['metamodel/uses.md', '---\nentity: relationship-kind\nidentity: uses\nsourceKinds: [component]\ntargetKinds: [project]\n---\nRelationship prose.\n'],
  ['elements/root.md', '---\nentity: element-declaration\nidentity: root\nkind: project\nparent: null\ndefinition: Root definition.\n---\n'],
  ['elements/item.md', '---\nentity: element-declaration\nidentity: item\nkind: component\nparent: root\ndefinition: Item definition.\n---\n\n## Contract\n\n### Section: Rule\n\nOriginal rule.\n'],
])).model;
base.elements.sort((a, b) => a.declaration.identity === 'root' ? -1 : b.declaration.identity === 'root' ? 1 : 0);
base.elementKinds.sort((a, b) => a.identity === 'project' ? -1 : b.identity === 'project' ? 1 : 0);

function parse(entity: string, identity: string, fields = '', body = '') {
  return parseSemanticDeltaFiles(new Map([['elements/unit.md', `---\nentity: ${entity}\nidentity: ${identity}\n${fields}---\n${body}`]]));
}

function apply(entity: string, identity: string, fields = '', body = '') {
  const parsed = parse(entity, identity, `operation: MODIFIED\n${fields}`, body);
  expect(parsed.diagnostics).toEqual([]);
  const result = applySemanticDelta(base, parsed.delta);
  expect(result.diagnostics).toEqual([]);
  return result.expected;
}

describe('partial Delta', () => {
  it('accepts a minimal Section locator and leaves the Declaration unchanged', () => {
    const parsed = parse('element-declaration', 'item', '', '## MODIFIED Sections\n\n### Section: Rule\n\nUpdated rule.\n');
    expect(parsed.diagnostics).toEqual([]);
    const result = applySemanticDelta(base, parsed.delta);
    expect(result.diagnostics).toEqual([]);
    expect(result.expected.elements[1].declaration).toEqual(base.elements[1].declaration);
    expect(result.expected.elements[1].sections).toEqual([{ name: 'Rule', body: 'Updated rule.' }]);
  });

  it.each(['kind: component', 'parent: root', 'definition: Item definition.', 'title: Old', 'owner: Me'])('rejects copied locator field %s even if equal', field => {
    const { diagnostics } = parse('element-declaration', 'item', field + '\n');
    expect(diagnostics).toHaveLength(1);
    const known = !/^(owner|title):/.test(field);
    expect(diagnostics[0]).toMatchObject({ code: known ? 'DELTA_OPERATION_MISSING' : 'DELTA_FIELD_UNSUPPORTED', identity: 'item', line: 4,
      suggestion: expect.stringContaining(known ? 'operation: MODIFIED' : 'identity'), repair: { field: [field.split(':')[0]] } });
  });

  it('changes only a written Declaration field without mutating the base', () => {
    const snapshot = structuredClone(base);
    const result = apply('element-declaration', 'item', 'definition: Updated definition.\n');
    expect(result.elements[1].declaration).toEqual({ ...base.elements[1].declaration, definition: 'Updated definition.' });
    expect(base).toEqual(snapshot);
  });

  it('keeps omitted Kind constraints and prose', () => {
    expect(apply('element-kind', 'component', 'contract: required\n').elementKinds[1])
      .toEqual({ ...base.elementKinds[1], contract: 'required' });
    expect(apply('relationship-kind', 'uses', 'sourceKinds: [project]\n').relationshipKinds[0])
      .toEqual({ ...base.relationshipKinds[0], sourceKinds: ['project'] });
  });

  it('changes Kind prose independently of omitted fields', () => {
    expect(apply('element-kind', 'component', '', '\nNew prose.\n').elementKinds[1])
      .toEqual({ ...base.elementKinds[1], body: 'New prose.' });
  });

  it.each([
    ['element-kind', 'component', 'parents', 'elementKinds', 1],
    ['element-kind', 'component', 'children', 'elementKinds', 1],
    ['relationship-kind', 'uses', 'sourceKinds', 'relationshipKinds', 0],
    ['relationship-kind', 'uses', 'targetKinds', 'relationshipKinds', 0],
  ] as const)('distinguishes removed, empty and omitted %s %s %s', (entity, identity, field, collection, index) => {
    expect(apply(entity, identity)[collection][index]).toEqual(base[collection][index]);
    expect(apply(entity, identity, `${field}: null\n`)[collection][index]).not.toHaveProperty(field);
    expect(apply(entity, identity, `${field}: []\n`)[collection][index]).toHaveProperty(field, []);
  });

  it('removes optional root and keeps parent null as Project Root', () => {
    expect(apply('element-kind', 'project', 'root: null\n').elementKinds[0]).not.toHaveProperty('root');
    expect(apply('element-declaration', 'root', 'parent: null\n').elements[0].declaration.parent).toBeNull();
  });

  it.each([
    ['element-declaration', 'item', 'kind: null', 'ELEMENT_KIND_FIELD_INVALID'],
    ['element-declaration', 'item', 'definition: null', 'ELEMENT_DEFINITION_MISSING'],
    ['element-declaration', 'item', 'definition: ""', 'ELEMENT_DEFINITION_MISSING'],
    ['element-kind', 'component', 'contract: null', 'ELEMENT_KIND_CONTRACT_MISSING'],
    ['element-kind', 'component', 'root: []', 'ELEMENT_KIND_ROOT_INVALID'],
    ['relationship-kind', 'uses', 'sourceKinds: [null]', 'KIND_CONSTRAINT_INVALID'],
  ])('rejects invalid supplied value %s %s %s', (entity, identity, field, code) => {
    expect(parse(entity, identity, `operation: MODIFIED\n${field}\n`).diagnostics).toEqual([
      expect.objectContaining({ code, identity, line: 5 }),
    ]);
  });

  it.each(['ADDED', 'MODIFIED'])('rejects unsupported fields in %s for every unit entity', operation => {
    for (const entity of ['element-declaration', 'element-kind', 'relationship-kind']) {
      expect(parse(entity, 'item', `operation: ${operation}\ndefintion: typo\n`).diagnostics).toEqual([
        expect.objectContaining({ code: 'DELTA_FIELD_UNSUPPORTED', identity: 'item', line: 5,
          suggestion: expect.stringContaining('identity'), repair: expect.objectContaining({ field: ['defintion'] }) }),
      ]);
    }
  });
});
