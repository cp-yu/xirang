import { promises as fs } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { applySemanticDelta, parseSemanticDeltaFiles } from '../../../src/core/model/delta.js';
import { parseSemanticModel, readModelTree } from '../../../src/core/model/parser.js';
import { serializeSemanticModel } from '../../../src/core/model/serializer.js';
import { writeMinimal } from '../../../src/core/model/sync-writer.js';
import { validateSemanticModel } from '../../../src/core/model/validator.js';
import { normalizeSemanticModel as normalizeForComparison } from '../../../src/core/semantic-diff.js';
import { createModelRoot } from './fixtures.js';

const CAP_A = [
  '---',
  'identity: cap.a',
  'parent: root',
  'title: A',
  'definition: First capability',
  '---',
  '',
  '## Contract',
  '',
  '### Section: First',
  '',
  'SHALL come first.',
  '',
  '#### One',
  '',
  '- THEN one',
  '',
  '#### Two',
  '',
  '- THEN two',
  '',
  '### Section: Second',
  '',
  'SHALL come second.',
  '',
  '#### Second case',
  '',
  '- THEN second',
  '',
].join('\n');

const MODEL: Record<string, string> = {
  'elements/root.md': '---\nidentity: root\nparent: null\ntitle: Root\ndefinition: Project root\n---\n\n## Contract\n\n### Section: Intent\n\nDefines the project.\n',
  'elements/cap.a.md': CAP_A,
  'elements/cap.b.md': '---\nidentity: cap.b\nparent: root\ntitle: B\ndefinition: Second capability\n---\n\n## Contract\n\n### Section: Only\n\nSHALL hold.\n\n#### Only case\n\n- THEN it holds\n',
  'relationships/invokes.yaml': 'identity: invokes\ndefinition: Relates.\nrelationships:\n  - source: cap.a\n    target: cap.b\n',
};

const DELTA: Record<string, string> = {
  'elements/cap.a.md': [
    '---',
    'operation: MODIFIED',
    'identity: cap.a',
    'parent: root',
    'definition: First capability revised',
    '---',
    '',
    '## ADDED Sections',
    '',
    '### Section: Third',
    '',
    'SHALL come third.',
    '',
    '#### Third case',
    '',
    '- THEN third',
    '',
    '## REMOVED Sections',
    '',
    '### Section: Second',
    '',
  ].join('\n'),
  'elements/cap.c.md': [
    '---',
    'operation: ADDED',
    'identity: cap.c',
    'parent: root',
    'definition: Third capability',
    '---',
    '',
    '## ADDED Sections',
    '',
    '### Section: Fresh',
    '',
    'SHALL hold.',
    '',
    '#### Fresh case',
    '',
    '- THEN it holds',
    '',
  ].join('\n'),
  'relationships/invokes.yaml': 'identity: invokes\nrelationships:\n  - operation: ADDED\n    source: cap.b\n    target: cap.c\n',
};

async function applyTree(root: string, tree: Map<string, Buffer>): Promise<void> {
  const before = await readModelTree(root);
  for (const file of before.keys()) if (!tree.has(file)) await fs.rm(path.join(root, ...file.split('/')));
  for (const [file, bytes] of tree) {
    const target = path.join(root, ...file.split('/'));
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, bytes);
  }
}

describe('kernel pipeline end to end', () => {
  it('parses, applies, validates, rewrites minimally and reparses consistently', async () => {
    const root = await createModelRoot(MODEL);

    const previous = await parseSemanticModel(root);
    expect(previous.diagnostics).toEqual([]);
    expect(validateSemanticModel(previous.model)).toEqual([]);

    const change = parseSemanticDeltaFiles(new Map(Object.entries(DELTA)));
    expect(change.diagnostics).toEqual([]);

    const applied = applySemanticDelta(previous.model, change.delta);
    expect(applied.diagnostics).toEqual([]);
    expect([...applied.touched].sort()).toEqual([
      'cap.a', 'cap.c', 'cap.b\u0000invokes\u0000cap.c',
    ].sort());
    expect(validateSemanticModel(applied.expected)).toEqual([]);

    const before = await readModelTree(root);
    const tree = writeMinimal(before, previous, applied.expected);
    const rewritten = [...new Set([...before.keys(), ...tree.keys()])].sort()
      .filter(file => !(before.get(file)?.equals(tree.get(file) ?? Buffer.alloc(0)) ?? false));
    expect(rewritten).toEqual(['elements/cap.a.md', 'elements/cap.c.md', 'relationships/invokes.yaml']);
    expect(tree.get('elements/root.md')!.equals(before.get('elements/root.md')!)).toBe(true);
    expect(tree.get('elements/cap.a.md')!.toString('utf8')).not.toContain('title:');
    expect(tree.get('elements/cap.c.md')!.toString('utf8')).not.toContain('title:');

    await applyTree(root, tree);
    const reparsed = await parseSemanticModel(root);
    expect(reparsed.diagnostics).toEqual([]);
    expect(normalizeForComparison(reparsed.model)).toEqual(normalizeForComparison(applied.expected));

    const capA = reparsed.model.elements.find(item => item.declaration.identity === 'cap.a')!;
    expect(capA.declaration).not.toHaveProperty('title');
    expect(capA.declaration.definition).toBe('First capability revised');
    expect(capA.sections.map(item => item.name)).toEqual(['First', 'Third']);

    // Re-applying nothing rewrites nothing.
    const installed = await readModelTree(root);
    const stable = writeMinimal(installed, reparsed, reparsed.model);
    for (const [file, bytes] of installed) expect(stable.get(file)!.equals(bytes)).toBe(true);
  });

  it('treats cross-unit collection order and file placement as non-semantic', async () => {
    const canonical = await parseSemanticModel(await createModelRoot(MODEL));
    const scrambled = await parseSemanticModel(await createModelRoot({
      'elements/9-b.md': MODEL['elements/cap.b.md'],
      'elements/nested/deep/0-a.md': MODEL['elements/cap.a.md'],
      'elements/root-unit.md': MODEL['elements/root.md'],
      'relationships/everything.yaml': MODEL['relationships/invokes.yaml'],
    }));

    expect(scrambled.diagnostics).toEqual([]);
    expect(normalizeForComparison(scrambled.model)).toEqual(normalizeForComparison(canonical.model));
    expect([...serializeSemanticModel(scrambled.model)]).toEqual([...serializeSemanticModel(canonical.model)]);
  });

  it('treats set-semantic list field order as non-semantic', async () => {
    const withTags = async (tags: string) => parseSemanticModel(await createModelRoot({
      ...MODEL, 'elements/cap.a.md': CAP_A.replace('identity:', `tags: ${tags}\nidentity:`),
    }));
    const swapped = await withTags('[a, B]');
    const reversed = await withTags('[b, A]');
    expect(reversed.model).not.toEqual(swapped.model);
    expect(normalizeForComparison(reversed.model)).toEqual(normalizeForComparison(swapped.model));
  });

  it('treats Section order and example order inside a unit as semantic', async () => {
    const swappedSections = await parseSemanticModel(await createModelRoot({
      ...MODEL,
      'elements/cap.a.md': CAP_A
        .replace('### Section: First', '### Section: TEMP')
        .replace('### Section: Second', '### Section: First')
        .replace('### Section: TEMP', '### Section: Second'),
    }));
    const base = await parseSemanticModel(await createModelRoot(MODEL));
    expect(normalizeForComparison(swappedSections.model)).not.toEqual(normalizeForComparison(base.model));

    const swappedExamples = await parseSemanticModel(await createModelRoot({
      ...MODEL,
      'elements/cap.a.md': CAP_A
        .replace('#### One\n\n- THEN one', '#### TEMP\n\n- THEN one')
        .replace('#### Two\n\n- THEN two', '#### One\n\n- THEN one')
        .replace('#### TEMP\n\n- THEN one', '#### Two\n\n- THEN two'),
    }));
    const body = swappedExamples.model.elements.find(item => item.declaration.identity === 'cap.a')!.sections[0].body;
    expect(body.indexOf('#### Two')).toBeLessThan(body.indexOf('#### One'));
    expect(normalizeForComparison(swappedExamples.model)).not.toEqual(normalizeForComparison(base.model));
  });

  it('compares prose verbatim apart from line endings and end-of-file whitespace', async () => {
    const base = await parseSemanticModel(await createModelRoot(MODEL));
    const cosmetic = await parseSemanticModel(await createModelRoot({
      ...MODEL,
      'elements/cap.a.md': `${CAP_A.replace(/\n/g, '\r\n')}\r\n\r\n   \r\n`,
    }));
    expect(cosmetic.model).toEqual(base.model);

    const interior = await parseSemanticModel(await createModelRoot({
      ...MODEL,
      'elements/cap.a.md': CAP_A.replace('SHALL come first.', 'SHALL  come first.'),
    }));
    expect(interior.model).not.toEqual(base.model);
  });
});
