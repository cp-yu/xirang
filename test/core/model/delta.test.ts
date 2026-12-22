import { describe, expect, it } from 'vitest';
import { applySemanticDelta, parseSemanticDeltaFiles } from '../../../src/core/model/delta.js';
import { relationshipIdentity, type ModelElement, type SemanticModel } from '../../../src/core/model/types.js';

function element(identity: string, kind: string, parent: string | null, sections: string[] = []): ModelElement {
  return {
    declaration: { identity, kind, parent, definition: `Definition of ${identity}.` },
    sections: sections.map(name => ({ name, body: `${name} body` })),
  };
}

function base(): SemanticModel {
  return {
    elementKinds: [
      { identity: 'project', contract: 'optional', root: true, body: '' },
      { identity: 'capability', contract: 'optional', body: '' },
    ],
    relationshipKinds: [{ identity: 'invokes', body: '' }],
    elements: [element('root', 'project', null), element('cap.a', 'capability', 'root', ['Existing'])],
    relationships: [{ source: 'cap.a', kind: 'invokes', target: 'root' }],
  };
}

describe('parseSemanticDeltaFiles', () => {
  it('tracks source files for multiple entity entries without changing entry identities', () => {
    const files = new Map(Object.entries({
      'elements/cap.a.md': [
        '---', 'operation: ADDED', 'entity: element-declaration', 'identity: a',
        'kind: capability', 'parent: root', 'title: [Old, name]', 'definition: A.', '---',
        '## ADDED Sections', '', '### Section: One', '', 'SHALL hold.',
      ].join('\n'),
    }));

    const parsed = parseSemanticDeltaFiles(files);
    expect(parsed.sources).toEqual([
      { path: 'elements/cap.a.md', entities: [
        { entity: 'element-declaration', identity: 'a' },
        { entity: 'section', identity: 'a#One' },
      ] },
    ]);
    expect(parsed.delta.entries.map(entry => entry.identity)).toEqual(['a', 'a#One']);
    expect(parsed.delta.entries[0].target).toEqual({ identity: 'a', kind: 'capability', parent: 'root', definition: 'A.' });
    expect(parsed.diagnostics).toEqual([]);
  });

  it('produces a declaration entry and section entries from one element unit', () => {
    const files = new Map(Object.entries({
      'elements/cap.a.md': [
        '---',
        'operation: MODIFIED',
        'entity: element-declaration',
        'identity: cap.a',
        'kind: capability',
        'parent: root',
        'title: Renamed',
        'definition: Full new definition.',
        '---',
        '',
        '## ADDED Sections',
        '',
        '### Section: Added one',
        '',
        'SHALL do the new thing.',
        '',
        '#### Happy',
        '',
        '- THEN it works',
        '',
        '## MODIFIED Sections',
        '',
        '### Section: Existing',
        '',
        'SHALL do the changed thing.',
        '',
        '## REMOVED Sections',
        '',
        '### Section: Obsolete',
        '',
      ].join('\n'),
    }));

    const { delta, diagnostics } = parseSemanticDeltaFiles(files);
    expect(diagnostics).toEqual([]);
    expect(delta.entries).toEqual([
      {
        operation: 'MODIFIED',
        entity: 'element-declaration',
        identity: 'cap.a',
        target: { identity: 'cap.a', kind: 'capability', parent: 'root', definition: 'Full new definition.' },
      },
      {
        operation: 'ADDED',
        entity: 'section',
        identity: 'cap.a#Added one',
        target: {
          name: 'Added one',
          body: 'SHALL do the new thing.\n\n#### Happy\n\n- THEN it works',
        },
      },
      {
        operation: 'MODIFIED',
        entity: 'section',
        identity: 'cap.a#Existing',
        target: { name: 'Existing', body: 'SHALL do the changed thing.' },
      },
      { operation: 'REMOVED', entity: 'section', identity: 'cap.a#Obsolete' },
    ]);
  });

  it('uses frontmatter without operation only to locate the host', () => {
    const files = new Map(Object.entries({
      'elements/cap.a.md': [
        '---', 'entity: element-declaration', 'identity: cap.a', 'definition: Host definition.', '---', '',
        '## ADDED Sections', '', '### Section: Only contract', '', 'SHALL hold.', '',
      ].join('\n'),
    }));
    const { delta, diagnostics } = parseSemanticDeltaFiles(files);
    expect(diagnostics).toEqual([]);
    expect(delta.entries.map(entry => entry.entity)).toEqual(['section']);
  });

  it('does not treat a legacy title as a changed navigation Declaration', () => {
    const [root] = base().elements;
    const files = new Map([['elements/root.md', [
      '---', 'entity: element-declaration', 'identity: root', 'kind: project', 'parent: null',
      'definition: Definition of root.', 'title: null', '---', '',
    ].join('\n')]]);
    const { delta, diagnostics } = parseSemanticDeltaFiles(files, new Map([['root', root.declaration]]));
    expect(delta.entries).toEqual([]);
    expect(diagnostics).toEqual([]);
  });

  it.each(['\n', '\r\n', '\r'])('locates REMOVED fields and forbidden bodies across %j line endings', eol => {
    for (const [entity, field] of [
      ['element-declaration', 'owner'], ['element-declaration', 'title'], ['element-kind', 'contractFormat'],
      ['element-declaration', 'kind'], ['element-kind', 'contract'], ['relationship-kind', 'targetKinds'],
    ]) {
      const header = ['---', 'operation: REMOVED', 'entity: ' + entity, 'identity: example'];
      const parse = (...lines: string[]) => parseSemanticDeltaFiles(new Map([
        ['elements/example.md', [...header, ...lines, ''].join(eol)],
      ])).diagnostics;
      expect(parse('---', ' \t')).toEqual([]);
      const offset = Buffer.byteLength([...header, ''].join(eol));
      const extra = parse(field + ': PRIVATE', '---');
      expect.soft(extra, entity).toMatchObject([{ code: 'DELTA_REMOVED_CONTENT_UNEXPECTED', line: 5,
        repair: { field: [field], location: { line: 5, column: 1, offset } } }]);
      expect(JSON.stringify(extra)).not.toContain('PRIVATE');
      if (entity === 'element-declaration') {
        expect(parse('---', '## REMOVED Sections', '### Section: Existing')).toEqual([]);
      } else {
        expect.soft(parse('---', ' \t', '\u00a0'), entity).toMatchObject([{ code: 'DELTA_REMOVED_CONTENT_UNEXPECTED', line: 7 }]);
      }
    }
  });

  it('accepts an identity-only REMOVED Element Declaration', () => {
    const files = new Map(Object.entries({
      'elements/cap.a.md': [
        '---', 'operation: REMOVED', 'entity: element-declaration', 'identity: cap.a', '---', '',
      ].join('\n'),
    }));

    const { delta, diagnostics } = parseSemanticDeltaFiles(files);
    expect(diagnostics).toEqual([]);
    expect(delta.entries).toEqual([{
      operation: 'REMOVED',
      entity: 'element-declaration',
      identity: 'cap.a',
    }]);
  });

  it('supports all three operations on metamodel and relationships', () => {
    const files = new Map(Object.entries({
      'metamodel/added.md': '---\noperation: ADDED\nentity: element-kind\nidentity: added\ncontract: optional\n---\n',
      'metamodel/invokes.md': '---\noperation: MODIFIED\nentity: relationship-kind\nidentity: invokes\nsourceKinds:\n  - capability\n---\n',
      'metamodel/gone.md': '---\noperation: REMOVED\nentity: element-kind\nidentity: gone\n---\n',
      'relationships/invokes.yaml': [
        'relationships:',
        '  - operation: ADDED',
        '    source: root',
        '    kind: invokes',
        '    target: cap.a',
        '  - operation: REMOVED',
        '    source: cap.a',
        '    kind: invokes',
        '    target: root',
        '',
      ].join('\n'),
    }));

    const { delta, diagnostics } = parseSemanticDeltaFiles(files);
    expect(diagnostics).toEqual([]);
    expect(delta.entries).toHaveLength(5);
    expect(delta.entries.map(entry => [entry.entity, entry.operation])).toEqual(expect.arrayContaining([
      ['element-kind', 'ADDED'],
      ['element-kind', 'REMOVED'],
      ['relationship-kind', 'MODIFIED'],
      ['relationship', 'ADDED'],
      ['relationship', 'REMOVED'],
    ]));
    expect(delta.entries.find(entry => entry.operation === 'REMOVED')).not.toHaveProperty('target');
  });

  it('rejects MODIFIED on a relationship', () => {
    const files = new Map(Object.entries({
      'relationships/invokes.yaml': 'relationships:\n  - operation: MODIFIED\n    source: a\n    kind: invokes\n    target: b\n',
    }));
    const { delta, diagnostics } = parseSemanticDeltaFiles(files);
    expect(diagnostics.map(item => item.code)).toEqual(['DELTA_RELATIONSHIP_MODIFIED_UNSUPPORTED']);
    expect(delta.entries).toEqual([]);
  });

  it('requires an operation outside element units', () => {
    const files = new Map(Object.entries({
      'metamodel/k.md': '---\nentity: element-kind\nidentity: k\ncontract: optional\n---\n',
      'relationships/r.yaml': 'relationships:\n  - source: a\n    kind: invokes\n    target: b\n',
    }));
    expect(parseSemanticDeltaFiles(files).diagnostics.map(item => item.code))
      .toEqual(['DELTA_OPERATION_MISSING', 'DELTA_OPERATION_MISSING']);
  });

  it('rejects conflicting operations on one identity', () => {
    const files = new Map(Object.entries({
      'relationships/a.yaml': 'relationships:\n  - operation: ADDED\n    source: a\n    kind: invokes\n    target: b\n',
      'relationships/b.yaml': 'relationships:\n  - operation: REMOVED\n    source: a\n    kind: invokes\n    target: b\n',
    }));
    expect(parseSemanticDeltaFiles(files).diagnostics.map(item => item.code)).toEqual(['DELTA_OPERATION_CONFLICT']);
  });
});

describe('applySemanticDelta', () => {
  it('allows MODIFIED to change an element kind while the identity stays', () => {
    const result = applySemanticDelta(base(), {
      entries: [{
        operation: 'MODIFIED',
        entity: 'element-declaration',
        identity: 'cap.a',
        target: { identity: 'cap.a', kind: 'project', parent: 'root', definition: 'Changed capability boundary.' },
      }],
    });
    expect(result.diagnostics).toEqual([]);
    expect(result.expected.elements[1].declaration).toEqual({
      identity: 'cap.a',
      kind: 'project',
      parent: 'root',
      definition: 'Changed capability boundary.',
    });
    expect(result.expected.elements[1].sections.map(item => item.name)).toEqual(['Existing']);
    expect([...result.touched]).toEqual(['cap.a']);
  });

  it('applies section entries and reports the host element as touched', () => {
    const result = applySemanticDelta(base(), {
      entries: [
        { operation: 'ADDED', entity: 'section', identity: 'cap.a#New', target: { name: 'New', body: 'B' } },
        { operation: 'REMOVED', entity: 'section', identity: 'cap.a#Existing' },
      ],
    });
    expect(result.diagnostics).toEqual([]);
    expect(result.expected.elements[1].sections.map(item => item.name)).toEqual(['New']);
    expect([...result.touched]).toEqual(['cap.a']);
  });

  it('permits removal of an existing Section together with its host in either entry order', () => {
    const removal = [
      { operation: 'REMOVED', entity: 'element-declaration', identity: 'cap.a' },
      { operation: 'REMOVED', entity: 'section', identity: 'cap.a#Existing' },
    ] as const;
    for (const entries of [[...removal], [...removal].reverse()]) {
      const result = applySemanticDelta(base(), { entries });
      expect(result.diagnostics).toEqual([]);
      expect(result.expected.elements.map(item => item.declaration.identity)).toEqual(['root']);
    }
  });

  it('rejects ADDED on an existing identity and MODIFIED or REMOVED on a missing one', () => {
    const conflicting = applySemanticDelta(base(), {
      entries: [
        { operation: 'ADDED', entity: 'element-kind', identity: 'capability', target: { identity: 'capability', contract: 'optional', body: '' } },
        { operation: 'MODIFIED', entity: 'element-kind', identity: 'ghost', target: { identity: 'ghost', contract: 'optional', body: '' } },
        { operation: 'REMOVED', entity: 'section', identity: 'cap.a#Ghost' },
        { operation: 'REMOVED', entity: 'section', identity: 'ghost#R' },
      ],
    });
    expect(conflicting.diagnostics.map(item => item.code)).toEqual([
      'DELTA_ADDED_TARGET_EXISTS', 'DELTA_MODIFIED_TARGET_MISSING', 'DELTA_REMOVED_TARGET_MISSING', 'DELTA_REMOVED_TARGET_MISSING',
    ]);
    expect(conflicting.touched.size).toBe(0);
  });

  it('adds and removes relationships by their triple', () => {
    const added = { source: 'root', kind: 'invokes', target: 'cap.a' };
    const result = applySemanticDelta(base(), {
      entries: [
        { operation: 'ADDED', entity: 'relationship', identity: relationshipIdentity(added), target: added },
        {
          operation: 'REMOVED',
          entity: 'relationship',
          identity: relationshipIdentity({ source: 'cap.a', kind: 'invokes', target: 'root' }),
        },
      ],
    });
    expect(result.diagnostics).toEqual([]);
    expect(result.expected.relationships).toEqual([added]);
    expect(result.touched.size).toBe(2);
  });

  it('does not mutate the base model', () => {
    const input = base();
    const snapshot = structuredClone(input);
    applySemanticDelta(input, { entries: [{ operation: 'REMOVED', entity: 'element-declaration', identity: 'cap.a' }] });
    expect(input).toEqual(snapshot);
  });

  it('does not mutate the base model when a section follows an element-declaration write', () => {
    const input = base();
    const snapshot = structuredClone(input);
    const result = applySemanticDelta(input, {
      entries: [
        {
          operation: 'MODIFIED',
          entity: 'element-declaration',
          identity: 'cap.a',
          target: { identity: 'cap.a', kind: 'capability', parent: 'root', definition: 'Changed boundary.' },
        },
        { operation: 'ADDED', entity: 'section', identity: 'cap.a#New', target: { name: 'New', body: 'B' } },
      ],
    });
    expect(result.diagnostics).toEqual([]);
    expect(input).toEqual(snapshot);
    expect(result.expected.elements[1].sections.map(item => item.name)).toEqual(['Existing', 'New']);
  });
});
