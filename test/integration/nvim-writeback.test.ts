import { spawnSync } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { deltaElementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';
import { cliProjectRoot } from '../helpers/run-cli.js';

describe('Neovim writeback adapter', () => {
  let root: string;
  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-save-'));
    await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item', sections:
      '## Contract\n\n### Section: Existing\n\nItem SHALL keep old text.' }] }));
    const original = deltaElementUnit({ identity: 'item', sections: '## MODIFIED Sections\n\n### Section: Existing\n\nItem SHALL have planned text.' });
    const directory = await writeChangeDelta(root, 'demo', { 'elements/item.md': original });
    await fs.writeFile(path.join(directory, 'proposal.md'), '# Change: Demo\n');
  });
  afterEach(async () => { await fs.rm(root, { force: true, recursive: true }); });

  it('saves from :write through the real CLI, refreshes ignored fields and preserves rejected drafts', ({ skip }) => {
    const result = spawnSync('nvim', ['--headless', '-u', 'NONE', '-i', 'NONE', '-n', '-l',
      path.join(cliProjectRoot, 'integrations', 'nvim', 'tests', 'writeback.lua')], {
      cwd: cliProjectRoot, encoding: 'utf8', timeout: 30000,
      env: { ...process.env, XIRANG_TEST_PROJECT: root, XIRANG_TEST_REPO: cliProjectRoot, XIRANG_TEST_NODE: process.execPath },
    });
    if ((result.error as NodeJS.ErrnoException | undefined)?.code === 'ENOENT' && !process.env.XIRANG_REQUIRE_NVIM) skip('Neovim not installed');
    expect(result.status, `${result.stderr}\n${result.error ?? ''}`).toBe(0);
  });
});
