import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';
import { runCLI, normalizeOutputPaths } from '../helpers/run-cli.js';
import { parse, stringify } from 'yaml';

describe('config command integration', () => {
  // These tests use real file system operations with XDG_CONFIG_HOME override
  let tempDir: string;
  let originalEnv: NodeJS.ProcessEnv;

  beforeEach(() => {
    // Create unique temp directory for each test
    tempDir = path.join(os.tmpdir(), `xirang-config-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
    fs.mkdirSync(tempDir, { recursive: true });

    // Save original env and set XDG_CONFIG_HOME
    originalEnv = { ...process.env };
    process.env.XDG_CONFIG_HOME = tempDir;

  });

  afterEach(() => {
    // Restore original env
    process.env = originalEnv;

    // Clean up temp directory
    fs.rmSync(tempDir, { recursive: true, force: true });

    // Reset module cache to pick up new XDG_CONFIG_HOME
    vi.resetModules();
  });

  it.each([
    ['retired optimization', JSON.stringify({ optimization: { enabled: false, directionLimit: 4 } }), 'optimization'],
    ['obsolete fields', JSON.stringify({ profile: 'expanded', workflows: [], delivery: 'skills' }), 'profile'],
  ])('keeps requested config data separate from JSON diagnostics for %s', async (_name, source, warning) => {
    fs.mkdirSync(path.join(tempDir, 'xirang'), { recursive: true });
    const file = path.join(tempDir, 'xirang', 'config.json');
    fs.writeFileSync(file, source);
    const result = await runCLI(['config', 'list', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout).data).toHaveProperty('featureFlags');
    const diagnostics = JSON.parse(result.stdout).diagnostics;
    expect(diagnostics).toContainEqual(expect.objectContaining({ message: expect.stringContaining(warning) }));
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('documents project configuration without creating a workspace', async () => {
    const result = await runCLI(['config'], { cwd: tempDir });
    expect(result.exitCode).toBe(0);
    expect(result.stdout).not.toContain('configVersion');
    expect(result.stdout).toContain('model.outline.depth');
    expect(result.stdout).toContain('config check');
    expect(fs.existsSync(path.join(tempDir, '.xirang'))).toBe(false);
  });

  function installDefaultPolicies() {
    const dir = path.join(tempDir, '.xirang', 'references', 'quality');
    fs.mkdirSync(dir, { recursive: true });
    fs.mkdirSync(path.join(dir, '..', 'model'), { recursive: true });
    fs.writeFileSync(path.join(dir, '..', 'model', 'maintenance.md'), 'Maintenance');
    fs.writeFileSync(path.join(dir, 'review-after-corrections.md'), 'Corrections');
    fs.writeFileSync(path.join(dir, 'review-after-optimization.md'), 'Retained improvements');
  }

  it.each([undefined, 0, 4])('projects only model.outline.depth when the old key is present (configured depth %s)', async depth => {
    installDefaultPolicies();
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    const source = stringify({ extensions: [], architecture: { outline: { definitionDepth: 7 } },
      ...(depth === undefined ? {} : { model: { outline: { depth } } }) });
    fs.writeFileSync(file, source);
    const selected = await runCLI(['config', 'project', '--select', 'model.outline.depth', '--json'], { cwd: tempDir });
    expect(selected.exitCode).toBe(0);
    expect(JSON.parse(selected.stdout).data).toEqual({ model: { outline: { depth: depth ?? 2 } } });
    const effective = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    expect(effective.exitCode).toBe(0);
    expect(JSON.parse(effective.stdout).data).not.toHaveProperty('architecture');
    expect(JSON.parse(effective.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'CONFIG_KEY_UNKNOWN',
      level: 'warning', scope: expect.objectContaining({ ref: 'architecture' }) }));
    const old = await runCLI(['config', 'project', '--select', 'architecture.outline.definitionDepth', '--json'], { cwd: tempDir });
    expect(old.exitCode).toBe(1);
    expect(JSON.parse(old.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'CONFIG_SELECTION_INVALID',
      candidates: expect.arrayContaining(['model.outline.depth']) }));
    const check = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(check.exitCode).toBe(1);
    expect(JSON.parse(check.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'CONFIG_KEY_UNKNOWN',
      level: 'error', scope: expect.objectContaining({ ref: 'architecture' }) }));
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('prints the selected guidance verbatim with its source and never falls back after a read failure', async () => {
    installDefaultPolicies();
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    const writeConfig = (fields = {}) => fs.writeFileSync(file, stringify({ schema: 'semantic-model', ...fields }));
    const read = (field: string) => runCLI(['config', 'project', '--read', field], { cwd: tempDir });
    const custom = path.join(tempDir, 'my guidance.md');
    const body = '# Custom\n\n  exact <content> & spaces\n';
    fs.writeFileSync(custom, body);
    writeConfig({ decomposition: custom });
    expect(await read('decomposition')).toMatchObject({ exitCode: 0, stdout: `# decomposition: ${custom}\n${body}` });
    writeConfig({ decomposition: 'my guidance.md' });
    expect(await read('decomposition')).toMatchObject({ exitCode: 0, stdout: `# decomposition: my guidance.md\n${body}` });
    fs.unlinkSync(custom);
    expect(await read('decomposition')).toMatchObject({ exitCode: 1, stdout: '' });
  });

  it('selects both model guidance paths but reads one complete file at a time', async () => {
    installDefaultPolicies();
    const config = path.join(tempDir, '.xirang', 'config.yaml');
    const project = (...args: string[]) => runCLI(['config', 'project', ...args], { cwd: tempDir });
    const read = (field: string) => project('--read', field);
    const decomposition = 'split.md';
    const modelMaintenance = '维护 policy.md';
    fs.writeFileSync(path.join(tempDir, decomposition), 'Split');
    fs.writeFileSync(config, stringify({ decomposition }));
    expect(await read('modelMaintenance')).toMatchObject({ exitCode: 0, stdout: '# modelMaintenance: .xirang/references/model/maintenance.md\nMaintenance' });
    fs.writeFileSync(config, stringify({ decomposition, modelMaintenance }));
    const selected = await project('--select', 'modelMaintenance', '--select', 'decomposition', '--json');
    expect(JSON.parse(selected.stdout).data).toEqual({ modelMaintenance, decomposition });
    expect(await read('modelMaintenance')).toMatchObject({ exitCode: 1, stdout: '' });
    expect(await read('decomposition')).toMatchObject({ exitCode: 0, stdout: '# decomposition: split.md\nSplit' });
    fs.writeFileSync(path.join(tempDir, modelMaintenance), 'Local\n  custom policy\n');
    expect(await read('modelMaintenance')).toMatchObject({ exitCode: 0, stdout: `# modelMaintenance: ${modelMaintenance}\nLocal\n  custom policy\n` });
    for (const args of [['--read', 'decomposition'], ['--select', 'decomposition'], ['--json']]) {
      expect((await project('--read', 'modelMaintenance', ...args)).exitCode).not.toBe(0);
    }
  });

  it('rejects repeated reads instead of silently returning only the last file', async () => {
    installDefaultPolicies();
    fs.writeFileSync(path.join(tempDir, '.xirang', 'config.yaml'), 'extensions: []\n');
    expect(await runCLI(['config', 'project', '--read', 'correctionReview', '--read', 'optimizationReview'], { cwd: tempDir }))
      .toMatchObject({ exitCode: 1, stdout: '' });
  });

  it('treats unclaimed reach as an unknown field and never reads it as guidance', async () => {
    installDefaultPolicies();
    const config = path.join(tempDir, '.xirang', 'config.yaml');
    const source = stringify({ extensions: [], context: 'retained', reach: 'docs/missing.md' });
    fs.writeFileSync(config, source);
    const project = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    expect(project.exitCode).toBe(0);
    const { data } = JSON.parse(project.stdout);
    expect(data.context).toBe('retained');
    expect(data).not.toHaveProperty('reach');
    const check = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(check.exitCode).toBe(1);
    expect(JSON.parse(check.stdout).diagnostics.filter(issue => issue.scope.ref === 'reach')).toEqual([
      expect.objectContaining({ code: 'CONFIG_KEY_UNKNOWN', message: expect.stringContaining('Unknown configuration field') }),
    ]);
    expect((await runCLI(['config', 'project', '--select', 'reach'], { cwd: tempDir })).exitCode).not.toBe(0);
    expect(await runCLI(['config', 'project', '--read', 'reach'], { cwd: tempDir })).toMatchObject({
      exitCode: 1, stdout: '', stderr: expect.stringContaining('expected one of'),
    });
    expect(fs.readFileSync(config, 'utf8')).toBe(source);
  });

  it.each([
    ['reassessment', 'correctionReview', 'optimizationReview'],
    ['optReassessment', 'optimizationReview', 'correctionReview'],
  ])('blocks %s without substituting a default or a competing policy', async (old, key, other) => {
    installDefaultPolicies();
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    const config = (...args: string[]) => runCLI(['config', ...args], { cwd: tempDir });
    for (const extra of [{}, { [key]: 'current.md' }]) {
      const source = stringify({ [old]: 'previous.md', ...extra });
      fs.writeFileSync(file, source);
      const read = await config('project', '--read', key);
      expect(read).toMatchObject({ exitCode: 1, stdout: '' });
      for (const field of [old, key]) expect(read.stderr).toContain(field);
      expect((await config('project', '--read', other)).exitCode).toBe(0);
      for (const args of [[], ['--select', key, '--select', other]]) {
        const result = await config('project', ...args, '--json');
        expect(result.exitCode).toBe(1);
        const { data, diagnostics } = JSON.parse(result.stdout);
        expect(data).not.toHaveProperty(key);
        expect(data).toHaveProperty(other);
        expect(diagnostics).toContainEqual(expect.objectContaining({ code: 'CONFIG_KEY_UNKNOWN', scope: expect.objectContaining({ ref: old }),
          message: `Incompatible configuration field \`${old}\`.`, suggestion: expect.stringContaining(`Use \`${key}\` instead.`),
        }));
      }
      const check = await config('check', '--json');
      expect(check.exitCode).toBe(1);
      expect(JSON.parse(check.stdout).data.fields).toContainEqual(expect.objectContaining({
        path: key, source: Object.hasOwn(extra, key) ? 'ignored' : 'absent',
      }));
      for (const option of ['--select', '--read']) expect((await config('project', option, old)).exitCode).not.toBe(0);
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
    }
  });

  it('reads each policy independently and reports missing defaults separately', async () => {
    installDefaultPolicies();
    const dir = path.join(tempDir, '.xirang');
    const config = path.join(dir, 'config.yaml');
    const read = (key: string) => runCLI(['config', 'project', '--read', key], { cwd: tempDir });
    const custom = 'rules/复审 a.md';
    fs.mkdirSync(path.join(tempDir, 'rules'));
    fs.writeFileSync(path.join(tempDir, custom), 'Custom\n');
    for (const key of ['correctionReview', 'optimizationReview']) {
      const file = key === 'correctionReview' ? custom : path.join(tempDir, custom);
      fs.writeFileSync(config, stringify({ [key]: file }));
      expect(await read(key)).toMatchObject({ stdout: '# ' + key + ': ' + file + '\nCustom\n', exitCode: 0 });
      const other = key === 'correctionReview' ? 'optimizationReview' : 'correctionReview';
      expect((await read(other)).stdout).toContain(other === 'correctionReview' ? 'Corrections' : 'Retained improvements');
    }
    fs.writeFileSync(config, stringify({ extensions: [] }));
    for (const name of ['review-after-corrections.md', 'review-after-optimization.md']) fs.unlinkSync(path.join(dir, 'references', 'quality', name));
    fs.unlinkSync(path.join(dir, 'references', 'model', 'maintenance.md'));
    const report = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(report.exitCode).toBe(1);
    const missing = JSON.parse(report.stdout).diagnostics.filter(issue => issue.code === 'CONFIG_REFERENCE_UNREADABLE');
    for (const field of ['modelMaintenance', 'correctionReview', 'optimizationReview']) {
      expect(missing).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ ref: field }) }));
      expect(await read(field)).toMatchObject({ exitCode: 1, stderr: expect.stringContaining('xirang update') });
    }
  });

  it('preserves valid fields without substituting a policy for an invalid choice', async () => {
    installDefaultPolicies();
    const config = path.join(tempDir, '.xirang', 'config.yaml');
    const source = stringify({ modelMaintenance: { inline: 'invalid' }, correctionReview: '../invalid', optimizationReview: 'rules\\invalid.md', hooks: { 'seal.before': ['Old'], 'apply.after': ['New'] } });
    fs.writeFileSync(config, source);
    const result = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    const values = JSON.parse(result.stdout).data;
    expect(values.hooks).toEqual({ 'apply.after': ['New'] });
    expect(result.stdout).toContain('seal.before');
    for (const field of ['modelMaintenance', 'correctionReview', 'optimizationReview']) {
      expect(values).not.toHaveProperty(field);
      const issue = JSON.parse(result.stdout).diagnostics.find(issue => issue.scope.ref === field);
      expect(issue).toMatchObject({ code: 'CONFIG_VALUE_INVALID', level: 'warning' });
      expect(issue.message).not.toContain('using default');
      expect(await runCLI(['config', 'project', '--read', field], { cwd: tempDir })).toMatchObject({ exitCode: 1, stdout: '', stderr: expect.stringContaining('stop-dependent-work') });
    }
    expect(fs.readFileSync(config, 'utf8')).toBe(source);
  });

  it.each(['decomposition', 'modelMaintenance', 'correctionReview', 'optimizationReview'])('delivers recovery actions and a migration hint only for root filenames (%s)', async field => {
    installDefaultPolicies();
    const config = path.join(tempDir, '.xirang', 'config.yaml');
    for (const [file, migrateBareName] of [
      ['method', true], ['method.md', true], ['docs/method.md', false],
    ] as const) {
      fs.writeFileSync(config, stringify({ schema: 'semantic-model', [field]: file }));
      const result = await runCLI(['config', 'project', '--read', field], { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      expect(result.stdout).toBe('');
      expect(result.stderr).toContain(field);
      expect(result.stderr).toContain(file);
      const actions = result.stderr.match(/^Agent actions: (.+)$/m)?.[1].match(/`([^`]+)`/g)?.map(action => action.slice(1, -1));
      const expected = ['do-not-substitute-policy', 'report-to-user', 'stop-dependent-work'];
      if (migrateBareName) expected.push('replace-bare-name-with-file-path');
      expect(actions?.sort()).toEqual(expected.sort());
    }
  });

  it('fails guidance reads on a missing configuration instead of returning default files', async () => {
    installDefaultPolicies();
    fs.writeFileSync(path.join(tempDir, '.xirang', 'references', 'model', 'decomposition.md'), 'Decomposition');
    const project = (...args: string[]) => runCLI(['config', 'project', ...args], { cwd: tempDir });
    for (const field of ['decomposition', 'modelMaintenance', 'correctionReview', 'optimizationReview']) {
      const result = await project('--read', field);
      expect(result).toMatchObject({ exitCode: 1, stdout: '' });
      expect(result.stderr.match(/\b(?:error|warning|info)\[\w+\]/g)).toEqual(['error[CONFIG_FILE_MISSING]']);
      expect(result.stderr).toMatch(/`xirang setup`[\s\S]*`stop-dependent-work`/);
    }
    // Optional guidance and ordinary queries still work, so the project can be inspected.
    expect(await project('--read', 'git.commitGuide')).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
    expect(JSON.parse((await project('--select', 'git.isolation', '--json')).stdout)).toEqual({ success: true, data: { git: { isolation: 'ask' } } });
  });

  it('selects isolated hook points and diagnoses invalid stages without losing valid content', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(path.join(dir, 'references', 'model'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'references', 'model', 'decomposition.md'), 'Guidance');
    const source = stringify({ schema: 'semantic-model', hooks: {
      'explore.before': ['One question\nKeep <content>'], 'apply.before': ['Scope', 123, ''], 'build.before': [], 'planner.before': ['Unsupported'], 'optimizer.before': ['Optimize'], 'reviewer.before': ['Review'], 'experimenter.before': ['Experiment'],
      'design.before': ['Artifact rule'],
    } });
    fs.writeFileSync(path.join(dir, 'config.yaml'), source);
    const selected = await runCLI(['config', 'project', '--select', 'hooks.explore.before', '--json'], { cwd: tempDir });
    expect(selected.exitCode).toBe(0);
    expect(JSON.parse(selected.stdout).data).toEqual({ hooks: { 'explore.before': ['One question\nKeep <content>'] } });
    expect(JSON.parse(selected.stdout).diagnostics.map(issue => issue.code)).toEqual(['CONFIG_ISSUES_OMITTED', 'HOOK_SCOPE_PROJECT_ONLY']);

    const combined = await runCLI(['config', 'project', '--select', 'hooks.apply.before', '--select', 'hooks.design.before', '--json'], { cwd: tempDir });
    expect(JSON.parse(combined.stdout).data).toEqual({ hooks: { 'apply.before': ['Scope'], 'design.before': ['Artifact rule'] } });
    const empty = await runCLI(['config', 'project', '--select', 'hooks.build.before', '--json'], { cwd: tempDir });
    expect(JSON.parse(empty.stdout).data).toEqual({ hooks: { 'build.before': [] } });
    const bad = await runCLI(['config', 'project', '--select', 'hooks.planner.before', '--json'], { cwd: tempDir });
    expect(bad.exitCode).toBe(1);
    expect(JSON.parse(bad.stdout).diagnostics).toContainEqual(expect.objectContaining({
      code: 'CONFIG_SELECTION_INVALID', candidates: expect.arrayContaining(['hooks.reviewer.before', 'git', 'git.merge']),
    }));
    installDefaultPolicies();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stdout).data.fields.find(field => field.path === 'hooks').value).toEqual({
      'explore.before': ['One question\nKeep <content>'], 'apply.before': ['Scope'], 'build.before': [], 'optimizer.before': ['Optimize'],
      'reviewer.before': ['Review'], 'experimenter.before': ['Experiment'], 'design.before': ['Artifact rule'],
    });
    const fields = JSON.parse(checked.stdout).diagnostics.map(issue => issue.scope.ref);
    expect(fields).toEqual(expect.arrayContaining(['hooks.planner.before', 'hooks.apply.before.1', 'hooks.apply.before.2']));
    expect(fs.readFileSync(path.join(dir, 'config.yaml'), 'utf8')).toBe(source);
  });

  it.each([
    ['scalar container', 'invalid', undefined, 'hooks'],
    ['null container', null, undefined, 'hooks'],
    ['array container', ['invalid'], undefined, 'hooks'],
    ['non-array stage', { 'explore.before': 'invalid', 'apply.before': ['  Preserve <content>\nsecond line  '], 'build.before': [] },
      { 'apply.before': ['  Preserve <content>\nsecond line  '], 'build.before': [] }, 'hooks.explore.before'],
  ])('warns on %s during ordinary project reads and preserves valid siblings', async (_name, hooks, expected, field) => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const file = path.join(dir, 'config.yaml');
    const source = stringify({ schema: 'semantic-model', context: 'Shared context', hooks });
    fs.writeFileSync(file, source);
    const result = await runCLI(['config', 'project', '--select', 'hooks', '--select', 'context', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout).data).toEqual({ hooks: expected ?? {}, context: 'Shared context' });
    const diagnostics = JSON.parse(result.stdout).diagnostics;
    expect(diagnostics).toContainEqual(expect.objectContaining({ code: 'CONFIG_VALUE_INVALID', level: 'warning', scope: expect.objectContaining({ ref: field }) }));
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('aggregates strict project errors without changing either config file', async () => {
    // macOS getcwd resolves /var → /private/var; compare against the real path the CLI reports.
    const dir = path.join(fs.realpathSync(tempDir), '.xirang');
    fs.mkdirSync(dir);
    const source = 'schema: semantic-model\napply:\n  defaultIsolaton: branch\nhooks:\n  unknown: [Rule]\n';
    fs.writeFileSync(path.join(dir, 'config.yaml'), source);
    fs.writeFileSync(path.join(dir, 'config.yml'), 'ignored: true\n');
    installDefaultPolicies();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    const report = JSON.parse(result.stdout).data;
    expect(report.file).toEqual({ path: path.join(dir, 'config.yaml'), present: true, unusedFiles: [path.join(dir, 'config.yml')] });
    const text = await runCLI(['config', 'check'], { cwd: tempDir });
    expect(text.stdout.split('\n')[0]).toContain(report.file.path);
    expect(text.stdout.split('\n')[0]).toContain(report.file.unusedFiles[0]);
    expect(text.stdout.split('\n')[0]).toMatch(/\binvalid\b/);
    const errors = JSON.parse(result.stdout).diagnostics;
    expect(errors).toEqual(expect.arrayContaining([
      expect.objectContaining({ level: 'error', scope: expect.objectContaining({ ref: 'apply.defaultIsolaton' }) }),
      expect.objectContaining({ level: 'error', scope: expect.objectContaining({ ref: 'hooks.unknown' }) }),
    ]));
    expect(fs.readFileSync(path.join(dir, 'config.yaml'), 'utf8')).toBe(source);
    expect(fs.readFileSync(path.join(dir, 'config.yml'), 'utf8')).toBe('ignored: true\n');
  });

  it('distinguishes an effective fallback from an explicit value and summarizes unselected issues', async () => {
    const dir = path.join(fs.realpathSync(tempDir), '.xirang');
    const file = path.join(dir, 'config.yaml');
    installDefaultPolicies();
    fs.writeFileSync(path.join(tempDir, 'method.md'), 'Guidance');
    fs.writeFileSync(file, 'extensions: []\ndecomposition: method.md\ngit:\n  isolation: maybe\napply:\n  x: true\n');
    const project = (...args: string[]) => runCLI(['config', 'project', ...args], { cwd: tempDir });
    const selected = await project('--select', 'git.isolation', '--json');
    expect(selected).toMatchObject({ exitCode: 0, stderr: '' });
    const { data, diagnostics } = JSON.parse(selected.stdout);
    expect(data).toEqual({ git: { isolation: 'ask' } });
    const fallback = expect.objectContaining({ code: 'CONFIG_VALUE_INVALID', level: 'warning',
      scope: { kind: 'config', ref: 'git.isolation', file, line: 4 }, affects: ['git.isolation'],
      message: expect.stringMatching(/maybe.*ask/),
    });
    const omitted = (count: number) => expect.objectContaining({ code: 'CONFIG_ISSUES_OMITTED', level: 'info',
      message: expect.stringMatching(new RegExp(`^${count}\\b`)), suggestion: expect.stringContaining('xirang config check'),
    });
    expect(diagnostics).toEqual([fallback, omitted(1)]);
    const unrelated = await project('--select', 'proseLanguage', '--json');
    expect(JSON.parse(unrelated.stdout)).toMatchObject({ success: true, data: {}, diagnostics: [omitted(2)] });
    const text = await project('--select', 'git.isolation');
    const lines = text.stdout.trimEnd().split('\n');
    expect(lines.at(-1)).toBe('# 1 warning affects git.isolation (see stderr)');
    expect(parse(lines.slice(0, -1).join('\n'))).toEqual(data);
    expect(text.stderr).toMatch(/warning\[CONFIG_VALUE_INVALID\].*git\.isolation.*maybe.*ask/);
    expect(text.stderr).not.toContain('apply.x');

    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    const checked = JSON.parse(result.stdout);
    expect(checked.diagnostics).toContainEqual(expect.objectContaining({ code: 'CONFIG_VALUE_INVALID', level: 'error',
      scope: { kind: 'config', ref: 'git.isolation', file, line: 4 } }));
    expect(checked.data).toMatchObject({ valid: false, checkable: true });
    expect(Object.keys(checked.data).sort()).toEqual(['checkable', 'fields', 'file', 'valid']);
    expect(checked.data.fields.filter(field => field.path === 'git.isolation')).toEqual([
      expect.objectContaining({ value: 'ask', source: 'fallback' }),
    ]);
  });

  it('reports the language alias and renders repeated effective values without YAML anchors', async () => {
    const dir = path.join(tempDir, '.xirang');
    installDefaultPolicies();
    fs.writeFileSync(path.join(tempDir, 'method.md'), 'Guidance');
    fs.mkdirSync(path.join(tempDir, 'extras'));
    fs.writeFileSync(path.join(tempDir, 'extras', 'extension.yaml'), 'name: extras\nhooks: {}\n');
    fs.writeFileSync(path.join(dir, 'config.yaml'), [
      'extensions: [extras]', 'decomposition: method.md', 'docLanguage: 中文',
      'extras:', '  first: &shared {mode: strict}', '  second: *shared', '',
    ].join('\n'));
    const json = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    const { data } = JSON.parse(json.stdout);
    expect(json.exitCode).toBe(0);
    expect(data.fields).toContainEqual(expect.objectContaining({ path: 'proseLanguage', source: 'alias:docLanguage', value: '中文' }));
    const text = await runCLI(['config', 'check'], { cwd: tempDir });
    const [conclusion, ...body] = text.stdout.split('\n');
    expect(conclusion).toMatch(/\bvalid\b/);
    expect(body.join('\n')).not.toMatch(/[&*](?:a\d+|rules)\b/);
    expect(parse(body.join('\n'))).toEqual(data);
  });

  it('preserves JSON mode when --select is missing its value', async () => {
    const result = await runCLI(['config', 'project', '--select', '--json'], { cwd: tempDir });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false,
      diagnostics: [expect.objectContaining({ code: 'ARGUMENT_INVALID', message: expect.stringContaining('--select') })],
    });
  });

  it('reports ignored inputs as warnings and keeps effective rule contents and sources', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(path.join(dir, 'references', 'model'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'references', 'model', 'decomposition.md'), 'Guidance');
    const source = stringify({ extensions: [], schema: 'semantic-model', context: 'URL <x> & "quoted"\nline', optimization: { enabled: false }, hooks: { 'semantic-delta.before': ['A < B\nsecond line'], 'proposal.before': ['Other'] } });
    const file = path.join(dir, 'config.yaml');
    fs.writeFileSync(file, source);
    installDefaultPolicies();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(0);
    const report = JSON.parse(result.stdout).data;
    expect(report.fields.some(field => field.path === 'optimization')).toBe(false);
    expect(report.fields).toEqual(expect.arrayContaining([
      expect.objectContaining({ path: 'context', source: 'explicit', value: 'URL <x> & "quoted"\nline' }),
      expect.objectContaining({ path: 'git.isolation', source: 'default', value: 'ask' }),
    ]));
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'CONFIG_FIELD_RETIRED', level: 'warning',
      scope: expect.objectContaining({ ref: 'optimization.enabled' }),
      message: 'Configuration field `optimization.enabled` is retired and ignored.', suggestion: expect.stringContaining('Remove `optimization.enabled`.'),
    }));
    const selected = await runCLI(['config', 'project', '--select', 'hooks.semantic-delta.before', '--json'], { cwd: tempDir });
    expect(JSON.parse(selected.stdout).data).toEqual({ hooks: { 'semantic-delta.before': ['A < B\nsecond line'] } });
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it.each([
    ['missing', undefined, 'CONFIG_FILE_MISSING'],
    ['malformed', 'hooks: [', 'CONFIG_UNREADABLE'],
    ['non-object', '[]', 'CONFIG_VALUE_INVALID'],
    ['unknown key', 'configVersion: 3\n', 'CONFIG_KEY_UNKNOWN'],
    ['bad values and reference', 'model: { outline: { depth: -1 } }\ndecomposition: missing.md\n', 'CONFIG_VALUE_INVALID'],
  ])('reports %s configuration without creating or repairing files', async (_name, source, code) => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const file = path.join(dir, 'config.yaml');
    if (source !== undefined) fs.writeFileSync(file, source);
    installDefaultPolicies();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    const report = JSON.parse(result.stdout).data;
    expect(report.valid).toBe(false);
    const errors = JSON.parse(result.stdout).diagnostics;
    expect(errors).toContainEqual(expect.objectContaining({ code, level: 'error' }));
    if (!source) {
      expect(report.file.present).toBe(false);
      expect(result.stdout).not.toContain('ENOENT');
    }
    if (['missing', 'malformed', 'non-object'].includes(_name)) expect(report).toMatchObject({ checkable: false, fields: [] });
    expect(errors.filter(issue => issue.repair)).toHaveLength(source === undefined ? 0 : 1);
    const reportedPath = path.join(fs.realpathSync(path.dirname(file)), path.basename(file));
    for (const issue of errors.filter(issue => !issue.code.startsWith('EXTENSION_'))) {
      expect(issue.scope.file).toBe(reportedPath);
      if (issue.code !== code) expect(issue).not.toHaveProperty('repair');
    }
    if (source === undefined) expect(fs.existsSync(file)).toBe(false);
    else expect(fs.readFileSync(file, 'utf8')).toBe(source);
    if (_name === 'bad values and reference') {
      expect(errors).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ ref: 'decomposition' }), code: 'CONFIG_REFERENCE_UNREADABLE',
        message: expect.stringMatching(/^Cannot read `decomposition` at `[^`]+` \(`[^`]+`\)\.$/) }));
      expect(report.fields).toContainEqual(expect.objectContaining({ path: 'model.outline.depth', source: 'fallback', value: 2 }));
    }
  });

  it.each(['hooks: [bad\n# PRIVATE', 'context: "bad\n# PRIVATE', 'hooks: *missing\n# PRIVATE',
    'broken # PRIVATE', 'extensions: [true] # PRIVATE', '%YAML 1.1\n---\n<<: {context: 123, hooks: {}} # PRIVATE',
    '%YAML 1.1\n---\ncontext: 456\n<<: {context: PRIVATE}', 'git: {isolation: []} # PRIVATE',
  ])('offers the installed template without exposing other settings in %j', async source => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, source + '\n');
    for (const command of ['project', 'check']) {
      const result = await runCLI(['config', command, '--json'], { cwd: tempDir });
      const issues = JSON.parse(result.stdout).diagnostics;
      const issue = issues.find(item => item.repair);
      expect(issue?.repair).toMatchObject({ agentPrompt: expect.any(String), templatePath: expect.stringContaining('project.yaml') });
      const text = await runCLI(['config', command], { cwd: tempDir });
      expect(text.stderr).toContain(issue.repair.templatePath);
      expect(text.stderr + result.stderr).not.toContain('PRIVATE');
    }
    expect(fs.readFileSync(file, 'utf8')).toBe(source + '\n');
  });

  it.each([
    ['context: first\ncontext: private', 'context', 2],
    ['context: first\n&key context: private', 'context', 2],
    ['hooks:\n  apply.before: []\n  apply.before: private', 'apply.before', 3],
    ['git:\r\n  isolation: ask\r\n  "isolation": private', '"isolation"', 3],
  ] as const)('locates the repeated YAML key in %s', async (source, key, line) => {
    const prefix = source.slice(0, source.lastIndexOf(key));
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, source + '\n');
    for (const command of ['project', 'check']) {
      const result = await runCLI(['config', command, '--json'], { cwd: tempDir });
      expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ code: 'CONFIG_UNREADABLE',
        message: expect.stringContaining('line ' + line), repair: { templatePath: expect.stringContaining('project.yaml'),
          location: { line, column: prefix.split('\n').at(-1)!.length + 1, offset: Buffer.byteLength(prefix) } } });
      expect(result.stderr).not.toContain('private');
    }
  });

  it.each([
    ['bad key at the start of a line', 'context: private\ninvalid key\n'],
    ['syntax error beside an explicit old reference', 'decomposition: xirang-semantic-refinement.md\ncontext: [\n'],
    ['conversion error beside an aliased old reference', 'old: &old xirang-semantic-refinement.md\ndecomposition: *old\ncontext: *missing\n'],
    ['conversion error beside a merged old reference', '%YAML 1.1\n---\n<<: {decomposition: xirang-semantic-refinement.md}\ncontext: *missing\n'],
  ])('does not infer effective fields from damaged project YAML: %s', async (_name, source) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, source);
    installDefaultPolicies();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    const report = JSON.parse(result.stdout).data;
    expect(report).toMatchObject({ checkable: false, valid: false });
    expect(report).not.toHaveProperty('effective');
    expect(report.fields).toEqual([]);
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues.map(issue => issue.code)).toEqual(['CONFIG_UNREADABLE']);
    const { repair } = issues[0];
    expect(repair.templatePath).toContain('project.yaml');
    expect(parse(fs.readFileSync(repair.templatePath, 'utf8'))).toMatchObject({ schema: 'semantic-model', extensions: ['git'] });
    expect(result.stderr).not.toContain('xirang-semantic-refinement.md');
    expect(result.stderr).not.toContain('private');
    const query = await runCLI(['config', 'project', '--select', 'context', '--json'], { cwd: tempDir });
    expect(query).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(query.stdout).diagnostics[0].repair).toEqual(repair);
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('checks independent references and reports incompatible fields without rewriting valid values', async () => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    const source = '%YAML 1.1\n---\nextensions: []\ncontext: retained\n<<: {stageRules: {explore: [one]}}\ndecomposition: xirang-semantic-refinement.md\n';
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, source);
    installDefaultPolicies();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).data).toMatchObject({ checkable: true, valid: false });
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues).toEqual([
      expect.objectContaining({ scope: expect.objectContaining({ ref: 'stageRules' }), code: 'CONFIG_KEY_UNKNOWN' }),
      expect.objectContaining({ scope: expect.objectContaining({ ref: 'decomposition' }), code: 'CONFIG_REFERENCE_UNREADABLE' }),
    ]);
    expect(issues[0].repair.templatePath).toContain('project.yaml');
    expect(issues[1]).not.toHaveProperty('repair');
    const project = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    expect(project.exitCode).toBe(1);
    expect(JSON.parse(project.stdout).data).toMatchObject({ context: 'retained', hooks: {} });
    expect(JSON.parse(project.stdout).diagnostics[0].repair).toEqual(issues[0].repair);
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('keeps independent values and reference diagnostics when schema is an invalid mapping', async () => {
    const dir = path.join(tempDir, '.xirang');
    const source = 'extensions: []\nschema: {toString: 3}\ncontext: retained\ndecomposition: xirang-semantic-refinement.md\n';
    const file = path.join(dir, 'config.yaml');
    fs.mkdirSync(dir);
    fs.writeFileSync(file, source);
    const project = await runCLI(['config', 'project', '--select', 'context', '--json'], { cwd: tempDir });
    expect(project.exitCode).toBe(0);
    expect(JSON.parse(project.stdout).data).toEqual({ context: 'retained' });
    installDefaultPolicies();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stdout).data).toMatchObject({ checkable: true, fields: expect.arrayContaining([
      expect.objectContaining({ path: 'context', value: 'retained' }),
      expect.objectContaining({ path: 'decomposition', value: 'xirang-semantic-refinement.md' }),
    ]) });
    const issues = JSON.parse(checked.stdout).diagnostics;
    expect(issues.map(issue => [issue.scope.ref, issue.code])).toEqual([
      ['schema', 'CONFIG_VALUE_INVALID'], ['decomposition', 'CONFIG_REFERENCE_UNREADABLE'],
    ]);
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('only warns about a cyclic retired setting and still checks independent fields', async () => {
    const dir = path.join(tempDir, '.xirang');
    const references = path.join(dir, 'references');
    const file = path.join(dir, 'config.yaml');
    const source = 'extensions: []\noptimization: &opt {loop: *opt, enabled: true}\ncontext: retained\ndecomposition: present.md\n';
    fs.mkdirSync(references, { recursive: true });
    fs.writeFileSync(path.join(tempDir, 'present.md'), 'Guidance');
    fs.writeFileSync(file, source);
    installDefaultPolicies();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode, checked.stderr).toBe(0);
    const report = JSON.parse(checked.stdout).data;
    expect(report).toMatchObject({ checkable: true, valid: true, fields: expect.arrayContaining([expect.objectContaining({ path: 'context', value: 'retained' })]) });
    expect(report.fields.some(field => field.path === 'optimization')).toBe(false);
    const issues = JSON.parse(checked.stdout).diagnostics;
    expect(issues.map(issue => [issue.scope.ref, issue.code])).toEqual([
      ['optimization', 'CONFIG_FIELD_RETIRED'], ['optimization.loop', 'CONFIG_FIELD_RETIRED'], ['optimization.enabled', 'CONFIG_FIELD_RETIRED'],
    ]);
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('handles an unknown cyclic configVersion without exposing obsolete metadata', async () => {
    const dir = path.join(tempDir, '.xirang');
    const file = path.join(dir, 'config.yaml');
    const source = 'extensions: []\nconfigVersion: &v [*v]\ndecomposition: xirang-semantic-refinement.md\n';
    fs.mkdirSync(dir);
    fs.writeFileSync(file, source);
    installDefaultPolicies();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    const report = JSON.parse(checked.stdout).data;
    expect(report).not.toHaveProperty('version');
    expect(report.fields.some(field => field.path === 'configVersion')).toBe(false);
    const issues = JSON.parse(checked.stdout).diagnostics;
    expect(issues.map(issue => [issue.scope.ref, issue.code])).toEqual([
      ['configVersion', 'CONFIG_KEY_UNKNOWN'], ['decomposition', 'CONFIG_REFERENCE_UNREADABLE'],
    ]);
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('reports YAML tag warnings as structured diagnostics without losing field errors', async () => {
    const dir = path.join(tempDir, '.xirang');
    const file = path.join(dir, 'config.yaml');
    const source = 'context: !wrong [one]\ndecomposition: xirang-semantic-refinement.md\n';
    fs.mkdirSync(dir);
    fs.writeFileSync(file, source);
    installDefaultPolicies();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stdout).data).toMatchObject({ checkable: true, valid: false });
    const issues = JSON.parse(checked.stdout).diagnostics;
    expect(issues).toEqual(expect.arrayContaining([
      expect.objectContaining({ level: 'warning', scope: expect.objectContaining({ ref: 'context', line: 1 }), message: expect.stringContaining('!wrong') }),
      expect.objectContaining({ scope: expect.objectContaining({ ref: 'context' }), code: 'CONFIG_VALUE_INVALID' }),
      expect.objectContaining({ scope: expect.objectContaining({ ref: 'decomposition' }), code: 'CONFIG_REFERENCE_UNREADABLE' }),
    ]));
    const projected = await runCLI(['config', 'project', '--select', 'decomposition', '--json'], { cwd: tempDir });
    expect(projected.exitCode).toBe(0);
    expect(JSON.parse(projected.stdout).data).toEqual({ decomposition: 'xirang-semantic-refinement.md' });
    expect(JSON.parse(projected.stdout).diagnostics).toEqual([
      expect.objectContaining({ code: 'CONFIG_ISSUES_OMITTED', level: 'info', message: expect.stringMatching(/^2\b/) }),
    ]);
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('rejects retired template selections and does not read their files', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'config.yaml'), 'schema: semantic-model\nextensions: []\ndecomposition: method.md\ngit: {commitMessage: {archive: missing.md}}\n');
    fs.writeFileSync(path.join(tempDir, 'method.md'), 'Method');
    installDefaultPolicies();
    const selected = await runCLI(['config', 'project', '--select', 'git.commitMessage', '--json'], { cwd: tempDir });
    expect(selected.exitCode).toBe(1);
    const checked = await runCLI(['config','check','--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(0);
    expect(JSON.parse(checked.stdout).data.fields.some(field => field.path.startsWith('git.commitMessage'))).toBe(false);
    expect(checked.stdout).toContain('CONFIG_FIELD_RETIRED');
  });

  it.each([
    ['git', 'commitMessage.archive'], ['git', 'commitMessage.merge'], ['git', 'commitMessage.boundary'],
    ['git', 'merge.messageFrom'], ['git', 'archive.commitMessage.convention'],
    ['git.merge', 'commitMessage.convention'], ['git.archive', 'commitMessage.convention'],
    ['git', 'merge.commitMessage'], ['', 'git.commitMessage'], ['', 'apply.defaultIsolation'],
  ])('rejects a literal dotted key under %s even when it spells a legacy path: %s', async (parent, key) => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const fragment = key + ': {}';
    const source = parent.split('.').filter(Boolean).reduceRight((child, part) => part + ': {' + child + '}', fragment);
    fs.writeFileSync(path.join(dir, 'config.yaml'), 'extensions: []\ndecomposition: method.md\n' + source + '\n');
    fs.writeFileSync(path.join(tempDir, 'method.md'), 'Method');
    installDefaultPolicies();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stdout).diagnostics[0]).toMatchObject({ code: 'CONFIG_KEY_UNKNOWN', scope: expect.objectContaining({ ref: [parent, key].filter(Boolean).join('.') }),
      message: expect.stringContaining('Unknown configuration field'), repair: { templatePath: expect.stringContaining('project.yaml') } });
    const read = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    expect(read.exitCode).toBe(0);
    expect(JSON.parse(read.stdout).diagnostics[0]).toMatchObject({ code: 'CONFIG_KEY_UNKNOWN', level: 'warning', repair: { templatePath: expect.stringContaining('project.yaml') } });
  });

  it('preserves colliding configuration key segments in both commands and encodings', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'config.yaml'), 'extensions: []\ndecomposition: method.md\n' +
      'git: {merge.strategy: bad, merge: {strategy: rebase}, commitMessage.archive: bad, commitMessage: {archive: retired}}\n');
    fs.writeFileSync(path.join(tempDir, 'method.md'), 'Method');
    installDefaultPolicies();
    for (const command of ['project', 'check']) {
      const text = await runCLI(['config', command], { cwd: tempDir });
      const json = await runCLI(['config', command, '--json'], { cwd: tempDir });
      const issues = JSON.parse(json.stdout).diagnostics;
      for (const field of [['git', 'merge.strategy'], ['git', 'merge', 'strategy'], ['git', 'commitMessage.archive']]) {
        expect(text.stderr).toContain('Field: ' + JSON.stringify(field));
        expect(issues.map(issue => issue.repair?.field)).toContainEqual(field);
      }
      expect(issues.filter(issue => issue.repair)).toHaveLength(3);
      for (const key of ['templatePath', 'agentPrompt']) expect(issues.filter(issue => issue.repair?.[key])).toHaveLength(1);
    }
  });

  it('keeps the source of a valid nested field when a literal dotted sibling is invalid', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'config.yaml'), 'extensions: []\ndecomposition: method.md\ngit: {merge.strategy: bad, merge: {strategy: ff-only}}\n');
    fs.writeFileSync(path.join(tempDir, 'method.md'), 'Method');
    installDefaultPolicies();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stdout).diagnostics[0].repair).toMatchObject({ templatePath: expect.stringContaining('project.yaml'), field: ['git', 'merge.strategy'] });
    expect(JSON.parse(checked.stdout).data.fields).toContainEqual(expect.objectContaining({ path: 'git.merge.strategy', value: 'ff-only', source: 'explicit' }));
    const selected = await runCLI(['config', 'project', '--select', 'git.merge.strategy', '--json'], { cwd: tempDir });
    expect(JSON.parse(selected.stdout)).toMatchObject({ success: true, data: { git: { merge: { strategy: 'ff-only' } } },
      diagnostics: [expect.objectContaining({ code: 'CONFIG_ISSUES_OMITTED' })],
    });
  });

  it('distinguishes retired commit templates from unknown siblings', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'config.yaml'), 'schema: semantic-model\nextensions: []\ndecomposition: method.md\ngit: {commitMessage: {archive: old.md, typo: bad.md}}\n');
    fs.writeFileSync(path.join(tempDir, 'method.md'), 'Method');
    installDefaultPolicies();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ ref: 'git.commitMessage.archive' }), code: 'CONFIG_FIELD_RETIRED' }));
    expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ ref: 'git.commitMessage.typo' }), code: 'CONFIG_KEY_UNKNOWN',
      level: 'error', repair: expect.objectContaining({ templatePath: expect.stringContaining('project.yaml') }) }));
  });

  it.each(['hooks', 'git'])('distinguishes direct and alias keys in %s diagnostics', async group => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const file = path.join(dir, 'config.yaml');
    installDefaultPolicies();
    for (const key of ['*policy', 'PRIVATE second line', 'bad.hook']) {
      const source = 'extensions: []\ncontext: &policy >-\n  PRIVATE\n  second line\n' + group + ':\n  ' + key + ' : [one]\n';
      fs.writeFileSync(file, source);
      const field = [group, key];
      const checkText = await runCLI(['config', 'check'], { cwd: tempDir });
      const checkJson = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
      expect(checkText.stderr).toContain('Field: ' + JSON.stringify(field));
      const checkIssue = JSON.parse(checkJson.stdout).diagnostics[0];
      expect(checkIssue.repair.field).toEqual(field);
      if (key === '*policy') {
        expect.soft(checkText.stderr + JSON.stringify(JSON.parse(checkJson.stdout).diagnostics)).not.toMatch(/PRIVATE|second line/);
      }
      const project = await runCLI(['config', 'project', '--select', 'git.isolation', '--json'], { cwd: tempDir });
      if (key === '*policy') expect(project.stdout).not.toContain('PRIVATE');
      expect(JSON.parse(project.stdout).diagnostics.map(issue => issue.code)).toEqual(['CONFIG_ISSUES_OMITTED']);
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
    }
  });

  it('keeps merged alias keys out of hook diagnostics', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    installDefaultPolicies();
    fs.writeFileSync(path.join(dir, 'config.yaml'), '%YAML 1.1\n---\nextensions: []\ncontext: &policy PRIVATE\nhooks:\n  <<: [{ *policy : [one] }]\n');
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(JSON.stringify(JSON.parse(result.stdout).diagnostics)).toContain('*policy');
    expect(JSON.stringify(JSON.parse(result.stdout).diagnostics)).not.toContain('PRIVATE');
  });

  it('does not echo a schema alias to project context in text or JSON', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const source = 'extensions: []\ncontext: &notes |\n  PRIVATE\n  second line\nschema: *notes\n';
    fs.writeFileSync(path.join(dir, 'config.yaml'), source);
    installDefaultPolicies();
    for (const args of [['project', '--select', 'schema'], ['check']]) {
      const text = await runCLI(['config', ...args], { cwd: tempDir });
      const json = await runCLI(['config', ...args, '--json'], { cwd: tempDir });
      expect.soft(text.stderr + JSON.stringify(JSON.parse(json.stdout).diagnostics)).not.toMatch(/PRIVATE|second line/);
      expect(text.stderr).toContain('Unsupported schema');
      expect(JSON.parse(json.stdout).diagnostics[0].repair).toMatchObject({ field: ['schema'], templatePath: expect.stringContaining('project.yaml') });
    }
  });

  it('preserves independent valid fields when the schema is invalid', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const source = 'schema: invalid\ncontext: Keep my background\ngit: { isolation: worktree }\n';
    const file = path.join(dir, 'config.yaml');
    fs.writeFileSync(file, source);
    const result = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout).data).toMatchObject({ context: 'Keep my background', git: { isolation: 'worktree' } });
    installDefaultPolicies();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stdout).data.fields).toContainEqual(expect.objectContaining({ path: 'context', value: 'Keep my background', source: 'explicit' }));
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it.each([
    { git: undefined, expected: 'ask', sourceKind: 'default' },
    { git: {}, expected: 'ask', sourceKind: 'default' },
    { git: { isolation: 'invalid' }, expected: 'ask', sourceKind: 'fallback' },
    { git: false, expected: 'ask', sourceKind: 'fallback' },
    { git: { isolation: 'worktree' }, expected: 'worktree', sourceKind: 'explicit' },
  ])('shares effective isolation defaults with check for $git', async ({ git, expected, sourceKind }) => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(path.join(dir, 'references', 'model'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'references', 'model', 'decomposition.md'), 'Guidance');
    const file = path.join(dir, 'config.yaml');
    const source = stringify({ schema: 'semantic-model', git });
    fs.writeFileSync(file, source);
    const queried = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    const effective = JSON.parse(queried.stdout).data;
    installDefaultPolicies();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    const report = JSON.parse(checked.stdout).data;
    expect(effective.git.isolation).toBe(expected);
    expect(report).not.toHaveProperty('effective');
    expect(report.fields).toContainEqual(expect.objectContaining({ path: 'git.isolation', value: expected, source: sourceKind }));
    for (const field of report.fields) {
      const actual = field.path.split('.').reduce((value: any, key: string) => value?.[key], effective);
      expect(field.value, field.path).toEqual(actual);
    }
    const selected = await runCLI(['config', 'project', '--select', 'git.isolation', '--json'], { cwd: tempDir });
    expect(JSON.parse(selected.stdout).data).toEqual({ git: { isolation: expected } });
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('explains invalid project configuration values without exposing raw schema messages', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const file = path.join(dir, 'config.yaml');
    const source = 'git: {isolation: whatever, branch: {deleteAfterArchive: 7}}\n';
    fs.writeFileSync(file, source);
    const selected = await runCLI(['config', 'project', '--select', 'git', '--json'], { cwd: tempDir });
    expect(selected.exitCode).toBe(0);
    const { data, diagnostics } = JSON.parse(selected.stdout);
    expect(data.git).toMatchObject({ isolation: 'ask', branch: { deleteAfterArchive: false } });
    expect(diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({ code: 'CONFIG_VALUE_INVALID', level: 'warning', scope: expect.objectContaining({ ref: 'git.isolation' }),
        message: 'Invalid value `whatever` for configuration field `git.isolation`; expected one of `ask`, `branch`, `worktree`, `none`; using default `ask`.',
      }),
      expect.objectContaining({ code: 'CONFIG_VALUE_INVALID', level: 'warning', scope: expect.objectContaining({ ref: 'git.branch.deleteAfterArchive' }),
        message: 'Invalid value `7` for configuration field `git.branch.deleteAfterArchive`; expected a boolean; using default `false`.',
      }),
    ]));
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it.each(['invalid', 123, ''])('aggregates independent rule errors with invalid schema %j', async schema => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const file = path.join(dir, 'config.yaml');
    const source = stringify({ schema, hooks: { unknown: ['Rule'], 'proposal.before': ['', 123, 'Valid'] } });
    fs.writeFileSync(file, source);
    installDefaultPolicies();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    const fields = JSON.parse(checked.stdout).diagnostics.filter(issue => issue.level === 'error').map(issue => issue.scope.ref);
    expect(fields).toEqual(expect.arrayContaining(['schema', 'hooks.unknown', 'hooks.proposal.before.0', 'hooks.proposal.before.1']));
    const values = JSON.parse(checked.stdout).data.fields;
    expect(values).toContainEqual(expect.objectContaining({ path: 'schema', value: 'semantic-model', source: 'fallback' }));
    expect(values).toContainEqual(expect.objectContaining({ path: 'hooks', value: { 'proposal.before': ['Valid'] } }));
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it.each(['git.archive.typo', 'git.merge.commitMessage.typo'])('rejects unknown nested Git field %s', async key => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const value: Record<string, unknown> = {};
    const { setNestedValue } = await import('../../src/core/config-schema.js');
    setNestedValue(value, key, true);
    fs.writeFileSync(path.join(dir, 'config.yaml'), stringify(value));
    installDefaultPolicies();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ ref: key }), level: 'error' }));
  });

  it('reports the global config path and whether the file exists', async () => {
    const file = path.join(tempDir, 'xirang', 'config.json');
    const cwd = { cwd: tempDir };
    const absent = await runCLI(['config', 'path', '--json'], cwd);
    expect(absent.exitCode).toBe(0);
    expect(JSON.parse(absent.stdout).data).toEqual({ path: file, exists: false });
    await runCLI(['config', 'set', 'featureFlags.real', 'true'], cwd);
    const present = await runCLI(['config', 'path', '--json'], cwd);
    expect(JSON.parse(present.stdout).data).toEqual({ path: file, exists: true });
    expect((await runCLI(['config', 'path'], cwd)).stdout.trim()).toBe(file);
  });

  it('distinguishes unknown and unset global keys and rejects invalid stored values without writing', async () => {
    const file = path.join(tempDir, 'xirang', 'config.json');
    const cwd = { cwd: tempDir };
    await runCLI(['config', 'set', 'featureFlags.real', 'true'], cwd);
    const original = fs.readFileSync(file, 'utf8');
    const unknown = await runCLI(['config', 'get', 'featureFlag', '--json'], cwd);
    expect(unknown).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(unknown.stdout).diagnostics).toEqual([expect.objectContaining({ code: 'CONFIG_KEY_UNKNOWN',
      scope: { kind: 'config-key', ref: 'featureFlag' }, candidates: expect.arrayContaining(['featureFlags', 'featureFlags.real']),
    })]);
    const [unknownKey] = JSON.parse(unknown.stdout).diagnostics;
    expect(unknownKey).not.toHaveProperty('suggestion');
    const unknownText = await runCLI(['config', 'get', 'featureFlag'], cwd);
    expect(unknownText).toMatchObject({ exitCode: 1, stdout: '' });
    expect(unknownText.stderr).toContain(unknownKey.message);
    expect(unknownText.stderr).not.toContain('xirang config list');
    const unset = await runCLI(['config', 'get', 'featureFlags.missing', '--json'], cwd);
    expect(unset.exitCode).toBe(1);
    expect(JSON.parse(unset.stdout).diagnostics).toEqual([expect.objectContaining({ code: 'CONFIG_KEY_UNSET',
      scope: { kind: 'config-key', ref: 'featureFlags.missing' },
    })]);
    expect(await runCLI(['config', 'get', 'featureFlags.missing'], cwd)).toMatchObject({ exitCode: 1, stdout: '' });
    const invalid = await runCLI(['config', 'set', 'featureFlags.real', 'invalid', '--json'], cwd);
    expect(invalid.exitCode).toBe(1);
    const [issue] = JSON.parse(invalid.stdout).diagnostics;
    expect(issue).toMatchObject({ code: 'CONFIG_VALUE_INVALID', level: 'error' });
    expect(issue.message).not.toMatch(/^Error:/);
    expect(fs.readFileSync(file, 'utf8')).toBe(original);
  });

  it.each([
    ['featureFlags..bad', 'CONFIG_KEY_INVALID'],
    ['unregistered', 'CONFIG_KEY_UNKNOWN'],
  ])('classifies %s consistently across global config get and set', async (key, code) => {
    const options = { cwd: tempDir };
    for (const args of [['get', key], ['set', key, 'true']]) {
      const result = await runCLI(['config', ...args, '--json'], options);
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      const [issue] = JSON.parse(result.stdout).diagnostics;
      expect(issue).toMatchObject({ code, scope: { kind: 'config-key', ref: key } });
      if (code === 'CONFIG_KEY_UNKNOWN' && args[0] === 'set') expect(issue.suggestion).toContain('`--allow-unknown`');
      else expect(issue).not.toHaveProperty('suggestion');
    }
    const explicit = await runCLI(['config', 'set', key, 'true', '--allow-unknown', '--json'], options);
    if (code === 'CONFIG_KEY_INVALID') {
      expect(explicit.exitCode).toBe(1);
      expect(JSON.parse(explicit.stdout).diagnostics[0].code).toBe(code);
      expect(fs.existsSync(path.join(tempDir, 'xirang', 'config.json'))).toBe(false);
    } else {
      expect(explicit.exitCode).toBe(0);
      const read = await runCLI(['config', 'get', key, '--json'], options);
      expect(JSON.parse(read.stdout)).toMatchObject({ success: true, data: true });
    }
  });

  it('keeps global defaults free of project policies and preserves existing unknown settings', async () => {
    const fresh = await runCLI(['config', 'list', '--json']);
    expect(JSON.parse(fresh.stdout).data).toEqual({ featureFlags: {} });
    const reset = await runCLI(['config', 'reset', '--yes']);
    expect(reset.exitCode).toBe(0);
    const file = path.join(tempDir, 'xirang', 'config.json');
    expect(fs.existsSync(file)).toBe(false);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const existing = { custom: 'keep', apply: { defaultIsolation: 'worktree' }, git: { custom: true } };
    fs.writeFileSync(file, JSON.stringify(existing));
    const result = await runCLI(['config', 'list', '--json'], { cwd: tempDir });
    expect(JSON.parse(result.stdout).data).toEqual({ featureFlags: {}, ...existing });
  });

  it('rejects retired config options and leaves global configuration unchanged', async () => {
    const file = path.join(tempDir, 'xirang', 'config.json');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify({ featureFlags: { keep: true }, custom: 'retain' }));
    const original = fs.readFileSync(file, 'utf8');

    for (const args of [
      ['config', '--scope', 'global', '--json'],
      ['config', 'list', '--scope', 'global', '--json'],
      ['config', 'reset', '--all', '--yes', '--json'],
    ]) {
      const result = await runCLI(args, { cwd: tempDir });
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{ code: 'ARGUMENT_INVALID' }]);
      expect(fs.readFileSync(file, 'utf8')).toBe(original);
    }
  });

  it.each(['{', '{"featureFlags":42}', '{"profile":"legacy"}'])(
    'does not prescribe repairs for replaced global configuration: %s', async previous => {
      const file = path.join(tempDir, 'xirang', 'config.json');
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, previous);
      const read = await runCLI(['config', 'list', '--json'], { cwd: tempDir });
      expect(JSON.parse(read.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'GLOBAL_CONFIG_WARNING' }));
      const reset = await runCLI(['config', 'reset', '--yes', '--json'], { cwd: tempDir });
      expect(JSON.parse(reset.stdout)).toEqual({ success: true });
      expect(JSON.parse(fs.readFileSync(file, 'utf8'))).toEqual({ featureFlags: {} });
    },
  );

  it('distinguishes an unreadable old configuration from a failed reset write', async context => {
    if (process.platform === 'win32' || process.getuid?.() === 0) return context.skip();
    const file = path.join(tempDir, 'xirang', 'config.json');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const reset = () => runCLI(['config', 'reset', '--yes', '--json'], { cwd: tempDir });
    fs.writeFileSync(file, '{"custom":true}');
    try {
      fs.chmodSync(file, 0o200);
      const read = await runCLI(['config', 'list', '--json'], { cwd: tempDir });
      expect(JSON.parse(read.stdout).diagnostics).toMatchObject([{ code: 'GLOBAL_CONFIG_WARNING' }]);
      expect(JSON.parse((await reset()).stdout)).toEqual({ success: true });
      fs.chmodSync(file, 0o600);
      expect(JSON.parse(fs.readFileSync(file, 'utf8'))).toEqual({ featureFlags: {} });
      fs.writeFileSync(file, '{"custom":true}');
      fs.chmodSync(file, 0o400);
      const denied = await reset();
      expect(denied.exitCode).toBe(1);
      expect(JSON.parse(denied.stdout).diagnostics).toMatchObject([{ code: 'FILESYSTEM_ERROR' }]);
      expect(fs.readFileSync(file, 'utf8')).toBe('{"custom":true}');
    } finally {
      fs.chmodSync(file, 0o600);
    }
  });

  it('requires reset confirmation without prompting non-interactively and avoids no-op writes', async () => {
    const file = path.join(tempDir, 'xirang', 'config.json');
    const cwd = { cwd: tempDir };

    const unconfirmed = await runCLI(['config', 'reset', '--json'], cwd);
    expect(unconfirmed.exitCode).toBe(1);
    expect(JSON.parse(unconfirmed.stdout).diagnostics).toMatchObject([{ code: 'CONFIRMATION_REQUIRED' }]);
    expect(fs.existsSync(file)).toBe(false);

    const absentNoOp = await runCLI(['config', 'reset', '--yes'], cwd);
    expect(absentNoOp.exitCode).toBe(0);
    expect(fs.existsSync(file)).toBe(false);

    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify({ featureFlags: {} }, null, 2) + '\n');
    const oldTime = new Date(1_000_000);
    fs.utimesSync(file, oldTime, oldTime);
    const existingNoOp = await runCLI(['config', 'reset', '--yes'], cwd);
    expect(existingNoOp.exitCode).toBe(0);
    expect(fs.statSync(file).mtimeMs).toBe(oldTime.getTime());

    fs.writeFileSync(file, JSON.stringify({ custom: 'remove', featureFlags: { keep: true } }));
    const reset = await runCLI(['config', 'reset', '--yes'], cwd);
    expect(reset.exitCode).toBe(0);
    expect(JSON.parse(fs.readFileSync(file, 'utf8'))).toEqual({ featureFlags: {} });
  });

  it('should use XDG_CONFIG_HOME for config path', async () => {
    const { getGlobalConfigPath } = await import('../../src/core/global-config.js');
    const configPath = getGlobalConfigPath();
    expect(configPath).toBe(path.join(tempDir, 'xirang', 'config.json'));
  });

  it('should save and load config correctly', async () => {
    const { getGlobalConfig, saveGlobalConfig } = await import('../../src/core/global-config.js');

    saveGlobalConfig({ featureFlags: { test: true } });
    const config = getGlobalConfig();
    expect(config.featureFlags).toEqual({ test: true });
  });

  it('should return defaults when config file does not exist', async () => {
    const { getGlobalConfig, getGlobalConfigPath } = await import('../../src/core/global-config.js');

    const configPath = getGlobalConfigPath();
    // Make sure config doesn't exist
    if (fs.existsSync(configPath)) {
      fs.unlinkSync(configPath);
    }

    const config = getGlobalConfig();
    expect(config.featureFlags).toEqual({});
  });

  it('should preserve unknown fields', async () => {
    const { getGlobalConfig, getGlobalConfigDir } = await import('../../src/core/global-config.js');

    const configDir = getGlobalConfigDir();
    fs.mkdirSync(configDir, { recursive: true });
    fs.writeFileSync(path.join(configDir, 'config.json'), JSON.stringify({
      featureFlags: {},
      customField: 'preserved',
    }));

    const config = getGlobalConfig();
    expect((config as Record<string, unknown>).customField).toBe('preserved');
  });

  it.each([
    ['{"x":3.,"other":"private"}', '3.', {}],
    ['{"x":"bad\\z","other":"private"}', 'z', {}],
    ['{"x":bad"other":"private"}', '"x":bad', {}],
    ['{"test":bad}', '"test":bad', {}],
    ['{"git":oops,"other":"private"}', '"git":oops', {}],
    ['{"x":}', '}', {}], ['[bad]', 'bad', {}],
    ['{"featureFlags":{"bad": true "private":"unrelated-value"}}', '"', {}],
    ['{"featureFlags": {}\n "other":"private"}', '"', {}],
    ['{"other":"private", "featureFlags":\n invalid\n}', 'invalid', {}],
    ['{"featureFlags":{"bad":true,"bad":2}}', '"bad":2', {}],
    ['{"featureFlags":{"private":true,}}', ',', {}],
    ['{"featureFlags":["private", invalid]}', 'invalid', {}],
    ['{"featureFlags":{"bad":true,"b\\u0061d":2}}', '"b\\u0061d":2', {}],
    ['null', 'null', {}], ['[]', '[]', {}], ['false', 'false', {}],
    ['{"other":"private", "featureFlags":', undefined, {}],
    ['{\n  "other": "private",\n  "featureFlags": invalid\n}', '"featureFlags": invalid', {}],
    ['{"other":"private", invalid}', 'invalid', {}],
    ['{"other":"private", "featureFlags":invalid}', '"featureFlags":invalid', {}],
    ['{"other":"private", "featureFlags":{"ok":true, "bad":"yes"}}', '"bad":"yes"', { ok: true }],
  ])('protects malformed global settings during queries and read-modify-write operations: %s', async (source, _token, flags) => {
    const file = path.join(tempDir, 'xirang', 'config.json');
    fs.mkdirSync(path.dirname(file));
    fs.mkdirSync(path.join(tempDir, '.xirang'));
    fs.writeFileSync(file, source);
    const query = await runCLI(['config', 'list', '--json'], { cwd: tempDir });
    expect(query.exitCode).toBe(0);
    expect(JSON.parse(query.stdout).data.featureFlags).toEqual(flags);
    const { repair } = JSON.parse(query.stdout).diagnostics[0];
    expect(normalizeOutputPaths(query.stderr, tempDir)).not.toContain('private');
    expect(JSON.parse(fs.readFileSync(repair.templatePath, 'utf8'))).toEqual({ featureFlags: {} });
    for (const args of [['config', 'set', 'featureFlags.new', 'true'], ['config', 'unset', 'other'], ['update']]) {
      const result = await runCLI([...args, '--json'], { cwd: tempDir });
      expect(result).toMatchObject({ exitCode: args[0] === 'update' ? 0 : 1, stderr: '' });
      expect(normalizeOutputPaths(result.stdout, tempDir)).not.toContain('private');
      const issues = JSON.parse(result.stdout).diagnostics;
      expect(issues).toContainEqual(expect.objectContaining({ repair }));
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
    }
  });

  it('preserves literal dotted feature flag keys in tool configuration diagnostics', async () => {
    const file = path.join(tempDir, 'xirang', 'config.json');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, '{"featureFlags":{"broken.flag":2}}');
    const query = await runCLI(['config', 'list', '--json'], { cwd: tempDir });
    expect(JSON.parse(query.stdout).diagnostics[0].repair.field).toEqual(['featureFlags', 'broken.flag']);
  });

  it('rejects retired propose paths even with --allow-unknown', async () => {
    const result = await runCLI(['config', 'set', 'propose.smartRouting', 'false', '--allow-unknown', '--json'], { cwd: tempDir });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout).diagnostics).toEqual([expect.objectContaining({ code: 'CONFIG_KEY_INVALID',
      scope: { kind: 'config-key', ref: 'propose.smartRouting' },
    })]);
    expect(fs.existsSync(path.join(tempDir, 'xirang', 'config.json'))).toBe(false);
  });
});

// NOTE: Shell completion registry tests moved to introspect-regression.test.ts

describe('config project command', () => {
  let tempDir: string;

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'xirang-project-config-test-'));
    fs.mkdirSync(path.join(tempDir, '.xirang'));
  });

  afterEach(() => fs.rmSync(tempDir, { recursive: true, force: true }));

  const runProjectCommand = (...args: string[]) => runCLI(['config', 'project', ...args], { cwd: tempDir });
  async function projectData(...args: string[]) {
    const result = await runProjectCommand(...args, '--json');
    expect(result).toMatchObject({ exitCode: 0, stderr: '' });
    return JSON.parse(result.stdout).data;
  }

  it('selects current config fields and only matching artifact rules', async () => {
    const configDir = path.join(tempDir, '.xirang');
    const configPath = path.join(configDir, 'config.yaml');
    fs.writeFileSync(configPath, 'schema: semantic-model\nproseLanguage: 中文\nhooks:\n  proposal.before: [Keep scope]\n  design.before: [Keep behavior]\n');
    const args = ['--select', 'proseLanguage', '--select', 'hooks.proposal.before'];
    expect(await projectData(...args)).toEqual({ proseLanguage: '中文', hooks: { 'proposal.before': ['Keep scope'] } });
    fs.writeFileSync(configPath, 'schema: semantic-model\nproseLanguage: English\nhooks: {}\n');
    expect(await projectData(...args)).toEqual({ proseLanguage: 'English' });
  });

  it.each([
    ...['', '\n', '\n\n', '\r\n'].map(ending => {
      const newline = ending === '\r\n' ? '\r\n' : '\n';
      return {
        context: `first line${newline}rules: context content only${ending}`,
        hooks: { 'proposal.before': [`first rule${newline}- still the same rule${ending}`] },
      };
    }),
    { context: 'Use # Root as a heading', hooks: { 'proposal.before': ['- Required rollback plan', 'Include: rollback plan', '# Keep this heading'] } },
    { context: 'true', hooks: { 'proposal.before': ['false', 'null', '123', '[]', '{key: value}', ' yes '] } },
    { context: '', hooks: { 'proposal.before': ['Keep the empty context'] } },
  ])('preserves scalar contents and boundaries in text and JSON (%j)', async selected => {
    const source = { schema: 'semantic-model', ...selected, hooks: { ...selected.hooks, 'design.before': ['Other artifact'] } };
    fs.mkdirSync(path.join(tempDir, '.xirang'), { recursive: true });
    const configPath = path.join(tempDir, '.xirang', 'config.yaml');
    const bytes = stringify(source);
    fs.writeFileSync(configPath, bytes);
    const args = ['--select', 'context', '--select', 'hooks.proposal.before'];
    expect(await projectData(...args)).toEqual(selected);
    const text = await runProjectCommand(...args);
    expect(text.exitCode).toBe(0);
    expect(parse(text.stdout)).toEqual(selected);
    expect(fs.readFileSync(configPath, 'utf8')).toBe(bytes);
  });

  it.each([
    [undefined, 'no-ff', false],
    [{ schema: 'semantic-model' }, 'no-ff', false],
    [{ schema: 'semantic-model', git: { merge: { strategy: 'ff-only' }, branch: { deleteAfterArchive: true } } }, 'ff-only', true],
  ] as const)('reports effective Git defaults and respects explicit policy (%j)', async (config, strategy, deleteAfterArchive) => {
    if (config) {
      const dir = path.join(tempDir, '.xirang');
      fs.writeFileSync(path.join(dir, 'config.yaml'), stringify(config));
    }
    expect(await projectData('--select', 'git')).toEqual({ git: { isolation: 'ask', merge: { strategy }, branch: { deleteAfterArchive } } });
  });

  it('distinguishes absent optional fields from invalid selections', async () => {
    expect(await projectData('--select', 'git.commitGuide')).toEqual({});
    const invalid = await runProjectCommand('--select', 'git.commitMessage.typo', '--json');
    expect(invalid).toMatchObject({ exitCode: 1, stderr: '' });
    const response = JSON.parse(invalid.stdout);
    expect(response).not.toHaveProperty('data');
    expect(response.diagnostics).toEqual([expect.objectContaining({ code: 'CONFIG_SELECTION_INVALID' })]);
  });

  it('prints normalized project config as JSON', async () => {
    fs.mkdirSync(path.join(tempDir, '.xirang'), { recursive: true });
    fs.writeFileSync(
      path.join(tempDir, '.xirang', 'config.yaml'),
      `schema: semantic-model
proseLanguage: 中文
context: Project context
decomposition: xirang-project-decomposition
optimization:
  enabled: false
  directionLimit: 2
  directionRetries: 1
propose:
  smartRouting: false
git:
  isolation: branch
  commitGuide: docs/guide.md
  merge:
    strategy: squash
  branch:
    deleteAfterArchive: true
hooks:
  proposal.before:
    - Keep it short
`,
      'utf-8'
    );

    const output = await projectData();
    expect(output).toEqual({
      schema: 'semantic-model',
      proseLanguage: '中文',
      context: 'Project context',
      modelMaintenance: '.xirang/references/model/maintenance.md',
      correctionReview: '.xirang/references/quality/review-after-corrections.md',
      optimizationReview: '.xirang/references/quality/review-after-optimization.md',
      decomposition: 'xirang-project-decomposition',
      model: {
        outline: {
          depth: 2,
        },
      },
      extensions: ['git'],
      git: {
        isolation: 'branch',
        commitGuide: 'docs/guide.md',
        merge: {
          strategy: 'squash',
        },
        branch: {
          deleteAfterArchive: true,
        },
      },
      hooks: {
        'proposal.before': ['Keep it short'],
      },
    });
  });

  it.each([undefined, { schema: 'semantic-model' }, { schema: 'semantic-model', context: '' }, { schema: 'semantic-model', proseLanguage: '中文', hooks: {} }])('keeps complete text and JSON config equivalent without absent optional fields (%j)', async configured => {
    if (configured) {
      fs.mkdirSync(path.join(tempDir, '.xirang'), { recursive: true });
      fs.writeFileSync(path.join(tempDir, '.xirang', 'config.yaml'), stringify(configured));
    }
    const json = await projectData();
    expect(json).toEqual({
      schema: 'semantic-model',
      extensions: ['git'],
      ...configured,
      ...(configured ? {
        decomposition: '.xirang/references/model/decomposition.md',
        modelMaintenance: '.xirang/references/model/maintenance.md',
        correctionReview: '.xirang/references/quality/review-after-corrections.md',
        optimizationReview: '.xirang/references/quality/review-after-optimization.md',
      } : {}),
      git: { isolation: 'ask', merge: { strategy: 'no-ff' }, branch: { deleteAfterArchive: false } },
      model: { outline: { depth: 2 } },
      hooks: {},
    });
    const text = await runProjectCommand();
    expect(text.exitCode).toBe(0);
    expect(parse(text.stdout)).toEqual(json);
  });
});

describe('config key validation', () => {
  it('rejects unknown top-level keys', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('unknownKey').valid).toBe(false);
  });

  it('allows feature flag keys', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('featureFlags.someFlag').valid).toBe(true);
  });

  it('rejects deeply nested feature flag keys', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('featureFlags.someFlag.extra').valid).toBe(false);
  });

  it('rejects delivery key (removed field)', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('delivery').valid).toBe(false);
  });

  it('rejects workflows key (removed field)', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('workflows').valid).toBe(false);
  });

  it('rejects profile key (removed field)', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('profile').valid).toBe(false);
  });

  it('rejects retired propose routing keys', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('propose')).toMatchObject({ valid: false, reason: 'retired' });
    expect(validateConfigKeyPath('propose.smartRouting')).toMatchObject({ valid: false, reason: 'retired' });
    expect(validateConfigKeyPath('propose.requireExplore')).toMatchObject({ valid: false, reason: 'retired' });
  });

  it('rejects retired optimization.enabled key', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('optimization.enabled')).toMatchObject({ valid: false, reason: 'retired' });
  });

  it('rejects retired optimization direction limit keys', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('optimization.directionLimit')).toMatchObject({ valid: false, reason: 'retired' });
    expect(validateConfigKeyPath('optimization.directionRetries')).toMatchObject({ valid: false, reason: 'retired' });
  });

  it('rejects unsupported optimization nesting', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('optimization.enabled.extra').valid).toBe(false);
  });
});

describe('config schema validation', () => {
  it('config schema should accept config without delivery', async () => {
    const { validateConfig } = await import('../../src/core/config-schema.js');

    const result = validateConfig({ featureFlags: {} });
    expect(result.success).toBe(true);
  });
});
