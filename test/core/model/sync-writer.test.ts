import { describe, expect, it } from 'vitest';
import { applySemanticDelta, parseSemanticDeltaFiles } from '../../../src/core/model/delta.js';
import { parseSemanticModel, parseSemanticModelFiles, readModelTree } from '../../../src/core/model/parser.js';
import { writeMinimal } from '../../../src/core/model/sync-writer.js';
import { emptySemanticModel, relationshipIdentity } from '../../../src/core/model/types.js';
import { createSemanticDiff, semanticModelFingerprint } from '../../../src/core/semantic-diff.js';
import { createModelRoot } from './fixtures.js';

/** Hand-authored, deliberately non-canonical: extra blank lines and an unusual key order. */
const HAND_WRITTEN = [
  '---',
  'identity: cap.b',
  'definition: Hand written definition.',
  'parent: root',
  'title: B',
  '---',
  '',
  '',
  '## Contract',
  '',
  '### Section: Untouched',
  '',
  'SHALL stay byte identical.',
  '',
].join('\n');

const FILES: Record<string, string> = {
  'elements/root.md': '---\nidentity: root\nparent: null\ntitle: Root\ndefinition: Root project definition.\n---\n',
  'elements/cap.a.md': '---\nidentity: cap.a\nparent: root\ntitle: A\ndefinition: Capability A definition.\n---\n',
  'elements/hand-written.md': HAND_WRITTEN,
  'relationships/invokes.yaml': 'identity: invokes\ndefinition: Relates.\nrelationships:\n  - source: cap.a\n    target: cap.b\n',
  'relationships/uses.yaml': 'identity: uses\ndefinition: Relates.\nrelationships:\n  - source: cap.b\n    target: cap.a\n',
};

async function prepare(): Promise<{ root: string }> {
  return { root: await createModelRoot(FILES) };
}

function changedPaths(before: Map<string, Buffer>, after: Map<string, Buffer>): string[] {
  return [...new Set([...before.keys(), ...after.keys()])].sort()
    .filter(file => !(before.get(file)?.equals(after.get(file) ?? Buffer.alloc(0)) ?? false));
}

describe('writeMinimal', () => {
  it('rewrites only the affected element unit', async () => {
    const { root } = await prepare();
    const previous = await parseSemanticModel(root);
    const applied = applySemanticDelta(previous.model, {
      entries: [{
        operation: 'MODIFIED',
        entity: 'element-declaration',
        identity: 'cap.a',
        target: { identity: 'cap.a', parent: 'root', definition: 'A changed, complete definition.\n\nIts second paragraph remains intact.' },
      }],
    });

    const before = await readModelTree(root);
    const after = writeMinimal(before, previous, applied.expected);
    expect(changedPaths(before, after)).toEqual(['elements/cap.a.md']);
    expect(after.get('elements/cap.a.md')!.toString('utf8')).toContain(
      'definition: "A changed, complete definition.\\n\\nIts second paragraph remains intact."',
    );
    for (const [file, bytes] of before) {
      if (file !== 'elements/cap.a.md') expect(after.get(file)!.equals(bytes)).toBe(true);
    }
  });

  it('rejects a title-only MODIFIED Entry without changing the model bytes', async () => {
    const { root } = await prepare();
    const previous = await parseSemanticModel(root);
    const path = 'elements/cap.a.md';
    const edited = FILES[path].replace('identity:', 'operation: MODIFIED\nidentity:').replace('title: A', 'title: Replacement');
    const { delta, diagnostics } = parseSemanticDeltaFiles(new Map([[path, edited]]));
    expect(diagnostics).toMatchObject([{ code: 'DELTA_FIELD_UNSUPPORTED' }]);
    const applied = applySemanticDelta(previous.model, delta);
    expect(applied.diagnostics).toEqual([]);
    expect(applied.expected).toEqual(previous.model);
    const before = await readModelTree(root);
    expect(changedPaths(before, writeMinimal(before, previous, applied.expected))).toEqual([]);
  });

  it('keeps a hand-formatted untouched unit byte-for-byte', async () => {
    const { root } = await prepare();
    const previous = await parseSemanticModel(root);
    const applied = applySemanticDelta(previous.model, {
      entries: [{ operation: 'REMOVED', entity: 'element-declaration', identity: 'cap.a' }],
    });
    const before = await readModelTree(root);
    const after = writeMinimal(before, previous, applied.expected);

    expect(after.get('elements/hand-written.md')!.toString('utf8')).toBe(HAND_WRITTEN);
    expect(changedPaths(before, after)).toEqual(['elements/cap.a.md']);
  });

  it('rewrites only the container that owns the changed relationship', async () => {
    const { root } = await prepare();
    const previous = await parseSemanticModel(root);
    const added = { source: 'cap.b', kind: 'invokes', target: 'cap.a' };
    const applied = applySemanticDelta(previous.model, {
      entries: [{ operation: 'ADDED', entity: 'relationship', identity: relationshipIdentity(added), target: added }],
    });

    const before = await readModelTree(root);
    const after = writeMinimal(before, previous, applied.expected);
    expect(changedPaths(before, after)).toEqual(['relationships/invokes.yaml']);
    expect(after.get('relationships/invokes.yaml')!.toString('utf8')).toBe([
      'identity: invokes', 'definition: Relates.', 'relationships:',
      '  - source: cap.a', '    target: cap.b',
      '  - source: cap.b', '    target: cap.a',
      '',
    ].join('\n'));
  });

  it('honours the author placement of an existing unit instead of the default name', async () => {
    const root = await createModelRoot({ ...FILES, 'elements/nested/moved.md': FILES['elements/cap.a.md'] });
    const previous = await parseSemanticModel(root);
    const applied = applySemanticDelta(previous.model, {
      entries: [{
        operation: 'MODIFIED',
        entity: 'element-declaration',
        identity: 'cap.a',
        target: { identity: 'cap.a', parent: 'root', definition: 'Capability A definition.' },
      }],
    });
    const after = writeMinimal(await readModelTree(root), previous, applied.expected);
    expect(after.has('elements/nested/moved.md')).toBe(true);
    expect([...after.keys()].filter(key => key.startsWith('elements/') && key.includes('cap.a'))).toEqual([]);
  });

  it('places a newly added unit at the default path', async () => {
    const { root } = await prepare();
    const previous = await parseSemanticModel(root);
    const applied = applySemanticDelta(previous.model, {
      entries: [{
        operation: 'ADDED',
        entity: 'element-declaration',
        identity: 'cap.c',
        target: { identity: 'cap.c', parent: 'root', definition: 'Capability C definition.' },
      }],
    });
    const after = writeMinimal(await readModelTree(root), previous, applied.expected);
    expect(after.has('elements/cap.c.md')).toBe(true);
  });

  it('produces a target tree that reparses to the expected model', async () => {
    const { root } = await prepare();
    const previous = await parseSemanticModel(root);
    const applied = applySemanticDelta(previous.model, {
      entries: [{
        operation: 'ADDED',
        entity: 'section',
        identity: 'cap.a#New rule',
        target: { name: 'New rule', body: 'SHALL hold.' },
      }],
    });
    const after = writeMinimal(await readModelTree(root), previous, applied.expected);
    const reparsed = parseSemanticModelFiles([...after].map(([key, value]) => [key, value.toString('utf8')] as const));
    expect(reparsed.diagnostics).toEqual([]);
    expect(reparsed.model.elements.find(item => item.declaration.identity === 'cap.a')!.sections)
      .toEqual([{ name: 'New rule', body: 'SHALL hold.' }]);
  });

  it('materializes same-identity Element and Relationship Kind units side by side', async () => {
    const root = await createModelRoot({
      'elements/project.root.md': '---\nidentity: project.root\nparent: null\ntitle: Root\ndefinition: Root project definition.\n---\n',
      'relationships/implementation.yaml': 'identity: implementation\ndefinition: Implements.\nrelationships: []\n',
      'elements/implementation.md': '---\nidentity: implementation\nparent: project.root\ntitle: Implementation\ndefinition: Implementation axis definition.\n---\n',
    });
    const previous = await parseSemanticModel(root);
    const applied = applySemanticDelta(previous.model, {
      entries: [{
        operation: 'MODIFIED',
        entity: 'element-declaration',
        identity: 'project.root',
        target: { identity: 'project.root', parent: null, definition: 'Updated root project definition.' },
      }],
    });
    const before = await readModelTree(root);
    const after = writeMinimal(before, previous, applied.expected);

    expect(after.has('elements/implementation.md')).toBe(true);
    expect(after.has('relationships/implementation.yaml')).toBe(true);
    expect(changedPaths(before, after)).toEqual(['elements/project.root.md']);
    const reparsed = parseSemanticModelFiles([...after].map(([key, value]) => [key, value.toString('utf8')] as const));
    expect(reparsed.model.elements.map(item => item.declaration.identity)).toContain('implementation');
    expect(reparsed.model.relationshipKinds.map(item => item.identity)).toContain('implementation');
  });

  it('fails when two units claim the same target path', async () => {
    const root = await createModelRoot({
      'elements/project.root.md': '---\nidentity: project.root\nparent: null\ntitle: Root\ndefinition: Root project definition.\n---\n',
      'elements/x.md': '---\nidentity: y\nparent: project.root\ndefinition: Existing.\n---\n',
    });
    const previous = await parseSemanticModel(root);
    const applied = applySemanticDelta(previous.model, {
      entries: [{
        operation: 'ADDED',
        entity: 'element-declaration',
        identity: 'x',
        target: { identity: 'x', parent: 'project.root', definition: 'Element X definition.' },
      }],
    });
    const before = await readModelTree(root);
    const write = () => writeMinimal(before, previous, applied.expected);

    expect(write).toThrow('elements/x.md');
    expect(write).toThrow('element-declaration x');
    expect(write).toThrow('element-declaration y');
  });
});

describe('difference output', () => {
  it('includes complete Definition changes in property diff and fingerprint', () => {
    const before = emptySemanticModel();
    before.elements.push({
      declaration: { identity: 'a', parent: null, definition: 'Original definition.' },
      sections: [],
    });
    const after = structuredClone(before);
    after.elements[0].declaration.definition = 'Changed first paragraph.\n\nChanged second paragraph.';

    const diff = createSemanticDiff(before, after, {
      valid: true, semanticModelFingerprint: '', changeFingerprint: '', diagnostics: [],
    });
    expect(diff.entries[0].children).toContainEqual(expect.objectContaining({
      kind: 'property',
      identity: 'a.definition',
      before: 'Original definition.',
      after: 'Changed first paragraph.\n\nChanged second paragraph.',
    }));
    expect(semanticModelFingerprint(after)).not.toBe(semanticModelFingerprint(before));
  });

  it('carries no storage partition information', () => {
    const empty = emptySemanticModel();
    const target = {
      ...empty,
      elements: [{
        declaration: { identity: 'a', parent: null, definition: 'Element A definition.' },
        sections: [],
      }],
    };
    const diff = createSemanticDiff(empty, target, {
      valid: true, semanticModelFingerprint: '', changeFingerprint: '', diagnostics: [],
    });
    expect(diff.entries).toHaveLength(1);
    expect(diff.entries[0]).not.toHaveProperty('scope');
    expect(diff.entries[0].kind).toBe('element-declaration');
    expect(Object.keys(diff.summary).sort()).toEqual(['ADDED', 'MODIFIED', 'REMOVED', 'total']);
  });

  it('keeps custom locations when both definition and instances change', async () => {
    const { ['relationships/invokes.yaml']: source, ...rest } = FILES;
    const path = 'relationships/nested/custom.yaml';
    const root = await createModelRoot({ ...rest, [path]: source });
    const previous = await parseSemanticModel(root);
    const expected = structuredClone(previous.model);
    expected.relationshipKinds.find(k => k.identity === 'invokes')!.definition = 'Calls.';
    expected.relationships = expected.relationships.filter(r => r.kind !== 'invokes');
    const before = await readModelTree(root);
    const after = writeMinimal(before, previous, expected);
    expect(changedPaths(before, after)).toEqual([path]);
    expect(after.get(path)!.toString()).toBe('identity: invokes\ndefinition: Calls.\nrelationships: []\n');
  });
});
