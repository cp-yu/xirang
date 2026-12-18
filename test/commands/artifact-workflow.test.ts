import { buildViewRuntimeSnapshot } from '../../src/core/view.js';
import { isColorDisabled } from '../../src/commands/workflow/shared.js';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { promises as fs } from 'fs';
import path from 'path';
import os from 'os';
import { runCLI } from '../helpers/run-cli.js';
import { loadWorkflowStatus, type WorkflowStatus } from '../../src/commands/artifact-workflow.js';
import { writeBaselineFixture } from '../helpers/quality-fixture.js';

describe('artifact-workflow CLI commands', () => {
  let tempDir: string;
  let changesDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-artifact-workflow-'));
    changesDir = path.join(tempDir, '.xirang', 'changes');
    await fs.mkdir(changesDir, { recursive: true });
  });

  afterEach(async () => {
    if (tempDir) {
      await fs.rm(tempDir, { recursive: true, force: true });
    }
  });

  /**
   * Gets combined output from CLI result (ora outputs to stdout).
   */
  function getOutput(result: { stdout: string; stderr: string }): string {
    return result.stdout + result.stderr;
  }

  /**
   * Creates a test change with the specified artifacts completed.
   * Note: An "active" change requires at least a proposal.md file to be detected.
   * If no artifacts are specified, we create an empty proposal to make it detectable.
   */
  async function createTestChange(
    changeName: string,
    artifacts: ('proposal' | 'design' | 'semantic-delta' | 'tasks')[] = []
  ): Promise<string> {
    const changeDir = path.join(changesDir, changeName);
    await fs.mkdir(changeDir, { recursive: true });

    // Always create proposal.md for the change to be detected as active
    // Content varies based on whether 'proposal' is in artifacts list
    const proposalContent = artifacts.includes('proposal')
      ? '## Why\nTest proposal content that is long enough.\n\n## What Changes\n- **test:** Something'
      : '## Why\nMinimal proposal.\n\n## What Changes\n- **test:** Placeholder';
    await fs.writeFile(path.join(changeDir, 'proposal.md'), proposalContent);

    if (artifacts.includes('design')) {
      await fs.writeFile(path.join(changeDir, 'design.md'), '# Design\n\nTechnical design.');
    }

    if (artifacts.includes('semantic-delta')) {
      const elementsDir = path.join(changeDir, 'elements');
      await fs.mkdir(elementsDir, { recursive: true });
      await fs.writeFile(path.join(elementsDir, 'test-element.md'), `## ADDED Sections

### Section: Propose smart routing

#### Acceptance Case: 复用 Design Summary

### Section: Master agent 必须拆解粗粒度任务为 TDD 步骤

#### Acceptance Case: 读取粗粒度任务

### Section: Apply Phase 0 pending Checks

#### Acceptance Case: 拆解为可执行工作
`);
    }

    if (artifacts.includes('tasks')) {
      await fs.writeFile(path.join(changeDir, 'tasks.md'), '## Goals\n\n- [ ] G1: Complete the implementation goal\n  - Contract: `test-element` / Section "Implementation goal"\n  - Verify: Expected behavior is observable.');
    }


    return changeDir;
  }


  describe('status command', () => {
    const emptyCounts = { total: 0, done: 0, skipped: 0, pending: 0, pendingIds: [] };
    const status = async (name: string, ...options: string[]): Promise<WorkflowStatus> => {
      const result = await runCLI(['status', '--change', name, '--json', ...options], { cwd: tempDir });
      expect(result.exitCode, result.stderr || result.stdout).toBe(0);
      return JSON.parse(result.stdout).data;
    };

    it('keeps a complete checklist ready when it includes skipped goals and corrections', async () => {
      const changeDir = await createTestChange('complete-tasks', [
        'proposal',
        'design',
        'semantic-delta',
        'tasks',
      ]);
      await fs.writeFile(path.join(changeDir, 'tasks.md'), [
        '## Goals',
        '- [x] G1: First completed goal',
        '  - Contract: `test-element` / Section "First goal"',
        '  - Verify: Behavior is complete.',
        '- [-] G2: Second goal',
        '  - Contract: `test-element` / Section "Second goal"',
        '  - Verify: Behavior is complete.',
        '  - Skip: User dropped this goal.',
        '## Required Corrections',
        '- [x] R1: Fix first goal',
        '- [-] R2: Fix second goal',
        '  - Skip: User cancelled this correction.',
      ].join('\n'));
      await writeBaselineFixture(tempDir, changeDir);

      const result = await runCLI(
        ['status', '--change', 'complete-tasks', '--json'],
        { cwd: tempDir }
      );
      expect(result.exitCode).toBe(0);

      const json = JSON.parse(result.stdout).data;
      expect(json).toMatchObject({
        formation: { status: 'ready' },
        implementation: {
          status: 'resolved',
          goals: { total: 2, done: 1, skipped: 1, pending: 0, pendingIds: [] },
          corrections: { total: 2, done: 1, skipped: 1, pending: 0, pendingIds: [] },
          skipped: [{ id: 'G2', reason: 'User dropped this goal.' }, { id: 'R2', reason: 'User cancelled this correction.' }],
        },
        quality: { status: 'present', reviews: [], opt: null },
        blockers: [],
      });
    });
    it('keeps top-level Goal and Correction counts separate in both text and JSON', async () => {
      const name = 'dual-progress';
      const dir = await createTestChange(name, ['proposal', 'design', 'semantic-delta', 'tasks']);
      await fs.writeFile(path.join(dir, 'tasks.md'), [
        '## Goals',
        '- [x] G1: Private goal body',
        '  - Design: Solution',
        '  - Verify: Expected result observed.',
        '  - [-] Skipped subtask',
        '    - Skip: Out of scope.',
        '- [ ] G2: Another goal',
        '  - Design: Solution',
        '  - Verify: Expected result observed.',
        '## Required Corrections',
        '- [x] R1: Fixed defect',
        '- [-] R2: Private correction body',
        '  - Skip: User withdrew this correction.',
      ].join('\n'));
      const { implementation } = await status(name);
      expect(implementation).toEqual({ status: 'in-progress',
        goals: { total: 2, done: 1, skipped: 0, pending: 1, pendingIds: ['G2'] },
        corrections: { total: 2, done: 1, skipped: 1, pending: 0, pendingIds: [] },
        skipped: [{ id: 'R2', reason: 'User withdrew this correction.' }],
      });
      const result = await runCLI(['status', '--change', name], { cwd: tempDir });
      for (const group of ['goals', 'corrections'] as const) {
        const line = result.stdout.split('\n').find(line => line.trimStart().startsWith(`${group}:`));
        const { total, done, skipped, pending, pendingIds } = implementation[group];
        for (const fact of [`${total} total`, `${done} done`, `${skipped} skipped`, `${pending} pending`, ...pendingIds]) {
          expect(line).toContain(fact);
        }
      }
      expect(result.stdout).toContain(implementation.skipped[0].reason);
      expect(result.stdout).toContain(implementation.skipped[0].id);
      expect(result.stdout).not.toMatch(/Private goal body|Private correction body|Out of scope\./);
    });

    it('reports goal counts and Quality state without echoing goals', async () => {
      const dir = await createTestChange('goal-state', ['proposal', 'design', 'semantic-delta', 'tasks']);
      const tasks = path.join(dir, 'tasks.md');
      await fs.writeFile(tasks, (await fs.readFile(tasks, 'utf8')).replace('  - Verify:',
        '  - Contract: `another-element` / Section "Another rule"\n  - Verify:'));
      let result = await runCLI(['status', '--change', 'goal-state', '--json'], { cwd: tempDir });
      let data = JSON.parse(result.stdout).data;
      expect(data).toMatchObject({ formation: { status: 'ready' }, implementation: { status: 'not-started', goals: { total: 1, done: 0, pending: 1, pendingIds: ['G1'] } }, quality: { status: 'absent' } });
      expect(result.stdout).not.toContain('Complete the implementation goal');
      await fs.writeFile(tasks, (await fs.readFile(tasks, 'utf8')).replace('[ ]', '[x]'));
      result = await runCLI(['status', '--change', 'goal-state', '--json'], { cwd: tempDir });
      data = JSON.parse(result.stdout).data;
      expect(data).toMatchObject({ formation: { status: 'ready' }, implementation: { status: 'complete', goals: { total: 1, done: 1, pending: 0, pendingIds: [] } } });
      await fs.writeFile(tasks, '## Goals\n\n- [x] G1: Missing verification\n  - Design: Solution');
      result = await runCLI(['status', '--change', 'goal-state', '--json'], { cwd: tempDir });
      const invalid = JSON.parse(result.stdout);
      expect(invalid.diagnostics).toBeUndefined();
      expect(invalid.data).toMatchObject({ formation: { status: 'blocked' }, implementation: { status: 'invalid', goals: emptyCounts }, blockers: [
        { code: 'missing-goal-verification', path: 'tasks.md', line: 3, owner: 'propose', repair: { templatePath: expect.any(String) } },
      ] });
      const text = await runCLI(['status', '--change', 'goal-state'], { cwd: tempDir });
      expect(text.stderr).toBe('');
      expect(text.stdout).toContain('missing-goal-verification');
    });
    it.each([
      ['## Goals\n', 'missing-goals'],
      ['## Tasks\n\n- [x] Legacy step\n', 'unsupported-task-format'],
    ])('reports the tasks.md gap when goal tracking cannot start: %j', async (content, diagnostic) => {
      const name = 'invalid-goal-tracking';
      const dir = await createTestChange(name, ['proposal', 'design', 'semantic-delta', 'tasks']);
      await fs.writeFile(path.join(dir, 'tasks.md'), content);
      const result = await runCLI(['status', '--change', name, '--json'], { cwd: tempDir });
      expect(result.exitCode, result.stderr).toBe(0);
      expect(JSON.parse(result.stdout).data).toMatchObject({
        formation: { status: 'blocked' }, implementation: { status: 'invalid', goals: emptyCounts },
        blockers: [expect.objectContaining({ code: diagnostic, path: 'tasks.md', owner: 'propose' })],
      });
    });
    it('uses parsed Goals for progress even when examples contain checkbox syntax', async () => {
      const name = 'goal-boundaries';
      const dir = await createTestChange(name, ['proposal', 'design', 'semantic-delta', 'tasks']);
      await fs.writeFile(path.join(dir, 'tasks.md'), '## Goals\n\n- [x] G1: Wrapped goal\n  - Contract: `item` / Section "Rule"\n  - Verify: The rule holds.\n\n```md\n- [ ] G2: Literal example\n```\n\n## Notes\n- [ ] G3: Not in Goals\n');
      const result = await runCLI(['status', '--change', name, '--json'], { cwd: tempDir });
      expect(JSON.parse(result.stdout).data).toMatchObject({ formation: { status: 'blocked' }, implementation: { status: 'invalid', goals: emptyCounts } });
    });
    it.each(['proposal', 'design', 'semantic-delta'])('blocks a Change missing %s with or without Quality', async id => {
      const name = 'missing-input';
      const dir = await createTestChange(name, ['proposal', 'design', 'semantic-delta', 'tasks']);
      const tracking = path.join(dir, 'tasks.md');
      await fs.writeFile(tracking, (await fs.readFile(tracking, 'utf8')).replace('[ ]', '[x]'));
      await writeBaselineFixture(tempDir, dir);
      expect((await status(name)).formation.status).toBe('ready');
      await fs.rm(path.join(dir, id === 'semantic-delta' ? 'elements' : id + '.md'), { recursive: true });
      for (const quality of [true, false]) {
        expect(await status(name, ...(quality ? [] : ['--no-quality']))).toMatchObject({
          formation: { status: 'blocked', artifacts: expect.arrayContaining([expect.objectContaining({ id, status: 'ready' })]) },
          quality: { status: quality ? 'present' : 'skipped' },
          implementation: { status: 'complete' },
          blockers: [{ code: 'MISSING_ARTIFACT', owner: 'propose' }],
        });
      }
    });
    it('reports broken Quality independently of progress and leaves bound Records visible with --no-quality', async () => {
      const name = 'artifact-only';
      const change = await createTestChange(name, ['proposal', 'design', 'semantic-delta', 'tasks']);
      const tasks = path.join(change, 'tasks.md');
      await fs.writeFile(tasks, (await fs.readFile(tasks, 'utf8')).replace('[ ]', '[x]'));
      const record = path.join(change, '.quality.json');
      await fs.writeFile(record, '{ invalid JSON');
      const recordPath = await fs.realpath(record);
      const recordsDir = path.join(tempDir, '.xirang', 'records');
      await fs.mkdir(recordsDir);
      await fs.writeFile(path.join(recordsDir, 'r.md'),
        `---
entity: confirmed-design-record
semanticModelFingerprint: ${'a'.repeat(64)}
change: ${name}
---
`);
      const args = ['status', '--change', name, '--json'];
      const reads = vi.spyOn(fs, 'readFile');
      try {
        const normal = await runCLI(args, { cwd: tempDir });
        expect(normal.exitCode).toBe(0);
        expect(JSON.parse(normal.stdout)).toMatchObject({
          data: { formation: { status: 'ready' }, quality: { status: 'unreadable' }, records: [{ filename: 'r.md' }], blockers: [] },
          diagnostics: [{ code: 'MALFORMED_QUALITY_RECORD', affects: ['quality'], scope: { kind: 'change', ref: name, file: '.quality.json' } }],
        });
        expect(reads.mock.calls.some(([file]) => file === recordPath)).toBe(true);
        reads.mockClear();

        const skipped = await runCLI([...args, '--no-quality'], { cwd: tempDir });
        expect(skipped).toMatchObject({ exitCode: 0, stderr: '' });
        const { data, diagnostics } = JSON.parse(skipped.stdout);
        expect(data).toMatchObject({ workflow: 'semantic-model', implementation: { status: 'complete', goals: { done: 1 } },
          quality: { status: 'skipped' }, records: [{ filename: 'r.md' }], blockers: [] });
        expect(data.formation).toEqual(JSON.parse(normal.stdout).data.formation);
        expect(diagnostics).toBeUndefined();
        expect(reads.mock.calls.some(([file]) => file === recordPath)).toBe(false);
        const { records: _records, ...withoutRecords } = data;
        expect(await status(name, '--no-quality', '--no-records')).toEqual(withoutRecords);
        const text = await runCLI(['status', '--change', name, '--no-quality'], { cwd: tempDir });
        expect(text.stdout).toMatch(/^records:.*\br\.md\b/m);
      } finally {
        reads.mockRestore();
      }
    });

    it('reports imported Review and OPT facts even when formation is blocked', async () => {
      const name = 'imported-quality';
      const dir = await createTestChange(name, ['proposal']);
      const commit = 'a'.repeat(40);
      const baseline = { checkoutRoot: tempDir, branchName: 'main', baseCommit: commit };
      const subject = 'Imported review subject';
      await fs.writeFile(path.join(dir, '.quality.json'), JSON.stringify({
        schemaVersion: 7, changeId: name, baseline,
        reviews: [{ context: { assignmentId: 1, role: 'review', change: name,
          changeInstanceId: '22222222-2222-4222-8222-222222222222', projectRoot: tempDir, checkoutRoot: tempDir, baseline, commit,
          assignment: { reviewKind: 'reassessment', subject, basis: 'Review basis.' },
        }, opinion: { reassessment: { subject, assessment: 'Assessment body.', recommendation: 'Recommendation body.' } } }],
        opt: { disposition: 'not_performed', reason: 'User declined optimization.' },
      }));

      const result = await status(name);
      expect(result.formation.status).toBe('blocked');
      expect(result.quality).toMatchObject({ status: 'present',
        reviews: [{ assignmentId: 1, reviewKind: 'reassessment', subject, commit }],
        opt: { disposition: 'not-performed', reason: 'User declined optimization.' },
      });
      const text = await runCLI(['status', '--change', name], { cwd: tempDir });
      for (const fact of [subject, commit, 'not-performed', 'User declined optimization.']) expect(text.stdout).toContain(fact);
      expect(text.stdout).not.toContain('Assessment body.');
    });

    it('reports an unsupported Quality version at its record path without changing it', async () => {
      const name = 'old-quality';
      const dir = await createTestChange(name, ['proposal', 'design', 'semantic-delta', 'tasks']);
      const tasks = path.join(dir, 'tasks.md');
      await fs.writeFile(tasks, (await fs.readFile(tasks, 'utf8')).replace('[ ]', '[x]'));
      const file = path.join(dir, '.quality.json');
      const oldRecord = JSON.stringify({ schemaVersion: 4 });
      await fs.writeFile(file, oldRecord);
      const result = await runCLI(['status', '--change', name, '--json'], { cwd: tempDir });
      expect(result.exitCode, result.stderr).toBe(0);
      expect(JSON.parse(result.stdout).data).toMatchObject({
        formation: { status: 'ready' }, implementation: { status: 'complete', goals: { total: 1, done: 1, pending: 0 } },
        quality: { status: 'unreadable' }, blockers: [],
      });
      expect(JSON.parse(result.stdout).diagnostics[0].code).toBe('UNSUPPORTED_QUALITY_VERSION');
      expect(await fs.readFile(file, 'utf8')).toBe(oldRecord);
    });

    it('reports hidden Delta units in artifact-only status but excludes writeback staging and placeholders', async () => {
      const name = 'hidden-delta';
      const directory = await createTestChange(name, ['proposal', 'design', 'tasks']);
      const delta = '---\nentity: element-declaration\noperation: ADDED\nidentity: example\nkind: capability\nparent: root\ntitle: Example\ndefinition: Example definition.\n---\n';
      const folder = path.join(directory, 'elements', '.drafts');
      await fs.mkdir(folder, { recursive: true });
      const unit = path.join(folder, '.author-unit');
      await fs.writeFile(unit, delta);
      await fs.writeFile(path.join(folder, '.author-unit.12345678-1234-4321-8765-0123456789ab.tmp'), delta);
      await fs.writeFile(path.join(folder, '.gitkeep'), '');
      const semanticDelta = async (...options: string[]) => (await status(name, '--no-quality', ...options))
        .formation.artifacts.find(artifact => artifact.id === 'semantic-delta');
      const expectedPath = path.relative(tempDir, unit).split(path.sep).join('/');
      expect(await semanticDelta()).toMatchObject({ status: 'done', partitions: [
        { partition: 'elements', files: 1 }, { partition: 'metamodel', files: 0 },
        { partition: 'relationships', files: 0 }, { partition: 'views', files: 0 },
      ] });
      expect(await semanticDelta()).not.toHaveProperty('outputs');
      expect(await semanticDelta('--details')).toMatchObject({ outputs: [expectedPath] });
      await fs.unlink(unit);
      expect(await semanticDelta('--details')).toMatchObject({ status: 'ready', outputs: [] });
    });

    it('reports the same project-relative artifact paths through a project directory alias', async () => {
      const project = path.join(tempDir, 'project');
      const alias = path.join(tempDir, 'alias');
      const name = 'aliased-project';
      const change = path.join(project, '.xirang', 'changes', name);
      await fs.mkdir(change, { recursive: true });
      await fs.writeFile(path.join(change, 'proposal.md'), '# Proposal\n');
      await fs.writeFile(path.join(change, '.delta-noop'), '');
      await fs.symlink(project, alias, process.platform === 'win32' ? 'junction' : 'dir');

      const expectedPath = (file: string) => path.relative(project, path.join(change, file)).split(path.sep).join('/');
      const direct = await loadWorkflowStatus(project, name, { quality: false });
      expect(direct.formation.artifacts).toEqual(expect.arrayContaining([
        expect.objectContaining({ id: 'proposal', outputs: [expectedPath('proposal.md')] }),
        expect.objectContaining({ id: 'semantic-delta', completionMarker: { path: expectedPath('.delta-noop'), present: true } }),
      ]));
      await expect(loadWorkflowStatus(alias, name, { quality: false })).resolves.toEqual(direct);
    });

    it('shows status for scaffolded change without proposal.md', async () => {
      // Create empty change directory (no proposal.md)
      const changeDir = path.join(changesDir, 'scaffolded-change');
      await fs.mkdir(changeDir, { recursive: true });

      const result = await runCLI(['status', '--change', 'scaffolded-change'], { cwd: tempDir });
      expect(result.exitCode).toBe(0);
      expect(result.stdout).toContain('scaffolded-change');
      expect(result.stdout).toContain('formation: blocked');
      expect(result.stdout).toContain('ready proposal');
      expect(result.stdout).toContain('blocked design');
      expect(result.stdout).toContain('requires: proposal');
      expect(result.stdout).not.toMatch(/\[[ x-]\]/);
    });

    it('shows status for a change with proposal only', async () => {
      // createTestChange always creates proposal.md, so this has 1 artifact complete
      await createTestChange('minimal-change');

      const result = await runCLI(['status', '--change', 'minimal-change'], { cwd: tempDir });
      expect(result.exitCode).toBe(0);
      expect(result.stdout).toContain('minimal-change');
      expect(result.stdout).toContain('semantic-model');
      expect(result.stdout).toContain('done proposal');
      expect(result.stdout).toContain('ready design');
    });

    it('shows status for a change with proposal and design', async () => {
      await createTestChange('partial-change', ['proposal', 'design']);

      const result = await runCLI(['status', '--change', 'partial-change'], { cwd: tempDir });
      expect(result.exitCode).toBe(0);
      expect(result.stdout).toContain('done design');
      expect(result.stdout).toContain('ready semantic-delta');
    });

    it('outputs JSON when --json flag is used', async () => {
      await createTestChange('json-change', ['proposal', 'design']);

      const result = await runCLI(['status', '--change', 'json-change', '--json'], {
        cwd: tempDir,
      });
      expect(result.exitCode).toBe(0);
      expect(result.stderr).toBe('');

      const json = JSON.parse(result.stdout).data;
      expect(json).toMatchObject({ change: 'json-change', workflow: 'semantic-model', records: [], formation: {
        status: 'blocked', applyRequires: ['tasks'], artifacts: [
          { id: 'proposal', status: 'done', outputPath: 'proposal.md', missingDeps: [] },
          { id: 'design', status: 'done', outputPath: 'design.md', missingDeps: [] },
          { id: 'semantic-delta', status: 'ready', missingDeps: [] },
          { id: 'tasks', status: 'blocked', outputPath: 'tasks.md', missingDeps: ['semantic-delta'] },
        ],
      } });
      expect(json).not.toHaveProperty('isComplete');
      expect(json).not.toHaveProperty('state');
      expect(json).not.toHaveProperty('gaps');
    });

    it('shows complete status when all artifacts are done', async () => {
      await createTestChange('complete-change', ['proposal', 'design', 'semantic-delta', 'tasks']);

      const result = await runCLI(['status', '--change', 'complete-change'], { cwd: tempDir });
      expect(result.exitCode).toBe(0);
      expect(result.stderr).toBe('');
      const data = await status('complete-change');
      expect(data.formation.status).toBe('ready');
      expect(data.implementation.status).toBe('not-started');
      expect(result.stdout.split(/\r?\n/)[0]).toContain(data.change);
      expect(result.stdout.split(/\r?\n/)[0]).toContain(data.workflow);
      expect(result.stdout).toContain(`formation: ${data.formation.status}`);
      expect(result.stdout).toContain(`implementation: ${data.implementation.status}`);
      for (const artifact of data.formation.artifacts) {
        expect(result.stdout).toContain(`${artifact.status} ${artifact.id}: ${artifact.outputPath}`);
        for (const output of artifact.outputs ?? []) expect(result.stdout).toContain(output);
        if (artifact.completionMarker) expect(result.stdout).toContain(artifact.completionMarker.path);
      }
      const unit = path.join('.xirang', 'changes', 'complete-change', 'elements', 'test-element.md').split(path.sep).join('/');
      expect(result.stdout).not.toContain(unit);
      const details = await runCLI(['status', '--change', 'complete-change', '--details'], { cwd: tempDir });
      expect(details.stdout).toContain(unit);
    });

    it('exits gracefully when no changes exist', async () => {
      const result = await runCLI(['status'], { cwd: tempDir });
      expect(result.exitCode).toBe(0);
      expect(result.stdout).toContain('No active changes');

    });

    it('exits gracefully with JSON when no changes exist', async () => {
      const result = await runCLI(['status', '--json'], { cwd: tempDir });
      expect(result.exitCode).toBe(0);

      const json = JSON.parse(result.stdout).data;
      expect(json.changes).toEqual([]);
      expect(json).toEqual({ changes: [] });
    });

    it('errors when --change is missing and lists available changes', async () => {
      await createTestChange('some-change');

      const result = await runCLI(['status'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      const output = getOutput(result);
      expect(output).toContain('Missing required option --change');
      expect(output).toContain('some-change');
    });

    it('errors for unknown change name and lists available changes', async () => {
      await createTestChange('existing-change');

      const result = await runCLI(['status', '--change', 'nonexistent', '--json'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      const output = JSON.parse(result.stdout);
      expect(output).toMatchObject({ success: false, diagnostics: [{ code: 'UNKNOWN_CHANGE' }] });
      expect(output).not.toHaveProperty('data');
      expect(output.diagnostics[0].message).toContain('existing-change');
    });

    it('rejects the archive container and lists available active Changes', async () => {
      await fs.mkdir(path.join(changesDir, 'archive', 'archived-change'), { recursive: true });
      await createTestChange('active-change');
      const result = await runCLI(['status', '--change', 'archive', '--json'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).data).toBeUndefined();
      expect(getOutput(result)).toContain("Change 'archive' not found");
      expect(getOutput(result)).toContain('active-change');
      expect(getOutput(result)).not.toContain('archived-change');
    });

    it('ignores legacy metadata even when unreadable and requires tasks on both paths', async () => {
      const name = 'legacy-change';
      const dir = await createTestChange(name, ['proposal', 'design']);
      const marker = path.join(dir, '.delta-noop');
      const metadata = path.join(dir, '.xirang.yaml');
      const status = async () => {
        const result = await runCLI(['status', '--change', name, '--json'], { cwd: tempDir });
        expect(result).toMatchObject({ exitCode: 0, stderr: '' });
        return JSON.parse(result.stdout).data;
      };
      await fs.writeFile(marker, '');
      const missing = await status();
      expect(missing).toMatchObject({ formation: { status: 'blocked' }, blockers: [{ code: 'MISSING_ARTIFACT', path: 'tasks.md' }] });
      await fs.writeFile(metadata, 'schema: bootstrap\nformation: implementation-first\n');
      expect(await status()).toEqual(missing);
      await fs.writeFile(path.join(dir, 'tasks.md'), '## Goals: none');
      const ready = await status();
      expect(ready).toMatchObject({ formation: { status: 'ready', applyRequires: ['tasks'] }, blockers: [] });
      const broken = Buffer.from([255]);
      await fs.writeFile(metadata, broken);
      expect(await status()).toEqual(ready);
      await fs.unlink(marker);
      expect(await status()).toMatchObject({ formation: { status: 'blocked' }, blockers: [{ code: 'MISSING_ARTIFACT', message: expect.stringContaining('semantic-delta') }] });
      expect(await fs.readFile(metadata)).toEqual(broken);
    });

    it('preserves project configuration warnings while reporting artifact status', async () => {
      await createTestChange('project-warning', ['proposal', 'design', 'semantic-delta', 'tasks']);
      await fs.writeFile(path.join(tempDir, '.xirang', 'config.yml'), 'schema: bootstrap\n');
      const result = await runCLI(['status', '--change', 'project-warning', '--json'], { cwd: tempDir });
      expect(result.exitCode).toBe(0);
      expect(JSON.parse(result.stdout).data).toMatchObject({ formation: { status: 'ready' }, workflow: 'semantic-model' });
      expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({
        code: 'CONFIG_VALUE_INVALID', level: 'warning', scope: expect.objectContaining({ ref: 'schema' }),
        message: expect.stringContaining('Unsupported schema. Available: semantic-model'),
      });
      expect(result.stderr).not.toContain('bootstrap');
    });

    it('reports a non-file tasks prerequisite as blocked with a path-specific gap', async () => {
      const changeDir = await createTestChange('directory-tasks', ['proposal', 'design', 'semantic-delta']);
      await fs.mkdir(path.join(changeDir, 'tasks.md'));
      const result = await runCLI(['status', '--change', 'directory-tasks', '--json'], { cwd: tempDir });
      expect(result.exitCode).toBe(0);
      expect(JSON.parse(result.stdout).data).toMatchObject({ formation: { status: 'blocked' }, implementation: { status: 'invalid' },
        blockers: [{ code: 'UNREADABLE_TASKS', path: 'tasks.md', owner: 'propose' }],
      });
    });

    it('uses the full interactive policy for status colors even with terminal output', () => {
      try {
        vi.stubGlobal('process', { env: {}, stdin: { isTTY: true }, stdout: { isTTY: true } });
        expect(isColorDisabled()).toBe(false);
        process.env.CI = '1';
        expect(isColorDisabled()).toBe(true);
        delete process.env.CI;
        process.env.XIRANG_INTERACTIVE = '0';
        expect(isColorDisabled()).toBe(true);
        delete process.env.XIRANG_INTERACTIVE;
        process.stdin.isTTY = false;
        expect(isColorDisabled()).toBe(true);
      } finally {
        vi.unstubAllGlobals();
      }
    });

    it.each(['.xirang', '.xirang/changes', '.xirang/changes/linked'])('rejects %s links before canonicalizing the Change', async relative => {
      await createTestChange('linked', ['proposal', 'design', 'semantic-delta', 'tasks']);
      const managed = path.join(tempDir, relative);
      const target = path.join(tempDir, 'external');
      await fs.rename(managed, target);
      await fs.symlink(target, managed, process.platform === 'win32' ? 'junction' : 'dir');
      await expect(loadWorkflowStatus(tempDir, 'linked', { quality: false, records: false })).rejects.toThrow('INVALID_CHANGE_DIRECTORY');
    });

    it('projects regular plans and omits linked content from both review and browser', async context => {
      if (process.platform === 'win32') return context.skip();
      await fs.cp(path.resolve('test/fixtures/tmp-init'), tempDir, { recursive: true });
      const changeDir = path.join(changesDir, 'c1');
      await fs.writeFile(path.join(changeDir, 'design.md'), 'local design');
      const outside = path.join(tempDir, 'external.md');
      await fs.writeFile(outside, 'external tasks');
      await fs.symlink(outside, path.join(changeDir, 'tasks.md'));
      const review = await runCLI(['show', 'c1', '--review', '--json'], { cwd: tempDir });
      expect(review.exitCode, review.stderr).toBe(0);
      expect(JSON.parse(review.stdout).data.plans.map((file: { path: string }) => file.path)).toEqual(['proposal.md', 'design.md']);
      const plan = (await buildViewRuntimeSnapshot(tempDir)).changes.c1.changePlan;
      expect(plan).toEqual({ 'proposal.md': expect.any(String), 'design.md': 'local design' });
    });

    // Creating file symlinks on Windows may require privileges not available to the runner.
    it('rejects both resolvable and cyclic tasks links without reading or projecting their targets', async context => {
      if (process.platform === 'win32') return context.skip();
      const name = 'linked-tasks';
      const changeDir = await createTestChange(name, ['proposal', 'design', 'semantic-delta', 'tasks']);
      const tracking = path.join(changeDir, 'tasks.md');
      await fs.rename(tracking, path.join(changeDir, 'goals.md'));
      await fs.symlink('goals.md', tracking, 'file');
      expect(await status(name)).toMatchObject({ formation: { status: 'blocked',
        artifacts: expect.arrayContaining([expect.objectContaining({ id: 'tasks', outputs: [] })]),
      }, implementation: { status: 'invalid', goals: emptyCounts } });
      await fs.unlink(tracking);
      await fs.symlink('tasks.md', tracking, 'file');
      expect(await status(name)).toMatchObject({
        formation: { status: 'blocked', artifacts: expect.arrayContaining([expect.objectContaining({ id: 'tasks', status: 'ready', outputs: [] })]) },
        implementation: { status: 'invalid', goals: emptyCounts },
        blockers: [{ code: 'UNREADABLE_TASKS', path: 'tasks.md', owner: 'propose' }],
      });
    });

    it.each(['project', 'user data'])('ignores artifact definitions in the %s directory', async location => {
      const dataHome = path.join(tempDir, 'data-home');
      const shadow = location === 'project'
        ? path.join(tempDir, '.xirang', 'definitions')
        : path.join(dataHome, 'xirang', 'definitions');
      await fs.mkdir(shadow, { recursive: true });
      await fs.writeFile(path.join(shadow, 'change-artifacts.yaml'), 'artifacts: []\n');
      await createTestChange('fixed-graph', ['proposal', 'design', 'semantic-delta']);
      const result = await runCLI(['status', '--change', 'fixed-graph', '--json'], { cwd: tempDir, env: { XDG_DATA_HOME: dataHome } });
      expect(result.exitCode).toBe(0);
      expect(JSON.parse(result.stdout).data).toMatchObject({
        workflow: 'semantic-model', formation: { status: 'blocked', applyRequires: ['tasks'] },
        implementation: { status: 'not-started', goals: emptyCounts },
        blockers: [expect.objectContaining({ code: 'MISSING_ARTIFACT', path: 'tasks.md' })],
      });
    });

    it('rejects path traversal in change name', async () => {
      const result = await runCLI(['status', '--change', '../foo'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      const output = getOutput(result);
      expect(output).toContain('Invalid change name');
    });

    it('rejects absolute path in change name', async () => {
      const result = await runCLI(['status', '--change', '/etc/passwd'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      const output = getOutput(result);
      expect(output).toContain('Invalid change name');
    });

    it('rejects slashes in change name', async () => {
      const result = await runCLI(['status', '--change', 'foo/bar'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      const output = getOutput(result);
      expect(output).toContain('Invalid change name');
    });
  });

  describe('new change command', () => {
    beforeEach(async () => {
      await fs.writeFile(path.join(tempDir, '.xirang', 'config.yaml'), '{}\n');
    });

    it('creates a new change directory', async () => {
      const result = await runCLI(['new', 'change', 'my-new-feature'], { cwd: tempDir });
      expect(result.exitCode).toBe(0);
      const output = getOutput(result);
      expect(output).toBe('');

      const changeDir = path.join(changesDir, 'my-new-feature');
      const stat = await fs.stat(changeDir);
      expect(stat.isDirectory()).toBe(true);
      expect(await fs.readdir(changeDir)).toEqual(['.change-instance-id']);
      expect(await fs.readFile(path.join(changeDir, '.change-instance-id'), 'utf8')).toMatch(/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\n$/);
      const status = await runCLI(['status', '--change', 'my-new-feature', '--json'], { cwd: tempDir });
      expect(status.exitCode, status.stderr).toBe(0);
      expect(JSON.parse(status.stdout).data).toMatchObject({ change: 'my-new-feature', formation: { status: 'blocked' } });
    });

    it('rejects the reserved archive name before creating the directory', async () => {
      const archive = path.join(changesDir, 'archive');
      await expect(fs.stat(archive)).rejects.toMatchObject({ code: 'ENOENT' });
      const result = await runCLI(['new', 'change', 'archive'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      await expect(fs.stat(archive)).rejects.toMatchObject({ code: 'ENOENT' });
    });

    it('creates README.md when --description is provided', async () => {
      const result = await runCLI(
        ['new', 'change', 'described-feature', '--description', 'This is a test feature'],
        { cwd: tempDir }
      );
      expect(result.exitCode).toBe(0);

      const readmePath = path.join(changesDir, 'described-feature', 'README.md');
      const content = await fs.readFile(readmePath, 'utf-8');
      expect(content).toContain('described-feature');
      expect(content).toContain('This is a test feature');
    });

    it('errors for invalid change name with spaces', async () => {
      const result = await runCLI(['new', 'change', 'invalid name'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      const output = getOutput(result);
      expect(output).toContain('cannot contain spaces');
    });

    it('errors for duplicate change name', async () => {
      await createTestChange('existing-change');

      const result = await runCLI(['new', 'change', 'existing-change'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      const output = getOutput(result);
      expect(output).toContain('exists');
    });

    it('errors when name argument is missing', async () => {
      const result = await runCLI(['new', 'change'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
    });
  });

  describe('help text', () => {
    it.each([['status'], ['new'], ['new change']])('marks %s experimental without a separate namespace', async name => {
      const result = await runCLI([...name.split(' '), '--help']);
      expect(result.stdout).toContain('experimental');
    });
    it('status command help shows description', async () => {
      const result = await runCLI(['status', '--help']);
      expect(result.exitCode).toBe(0);
      expect(result.stdout).toContain('Display artifact completion status');
    });

    it('new command help shows description', async () => {
      const result = await runCLI(['new', '--help']);
      expect(result.exitCode).toBe(0);
      expect(result.stdout).toContain('Create new items');
    });
  });

  describe('retired setup aliases', () => {
    it('does not register experimental', async () => {
      const result = await runCLI(['experimental'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      expect(getOutput(result)).toContain("unknown command 'experimental'");
    });
  });
});
