import { recordTemplate } from '../../src/core/record/document.js';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { promises as fs } from 'fs';
import os from 'node:os';
import path from 'path';
import { select } from '@inquirer/prompts';
import { reviewTaskIssues, validateTaskStructure } from '../../src/core/parsers/task-structure.js';
import { runCLI } from '../helpers/run-cli.js';
import { elementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';

vi.mock('@inquirer/prompts', async importOriginal => ({
  ...await importOriginal<typeof import('@inquirer/prompts')>(), select: vi.fn(),
}));


// CI hosts expose temp paths through symlinks (macOS /var/folders) or short names
// (Windows RUNNER~1); the CLI canonicalizes roots, so injections compare real paths.
const samePath = async (requested: unknown, expected: string): Promise<boolean> => {
  const real = async (value: string): Promise<string> => await fs.realpath(value).catch(() => value);
  const [left, right] = await Promise.all([real(String(requested)), real(expected)]);
  return left === right || left.toLowerCase() === right.toLowerCase();
};
const renameWithRetry = async (from: string, to: string, attempts = 40): Promise<void> => {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await fs.rename(from, to);
    } catch (error) {
      const code = (error as NodeJS.ErrnoException | undefined)?.code;
      if (attempt >= attempts || (code !== 'EPERM' && code !== 'EBUSY' && code !== 'EACCES')) throw error;
      await new Promise(resolve => setTimeout(resolve, 250));
    }
  }
};

const ALPHA_CONTRACT = [
  '## Specification',
  '',
  '### Section: Alpha module SHALL produce deterministic output',
  'The alpha module SHALL produce a deterministic response for validation.',
  '',
  '#### Acceptance Case: Deterministic alpha run',
  '- **GIVEN** a configured alpha module',
  '- **WHEN** the module runs the default flow',
  '- **THEN** the output matches the expected fixture result',
].join('\n');

/** Removes the alpha Section's whole body, so nothing but its header remains. */
const emptyAlphaSection = (unit: string) => unit.slice(0, unit.indexOf('The alpha module SHALL'));

const ALPHA_DELTA = [
  '---',
  'operation: MODIFIED',
  'entity: element-declaration',
  'identity: alpha.id',
  'kind: capability',
  'parent: root',
  'title: Alpha',
  'definition: Alpha summary',
  '---',
  '',
  '## ADDED Sections',
  '### Section: Validator SHALL support alpha change deltas',
  'The validator SHALL accept deltas provided by the test harness.',
  '',
  '#### Acceptance Case: Apply alpha delta',
  '- **GIVEN** the test change delta',
  '- **WHEN** xirang check runs',
  '- **THEN** the validator reports the change as valid',
  '',
].join('\n');

/** Removes the ADDED Section's whole body, so nothing but its header remains. */
const emptyDeltaSection = (unit: string) => unit.slice(0, unit.indexOf('The validator SHALL accept'));

const SECTION_TITLE = 'Validator SHALL support alpha change deltas';
const SECTION_ONLY_OBJECT = {
  entity: 'element', identity: 'alpha.id', operation: 'MODIFIED',
  change: { declaration: [], sections: [{ title: SECTION_TITLE, operation: 'ADDED' }] },
};
const CHANGE_CHECKS_OK = { delta: 'ok', target: 'ok', tasks: 'skipped', records: 'skipped' };

describe('top-level check command', () => {
  let testDir: string;
  let changesDir: string;
  let elementsDir: string;

  beforeEach(async () => {
    testDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-validate-'));
    changesDir = path.join(testDir, '.xirang', 'changes');
    elementsDir = path.join(testDir, '.xirang', 'model', 'elements');
    await fs.mkdir(changesDir, { recursive: true });
    await writeProjectModel(testDir, minimalModel({
      elements: [{ identity: 'alpha.id', parent: 'root', title: 'Alpha', definition: 'Alpha summary', sections: ALPHA_CONTRACT }],
    }));

    const changeContent = `# Test Change\n\n## Why\nBecause reasons that are sufficiently long for validation.\n\n## What Changes\n- **alpha:** Add something`;
    await fs.mkdir(path.join(changesDir, 'c1'), { recursive: true });
    await fs.writeFile(path.join(changesDir, 'c1', 'proposal.md'), changeContent, 'utf-8');
    await writeChangeDelta(testDir, 'c1', { 'elements/alpha.id.md': ALPHA_DELTA });

    // A change whose name collides with an Element identity, for the ambiguity test.
    await fs.mkdir(path.join(changesDir, 'alpha.id'), { recursive: true });
    await fs.writeFile(path.join(changesDir, 'alpha.id', 'proposal.md'), changeContent, 'utf-8');
    await writeChangeDelta(testDir, 'alpha.id', { 'elements/alpha.id.md': ALPHA_DELTA });
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  it('prints a helpful hint when no args in non-interactive mode', async () => {
    const result = await runCLI(['check'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('xirang check --all');
  });

  it.each(['', '\n'])('rejects a present tasks.md with no goals (%j)', async content => {
    await fs.writeFile(path.join(changesDir, 'c1', 'tasks.md'), content);
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
      scope: expect.objectContaining({ file: 'tasks.md' }), message: expect.stringContaining('unsupported-task-format'),
    }));
  });

  it('reports an unreadable tasks source without discarding the computed preview', async () => {
    await fs.mkdir(path.join(changesDir, 'c1', 'tasks.md'));
    const result = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ scope: { file: 'tasks.md', kind: 'change', ref: 'c1' }, message: expect.stringContaining('UNREADABLE_TASKS') });
    expect(JSON.parse(result.stdout).data).toEqual({ change: 'c1', valid: false,
      checks: { ...CHANGE_CHECKS_OK, tasks: 'failed' },
      preview: { complete: true, counts: { objects: 1, ADDED: 0, MODIFIED: 1, REMOVED: 0 }, objects: [SECTION_ONLY_OBJECT] },
    });
    const noPreview = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(noPreview.exitCode).toBe(1);
    expect(JSON.parse(noPreview.stdout).data).toEqual({ change: 'c1', valid: false, checks: { ...CHANGE_CHECKS_OK, tasks: 'failed' } });
  });

  it('reports task structure issues from tasks.md in change validation', async () => {
    const tasksContent = `### Task 1: Legacy

**Goal**: Create a file.

**Files**:
- Create: src/shared.ts

#### Checks
- [ ] C1 Verify
  - Test action: reuse
`;
    await fs.writeFile(path.join(changesDir, 'c1', 'tasks.md'), tasksContent, 'utf-8');

    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    const json = JSON.parse(result.stdout);
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toBe('');
    expect(json.diagnostics.some((issue: { message: string }) => issue.message.includes('unsupported-task-format'))).toBe(true);
    expect(json.diagnostics.some((issue: { scope: { file?: string } }) => issue.scope.file === 'tasks.md')).toBe(true);

    const preview = await runCLI(['check', '--change', 'c1', '--preview'], { cwd: testDir });
    expect(preview.exitCode).toBe(1);
    expect(preview.stdout).toContain('Change c1: invalid');
    expect(preview.stdout).toContain(`+ ${SECTION_TITLE}`);
  });

  it('rejects legacy Test action tasks through the CLI', async () => {
    const tasks = `### Task 1: Verify alpha\n\n**Goal**: Verify the alpha change.\n**Files**:\n- Modify: src/alpha.ts\n**Sections**:\n- Verify target behavior\n\n#### Checks\n\n- [ ] C1 Verify alpha\n  - Verifies: elements/alpha.id.md / Section "Validator SHALL support alpha change deltas"\n  - Test action: one-time\n  - Command: pnpm test\n`;
    await fs.writeFile(path.join(changesDir, 'c1', 'tasks.md'), tasks);
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    const json = JSON.parse(result.stdout);
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toBe('');
    expect(json.diagnostics.some((issue: { message: string }) => issue.message.includes('unsupported-task-format'))).toBe(true);
  });

  it('requires the goal declaration independently of legacy metadata and still checks corrections', async () => {
    const dir = path.join(changesDir, 'c1');
    const taskFile = path.join(dir, 'tasks.md');
    const run = (...args: string[]) => runCLI([...args, '--json'], { cwd: testDir });
    const status = async () => JSON.parse((await run('status', '--change', 'c1')).stdout).data;
    await fs.writeFile(path.join(dir, 'design.md'), '# Design');
    await fs.writeFile(path.join(dir, '.xirang.yaml'), 'formation: implementation-first\n');
    const corrections = '## Required Corrections\n- [ ] R1: Restore import\n- [-] R2: Remove export\n  - Skip: User withdrew export.\n';
    await fs.writeFile(taskFile, corrections);
    expect(await status()).toMatchObject({ formation: { status: 'blocked' }, implementation: { status: 'invalid' } });
    expect((await run('check', '--change', 'c1')).exitCode).toBe(1);
    const tasks = '## Goals: none\n' + corrections;
    await fs.writeFile(taskFile, tasks);
    expect(await status()).toMatchObject({ formation: { status: 'ready', applyRequires: ['tasks'] }, blockers: [],
      implementation: { status: 'in-progress', goals: { total: 0, done: 0, skipped: 0, pending: 0, pendingIds: [] },
        corrections: { total: 2, pending: 1, skipped: 1, pendingIds: ['R1'] } } });
    for (const args of [['--change', 'c1'], ['--change', 'c1', '--preview'], ['--changes']]) {
      const result = await run('check', ...args, '--strict');
      expect(result.exitCode, result.stderr).toBe(0);
    }
    await fs.writeFile(taskFile, tasks.replace('Restore import', 'Restore import\n  - Contract: `alpha.id` / Section "Missing"'));
    const unresolved = await run('check', '--change', 'c1');
    expect(unresolved.exitCode).toBe(1);
    expect(JSON.parse(unresolved.stdout).diagnostics).toMatchObject([{ identity: 'alpha.id#Missing' }]);
    await fs.writeFile(taskFile, tasks.split('  - Skip:')[0]);
    expect((await status()).formation.status).toBe('blocked');
    await fs.rm(taskFile);
    expect(await status()).toMatchObject({ formation: { status: 'blocked' }, blockers: [{ code: 'MISSING_ARTIFACT', path: 'tasks.md' }] });
    expect((await run('check', '--change', 'c1', '--strict')).exitCode).toBe(0);
  });

  it('accepts plan-only goals without matching names or counting them as Section coverage', async () => {
    const file = path.join(changesDir, 'c1', 'tasks.md');
    const title = 'Validator SHALL support alpha change deltas';
    const tasks = [
      '## Goals', '- [ ] G1: Share the policy', `  - Proposal: ${title}`, `  - Design: alpha.id#${title}`,
      '  - Verify: Preserve results across all entry points.',
    ].join('\n');
    await fs.writeFile(file, tasks);
    const validate = () => runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    const result = await validate();
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{ level: 'warning', identity: `alpha.id#${title}` }]);
    await fs.appendFile(file, '\n  - Contract: `alpha.id` / Section "Missing"');
    expect((await validate()).exitCode).toBe(1);
    await fs.rm(path.join(changesDir, 'c1', 'elements'), { recursive: true });
    await fs.writeFile(path.join(changesDir, 'c1', '.delta-noop'), '');
    await fs.writeFile(file, tasks);
    expect(await runCLI(['check', '--change', 'c1', '--strict'], { cwd: testDir })).toMatchObject({ exitCode: 0, stderr: '' });
  });

  it('keeps skipped references as history without hiding uncovered Delta Sections', async () => {
    const file = path.join(changesDir, 'c1', 'tasks.md');
    const tasks = [
      '## Goals', '- [-] G1: Old behavior', '  - Contract: `alpha.id` / Section "Withdrawn"',
      '  - Contract: `alpha.id` / Section "Validator SHALL support alpha change deltas"',
      '  - Verify: Check old behavior.', '  - Skip: Cancelled.',
      '## Required Corrections', '- [-] R1: Revisit', '  - Contract: `alpha.id` / Section "Withdrawn"', '  - Skip: Cancelled.',
    ].join('\n');
    const validate = (...args: string[]) => runCLI(['check', '--change', 'c1', '--json', ...args], { cwd: testDir });
    await fs.writeFile(file, tasks);
    const result = await validate();
    expect(result.exitCode, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{ level: 'warning', identity: 'alpha.id#Validator SHALL support alpha change deltas' }]);
    expect((await validate('--strict')).exitCode).toBe(1);
    for (const strict of [false, true]) {
      const batch = await runCLI(['check', '--changes', '--json', ...(strict ? ['--strict'] : [])], { cwd: testDir });
      expect(batch.exitCode).toBe(strict ? 1 : 0);
      expect(JSON.parse(batch.stdout)).toMatchObject({ success: !strict,
        data: { total: 2, passed: strict ? 1 : 2, failed: strict ? 1 : 0 }, diagnostics: JSON.parse(result.stdout).diagnostics });
    }
    for (const invalid of [tasks.replace('`alpha.id`', '`bad id`'), tasks.replace('  - Verify: Check old behavior.', ''),
      tasks.replace('[-] G1', '[x] G1').replace('  - Skip: Cancelled.', '  - [-] Child\n    - Skip: Cancelled.')]) {
      await fs.writeFile(file, invalid);
      expect((await validate()).exitCode).toBe(1);
    }
  });

  it('keeps a correction pending across validation, status, list and review after its last subtask closes', async () => {
    const dir = path.join(changesDir, 'c1');
    const file = path.join(dir, 'tasks.md');
    const query = (...args: string[]) => runCLI(args, { cwd: testDir });
    const tasks = [
      '## Goals',
      ...[1, 2, 3].flatMap(n => [
        `- [x] G${n}: Deliver alpha outcome ${n}`,
        '  - Contract: `alpha.id` / Section "Validator SHALL support alpha change deltas"',
        '  - Verify: Validation accepts the change.',
      ]),
      '  - [-] Test another environment',
      '    - Skip: User limited the verification scope.',
      '## Required Corrections',
      '- [ ] R1: Fix the import',
      '  - [x] Check the reader',
      '- [-] R2: Fix the export',
      '  - Skip: User dropped export.',
      '  - [-] Check the writer',
    ].join('\r\n');
    await fs.writeFile(path.join(dir, 'design.md'), '# Design');
    await fs.writeFile(file, tasks);
    expect(await query('check', '--change', 'c1', '--json')).toMatchObject({ exitCode: 0, stderr: '' });
    const status = async () => JSON.parse((await query('status', '--change', 'c1', '--json')).stdout).data;
    expect(await status()).toMatchObject({
      formation: { status: 'ready' }, blockers: [],
      implementation: { status: 'in-progress', goals: { total: 3, done: 3, skipped: 0, pending: 0, pendingIds: [] },
        corrections: { total: 2, done: 0, skipped: 1, pending: 1, pendingIds: ['R1'] } },
    });
    const text = await query('status', '--change', 'c1');
    expect(text.stdout).toMatch(/corrections:.*\bR1\b/);
    expect(text.stdout).not.toMatch(/Deliver alpha|Fix the import/);
    expect(reviewTaskIssues(tasks, { earlyGoals: ['G1'] })).toEqual([]);
    expect(reviewTaskIssues(tasks)).toEqual([]);
    const skipped = tasks.replace('[x] G2: Deliver alpha outcome 2', '[-] G2: Deliver alpha outcome 2\r\n  - Skip: User dropped the second outcome.');
    await fs.writeFile(file, skipped);
    expect(JSON.parse((await query('list', '--json')).stdout).data.changes).toContainEqual(expect.objectContaining({
      name: 'c1', status: 'in-progress', quality: 'absent', goals: { total: 3, done: 2, skipped: 1, pending: 0, pendingIds: [] },
      corrections: { total: 2, done: 0, skipped: 1, pending: 1, pendingIds: ['R1'] },
    }));
    const closed = skipped.replace('[ ] R1:', '[x] R1:');
    await fs.writeFile(file, closed);
    expect(await status()).toMatchObject({ formation: { status: 'ready' },
      implementation: { status: 'resolved', goals: { skipped: 1 }, corrections: { done: 1, pendingIds: [] } } });
    expect(reviewTaskIssues(closed)).toEqual([]);
    expect(reviewTaskIssues(closed, { earlyGoals: ['G2'] })).toEqual([expect.stringContaining('G2')]);
    await expect(fs.readFile(file, 'utf8')).resolves.toBe(closed);
  });

  it.each(['identity: bad name', 'identity: 123', '', 'identity: alpha.id'])(
    'retains Section notation repairs alongside %j in single and batch validation', async identity => {
      const file = 'elements/alpha.id.md';
      const lines = ['---', 'entity: element-declaration', identity, 'kind: capability', 'definition: Alpha', '---',
        '## ADDED Sections', '###Section: broken', 'unowned'];
      await writeChangeDelta(testDir, 'c1', { [file]: lines.join('\r\n') });
      for (const args of [['--change', 'c1'], ['--changes']]) {
        const result = await runCLI(['check', ...args, '--json'], { cwd: testDir });
        const issues = JSON.parse(result.stdout).diagnostics;
        const body = issues.filter((issue: { scope: { file?: string; line?: number } }) => issue.scope.file === file && (issue.scope.line ?? 0) > 6);
        expect(body.length).toBeGreaterThanOrEqual(3);
        expect(issues.filter(issue => issue.repair?.templatePath?.endsWith('delta-element-declaration.md'))).toHaveLength(1);
        expect(issues.filter(issue => issue.repair?.agentPrompt)).toHaveLength(1);
      }
    },
  );

  it('preserves a bound Record body decoding failure in single and batch results', async () => {
    const folder = path.join(testDir, '.xirang/records');
    await fs.mkdir(folder, { recursive: true });
    const source = recordTemplate('document').replace('entity: confirmed-design-record', 'entity: confirmed-design-record\nchange: c1')
      .replace('Design question', '\xff');
    await fs.writeFile(path.join(folder, 'bound.md'), Buffer.from(source, 'latin1'));
    const line = source.split('\n').findIndex(value => value.includes('\xff')) + 1;
    for (const args of [['--change', 'c1'], ['--changes']]) {
      const result = await runCLI(['check', ...args, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
        scope: expect.objectContaining({ file: '.xirang/records/bound.md' }), message: expect.stringContaining('bound.md:' + line),
        repair: expect.objectContaining({ templatePath: expect.stringContaining('record.md'), agentPrompt: expect.stringContaining('xirang record repair') }),
      }));
    }
  });

  it.each([Buffer.alloc(0), Buffer.from('## Goals\r\n- [x] G1: \xff\r\n', 'latin1')])(
    'keeps task repair guidance across working-tree readers for %j', async bytes => {
      const file = path.join(changesDir, 'c1', 'tasks.md');
      await fs.writeFile(file, bytes);
      const validation = await runCLI(['check', '--changes', '--json'], { cwd: testDir });
      expect(validation.exitCode).toBe(1);
      const [issue] = JSON.parse(validation.stdout).diagnostics;
      expect(issue.repair).toMatchObject({ agentPrompt: expect.any(String), templatePath: expect.any(String) });
      if (bytes.length) expect(issue.scope.line).toBe(2);
      expect(issue.repair).not.toHaveProperty('fragment');
      for (const args of [['status', '--change', 'c1', '--no-quality'], ['list']]) {
        const result = await runCLI([...args, '--json'], { cwd: testDir });
        const { data, diagnostics } = JSON.parse(result.stdout);
        if (args[0] === 'status') {
          expect(data.blockers).toContainEqual(expect.objectContaining({ code: issue.code, repair: issue.repair, owner: 'propose' }));
          expect(diagnostics).toBeUndefined();
        } else expect(diagnostics[0]).toMatchObject({ repair: issue.repair });
      }
    },
  );

  it('reports the same legacy correction source and usable template without echoing task text in status', async () => {
    const file = path.join(changesDir, 'c1', 'tasks.md');
    const fragment = '- [ ] [artifact_fix] Correct the draft';
    const tasks = ['## Goals', '- [x] G1: Deliver alpha',
      '  - Contract: `alpha.id` / Section "Validator SHALL support alpha change deltas"',
      '  - Verify: Validation accepts the change.', '## Required Corrections', fragment].join('\n');
    await fs.writeFile(file, tasks);
    const validation = await runCLI(['check', '--changes', '--json'], { cwd: testDir });
    expect(validation.exitCode).toBe(1);
    const [issue] = JSON.parse(validation.stdout).diagnostics;
    expect(issue).toMatchObject({ scope: { line: 6 }, repair: { templatePath: expect.stringContaining('tasks.md'), agentPrompt: expect.any(String) } });
    expect(validateTaskStructure(await fs.readFile(issue.repair.templatePath, 'utf8')).valid).toBe(true);
    for (const args of [['status', '--change', 'c1', '--no-quality'], ['list']]) {
      const result = await runCLI([...args, '--json'], { cwd: testDir });
      expect(result.stdout).not.toContain('Correct the draft');
      const { data, diagnostics } = JSON.parse(result.stdout);
      if (args[0] === 'status') {
        expect(data.blockers).toContainEqual(expect.objectContaining({ code: issue.code, line: issue.scope.line, repair: issue.repair, owner: 'propose' }));
        expect(diagnostics).toBeUndefined();
      } else expect(diagnostics[0]).toMatchObject({ repair: issue.repair });
    }
    await expect(fs.readFile(file, 'utf8')).resolves.toBe(tasks);
  });

  it('resolves goal references against Expected and Formal Sections', async () => {
    const split = 'Validator SHALL support alpha change deltas';
    const formal = 'Alpha module SHALL produce deterministic output';
    await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': `${ALPHA_DELTA}\n## REMOVED Sections\n\n### Section: ${formal}\n`,
    });
    const tasks = path.join(changesDir, 'c1', 'tasks.md');
    const write = (newline: string, ...references: Array<[string, string]>) => fs.writeFile(tasks, [
      '## Goals', '', '- [ ] G1: Verify behavior',
      ...references.map(([host, title]) => `  - Contract: \`${host}\` / Section "${title}"`),
      '  - Verify: The stated result is observable.', '',
    ].join(newline));
    const validate = () => runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    for (const newline of ['\n', '\r\n']) {
      await write(newline, ['alpha.id', split], ['alpha.id', ` ${formal} `]);
      expect(await validate()).toMatchObject({ exitCode: 0, stderr: '' });
    }
    await write('\n', ['alpha.id', split], ['alpha.id', 'Imaginary']);
    const invalid = await validate();
    expect(invalid.exitCode).toBe(1);
    expect(JSON.parse(invalid.stdout).diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({ scope: expect.objectContaining({ file: 'tasks.md', line: 5 }), identity: 'alpha.id#Imaginary' }),
    ]));
  });

  it('treats a case-only title mismatch as invalid and uncovered', async () => {
    const title = 'Validator SHALL support alpha change deltas';
    await fs.writeFile(path.join(changesDir, 'c1', 'tasks.md'), `## Goals\n\n- [ ] G1: Verify the addition\n  - Contract: \`alpha.id\` / Section " ${title.toLowerCase()} "\n  - Verify: The added rule is observable.\n`);
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([
      expect.objectContaining({ level: 'error', scope: expect.objectContaining({ file: 'tasks.md', line: 4 }), identity: `alpha.id#${title.toLowerCase()}` }),
      expect.objectContaining({ level: 'warning', scope: expect.objectContaining({ file: 'tasks.md' }), identity: `alpha.id#${title}` }),
    ]);
  });

  it('reports each unreferenced Delta Section and clears warnings when goals reference them', async () => {
    const added = 'Validator SHALL support alpha change deltas';
    const modified = 'Keep policy';
    const removed = 'Alpha module SHALL produce deterministic output';
    await fs.appendFile(path.join(elementsDir, 'alpha.id.md'),
      `\n\n### Section: ${modified}\nAlpha SHALL retain its policy.\n\n### Section: Unchanged\nAlpha SHALL work elsewhere.\n`);
    const dir = await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': `${ALPHA_DELTA}\n## MODIFIED Sections\n\n### Section: ${modified}\nAlpha SHALL keep its updated policy.\n\n## REMOVED Sections\n\n### Section: ${removed}\n`,
    });
    const tasks = path.join(dir, 'tasks.md');
    const write = (...goals: string[][]) => fs.writeFile(tasks, ['## Goals', '', ...goals.flatMap((titles, index) => [
      `- [ ] G${index + 1}: Verify changed behavior`,
      ...titles.map(title => `  - Contract: \`alpha.id\` / Section "${title}"`),
      '  - Verify: The updated behavior is observable.', '',
    ])].join('\n'));
    const validate = (...flags: string[]) => runCLI(['check', '--change', 'c1', '--json', ...flags], { cwd: testDir });
    await write(['Unchanged']);
    await fs.appendFile(tasks, `\n## Required Corrections\n- [ ] R1: Fix the validator\n  - Contract: \`alpha.id\` / Section "${added}"\n`);
    const regular = await validate();
    expect(regular.exitCode).toBe(0);
    expect(regular.stderr).toBe('');
    expect(JSON.parse(regular.stdout).diagnostics).toEqual([added, modified, removed].map(title => expect.objectContaining({
      scope: expect.objectContaining({ file: 'tasks.md' }), level: 'warning', identity: `alpha.id#${title}`,
      message: expect.stringContaining(`alpha.id#${title}`),
    })));
    expect(await validate('--strict')).toMatchObject({ exitCode: 1, stderr: regular.stderr });
    // Coverage is the union of references across goals.
    await write([added, modified]);
    const partial = await validate();
    expect(JSON.parse(partial.stdout).diagnostics).toEqual([expect.objectContaining({ identity: `alpha.id#${removed}` })]);
    await write([added, modified], [removed]);
    expect(await validate('--strict')).toMatchObject({ exitCode: 0, stderr: '' });
    await fs.rm(tasks);
    expect(await validate('--strict')).toMatchObject({ exitCode: 0, stderr: '' });
  });

  it.each(['Declaration only', 'explicit Section removals'])('warns once for an uncovered removed Element (%s)', async representation => {
    const removedSections = representation === 'explicit Section removals'
      ? '\n## REMOVED Sections\n\n### Section: Alpha module SHALL produce deterministic output\n\n### Section: Also removed\n' : '';
    const dir = await writeChangeDelta(testDir, 'removed-elements', {
      'proposal.md': '# Remove elements\n',
      'elements/alpha.id.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: alpha.id\n---\n' + removedSections,
      'elements/empty.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: empty\n---\n',
    });
    await fs.appendFile(path.join(elementsDir, 'alpha.id.md'),
      '\n\n### Section: Another\nAlpha SHALL keep another rule.\n\n### Section: Also removed\nAlpha SHALL keep a third rule.\n');
    await fs.writeFile(path.join(elementsDir, 'empty.md'), elementUnit({ identity: 'empty' }));
    await fs.writeFile(path.join(elementsDir, 'kept.md'), elementUnit({ identity: 'kept', sections: ALPHA_CONTRACT }));
    const tasks = path.join(dir, 'tasks.md');
    const write = (host: string, section = 'Alpha module SHALL produce deterministic output') => fs.writeFile(tasks, '## Goals\n\n- [ ] G1: Retain observable behavior\n'
      + `  - Contract: \`${host}\` / Section "${section}"\n`
      + '  - Verify: The resulting behavior is observable.\n');
    const validate = () => runCLI(['check', '--change', 'removed-elements', '--json'], { cwd: testDir });
    await fs.writeFile(tasks, '## Goals: none');
    expect(JSON.parse((await validate()).stdout)).toMatchObject({ success: true, data: { change: 'removed-elements', valid: true } });
    await write('kept');
    const regular = await validate();
    expect(regular.exitCode).toBe(0);
    expect(regular.stderr).toBe('');
    expect(JSON.parse(regular.stdout).diagnostics).toEqual([expect.objectContaining({
      scope: expect.objectContaining({ file: 'tasks.md' }), level: 'warning', identity: 'alpha.id', message: expect.stringContaining('alpha.id'),
    })]);
    // A non-first Formal Section that is not listed among explicit REMOVED entries still covers the removal.
    await write('alpha.id', 'Another');
    expect(await validate()).toMatchObject({ exitCode: 0, stderr: '' });
  });

  it('keeps the host and Section title distinct in task references containing #', async () => {
    const title = 'Policy#Retention';
    const tasks = (host: string, section: string) => `## Goals\n\n- [ ] G1: Verify retention\n  - Contract: \`${host}\` / Section "${section}"\n  - Verify: The rule holds.\n`;
    const source = await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': ALPHA_DELTA.replace('Validator SHALL support alpha change deltas', title),
      'tasks.md': tasks('alpha.id', title),
    });
    const validate = () => runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(await validate()).toMatchObject({ exitCode: 0, stderr: '' });
    await fs.writeFile(path.join(source, 'tasks.md'), tasks('alpha.id#Policy', 'Retention'));
    const invalid = await validate();
    expect(invalid.exitCode).toBe(1);
    expect(JSON.parse(invalid.stdout).diagnostics).toEqual([
      expect.objectContaining({ level: 'error', scope: expect.objectContaining({ file: 'tasks.md', line: 4 }), message: expect.stringContaining('alpha.id#Policy') }),
      expect.objectContaining({ level: 'warning', scope: expect.objectContaining({ file: 'tasks.md' }), identity: `alpha.id#${title}` }),
    ]);
  });

  it('does not count a reference to the same Section title on a different Element as coverage', async () => {
    const title = 'Validator SHALL support alpha change deltas';
    await fs.writeFile(path.join(elementsDir, 'beta.md'), elementUnit({
      identity: 'beta', sections: `## Specification\n\n### Section: ${title}\nBeta SHALL preserve its own behavior.`,
    }));
    await fs.writeFile(path.join(changesDir, 'c1', 'tasks.md'), [
      '## Goals', '', '- [ ] G1: Verify beta behavior',
      `  - Contract: \`beta\` / Section "${title}"`, '  - Verify: Beta behavior is observable.', '',
    ].join('\n'));
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(0);
    expect(result.stderr).toBe('');
    expect(JSON.parse(result.stdout).diagnostics).toEqual([
      expect.objectContaining({ level: 'warning', scope: expect.objectContaining({ file: 'tasks.md' }), identity: `alpha.id#${title}` }),
    ]);
  });

  it('does not assume a missing task target when a separate Delta unit cannot be parsed', async () => {
    const title = 'Validator SHALL support alpha change deltas';
    const source = await writeChangeDelta(testDir, 'c1', { 'views/broken.md': '---\nentity: authored-view\nidentity: [broken\n---\n' });
    const task = `## Goals\n\n- [ ] G1: Verify the addition\n  - Contract: \`alpha.id\` / Section "${title}"\n`;
    const tasks = path.join(source, 'tasks.md');
    const validate = () => runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    await fs.writeFile(tasks, task + '  - Verify: The added rule is observable.\n');
    const validTask = await validate();
    expect(validTask.exitCode).toBe(1);
    expect(JSON.parse(validTask.stdout).data.preview.objects).toContainEqual(SECTION_ONLY_OBJECT);
    expect(JSON.parse(validTask.stdout).diagnostics).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file: 'views/broken.md' }), message: expect.stringContaining('MALFORMED_FRONTMATTER') }),
    ]);
    await fs.writeFile(tasks, task);
    const invalidTask = await validate();
    expect(JSON.parse(invalidTask.stdout).diagnostics).toContainEqual(expect.objectContaining({
      scope: expect.objectContaining({ file: 'tasks.md', line: 3 }), message: expect.stringContaining('missing-goal-verification'),
    }));
  });

  it.each([
    ['invalid View', Buffer.from('---\noperation: ADDED\nentity: authored-view\nidentity: opaque\ninclude: 42\n---\n'), 'INVALID_VIEW_INCLUDE', ['opaque', 'ghost']],
    ['unreadable new Element', Buffer.concat([Buffer.from(elementUnit({ identity: 'opaque' }).replace(/^---/, '---\noperation: ADDED')), Buffer.from([0xff])]), 'NON_UTF8_UNIT_CONTENT', ['ghost']],
    ['unreadable Section-only body', Buffer.concat([Buffer.from(elementUnit({ identity: 'opaque' })), Buffer.from([0xff])]), 'NON_UTF8_UNIT_CONTENT', ['opaque', 'ghost']],
    ['unreadable owner', Buffer.from([0xff]), 'NON_UTF8_UNIT_CONTENT', []],
    ['malformed header', Buffer.from('---\nentity: [broken\n---\n'), 'MALFORMED_FRONTMATTER', []],
    ['invalid relationship list', Buffer.from('relationships: 42\n'), 'MALFORMED_UNIT', ['opaque', 'ghost']],
  ] as const)('checks decidable task references alongside an %s', async (_kind, bytes, sourceCode, absent) => {
    const references = [
      ['alpha.id', 'Alpha module SHALL produce deterministic output'], ['alpha.id', 'Validator SHALL support alpha change deltas'],
      ['opaque', 'Never exists'], ['ghost', 'Never exists'],
    ];
    const dir = await writeChangeDelta(testDir, 'c1', { 'tasks.md': '## Goals\n\n' + references.map(([host, title], i) =>
      `- [ ] G${i + 1}: Verify behavior\n  - Contract: \`${host}\` / Section "${title}"\n  - Verify: The result is observable.\n`).join('\n') });
    await fs.writeFile(path.join(dir, 'elements/damaged.md'), bytes);
    const result = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/damaged.md' }), message: expect.stringContaining(sourceCode) }));
    expect(issues.filter((issue: { scope: { file?: string } }) => issue.scope.file === 'tasks.md')).toEqual(
      absent.map(host => expect.objectContaining({ identity: `${host}#Never exists`, message: expect.stringContaining('unknown-goal-contract') })),
    );
  });

  it.each([true, false])('reports the damaged Kind that blocks Contract validation or discovery (authored: %s)', async authored => {
    const model = path.join(testDir, '.xirang/model');
    const file = 'metamodel/capability.md';
    await fs.writeFile(path.join(model, file), '---\nentity: element-kind\ncontract: required\ncontractFormat: business-specification\n---\n');
    if (!authored) await fs.writeFile(path.join(model, 'elements/alpha.id.md'), elementUnit({ identity: 'alpha.id' }));
    await fs.writeFile(path.join(model, 'elements/known.md'), elementUnit({ identity: 'known', kind: 'domain', sections: ALPHA_CONTRACT }));
    for (const selection of [['alpha.id', '--type', 'contract'], ['--contracts']]) {
      const result = await runCLI(['check', ...selection, '--json'], { cwd: testDir });
      expect.soft(result.exitCode).toBe(1);
      const reports = JSON.parse(result.stdout).diagnostics;
      expect.soft(reports).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file }), code: 'MISSING_IDENTITY' }));
    }
    expect(await runCLI(['check', 'known', '--type', 'contract', '--json'], { cwd: testDir })).toMatchObject({ exitCode: 0, stderr: '' });
    await fs.writeFile(path.join(model, 'metamodel/resolved.md'), '---\nentity: element-kind\nidentity: capability\ncontract: optional\n---\n');
    expect(await runCLI(['check', '--contracts', '--json'], { cwd: testDir })).toMatchObject({ exitCode: 0, stderr: '' });
  });

  it('validates authored Contracts and completes only nonempty ones regardless of legacy metadata', async () => {
    const model = path.join(testDir, '.xirang/model');
    await fs.writeFile(path.join(model, 'metamodel/business.md'), '---\nentity: element-kind\nidentity: business\ncontract: required\ncontractFormat: business-specification\n---\n');
    await fs.writeFile(path.join(model, 'elements/biz.md'), elementUnit({ identity: 'biz', kind: 'business' }));
    await fs.writeFile(path.join(model, 'elements/empty.md'), elementUnit({ identity: 'empty', sections: '## Specification' }));
    const validation = await runCLI(['check', '--contracts', '--json'], { cwd: testDir });
    expect(validation.exitCode).toBe(1);
    const identities = JSON.parse(validation.stdout).diagnostics.map(({ scope }) => scope.kind + '/' + scope.ref);
    expect([...new Set(identities)]).toEqual(['contract/empty']);
    const completion = await runCLI(['__complete', 'contracts'], { cwd: testDir });
    expect(completion).toMatchObject({ exitCode: 0, stderr: '' });
    expect(completion.stdout.trim().split('\n')).toEqual(['alpha.id\tElement Contract']);
  });

  it.each(['Delta', 'Formal'])('keeps a calculable preview when one %s unit is not UTF-8', async source => {
    const file = 'views/broken.md';
    const directory = source === 'Delta' ? path.join(changesDir, 'c1') : path.join(testDir, '.xirang/model');
    await fs.mkdir(path.join(directory, 'views'), { recursive: true });
    await fs.writeFile(path.join(directory, file), Buffer.from([0x80]));
    const selections = source === 'Formal' ? [['--change', 'c1'], ['c1'], ['c1', '--type', 'change']] : [['--change', 'c1']];
    for (const selection of selections) {
      const result = await runCLI(['check', ...selection, '--preview', '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics).toEqual([
        expect.objectContaining({ scope: expect.objectContaining({ file }), message: expect.stringContaining('NON_UTF8_UNIT_CONTENT') }),
      ]);
      expect(JSON.parse(result.stdout).data.preview).toMatchObject({ complete: false, objects: [SECTION_ONLY_OBJECT] });
    }
  });

  it.each(['elements/broken.md', 'views/broken.md'])('reports an unidentifiable Formal Contract by file (%s) while validating discovered Contracts', async file => {
    const model = path.join(testDir, '.xirang/model');
    await fs.writeFile(path.join(model, file), '---\nentity: element-declaration\nidentity: broken\ntitle: [broken\n---\n\n## Specification\n\n### Section: Rule\n\nBroken MUST follow the rule.\n');
    const validate = () => runCLI(['check', '--contracts', '--json'], { cwd: testDir });
    const broken = await validate();
    expect(broken).toMatchObject({ exitCode: 1, stderr: '' });
    const report = JSON.parse(broken.stdout).diagnostics[0];
    expect(report).toMatchObject({ scope: { file, kind: 'contract', ref: file }, message: expect.stringContaining('MALFORMED_FRONTMATTER') });
    expect(report).not.toHaveProperty('identity');

    const contract = path.join(model, 'elements/alpha.id.md');
    await fs.writeFile(contract, emptyAlphaSection(await fs.readFile(contract, 'utf8')));
    const both = await validate();
    expect(both).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(both.stdout).diagnostics).toEqual([report, expect.objectContaining({
      scope: expect.objectContaining({ file: 'elements/alpha.id.md', kind: 'contract', ref: 'alpha.id' }), identity: 'alpha.id#Alpha module SHALL produce deterministic output',
    })]);
  });

  it.each(['--contracts', '--all'])('reports lost Contract discovery and still validates readable Contracts with %s', async flag => {
    await fs.rm(changesDir, { recursive: true });
    const model = path.join(testDir, '.xirang/model');
    await fs.rm(path.join(model, 'elements'), { recursive: true });
    await fs.writeFile(path.join(model, 'elements'), 'Not a directory.');
    const validate = () => runCLI(['check', flag, '--json'], { cwd: testDir });
    const onlyDiscovery = await validate();
    expect(onlyDiscovery).toMatchObject({ exitCode: 1, stderr: '' });
    const report = JSON.parse(onlyDiscovery.stdout).diagnostics[0];
    expect(report).toMatchObject({ scope: { file: 'elements', kind: 'contract', ref: 'elements' }, message: expect.stringContaining('INVALID_SEMANTIC_DIRECTORY') });
    expect(report).not.toHaveProperty('identity');

    await fs.writeFile(path.join(model, 'views/alpha.md'), elementUnit({ identity: 'alpha.id', sections:
      '## Specification\n\n### Section: Rule\n\n<!-- Intentionally empty. -->' }));
    const both = await validate();
    expect(both).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(both.stdout).diagnostics).toEqual([report, expect.objectContaining({
      scope: expect.objectContaining({ file: 'views/alpha.md', kind: 'contract', ref: 'alpha.id' }), identity: 'alpha.id#Rule',
      code: 'SECTION_EMPTY',
    }), expect.objectContaining({ code: 'ENTITY_PARTITION_MISMATCH', level: 'warning' })]);
  });

  it('reports an authored Contract without its Specification wrapper in bulk validation', async () => {
    const elements = path.join(testDir, '.xirang/model/elements');
    await fs.writeFile(path.join(elements, 'plain.md'), elementUnit({ identity: 'plain' }));
    await fs.writeFile(path.join(elements, 'misplaced.md'), elementUnit({ identity: 'misplaced',
      sections: '### Section: Misplaced\n\nThe system SHALL keep the rule.' }));
    const result = await runCLI(['check', '--contracts', '--json'], { cwd: testDir });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/misplaced.md', kind: 'contract', ref: 'misplaced' }), identity: 'misplaced', message: expect.stringContaining('UNSUPPORTED_CONTRACT_CONTENT') }));
  });

  it('does not silently omit a Contract with a broken frontmatter delimiter', async () => {
    const file = 'views/damaged.md';
    const unit = elementUnit({ identity: 'damaged', sections: '## Specification\n\n### Section: Rule\n\nDamaged MUST keep the rule.' });
    await fs.writeFile(path.join(testDir, '.xirang/model', file), unit.replace(/^---/, '-----'));
    const result = await runCLI(['check', '--contracts', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ scope: { file, kind: 'contract', ref: file }, message: expect.stringContaining('MALFORMED_FRONTMATTER') });
  });

  it.each(['elements', 'views', 'metamodel', 'relationships'])('reports incomplete Contract discovery for an unreadable %s unit without inferring its identity', async partition => {
    const file = `${partition}/damaged.md`;
    const location = path.join(testDir, '.xirang/model', file);
    await fs.writeFile(location, elementUnit({ identity: 'damaged', sections: ALPHA_CONTRACT }));
    const readFile = fs.readFile;
    const spy = vi.spyOn(fs, 'readFile').mockImplementation(async (requested, options) => await samePath(requested, location)
      ? Promise.reject(Object.assign(new Error('Permission denied'), { code: 'EACCES' }))
      : readFile(requested, options));
    try {
      const result = await runCLI(['check', '--contracts', '--json'], { cwd: testDir });
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      const report = JSON.parse(result.stdout).diagnostics[0];
      expect(report).toMatchObject({ scope: { file, kind: 'contract', ref: file }, message: expect.stringContaining('UNREADABLE_SEMANTIC_UNIT') });
      expect(report).not.toHaveProperty('identity');
    } finally {
      spy.mockRestore();
    }
  });

  it('distinguishes Formal and Delta diagnostics at the same relative path', async () => {
    const file = 'views/broken.md';
    const source = '---\nentity: authored-view\nidentity: [broken\n---\n';
    await fs.writeFile(path.join(testDir, '.xirang/model', file), source);
    await writeChangeDelta(testDir, 'c1', { [file]: source });
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual(['formal', 'delta'].map(source => expect.objectContaining({
      scope: expect.objectContaining({ file }), source, message: expect.stringContaining('MALFORMED_FRONTMATTER'),
      repair: expect.objectContaining({ templatePath: expect.stringContaining(source === 'formal' ? 'model.md' : 'delta.md'),
        location: { line: 4, column: 1, offset: 44 } }),
    })));
  });

  it('reports a bad UTF-8 Contract by file without using replacement text as model data', async () => {
    const model = path.join(testDir, '.xirang/model');
    const file = 'views/damaged.md';
    const damaged = elementUnit({ identity: 'damaged', sections: '## Specification\n\n### Section: Rule\n\nDamaged MUST keep ' });
    await fs.writeFile(path.join(model, file), Buffer.concat([Buffer.from(damaged.trimEnd()), Buffer.from([0x80])]));
    const contract = path.join(model, 'elements/alpha.id.md');
    await fs.writeFile(contract, emptyAlphaSection(await fs.readFile(contract, 'utf8')));
    const result = await runCLI(['check', '--contracts', '--json'], { cwd: testDir });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    const reports = JSON.parse(result.stdout).diagnostics;
    expect(reports).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file, kind: 'contract', ref: file }), code: 'NON_UTF8_UNIT_CONTENT' }),
      expect.objectContaining({ scope: expect.objectContaining({ kind: 'contract', ref: 'alpha.id' }) }),
    ]);
    expect(reports[0]).not.toHaveProperty('identity');
  });

  it.each([true, false])('requires evidence of Formal absence before previewing an addition (readable header: %s)', async identifiesOwner => {
    const file = 'views/opaque.md';
    const prefix = identifiesOwner ? elementUnit({ identity: 'existing', sections: ALPHA_CONTRACT }) : '';
    await fs.writeFile(path.join(testDir, '.xirang/model', file), Buffer.concat([Buffer.from(prefix), Buffer.from([0x80])]));
    const add = (id: string) => elementUnit({ identity: id }).replace('---', '---\noperation: ADDED');
    await writeChangeDelta(testDir, 'c1', { 'elements/one.md': add('existing'), 'elements/two.md': add('other') });
    const result = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ source: 'formal', scope: expect.objectContaining({ file }), message: expect.stringContaining('NON_UTF8_UNIT_CONTENT') }));
    expect(JSON.parse(result.stdout).data.preview.objects.map((entry: { identity: string }) => entry.identity).sort()).toEqual([
      'alpha.id', ...(identifiesOwner ? ['other'] : []),
    ]);
  });

  it('preserves direct and inferred selection of an identifiable Contract with damaged content', async () => {
    const file = 'views/noncanonical.md';
    const unit = elementUnit({ identity: 'damaged', sections: ALPHA_CONTRACT });
    await fs.writeFile(path.join(testDir, '.xirang/model', file), Buffer.concat([Buffer.from(unit), Buffer.from([0x80])]));
    for (const selection of [['damaged', '--type', 'contract'], ['damaged']]) {
      const result = await runCLI(['check', ...selection, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ scope: { file, kind: 'contract', ref: 'damaged' }, identity: 'damaged', message: expect.stringContaining('NON_UTF8_UNIT_CONTENT') });
    }
  });

  it('does not turn an unparseable Formal header into proof of absence', async () => {
    const file = 'views/noncanonical.md';
    await fs.writeFile(path.join(testDir, '.xirang/model', file), elementUnit({ identity: 'damaged', sections: ALPHA_CONTRACT }).replace('title: "damaged"', 'title: ['));
    await writeChangeDelta(testDir, 'c1', { 'elements/added.md': elementUnit({ identity: 'damaged' }).replace('---', '---\noperation: ADDED') });
    const result = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ source: 'formal', scope: expect.objectContaining({ file }), message: expect.stringContaining('MALFORMED_FRONTMATTER') }));
    expect(JSON.parse(result.stdout).data.preview.objects).toEqual([SECTION_ONLY_OBJECT]);
    const direct = await runCLI(['check', 'damaged', '--type', 'contract', '--json'], { cwd: testDir });
    expect(JSON.parse(direct.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file }), message: expect.stringContaining('MALFORMED_FRONTMATTER') }));
  });

  it('uses intact frontmatter rather than the partition to exclude an unreadable non-Contract from Contract discovery', async () => {
    const file = path.join(testDir, '.xirang/model/elements/damaged.md');
    await fs.writeFile(file, Buffer.concat([Buffer.from('---\nentity: authored-view\nidentity: overview\ninclude: "*"\n---\n'), Buffer.from([0x80])]));
    expect(await runCLI(['check', '--contracts', '--json'], { cwd: testDir })).toMatchObject({ exitCode: 0, stderr: '' });
    expect(await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir })).toMatchObject({ exitCode: 1, stdout: expect.stringContaining('NON_UTF8_UNIT_CONTENT') });
  });

  it('excludes disputed Delta addresses without blocking independent types or identities', async () => {
    const view = (id: string, selector: string) => `---\nentity: authored-view\noperation: ADDED\nidentity: ${id}\ninclude: "${selector}"\n---\n`;
    const source = await writeChangeDelta(testDir, 'c1', {
      'views/first.md': view('overview', '*'), 'views/second.md': view('overview', 'root'), 'views/other.md': view('other', '*'),
      'elements/independent.md': elementUnit({ identity: 'overview' }).replace('---', '---\noperation: ADDED'),
    });
    await fs.appendFile(path.join(source, 'views/second.md'), Buffer.from([0x80]));
    const result = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file: 'views/second.md' }), source: 'delta', message: expect.stringContaining('NON_UTF8_UNIT_CONTENT') }));
    expect(JSON.parse(result.stdout).data.preview.objects.map(({ entity, identity }: { entity: string; identity: string }) => `${entity}:${identity}`).sort()).toEqual([
      'authored-view:other', 'element:alpha.id', 'element:overview',
    ]);
  });

  it.each([false, true])('withholds disputed Sections without inventing a Declaration conflict (operation present: %s)', async claimsDeclaration => {
    const second = claimsDeclaration ? ALPHA_DELTA : ALPHA_DELTA.replace('operation: MODIFIED\n', '');
    const source = await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': ALPHA_DELTA.replace('title: Alpha', 'title: Renamed'),
      'elements/conflict.md': second.replace('The validator SHALL accept deltas provided by the test harness.', 'Alpha MUST do something different.'),
      'elements/root-rule.md': elementUnit({ identity: 'root', kind: 'project', parent: null, sections: '## ADDED Sections\n\n### Section: Independent\n\nRoot MUST remain.' }),
    });
    await fs.appendFile(path.join(source, 'elements/conflict.md'), Buffer.from([0x80]));
    const result = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/conflict.md' }), message: expect.stringContaining('NON_UTF8_UNIT_CONTENT') })]);
    expect(JSON.parse(result.stdout).data.preview.objects).toEqual([
      ...(claimsDeclaration ? [] : [{ entity: 'element', identity: 'alpha.id', operation: 'MODIFIED', change: { declaration: ['title'], sections: [] } }]),
      { entity: 'element', identity: 'root', operation: 'MODIFIED', change: { declaration: [], sections: [{ title: 'Independent', operation: 'ADDED' }] } },
    ]);
  });

  it('defers missing Contract diagnostics only for the unreadable Section host', async () => {
    await fs.writeFile(path.join(testDir, '.xirang/model/metamodel/required.md'), `---\nentity: element-kind\nidentity: required\ncontract: required\n---\n`);
    const declaration = (identity: string) => elementUnit({ identity, kind: 'required' }).replace(/^---/, '---\noperation: ADDED');
    const file = 'elements/sections.md';
    const dir = await writeChangeDelta(testDir, 'c1', {
      'elements/covered.md': declaration('covered'), 'elements/empty.md': declaration('empty'),
      [file]: elementUnit({ identity: 'covered', sections: '## ADDED Sections\n\n### Section: Rule\n\nCovered MUST act.' }),
    });
    await fs.appendFile(path.join(dir, file), Buffer.from([0xff]));
    const result = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file }), message: expect.stringContaining('NON_UTF8_UNIT_CONTENT') }));
    expect(issues).toContainEqual(expect.objectContaining({ identity: 'empty', message: expect.stringContaining('MISSING_REQUIRED_CONTRACT') }));
    expect(issues.filter((issue: { identity?: string }) => issue.identity?.split('#')[0] === 'covered')).toEqual([]);
  });

  it.each(['ADDED', 'MODIFIED', 'REMOVED', 'none'])('checks View and task references against an omitted %s Declaration', async operation => {
    const unit = elementUnit({ identity: 'new' });
    const source = await writeChangeDelta(testDir, 'c1', {
      'elements/new.md': operation === 'none' ? unit : unit.replace('---', `---\noperation: ${operation}`),
      'views/select.md': '---\nentity: authored-view\nidentity: select\noperation: ADDED\ninclude: [new, absent]\n---\n',
      'tasks.md': '## Goals\n\n- [ ] G1: Verify it\n  - Contract: `new` / Section "Rule"\n  - Contract: `alpha.id` / Section "Validator SHALL support alpha change deltas"\n  - Verify: The rules hold.\n',
    });
    await fs.appendFile(path.join(source, 'elements/new.md'), Buffer.from([0x80]));
    const result = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/new.md' }), message: expect.stringContaining('NON_UTF8_UNIT_CONTENT') }),
      ...(operation === 'ADDED' ? ['absent'] : ['new', 'absent']).map(id => expect.objectContaining({
        scope: expect.objectContaining({ file: 'views/select.md' }), message: expect.stringContaining(`undeclared Element ${id}`),
      })),
      ...(operation === 'ADDED' ? [] : [expect.objectContaining({ scope: expect.objectContaining({ file: 'tasks.md' }), identity: 'new#Rule', message: expect.stringContaining('unknown-goal-contract') })]),
    ]);
  });

  it.each(['MODIFIED', 'REMOVED'])('distinguishes an omitted %s of an existing host from a missing Project Root', async operation => {
    const root = elementUnit({ identity: 'root', kind: 'project', parent: 'alpha.id' });
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/root.md'), root);
    const source = await writeChangeDelta(testDir, 'c1', { 'elements/root.md': elementUnit({ identity: 'root', kind: 'project', parent: null })
      .replace('---', `---\noperation: ${operation}`) });
    await fs.appendFile(path.join(source, 'elements/root.md'), Buffer.from([0x80]));
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toContain('NON_UTF8_UNIT_CONTENT');
    expect(result.stdout.includes('MISSING_PROJECT_ROOT')).toBe(operation === 'REMOVED');
  });

  it.each(['formal', 'delta'])('retains original byte and column for %s YAML syntax errors', async origin => {
    const file = 'relationships/links.yaml';
    const dir = origin === 'formal' ? path.join(testDir, '.xirang/model') : path.join(changesDir, 'c1');
    await fs.mkdir(path.join(dir, 'relationships'), { recursive: true });
    const prefix = '  - {source: 甲, kind: uses, ';
    const source = 'relationships:\r\n' + prefix + 'source: b, target: root}\r\n';
    await fs.writeFile(path.join(dir, file), source);
    const offset = Buffer.byteLength('relationships:\r\n' + prefix);
    const args = ['check', '--change', 'c1'];
    const json = await runCLI([...args, '--json'], { cwd: testDir });
    expect(JSON.parse(json.stdout).diagnostics).toMatchObject([
      { scope: { file, line: 2 }, source: origin, repair: { location: { line: 2, column: prefix.length + 1, offset } } },
    ]);
    const text = await runCLI(args, { cwd: testDir });
    expect(text.stderr).toContain('2:' + (prefix.length + 1) + ' (byte offset ' + offset + ')');
  });

  const invalidContract = '---\nentity: element-declaration\ndefinition: &notes >-\n  PRIVATE\n  second line\nidentity: *notes\nkind: capability\nparent: root\n---\n## Specification\n### Section: Rule\n';

  it.each(['System SHALL work.', ''])('keeps Contract errors private and attributable with body %j', async body => {
    await fs.writeFile(path.join(elementsDir, 'other.md'), invalidContract + body + '\n');
    const id = 'PRIVATE second line';
    for (const selection of [['--contracts'], ['--all'], [id], [id, '--type', 'contract']]) {
      const args = ['check', ...selection];
      const text = await runCLI(args, { cwd: testDir });
      const json = await runCLI([...args, '--json'], { cwd: testDir });
      expect.soft([text.exitCode, json.exitCode], selection.join(' ')).toEqual([1, 1]);
      expect.soft(text.stderr + json.stderr + json.stdout).not.toMatch(/PRIVATE|second line/);
      expect.soft(text.stderr).toContain('elements/other.md:6: INVALID_IDENTITY');
      const reports = JSON.parse(json.stdout).diagnostics;
      const report = reports.find(item => item.scope.kind === 'contract');
      expect.soft(report?.scope.ref).toBe('elements/other.md');
      expect.soft(reports.filter(item => item.scope.kind === 'contract')).toContainEqual(expect.objectContaining({
        scope: expect.objectContaining({ file: 'elements/other.md', line: 6 }), message: expect.stringContaining('INVALID_IDENTITY'),
        repair: expect.objectContaining({ field: ['identity'] }),
      }));
      expect.soft(reports).toContainEqual(expect.objectContaining({
        repair: expect.objectContaining({ templatePath: expect.stringContaining('model-element-declaration.md') }),
      }));
      if (!body) expect.soft(reports.filter(item => item.scope.kind === 'contract')).toContainEqual(expect.objectContaining({
        scope: expect.objectContaining({ file: 'elements/other.md', line: 11 }), message: expect.stringContaining('Section `Rule` is empty'),
      }));
    }
    expect(await runCLI(['check', 'alpha.id', '--type', 'contract'], { cwd: testDir })).toMatchObject({ exitCode: 0, stderr: '' });
  });

  it('routes an invalid Kind to its Contract without exposing the matching key', async () => {
    const kind = 'PRIVATE kind';
    const file = 'metamodel/broken.md';
    await fs.writeFile(path.join(testDir, '.xirang/model', file), '---\nentity: element-kind\nidentity: ' + kind + '\ncontract: required\n---\n');
    await fs.writeFile(path.join(elementsDir, 'other.md'), elementUnit({ identity: 'other', kind, sections: ALPHA_CONTRACT }));
    for (const selection of [['--contracts'], ['other']]) {
      const result = await runCLI(['check', ...selection, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      expect(result.stdout).not.toContain(kind);
      const issues = JSON.parse(result.stdout).diagnostics;
      expect(issues[0].scope.ref).toBe('other');
      expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file, line: 3 }), message: expect.stringContaining('INVALID_IDENTITY') }));
      expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/other.md', line: 4 }), message: expect.stringContaining('INVALID_ELEMENT_KIND') }));
    }
  });

  it('labels a damaged Contract by its source in the picker and validates the selected item', async () => {
    await fs.writeFile(path.join(elementsDir, 'other.md'), invalidContract + 'System SHALL work.\n');
    const stdin = process.stdin;
    const original = Object.getOwnPropertyDescriptor(stdin, 'isTTY');
    Object.defineProperty(stdin, 'isTTY', { configurable: true, value: true });
    const prompt = vi.mocked(select).mockResolvedValueOnce('one').mockResolvedValueOnce({ type: 'contract', id: 'PRIVATE second line' });
    try {
      const result = await runCLI(['check'], { cwd: testDir, env: { CI: undefined, XIRANG_INTERACTIVE: undefined } });
      const names = prompt.mock.calls.at(-1)![0].choices.map(choice => typeof choice === 'object' && 'name' in choice ? choice.name : choice);
      expect(names).toContain('contract/elements/other.md');
      expect(JSON.stringify(names) + result.stderr).not.toMatch(/PRIVATE|second line/);
      expect(result.exitCode).toBe(1);
      expect(result.stderr).toContain('elements/other.md');
    } finally {
      prompt.mockReset();
      if (original) Object.defineProperty(stdin, 'isTTY', original);
      else Reflect.deleteProperty(stdin, 'isTTY');
    }
  });

  it('only suggests and completes usable Contract identities', async () => {
    await fs.rm(changesDir, { recursive: true });
    await fs.writeFile(path.join(elementsDir, 'other.md'), invalidContract + 'System SHALL work.\n');
    for (const flags of [[], ['--json'], ['--type', 'contract'], ['--type', 'contract', '--json']]) {
      const result = await runCLI(['check', 'nonesuch', ...flags], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      expect.soft(result.stdout + result.stderr).toContain('Did you mean: alpha.id?');
      expect.soft(result.stdout + result.stderr).not.toMatch(/PRIVATE|second line/);
    }
    const completion = await runCLI(['__complete', 'contracts'], { cwd: testDir });
    expect(completion.stdout.trim()).toBe('alpha.id\tElement Contract');
  });

  it.each(['formal', 'delta'])('keeps the %s address without publishing a folded alias as identity', async origin => {
    const file = 'elements/rejected.md';
    const dir = origin === 'formal' ? path.join(testDir, '.xirang/model') : path.join(changesDir, 'c1');
    await fs.mkdir(path.join(dir, 'elements'), { recursive: true });
    const source = '---\nentity: element-declaration\ndefinition: &notes >-\n  PRIVATE\n  second line\nidentity: *notes\nkind: thing\nparent: absent\n---\n';
    await fs.writeFile(path.join(dir, file), source);
    const args = ['check', '--change', 'c1'];
    const json = await runCLI([...args, '--json'], { cwd: testDir });
    const text = await runCLI(args, { cwd: testDir });
    expect(text.stderr + json.stdout).not.toMatch(/PRIVATE|second line/);
    expect(text.stderr).toContain(file + ':6:');
    expect(JSON.parse(json.stdout).diagnostics).toContainEqual(expect.objectContaining({
      scope: expect.objectContaining({ file, line: 6 }), source: origin, repair: expect.objectContaining({ field: ['identity'] }),
    }));
  });

  it.each(['formal', 'delta'])('reports the actual %s relationship field line in JSON and text', async origin => {
    const file = 'relationships/links.yaml';
    const dir = origin === 'formal' ? path.join(testDir, '.xirang/model') : path.join(changesDir, 'c1');
    await fs.mkdir(path.join(dir, 'relationships'), { recursive: true });
    await fs.writeFile(path.join(dir, file), 'relationships:\n  - source: root\n    kind: uses\n    target: bad name # private\n');
    const args = ['check', '--change', 'c1'];
    const json = await runCLI([...args, '--json'], { cwd: testDir });
    expect(JSON.parse(json.stdout).diagnostics).toMatchObject([
      { scope: { file, line: 4 }, source: origin, repair: { field: ['relationships', 0, 'target'], location: { line: 4, column: 5 } } },
    ]);
    const result = await runCLI(args, { cwd: testDir });
    expect(result.stderr).toContain(file + ':4:');
    expect(result.stderr).toContain('Field: ["relationships",0,"target"]');
    expect(result.stderr).not.toContain('private');
  });

  it.each(['formal', 'delta'])('locates each malformed %s Relationship before its identity is complete', async origin => {
    const file = 'relationships/links.yaml';
    const dir = origin === 'formal' ? path.join(testDir, '.xirang/model') : path.join(changesDir, 'c1');
    await fs.mkdir(path.join(dir, 'relationships'), { recursive: true });
    await fs.writeFile(path.join(dir, file), '# Edges\nrelationships:\n  - source: root\n    kind: uses\n\n  - { kind: uses, target: root }\n');
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file, line: 3 }), source: origin, message: expect.stringContaining('relationships[0].target') }),
      expect.objectContaining({ scope: expect.objectContaining({ file, line: 6 }), source: origin, message: expect.stringContaining('relationships[1].source') }),
    ]);
  });

  it('locates diagnostics grouped under a Contract at the Relationship source in direct, bulk and Change validation', async () => {
    const file = 'relationships/deps.yaml';
    await fs.writeFile(path.join(testDir, '.xirang/model', file), 'relationships:\n  - source: alpha.id\n    kind: absent\n    target: root\n');
    for (const selection of [['alpha.id', '--type', 'contract'], ['--contracts'], ['--change', 'c1']]) {
      const result = await runCLI(['check', ...selection, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file }), relationship: { source: 'alpha.id', kind: 'absent', target: 'root' }, message: expect.stringContaining('UNDECLARED_RELATIONSHIP_KIND') }));
    }
  });

  it('checks proven missing references but not references to a known omitted owner', async () => {
    const model = path.join(testDir, '.xirang/model');
    await fs.writeFile(path.join(model, 'views/parent.md'), Buffer.concat([Buffer.from(elementUnit({ identity: 'parent', sections: ALPHA_CONTRACT })), Buffer.from([0x80])]));
    await fs.writeFile(path.join(model, 'elements/alpha.id.md'), elementUnit({ identity: 'alpha.id', parent: 'parent', sections: ALPHA_CONTRACT }));
    await writeChangeDelta(testDir, 'c1', { 'elements/alpha.id.md': ALPHA_DELTA.replace('parent: root', 'parent: parent') });
    await fs.writeFile(path.join(model, 'elements/orphan.md'), elementUnit({ identity: 'orphan', parent: 'absent', sections: ALPHA_CONTRACT }));
    await fs.writeFile(path.join(model, 'views/known-bad.md'), '---\nentity: authored-view\nidentity: mixed\ninclude: [parent, absent]\n---\n');
    for (const selection of [['--change', 'c1'], ['--contracts']]) {
      const result = await runCLI(['check', ...selection, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      const issues = JSON.parse(result.stdout).diagnostics;
      expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file: 'views/parent.md' }), message: expect.stringContaining('NON_UTF8_UNIT_CONTENT') }));
      expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/orphan.md' }), message: expect.stringContaining('MISSING_PARENT') }));
      expect(issues).not.toContainEqual(expect.objectContaining({ message: expect.stringContaining('missing parent parent') }));
      if (selection[0] === '--change') {
        expect(issues).toContainEqual(expect.objectContaining({ message: expect.stringContaining('undeclared Element absent') }));
        expect(issues).not.toContainEqual(expect.objectContaining({ message: expect.stringContaining('undeclared Element parent') }));
      }
    }
  });

  it.each([true, false])('checks each duplicate Section’s own body (filled first: %s)', async filledFirst => {
    const bodies = ['One acts.', '<!-- Nothing yet. -->'];
    if (!filledFirst) bodies.reverse();
    const file = 'elements/alpha.id.md';
    await fs.writeFile(path.join(testDir, '.xirang/model', file), elementUnit({ identity: 'alpha.id',
      sections: ['## Specification', ...bodies.map(body => `### Section: Rule\n\n${body}`)].join('\n\n'),
    }));
    const result = await runCLI(['check', 'alpha.id', '--type', 'contract', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file }), identity: 'alpha.id#Rule', code: 'SECTION_EMPTY' }),
      expect.objectContaining({ scope: expect.objectContaining({ file }), identity: 'alpha.id#Rule', message: expect.stringContaining('DUPLICATE_SECTION_NAME') }),
    ]);
  });

  it('locates inherited multiple roots at their Formal units, not at a Delta that only edits a title', async () => {
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/other.md'), elementUnit({ identity: 'second', kind: 'project', parent: null }));
    await writeChangeDelta(testDir, 'c1', { 'elements/title.md': elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Retitled' })
      .replace('entity: element-declaration', 'operation: MODIFIED\nentity: element-declaration') });
    const result = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues).toHaveLength(2);
    expect(issues).toEqual(expect.arrayContaining([['root', 'elements/root.md'], ['second', 'elements/other.md']].map(([identity, file]) =>
      expect.objectContaining({ source: 'formal', scope: expect.objectContaining({ file }), identity, message: expect.stringContaining('MULTIPLE_PROJECT_ROOTS') }))));
  });

  it('reports an ambiguous Contract once without assigning its Sections to an arbitrary file', async () => {
    const model = path.join(testDir, '.xirang/model');
    await fs.writeFile(path.join(model, 'elements/alpha.id.md'), elementUnit({ identity: 'alpha.id', sections: '## Specification\n\n### Section: Only here\n\n<!-- Empty. -->' }));
    await fs.writeFile(path.join(model, 'elements/z.md'), elementUnit({ identity: 'alpha.id' }));
    for (const selection of [['alpha.id', '--type', 'contract'], ['--contracts']]) {
      const result = await runCLI(['check', ...selection, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ scope: { file: 'elements/z.md', ref: 'alpha.id' }, message: expect.stringContaining('DUPLICATE_FORMAL_IDENTITY') });
    }
  });

  it('prints the task source line in default text output', async () => {
    await writeChangeDelta(testDir, 'c1', { 'tasks.md': '## Goals\n\n- [ ] G1: Test.\n  - Other: Unknown field.\n' });
    const result = await runCLI(['check', '--change', 'c1'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('tasks.md:4: unsupported-task-format');
  });

  it('resolves the complete quoted Section identity from a goal in Formal and Expected', async () => {
    const title = 'Policy "A"';
    const tasks = (name: string) => `## Goals\n\n- [ ] G1: Keep the policy.\n  - Contract: \`alpha.id\` / Section "${name}"\n  - Verify: Policy applies.\n`;
    const location = path.join(testDir, '.xirang/model/elements/alpha.id.md');
    const change = path.join(changesDir, 'c1');
    await fs.writeFile(location, elementUnit({ identity: 'alpha.id', sections: `## Specification\n\n### Section: ${title}\n\nAlpha MUST act.` }));
    await fs.writeFile(path.join(change, 'elements/alpha.id.md'), ALPHA_DELTA.replace('Validator SHALL support alpha change deltas', title + ' updated'));
    for (const name of [title, title + ' updated', title + ' absent']) {
      await fs.writeFile(path.join(change, 'tasks.md'), tasks(name));
      const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
      if (name.endsWith(' absent')) expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ identity: `alpha.id#${name}`, message: expect.stringContaining('unknown-goal-contract') }));
      else {
        expect(result.exitCode).toBe(0);
        if (name === title) expect(JSON.parse(result.stdout).diagnostics).toEqual([
          expect.objectContaining({ level: 'warning', identity: `alpha.id#${title} updated` }),
        ]);
        else expect(result.stderr).toBe('');
      }
    }
  });

  it('locates a Kind error at its actual source in direct and bulk Contract validation', async () => {
    const file = 'views/noncanonical.md';
    const model = path.join(testDir, '.xirang/model');
    await fs.rename(path.join(model, 'metamodel/capability.md'), path.join(model, file));
    await fs.writeFile(path.join(model, file), '---\nentity: element-kind\nidentity: capability\ncontract: optional\nparents: [missing]\n---\n');
    for (const selection of [['alpha.id', '--type', 'contract'], ['--contracts']]) {
      const result = await runCLI(['check', ...selection, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
        scope: expect.objectContaining({ file }), identity: 'capability', message: expect.stringContaining('UNRESOLVED_KIND_REFERENCE'),
      }));
    }
  });

  it('gives a usable Section Delta skeleton and authoring reference for a missing operation heading', async () => {
    const file = 'elements/alpha.id.md';
    await writeChangeDelta(testDir, 'c1', { [file]: ALPHA_DELTA.replace('## ADDED Sections\n', '') });
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file }), source: 'delta',
      message: expect.stringContaining('model/authoring.md'),
    }));
  });

  it.each(['not setup', 'missing config', 'unsafe Formal root', 'non-directory partition'] as const)('reports %s instead of empty or missing Contracts', async state => {
    const workspace = path.join(testDir, '.xirang');
    await fs.rm(path.join(workspace, 'changes'), { recursive: true });
    const model = path.join(workspace, 'model');
    if (state === 'not setup') await fs.rm(workspace, { recursive: true });
    if (state === 'missing config') await fs.rm(path.join(workspace, 'config.yaml'));
    if (state === 'unsafe Formal root' || state === 'non-directory partition') {
      const location = state === 'unsafe Formal root' ? model : path.join(model, 'elements');
      await fs.rm(location, { recursive: true });
      await fs.writeFile(location, 'not a directory');
    }
    const code = state === 'not setup' ? 'PROJECT_ROOT_NOT_FOUND'
      : state === 'missing config' ? 'MISSING_WORKSPACE' : 'INVALID_SEMANTIC_DIRECTORY';
    for (const selection of [['--contracts'], ['--all'], ['--type', 'contract', 'alpha.id'], ['alpha.id']]) {
      const result = await runCLI(['check', ...selection, '--json'], { cwd: testDir });
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ code, ...(state === 'not setup' ? {} : { scope: { kind: 'contract' } }) });
    }
  });

  it('reports an unreadable partition from interactive item discovery rather than an empty list', async () => {
    await fs.rm(changesDir, { recursive: true });
    const stdin = process.stdin;
    const original = Object.getOwnPropertyDescriptor(stdin, 'isTTY');
    Object.defineProperty(stdin, 'isTTY', { configurable: true, value: true });
    const prompt = vi.mocked(select).mockResolvedValueOnce('one');
    const readdir = fs.readdir;
    const spy = vi.spyOn(fs, 'readdir').mockImplementation(async (requested, ...options) => await samePath(requested, elementsDir)
      ? Promise.reject(Object.assign(new Error('Permission denied'), { code: 'EACCES' }))
      : readdir(requested, ...options));
    try {
      const cli = { cwd: testDir, env: { CI: undefined, XIRANG_INTERACTIVE: undefined } };
      for (const selection of [['--contracts'], ['probe'], ['probe', '--type', 'contract']]) {
        const result = await runCLI(['check', ...selection, '--json'], cli);
        expect(result).toMatchObject({ exitCode: 1, stderr: '' });
        expect(JSON.parse(result.stdout).diagnostics).toEqual([expect.objectContaining({
          scope: expect.objectContaining({ file: 'elements' }), message: expect.stringContaining('UNREADABLE_SEMANTIC_DIRECTORY'),
        })]);
      }
      expect((await runCLI(['check'], cli)).stderr).toContain('UNREADABLE_SEMANTIC_DIRECTORY');
    } finally {
      spy.mockRestore();
      prompt.mockReset();
      if (original) Object.defineProperty(stdin, 'isTTY', original);
      else Reflect.deleteProperty(stdin, 'isTTY');
    }
  });

  it('reports partial Contract discovery while allowing validation of a known item from the picker', async () => {
    await fs.rm(changesDir, { recursive: true });
    const unreadable = path.join(elementsDir, 'unreadable.md');
    await fs.writeFile(unreadable, elementUnit({ identity: 'unreadable', sections: ALPHA_CONTRACT }));
    const stdin = process.stdin;
    const original = Object.getOwnPropertyDescriptor(stdin, 'isTTY');
    Object.defineProperty(stdin, 'isTTY', { configurable: true, value: true });
    const prompt = vi.mocked(select).mockResolvedValueOnce('one').mockResolvedValueOnce({ type: 'contract', id: 'alpha.id' });
    const read = fs.readFile;
    const fault = vi.spyOn(fs, 'readFile').mockImplementation(async (file, options) => await samePath(file, unreadable)
      ? Promise.reject(Object.assign(new Error('Permission denied'), { code: 'EACCES' }))
      : read(file, options));
    try {
      const options = { cwd: testDir, env: { CI: undefined, XIRANG_INTERACTIVE: undefined } };
      const picked = await runCLI(['check'], options);
      expect(picked).toMatchObject({ exitCode: 0, stdout: '' });
      expect(picked.stderr).toContain('elements/unreadable.md');
      expect(picked.stderr).toContain('UNREADABLE_SEMANTIC_UNIT');
      expect(prompt).toHaveBeenNthCalledWith(2, expect.objectContaining({
        choices: [{ name: 'contract/alpha.id', value: { type: 'contract', id: 'alpha.id' } }],
      }));
      expect(await runCLI(['check', '--json', 'alpha.id'], options)).toMatchObject({ exitCode: 0, stderr: '' });
    } finally {
      fault.mockRestore();
      prompt.mockReset();
      if (original) Object.defineProperty(stdin, 'isTTY', original);
      else Reflect.deleteProperty(stdin, 'isTTY');
    }
  });

  it('ignores a same-identity View error when validating a Contract', async () => {
    const file = 'views/alpha.md';
    await fs.writeFile(path.join(testDir, '.xirang/model', file), '---\nentity: authored-view\nidentity: alpha.id\ninclude: 42\n---\n');
    for (const selection of [['--contracts'], ['alpha.id', '--type', 'contract']]) {
      expect(await runCLI(['check', ...selection, '--json'], { cwd: testDir })).toMatchObject({
        exitCode: 0, stderr: '',
      });
    }
    const change = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(change.exitCode).toBe(1);
    expect(JSON.parse(change.stdout).diagnostics).toContainEqual(expect.objectContaining({
      scope: expect.objectContaining({ file }), identity: 'alpha.id', message: expect.stringContaining('INVALID_VIEW_INCLUDE'),
    }));
  });

  it('ignores an unrelated malformed Formal View in a clean --contracts run', async () => {
    await fs.writeFile(path.join(testDir, '.xirang/model/views/broken.md'), '---\nentity: authored-view\nidentity: [broken\n---\n\n```md\n## Specification\n```\n');
    expect(await runCLI(['check', '--contracts', '--json'], { cwd: testDir })).toMatchObject({
      exitCode: 0, stderr: '',
    });
  });

  it('distinguishes incomplete bulk discovery from validation of a known Contract', async () => {
    const file = 'views/broken.md';
    await fs.writeFile(path.join(testDir, '.xirang/model', file), Buffer.from([0x80]));
    const contract = path.join(testDir, '.xirang/model/elements/alpha.id.md');
    await fs.writeFile(contract, emptyAlphaSection(await fs.readFile(contract, 'utf8')));
    const issues = {
      contract: expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/alpha.id.md', kind: 'contract', ref: 'alpha.id' }), identity: 'alpha.id#Alpha module SHALL produce deterministic output' }),
      unreadable: expect.objectContaining({ scope: expect.objectContaining({ file }), code: 'NON_UTF8_UNIT_CONTENT' }),
    };
    for (const args of [['alpha.id', '--type', 'contract'], ['--contracts'], ['--all']]) {
      const result = await runCLI(['check', ...args, '--json'], { cwd: testDir });
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      const reports = JSON.parse(result.stdout).diagnostics;
      expect(reports).toContainEqual(issues.contract);
      if (args[0] === '--all' || args[0] === '--contracts') expect(reports).toContainEqual(issues.unreadable);
      else expect(reports).not.toContainEqual(issues.unreadable);
      if (args[0] === '--all') expect(reports).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ kind: 'change', ref: 'c1' }), }));
    }
  });

  it.each([
    ['prose without a keyword', 'Alpha keeps the record.'],
    ['an authored link label in a table', '| Example | Rule |\n| --- | --- |\n| https://example.invalid/guide | [Alpha keeps the record](/guide) |'],
    ['a code block alone', '```text\nalpha --check\n```'],
    ['raw HTML alone', '<details>\n<summary>Alpha</summary>\n</details>'],
    ['a situation heading', '#### Record kept\n\nAlpha keeps the record.'],
  ])('accepts %s as Section content', async (_description, body) => {
    const sections = `## Specification\n\n### Section: Reading\n\n${body}`;
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/alpha.id.md'), elementUnit({ identity: 'alpha.id', sections }));
    expect(await runCLI(['check', 'alpha.id', '--type', 'contract'], { cwd: testDir })).toMatchObject({
      exitCode: 0, stdout: '', stderr: '',
    });
  });

  it.each(['', '   \n\t', '<!-- Alpha MUST keep the record. -->', '<!-- first -->\n\n<!-- second -->'])('reports an empty Section (%j) in Formal validation', async body => {
    const sections = `## Specification\n\n### Section: Reading\n\n${body}`;
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/alpha.id.md'), elementUnit({ identity: 'alpha.id', sections }));
    const result = await runCLI(['check', 'alpha.id', '--type', 'contract', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([expect.objectContaining({
      scope: expect.objectContaining({ file: 'elements/alpha.id.md' }), identity: 'alpha.id#Reading',
      code: 'SECTION_EMPTY', message: expect.stringContaining('is empty'),
    })]);
  });

  it.each([
    ['ADDED', 'Alpha module SHALL produce deterministic output', 'MODIFIED'],
    ['MODIFIED', 'New rule', 'ADDED'],
  ])('suggests the valid operation when %s cannot map a Section', async (operation, section, suggested) => {
    const file = 'elements/alpha.id.md';
    const unit = elementUnit({ identity: 'alpha.id', sections: `## ${operation} Sections\n\n### Section: ${section}\n\nRoot SHALL preserve behavior.` });
    await writeChangeDelta(testDir, 'c1', { [file]: unit });
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
      scope: expect.objectContaining({ file }), identity: `alpha.id#${section}`, message: expect.stringContaining(`Use ## ${suggested} Sections`),
    }));
  });

  it('accepts a no-delta change carrying the .delta-noop marker', async () => {
    await fs.mkdir(path.join(changesDir, 'c-nodelta'), { recursive: true });
    await fs.writeFile(path.join(changesDir, 'c-nodelta', 'proposal.md'), '# No Delta\n\n## Why\nMarker-only change.\n', 'utf-8');
    await fs.writeFile(path.join(changesDir, 'c-nodelta', '.delta-noop'), '', 'utf-8');

    const result = await runCLI(['check', '--change', 'c-nodelta', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({ success: true, data: { change: 'c-nodelta', valid: true, checks: CHANGE_CHECKS_OK } });
    expect(result.stderr).toBe('');
  });

  it('reports a no-delta change without the .delta-noop marker', async () => {
    await fs.mkdir(path.join(changesDir, 'c-empty'), { recursive: true });
    await fs.writeFile(path.join(changesDir, 'c-empty', 'proposal.md'), '# Empty\n\n## Why\nEmpty change.\n', 'utf-8');

    const result = await runCLI(['check', '--change', 'c-empty', '--json'], { cwd: testDir });
    const json = JSON.parse(result.stdout);
    expect(result.stderr).toBe('');
    expect(json.diagnostics.some((issue: { message: string }) => issue.message.includes('at least one delta'))).toBe(true);
  });

  it('validates explicit --change with the same semantics as the positional form', async () => {
    const positional = await runCLI(['check', 'c1', '--type', 'change', '--json'], { cwd: testDir });
    const explicit = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });

    expect(explicit.exitCode).toBe(positional.exitCode);
    expect(JSON.parse(explicit.stdout)).toEqual({ success: true, data: { change: 'c1', valid: true, checks: CHANGE_CHECKS_OK } });
    expect(positional.stdout).toBe(explicit.stdout);
  });

  it('accepts removing an Element together with its complete Contract', async () => {
    await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: alpha.id\n---\n',
    });

    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });

    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({ success: true, data: { change: 'c1', valid: true, checks: CHANGE_CHECKS_OK } });
  });

  it.each([
    ['Alpha summary', 0],
    ['Unstated change to the definition', 1],
  ])('validates a navigation-only declaration against Formal (%s)', async (definition, exitCode) => {
    const unit = 'elements/alpha.id.md';
    const delta = ALPHA_DELTA.split('\n## ADDED Sections')[0]
      .replace('operation: MODIFIED\n', '').replace('definition: Alpha summary', `definition: ${definition}`);
    await writeChangeDelta(testDir, 'c1', { [unit]: delta });
    const commands = [
      ['check', '--change', 'c1', '--preview', '--json'],
      ['arch', 'check', '--change', 'c1', '--json'],
      ['show', 'c1', '--json'],
      ['show', 'c1', '--review', '--json'],
    ];
    for (const command of commands) {
      const result = await runCLI(command, { cwd: testDir });
      expect(result.exitCode, command.join(' ')).toBe(exitCode);
      if (exitCode) expect(result.stdout, command.join(' ')).toContain('MISSING_OPERATION');
      else {
        expect(result.stderr, command.join(' ')).toBe('');
        if (command[0] === 'check') expect(JSON.parse(result.stdout).data.preview.objects).toEqual([]);
      }
    }
  });

  it('previews a leading-dot Delta filename as an ordinary added Element', async () => {
    const source = ALPHA_DELTA.split('\n## ADDED Sections')[0]
      .replace('operation: MODIFIED', 'operation: ADDED').replace('identity: alpha.id', 'identity: .alpha');
    await writeChangeDelta(testDir, 'dot-element', { 'elements/.alpha.md': source, 'proposal.md': '# Dot Element' });
    const result = await runCLI(['check', '--change', 'dot-element', '--preview', '--json'], { cwd: testDir });
    expect(result).toMatchObject({ exitCode: 0, stderr: '' });
    expect(JSON.parse(result.stdout).data.preview.objects).toEqual([{ entity: 'element', identity: '.alpha', operation: 'ADDED',
      change: { declaration: ['kind', 'parent', 'title', 'definition'], sections: [] },
    }]);
  });

  it('rejects prose that cannot be attributed to an operation or a Section', async () => {
    const delta = ALPHA_DELTA.replace('## ADDED Sections\n', '## ADDED Sections\n- ### Section: Omitted\nUnscoped content.\n');
    await writeChangeDelta(testDir, 'c1', { 'elements/alpha.id.md': delta });
    const result = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toContain('UNSCOPED_SECTION_CONTENT');
  });

  it('shows a concise effective preview without partitions and without writing the artifact', async () => {
    const human = await runCLI(['check', '--change', 'c1', '--preview'], { cwd: testDir });
    const jsonResult = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });

    expect(human.exitCode).toBe(0);
    expect(jsonResult.exitCode).toBe(0);
    const json = JSON.parse(jsonResult.stdout).data;
    const expected = await runCLI(['expected', 'c1', '--json'], { cwd: testDir });
    expect(json).toEqual({ change: 'c1', valid: true, checks: CHANGE_CHECKS_OK, preview: {
      complete: true, counts: { objects: 1, ADDED: 0, MODIFIED: 1, REMOVED: 0 },
      objects: JSON.parse(expected.stdout).data.objects,
    } });
    expect(json.preview.objects).toEqual([SECTION_ONLY_OBJECT]);
    expect(human.stdout.split('\n')[0]).toBe('Change c1: valid');
    expect(human.stdout).toContain('~ element alpha.id');
    expect(human.stdout).toContain(`+ ${SECTION_TITLE}`);
    await expect(fs.access(path.join(changesDir, 'c1', 'effective-change.md'))).rejects.toThrow();
  });

  it('marks a compiler-rejected removal incomplete while retaining a calculable Section edit', async () => {
    await writeChangeDelta(testDir, 'c1', { [path.posix.join('elements', 'ghost.md')]:
      '---\noperation: REMOVED\nentity: element-declaration\nidentity: ghost\n---\n' });
    const args = ['check', '--change', 'c1', '--preview'];
    const json = await runCLI([...args, '--json'], { cwd: testDir });
    expect(json).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(json.stdout)).toMatchObject({ success: false, data: { valid: false,
      checks: { ...CHANGE_CHECKS_OK, target: 'failed' },
      preview: { complete: false, reason: expect.stringContaining('REMOVED_IDENTITY_MISSING'),
        counts: { objects: 1, ADDED: 0, MODIFIED: 1, REMOVED: 0 }, objects: [SECTION_ONLY_OBJECT] },
    }, diagnostics: [expect.objectContaining({ code: 'REMOVED_IDENTITY_MISSING', identity: 'ghost' })] });
    const text = await runCLI(args, { cwd: testDir });
    expect(text.exitCode).toBe(1);
    expect(text.stdout.split('\n')[0]).toMatch(/^preview incomplete: .*REMOVED_IDENTITY_MISSING/);
    expect(text.stdout).toContain(`+ ${SECTION_TITLE}`);
  });

  it('no longer accepts the removed --artifacts option', async () => {
    const result = await runCLI(['check', '--change', 'c1', '--artifacts', 'specs'], { cwd: testDir });

    expect(result.exitCode).toBe(1);
    expect(`${result.stdout}\n${result.stderr}`).toContain("unknown option '--artifacts'");
  });

  it('directs invalid changes to structured validation output without referencing diff', async () => {
    await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': emptyDeltaSection(ALPHA_DELTA),
    });

    const result = await runCLI(['check', '--change', 'c1'], { cwd: testDir });

    expect(result.exitCode).toBe(1);
    expect(result.stdout).toBe('');
    expect(result.stderr).toContain('elements/alpha.id.md');
    expect(result.stderr).not.toContain('xirang diff');

    const preview = await runCLI(['check', '--change', 'c1', '--preview'], { cwd: testDir });
    expect(preview.exitCode).toBe(1);
    expect(preview.stdout).toContain('Change c1: invalid');
    expect(preview.stdout).toContain(`+ ${SECTION_TITLE}`);
    expect(preview.stdout.split('\n')[0]).toMatch(/^preview incomplete: .+/);
    expect(preview.stderr).toContain('SECTION_EMPTY');
  });

  it.each([
    ['### Section: ###', 'MALFORMED_SECTION_HEADER'],
    ['#### Acceptance Case:', 'MALFORMED_ACCEPTANCE_CASE_HEADER'],
  ])('rejects %j as structure in both Formal and Delta without crediting its prose', async (marker, code) => {
    const section = `### Section: Earlier\n\nAn ordinary sentence.\n\n${marker}\n\nAlpha MUST not contribute this text.`;
    const declaration = { identity: 'alpha.id', title: 'Alpha', definition: 'Alpha summary' };
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/alpha.id.md'),
      elementUnit({ ...declaration, sections: `## Specification\n\n${section}` }));
    const formal = await runCLI(['check', 'alpha.id', '--type', 'contract', '--json'], { cwd: testDir });
    expect(formal.exitCode).toBe(1);
    expect(JSON.parse(formal.stdout).diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/alpha.id.md', line: 16 }), code }),
    ]));
    expect(JSON.parse(formal.stdout).diagnostics).not.toContainEqual(expect.objectContaining({ identity: 'alpha.id#Earlier', code: 'SECTION_EMPTY' }));

    await fs.writeFile(path.join(testDir, '.xirang/model/elements/alpha.id.md'),
      elementUnit({ ...declaration, sections: ALPHA_CONTRACT }));
    await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': elementUnit({ ...declaration, sections: `## ADDED Sections\n\n${section}` }).replaceAll('\n', '\r\n'),
    });
    const delta = await runCLI(['check', '--change', 'c1', '--preview', '--json'], { cwd: testDir });
    expect(delta.exitCode).toBe(1);
    expect(JSON.parse(delta.stdout).diagnostics).toContainEqual(
      expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/alpha.id.md', line: 16 }), message: expect.stringContaining(code), repair: expect.objectContaining({ templatePath: expect.any(String) }) }),
    );
    if (code === 'MALFORMED_ACCEPTANCE_CASE_HEADER') {
      expect(JSON.parse(delta.stdout).data.preview.objects).toEqual([]);
    } else {
      expect(JSON.parse(delta.stdout).diagnostics).not.toContainEqual(expect.objectContaining({ identity: 'alpha.id#Earlier', code: 'SECTION_EMPTY' }));
    }
  });

  it('checks only the Sections a Delta adds or modifies, leaving an unchanged empty Section to Formal validation', async () => {
    const legacy = `${ALPHA_CONTRACT}\n\n### Section: Legacy\n\n<!-- Empty. -->`;
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/alpha.id.md'), elementUnit({ identity: 'alpha.id', title: 'Alpha', definition: 'Alpha summary', sections: legacy }));
    const change = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(change).toMatchObject({ exitCode: 0, stderr: '' });
    expect(JSON.parse(change.stdout).data).toMatchObject({ valid: true });

    const formal = await runCLI(['check', 'alpha.id', '--type', 'contract', '--json'], { cwd: testDir });
    expect(formal.exitCode).toBe(1);
    expect(JSON.parse(formal.stdout).diagnostics).toEqual([expect.objectContaining({ identity: 'alpha.id#Legacy', code: 'SECTION_EMPTY' })]);

    const modifyLegacy = ALPHA_DELTA.replace('## ADDED Sections\n### Section: Validator SHALL support alpha change deltas',
      '## MODIFIED Sections\n### Section: Legacy').replace('The validator SHALL accept deltas provided by the test harness.', '<!-- Still empty. -->');
    await writeChangeDelta(testDir, 'c1', { 'elements/alpha.id.md': modifyLegacy });
    const modified = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(modified.exitCode).toBe(1);
    expect(JSON.parse(modified.stdout).diagnostics).toContainEqual(expect.objectContaining({ identity: 'alpha.id#Legacy', code: 'SECTION_EMPTY', source: 'delta' }));
  });

  it.each(['ADDED/ADDED/ADDED', 'MODIFIED/MODIFIED', 'REMOVED/REMOVED', 'ADDED/REMOVED'])('reports one located conflict for %s on the same Section', async sequence => {
    const file = 'elements/alpha.id.md';
    const sections = sequence.split('/').flatMap((op, i, ops) => [
      ...(op === ops[i - 1] ? [] : [`## ${op} Sections`]), `### Section: A${op === 'REMOVED' ? '' : '\n\nAlpha MUST act.'}`,
    ]).join('\n\n');
    await writeChangeDelta(testDir, 'c1', { [file]: elementUnit({ identity: 'alpha.id', sections }) });
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([expect.objectContaining({
      level: 'error', source: 'delta', scope: expect.objectContaining({ file }), identity: 'alpha.id#A', message: expect.stringContaining('CONFLICTING_OPERATIONS'),
    })]);
  });

  it('reports an empty operation once at its heading', async () => {
    const file = 'elements/alpha.id.md';
    const source = elementUnit({ identity: 'alpha.id', sections: '## REMOVED Sections' });
    await writeChangeDelta(testDir, 'c1', { [file]: source });
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([expect.objectContaining({
      scope: expect.objectContaining({ file, line: source.split('\n').indexOf('## REMOVED Sections') + 1 }), message: expect.stringContaining('EMPTY_OPERATION_BLOCK'),
    })]);
  });

  it('reports one actionable diagnostic on a retired operation heading', async () => {
    const file = 'elements/alpha.id.md';
    await writeChangeDelta(testDir, 'c1', { [file]: ALPHA_DELTA.replace('## ADDED Sections', '## RENAMED Sections') });
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics.filter((item: { scope: { line?: number } }) => item.scope.line === 11)).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file }), message: expect.stringMatching(/UNSUPPORTED_OPERATION:.*REMOVED old Section plus ADDED/) }),
    ]);
  });

  it('reports an operation header once at its absolute file line', async () => {
    const file = 'elements/alpha.id.md';
    await writeChangeDelta(testDir, 'c1', { [file]: elementUnit({ identity: 'alpha.id',
      sections: 'ADDED Sections\n--------------\n\n### Section: New\n\nRoot SHALL keep the record.',
    }) });
    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics.filter((item: { scope: { line?: number } }) => item.scope.line === 10)).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file }), message: expect.stringMatching(/^MALFORMED_SECTION_OPERATION_HEADER:/) }),
    ]);
  });

  it.each(['missing-change', 'retired', 'archive'])('rejects inactive explicit Change %j without a preview', async id => {
    await writeChangeDelta(testDir, 'archive/2026-01-01-retired', { 'proposal.md': '# Retired' });
    for (const args of [['--change', id], [id, '--type', 'change']]) {
      const result = await runCLI(['check', ...args, '--preview'], { cwd: testDir });
      expect(result).toMatchObject({ exitCode: 1, stdout: '', stderr: expect.stringContaining(`Unknown change '${id}'`) });
    }
  });

  it('counts completed Contracts separately from unreadable sources and empty batches', async () => {
    const validate = async () => runCLI(['check', '--contracts', '--json'], { cwd: testDir });
    await fs.rm(path.join(elementsDir, 'alpha.id.md'));
    expect(JSON.parse((await validate()).stdout)).toEqual({ success: true, data: { total: 0, passed: 0, failed: 0 } });
    const long = ALPHA_CONTRACT + '\n' + 'Long normative text. '.repeat(60);
    await fs.writeFile(path.join(elementsDir, 'alpha.id.md'), elementUnit({ identity: 'alpha.id', sections: long }));
    expect(JSON.parse((await validate()).stdout)).toEqual({ success: true, data: { total: 1, passed: 1, failed: 0 } });
    await fs.writeFile(path.join(elementsDir, 'unknown.md'), Buffer.from([0xff]));
    const partial = await validate();
    expect(partial).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(partial.stdout)).toMatchObject({ success: false, data: { total: 1, passed: 1, failed: 0 },
      diagnostics: [{ scope: { file: 'elements/unknown.md' }, code: 'NON_UTF8_UNIT_CONTENT' }] });
  });

  it('validates all with --all and outputs JSON summary', async () => {
    const result = await runCLI(['check', '--all', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({ success: true, data: { total: 3, passed: 3, failed: 0 } });
  });

  it.each([1, 2])('caps overlapping Change validation at --concurrency %s', async limit => {
    const declared = ['alpha.id', 'c1'].map(id => path.join(changesDir, id));
    const trackedRoots = new Set<string>();
    for (const root of declared) {
      trackedRoots.add(root);
      trackedRoots.add(await fs.realpath(root).catch(() => root));
    }
    const trackedReal = new Set([...trackedRoots].map(root => root.toLowerCase()));
    const lstat = fs.lstat;
    const jobs = new Set<string>();
    let active = 0;
    let peak = 0;
    const inspect = vi.spyOn(fs, 'lstat').mockImplementation(async (location, options) => {
      if (typeof location !== 'string' || (!trackedRoots.has(location) && !trackedReal.has(location.toLowerCase()))) return lstat(location, options);
      jobs.add(location.toLowerCase());
      peak = Math.max(peak, ++active);
      try {
        await new Promise<void>(resolve => setImmediate(resolve));
        return await lstat(location, options);
      } finally {
        active--;
      }
    });
    try {
      const result = await runCLI(['check', '--changes', '--json', '--concurrency', String(limit)], {
        cwd: testDir, env: { XIRANG_CONCURRENCY: '2' },
      });
      expect(result).toMatchObject({ exitCode: 0, stderr: '' });
      expect(jobs.size).toBe(2);
      expect(peak).toBe(limit);
    } finally {
      inspect.mockRestore();
    }
  });

  it('keeps invalid active Changes and Formal Contracts in their selected bulk scopes, never the archive', async () => {
    const emptied = emptyDeltaSection(ALPHA_DELTA);
    await writeChangeDelta(testDir, 'c1', { 'elements/alpha.id.md': emptied });
    await writeChangeDelta(testDir, 'archive', { 'proposal.md': '# Archive directory', 'elements/alpha.id.md': emptied });
    await writeChangeDelta(testDir, 'archive/2026-01-01-retired', { 'proposal.md': '# Retired', 'elements/alpha.id.md': emptied });
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/alpha.id.md'), elementUnit({
      identity: 'alpha.id', title: 'Alpha', definition: 'Alpha summary',
      sections: emptyAlphaSection(ALPHA_CONTRACT),
    }));

    const change = { ref: 'c1', kind: 'change' };
    const contract = { ref: 'alpha.id', kind: 'contract' };
    for (const [flag, expected] of [['--all', [contract, change]], ['--changes', [change]], ['--contracts', [contract]]] as const) {
      const result = await runCLI(['check', flag, '--json'], { cwd: testDir });
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      const items = JSON.parse(result.stdout).diagnostics.map(({ scope: { kind, ref } }) => ({ kind, ref }));
      expect(items).toEqual(expected);
    }
  });

  describe.each(['Delta', 'Formal'])('%s validation', source => {
    it.each(['  ', '\\'])('does not hide a malformed Section header after a Markdown hard break (%j)', async hardBreak => {
      const file = 'elements/alpha.id.md';
      const formal = source === 'Formal';
      const selection = formal ? ['alpha.id', '--type', 'contract'] : ['--change', 'c1'];
      const location = path.join(formal ? path.join(testDir, '.xirang/model') : path.join(changesDir, 'c1'), file);
      const sections = `${formal ? '## Specification' : '## ADDED Sections'}\n\n### Section: A\n\nDetails:${hardBreak}\n###Section: B\nB MUST apply.`;
      const unit = elementUnit({ identity: 'alpha.id', title: 'Alpha', definition: 'Alpha summary', sections });
      await fs.writeFile(location, unit);
      const result = await runCLI(['check', ...selection, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics).toEqual(expect.arrayContaining([
        expect.objectContaining({ scope: expect.objectContaining({ file, line: unit.split('\n').indexOf('###Section: B') + 1 }), message: expect.stringContaining('MALFORMED_SECTION_HEADER') }),
      ]));
      expect(JSON.parse(result.stdout).diagnostics).not.toContainEqual(expect.objectContaining({ identity: 'alpha.id#A' }));
      await fs.writeFile(location, unit.replace('###Section: B\n', ''));
      expect(await runCLI(['check', ...selection, '--json'], { cwd: testDir })).toMatchObject({ exitCode: 0, stderr: '' });
    });
  });

  it('discovers an ordinary Formal Contract even when every Section marker is malformed', async () => {
    const file = 'elements/alpha.id.md';
    await fs.writeFile(path.join(testDir, '.xirang/model', file), elementUnit({ identity: 'alpha.id',
      sections: '## Specification\n\n### Section: ###\n\nNo valid Section follows.',
    }));
    await fs.rm(path.join(changesDir, 'alpha.id'), { recursive: true });
    for (const selection of [['--contracts'], ['alpha.id']]) {
      const result = await runCLI(['check', ...selection, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      const issues = JSON.parse(result.stdout).diagnostics;
      expect(issues[0]).toMatchObject({ scope: { kind: 'contract', ref: 'alpha.id' } });
      expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file }), message: expect.stringContaining('MALFORMED_SECTION_HEADER') }));
    }
  });

  it('validates one Element Contract with --type contract', async () => {
    const result = await runCLI(['check', 'alpha.id', '--type', 'contract', '--json'], { cwd: testDir });

    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({ success: true, data: { identity: 'alpha.id', valid: true } });
  });

  it.each([
    ['--specs'],
    ['alpha.id', '--type', 'spec'],
  ])('rejects the removed spec validation form: %s', async (...args) => {
    const result = await runCLI(['check', ...args], { cwd: testDir });

    expect(result.exitCode).not.toBe(0);
  });

  it('suggests the closest Contract when an explicit Contract identity is unknown', async () => {
    const result = await runCLI(['check', 'alpha.i', '--type', 'contract', '--json'], { cwd: testDir });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ scope: { kind: 'contract', ref: 'alpha.i' }, message: expect.stringContaining('Did you mean: alpha.id?') });
  });

  it('offers a minimal Contract and the shared writing reference when an ordinary Kind requires one', async () => {
    const kind = path.join(testDir, '.xirang/model/metamodel/capability.md');
    await fs.writeFile(kind, (await fs.readFile(kind, 'utf8')).replace('contract: optional', 'contract: required'));
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/alpha.id.md'), elementUnit({ identity: 'alpha.id' }));
    const result = await runCLI(['check', 'alpha.id', '--type', 'contract', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    for (const issue of JSON.parse(result.stdout).diagnostics) {
      expect(issue).toMatchObject({ identity: 'alpha.id', scope: { file: 'elements/alpha.id.md' } });
      expect(issue.message).toContain('.xirang/references/model/authoring.md');
      expect(issue.message).not.toContain('## Specification');
    }
    const repairs = JSON.parse(result.stdout).diagnostics.filter(issue => issue.repair?.templatePath);
    expect(repairs).toHaveLength(1);
    expect(await fs.readFile(repairs[0].repair.templatePath, 'utf8')).toContain('## Specification');
  });

  it('errors on ambiguous item names and suggests type override', async () => {
    const result = await runCLI(['check', 'alpha.id'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('Ambiguous item');
    expect(result.stderr).toContain('Pass --type change|contract.');
  });

  it('does not register the removed acceptanceCase-labels command', async () => {
    const result = await runCLI(['acceptanceCase-labels', 'c1', '--preview'], { cwd: testDir });

    expect(result.exitCode).not.toBe(0);
    expect(`${result.stdout}\n${result.stderr}`).toContain("unknown command 'acceptanceCase-labels'");
  });

  it('rejects RENAMED Sections with REMOVED plus ADDED guidance', async () => {
    await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': [
        '---', 'operation: MODIFIED', 'entity: element-declaration', 'identity: alpha.id',
        'kind: capability', 'parent: root', 'title: Alpha', 'definition: Alpha summary', '---', '',
        '## RENAMED Sections', '',
        'FROM: ### Section: Alpha module SHALL produce deterministic output',
        'TO: ### Section: Alpha module SHALL produce renamed output',
        '',
      ].join('\n'),
    });

    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });

    expect(result.exitCode).toBe(1);
    const output = `${result.stdout}\n${result.stderr}`;
    expect(output).toContain('RENAMED Sections is unsupported');
    expect(output).toContain('REMOVED old Section plus ADDED new Section');
  });

  it('reports notation issues at the actual Element unit path', async () => {
    await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': emptyDeltaSection(ALPHA_DELTA),
    });

    const result = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });

    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics as Array<{ scope: { file?: string } }>;
    expect(issues.some(issue => issue.scope.file === 'elements/alpha.id.md')).toBe(true);
    expect(issues.every(issue => issue.scope.file !== 'architecture-delta.c4')).toBe(true);
  });

  it('reports model warnings in diagnostics and fails strict mode without requiring a preview', async () => {
    const kind = path.join(testDir, '.xirang/model/metamodel/capability.md');
    await fs.rename(kind, path.join(testDir, '.xirang/model/views/capability.md'));
    const regular = await runCLI(['check', '--change', 'c1', '--json'], { cwd: testDir });
    expect(regular.exitCode).toBe(0);
    expect(JSON.parse(regular.stdout).data).toEqual({ change: 'c1', valid: true, checks: CHANGE_CHECKS_OK });
    expect(JSON.parse(regular.stdout).diagnostics).toContainEqual(expect.objectContaining({ level: 'warning' }));
    const strict = await runCLI(['check', '--change', 'c1', '--strict', '--json'], { cwd: testDir });
    expect(strict.exitCode).toBe(1);
    expect(JSON.parse(strict.stdout).data).toEqual({ change: 'c1', valid: false, checks: { ...CHANGE_CHECKS_OK, target: 'failed' } });
    expect(JSON.parse(strict.stdout).diagnostics).toContainEqual(expect.objectContaining({ level: 'warning' }));

    for (const [flags, exitCode, status] of [[[], 0, 'valid'], [['--strict'], 1, 'invalid']] as const) {
      const preview = await runCLI(['check', 'c1', '--type', 'change', '--preview', ...flags], { cwd: testDir });
      expect(preview.exitCode).toBe(exitCode);
      expect(preview.stdout).toContain(`Change c1: ${status}`);
      expect(preview.stdout).toContain(`+ ${SECTION_TITLE}`);
    }
  });

  it('accepts change proposals saved with CRLF line endings', async () => {
    const changeId = 'crlf-change';
    const toCrlf = (segments: string[]) => segments.join('\n').replace(/\n/g, '\r\n');

    await fs.mkdir(path.join(changesDir, changeId), { recursive: true });
    await fs.writeFile(path.join(changesDir, changeId, 'proposal.md'), toCrlf([
      '# CRLF Proposal',
      '',
      '## Why',
      'This change verifies validation works with Windows line endings.',
      '',
      '## What Changes',
      '- **alpha:** Ensure validation passes on CRLF files',
    ]), 'utf-8');
    await writeChangeDelta(testDir, changeId, { 'elements/alpha.id.md': ALPHA_DELTA.replace(/\n/g, '\r\n') });

    const result = await runCLI(['check', changeId], { cwd: testDir });
    expect(result.exitCode).toBe(0);
  });

  it('uses the selector in a TTY unless --no-interactive is passed', async () => {
    const stdin = process.stdin;
    const original = Object.getOwnPropertyDescriptor(stdin, 'isTTY');
    Object.defineProperty(stdin, 'isTTY', { configurable: true, value: true });
    const prompt = vi.mocked(select).mockResolvedValue('changes');
    const options = { cwd: testDir, env: { CI: undefined, XIRANG_INTERACTIVE: undefined } };
    try {
      const missing = await runCLI(['check', '--json'], options);
      expect(missing.exitCode).toBe(1);
      expect(JSON.parse(missing.stdout)).toMatchObject({ success: false, diagnostics: [{ level: 'error' }] });
      expect(prompt).not.toHaveBeenCalled();
      expect((await runCLI(['check'], options)).exitCode).toBe(0);
      expect(prompt).toHaveBeenCalledOnce();
      const direct = await runCLI(['check', 'c1', '--preview'], options);
      prompt.mockResolvedValueOnce('one').mockResolvedValueOnce({ type: 'change', id: 'c1' });
      expect(await runCLI(['check', '--preview'], options)).toMatchObject({ exitCode: 0, stdout: direct.stdout, stderr: '' });
      prompt.mockClear();
      expect(await runCLI(['check', '--no-interactive'], options)).toMatchObject({
        exitCode: 1, stdout: '', stderr: expect.stringContaining('Nothing to check'),
      });
      expect(prompt).not.toHaveBeenCalled();
    } finally {
      prompt.mockReset();
      if (original) Object.defineProperty(stdin, 'isTTY', original);
      else Reflect.deleteProperty(stdin, 'isTTY');
    }
  });
});
