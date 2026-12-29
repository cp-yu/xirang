import { describe, expect, it, vi } from 'vitest';
import { validateSemanticModel } from '../../../src/core/model/validator.js';
import type { ModelElement, SemanticModel } from '../../../src/core/model/types.js';

function element(identity: string, parent: string | null, sections = 1): ModelElement {
  return {
    declaration: { identity, parent, definition: identity },
    sections: Array.from({ length: sections }, (_, index) => ({
      name: `R${index}`,
      body: 'SHALL hold.\n\n#### S\n\n- **WHEN** checked\n- **THEN** it holds',
    })),
  };
}

function model(overrides: Partial<SemanticModel> = {}): SemanticModel {
  return {
    relationshipKinds: [{ identity: 'invokes', definition: 'Calls.' }],
    elements: [
      element('root', null),
      element('domain.a', 'root'),
      element('cap.a', 'domain.a', 1),
    ],
    relationships: [],
      ...overrides,
  };
}

function codes(input: SemanticModel): string[] {
  return validateSemanticModel(input).map(item => item.code).sort();
}

describe('validateSemanticModel', () => {
  it('accepts a well-formed model', () => {
    expect(validateSemanticModel(model())).toEqual([]);
  });

  it('rejects identities outside [A-Za-z0-9._-]', () => {
    for (const bad of ['a/b', 'a b', '中文', 'a\tb', 'a#b']) {
      expect(codes(model({ elements: [...model().elements, element(bad, 'root')] }))).toContain('IDENTITY_INVALID');
    }
    expect(codes(model({ elements: [...model().elements, element('a.b-c_1', 'root')] }))).not.toContain('IDENTITY_INVALID');
  });

  it('detects duplicate Relationship Kind identities', () => {
    const clash = model({ relationshipKinds: [...model().relationshipKinds, ...model().relationshipKinds] });
    expect(codes(clash)).toContain('IDENTITY_DUPLICATE');
    expect(codes(model())).not.toContain('IDENTITY_DUPLICATE');
  });

  it('detects duplicate element identities', () => {
    expect(codes(model({ elements: [...model().elements, element('cap.a', 'domain.a', 1)] })))
      .toContain('IDENTITY_DUPLICATE');
  });

  it('accepts an element sharing its identity with a Relationship Kind', () => {
    const clash = model({ relationshipKinds: [{ identity: 'cap.a', definition: 'Connects.' }] });
    expect(codes(clash)).not.toContain('IDENTITY_DUPLICATE');
  });

  it('requires exactly one Project Root', () => {
    expect(codes(model({ elements: [element('a', 'b')] }))).toContain('PROJECT_ROOT_MISSING');
    expect(codes(model({ elements: [element('a', null), element('b', null)] }))).toContain('PROJECT_ROOT_DUPLICATE');
  });

  it('accepts successive refinements', () => {
    const deep = model({
      relationshipKinds: [],
      elements: [
        element('root', null),
        ...Array.from({ length: 8 }, (_, index) =>
          element(`n${index}`, index === 0 ? 'root' : `n${index - 1}`)),
      ],
    });
    expect(validateSemanticModel(deep)).toEqual([]);
  });

  it('checks deep acyclic hierarchies with linear Map lookup growth', () => {
    const depth = 128;
    const hierarchy = model({
      relationshipKinds: [],
      elements: [
        element('root', null),
        ...Array.from({ length: depth }, (_, index) =>
          element(`n${index}`, index === 0 ? 'root' : `n${index - 1}`)),
      ],
    });
    const mapGet = Map.prototype.get;
    let lookups = 0;
    const getSpy = vi.spyOn(Map.prototype, 'get').mockImplementation(function (key: unknown) {
      lookups += 1;
      return mapGet.call(this, key);
    });

    const diagnostics = validateSemanticModel(hierarchy);
    getSpy.mockRestore();

    expect(diagnostics).toEqual([]);
    expect(lookups).toBeLessThan(depth * 16);
  });

  it('rejects missing parents and preserves the first containment cycle sequence', () => {
    expect(codes(model({ elements: [element('root', null), element('x', 'ghost')] })))
      .toContain('ELEMENT_PARENT_UNKNOWN');
    const diagnostics = validateSemanticModel(model({
      relationshipKinds: [],
      elements: [
        element('root', null),
        element('safe', 'root'),
        element('prefix', 'a'),
        element('a', 'b'),
        element('b', 'a'),
      ],
    }));
    expect(diagnostics).toContainEqual({
      level: 'error',
      code: 'ELEMENT_CONTAINMENT_CYCLE',
      path: '',
      message: 'The Element hierarchy contains a cycle: `a` → `b` → `a`.',
      identity: 'a',
      entity: 'element-declaration',
    });
  });

  it('enforces relationship endpoints and declared Kinds', () => {
    expect(codes(model({ relationships: [{ source: 'cap.a', kind: 'invokes', target: 'ghost' }] })))
      .toContain('RELATIONSHIP_ENDPOINT_UNKNOWN');
    expect(codes(model({ relationships: [{ source: 'domain.a', kind: 'invokes', target: 'cap.a' }] })))
      .toEqual([]);
    expect(codes(model({ relationships: [{ source: 'root', kind: 'unknown', target: 'root' }] })))
      .toContain('RELATIONSHIP_KIND_UNKNOWN');
    const valid = model({
      elements: [...model().elements, element('cap.b', 'domain.a', 1)],
      relationships: [{ source: 'cap.a', kind: 'invokes', target: 'cap.b' }],
    });
    expect(validateSemanticModel(valid)).toEqual([]);
  });

  it('deduplicates relationships by source, kind and target', () => {
    const duplicated = model({
      elements: [...model().elements, element('cap.b', 'domain.a', 1)],
      relationships: [
        { source: 'cap.a', kind: 'invokes', target: 'cap.b' },
        { source: 'cap.a', kind: 'invokes', target: 'cap.b' },
      ],
    });
    expect(codes(duplicated)).toContain('RELATIONSHIP_DUPLICATE');
  });

  it('requires a Section on every Element including the root', () => {
    expect(codes(model({
      elements: [element('root', null), element('domain.a', 'root'), element('cap.a', 'domain.a', 0)],
    }))).toContain('ELEMENT_CONTRACT_MISSING');
    expect(codes(model({ elements: [element('root', null, 0)] }))).toContain('ELEMENT_CONTRACT_MISSING');
    expect(validateSemanticModel(model({
      elements: [element('root', null), element('domain.a', 'root')],
    }))).toEqual([]);
  });
});
