import { describe, expect, it, vi } from 'vitest';
import { validateSemanticModel } from '../../../src/core/model/validator.js';
import type { ModelElement, SemanticModel } from '../../../src/core/model/types.js';

function element(identity: string, kind: string, parent: string | null, sections = 0): ModelElement {
  return {
    declaration: { identity, kind, parent, title: identity, definition: '' },
    sections: Array.from({ length: sections }, (_, index) => ({
      name: `R${index}`,
      body: 'SHALL hold.\n\n#### S\n\n- **WHEN** checked\n- **THEN** it holds',
    })),
  };
}

function model(overrides: Partial<SemanticModel> = {}): SemanticModel {
  return {
    elementKinds: [
      { identity: 'project', contract: 'optional', root: true, body: '' },
      { identity: 'domain', contract: 'optional', parents: ['project'], body: '' },
      { identity: 'capability', contract: 'required', parents: ['domain'], body: '' },
    ],
    relationshipKinds: [{ identity: 'invokes', sourceKinds: ['capability'], targetKinds: ['capability'], body: '' }],
    elements: [
      element('root', 'project', null),
      element('domain.a', 'domain', 'root'),
      element('cap.a', 'capability', 'domain.a', 1),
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

  it('does not require framework-managed non-root Element Kinds', () => {
    expect(validateSemanticModel(model())).toEqual([]);
  });

  it('rejects identities outside [A-Za-z0-9._-]', () => {
    for (const bad of ['a/b', 'a b', '中文', 'a\tb', 'a#b']) {
      expect(codes(model({ elements: [...model().elements, element(bad, 'domain', 'root')] }))).toContain('IDENTITY_INVALID');
    }
    expect(codes(model({ elements: [...model().elements, element('a.b-c_1', 'domain', 'root')] }))).not.toContain('IDENTITY_INVALID');
  });

  it('detects kind identity collisions across both kind collections', () => {
    const clash = model({ relationshipKinds: [{ identity: 'capability', body: '' }] });
    expect(codes(clash)).toContain('IDENTITY_DUPLICATE');
    expect(codes(model())).not.toContain('IDENTITY_DUPLICATE');
  });

  it('detects duplicate element identities', () => {
    expect(codes(model({ elements: [...model().elements, element('cap.a', 'capability', 'domain.a', 1)] })))
      .toContain('IDENTITY_DUPLICATE');
  });

  it('accepts an element sharing its identity with an element kind', () => {
    const clash = model({ elementKinds: [...model().elementKinds, { identity: 'cap.a', contract: 'optional', body: '' }] });
    expect(codes(clash)).not.toContain('IDENTITY_DUPLICATE');
  });

  it('requires exactly one Project Root', () => {
    expect(codes(model({ elements: [element('domain.a', 'domain', null)] })))
      .toEqual(expect.arrayContaining(['ELEMENT_PARENT_MISSING', 'PROJECT_ROOT_MISSING']));
    expect(codes(model({ elements: [element('a', 'project', null), element('b', 'project', null)] })))
      .toContain('PROJECT_ROOT_DUPLICATE');
    expect(codes(model({
      elements: [element('root', 'project', null), element('other', 'project', 'root')],
    }))).toContain('PROJECT_ROOT_INVALID');
  });

  it('accepts successive refinements of the same kind', () => {
    const deep = model({
      elementKinds: [
        { identity: 'project', contract: 'optional', root: true, body: '' },
        { identity: 'domain', contract: 'optional', body: '' },
        { identity: 'capability', contract: 'optional', body: '' },
        { identity: 'node', contract: 'optional', body: '' },
      ],
      relationshipKinds: [],
      elements: [
        element('root', 'project', null),
        ...Array.from({ length: 8 }, (_, index) =>
          element(`n${index}`, 'node', index === 0 ? 'root' : `n${index - 1}`)),
      ],
    });
    expect(validateSemanticModel(deep)).toEqual([]);
  });

  it('checks deep acyclic hierarchies with linear Map lookup growth', () => {
    const depth = 128;
    const hierarchy = model({
      elementKinds: [
        { identity: 'project', contract: 'optional', root: true, body: '' },
        { identity: 'domain', contract: 'optional', body: '' },
        { identity: 'capability', contract: 'optional', body: '' },
        { identity: 'node', contract: 'optional', body: '' },
      ],
      relationshipKinds: [],
      elements: [
        element('root', 'project', null),
        ...Array.from({ length: depth }, (_, index) =>
          element(`n${index}`, 'node', index === 0 ? 'root' : `n${index - 1}`)),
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
    expect(codes(model({ elements: [element('root', 'project', null), element('x', 'domain', 'ghost')] })))
      .toContain('ELEMENT_PARENT_UNKNOWN');
    const diagnostics = validateSemanticModel(model({
      elementKinds: [
        { identity: 'project', contract: 'optional', root: true, body: '' },
        { identity: 'node', contract: 'optional', body: '' },
      ],
      relationshipKinds: [],
      elements: [
        element('root', 'project', null),
        element('safe', 'node', 'root'),
        element('prefix', 'node', 'a'),
        element('a', 'node', 'b'),
        element('b', 'node', 'a'),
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

  it('enforces declared parents and children constraints', () => {
    expect(codes(model({
      elements: [element('root', 'project', null), element('cap.a', 'capability', 'root', 1)],
    }))).toContain('ELEMENT_CONTAINMENT_INVALID');
  });

  it('leaves containment open when the metamodel declares no constraint', () => {
    const open = model({
      elementKinds: [
        { identity: 'project', contract: 'optional', root: true, body: '' },
        { identity: 'domain', contract: 'optional', body: '' },
        { identity: 'capability', contract: 'optional', body: '' },
        { identity: 'free', contract: 'optional', body: '' },
      ],
      relationshipKinds: [],
      elements: [element('root', 'project', null), element('a', 'free', 'root'), element('b', 'free', 'a')],
    });
    expect(validateSemanticModel(open)).toEqual([]);
  });

  it('enforces relationship endpoints and kind constraints', () => {
    expect(codes(model({ relationships: [{ source: 'cap.a', kind: 'invokes', target: 'ghost' }] })))
      .toContain('RELATIONSHIP_ENDPOINT_UNKNOWN');
    expect(codes(model({ relationships: [{ source: 'domain.a', kind: 'invokes', target: 'cap.a' }] })))
      .toContain('RELATIONSHIP_ENDPOINT_INVALID');
    const valid = model({
      elements: [...model().elements, element('cap.b', 'capability', 'domain.a', 1)],
      relationships: [{ source: 'cap.a', kind: 'invokes', target: 'cap.b' }],
    });
    expect(validateSemanticModel(valid)).toEqual([]);
  });

  it('deduplicates relationships by source, kind and target', () => {
    const duplicated = model({
      elements: [...model().elements, element('cap.b', 'capability', 'domain.a', 1)],
      relationships: [
        { source: 'cap.a', kind: 'invokes', target: 'cap.b' },
        { source: 'cap.a', kind: 'invokes', target: 'cap.b' },
      ],
    });
    expect(codes(duplicated)).toContain('RELATIONSHIP_DUPLICATE');
  });

  it('requires a Section only when the Element Kind declares contract: required', () => {
    expect(codes(model({
      elements: [element('root', 'project', null), element('domain.a', 'domain', 'root'), element('cap.a', 'capability', 'domain.a', 0)],
    }))).toContain('ELEMENT_CONTRACT_MISSING');
    expect(validateSemanticModel(model({
      elements: [element('root', 'project', null), element('domain.a', 'domain', 'root')],
    }))).toEqual([]);
  });
});
