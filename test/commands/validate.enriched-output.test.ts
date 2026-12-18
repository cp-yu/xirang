import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { promises as fs } from 'fs';
import path from 'path';
import { runCLI } from '../helpers/run-cli.js';
import { minimalModel, writeProjectModel } from '../helpers/model-fixture.js';

describe('validate command enriched human output', () => {
  const projectRoot = process.cwd();
  const testDir = path.join(projectRoot, 'test-validate-enriched-tmp');
  const changesDir = path.join(testDir, '.xirang', 'changes');

  beforeEach(async () => {
    await writeProjectModel(testDir, minimalModel());
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  it('prints actionable issues without generic success or workflow footers', async () => {
    const changeContent = `# Test Change\n\n## Why\nThis is a sufficiently long explanation to pass the why length section for validation purposes.\n\n## What Changes\nThere are changes proposed, but no delta specs provided yet.`;
    const changeId = 'c-next-steps';
    const changePath = path.join(changesDir, changeId);
    await fs.mkdir(changePath, { recursive: true });
    await fs.writeFile(path.join(changePath, 'proposal.md'), changeContent);

    const result = await runCLI(['validate', '--change', changeId], { cwd: testDir });
    expect(result.exitCode).not.toBe(0);
    expect(result.stdout).toBe('');
    expect(result.stderr).toContain('EMPTY_CHANGE');
    expect(result.stderr).not.toContain('Next steps:');
    expect(result.stderr).not.toContain('specs/');
  });
});
