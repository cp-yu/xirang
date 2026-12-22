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
  '## Contract',
  '',
  '### Section: Alpha module SHALL produce deterministic output',
  'The alpha module SHALL produce a deterministic response for validation.',
  '',
  '#### Deterministic alpha run',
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
  '#### Apply alpha delta',
  '- **GIVEN** the test change delta',
  '- **WHEN** xirang check runs',
  '- **THEN** the validator reports the change as valid',
  '',
].join('\n');

/** Removes the ADDED Section's whole body, so nothing but its header remains. */
const emptyDeltaSection = (unit: string) => unit.slice(0, unit.indexOf('The validator SHALL accept'));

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

    // A Change whose name collides with an Element identity.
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
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
      scope: expect.objectContaining({ file: 'tasks.md' }), code: 'TASKS_FORMAT_UNSUPPORTED',
    }));
  });

  it('reports isolated tasks failure without emitting a Change diff', async () => {
    await fs.mkdir(path.join(changesDir, 'c1', 'tasks.md'));
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ scope: { file: 'tasks.md', kind: 'change', ref: 'c1' }, code: 'TASKS_UNREADABLE' });
    expect(JSON.parse(result.stdout).data).toEqual({ change: 'c1', valid: false,
      checks: { ...CHANGE_CHECKS_OK, tasks: 'failed' },
    });

  });

  it('rejects legacy Test action tasks through the CLI', async () => {
    const tasks = `### Task 1: Verify alpha\n\n**Goal**: Verify the alpha change.\n**Files**:\n- Modify: src/alpha.ts\n**Sections**:\n- Verify target behavior\n\n#### Checks\n\n- [ ] C1 Verify alpha\n  - Verifies: elements/alpha.id.md / Section "Validator SHALL support alpha change deltas"\n  - Test action: one-time\n  - Command: pnpm test\n`;
    await fs.writeFile(path.join(changesDir, 'c1', 'tasks.md'), tasks);
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    const json = JSON.parse(result.stdout);
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toBe('');
    expect(json.diagnostics.some((issue: { code: string }) => issue.code === 'TASKS_FORMAT_UNSUPPORTED')).toBe(true);
  });

  it('requires the goal declaration independently of legacy metadata and still checks corrections', async () => {
    const dir = path.join(changesDir, 'c1');
    const taskFile = path.join(dir, 'tasks.md');
    const run = (...args: string[]) => runCLI([...args, '--json'], { cwd: testDir });
    const status = async () => JSON.parse((await run('status', 'c1')).stdout).data;
    await fs.writeFile(path.join(dir, 'design.md'), '# Design');
    await fs.writeFile(path.join(dir, '.xirang.yaml'), 'formation: implementation-first\n');
    const corrections = '## Required Corrections\n- [ ] R1: Restore import\n- [-] R2: Remove export\n  - Skip: User withdrew export.\n';
    await fs.writeFile(taskFile, corrections);
    expect(await status()).toMatchObject({ formation: { status: 'blocked' }, implementation: { status: 'invalid' } });
    expect((await run('check', 'c1')).exitCode).toBe(1);
    const tasks = '## Goals: none\n' + corrections;
    await fs.writeFile(taskFile, tasks);
    expect(await status()).toMatchObject({ formation: { status: 'ready', applyRequires: ['tasks'] }, blockers: [],
      implementation: { status: 'in-progress', goals: { total: 0, done: 0, skipped: 0, pending: 0, pendingIds: [] },
        corrections: { total: 2, pending: 1, skipped: 1, pendingIds: ['R1'] } } });
    for (const args of [['c1'], ['--changes']]) {
      const result = await run('check', ...args, '--strict');
      expect(result.exitCode, result.stderr).toBe(0);
    }
    await fs.writeFile(taskFile, tasks.replace('Restore import', 'Restore import\n  - Contract: `alpha.id` / Section "Missing"'));
    const unresolved = await run('check', 'c1');
    expect(unresolved.exitCode).toBe(1);
    expect(JSON.parse(unresolved.stdout).diagnostics).toMatchObject([{ identity: 'alpha.id#Missing' }]);
    await fs.writeFile(taskFile, tasks.split('  - Skip:')[0]);
    expect((await status()).formation.status).toBe('blocked');
    await fs.rm(taskFile);
    expect(await status()).toMatchObject({ formation: { status: 'blocked' }, blockers: [{ code: 'ARTIFACT_MISSING', path: 'tasks.md' }] });
    expect((await run('check', 'c1', '--strict')).exitCode).toBe(0);
  });

  it('accepts plan-only goals without matching names or counting them as Section coverage', async () => {
    const file = path.join(changesDir, 'c1', 'tasks.md');
    const title = 'Validator SHALL support alpha change deltas';
    const tasks = [
      '## Goals', '- [ ] G1: Share the policy', `  - Proposal: ${title}`, `  - Design: alpha.id#${title}`,
      '  - Verify: Preserve results across all entry points.',
    ].join('\n');
    await fs.writeFile(file, tasks);
    const validate = () => runCLI(['check', 'c1', '--json'], { cwd: testDir });
    const result = await validate();
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{ level: 'warning', identity: `alpha.id#${title}` }]);
    await fs.appendFile(file, '\n  - Contract: `alpha.id` / Section "Missing"');
    expect((await validate()).exitCode).toBe(1);
    await fs.rm(path.join(changesDir, 'c1', 'elements'), { recursive: true });
    await fs.writeFile(path.join(changesDir, 'c1', '.delta-noop'), '');
    await fs.writeFile(file, tasks);
    expect(await runCLI(['check', 'c1', '--strict'], { cwd: testDir })).toMatchObject({ exitCode: 0, stderr: '' });
  });

  it('keeps skipped references as history without hiding uncovered Delta Sections', async () => {
    const file = path.join(changesDir, 'c1', 'tasks.md');
    const tasks = [
      '## Goals', '- [-] G1: Old behavior', '  - Contract: `alpha.id` / Section "Withdrawn"',
      '  - Contract: `alpha.id` / Section "Validator SHALL support alpha change deltas"',
      '  - Verify: Check old behavior.', '  - Skip: Cancelled.',
      '## Required Corrections', '- [-] R1: Revisit', '  - Contract: `alpha.id` / Section "Withdrawn"', '  - Skip: Cancelled.',
    ].join('\n');
    const validate = (...args: string[]) => runCLI(['check', 'c1', '--json', ...args], { cwd: testDir });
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
    expect(await query('check', 'c1', '--json')).toMatchObject({ exitCode: 0, stderr: '' });
    const status = async () => JSON.parse((await query('status', 'c1', '--json')).stdout).data;
    expect(await status()).toMatchObject({
      formation: { status: 'ready' }, blockers: [],
      implementation: { status: 'in-progress', goals: { total: 3, done: 3, skipped: 0, pending: 0, pendingIds: [] },
        corrections: { total: 2, done: 0, skipped: 1, pending: 1, pendingIds: ['R1'] } },
    });
    const text = await query('status', 'c1');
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
      for (const args of [['c1'], ['--changes']]) {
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
    const source = recordTemplate('document').replace('entity: decision-record', 'entity: decision-record\nchange: c1')
      .replace('Design question', '\xff');
    await fs.writeFile(path.join(folder, 'bound.md'), Buffer.from(source, 'latin1'));
    const line = source.split('\n').findIndex(value => value.includes('\xff')) + 1;
    for (const args of [['c1'], ['--changes']]) {
      const result = await runCLI(['check', ...args, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
        scope: expect.objectContaining({ file: '.xirang/records/bound.md' }), message: expect.stringContaining('bound.md:' + line),
        repair: expect.objectContaining({ templatePath: expect.stringContaining('record.md') }),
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
      for (const args of [['status', 'c1', '--no-quality'], ['list']]) {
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
    for (const args of [['status', 'c1', '--no-quality'], ['list']]) {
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

  it('resolves goal references against Sections in the Expected and current Semantic Models', async () => {
    const split = 'Validator SHALL support alpha change deltas';
    const current = 'Alpha module SHALL produce deterministic output';
    await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': `${ALPHA_DELTA}\n## REMOVED Sections\n\n### Section: ${current}\n`,
    });
    const tasks = path.join(changesDir, 'c1', 'tasks.md');
    const write = (newline: string, ...references: Array<[string, string]>) => fs.writeFile(tasks, [
      '## Goals', '', '- [ ] G1: Verify behavior',
      ...references.map(([host, title]) => `  - Contract: \`${host}\` / Section "${title}"`),
      '  - Verify: The stated result is observable.', '',
    ].join(newline));
    const validate = () => runCLI(['check', 'c1', '--json'], { cwd: testDir });
    for (const newline of ['\n', '\r\n']) {
      await write(newline, ['alpha.id', split], ['alpha.id', ` ${current} `]);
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
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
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
    const validate = (...flags: string[]) => runCLI(['check', 'c1', '--json', ...flags], { cwd: testDir });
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
    const validate = () => runCLI(['check', 'removed-elements', '--json'], { cwd: testDir });
    await fs.writeFile(tasks, '## Goals: none');
    expect(JSON.parse((await validate()).stdout)).toMatchObject({ success: true, data: { change: 'removed-elements', valid: true } });
    await write('kept');
    const regular = await validate();
    expect(regular.exitCode).toBe(0);
    expect(regular.stderr).toBe('');
    expect(JSON.parse(regular.stdout).diagnostics).toEqual([expect.objectContaining({
      scope: expect.objectContaining({ file: 'tasks.md' }), level: 'warning', identity: 'alpha.id', message: expect.stringContaining('alpha.id'),
    })]);
    // A non-first current Semantic Model Section that is not listed among explicit REMOVED entries still covers the removal.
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
    const validate = () => runCLI(['check', 'c1', '--json'], { cwd: testDir });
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
      identity: 'beta', sections: `## Contract\n\n### Section: ${title}\nBeta SHALL preserve its own behavior.`,
    }));
    await fs.writeFile(path.join(changesDir, 'c1', 'tasks.md'), [
      '## Goals', '', '- [ ] G1: Verify beta behavior',
      `  - Contract: \`beta\` / Section "${title}"`, '  - Verify: Beta behavior is observable.', '',
    ].join('\n'));
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(0);
    expect(result.stderr).toBe('');
    expect(JSON.parse(result.stdout).diagnostics).toEqual([
      expect.objectContaining({ level: 'warning', scope: expect.objectContaining({ file: 'tasks.md' }), identity: `alpha.id#${title}` }),
    ]);
  });

  it.each([
    ['unreadable new Element', Buffer.concat([Buffer.from(elementUnit({ identity: 'opaque' }).replace(/^---/, '---\noperation: ADDED')), Buffer.from([0xff])]), 'UNIT_ENCODING_INVALID', ['ghost']],
    ['unreadable Section-only body', Buffer.concat([Buffer.from(elementUnit({ identity: 'opaque' })), Buffer.from([0xff])]), 'UNIT_ENCODING_INVALID', ['opaque', 'ghost']],
    ['unreadable owner', Buffer.from([0xff]), 'UNIT_ENCODING_INVALID', []],
    ['malformed header', Buffer.from('---\nentity: [broken\n---\n'), 'UNIT_FRONTMATTER_MALFORMED', []],
    ['invalid relationship list', Buffer.from('relationships: 42\n'), 'UNIT_MALFORMED', ['opaque', 'ghost']],
  ] as const)('checks decidable task references alongside an %s', async (_kind, bytes, sourceCode, absent) => {
    const references = [
      ['alpha.id', 'Alpha module SHALL produce deterministic output'], ['alpha.id', 'Validator SHALL support alpha change deltas'],
      ['opaque', 'Never exists'], ['ghost', 'Never exists'],
    ];
    const dir = await writeChangeDelta(testDir, 'c1', { 'tasks.md': '## Goals\n\n' + references.map(([host, title], i) =>
      `- [ ] G${i + 1}: Verify behavior\n  - Contract: \`${host}\` / Section "${title}"\n  - Verify: The result is observable.\n`).join('\n') });
    await fs.writeFile(path.join(dir, 'elements/damaged.md'), bytes);
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/damaged.md' }), code: sourceCode }));
    expect(issues.filter((issue: { scope: { file?: string } }) => issue.scope.file === 'tasks.md')).toEqual(
      absent.map(host => expect.objectContaining({ identity: `${host}#Never exists`, code: 'TASKS_CONTRACT_UNRESOLVED' })),
    );
  });

  it('distinguishes current Semantic Model and Delta diagnostics at the same relative path', async () => {
    const file = 'metamodel/broken.md';
    const source = '---\nentity: element-kind\nidentity: [broken\n---\n';
    await fs.writeFile(path.join(testDir, '.xirang/model', file), source);
    await writeChangeDelta(testDir, 'c1', { [file]: source });
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual(['current', 'delta'].map(source => expect.objectContaining({
      scope: expect.objectContaining({ file }), source, code: 'UNIT_FRONTMATTER_MALFORMED',
      repair: expect.objectContaining({ templatePath: expect.stringContaining(source === 'current' ? 'model.md' : 'delta.md'),
        location: { line: 4, column: 1, offset: 43 } }),
    })));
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
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file }), code: 'UNIT_ENCODING_INVALID' }));
    expect(issues).toContainEqual(expect.objectContaining({ identity: 'empty', code: 'ELEMENT_CONTRACT_MISSING' }));
    expect(issues.filter((issue: { identity?: string }) => issue.identity?.split('#')[0] === 'covered')).toEqual([]);
  });

  it.each([
    ['a retired entity', 'entity: confirmed-design-record'],
    ['an undeclared field', 'explorationId: 20260729T120000Z-a1b2c3d4\nentity: decision-record'],
  ])('routes a bound Record with %s through Change validation to the document template', async (_, header) => {
    const records = path.join(testDir, '.xirang', 'records');
    await fs.mkdir(records);
    const valid = recordTemplate('document').replace('entity: decision-record', 'entity: decision-record\nchange: c1');
    const file = path.join(records, 'old.md');
    await fs.writeFile(file, valid);
    const args = ['check', 'c1'];
    const accepted = await runCLI([...args, '--json'], { cwd: testDir });
    expect(accepted.exitCode).toBe(0);
    expect(JSON.parse(accepted.stdout).data.checks.records).toBe('ok');
    const source = valid.replace('entity: decision-record', header);
    await fs.writeFile(file, source);

    const json = await runCLI([...args, '--json'], { cwd: testDir });
    expect(json.exitCode).toBe(1);
    const response = JSON.parse(json.stdout);
    expect(response.data).toMatchObject({ valid: false, checks: { records: 'failed' } });
    const issue = response.diagnostics.find((item: { code: string }) => item.code === 'RECORD_UNREADABLE');
    expect(issue).toMatchObject({ level: 'error', scope: { file: '.xirang/records/old.md', line: 2 } });
    expect(path.basename(issue.repair.templatePath)).toBe('record.md');
    const text = await runCLI(args, { cwd: testDir });
    expect(text.exitCode).toBe(1);
    expect(text.stderr).toContain(issue.repair.templatePath);
    expect(await fs.readFile(file, 'utf8')).toBe(source);
    expect((await fs.readFile(issue.repair.templatePath, 'utf8'))).toContain('entity: decision-record');
  });

  it.each(['ADDED', 'MODIFIED', 'REMOVED', 'none'])('checks task references against an omitted %s Declaration', async operation => {
    const unit = elementUnit({ identity: 'new' });
    const source = await writeChangeDelta(testDir, 'c1', {
      'elements/new.md': operation === 'none' ? unit : unit.replace('---', `---\noperation: ${operation}`),
      'tasks.md': '## Goals\n\n- [ ] G1: Verify it\n  - Contract: `new` / Section "Rule"\n  - Contract: `alpha.id` / Section "Validator SHALL support alpha change deltas"\n  - Verify: The rules hold.\n',
    });
    await fs.appendFile(path.join(source, 'elements/new.md'), Buffer.from([0x80]));
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/new.md' }), code: 'UNIT_ENCODING_INVALID' }),
      ...(operation === 'ADDED' ? [] : [expect.objectContaining({ scope: expect.objectContaining({ file: 'tasks.md' }), identity: 'new#Rule', code: 'TASKS_CONTRACT_UNRESOLVED' })]),
    ]);
  });

  it.each(['MODIFIED', 'REMOVED'])('distinguishes an omitted %s of an existing host from a missing Project Root', async operation => {
    const root = elementUnit({ identity: 'root', kind: 'project', parent: 'alpha.id' });
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/root.md'), root);
    const source = await writeChangeDelta(testDir, 'c1', { 'elements/root.md': elementUnit({ identity: 'root', kind: 'project', parent: null })
      .replace('---', `---\noperation: ${operation}`) });
    await fs.appendFile(path.join(source, 'elements/root.md'), Buffer.from([0x80]));
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toContain('UNIT_ENCODING_INVALID');
    expect(result.stdout.includes('PROJECT_ROOT_MISSING')).toBe(operation === 'REMOVED');
  });

  it.each(['current', 'delta'])('retains original byte and column for %s YAML syntax errors', async origin => {
    const file = 'relationships/links.yaml';
    const dir = origin === 'current' ? path.join(testDir, '.xirang/model') : path.join(changesDir, 'c1');
    await fs.mkdir(path.join(dir, 'relationships'), { recursive: true });
    const prefix = '  - {source: 甲, kind: uses, ';
    const source = 'relationships:\r\n' + prefix + 'source: b, target: root}\r\n';
    await fs.writeFile(path.join(dir, file), source);
    const offset = Buffer.byteLength('relationships:\r\n' + prefix);
    const args = ['check', 'c1'];
    const json = await runCLI([...args, '--json'], { cwd: testDir });
    expect(JSON.parse(json.stdout).diagnostics).toMatchObject([
      { scope: { file, line: 2 }, source: origin, repair: { location: { line: 2, column: prefix.length + 1, offset } } },
    ]);
    const text = await runCLI(args, { cwd: testDir });
    expect(text.stderr).toContain('2:' + (prefix.length + 1) + ' (byte offset ' + offset + ')');
  });

  it.each(['current', 'delta'])('keeps the %s address without publishing a folded alias as identity', async origin => {
    const file = 'elements/rejected.md';
    const dir = origin === 'current' ? path.join(testDir, '.xirang/model') : path.join(changesDir, 'c1');
    await fs.mkdir(path.join(dir, 'elements'), { recursive: true });
    const source = '---\nentity: element-declaration\ndefinition: &notes >-\n  PRIVATE\n  second line\nidentity: *notes\nkind: thing\nparent: absent\n---\n';
    await fs.writeFile(path.join(dir, file), source);
    const args = ['check', 'c1'];
    const json = await runCLI([...args, '--json'], { cwd: testDir });
    const text = await runCLI(args, { cwd: testDir });
    expect(text.stderr + json.stdout).not.toMatch(/PRIVATE|second line/);
    expect(text.stderr).toContain(file + ':6:');
    expect(JSON.parse(json.stdout).diagnostics).toContainEqual(expect.objectContaining({
      scope: expect.objectContaining({ file, line: 6 }), source: origin, repair: expect.objectContaining({ field: ['identity'] }),
    }));
  });

  it.each(['current', 'delta'])('reports the actual %s relationship field line in JSON and text', async origin => {
    const file = 'relationships/links.yaml';
    const dir = origin === 'current' ? path.join(testDir, '.xirang/model') : path.join(changesDir, 'c1');
    await fs.mkdir(path.join(dir, 'relationships'), { recursive: true });
    await fs.writeFile(path.join(dir, file), 'relationships:\n  - source: root\n    kind: uses\n    target: bad name # private\n');
    const args = ['check', 'c1'];
    const json = await runCLI([...args, '--json'], { cwd: testDir });
    expect(JSON.parse(json.stdout).diagnostics).toMatchObject([
      { scope: { file, line: 4 }, source: origin, repair: { field: ['relationships', 0, 'target'], location: { line: 4, column: 5 } } },
    ]);
    const result = await runCLI(args, { cwd: testDir });
    expect(result.stderr).toContain(file + ':4:');
    expect(result.stderr).toContain('Field: ["relationships",0,"target"]');
    expect(result.stderr).not.toContain('private');
  });

  it.each(['current', 'delta'])('locates each malformed %s Relationship before its identity is complete', async origin => {
    const file = 'relationships/links.yaml';
    const dir = origin === 'current' ? path.join(testDir, '.xirang/model') : path.join(changesDir, 'c1');
    await fs.mkdir(path.join(dir, 'relationships'), { recursive: true });
    await fs.writeFile(path.join(dir, file), '# Edges\nrelationships:\n  - source: root\n    kind: uses\n\n  - { kind: uses, target: root }\n');
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file, line: 3 }), source: origin, message: expect.stringContaining('relationships[0].target') }),
      expect.objectContaining({ scope: expect.objectContaining({ file, line: 6 }), source: origin, message: expect.stringContaining('relationships[1].source') }),
    ]);
  });

  it('locates inherited multiple roots at their current Semantic Model units, not at a Delta that only edits a Definition', async () => {
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/other.md'), elementUnit({ identity: 'second', kind: 'project', parent: null }));
    await writeChangeDelta(testDir, 'c1', { 'elements/definition.md': elementUnit({ identity: 'root', kind: 'project', parent: null, definition: 'A revised Definition.' })
      .replace('entity: element-declaration', 'operation: MODIFIED\nentity: element-declaration') });
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues).toHaveLength(2);
    expect(issues).toEqual(expect.arrayContaining([['root', 'elements/root.md'], ['second', 'elements/other.md']].map(([identity, file]) =>
      expect.objectContaining({ source: 'current', scope: expect.objectContaining({ file }), identity, code: 'PROJECT_ROOT_DUPLICATE' }))));
  });

  it('prints the task source line in default text output', async () => {
    await writeChangeDelta(testDir, 'c1', { 'tasks.md': '## Goals\n\n- [ ] G1: Test.\n  - Other: Unknown field.\n' });
    const result = await runCLI(['check', 'c1'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('tasks.md:4:');
    expect(result.stderr).toContain('error[TASKS_FORMAT_UNSUPPORTED]');
  });

  it('resolves the complete quoted Section identity from a goal in the current and Expected Semantic Models', async () => {
    const title = 'Policy "A"';
    const tasks = (name: string) => `## Goals\n\n- [ ] G1: Keep the policy.\n  - Contract: \`alpha.id\` / Section "${name}"\n  - Verify: Policy applies.\n`;
    const location = path.join(testDir, '.xirang/model/elements/alpha.id.md');
    const change = path.join(changesDir, 'c1');
    await fs.writeFile(location, elementUnit({ identity: 'alpha.id', sections: `## Contract\n\n### Section: ${title}\n\nAlpha MUST act.` }));
    await fs.writeFile(path.join(change, 'elements/alpha.id.md'), ALPHA_DELTA.replace('Validator SHALL support alpha change deltas', title + ' updated'));
    for (const name of [title, title + ' updated', title + ' absent']) {
      await fs.writeFile(path.join(change, 'tasks.md'), tasks(name));
      const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
      if (name.endsWith(' absent')) expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ identity: `alpha.id#${name}`, code: 'TASKS_CONTRACT_UNRESOLVED' }));
      else {
        expect(result.exitCode).toBe(0);
        if (name === title) expect(JSON.parse(result.stdout).diagnostics).toEqual([
          expect.objectContaining({ level: 'warning', identity: `alpha.id#${title} updated` }),
        ]);
        else expect(result.stderr).toBe('');
      }
    }
  });

  it('gives a usable Section Delta skeleton and authoring reference for a missing operation heading', async () => {
    const file = 'elements/alpha.id.md';
    await writeChangeDelta(testDir, 'c1', { [file]: ALPHA_DELTA.replace('## ADDED Sections\n', '') });
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file }), source: 'delta',
      suggestion: expect.stringContaining('model/authoring.md'),
    }));
  });

  it.each([
    ['ADDED', 'Alpha module SHALL produce deterministic output', 'MODIFIED'],
    ['MODIFIED', 'New rule', 'ADDED'],
  ])('suggests the valid operation when %s cannot map a Section', async (operation, section, suggested) => {
    const file = 'elements/alpha.id.md';
    const unit = elementUnit({ identity: 'alpha.id', sections: `## ${operation} Sections\n\n### Section: ${section}\n\nRoot SHALL preserve behavior.` });
    await writeChangeDelta(testDir, 'c1', { [file]: unit });
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
      scope: expect.objectContaining({ file }), identity: `alpha.id#${section}`, suggestion: expect.stringContaining(`\`## ${suggested} Sections\``),
    }));
  });

  it('accepts a no-delta change carrying the .delta-noop marker', async () => {
    await fs.mkdir(path.join(changesDir, 'c-nodelta'), { recursive: true });
    await fs.writeFile(path.join(changesDir, 'c-nodelta', 'proposal.md'), '# No Delta\n\n## Why\nMarker-only change.\n', 'utf-8');
    await fs.writeFile(path.join(changesDir, 'c-nodelta', '.delta-noop'), '', 'utf-8');

    const result = await runCLI(['check', 'c-nodelta', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({ success: true, data: { change: 'c-nodelta', valid: true, checks: CHANGE_CHECKS_OK } });
    expect(result.stderr).toBe('');
  });

  it('reports a no-delta change without the .delta-noop marker', async () => {
    await fs.mkdir(path.join(changesDir, 'c-empty'), { recursive: true });
    await fs.writeFile(path.join(changesDir, 'c-empty', 'proposal.md'), '# Empty\n\n## Why\nEmpty change.\n', 'utf-8');

    const result = await runCLI(['check', 'c-empty', '--json'], { cwd: testDir });
    const json = JSON.parse(result.stdout);
    expect(result.stderr).toBe('');
    expect(json.diagnostics.some((issue: { code: string }) => issue.code === 'CHANGE_EMPTY')).toBe(true);
  });

  it('accepts removing an Element together with its complete Contract', async () => {
    await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: alpha.id\n---\n',
    });

    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });

    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({ success: true, data: { change: 'c1', valid: true, checks: CHANGE_CHECKS_OK } });
  });

  it('rejects prose that cannot be attributed to an operation or a Section', async () => {
    const delta = ALPHA_DELTA.replace('## ADDED Sections\n', '## ADDED Sections\n- ### Section: Omitted\nUnscoped content.\n');
    await writeChangeDelta(testDir, 'c1', { 'elements/alpha.id.md': delta });
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toContain('DELTA_CONTENT_UNSCOPED');
  });

  it('reports a compiler-rejected removal at its source without delivering a partial diff', async () => {
    await writeChangeDelta(testDir, 'c1', { [path.posix.join('elements', 'ghost.md')]:
      '---\noperation: REMOVED\nentity: element-declaration\nidentity: ghost\n---\n' });
    const args = ['check', 'c1'];
    const json = await runCLI([...args, '--json'], { cwd: testDir });
    expect(json).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(json.stdout)).toMatchObject({ success: false, data: { valid: false,
      checks: { ...CHANGE_CHECKS_OK, target: 'failed' },
    }, diagnostics: [expect.objectContaining({ code: 'DELTA_REMOVED_TARGET_MISSING', identity: 'ghost' })] });
    expect(JSON.parse(json.stdout).data).toEqual({ change: 'c1', valid: false, checks: { ...CHANGE_CHECKS_OK, target: 'failed' } });
  });

  it('no longer accepts the removed --artifacts option', async () => {
    const result = await runCLI(['check', 'c1', '--artifacts', 'specs'], { cwd: testDir });

    expect(result.exitCode).toBe(1);
    expect(`${result.stdout}\n${result.stderr}`).toContain("Unknown option `--artifacts`.");
  });

  it('rejects a malformed Section header in both the current Semantic Model and Delta without crediting its text to the previous Section', async () => {
    const code = 'SECTION_HEADER_MALFORMED';
    const section = '### Section: Earlier\n\nAn ordinary sentence.\n\n### Section: ###\n\nAlpha MUST not contribute this text.';
    const declaration = { identity: 'alpha.id', title: 'Alpha', definition: 'Alpha summary' };
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/alpha.id.md'),
      elementUnit({ ...declaration, sections: `## Contract\n\n${section}` }));
    const current = await runCLI(['arch', 'check', '--json'], { cwd: testDir });
    expect(current.exitCode).toBe(1);
    expect(JSON.parse(current.stdout).diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/alpha.id.md', line: 16 }), code }),
    ]));
    expect(JSON.parse(current.stdout).diagnostics).not.toContainEqual(expect.objectContaining({ identity: 'alpha.id#Earlier', code: 'SECTION_EMPTY' }));

    await fs.writeFile(path.join(testDir, '.xirang/model/elements/alpha.id.md'),
      elementUnit({ ...declaration, sections: ALPHA_CONTRACT }));
    await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': elementUnit({ ...declaration, sections: `## ADDED Sections\n\n${section}` }).replaceAll('\n', '\r\n'),
    });
    const delta = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(delta.exitCode).toBe(1);
    expect(JSON.parse(delta.stdout).diagnostics).toContainEqual(
      expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/alpha.id.md', line: 16 }), code, repair: expect.objectContaining({ templatePath: expect.any(String) }) }),
    );
    expect(JSON.parse(delta.stdout).diagnostics).not.toContainEqual(expect.objectContaining({ identity: 'alpha.id#Earlier', code: 'SECTION_EMPTY' }));
  });

  it.each(['ADDED/ADDED/ADDED', 'MODIFIED/MODIFIED', 'REMOVED/REMOVED', 'ADDED/REMOVED'])('reports one located conflict for %s on the same Section', async sequence => {
    const file = 'elements/alpha.id.md';
    const sections = sequence.split('/').flatMap((op, i, ops) => [
      ...(op === ops[i - 1] ? [] : [`## ${op} Sections`]), `### Section: A${op === 'REMOVED' ? '' : '\n\nAlpha MUST act.'}`,
    ]).join('\n\n');
    await writeChangeDelta(testDir, 'c1', { [file]: elementUnit({ identity: 'alpha.id', sections }) });
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([expect.objectContaining({
      level: 'error', source: 'delta', scope: expect.objectContaining({ file }), identity: 'alpha.id#A', code: 'DELTA_OPERATION_CONFLICT',
    })]);
  });

  it('reports an empty operation once at its heading', async () => {
    const file = 'elements/alpha.id.md';
    const source = elementUnit({ identity: 'alpha.id', sections: '## REMOVED Sections' });
    await writeChangeDelta(testDir, 'c1', { [file]: source });
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toEqual([expect.objectContaining({
      scope: expect.objectContaining({ file, line: source.split('\n').indexOf('## REMOVED Sections') + 1 }), code: 'DELTA_OPERATION_BLOCK_EMPTY',
    })]);
  });

  it('reports one actionable diagnostic on a retired operation heading', async () => {
    const file = 'elements/alpha.id.md';
    await writeChangeDelta(testDir, 'c1', { [file]: ALPHA_DELTA.replace('## ADDED Sections', '## RENAMED Sections') });
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics.filter((item: { scope: { line?: number } }) => item.scope.line === 11)).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file }), code: 'DELTA_OPERATION_UNSUPPORTED', suggestion: expect.stringMatching(/`## REMOVED Sections`.*`## ADDED Sections`/) }),
    ]);
  });

  it('reports an operation header once at its absolute file line', async () => {
    const file = 'elements/alpha.id.md';
    await writeChangeDelta(testDir, 'c1', { [file]: elementUnit({ identity: 'alpha.id',
      sections: 'ADDED Sections\n--------------\n\n### Section: New\n\nRoot SHALL keep the record.',
    }) });
    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics.filter((item: { scope: { line?: number } }) => item.scope.line === 10)).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ file }), code: 'DELTA_SECTION_HEADER_MALFORMED' }),
    ]);
  });

  it.each(['missing config', 'model root is a file'])('counts an unavailable model as a failed --all item (%s)', async boundary => {
    const workspace = path.join(testDir, '.xirang');
    await fs.rm(changesDir, { recursive: true });
    if (boundary === 'missing config') await fs.rm(path.join(workspace, 'config.yaml'));
    else {
      const model = path.join(workspace, 'model');
      await fs.rm(model, { recursive: true });
      await fs.writeFile(model, 'not a directory');
    }

    const all = await runCLI(['check', '--all', '--json'], { cwd: testDir });
    const changes = await runCLI(['check', '--changes', '--json'], { cwd: testDir });
    expect(changes.exitCode).toBe(0);
    expect(JSON.parse(changes.stdout)).toEqual({ success: true, data: { total: 0, passed: 0, failed: 0 } });
    expect(all.exitCode).toBe(1);
    expect(JSON.parse(all.stdout)).toMatchObject({ success: false, data: { total: 1, passed: 0, failed: 1 },
      diagnostics: [{ code: boundary === 'missing config' ? 'WORKSPACE_MISSING' : 'MODEL_DIRECTORY_INVALID', scope: { kind: 'model', ref: 'current' } }] });
  });

  it('keeps --changes empty while --all counts the current Semantic Model exactly once', async () => {
    await fs.rm(changesDir, { recursive: true, force: true });
    await fs.mkdir(changesDir, { recursive: true });

    const changes = await runCLI(['check', '--changes', '--json'], { cwd: testDir });
    const all = await runCLI(['check', '--all', '--json'], { cwd: testDir });

    expect(JSON.parse(changes.stdout)).toEqual({ success: true, data: { total: 0, passed: 0, failed: 0 } });
    expect(JSON.parse(all.stdout)).toEqual({ success: true, data: { total: 1, passed: 1, failed: 0 } });
  });

  it('counts a current Semantic Model failure as one --all result with its own diagnostic scope', async () => {
    await fs.rm(changesDir, { recursive: true, force: true });
    await fs.mkdir(changesDir, { recursive: true });
    await writeProjectModel(testDir, minimalModel({
      relationshipKinds: [{ identity: 'uses' }],
      relationships: [{ source: 'root', kind: 'uses', target: 'missing' }],
    }));

    const all = await runCLI(['check', '--all', '--json'], { cwd: testDir });
    const result = JSON.parse(all.stdout);
    expect(all.exitCode).toBe(1);
    expect(result).toMatchObject({ success: false, data: { total: 1, passed: 0, failed: 1 },
      diagnostics: [expect.objectContaining({ code: 'RELATIONSHIP_ENDPOINT_UNKNOWN', relationship: { source: 'root', kind: 'uses', target: 'missing' },
        scope: expect.objectContaining({ kind: 'model', ref: 'current', file: path.posix.join('relationships', 'uses.yaml') }) })] });
  });

  it('distinguishes an omitted optional Contract from a Contract heading without Sections', async () => {
    const file = path.join(elementsDir, 'empty.md');
    const arch = () => runCLI(['arch', 'check', '--json'], { cwd: testDir });
    await fs.writeFile(file, elementUnit({ identity: 'empty' }));
    expect((await arch()).exitCode).toBe(0);

    const authored = elementUnit({ identity: 'empty', sections: '## Contract' });
    await fs.writeFile(file, authored);
    const all = await runCLI(['check', '--all', '--json'], { cwd: testDir });
    expect(JSON.parse(all.stdout).data).toEqual({ total: 3, passed: 2, failed: 1 });
    for (const result of [await arch(), all]) {
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{
        code: 'ELEMENT_CONTRACT_MISSING', identity: 'empty',
        scope: { file: 'elements/empty.md', line: authored.split('\n').indexOf('## Contract') + 1 },
      }]);
    }
    await fs.writeFile(path.join(elementsDir, '..', 'metamodel', 'required.md'),
      '---\nentity: element-kind\nidentity: required\ncontract: required\n---\n');
    await fs.writeFile(file, elementUnit({ identity: 'empty', kind: 'required', sections: '## Contract' }));
    expect(JSON.parse((await arch()).stdout).diagnostics).toMatchObject([{ code: 'ELEMENT_CONTRACT_MISSING' }]);
  });

  it.each(['a', 'z'])('reports one missing Contract even with a conflicting Kind sorted at %s', async order => {
    await fs.writeFile(path.join(elementsDir, 'empty.md'), elementUnit({ identity: 'empty', sections: '## Contract' }));
    await fs.writeFile(path.join(elementsDir, '..', 'metamodel', `${order}-duplicate.md`),
      '---\nentity: element-kind\nidentity: capability\ncontract: required\n---\n');
    for (const args of [['arch', 'check'], ['check', '--all']]) {
      const result = await runCLI([...args, '--json'], { cwd: testDir });
      expect(result.exitCode).toBe(1);
      const issues = JSON.parse(result.stdout).diagnostics.filter((d: { scope: { kind: string } }) => d.scope.kind !== 'change');
      expect(issues).toContainEqual(expect.objectContaining({ code: 'IDENTITY_DUPLICATE' }));
      expect(issues.filter((d: { code: string }) => d.code === 'ELEMENT_CONTRACT_MISSING')).toHaveLength(1);
    }
  });

  it('counts only the model as failed when an unchanged current Section is empty', async () => {
    await fs.writeFile(path.join(elementsDir, 'alpha.id.md'), elementUnit({
      identity: 'alpha.id', title: 'Alpha', definition: 'Alpha summary', sections: emptyAlphaSection(ALPHA_CONTRACT),
    }));
    await writeChangeDelta(testDir, 'archive/done', { 'proposal.md': '# Archived', 'elements/invalid.md': 'invalid' });

    const onlyChanges = await runCLI(['check', '--changes', '--json'], { cwd: testDir });
    const all = await runCLI(['check', '--all', '--json'], { cwd: testDir });
    const arch = await runCLI(['arch', 'check', '--json'], { cwd: testDir });
    expect(onlyChanges.exitCode).toBe(0);
    expect(JSON.parse(onlyChanges.stdout)).toEqual({ success: true, data: { total: 2, passed: 2, failed: 0 } });
    expect(all.exitCode).toBe(1);
    expect(JSON.parse(all.stdout)).toMatchObject({ success: false, data: { total: 3, passed: 2, failed: 1 } });
    const [issue] = JSON.parse(all.stdout).diagnostics;
    const [{ scope, ...archIssue }] = JSON.parse(arch.stdout).diagnostics;
    expect(issue).toEqual({ ...archIssue, scope: { ...scope, kind: 'model', ref: 'current' } });
    expect(issue).toMatchObject({ code: 'SECTION_EMPTY', scope: { file: path.posix.join('elements', 'alpha.id.md'), line: expect.any(Number) } });

    const modified = emptyDeltaSection(ALPHA_DELTA).replace('ADDED Sections', 'MODIFIED Sections')
      .replace('Validator SHALL support alpha change deltas', 'Alpha module SHALL produce deterministic output');
    await writeChangeDelta(testDir, 'c1', { 'elements/alpha.id.md': modified });
    const changed = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
    expect(changed.exitCode).toBe(1);
    expect(JSON.parse(changed.stdout)).toMatchObject({ diagnostics: [{ code: 'SECTION_EMPTY', source: 'delta', scope: { kind: 'change', ref: 'c1' } }] });
  });

  it('still fails Change checks on inherited dangling Relationships', async () => {
    const file = path.posix.join('relationships', 'uses.yaml');
    const relationship = { source: 'root', kind: 'uses', target: 'missing' };
    await writeProjectModel(testDir, minimalModel({ relationshipKinds: [{ identity: 'uses' }], relationships: [relationship] }));

    const changes = await runCLI(['check', '--changes', '--json'], { cwd: testDir });
    const all = await runCLI(['check', '--all', '--json'], { cwd: testDir });
    expect(changes.exitCode).toBe(1);
    expect(JSON.parse(changes.stdout)).toMatchObject({ data: { total: 2, passed: 0, failed: 2 } });
    expect(JSON.parse(all.stdout)).toMatchObject({ data: { total: 3, passed: 0, failed: 3 } });
    expect(JSON.parse(all.stdout).diagnostics).toMatchObject([
      { code: 'RELATIONSHIP_ENDPOINT_UNKNOWN', relationship, source: 'current', scope: { kind: 'change', ref: 'alpha.id', file } },
      { code: 'RELATIONSHIP_ENDPOINT_UNKNOWN', relationship, source: 'current', scope: { kind: 'change', ref: 'c1', file } },
      { code: 'RELATIONSHIP_ENDPOINT_UNKNOWN', relationship, scope: { kind: 'model', ref: 'current', file } },
    ]);
  });

  it('keeps discovered Change conclusions when a sibling proposal cannot be inspected', async () => {
    const blocked = path.join(changesDir, 'blocked', 'proposal.md');
    await fs.mkdir(path.dirname(blocked));
    await fs.writeFile(blocked, '# Blocked');
    const lstat = fs.lstat;
    const inspect = vi.spyOn(fs, 'lstat').mockImplementation(async (file, options) => {
      if (await samePath(file, blocked)) throw Object.assign(new Error('Permission denied'), { code: 'EACCES' });
      return lstat(file, options);
    });
    try {
      const changes = await runCLI(['check', '--changes', '--json'], { cwd: testDir });
      const all = await runCLI(['check', '--all', '--json'], { cwd: testDir });
      const missing = await runCLI(['check', 'blocked', '--json'], { cwd: testDir });
      const single = await runCLI(['check', 'c1', '--json'], { cwd: testDir });
      expect(single.exitCode, single.stdout).toBe(0);
      expect(JSON.parse(single.stdout)).toEqual({ success: true, data: { change: 'c1', valid: true, checks: CHANGE_CHECKS_OK } });
      const unknown = await runCLI(['check', 'absent', '--json'], { cwd: testDir });
      expect(JSON.parse(unknown.stdout).diagnostics).toMatchObject([{ code: 'CHANGE_UNKNOWN' }]);
      for (const [result, total] of [[changes, 2], [all, 3]] as const) {
        expect(result.exitCode).toBe(1);
        expect(JSON.parse(result.stdout)).toMatchObject({ success: false, data: { total, passed: total, failed: 0 },
          diagnostics: [{ code: 'CHANGE_DISCOVERY_FAILED', scope: { kind: 'directory', file: path.posix.join('.xirang', 'changes', 'blocked') } }] });
      }
      expect(JSON.parse(missing.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'CHANGE_DISCOVERY_FAILED' }] });
      expect(JSON.parse(missing.stdout)).not.toHaveProperty('data');
    } finally {
      inspect.mockRestore();
    }
  });

  it('reports Change-root discovery failure without counting unobserved Changes', async () => {
    await fs.rm(changesDir, { recursive: true, force: true });
    await fs.writeFile(changesDir, 'not a directory');

    const result = await runCLI(['check', '--all', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, data: { total: 1, passed: 1, failed: 0 },
      diagnostics: [expect.objectContaining({ code: 'CHANGE_DISCOVERY_FAILED', scope: expect.objectContaining({ kind: 'directory', file: path.posix.join('.xirang', 'changes') }) })] });
  });

  it.each(['--change', '--contracts', '--type', '--preview'])('rejects retired check option %s', async option => {
    const args = option === '--change' || option === '--type' ? ['check', option, 'c1'] : ['check', option];
    const result = await runCLI([...args, '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'ARGUMENT_INVALID' }] });
    expect(JSON.parse(result.stdout)).not.toHaveProperty('data');
  });

  it('does not fall back to an Element with the same identity as an inactive Change', async () => {
    await fs.rm(path.join(changesDir, 'alpha.id'), { recursive: true, force: true });
    await writeChangeDelta(testDir, 'archive/alpha.id', { 'proposal.md': '# Archived' });
    const result = await runCLI(['check', 'alpha.id', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'CHANGE_UNKNOWN', candidates: ['c1'] }] });
    expect(JSON.parse(result.stdout)).not.toHaveProperty('data');
  });

  it('keeps a non-strict current-model warning successful but counts it as a strict failure', async () => {
    await fs.rm(path.join(testDir, '.xirang/model/metamodel/capability.md'));
    await fs.writeFile(path.join(testDir, '.xirang/model/elements/capability.md'),
      '---\nentity: element-kind\nidentity: capability\ncontract: optional\n---\n');
    await fs.rm(changesDir, { recursive: true, force: true });
    await fs.mkdir(changesDir, { recursive: true });

    const ordinary = await runCLI(['check', '--all', '--json'], { cwd: testDir });
    const strict = await runCLI(['check', '--all', '--strict', '--json'], { cwd: testDir });
    expect(ordinary.exitCode).toBe(0);
    expect(JSON.parse(ordinary.stdout)).toMatchObject({ success: true, data: { total: 1, passed: 1, failed: 0 },
      diagnostics: [expect.objectContaining({ code: 'UNIT_PARTITION_MISMATCH', level: 'warning', scope: expect.objectContaining({ kind: 'model' }) })] });
    expect(strict.exitCode).toBe(1);
    expect(JSON.parse(strict.stdout)).toMatchObject({ success: false, data: { total: 1, passed: 0, failed: 1 },
      diagnostics: [expect.objectContaining({ code: 'UNIT_PARTITION_MISMATCH', level: 'warning' })] });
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

  it('does not register the removed acceptanceCase-labels command', async () => {
    const result = await runCLI(['acceptanceCase-labels', 'c1'], { cwd: testDir });

    expect(result.exitCode).not.toBe(0);
    expect(`${result.stdout}\n${result.stderr}`).toContain("Unknown command `acceptanceCase-labels`.");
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

    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });

    expect(result.exitCode).toBe(1);
    const output = `${result.stdout}\n${result.stderr}`;
    expect(output).toContain('Unsupported Section operation heading `## RENAMED Sections`');
    expect(output).toContain('`## REMOVED Sections`');
    expect(output).toContain('`## ADDED Sections`');
  });

  it('reports notation issues at the actual Element unit path', async () => {
    await writeChangeDelta(testDir, 'c1', {
      'elements/alpha.id.md': emptyDeltaSection(ALPHA_DELTA),
    });

    const result = await runCLI(['check', 'c1', '--json'], { cwd: testDir });

    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics as Array<{ scope: { file?: string } }>;
    expect(issues.some(issue => issue.scope.file === 'elements/alpha.id.md')).toBe(true);
    expect(issues.every(issue => issue.scope.file !== 'architecture-delta.c4')).toBe(true);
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
    const prompt = vi.mocked(select).mockResolvedValue({ all: true });
    const options = { cwd: testDir, env: { CI: undefined, XIRANG_INTERACTIVE: undefined } };
    try {
      const missing = await runCLI(['check', '--json'], options);
      expect(missing.exitCode).toBe(1);
      expect(JSON.parse(missing.stdout)).toMatchObject({ success: false, diagnostics: [{ level: 'error' }] });
      expect(prompt).not.toHaveBeenCalled();
      expect((await runCLI(['check'], options)).exitCode).toBe(0);
      expect(prompt).toHaveBeenCalledOnce();
      const direct = await runCLI(['check', 'c1'], options);
      prompt.mockResolvedValueOnce({ change: 'c1' });
      expect(await runCLI(['check'], options)).toMatchObject({ exitCode: 0, stdout: direct.stdout, stderr: '' });
      prompt.mockClear();
      expect(await runCLI(['check', '--no-interactive'], options)).toMatchObject({
        exitCode: 1, stdout: '', stderr: expect.stringContaining('No check target was specified.'),
      });
      expect(prompt).not.toHaveBeenCalled();
    } finally {
      prompt.mockReset();
      if (original) Object.defineProperty(stdin, 'isTTY', original);
      else Reflect.deleteProperty(stdin, 'isTTY');
    }
  });
});
