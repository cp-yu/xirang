import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { initializeCandidate } from '../../../src/core/candidate/workspace.js';
import { writebackExpectedModel } from '../../../src/core/expected-model-writeback.js';
import { applyPreparedChangeSync, prepareChangeSync } from '../../../src/core/change-sync.js';
import { deltaElementUnit, elementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../../helpers/model-fixture.js';
import { runCLI } from '../../helpers/run-cli.js';

const code = 'ELEMENT_REFERENCE_UNKNOWN';
const link = '[the **shared** rule](element:rule.D_1)';
const cases = `### Section: Key Examples

The outcome MUST be observable.

#### First

- Apply ${link}.

#### Second

> See ${link}.`;

describe('Element references in complete models', () => {
  let root: string;
  beforeEach(async () => { root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-references-')); });
  afterEach(async () => fs.rm(root, { recursive: true, force: true }));

  it('checks Definition and each Section once per missing Element, not a same-named Kind', async () => {
    await writeProjectModel(root, minimalModel({
      relationshipKinds: [{ identity: 'rule.D_1' }],
      elements: [{ identity: 'owner', fileName: 'moved', definition: `${link} and ${link}.`,
        sections: `## Contract\n\n### Section: Rules\n\nThe owner MUST use ${link}.\n\n${cases}` }],
    }));
    const result = await runCLI(['model', 'check', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    const { data, diagnostics } = JSON.parse(result.stdout);
    expect(data).toEqual({ scope: { model: 'current' }, valid: false, counts: { errors: 3, warnings: 0 } });
    expect(diagnostics).toHaveLength(3);
    for (const diagnostic of diagnostics) {
      expect(diagnostic).toMatchObject({ code, identity: 'owner', scope: { file: path.posix.join('elements', 'moved.md'), line: expect.any(Number) } });
      expect(diagnostic).not.toHaveProperty('repair');
      expect(diagnostic.message).toContain('owner');
      expect(diagnostic.message).toContain('rule.D_1');
    }
    const messages = diagnostics.map(({ message }: { message: string }) => message);
    for (const location of ['Definition', 'Section: `Rules`', 'Section: `Key Examples`']) {
      expect(messages).toContainEqual(expect.stringContaining(location));
    }
  });

  it.each([
    ['note: updated', 'current', 5, code],
    [`definition: "${link}"`, 'delta', 4, code],
    ['tags: []', 'current', 3, 'ELEMENT_PARENT_UNKNOWN'],
    ['parent: rule.D_1', 'delta', 4, 'ELEMENT_PARENT_UNKNOWN'],
  ] as const)('locates a dangling reference after a partial edit (%s)', async (edit, source, line, problem) => {
    await writeProjectModel(root, minimalModel({ elements: [
      { identity: 'owner', fileName: 'original', ...(problem === code ? { definition: link } : { parent: 'rule.D_1' }) },
      { identity: 'rule.D_1' },
    ] }));
    await writeChangeDelta(root, 'remove', {
      'proposal.md': '# Remove a rule',
      'elements/edit.md': `---\nidentity: owner\noperation: MODIFIED\n${edit}\n---\n`,
      'elements/remove.md': '---\nidentity: rule.D_1\noperation: REMOVED\n---\n',
    });
    const file = source === 'current' ? 'elements/original.md' : 'elements/edit.md';
    for (const args of [['check', 'remove'], ['model', 'get-elements', 'owner', '--change', 'remove']]) {
      const result = await runCLI([...args, '--json'], { cwd: root });
      expect(result.exitCode).toBe(1);
      const { data, diagnostics } = JSON.parse(result.stdout);
      expect(diagnostics).toMatchObject([{ code: problem, scope: { file, line } }]);
      expect(diagnostics[0]).not.toHaveProperty('repair');
      if (args[0] === 'check') expect(diagnostics[0].source).toBe(source);
      else {
        expect(diagnostics[0].scope.kind).toBe(source);
        expect(data).toBeUndefined();
      }
    }
  });

  it('locates inherited and edited Sections independently of the Declaration', async () => {
    await writeProjectModel(root, minimalModel({ elements: [
      { identity: 'owner', sections: `## Contract\n\n### Section: Existing\n\nUse ${link}.` },
      { identity: 'rule.D_1' },
    ] }));
    await writeChangeDelta(root, 'remove', {
      'proposal.md': '# Remove a rule',
      'elements/edit.md': `---\nidentity: owner\noperation: MODIFIED\nnote: new\n---\n\n## ADDED Sections\n\n${cases}`,
      'elements/remove.md': '---\nidentity: rule.D_1\noperation: REMOVED\n---\n',
    });
    const result = await runCLI(['check', 'remove', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    const { diagnostics } = JSON.parse(result.stdout);
    expect(diagnostics).toMatchObject([
      { code, source: 'current', scope: { file: 'elements/owner.md', line: 10 } },
      { code, source: 'delta', scope: { file: 'elements/edit.md', line: 9 } },
    ]);
    for (const issue of diagnostics) expect(issue).not.toHaveProperty('repair');
  });

  it('attributes rejected entries to the Delta but inherited references to their original units', async () => {
    await writeProjectModel(root, minimalModel({
      elements: [{ identity: 'rule.D_1' }, { identity: 'owner', fileName: 'original', parent: 'rule.D_1',
        definition: link, sections: `## Contract\n\n### Section: Rule\n\n${link}` }],
      relationshipKinds: [{ identity: 'uses' }],
      relationships: [{ source: 'owner', kind: 'uses', target: 'rule.D_1' }],
    }));
    await writeChangeDelta(root, 'remove', {
      'proposal.md': '# Remove a rule',
      'elements/remove.md': '---\nidentity: rule.D_1\noperation: REMOVED\n---\n',
      'elements/edit.md': '---\nidentity: owner\noperation: MODIFIED\nnote: edited\n---\n',
      'elements/second.md': '---\nidentity: owner\noperation: MODIFIED\ntags: []\n---\n',
      'elements/rejected.md': deltaElementUnit({ identity: 'owner', sections: '## ADDED Sections\n\n### Section: Rule\n\nNo reference.' }),
      'relationships/duplicate.yaml': 'identity: uses\nrelationships:\n  - operation: ADDED\n    source: owner\n    target: rule.D_1\n',
    });
    for (const args of [['check', 'remove'], ['model', 'show-diff', '--change', 'remove']]) {
      const result = await runCLI([...args, '--json'], { cwd: root });
      expect(result.exitCode).toBe(1);
      const { data, diagnostics } = JSON.parse(result.stdout);
      if (args[0] === 'model') expect(data).toBeUndefined();
      const locations = diagnostics.map(({ code, scope, source }) => ({ code, source: source ?? scope.kind, ...scope }));
      expect(locations).toEqual(expect.arrayContaining([
        expect.objectContaining({ code: 'DELTA_OPERATION_CONFLICT', source: 'delta', file: 'elements/second.md' }),
        expect.objectContaining({ code: 'DELTA_ADDED_TARGET_EXISTS', source: 'delta', file: 'elements/rejected.md' }),
        expect.objectContaining({ code: 'DELTA_ADDED_TARGET_EXISTS', source: 'delta', file: 'relationships/duplicate.yaml' }),
        expect.objectContaining({ code: 'ELEMENT_PARENT_UNKNOWN', source: 'current', file: 'elements/original.md', line: 3 }),
        expect.objectContaining({ code, source: 'current', file: 'elements/original.md', line: 5 }),
        expect.objectContaining({ code, source: 'current', file: 'elements/original.md', line: 10 }),
        expect.objectContaining({ code: 'RELATIONSHIP_ENDPOINT_UNKNOWN', source: 'current', file: 'relationships/uses.yaml' }),
      ]));
    }
  });

  it('ignores examples, titles, images, non-inline links and ordinary destinations', async () => {
    await writeProjectModel(root, minimalModel({
      relationshipKinds: [{ identity: 'other', definition: link }],
      elements: [{ identity: 'owner', title: link, note: link, definition: `Example: \`${link}\` and <!-- ${link} -->.`,
        sections: [
          '## Contract', `### Section: ${link}`, 'The system MUST preserve these examples.',
          `##### ${link}`, `![diagram](element:rule.D_1) and \\${link} and <element:rule.D_1>`,
          '[docs](rule.D_1.md) [web](https://example.com/element:rule.D_1) [fragment](element:rule.D_1#part)',
          '[guide][alias]', '[alias]: element:rule.D_1', `    ${link}`, `~~~md\n${link}\n~~~`,
          `#### ${link}`, `<!--\n${link}\n-->`,
        ].join('\n\n') }],
    }));
    expect(await runCLI(['model', 'check'], { cwd: root })).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
  });

  it('validates Candidate against its own Elements rather than the current Semantic Model', async () => {
    await writeProjectModel(root, minimalModel({ elements: [
      { identity: 'consumer', definition: link }, { identity: 'rule.D_1' },
    ] }));
    await initializeCandidate(root, { kind: 'current' });
    await fs.rm(path.join(root, '.xirang', 'candidate', 'elements', 'rule.D_1.md'));
    const result = await runCLI(['candidate', 'check', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    const { diagnostics } = JSON.parse(result.stdout);
    const issue = diagnostics.find(item => item.code === code);
    expect(issue).toMatchObject({
      code, scope: { file: 'elements/consumer.md', line: 5 }, message: expect.stringMatching(/consumer.*rule\.D_1/),
    });
    expect(issue).not.toHaveProperty('repair');
    expect((await runCLI(['model', 'check'], { cwd: root })).exitCode).toBe(0);
  });

  it('rejects a dangling link in an edited case at the submitted source without replacing the Delta', async () => {
    await writeProjectModel(root, minimalModel({ elements: [{ identity: 'b' }] }));
    const original = deltaElementUnit({ identity: 'b', sections: `## ADDED Sections\n\n${cases.replaceAll('rule.D_1', 'root')}` });
    const directory = await writeChangeDelta(root, 'edit', { 'proposal.md': '## Why\n\nAdjust the cases.\n', 'elements/b.md': original });
    const source = path.join('elements', 'b.md');
    const submitted = elementUnit({ identity: 'b', sections: `## Contract\n\n${cases}` });
    const write = writebackExpectedModel(root, 'edit', source, submitted);
    await expect(write).rejects.not.toHaveProperty('diagnostics.0.repair');
    await expect(write).rejects.toMatchObject({
      code: 'WRITEBACK_TARGET_INVALID', diagnostics: [{ code, path: 'stdin', identity: 'b#Key Examples', line: expect.any(Number) }],
    });
    expect(await fs.readFile(path.join(directory, source), 'utf8')).toBe(original);
  });

  it('resolves forward references before sync but blocks removal with an unchanged case-only consumer', async () => {
    await writeProjectModel(root, minimalModel());
    await writeChangeDelta(root, 'introduce', {
      'proposal.md': '# Introduce rules',
      'elements/a.md': deltaElementUnit({ identity: 'a', definition: link }, 'ADDED'),
      'elements/b.md': deltaElementUnit({ identity: 'b', sections: `## ADDED Sections\n\n${cases}` }, 'ADDED'),
      'elements/z.md': deltaElementUnit({ identity: 'rule.D_1' }, 'ADDED'),
    });
    expect(await runCLI(['check', 'introduce'], { cwd: root })).toMatchObject({ exitCode: 0, stderr: '' });
    await applyPreparedChangeSync(root, await prepareChangeSync(root, 'introduce'));
    await writeChangeDelta(root, 'remove', {
      'proposal.md': '# Remove the shared rule',
      'elements/a.md': deltaElementUnit({ identity: 'a', definition: '[manual](rule.D_1.md)' }, 'MODIFIED'),
      'elements/remove.md': '---\noperation: REMOVED\nidentity: rule.D_1\n---\n',
    });
    const result = await runCLI(['check', 'remove', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{
      code, scope: { kind: 'change', file: path.posix.join('elements', 'b.md') },
      message: expect.stringMatching(/`b` .*Key Examples.*`rule\.D_1`/),
    }]);
    await expect(prepareChangeSync(root, 'remove')).rejects.toThrow(code);
  });
});
