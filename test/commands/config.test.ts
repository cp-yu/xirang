import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';
import { runCLI } from '../helpers/run-cli.js';
import { Command } from 'commander';
import { parse, stringify } from 'yaml';

describe('config command integration', () => {
  // These tests use real file system operations with XDG_CONFIG_HOME override
  let tempDir: string;
  let originalEnv: NodeJS.ProcessEnv;
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    // Create unique temp directory for each test
    tempDir = path.join(os.tmpdir(), `xirang-config-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
    fs.mkdirSync(tempDir, { recursive: true });

    // Save original env and set XDG_CONFIG_HOME
    originalEnv = { ...process.env };
    process.env.XDG_CONFIG_HOME = tempDir;

    // Spy on console.error
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    // Restore original env
    process.env = originalEnv;

    // Clean up temp directory
    fs.rmSync(tempDir, { recursive: true, force: true });

    // Restore spies
    consoleErrorSpy.mockRestore();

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
    expect(JSON.parse(result.stdout)).toHaveProperty('featureFlags');
    const diagnostics = result.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(diagnostics).toContainEqual(expect.objectContaining({ message: expect.stringContaining(warning) }));
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('documents project configuration without creating a workspace', async () => {
    const result = await runCLI(['config'], { cwd: tempDir });
    expect(result.exitCode).toBe(0);
    expect(result.stdout).not.toContain('configVersion');
    expect(result.stdout).toContain('architecture.outline.definitionDepth');
    expect(result.stdout).toContain('config check');
    expect(fs.existsSync(path.join(tempDir, '.xirang'))).toBe(false);
  });

  function installDefaultReach() {
    const dir = path.join(tempDir, '.xirang', 'references', 'quality');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'reach.md'), 'Default reach');
  }

  it('prints the selected guidance verbatim with its source and never falls back after a read failure', async () => {
    installDefaultReach();
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    const writeConfig = (fields = {}) => fs.writeFileSync(file, stringify({ schema: 'semantic-model', ...fields }));
    const read = (field: string) => runCLI(['config', 'project', '--read', field], { cwd: tempDir });
    writeConfig();
    expect(await read('reach')).toMatchObject({ exitCode: 0, stdout: '# reach: .xirang/references/quality/reach.md\nDefault reach' });
    const custom = path.join(tempDir, 'my guidance.md');
    const body = '# Custom\n\n  exact <content> & spaces\n';
    fs.writeFileSync(custom, body);
    writeConfig({ decomposition: custom });
    expect(await read('decomposition')).toMatchObject({ exitCode: 0, stdout: `# decomposition: ${custom}\n${body}` });
    writeConfig({ reach: 'my guidance.md' });
    expect(await read('reach')).toMatchObject({ exitCode: 0, stdout: `# reach: my guidance.md\n${body}` });
    writeConfig();
    fs.unlinkSync(path.join(tempDir, '.xirang', 'references', 'quality', 'reach.md'));
    expect(await read('reach')).toMatchObject({ exitCode: 1, stderr: expect.stringContaining('xirang update') });
  });

  it.each(['reach', 'decomposition'])('delivers recovery actions and a migration hint only for root filenames (%s)', async field => {
    installDefaultReach();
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
      const actions = result.stderr.match(/^Agent actions: (.+)$/m)?.[1].split(',').map(action => action.trim());
      const expected = ['do-not-substitute-policy', 'report-to-user', 'stop-dependent-work'];
      if (migrateBareName) expected.push('replace-bare-name-with-file-path');
      expect(actions?.sort()).toEqual(expected.sort());
    }
  });

  it('selects isolated hook points and diagnoses invalid stages without losing valid content', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(path.join(dir, 'references', 'model'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'references', 'model', 'decomposition.md'), 'Guidance');
    const source = stringify({ schema: 'semantic-model', hooks: {
      'explore.before': ['One question\nKeep <content>'], 'apply.before': ['Scope', 123, ''], 'snack.before': [], 'planner.before': ['Unsupported'], 'optimizer.before': ['Optimize'], 'reviewer.before': ['Review'], 'experimenter.before': ['Experiment'],
      'design.before': ['Artifact rule'],
    } });
    fs.writeFileSync(path.join(dir, 'config.yaml'), source);
    const selected = await runCLI(['config', 'project', '--select', 'hooks.explore.before', '--json'], { cwd: tempDir });
    expect(selected.exitCode).toBe(0);
    expect(JSON.parse(selected.stdout)).toEqual({ hooks: { 'explore.before': ['One question\nKeep <content>'] } });
    const warnings = selected.stderr.trim().split('\n').map(line => JSON.parse(line));
    for (const field of ['hooks.planner.before', 'hooks.apply.before']) {
      expect(warnings).toContainEqual(expect.objectContaining({ code: 'CONFIG_WARNING', message: expect.stringContaining(field) }));
    }

    const combined = await runCLI(['config', 'project', '--select', 'hooks.apply.before', '--select', 'hooks.design.before', '--json'], { cwd: tempDir });
    expect(JSON.parse(combined.stdout)).toEqual({ hooks: { 'apply.before': ['Scope'], 'design.before': ['Artifact rule'] } });
    const empty = await runCLI(['config', 'project', '--select', 'hooks.snack.before', '--json'], { cwd: tempDir });
    expect(JSON.parse(empty.stdout)).toEqual({ hooks: { 'snack.before': [] } });
    const bad = await runCLI(['config', 'project', '--select', 'hooks.planner.before', '--json'], { cwd: tempDir });
    expect(bad.exitCode).not.toBe(0);
    installDefaultReach();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stdout).effective.hooks).toEqual({ 'explore.before': ['One question\nKeep <content>'], 'apply.before': ['Scope'], 'snack.before': [], 'optimizer.before': ['Optimize'], 'reviewer.before': ['Review'], 'experimenter.before': ['Experiment'], 'design.before': ['Artifact rule'] });
    const fields = checked.stderr.trim().split('\n').map(line => JSON.parse(line).field);
    expect(fields).toEqual(expect.arrayContaining(['hooks.planner.before', 'hooks.apply.before.1', 'hooks.apply.before.2']));
    expect(fs.readFileSync(path.join(dir, 'config.yaml'), 'utf8')).toBe(source);
  });

  it.each([
    ['scalar container', 'invalid', undefined, 'hooks'],
    ['null container', null, undefined, 'hooks'],
    ['array container', ['invalid'], undefined, 'hooks'],
    ['non-array stage', { 'explore.before': 'invalid', 'apply.before': ['  Preserve <content>\nsecond line  '], 'snack.before': [] },
      { 'apply.before': ['  Preserve <content>\nsecond line  '], 'snack.before': [] }, 'hooks.explore.before'],
  ])('warns on %s during ordinary project reads and preserves valid siblings', async (_name, hooks, expected, field) => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const file = path.join(dir, 'config.yaml');
    const source = stringify({ schema: 'semantic-model', context: 'Shared context', hooks });
    fs.writeFileSync(file, source);
    const result = await runCLI(['config', 'project', '--select', 'hooks', '--select', 'context', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({ hooks: expected ?? {}, context: 'Shared context' });
    const diagnostics = result.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(diagnostics).toContainEqual(expect.objectContaining({ code: 'CONFIG_WARNING', message: expect.stringContaining(field as string) }));
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('aggregates strict project errors without changing either config file', async () => {
    // macOS getcwd resolves /var → /private/var; compare against the real path the CLI reports.
    const dir = path.join(fs.realpathSync(tempDir), '.xirang');
    fs.mkdirSync(dir);
    const source = 'schema: semantic-model\napply:\n  defaultIsolaton: branch\nhooks:\n  unknown: [Rule]\n';
    fs.writeFileSync(path.join(dir, 'config.yaml'), source);
    fs.writeFileSync(path.join(dir, 'config.yml'), 'ignored: true\n');
    installDefaultReach();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    const report = JSON.parse(result.stdout);
    expect(report.path).toBe(path.join(dir, 'config.yaml'));
    expect(report.ignoredPaths).toEqual([path.join(dir, 'config.yml')]);
    const errors = result.stderr.split('\n').filter(Boolean).map(line => JSON.parse(line));
    expect(errors).toEqual(expect.arrayContaining([
      expect.objectContaining({ field: 'apply.defaultIsolaton', severity: 'error' }),
      expect.objectContaining({ field: 'hooks.unknown', severity: 'error' }),
    ]));
    expect(fs.readFileSync(path.join(dir, 'config.yaml'), 'utf8')).toBe(source);
    expect(fs.readFileSync(path.join(dir, 'config.yml'), 'utf8')).toBe('ignored: true\n');
  });

  it('reports ignored inputs as warnings and keeps effective rule contents and sources', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(path.join(dir, 'references', 'model'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'references', 'model', 'decomposition.md'), 'Guidance');
    const source = stringify({ extensions: [], schema: 'semantic-model', context: 'URL <x> & "quoted"\nline', optimization: { enabled: false }, hooks: { 'semantic-delta.before': ['A < B\nsecond line'], 'proposal.before': ['Other'] } });
    const file = path.join(dir, 'config.yaml');
    fs.writeFileSync(file, source);
    installDefaultReach();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(0);
    const report = JSON.parse(result.stdout);
    expect(report.effective).not.toHaveProperty('optimization');
    expect(report.effective.context).toBe('URL <x> & "quoted"\nline');
    expect(report.fields).toEqual(expect.arrayContaining([
      expect.objectContaining({ path: 'context', source: 'explicit' }),
      expect.objectContaining({ path: 'git.isolation', source: 'default', value: 'ask' }),
    ]));
    expect(result.stderr.split('\n').filter(Boolean).map(line => JSON.parse(line))).toContainEqual(expect.objectContaining({ field: 'optimization.enabled', severity: 'warning' }));
    const selected = await runCLI(['config', 'project', '--select', 'hooks.semantic-delta.before', '--json'], { cwd: tempDir });
    expect(JSON.parse(selected.stdout)).toEqual({ hooks: { 'semantic-delta.before': ['A < B\nsecond line'] } });
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it.each([
    ['missing', undefined, 'CONFIG_UNREADABLE'],
    ['malformed', 'hooks: [', 'CONFIG_UNREADABLE'],
    ['non-object', '[]', 'INVALID_CONFIG'],
    ['unknown key', 'configVersion: 3\n', 'INVALID_CONFIG'],
    ['bad values and reference', 'architecture: { outline: { definitionDepth: -1 } }\ndecomposition: missing.md\n', 'INVALID_CONFIG'],
  ])('reports %s configuration without creating or repairing files', async (_name, source, code) => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const file = path.join(dir, 'config.yaml');
    if (source !== undefined) fs.writeFileSync(file, source);
    installDefaultReach();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    const report = JSON.parse(result.stdout);
    expect(report.valid).toBe(false);
    const errors = result.stderr.split('\n').filter(Boolean).map(line => JSON.parse(line));
    expect(errors).toContainEqual(expect.objectContaining({ code, severity: 'error' }));
    expect(errors.filter(issue => issue.repair)).toHaveLength(source === undefined ? 0 : 1);
    const reportedPath = path.join(fs.realpathSync(path.dirname(file)), path.basename(file));
    for (const issue of errors) {
      expect(issue.path).toBe(reportedPath);
      if (issue.code !== code) expect(issue).not.toHaveProperty('repair');
    }
    if (source === undefined) expect(fs.existsSync(file)).toBe(false);
    else expect(fs.readFileSync(file, 'utf8')).toBe(source);
    if (_name === 'bad values and reference') {
      expect(errors).toContainEqual(expect.objectContaining({ field: 'decomposition', code: 'CONFIG_REFERENCE_UNREADABLE' }));
      expect(report.fields).toContainEqual(expect.objectContaining({ path: 'architecture.outline.definitionDepth', source: 'fallback', value: 2 }));
    }
  });

  it.each(['broken', '[1, 2]', 'false', '- x\n- y', '- x\r\n- y', '- x\r- y'])('shows the project root node %s without its comment', async fragment => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, fragment + ' # private\n');
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(JSON.parse(result.stderr).repair.fragment).toBe(fragment);
    expect(result.stderr).not.toContain('private');
  });

  it.each([
    ['extensions:\n  - # private', '-'],
    ['extensions:\n  - git\n  - # private', '-'],
    ['hooks:\n  reviewer.before:\n    - # private\n    - keep', '-'],
    ['hooks:\n  reviewer.before:\n    - keep\n    - # private\n    - last', '-'],
    ['extensions:\n  - null # private', 'null'],
    ['%YAML 1.1\n---\n<<:\n  - {context: keep}\n  - # private', '-'],
  ])('quotes only the invalid sequence item in %s', async (source, fragment) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, source + '\n');
    for (const command of ['project', 'check']) {
      const json = await runCLI(['config', command, '--json'], { cwd: tempDir });
      const repairs = json.stderr.trim().split('\n').flatMap(line => JSON.parse(line).repair ?? []);
      expect.soft(repairs.map(item => item.fragment), command).toEqual([fragment]);
      const result = await runCLI(['config', command], { cwd: tempDir });
      expect.soft(result.stderr).toContain('Source:\n' + fragment + '\nAgent prompt:');
      expect.soft(result.stderr + json.stderr).not.toContain('private');
    }
  });

  it.each(['"bad', "'bad"])('bounds an unclosed quoted value %s to its opening line', async value => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    const field = 'context: ' + value;
    for (const ending of ['', '\n# private\nother: private\n']) {
      fs.writeFileSync(file, field + ending);
      for (const command of ['project', 'check']) {
        const result = await runCLI(['config', command, '--json'], { cwd: tempDir });
        expect(JSON.parse(result.stderr).repair).toMatchObject({ fragment: field, scope: 'uncertain' });
        expect(result.stderr).not.toContain('private');
      }
    }
  });

  it.each([
    ['context: first\ncontext: private', 'context', 2],
    ['context: first\n&key context: private', 'context', 2],
    ['hooks:\n  apply.before: []\n  apply.before: private', 'apply.before', 3],
    ['git:\r\n  isolation: ask\r\n  "isolation": private', '"isolation"', 3],
  ] as const)('locates the repeated YAML key in %s', async (source, fragment, line) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, source + '\n');
    for (const command of ['project', 'check']) {
      const result = await runCLI(['config', command, '--json'], { cwd: tempDir });
      expect(JSON.parse(result.stderr)).toMatchObject({ code: 'CONFIG_UNREADABLE',
        message: expect.stringContaining('line ' + line), repair: { fragment } });
      expect(result.stderr).not.toContain('private');
    }
  });

  it.each([
    ['{context: private, extensions: [git}', 'extensions: [git'],
    ['hooks: [private, {nested: bad]', '{nested: bad'],
    ['hooks: {apply.after: [private], tasks.before: [check}', 'tasks.before: [check'],
    ['hooks: [bad', 'hooks: [bad'],
    ['hooks: "bad', 'hooks: "bad'],
    ['hooks: [ok, *missing]', '*missing'],
    ['hooks: *missing', 'hooks: *missing'],
    ['hooks: [ok]]', ']'],
    ['<<: bad', '<<: bad'],
    ['<<: [{context: private}, bad]', 'bad'],
  ])('pairs the failing YAML fragment with its source line in %s', async (source, fragment) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, '%YAML 1.1\r\n---\r\n' + source + '\r\n# private\r\n');
    for (const command of ['project', 'check']) {
      const result = await runCLI(['config', command, '--json'], { cwd: tempDir });
      expect(JSON.parse(result.stderr)).toMatchObject({ code: 'CONFIG_UNREADABLE',
        message: expect.stringContaining('line 3'), repair: { fragment } });
      expect(result.stderr).not.toContain('private');
    }
  });

  it.each([
    ['hooks: {}\n---\n# personal\ncontext: private', '---', 2],
    ['hooks: {}\n--- {context: private}', '---', 2],
    ['hooks: {}\n...\ncontext: private', 'context', 3],
    ['hooks: [\n - foo # personal\n - bar # private\n ]', '-', 2],
    ['hooks: [\n - foo # personal\n', '-', 2],
    ['hooks: [private, "a" "b"', '"', 1],
  ] as const)('bounds a YAML syntax range to its first token in %s', async (source, fragment, line) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    for (const eol of ['\n', '\r\n']) {
      fs.writeFileSync(file, source.replaceAll('\n', eol));
      for (const command of ['project', 'check']) {
        const result = await runCLI(['config', command, '--json'], { cwd: tempDir });
        expect(JSON.parse(result.stderr)).toMatchObject({ code: 'CONFIG_UNREADABLE',
          message: expect.stringContaining('line ' + line), repair: { fragment } });
        expect(result.stderr).not.toMatch(/private|personal/);
      }
    }
  });

  it.each([
    ['hooks:\n\tapply.before: [private]', '\t'],
    ['hooks:\n \t  apply.before: [private]', '\t  '],
    ['context: "value"\n  private: value', ' '],
  ])('preserves invalid YAML whitespace in %j', async (source, fragment) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    for (const eol of ['\n', '\r\n']) {
      fs.writeFileSync(file, source.replaceAll('\n', eol));
      for (const command of ['project', 'check']) {
        const result = await runCLI(['config', command, '--json'], { cwd: tempDir });
        expect(JSON.parse(result.stderr)).toMatchObject({ code: 'CONFIG_UNREADABLE',
          message: expect.stringContaining('line 2'), repair: { fragment } });
        expect(result.stderr).not.toContain('private');
      }
    }
  });

  it.each(['hooks: [bad', 'hooks: [one,', 'proseLanguage: [a,b', 'hooks: {nested: [bad'])(
    'locates the unclosed YAML structure without unrelated comments in %s', async field => {
      const file = path.join(tempDir, '.xirang', 'config.yaml');
      fs.mkdirSync(path.dirname(file));
      const input = 'context: private\n' + field + '\n# personal-note\n';
      fs.writeFileSync(file, input);
      const args = ['config', 'project', '--select', 'context'];
      const json = await runCLI([...args, '--json'], { cwd: tempDir });
      expect(json.exitCode).toBe(1);
      const { repair } = JSON.parse(json.stderr);
      expect(repair).toMatchObject({ fragment: field.includes('nested') ? 'nested: [bad' : field, scope: 'uncertain' });
      const text = await runCLI(args, { cwd: tempDir });
      expect(text.stderr).toContain('uncertain range');
      expect(text.stderr + json.stderr).not.toMatch(/personal-note|private/);
      expect(fs.readFileSync(file, 'utf8')).toBe(input);
    },
  );

  it.each([
    ['hooks: {one: # personal-note\n', 'hooks: {one:'],
    ['hooks: {one # personal-note\n', 'hooks: {one'],
    ['hooks: {one: "# literal" # personal-note\n', 'hooks: {one: "# literal"'],
    ['context: private\nhooks: [bad\n# personal-note\n', 'hooks: [bad'],
    ['context: private\nhooks: [one,\n', 'hooks: [one,'],
    ['context: private\nproseLanguage: [a,b\n', 'proseLanguage: [a,b'],
  ])('uses the actual incomplete field, not the parser error line', async (source, fragment) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file)); fs.writeFileSync(file, source);
    const result = await runCLI(['config', 'project', '--select', 'hooks.semantic-delta.before', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stderr).repair).toMatchObject({ fragment, scope: 'uncertain' });
    expect(result.stderr).not.toContain('personal-note');
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it.each([
    ['hooks: [x, y] ', ']'], ['hooks: ', ']'], ['hooks: [x, y] ', ','],
    ['hooks: [x, y] ', 'extra text'], ['hooks: [x, y] ', '"extra text"'], ['hooks: [x, y] ', '"extra # text"'],
  ])('isolates unexpected YAML token in %s%s', async (prefix, fragment) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, prefix + fragment + ' # personal-note\n');
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stderr).repair).toMatchObject({ fragment });
    expect(result.stderr).not.toContain('personal-note');
    const text = await runCLI(['config', 'check'], { cwd: tempDir });
    expect(text.stderr).toContain(fragment);
    expect(text.stderr).not.toContain('personal-note');
  });

  it.each(['project', 'check'])('config %s matches each converted YAML key to its own source', async command => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    const fields = ['[a, b]\n: FIRST', '[c, d]\n: SECOND', '{one: two}\n: THIRD'];
    fs.writeFileSync(file, fields.map(field => '? ' + field + ' # private\n').join(''));
    const result = await runCLI(['config', command, '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(command === 'project' ? 0 : 1);
    const issues = result.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(issues.flatMap(issue => issue.repair ? [issue.repair.fragment] : [])).toEqual(fields);
  });

  it.each([
    ['<<: {? [context]: 123, context: private}', '[context]: 123'],
    ['<<: {context: 123, ? [context]: private}', 'context: 123'],
    ['<<: {? {one: two}: FIRST}', '{one: two}: FIRST'],
    ['context: 456\n<<: {? [context]: 123}', 'context: 456'],
    ['<<: [{? [context]: 123}, {context: private}]', '[context]: 123'],
    ['base: &base {? [context]: 123, context: private}\n<<: *base', '[context]: 123'],
  ])('identifies the effective field after YAML merge conversion in %s', async (body, fragment) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, '%YAML 1.1\n---\n' + body + '\n');
    for (const command of ['project', 'check']) {
      const result = await runCLI(['config', command, '--json'], { cwd: tempDir });
      const issues = result.stderr.trim().split('\n').map(line => JSON.parse(line));
      const field = body.includes('context') ? 'context' : '[object Object]';
      const issue = issues.find(item => item.field === field || item.message.includes(': ' + field + ':'));
      expect.soft(issue?.repair?.fragment, command).toBe(fragment);
    }
  });

  it.each(['|- # personal-note\n  private', '>2- # personal-note\n  private'])('bounds project diagnostics at the YAML comment in %s', async value => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, 'unknown: ' + value + '\n');
    const result = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    expect(JSON.parse(result.stderr).repair).toMatchObject({ fragment: 'unknown: ' + value.split(' ')[0], scope: 'uncertain' });
  });

  it('keeps distinct collection keys from successive YAML merge sources', async () => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, '%YAML 1.1\n---\n<<: [{? [a, b]: FIRST}, {? [c,d]: SECOND}]\n');
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    const issues = result.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(issues.flatMap(issue => issue.repair ? [issue.repair.fragment] : [])).toEqual(['[a, b]: FIRST', '[c,d]: SECOND']);
  });

  it.each([
    ['optimization: &defaults {context: keep}\n<<: *defaults\ngit: {<<: 123}', '<<: 123'],
    ['context: "<<"\ngit: {<<: 123}', '<<: 123'],
    ['context: "<<"\n<<: [{context: private}, 123]', '123'],
  ])('isolates the failed merge source in %s', async (source, fragment) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, '%YAML 1.1\n---\n' + source + ' # private\n');
    for (const command of ['project', 'check']) {
      const result = await runCLI(['config', command, '--json'], { cwd: tempDir });
      expect.soft(JSON.parse(result.stderr).repair.fragment, command).toBe(fragment);
    }
  });

  it.each(['*missing', 'extensions: [private, *missing]', 'extensions:\n  - *missing', 'context:\n  *missing', 'hooks:\n  apply.before:\n    - *missing'])(
    'isolates an unresolved alias outside a single-line pair in %s', async source => {
      const file = path.join(tempDir, '.xirang', 'config.yaml');
      fs.mkdirSync(path.dirname(file));
      fs.writeFileSync(file, source + ' # private\n');
      const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
      expect(JSON.parse(result.stderr).repair.fragment).toBe('*missing');
      expect(result.stderr).not.toContain('private');
    },
  );

  it.each([
    ['bad key at the start of a line', 'context: private\ninvalid key\n'],
    ['syntax error beside an explicit old reference', 'decomposition: xirang-semantic-refinement.md\ncontext: [\n'],
    ['conversion error beside an aliased old reference', 'old: &old xirang-semantic-refinement.md\ndecomposition: *old\ncontext: *missing\n'],
    ['conversion error beside a merged old reference', '%YAML 1.1\n---\n<<: {decomposition: xirang-semantic-refinement.md}\ncontext: *missing\n'],
  ])('does not infer effective fields from damaged project YAML: %s', async (_name, source) => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, source);
    installDefaultReach();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    const report = JSON.parse(result.stdout);
    expect(report).toMatchObject({ checkable: false, valid: false });
    expect(report).not.toHaveProperty('effective');
    expect(report.fields.find((field: { path: string }) => field.path === 'decomposition')).not.toHaveProperty('value');
    const issues = result.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(issues.map(issue => issue.code)).toEqual(['CONFIG_UNREADABLE']);
    const { repair } = issues[0];
    expect(repair.fragment).toBe(source.trim().split('\n').at(-1));
    expect(repair.agentPrompt).toContain('xirang config check');
    expect(parse(repair.template)).toMatchObject({ schema: 'semantic-model', extensions: ['git'] });
    expect(result.stderr).not.toContain('xirang-semantic-refinement.md');
    expect(result.stderr).not.toContain('private');
    const query = await runCLI(['config', 'project', '--select', 'context', '--json'], { cwd: tempDir });
    expect(query).toMatchObject({ exitCode: 1, stdout: '' });
    expect(JSON.parse(query.stderr).repair).toEqual(repair);
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('checks independent references and reports incompatible fields without rewriting valid values', async () => {
    const file = path.join(tempDir, '.xirang', 'config.yaml');
    const source = '%YAML 1.1\n---\nextensions: []\ncontext: retained\n<<: {stageRules: {explore: [one]}}\ndecomposition: xirang-semantic-refinement.md\n';
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, source);
    installDefaultReach();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toMatchObject({ checkable: true, valid: false });
    const issues = result.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(issues).toEqual([
      expect.objectContaining({ field: 'stageRules', code: 'INVALID_CONFIG' }),
      expect.objectContaining({ field: 'decomposition', code: 'CONFIG_REFERENCE_UNREADABLE' }),
    ]);
    expect(issues[0].repair.fragment).toBe('stageRules: {explore: [one]}');
    expect(issues[1]).not.toHaveProperty('repair');
    const project = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    expect(project.exitCode).toBe(1);
    expect(JSON.parse(project.stdout)).toMatchObject({ context: 'retained', hooks: {} });
    expect(JSON.parse(project.stderr).repair).toEqual(issues[0].repair);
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
    expect(JSON.parse(project.stdout)).toEqual({ context: 'retained' });
    installDefaultReach();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stdout)).toMatchObject({ checkable: true, effective: {
      context: 'retained', decomposition: 'xirang-semantic-refinement.md',
    } });
    const issues = checked.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(issues.map(issue => [issue.field, issue.code])).toEqual([
      ['schema', 'INVALID_CONFIG'], ['decomposition', 'CONFIG_REFERENCE_UNREADABLE'],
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
    installDefaultReach();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode, checked.stderr).toBe(0);
    const report = JSON.parse(checked.stdout);
    expect(report).toMatchObject({ checkable: true, valid: true, effective: { context: 'retained' } });
    expect(report.effective).not.toHaveProperty('optimization');
    const issues = checked.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(issues.map(issue => [issue.field, issue.code])).toEqual([
      ['optimization', 'IGNORED_CONFIG'], ['optimization.loop', 'IGNORED_CONFIG'], ['optimization.enabled', 'IGNORED_CONFIG'],
    ]);
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('handles an unknown cyclic configVersion without exposing obsolete metadata', async () => {
    const dir = path.join(tempDir, '.xirang');
    const file = path.join(dir, 'config.yaml');
    const source = 'extensions: []\nconfigVersion: &v [*v]\ndecomposition: xirang-semantic-refinement.md\n';
    fs.mkdirSync(dir);
    fs.writeFileSync(file, source);
    installDefaultReach();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    const report = JSON.parse(checked.stdout);
    expect(report).not.toHaveProperty('version');
    expect(report.effective).not.toHaveProperty('configVersion');
    const issues = checked.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(issues.map(issue => [issue.field, issue.code])).toEqual([
      ['configVersion', 'INVALID_CONFIG'], ['decomposition', 'CONFIG_REFERENCE_UNREADABLE'],
    ]);
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('reports YAML tag warnings as structured diagnostics without losing field errors', async () => {
    const dir = path.join(tempDir, '.xirang');
    const file = path.join(dir, 'config.yaml');
    const source = 'context: !wrong [one]\ndecomposition: xirang-semantic-refinement.md\n';
    fs.mkdirSync(dir);
    fs.writeFileSync(file, source);
    installDefaultReach();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stdout)).toMatchObject({ checkable: true, valid: false });
    const issues = checked.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(issues).toEqual(expect.arrayContaining([
      expect.objectContaining({ severity: 'warning', message: expect.stringContaining('!wrong') }),
      expect.objectContaining({ field: 'context', code: 'INVALID_CONFIG' }),
      expect.objectContaining({ field: 'decomposition', code: 'CONFIG_REFERENCE_UNREADABLE' }),
    ]));
    const projected = await runCLI(['config', 'project', '--select', 'decomposition', '--json'], { cwd: tempDir });
    expect(projected.exitCode).toBe(0);
    expect(JSON.parse(projected.stdout)).toEqual({ decomposition: 'xirang-semantic-refinement.md' });
    expect(projected.stderr.trim().split('\n').map(line => JSON.parse(line))).toContainEqual(
      expect.objectContaining({ code: 'CONFIG_WARNING', message: expect.stringContaining('!wrong') }),
    );
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it('rejects retired template selections and does not read their files', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'config.yaml'), 'schema: semantic-model\nextensions: []\ndecomposition: method.md\ngit: {commitMessage: {archive: missing.md}}\n');
    fs.writeFileSync(path.join(tempDir, 'method.md'), 'Method');
    installDefaultReach();
    const selected = await runCLI(['config', 'project', '--select', 'git.commitMessage', '--json'], { cwd: tempDir });
    expect(selected.exitCode).toBe(1);
    const checked = await runCLI(['config','check','--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(0);
    expect(JSON.parse(checked.stdout).effective.git).not.toHaveProperty('commitMessage');
    expect(checked.stderr).toContain('IGNORED_CONFIG');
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
    installDefaultReach();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stderr)).toMatchObject({ code: 'INVALID_CONFIG', field: [parent, key].filter(Boolean).join('.'),
      message: expect.stringContaining('Unknown field'), repair: { fragment } });
    const read = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    expect(read.exitCode).toBe(0);
    expect(JSON.parse(read.stderr)).toMatchObject({ code: 'CONFIG_WARNING', repair: { fragment } });
  });

  it('keeps the source of a valid nested field when a literal dotted sibling is invalid', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'config.yaml'), 'extensions: []\ndecomposition: method.md\ngit: {merge.strategy: bad, merge: {strategy: ff-only}}\n');
    fs.writeFileSync(path.join(tempDir, 'method.md'), 'Method');
    installDefaultReach();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stderr).repair.fragment).toBe('merge.strategy: bad');
    expect(JSON.parse(checked.stdout).fields).toContainEqual(expect.objectContaining({ path: 'git.merge.strategy', value: 'ff-only', source: 'explicit' }));
  });

  it('distinguishes retired commit templates from unknown siblings', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'config.yaml'), 'schema: semantic-model\nextensions: []\ndecomposition: method.md\ngit: {commitMessage: {archive: old.md, typo: bad.md}}\n');
    fs.writeFileSync(path.join(tempDir, 'method.md'), 'Method');
    installDefaultReach();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(1);
    const issues = result.stderr.trim().split('\n').map(line => JSON.parse(line));
    expect(issues).toContainEqual(expect.objectContaining({ field: 'git.commitMessage.archive', code: 'IGNORED_CONFIG' }));
    expect(issues).toContainEqual(expect.objectContaining({ field: 'git.commitMessage.typo', code: 'INVALID_CONFIG',
      severity: 'error', repair: expect.objectContaining({ fragment: 'typo: bad.md' }) }));
  });

  it('preserves independent valid fields when the schema is invalid', async () => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const source = 'schema: invalid\ncontext: Keep my background\ngit: { isolation: worktree }\n';
    const file = path.join(dir, 'config.yaml');
    fs.writeFileSync(file, source);
    const result = await runCLI(['config', 'project', '--json'], { cwd: tempDir });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toMatchObject({ context: 'Keep my background', git: { isolation: 'worktree' } });
    installDefaultReach();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    expect(JSON.parse(checked.stdout).fields).toContainEqual(expect.objectContaining({ path: 'context', value: 'Keep my background', source: 'explicit' }));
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
    const effective = JSON.parse(queried.stdout);
    installDefaultReach();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    const report = JSON.parse(checked.stdout);
    expect(effective.git.isolation).toBe(expected);
    expect(report.effective).toEqual(effective);
    expect(report.fields).toContainEqual(expect.objectContaining({ path: 'git.isolation', value: expected, source: sourceKind }));
    for (const field of report.fields) {
      const actual = field.path.split('.').reduce((value: any, key: string) => value?.[key], effective);
      expect(field.value, field.path).toEqual(actual);
    }
    const selected = await runCLI(['config', 'project', '--select', 'git.isolation', '--json'], { cwd: tempDir });
    expect(JSON.parse(selected.stdout)).toEqual({ git: { isolation: expected } });
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it.each(['invalid', 123, ''])('aggregates independent rule errors with invalid schema %j', async schema => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const file = path.join(dir, 'config.yaml');
    const source = stringify({ schema, hooks: { unknown: ['Rule'], 'proposal.before': ['', 123, 'Valid'] } });
    fs.writeFileSync(file, source);
    installDefaultReach();
    const checked = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(checked.exitCode).toBe(1);
    const fields = checked.stderr.split('\n').filter(Boolean).map(line => JSON.parse(line)).filter(issue => issue.severity === 'error').map(issue => issue.field);
    expect(fields).toEqual(expect.arrayContaining(['schema', 'hooks.unknown', 'hooks.proposal.before.0', 'hooks.proposal.before.1']));
    const effective = JSON.parse(checked.stdout).effective;
    expect(effective.schema).toBe('semantic-model');
    expect(effective.hooks['proposal.before']).toEqual(['Valid']);
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  });

  it.each(['git.archive.typo', 'git.merge.commitMessage.typo'])('rejects unknown nested Git field %s', async key => {
    const dir = path.join(tempDir, '.xirang');
    fs.mkdirSync(dir);
    const value: Record<string, unknown> = {};
    const { setNestedValue } = await import('../../src/core/config-schema.js');
    setNestedValue(value, key, true);
    fs.writeFileSync(path.join(dir, 'config.yaml'), stringify(value));
    installDefaultReach();
    const result = await runCLI(['config', 'check', '--json'], { cwd: tempDir });
    expect(result.stderr.split('\n').filter(Boolean).map(line => JSON.parse(line))).toContainEqual(expect.objectContaining({ field: key, severity: 'error' }));
  });

  it('keeps global defaults free of project policies and preserves existing unknown settings', async () => {
    const fresh = await runCLI(['config', 'list', '--json']);
    expect(JSON.parse(fresh.stdout)).toEqual({ featureFlags: {} });
    const reset = await runCLI(['config', 'reset', '--all', '--yes']);
    expect(reset.exitCode).toBe(0);
    const file = path.join(tempDir, 'xirang', 'config.json');
    expect(JSON.parse(fs.readFileSync(file, 'utf8'))).toEqual({ featureFlags: {} });
    const existing = { custom: 'keep', apply: { defaultIsolation: 'worktree' }, git: { custom: true } };
    fs.writeFileSync(file, JSON.stringify(existing));
    const result = await runCLI(['config', 'list', '--json'], { cwd: tempDir });
    expect(JSON.parse(result.stdout)).toEqual({ featureFlags: {}, ...existing });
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
  ])('protects malformed global settings during queries and read-modify-write operations: %s', async (source, fragment, flags) => {
    const file = path.join(tempDir, 'xirang', 'config.json');
    fs.mkdirSync(path.dirname(file));
    fs.mkdirSync(path.join(tempDir, '.xirang'));
    fs.writeFileSync(file, source);
    const query = await runCLI(['config', 'list', '--json'], { cwd: tempDir });
    expect(query.exitCode).toBe(0);
    expect(JSON.parse(query.stdout).featureFlags).toEqual(flags);
    const { repair } = JSON.parse(query.stderr);
    expect(repair.fragment).toBe(fragment);
    expect(JSON.parse(repair.template)).toEqual({ featureFlags: {} });
    expect(repair.agentPrompt).toContain('xirang config edit');
    for (const args of [['config', 'set', 'featureFlags.new', 'true'], ['config', 'unset', 'other'], ['update']]) {
      const result = await runCLI([...args, '--json'], { cwd: tempDir });
      expect(result).toMatchObject({ exitCode: args[0] === 'update' ? 0 : 1, stdout: '' });
      expect(result.stderr).not.toContain('private');
      const issues = result.stderr.trim().split('\n').map(line => JSON.parse(line));
      expect(issues).toContainEqual(expect.objectContaining({ repair }));
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
    }
  });

  it('should reject retired propose paths even with --allow-unknown', async () => {
    const { registerConfigCommand } = await import('../../src/commands/config.js');
    const { getGlobalConfigPath } = await import('../../src/core/global-config.js');
    const program = new Command();
    registerConfigCommand(program);

    process.exitCode = undefined;
    await program.parseAsync([
      'node',
      'xirang',
      'config',
      'set',
      'propose.smartRouting',
      'false',
      '--allow-unknown',
    ]);

    expect(process.exitCode).toBe(1);
    expect(consoleErrorSpy).toHaveBeenCalledWith(expect.stringContaining('retired'));
    expect(fs.existsSync(getGlobalConfigPath())).toBe(false);
    process.exitCode = undefined;
  });
});

// NOTE: Shell completion registry tests moved to introspect-regression.test.ts

describe('config project command', () => {
  let tempDir: string;
  let originalCwd: string;
  let consoleLogSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    tempDir = path.join(os.tmpdir(), `xirang-project-config-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
    fs.mkdirSync(tempDir, { recursive: true });
    originalCwd = process.cwd();
    process.chdir(tempDir);
    consoleLogSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    process.chdir(originalCwd);
    fs.rmSync(tempDir, { recursive: true, force: true });
    consoleLogSpy.mockRestore();
    vi.resetModules();
  });

  async function runProjectCommand(args: string[]): Promise<void> {
    const { registerConfigCommand } = await import('../../src/commands/config.js');
    const program = new Command();
    registerConfigCommand(program);
    await program.parseAsync(['node', 'xirang', 'config', 'project', ...args]);
  }

  it('selects current config fields and only matching artifact rules', async () => {
    const configDir = path.join(tempDir, '.xirang');
    fs.mkdirSync(configDir);
    const configPath = path.join(configDir, 'config.yaml');
    fs.writeFileSync(configPath, 'schema: semantic-model\nproseLanguage: 中文\nhooks:\n  proposal.before: [Keep scope]\n  design.before: [Keep behavior]\n');
    const args = ['--json', '--select', 'proseLanguage', '--select', 'hooks.proposal.before'];
    await runProjectCommand(args);
    expect(JSON.parse(consoleLogSpy.mock.calls.at(-1)![0])).toEqual({ proseLanguage: '中文', hooks: { 'proposal.before': ['Keep scope'] } });
    fs.writeFileSync(configPath, 'schema: semantic-model\nproseLanguage: English\nhooks: {}\n');
    await runProjectCommand(args);
    expect(JSON.parse(consoleLogSpy.mock.calls.at(-1)![0])).toEqual({ proseLanguage: 'English' });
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
    await runProjectCommand([...args, '--json']);
    expect(JSON.parse(String(consoleLogSpy.mock.calls.at(-1)![0]))).toEqual(selected);
    await runProjectCommand(args);
    expect(parse(`${consoleLogSpy.mock.calls.at(-1)![0]}\n`)).toEqual(selected);
    expect(fs.readFileSync(configPath, 'utf8')).toBe(bytes);
  });

  it.each([
    [undefined, 'no-ff', false],
    [{ schema: 'semantic-model' }, 'no-ff', false],
    [{ schema: 'semantic-model', git: { merge: { strategy: 'ff-only' }, branch: { deleteAfterArchive: true } } }, 'ff-only', true],
  ] as const)('reports effective Git defaults and respects explicit policy (%j)', async (config, strategy, deleteAfterArchive) => {
    if (config) {
      const dir = path.join(tempDir, '.xirang');
      fs.mkdirSync(dir);
      fs.writeFileSync(path.join(dir, 'config.yaml'), stringify(config));
    }
    await runProjectCommand(['--json', '--select', 'git']);
    expect(JSON.parse(consoleLogSpy.mock.calls.at(-1)![0])).toEqual({ git: { isolation: 'ask', merge: { strategy }, branch: { deleteAfterArchive } } });
  });

  it('distinguishes absent optional fields from invalid selections', async () => {
    await runProjectCommand(['--json', '--select', 'git.commitGuide']);
    expect(JSON.parse(consoleLogSpy.mock.calls.at(-1)![0])).toEqual({});
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      consoleLogSpy.mockClear();
      await runProjectCommand(['--json', '--select', 'git.commitMessage.typo']);
      expect(process.exitCode).toBe(1);
      expect(consoleLogSpy).not.toHaveBeenCalled();
      expect(JSON.parse(error.mock.calls.at(-1)![0])).toMatchObject({ code: 'INVALID_CONFIG_SELECTION' });
    } finally {
      process.exitCode = undefined;
      error.mockRestore();
    }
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

    await runProjectCommand(['--json']);

    const output = JSON.parse(consoleLogSpy.mock.calls[0][0]);
    expect(output).toEqual({
      schema: 'semantic-model',
      proseLanguage: '中文',
      context: 'Project context',
      reach: '.xirang/references/quality/reach.md',
      decomposition: 'xirang-project-decomposition',
      architecture: {
        outline: {
          definitionDepth: 2,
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
    await runProjectCommand(['--json']);
    const json = JSON.parse(String(consoleLogSpy.mock.calls.at(-1)![0]));
    expect(json).toEqual({
      schema: 'semantic-model',
      extensions: ['git'],
      ...configured,
      ...(configured ? {
        decomposition: '.xirang/references/model/decomposition.md',
        reach: '.xirang/references/quality/reach.md',
      } : {}),
      git: { isolation: 'ask', merge: { strategy: 'no-ff' }, branch: { deleteAfterArchive: false } },
      architecture: { outline: { definitionDepth: 2 } },
      hooks: {},
    });
    await runProjectCommand([]);
    expect(parse(`${consoleLogSpy.mock.calls.at(-1)![0]}\n`)).toEqual(json);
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
    expect(validateConfigKeyPath('propose')).toMatchObject({ valid: false, retired: true });
    expect(validateConfigKeyPath('propose.smartRouting')).toMatchObject({ valid: false, retired: true });
    expect(validateConfigKeyPath('propose.requireExplore')).toMatchObject({ valid: false, retired: true });
  });

  it('rejects retired optimization.enabled key', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('optimization.enabled')).toMatchObject({ valid: false, retired: true });
  });

  it('rejects retired optimization direction limit keys', async () => {
    const { validateConfigKeyPath } = await import('../../src/core/config-schema.js');
    expect(validateConfigKeyPath('optimization.directionLimit')).toMatchObject({ valid: false, retired: true });
    expect(validateConfigKeyPath('optimization.directionRetries')).toMatchObject({ valid: false, retired: true });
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
