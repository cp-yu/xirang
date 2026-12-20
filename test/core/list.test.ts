import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { promises as fs } from 'fs';
import path from 'path';
import os from 'os';
import { ListCommand } from '../../src/core/list.js';
import { writeBaselineFixture } from '../helpers/quality-fixture.js';
import { minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';
import { runCLI } from '../helpers/run-cli.js';

function goals(...marks: string[]): string {
  return ['## Goals', ...marks.flatMap((mark, i) => [
    `- [${mark}] G${i + 1}: Deliver behavior ${i + 1}`,
    '  - Contract: `feature` / Section "Behavior"',
    '  - Verify: Behavior is observable.',
  ])].join('\n');
}

type ListedChange = {
  name: string; valid: boolean; status: string; changedObjects: number | null; quality: string; lastModified: string;
  goals: { total: number; done: number; skipped: number; pending: number; pendingIds: string[] };
  corrections: { total: number; done: number; skipped: number; pending: number; pendingIds: string[] };
};

describe('ListCommand', () => {
  let tempDir: string;
  let originalLog: typeof console.log;
  let logOutput: string[] = [];

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-list-test-'));
    await writeProjectModel(tempDir, minimalModel());

    // Mock console.log to capture output
    originalLog = console.log;
    console.log = (...args: any[]) => {
      logOutput.push(args.join(' '));
    };
    logOutput = [];
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    // Restore console.log
    console.log = originalLog;

    // Clean up temp directory
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  async function listJson(options: { sort?: 'recent' | 'name' } = {}): Promise<Record<string, ListedChange>> {
    logOutput = [];
    await new ListCommand().execute(tempDir, { json: true, ...options });
    const { changes } = JSON.parse(logOutput[0]) as { changes: ListedChange[] };
    return Object.fromEntries(changes.map(change => [change.name, change]));
  }

  async function writeTasks(name: string, content: string): Promise<string> {
    const dir = path.join(tempDir, '.xirang', 'changes', name);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, 'tasks.md'), content);
    return dir;
  }

  async function writeFreshQualityRecord(changeDir: string): Promise<void> {
    await writeBaselineFixture(tempDir, changeDir);
  }

  describe('execute', () => {
    it('rejects the redundant --changes option', async () => {
      const result = await runCLI(['list', '--changes', '--json'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{ code: 'ARGUMENT_INVALID' }]);
    });

    it('should handle missing .xirang/changes directory', async () => {
      const listCommand = new ListCommand();
      await expect(listCommand.execute(tempDir)).rejects.toMatchObject({
        code: 'WORKSPACE_MISSING', message: 'The `.xirang/changes` directory is missing.',
      });
    });

    it('should handle empty changes directory', async () => {
      const changesDir = path.join(tempDir, '.xirang', 'changes');
      await fs.mkdir(changesDir, { recursive: true });

      const listCommand = new ListCommand();
      await listCommand.execute(tempDir);

      expect(logOutput).toEqual(['There are no active Changes.']);
    });

    it('returns an empty collection if only archived Changes exist', async () => {
      await fs.mkdir(path.join(tempDir, '.xirang', 'changes', 'archive', 'historical-change'), { recursive: true });
      expect(await listJson()).toEqual({});
    });

    it('should exclude archive directory', async () => {
      const changesDir = path.join(tempDir, '.xirang', 'changes');
      await fs.mkdir(path.join(changesDir, 'archive'), { recursive: true });
      await fs.mkdir(path.join(changesDir, 'my-change'), { recursive: true });
      
      // Create tasks.md with some tasks
      await fs.writeFile(
        path.join(changesDir, 'my-change', 'tasks.md'),
        goals('x', ' ')
      );

      const listCommand = new ListCommand();
      await listCommand.execute(tempDir);

      expect(logOutput).toContain('Changes:');
      expect(logOutput.some(line => line.includes('my-change'))).toBe(true);
      expect(logOutput.some(line => line.includes('archive'))).toBe(false);
    });

    it('counts Goals, ignores trailing text and names the pending ones', async () => {
      await writeTasks('test-change', `## Goals

- [x] G1: Completed first goal
  - Contract: \`feature\` / Section "Behavior"
  - Verify: First behavior is observable.
- [x] G2: Completed second goal
  - Contract: \`feature\` / Section "Behavior"
  - Verify: Second behavior is observable.
- [ ] G3: Pending first goal
  - Contract: \`feature\` / Section "Behavior"
  - Verify: Third behavior is observable.
- [-] G4: Skipped goal
  - Contract: \`feature\` / Section "Behavior"
  - Verify: Fourth behavior is observable.
  - Skip: Not needed.
- [ ] G5: Pending second goal
  - Contract: \`feature\` / Section "Behavior"
  - Verify: Fifth behavior is observable.
Regular text that should be ignored
`);
      expect((await listJson())['test-change']).toMatchObject({
        status: 'in-progress', goals: { total: 5, done: 2, skipped: 1, pending: 2, pendingIds: ['G3', 'G5'] },
      });
      logOutput = [];
      await new ListCommand().execute(tempDir);
      expect(logOutput.join('\n')).toMatch(/goals 2\/5/);
      expect(logOutput.join('\n')).toContain('G3 G5');
    });

    it.each([
      ['all goals done', goals('x', 'x'), 'complete'],
      ['nothing checked', goals(' ', ' '), 'not-started'],
    ])('derives status for %s', async (_label, tasks, status) => {
      await writeTasks('only', tasks);
      expect((await listJson()).only.status).toBe(status);
    });

    it('keeps a Change in progress when Goals are done but a Required Correction is pending', async () => {
      await writeTasks('corrected', `${goals('x', 'x')}\n\n## Required Corrections\n- [ ] R1: Repair the report\n`);
      const { corrected } = await listJson();
      expect(corrected).toMatchObject({
        status: 'in-progress', goals: { total: 2, done: 2, pending: 0, pendingIds: [] },
        corrections: { total: 1, pending: 1, pendingIds: ['R1'] },
      });
      logOutput = [];
      await new ListCommand().execute(tempDir);
      expect(logOutput.join('\n')).toContain('R1');
      expect(logOutput.join('\n')).not.toMatch(/Complete|resolved/i);
    });

    it('counts a disposed Goal as skipped and keeps a pending correction visible', async () => {
      await writeTasks('skipped', `## Goals
- [x] G1: Done
  - Contract: \`feature\` / Section "Behavior"
  - Verify: Observable.
- [-] G2: Dropped
  - Contract: \`feature\` / Section "Behavior"
  - Verify: Observable.
  - Skip: User dropped it.

## Required Corrections
- [ ] R1: Repair
`);
      expect((await listJson()).skipped).toMatchObject({
        status: 'in-progress', goals: { total: 2, done: 1, skipped: 1, pending: 0 }, corrections: { pending: 1, pendingIds: ['R1'] },
      });
    });

    it('resolves a Change whose items are all disposed and include a skip', async () => {
      await writeTasks('resolved', `## Goals
- [x] G1: Done
  - Contract: \`feature\` / Section "Behavior"
  - Verify: Observable.
- [-] G2: Dropped
  - Contract: \`feature\` / Section "Behavior"
  - Verify: Observable.
  - Skip: User dropped it.
`);
      expect((await listJson()).resolved.status).toBe('resolved');
    });

    it('distinguishes a missing checklist, invalid tasks, no Goals and corrections-only Changes', async () => {
      const changesDir = path.join(tempDir, '.xirang', 'changes');
      vi.spyOn(console, 'error').mockImplementation(() => {});
      await fs.mkdir(path.join(changesDir, 'missing'), { recursive: true });
      await writeTasks('none', '## Goals: none');
      await writeTasks('corrections', '## Goals: none\n\n## Required Corrections\n- [ ] R1: Fix the report');
      await writeTasks('invalid', '## Goals\n');
      const changes = await listJson({ sort: 'name' });
      expect(changes.missing).toMatchObject({ status: 'no-tasks', goals: { total: 0 }, corrections: { total: 0 } });
      expect(changes.none).toMatchObject({ status: 'no-goals', goals: { total: 0 } });
      expect(changes.corrections).toMatchObject({ status: 'in-progress', goals: { total: 0 }, corrections: { total: 1, pendingIds: ['R1'] } });
      expect(changes.invalid).toMatchObject({ status: 'invalid', goals: { total: 0, pendingIds: [] } });
      // Text shows the same statuses for the same Changes.
      for (const long of [true, false]) {
        logOutput = [];
        await new ListCommand().execute(tempDir, { long });
        for (const [name, status] of [['missing', 'no-tasks'], ['none', 'no-goals'], ['corrections', 'in-progress'], ['invalid', 'invalid']]) {
          const line = logOutput.find(entry => entry.trimStart().startsWith(name));
          expect(line, name).toContain(status);
        }
      }
      await writeTasks('corrections', '## Goals: none\n\n## Required Corrections\n- [x] R1: Fix the report');
      expect((await listJson()).corrections.status).toBe('no-goals');
    });

    it('reports an unreadable tasks.md as invalid with a diagnostic, not as a missing file', async () => {
      const dir = path.join(tempDir, '.xirang', 'changes', 'directory-tasks');
      await fs.mkdir(path.join(dir, 'tasks.md'), { recursive: true });
      const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
      expect((await listJson())['directory-tasks'].status).toBe('invalid');
      expect(errors.mock.calls.join('\n')).toContain('TASKS_UNREADABLE');
    });

    it('should sort changes alphabetically when sort=name', async () => {
      const changesDir = path.join(tempDir, '.xirang', 'changes');
      await fs.mkdir(path.join(changesDir, 'zebra'), { recursive: true });
      await fs.mkdir(path.join(changesDir, 'alpha'), { recursive: true });
      await fs.mkdir(path.join(changesDir, 'middle'), { recursive: true });

      const listCommand = new ListCommand();
      await listCommand.execute(tempDir, { sort: 'name' });

      const changeLines = logOutput.filter(line =>
        line.includes('alpha') || line.includes('middle') || line.includes('zebra')
      );

      expect(changeLines[0]).toContain('alpha');
      expect(changeLines[1]).toContain('middle');
      expect(changeLines[2]).toContain('zebra');
    });

    it('should handle multiple changes with various states', async () => {
      const changesDir = path.join(tempDir, '.xirang', 'changes');
      
      await fs.mkdir(path.join(changesDir, 'completed'), { recursive: true });
      await fs.writeFile(
        path.join(changesDir, 'completed', 'tasks.md'),
        goals('x', 'x')
      );

      await fs.mkdir(path.join(changesDir, 'partial'), { recursive: true });
      await fs.writeFile(
        path.join(changesDir, 'partial', 'tasks.md'),
        goals('x', ' ', ' ')
      );

      await fs.mkdir(path.join(changesDir, 'no-tasks'), { recursive: true });

      const listCommand = new ListCommand();
      await listCommand.execute(tempDir);

      expect(logOutput).toContain('Changes:');
      expect(logOutput.some(line => line.trimStart().startsWith('completed') && line.includes('complete'))).toBe(true);
      expect(logOutput.some(line => line.trimStart().startsWith('partial') && line.includes('in-progress') && line.includes('goals 1/3'))).toBe(true);
      expect(logOutput.some(line => line.trimStart().startsWith('no-tasks') && line.includes('no-tasks'))).toBe(true);
    });

    it.each([false, true])('reports compiled Delta diagnostics with the Change as scope (warning=%s)', async warning => {
      const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
      const changeDir = await writeChangeDelta(tempDir, 'demo', {
        ...(warning ? { 'elements/broken.md': '---\nidentity: [bad\n---\n' } : {}),
        'elements/auth.md': [
          '---', 'operation: ADDED', 'entity: element-declaration', 'identity: auth', 'kind: capability', 'parent: root',
          'title: Auth', 'definition: Authentication capability.', '---', '',
        ].join('\n'),
      });
      await fs.writeFile(path.join(changeDir, 'proposal.md'), '# Change: Add Auth\n\n## Why\nTest.\n\n## What Changes\nAdd auth.\n');
      await fs.writeFile(path.join(changeDir, 'tasks.md'), goals('x', ' '));

      const { demo } = await listJson();
      expect(demo).toMatchObject({
        title: 'Add Auth', goals: { total: 2, done: 1, pending: 1, pendingIds: ['G2'] },
      });
      if (warning) {
        expect(errors.mock.calls.map(call => JSON.parse(call[0]))).toMatchObject([{ code: 'UNIT_FRONTMATTER_MALFORMED', repair: { templatePath: expect.any(String) } }]);
      } else {
        expect(demo).toMatchObject({ valid: true, changedObjects: 1 });
        expect(errors).not.toHaveBeenCalled();
      }

      errors.mockClear();
      logOutput = [];
      await new ListCommand().execute(tempDir, { long: true });
      expect(logOutput.join('\n')).toContain('demo: Add Auth');
      if (warning) expect(errors.mock.calls.map(call => call[0]).join('\n')).toMatch(/demo.*UNIT_FRONTMATTER_MALFORMED/);
      else expect(logOutput.join('\n')).toContain('changedObjects 1');
      errors.mockRestore();
    });

    it('counts changed objects as the compiler does and omits a repeated name as title', async () => {
      await fs.rm(path.join(tempDir, '.xirang', 'model'), { recursive: true });
      await writeProjectModel(tempDir, minimalModel({
        relationshipKinds: [{ identity: 'invokes' }],
        elements: [{ identity: 'auth', parent: 'root', sections: '## Contract\n\n### Section: Rules\nAuth SHALL check.\n\n### Section: Limits\nAuth SHALL limit.\n' },
          { identity: 'billing', parent: 'root' }],
        relationships: [{ source: 'auth', kind: 'invokes', target: 'billing' }],
      }));
      const changeDir = await writeChangeDelta(tempDir, 'edit-auth', {
        'proposal.md': '## Why\nAlign the authentication limits.\n\n### Section: Out of the Semantic Delta\n',
        [path.join('specs', 'legacy', 'spec.md')]: '## ADDED Sections\n\n### Section: Also out of the Semantic Delta\n',
        'elements/auth.md': '---\nentity: element-declaration\nidentity: auth\ntitle: Authentication\ndefinition: Authentication of users.\n---\n\n'
          + '## MODIFIED Sections\n\n### Section: Rules\nAuth SHALL verify.\n\n### Section: Limits\nAuth SHALL throttle.\n',
        'relationships/invokes.yaml': 'relationships:\n  - operation: REMOVED\n    source: auth\n    kind: invokes\n    target: billing\n',
      });
      await fs.writeFile(path.join(changeDir, 'tasks.md'), goals('x'));
      // One Element (declaration + two Sections) and one Relationship are two objects.
      const show = await runCLI(['show', 'edit-auth', '--json'], { cwd: tempDir });
      expect(show.exitCode, show.stderr || show.stdout).toBe(0);
      const { counts } = JSON.parse(show.stdout).data;
      expect(counts.objects).toBe(2);
      expect((await listJson())['edit-auth']).toMatchObject({ valid: true, changedObjects: counts.objects });
      logOutput = [];
      await new ListCommand().execute(tempDir, { long: true });
      expect(logOutput).toEqual([expect.stringMatching(/^edit-auth \[changedObjects 2\]/)]);
    });

    it('lists an uncompilable Change with valid:false and null changedObjects while other fields remain', async () => {
      const changeDir = await writeChangeDelta(tempDir, 'broken', {
        'elements/ghost.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: ghost\nkind: capability\nparent: missing\ntitle: Ghost\ndefinition: Ghost.\n---\n',
      });
      await fs.writeFile(path.join(changeDir, 'tasks.md'), goals(' '));
      const result = await runCLI(['list', '--json'], { cwd: tempDir });
      expect(result.exitCode).toBe(0);
      expect(JSON.parse(result.stdout)).toMatchObject({
        success: true,
        data: { changes: [{ name: 'broken', valid: false, changedObjects: null, status: 'not-started', goals: { pendingIds: ['G1'] } }] },
        diagnostics: [expect.objectContaining({ level: 'warning', affects: ['changes'], scope: { kind: 'change', ref: 'broken', file: expect.any(String) } })],
      });
    });

    it.each(['2026-11-08', '2026-12-30'])('renders %s as an ISO date in text and a timestamp in JSON', async date => {
      const dir = await writeTasks('dated', goals(' '));
      const modified = new Date(`${date}T12:00:00Z`);
      await fs.utimes(path.join(dir, 'tasks.md'), modified, modified);
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(new Date('2026-12-30T15:00:00Z'));
      try {
        await new ListCommand().execute(tempDir);
        expect(logOutput.join('\n')).toContain(date);
        expect((await listJson()).dated.lastModified).toBe(modified.toISOString());
      } finally { vi.useRealTimers(); }
    });

    it('rejects unsupported sort orders instead of silently sorting by date', async () => {
      const result = await runCLI(['list', '--sort', 'size', '--json'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'ARGUMENT_INVALID' }] });
    });

    it('reports Quality as absent or present and fails on an unsupported record', async () => {
      const changesDir = path.join(tempDir, '.xirang', 'changes');
      const present = await writeTasks('fresh-change', goals('x'));
      await writeFreshQualityRecord(present);
      await writeTasks('missing-change', goals(' '));
      const changes = await listJson();
      expect(changes['fresh-change']).toMatchObject({ quality: 'present', status: 'complete' });
      expect(changes['missing-change']).toMatchObject({ quality: 'absent', status: 'not-started' });
      const file = path.join(changesDir, 'fresh-change', '.quality.json');
      await fs.writeFile(file, JSON.stringify({ schemaVersion: 6 }));
      const result = await runCLI(['list', '--json'], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      const output = JSON.parse(result.stdout);
      expect(output).not.toHaveProperty('data');
      expect(output.diagnostics).toMatchObject([{ code: 'QUALITY_RECORD_VERSION_UNSUPPORTED',
        scope: { kind: 'change', ref: 'fresh-change', file: expect.stringContaining(path.join('fresh-change', '.quality.json')) },
      }]);
    });
  });
});
