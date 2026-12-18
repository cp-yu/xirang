import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { initializeCandidate } from '../../../src/core/candidate/workspace.js';
import { writebackExpectedModel } from '../../../src/core/expected-model-writeback.js';
import { applyPreparedChangeSync, prepareChangeSync } from '../../../src/core/change-sync.js';
import { elementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../../helpers/model-fixture.js';
import { runCLI } from '../../helpers/run-cli.js';

const code = 'UNRESOLVED_ELEMENT_REFERENCE';
const link = '[the **shared** rule](element:rule.D_1)';
const cases = `### Section: Key Acceptance Cases

The outcome MUST be observable.

#### Acceptance Case: First

- Apply ${link}.

#### Acceptance Case: Second

> See ${link}.`;

describe('Element references in complete models', () => {
  let root: string;
  beforeEach(async () => { root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-references-')); });
  afterEach(async () => fs.rm(root, { recursive: true, force: true }));

  it('checks Definition and each Section once per missing Element, not a same-named Kind or View', async () => {
    await writeProjectModel(root, minimalModel({
      elementKinds: [{ identity: 'rule.D_1' }], views: [{ identity: 'rule.D_1' }],
      elements: [{ identity: 'owner', fileName: 'moved', definition: `${link} and ${link}.`,
        sections: `## Specification\n\n### Section: Rules\n\nThe owner MUST use ${link}.\n\n${cases}` }],
    }));
    const result = await runCLI(['arch', 'validate', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    const { data, diagnostics } = JSON.parse(result.stdout);
    expect(data).toEqual({ scope: { model: 'formal' }, valid: false, counts: { errors: 3, warnings: 0 } });
    expect(diagnostics).toHaveLength(3);
    for (const diagnostic of diagnostics) {
      expect(diagnostic).toMatchObject({ code, identity: 'owner', scope: { file: path.posix.join('elements', 'moved.md'), line: expect.any(Number) } });
      expect(diagnostic.message).toContain('owner');
      expect(diagnostic.message).toContain('rule.D_1');
    }
    const messages = diagnostics.map(({ message }: { message: string }) => message);
    for (const location of ['Definition', 'Section: Rules', 'Section: Key Acceptance Cases']) {
      expect(messages).toContainEqual(expect.stringContaining(location));
    }
  });

  it('ignores examples, titles, images, non-inline links and ordinary destinations', async () => {
    await writeProjectModel(root, minimalModel({
      elementKinds: [{ identity: 'other', body: link }],
      elements: [{ identity: 'owner', title: link, definition: `Example: \`${link}\` and <!-- ${link} -->.`,
        sections: [
          '## Specification', `### Section: ${link}`, 'The system MUST preserve these examples.',
          `##### ${link}`, `![diagram](element:rule.D_1) and \\${link} and <element:rule.D_1>`,
          '[docs](rule.D_1.md) [web](https://example.com/element:rule.D_1) [fragment](element:rule.D_1#part)',
          '[guide][alias]', '[alias]: element:rule.D_1', `    ${link}`, `~~~md\n${link}\n~~~`,
          `#### Acceptance Case: ${link}`, `<!--\n${link}\n-->`,
        ].join('\n\n') }],
    }));
    expect(await runCLI(['arch', 'validate'], { cwd: root })).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
  });

  it('validates Candidate against its own Elements rather than the Formal model', async () => {
    await writeProjectModel(root, minimalModel({ elements: [
      { identity: 'consumer', definition: link }, { identity: 'rule.D_1' },
    ] }));
    await initializeCandidate(root, { kind: 'current' });
    await fs.rm(path.join(root, '.xirang', 'candidate', 'elements', 'rule.D_1.md'));
    const result = await runCLI(['candidate', 'validate', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
      code, scope: expect.objectContaining({ file: path.posix.join('elements', 'consumer.md') }), message: expect.stringMatching(/consumer.*rule\.D_1/),
    }));
    expect((await runCLI(['arch', 'validate'], { cwd: root })).exitCode).toBe(0);
  });

  it('rejects a dangling link in an edited case at the submitted source without replacing the Delta', async () => {
    await writeProjectModel(root, minimalModel({ elements: [{ identity: 'b' }] }));
    const original = elementUnit({ identity: 'b', sections: `## ADDED Sections\n\n${cases.replaceAll('rule.D_1', 'root')}` });
    const directory = await writeChangeDelta(root, 'edit', { 'proposal.md': '## Why\n\nAdjust the cases.\n', 'elements/b.md': original });
    const source = path.join('elements', 'b.md');
    const submitted = elementUnit({ identity: 'b', sections: `## Specification\n\n${cases}` });
    await expect(writebackExpectedModel(root, 'edit', source, submitted)).rejects.toMatchObject({
      code: 'INVALID_TARGET', diagnostics: [{ code, path: 'stdin', identity: 'b#Key Acceptance Cases', line: expect.any(Number) }],
    });
    expect(await fs.readFile(path.join(directory, source), 'utf8')).toBe(original);
  });

  it('resolves forward references before sync but blocks removal with an unchanged case-only consumer', async () => {
    await writeProjectModel(root, minimalModel());
    await writeChangeDelta(root, 'introduce', {
      'proposal.md': '# Introduce rules',
      'elements/a.md': elementUnit({ identity: 'a', definition: link }).replace(/^---/, '---\noperation: ADDED'),
      'elements/b.md': elementUnit({ identity: 'b', sections: `## ADDED Sections\n\n${cases}` }).replace(/^---/, '---\noperation: ADDED'),
      'elements/z.md': elementUnit({ identity: 'rule.D_1' }).replace(/^---/, '---\noperation: ADDED'),
    });
    expect(await runCLI(['arch', 'validate', '--change', 'introduce'], { cwd: root })).toMatchObject({ exitCode: 0, stderr: '' });
    await applyPreparedChangeSync(root, await prepareChangeSync(root, 'introduce'));
    await writeChangeDelta(root, 'remove', {
      'proposal.md': '# Remove the shared rule',
      'elements/a.md': elementUnit({ identity: 'a', definition: '[manual](rule.D_1.md)' }).replace(/^---/, '---\noperation: MODIFIED'),
      'elements/remove.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: rule.D_1\n---\n',
    });
    const result = await runCLI(['arch', 'validate', '--change', 'remove', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{
      code, scope: { kind: 'formal', file: path.posix.join('elements', 'b.md') },
      message: expect.stringMatching(/b .*Key Acceptance Cases.*rule\.D_1/),
    }]);
    await expect(prepareChangeSync(root, 'remove')).rejects.toThrow(code);
  });
});
