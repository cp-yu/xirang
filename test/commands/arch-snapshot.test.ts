import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  formatArchitectureOutlineMarkdown,
  formatArchitectureOutlineText,
  outlineArchitecture,
} from '../../src/commands/arch/outline.js';
import { snapshotArchitecture } from '../../src/commands/arch/snapshot.js';
import { runCLI } from '../helpers/run-cli.js';
import { writeProjectModel } from '../helpers/model-fixture.js';

const CONTRACT = '## Specification\n\n### Section: Stable behavior\nThe system SHALL behave.\n\n#### Acceptance Case: Existing behavior\n- **WHEN** invoked\n- **THEN** behavior is preserved';

describe('architecture snapshot', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-snapshot-'));
    await writeProjectModel(root, {
      elementKinds: [
        { identity: 'project', contract: 'required', root: true, children: ['capability'] },
        { identity: 'capability', parents: ['project', 'capability'], children: ['capability'] },
      ],
      relationshipKinds: [
        { identity: 'invokes', body: 'invokes 表达 source 调用 target 的能力。' },
        { identity: 'observes', sourceKinds: ['project'], targetKinds: ['capability'] },
      ],
      elements: [
        { identity: 'project.root', kind: 'project', parent: null, title: 'Project', definition: 'Project intent', sections: CONTRACT },
        { identity: 'cap.alpha', kind: 'capability', parent: 'project.root', title: 'Alpha', definition: 'Alpha definition' },
        { identity: 'cap.beta', kind: 'capability', parent: 'cap.alpha', title: 'Beta', definition: 'Beta definition', sections: CONTRACT },
        { identity: 'cap.gamma', kind: 'capability', parent: 'cap.beta', title: 'Gamma', definition: 'Gamma definition\n\nDeep context' },
        { identity: 'cap.delta', kind: 'capability', parent: 'project.root', title: 'Delta', definition: 'Delta definition' },
      ],
      relationships: [
        { source: 'cap.alpha', kind: 'invokes', target: 'cap.beta' },
        { source: 'project.root', kind: 'observes', target: 'cap.alpha' },
      ],
    });
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('is the fully expanded outline with every Definition, Relationship and Kind', async () => {
    const snapshot = await snapshotArchitecture(root);
    const outline = await outlineArchitecture(root, { definitionDepth: 'all', relationships: true, metamodel: true });

    expect(snapshot).toEqual(outline);
    expect(snapshot.elements.map(element => element.identity)).toEqual(['project.root', 'cap.alpha', 'cap.beta', 'cap.gamma', 'cap.delta']);
    expect(snapshot.elements.every(element => element.definition?.state === 'loaded')).toBe(true);
    expect(snapshot.selection.definitions).toEqual({ selected: true, depth: 3, loaded: 5 });
    expect(snapshot.relationships).toEqual([
      { source: 'cap.alpha', kind: 'invokes', target: 'cap.beta' },
      { source: 'project.root', kind: 'observes', target: 'cap.alpha' },
    ]);
    expect(snapshot.metamodel!.elementKinds.map(kind => kind.identity)).toEqual(['capability', 'project']);
    expect(snapshot.metamodel!.relationshipKinds.find(kind => kind.identity === 'observes')).toMatchObject({
      sourceKinds: ['project'],
      targetKinds: ['capability'],
    });
    expect(snapshot.counts).toEqual({ elements: 5, relationships: 2, elementKinds: 2, relationshipKinds: 2 });
    expect(JSON.stringify(snapshot)).not.toContain('Stable behavior');
    expect(JSON.stringify(snapshot)).not.toContain('## Specification');
  });

  it.each(['text', 'markdown', 'json'])('exactly matches the fully expanded outline in %s', async format => {
    const outlineArgs = ['--definitions', '--definition-depth', '3', '--relationships', '--metamodel'];
    const snapshotArgs = format === 'text' ? [] : ['--format', format];
    const snapshot = await runCLI(['arch', 'snapshot', ...snapshotArgs], { cwd: root });
    const outline = await runCLI(['arch', 'outline', ...outlineArgs, '--format', format], { cwd: root });
    expect(snapshot.exitCode, snapshot.stderr).toBe(0);
    expect(outline.exitCode, outline.stderr).toBe(0);
    expect(snapshot.stdout).toBe(outline.stdout);
  });

  it('validates multi-level refinement and exposes preorder parent and depth without children', async () => {
    const validation = await runCLI(['arch', 'validate', '--json'], { cwd: root });
    expect(validation.exitCode, validation.stderr || validation.stdout).toBe(0);
    expect(JSON.parse(validation.stdout).data.valid).toBe(true);

    const outline = await runCLI(['arch', 'outline', '--format', 'json'], { cwd: root });
    expect(outline.exitCode, outline.stderr).toBe(0);
    const { elements } = JSON.parse(outline.stdout).data;
    expect(elements).toMatchObject([
      { identity: 'project.root', parent: null, depth: 0 },
      { identity: 'cap.alpha', parent: 'project.root', depth: 1 },
      { identity: 'cap.beta', parent: 'cap.alpha', depth: 2 },
      { identity: 'cap.gamma', parent: 'cap.beta', depth: 3 },
      { identity: 'cap.delta', parent: 'project.root', depth: 1 },
    ]);
    for (const element of elements) expect(element).not.toHaveProperty('children');

    const snapshot = await runCLI(['arch', 'snapshot'], { cwd: root });
    expect(snapshot.exitCode, snapshot.stderr).toBe(0);
    expect(snapshot.stdout).toMatch(/^ {6}- cap\.gamma .*\n {8}Gamma definition\n\n {8}Deep context$/m);
  });

  it('renders Relationships one per line in real direction and Kinds as blocks without JSON', async () => {
    const text = formatArchitectureOutlineText(await snapshotArchitecture(root));
    const markdown = formatArchitectureOutlineMarkdown(await snapshotArchitecture(root));

    expect(text).toContain('- project.root [project] "Project"');
    expect(text).toContain('    Beta definition');
    expect(text.split('\n')).toContain('cap.alpha --invokes--> cap.beta');
    expect(text).toContain('invokes 表达 source 调用 target 的能力。');
    expect(text).toMatch(/sourceKinds: project/);
    expect(text).not.toContain('{"');
    expect(markdown).toContain('## Relationships');
    expect(markdown).toContain('## Metamodel');
  });

  it('fails with non-zero exit when the model is missing', async () => {
    const empty = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-snapshot-empty-'));
    try {
      await expect(snapshotArchitecture(empty)).rejects.toThrow();
    } finally {
      await fs.rm(empty, { recursive: true, force: true });
    }
  });
});
