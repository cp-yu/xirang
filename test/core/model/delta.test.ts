import { describe, expect, it } from 'vitest';
import { applySemanticDelta, parseSemanticDeltaFiles } from '../../../src/core/model/delta.js';
import { relationshipIdentity, type ModelElement, type SemanticModel } from '../../../src/core/model/types.js';

function element(identity: string, parent: string | null, sections: string[] = []): ModelElement {
  return {
    declaration: { identity, parent, definition: `Definition of ${identity}.` },
    sections: sections.map(name => ({ name, body: `${name} body` })),
  };
}

function base(): SemanticModel {
  return {
    relationshipKinds: [{ identity: 'invokes', definition: 'Calls.' }],
    elements: [element('root', null), element('cap.a', 'root', ['Existing'])],
    relationships: [{ source: 'cap.a', kind: 'invokes', target: 'root' }],
  };
}

describe('parseSemanticDeltaFiles', () => {
  it('tracks source files for multiple entity entries without changing entry identities', () => {
    const files = new Map(Object.entries({
      'elements/cap.a.md': [
        '---', 'operation: ADDED', 'identity: a',
        'parent: root', 'definition: A.', '---',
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
    expect(parsed.delta.entries[0].target).toEqual({ identity: 'a', parent: 'root', definition: 'A.' });
    expect(parsed.diagnostics).toEqual([]);
  });

  it('produces a declaration entry and section entries from one element unit', () => {
    const files = new Map(Object.entries({
      'elements/cap.a.md': [
        '---',
        'operation: MODIFIED',
        'identity: cap.a',
        'parent: root',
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
        target: { identity: 'cap.a', parent: 'root', definition: 'Full new definition.' },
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
        '---', 'identity: cap.a', '---', '',
        '## ADDED Sections', '', '### Section: Only contract', '', 'SHALL hold.', '',
      ].join('\n'),
    }));
    const { delta, diagnostics } = parseSemanticDeltaFiles(files);
    expect(diagnostics).toEqual([]);
    expect(delta.entries.map(entry => entry.entity)).toEqual(['section']);
  });

  it('rejects a legacy title in a locator', () => {
    const files = new Map([['elements/root.md', [
      '---', 'identity: root', 'title: null', '---', '',
    ].join('\n')]]);
    const { delta, diagnostics } = parseSemanticDeltaFiles(files);
    expect(delta.entries).toEqual([]);
    expect(diagnostics).toMatchObject([{ code: 'DELTA_FIELD_UNSUPPORTED', line: 3 }]);
  });

  it.each(['\n', '\r\n', '\r'])('locates REMOVED fields and forbidden bodies across %j line endings', eol => {
    for (const field of ['owner', 'title', 'tags', 'note', 'definition']) {
      const header = ['---', 'operation: REMOVED', 'identity: example'];
      const parse = (...lines: string[]) => parseSemanticDeltaFiles(new Map([
        ['elements/example.md', [...header, ...lines, ''].join(eol)],
      ])).diagnostics;
      expect(parse('---', ' \t')).toEqual([]);
      const offset = Buffer.byteLength([...header, ''].join(eol));
      const extra = parse(field + ': PRIVATE', '---');
      expect.soft(extra, field).toMatchObject([{ code: 'DELTA_REMOVED_CONTENT_UNEXPECTED', line: 4,
        repair: { field: [field], location: { line: 4, column: 1, offset } } }]);
      expect(JSON.stringify(extra)).not.toContain('PRIVATE');
      expect(parse('---', '## REMOVED Sections', '### Section: Existing')).toEqual([]);
    }
  });

  it('accepts an identity-only REMOVED Element Declaration', () => {
    const files = new Map(Object.entries({
      'elements/cap.a.md': [
        '---', 'operation: REMOVED', 'identity: cap.a', '---', '',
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

  it('supports independent declaration and instance operations in the same file', () => {
    const files = new Map(Object.entries({
      'relationships/added.yaml': 'operation: ADDED\nidentity: added\ndefinition: New.\n',
      'relationships/gone.yaml': 'operation: REMOVED\nidentity: gone\n',
      'relationships/invokes.yaml': [
        'operation: MODIFIED', 'identity: invokes', 'definition: Calls.',
        'relationships:',
        '  - operation: ADDED',
        '    source: root',
        '    target: cap.a',
        '  - operation: REMOVED',
        '    source: cap.a',
        '    target: root',
        '',
      ].join('\n'),
    }));

    const { delta, diagnostics } = parseSemanticDeltaFiles(files);
    expect(diagnostics).toEqual([]);
    expect(delta.entries).toHaveLength(5);
    expect(delta.entries.map(entry => [entry.entity, entry.operation])).toEqual(expect.arrayContaining([
      ['relationship-kind', 'ADDED'],
      ['relationship-kind', 'REMOVED'],
      ['relationship-kind', 'MODIFIED'],
      ['relationship', 'ADDED'],
      ['relationship', 'REMOVED'],
    ]));
    expect(delta.entries.find(entry => entry.operation === 'REMOVED')).not.toHaveProperty('target');
  });

  it('rejects MODIFIED on a relationship', () => {
    const files = new Map(Object.entries({
      'relationships/invokes.yaml': 'identity: invokes\nrelationships:\n  - operation: MODIFIED\n    source: a\n    target: b\n',
    }));
    const { delta, diagnostics } = parseSemanticDeltaFiles(files);
    expect(diagnostics.map(item => item.code)).toEqual(['DELTA_RELATIONSHIP_MODIFIED_UNSUPPORTED']);
    expect(delta.entries).toEqual([]);
  });

  it('requires an operation outside element units', () => {
    const files = new Map(Object.entries({
      'relationships/k.yaml': 'identity: k\ndefinition: Changed.\n',
      'relationships/r.yaml': 'identity: invokes\nrelationships:\n  - source: a\n    target: b\n',
    }));
    expect(parseSemanticDeltaFiles(files).diagnostics.map(item => item.code))
      .toEqual(['DELTA_OPERATION_MISSING', 'DELTA_OPERATION_MISSING']);
  });

  it('rejects conflicting operations on one identity', () => {
    const files = new Map(Object.entries({
      'relationships/a.yaml': 'identity: invokes\nrelationships:\n  - operation: ADDED\n    source: a\n    target: b\n',
      'relationships/b.yaml': 'identity: invokes\nrelationships:\n  - operation: REMOVED\n    source: a\n    target: b\n',
    }));
    expect(parseSemanticDeltaFiles(files).diagnostics.map(item => item.code)).toContain('DELTA_OPERATION_CONFLICT');
  });
});

describe('applySemanticDelta', () => {
  it('allows MODIFIED to change the definition while the identity stays', () => {
    const result = applySemanticDelta(base(), {
      entries: [{
        operation: 'MODIFIED',
        entity: 'element-declaration',
        identity: 'cap.a',
        target: { identity: 'cap.a', parent: 'root', definition: 'Changed capability boundary.' },
      }],
    });
    expect(result.diagnostics).toEqual([]);
    expect(result.expected.elements[1].declaration).toEqual({
      identity: 'cap.a',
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
        { operation: 'ADDED', entity: 'relationship-kind', identity: 'invokes', target: { identity: 'invokes', definition: 'Changed.' } },
        { operation: 'MODIFIED', entity: 'relationship-kind', identity: 'ghost', target: { identity: 'ghost', definition: 'Changed.' } },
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
          target: { identity: 'cap.a', parent: 'root', definition: 'Changed boundary.' },
        },
        { operation: 'ADDED', entity: 'section', identity: 'cap.a#New', target: { name: 'New', body: 'B' } },
      ],
    });
    expect(result.diagnostics).toEqual([]);
    expect(input).toEqual(snapshot);
    expect(result.expected.elements[1].sections.map(item => item.name)).toEqual(['Existing', 'New']);
  });
});
