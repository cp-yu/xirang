import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parse, parseDocument } from 'yaml';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { migrateProjectConfigDefaults } from '../../src/core/config-migration.js';

let root: string, file: string;
beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'xirang-v3-'));
  fs.mkdirSync(path.join(root, '.xirang'));
  file = path.join(root, '.xirang', 'config.yml');
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

it('migrates the selected file once, preserving rule values, comments and unrelated layout', () => {
  const untouched = 'context:   "keep   layout"   # local';
  const source = ['configVersion: 2', 'schema: semantic-model', untouched, 'stageRules:', '  explore: # discuss', '    - |', '      one', '      two', 'rules: { design: [rollback] }', 'git: {merge: {strategy: squash}}', 'apply: {defaultIsolation: worktree}', ''].join('\n');
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'updated', path: file });
  const result = fs.readFileSync(file, 'utf8');
  expect(result).toContain(untouched);
  expect(result).toContain('# discuss');
  expect(parse(result)).toEqual({ configVersion: 3, schema: 'semantic-model', context: 'keep   layout', extensions: ['git'], hooks: { 'explore.before': ['one\ntwo\n'], 'design.before': ['rollback'] }, git: { merge: {strategy: 'squash'}, isolation: 'worktree' } });
  expect(migrateProjectConfigDefaults(root).status).toBe('unchanged');
  expect(fs.readFileSync(file, 'utf8')).toBe(result);
});

it('leaves the original bytes on a destination collision', () => {
  const source = 'configVersion: 2\nschema: semantic-model\nstageRules: {apply: [first]}\nhooks: {apply.before: [second]}\n';
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'skipped', reason: expect.stringContaining('apply.before') });
  expect(fs.readFileSync(file, 'utf8')).toBe(source);
});

it('preserves comments on migrated map headers as standalone lines and leaves sibling layout intact', () => {
  const merge = '  merge: {strategy: squash}';
  const source = ['configVersion: 2', 'schema: semantic-model', 'stageRules: # stages', '  explore: [one]', 'rules: # artifacts', '  design: [two]', 'apply: # isolation policy', '  defaultIsolation: worktree', 'git:', merge, ''].join('\n');
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root).status).toBe('updated');
  const migrated = fs.readFileSync(file, 'utf8');
  for (const comment of ['# stages', '# artifacts', '# isolation policy']) {
    expect(migrated.split('\n').filter(line => line.trim() === comment)).toHaveLength(1);
  }
  expect(migrated.split('\n')).toContain(merge);
  expect(parse(migrated).git).toEqual({ merge: { strategy: 'squash' }, isolation: 'worktree' });
});

it('moves flow and block header comments above migrated keys and preserves untouched siblings byte for byte', () => {
  const sibling = '    merge: {strategy: squash}    # local layout';
  const retired = '    commitMessage: {archive: archive-policy.md}  # manual review';
  fs.writeFileSync(file, ['configVersion: 2', 'stageRules: {apply: [one]} # stage policy', 'rules:', '  tasks: # task policy', '    - two', 'apply: {defaultIsolation: none} # isolation', 'git:', sibling, retired, ''].join('\n'));
  expect(migrateProjectConfigDefaults(root).status).toBe('updated');
  const result = fs.readFileSync(file, 'utf8');
  expect(result).toContain(sibling + '\n' + retired + '\n');
  for (const [comment, key] of [['stage policy', 'apply.before'], ['task policy', 'tasks.before'], ['isolation', 'isolation']]) {
    expect(result).toMatch(new RegExp('# ' + comment + '\\n +'+ key + ':'));
  }
});

it('preserves a flow root verbatim when relocating its rules would require reformatting', () => {
  const source = '{ configVersion: 2, context:   "user text", stageRules: {apply: [one]} } # keep\n';
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root).status).toBe('skipped');
  expect(fs.readFileSync(file, 'utf8')).toBe(source);
});

it.each(['<<: {stageRules: {explore: [discuss]}, apply: {defaultIsolation: worktree}}',
  'context: &key rules\n? *key\n: {tasks: [verify]}', 'stageRules: {<<: {apply: [run]}}'])('leaves indirect rule sources intact when they cannot be relocated (%s)', fields => {
  const source = '%YAML 1.1\n---\nconfigVersion: 2\n' + fields + '\n';
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root).status).toBe('skipped');
  expect(fs.readFileSync(file, 'utf8')).toBe(source);
});

it('retains an inherited empty extension list and moves the version comment on upgrade', () => {
  fs.writeFileSync(file, '%YAML 1.1\n---\nconfigVersion: 2 # history\n<<: {extensions: []}\n');
  expect(migrateProjectConfigDefaults(root).status).toBe('updated');
  expect(fs.readFileSync(file, 'utf8')).toBe('%YAML 1.1\n---\n# history\nconfigVersion: 3\n<<: {extensions: []}\n');
});

it.each([
  'git: &defaults\n  merge: {strategy: squash}\ndemo: *defaults\napply: {defaultIsolation: worktree}',
  'hooks: &rules {explore.before: [one]}\ndemo: {instructions: *rules}\nstageRules: {apply: [two]}',
])('preserves unrelated consumers of an anchored destination (%s)', fields => {
  const source = 'configVersion: 2\n' + fields + '\n';
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'skipped', reason: expect.stringContaining('demo') });
  expect(fs.readFileSync(file, 'utf8')).toBe(source);
});

it('moves comments between changed keys and their scalar values', () => {
  fs.writeFileSync(file, 'configVersion: # history\n  1 # verify version\ndecomposition: # policy\n  xirang-semantic-refinement.md # verify path\n');
  expect(migrateProjectConfigDefaults(root).status).toBe('updated');
  expect(fs.readFileSync(file, 'utf8')).toContain('# history\n# verify version\nconfigVersion:\n  3\n# policy\n# verify path\ndecomposition:\n  .xirang/references/model/decomposition.md');
});

it.each(['stageRules: {apply: [one]}', 'rules: {tasks: [two]}', 'apply: {defaultIsolation: worktree}'])('reports the inherited field that cannot be moved (%s)', value => {
  const source = '%YAML 1.1\n---\nconfigVersion: 2\n<<: {' + value + '}\n';
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'skipped', reason: expect.stringContaining(value.split(':')[0]) });
  expect(fs.readFileSync(file, 'utf8')).toBe(source);
});

it('reports a retained commit policy supplied by a YAML merge', () => {
  fs.writeFileSync(file, '%YAML 1.1\n---\nconfigVersion: 2\n<<: {git: {commitMessage: {archive: policy.md}}}\n');
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'updated', changes: expect.arrayContaining([expect.stringMatching(/git.commitMessage.*git.commitGuide/)]) });
  expect(parse(fs.readFileSync(file, 'utf8')).git.commitMessage.archive).toBe('policy.md');
});

it.each(['apply: {<<: {defaultIsolation: worktree}}', 'context: &key defaultIsolation\napply: {*key : worktree}'])('identifies the effective nested source in an unsafe migration', body => {
  const source = '%YAML 1.1\n---\nconfigVersion: 2\n' + body + '\n';
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'skipped', reason: expect.stringMatching(/apply\.defaultIsolation.*inherited or aliased/) });
  expect(fs.readFileSync(file, 'utf8')).toBe(source);
});

it.each(['none', 'stageRules', 'rules', 'both'])('refreshes the published v2 setup config with %s examples enabled', enabled => {
  const fixture = fs.readFileSync(new URL('../fixtures/setup-config-v2.yaml', import.meta.url), 'utf8');
  const source = fixture.replace(/^# (stageRules|rules): Additive/gm, (header, key) =>
    enabled === key || enabled === 'both' ? `# Team policy for ${key}\n${header}` : header).replace(/^# (stageRules|rules):\n(?:#   [^\n]+\n)+/gm, (block, key) =>
    enabled === key || enabled === 'both' ? block.replace(/^# /gm, '') : block);
  const custom = '# Keep my own instructions about git.commitMessage and stageRules';
  fs.writeFileSync(file, source + custom + '\n');
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'updated' });
  const result = fs.readFileSync(file, 'utf8');
  expect(result).toContain(custom);
  expect(result).not.toMatch(/^# (?:stageRules|rules|git\.commitMessage\.)/m);
  expect(result).toContain('# Scope: setup/update. Default: 3.');
  expect(result).toContain('# hooks:');
  const { hooks = {}, configVersion } = parse(result);
  expect(configVersion).toBe(3);
  const expected: Record<string, string[]> = {};
  if (enabled === 'stageRules' || enabled === 'both') expected['explore.before'] = ['Discuss one question at a time'];
  if (enabled === 'rules' || enabled === 'both') {
    expected['semantic-delta.before'] = ['Preserve complete target content'];
    expected['tasks.before'] = ['Include observable verification outcomes'];
  }
  expect(hooks).toEqual(expected);
  expect(result).toMatch(/^  # git\.isolation: [^\n]+\n  isolation: ask$/m);
  expect(result).toMatch(/^  # git\.commitGuide: [^\n]+\n  # commitGuide: docs\/commit-guide.md$/m);
  if (enabled !== 'none') {
    expect(result).not.toMatch(/^# hooks:$/m);
    expect(result).toMatch(/^# hooks: Project guidance[^\n]+\nhooks:$/m);
    for (const [key, point] of [['stageRules', 'explore.before'], ['rules', 'semantic-delta.before']]) {
      if (enabled === key || enabled === 'both') {
        expect(result).toContain(`  # Team policy for ${key}\n  ${point}:`);
        const architecture = parseDocument(result).contents as import('yaml').YAMLMap;
        expect(architecture.items.find(pair => String(pair.key) === 'architecture')?.key).not.toMatchObject({ commentBefore: expect.stringContaining(`Team policy for ${key}`) });
      }
    }
  }
  // Enable the example from its actual location, including its parent only if absent.
  const editable = result.replace(/^# hooks:$/m, 'hooks:').replace(/^# (  (?:explore\.before:|  - Discuss one question at a time))$/gm, '$1')
    .replace(/^  # (explore\.before:|  - Discuss one question at a time)$/gm, '  $1');
  expect(parse(editable).hooks).toEqual({ ...expected, 'explore.before': ['Discuss one question at a time'] });
  expect(migrateProjectConfigDefaults(root).status).toBe('unchanged');
});

it('keeps notes between the shipped header and rules with the migrated group in an existing hooks map', () => {
  const fixture = fs.readFileSync(new URL('../fixtures/setup-config-v2.yaml', import.meta.url), 'utf8');
  const source = fixture.replace('# rules:\n#   semantic-delta:', '# Team verification policy\nrules:\n  semantic-delta:')
    .replace('#     - Preserve complete target content', '    - Preserve complete target content')
    .replace('#   tasks:\n#     - Include observable verification outcomes', '  tasks:\n    - Include observable verification outcomes');
  fs.writeFileSync(file, source + 'hooks:\n  proposal.before: [existing]\n');
  expect(migrateProjectConfigDefaults(root).status).toBe('updated');
  const result = fs.readFileSync(file, 'utf8');
  expect(result).toContain('  # Team verification policy\n  semantic-delta.before:');
  expect(parse(result).hooks['proposal.before']).toEqual(['existing']);
  expect(result).not.toMatch(/^# hooks:$/m);
});

it.each(['rules', 'stageRules'])('preserves the source bytes when the %s template has unresolved leading comments', field => {
  const fixture = fs.readFileSync(new URL('../fixtures/setup-config-v2.yaml', import.meta.url), 'utf8');
  const active = fixture.replace(new RegExp(`^# ${field}:\\n(?:#   [^\\n]+\\n)+`, 'm'), block => block.replace(/^# /gm, ''));
  const start = active.indexOf(`# ${field}: Additive`);
  const end = active.indexOf('\n', active.indexOf(field === 'rules' ? '- Include observable verification outcomes' : '- Discuss one question at a time', start)) + 1;
  const block = active.slice(start, end);
  const rest = active.slice(0, start) + active.slice(end);
  for (const layout of [active, block + rest, '%YAML 1.1\n---\n' + block + rest, rest + block]) {
    for (const note of ['  # Team policy\n', '# Team policy\n\n']) {
      const source = layout.replace(`# ${field}: Additive`, note + `# ${field}: Additive`);
      fs.writeFileSync(file, source);
      expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'skipped', reason: expect.stringContaining(field) });
      expect(fs.readFileSync(file, 'utf8')).toBe(source);
    }
  }
});

it.each(['proposal.before', 'explore.before'])('keeps inherited hooks with %s intact when the template cannot locate their root', point => {
  const fixture = fs.readFileSync(new URL('../fixtures/setup-config-v2.yaml', import.meta.url), 'utf8');
  const source = `%YAML 1.1\n---\n${fixture}\n<<: {hooks: {${point}: [team rule]}}\n`;
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'skipped', reason: expect.stringContaining('hooks') });
  expect(fs.readFileSync(file, 'utf8')).toBe(source);
});

it('omits the example for an effective hook inherited inside an explicit hooks mapping', () => {
  const fixture = fs.readFileSync(new URL('../fixtures/setup-config-v2.yaml', import.meta.url), 'utf8');
  fs.writeFileSync(file, `%YAML 1.1\n---\n${fixture}hooks:\n  <<: {explore.before: [team rule]}\n`);
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'updated' });
  const result = fs.readFileSync(file, 'utf8');
  expect(parse(result).hooks['explore.before']).toEqual(['team rule']);
  expect(result).not.toMatch(/^\s*#\s+explore\.before:/m);
});

it.each(['rules', 'stageRules'])('keeps the v2 file when a user note introduces a disabled %s example', field => {
  const fixture = fs.readFileSync(new URL('../fixtures/setup-config-v2.yaml', import.meta.url), 'utf8');
  const source = fixture.replace(`# ${field}: Additive`, `# Team instruction for ${field}\n# ${field}: Additive`);
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'skipped', reason: expect.stringContaining(field) });
  expect(fs.readFileSync(file, 'utf8')).toBe(source);
});

it.each([['rules', 'tasks: [verify]'], ['stageRules', 'explore: [ask]'], ['apply', 'defaultIsolation: none']])('protects comments on custom %s mappings without setup headers', (field, value) => {
  for (const prefix of ['---\n', '%YAML 1.1\n---\n', 'schema: semantic-model\n']) {
    const source = `${prefix}# Team policy\n${field}: {${value}}\nconfigVersion: 2\n`;
    fs.writeFileSync(file, source);
    expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'skipped', reason: expect.stringContaining(field) });
    expect(fs.readFileSync(file, 'utf8')).toBe(source);
  }
});

it.each(['stageRules', 'rules', 'git.commitMessage.boundary', 'git.commitMessage.archive', 'git.commitMessage.merge'])(
  'preserves the file and identifies %s if a team note interrupts a shipped example', field => {
    const fixture = fs.readFileSync(new URL('../fixtures/setup-config-v2.yaml', import.meta.url), 'utf8');
    const start = fixture.indexOf(`# ${field}: `);
    const block = fixture.slice(start).match(/^(?:#[^\n]*\n)+/)![0];
    const lines = block.trimEnd().split('\n');
    for (let position = 1; position < lines.length; position++) {
      const annotated = [...lines.slice(0, position), '# Team policy', ...lines.slice(position)].join('\n') + '\n';
      for (const source of [fixture.replace(block, annotated), fixture.replace(block, '') + annotated]) {
        fs.writeFileSync(file, source);
        expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'skipped', reason: expect.stringContaining(field + ':') });
        expect(fs.readFileSync(file, 'utf8')).toBe(source);
      }
    }
  },
);

it.each(['boundary', 'archive', 'merge'])('keeps an explicitly enabled legacy Git %s setting while refreshing its setup header', key => {
  const fixture = fs.readFileSync(new URL('../fixtures/setup-config-v2.yaml', import.meta.url), 'utf8');
  const start = fixture.indexOf(`# git.commitMessage.${key}: `);
  const block = fixture.slice(start).match(/^(?:#[^\n]*\n)+/)![0];
  const active = block.replace(/^# (git:|  .+)$/gm, '$1');
  fs.writeFileSync(file, 'configVersion: 2\n' + active);
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'updated' });
  expect(parse(fs.readFileSync(file, 'utf8')).git.commitMessage[key]).toBe(parse(active).git.commitMessage[key]);
});

it.each(['tasks', 'semantic-delta'])('preserves both the active %s rule and the editable sibling example', enabled => {
  const fixture = fs.readFileSync(new URL('../fixtures/setup-config-v2.yaml', import.meta.url), 'utf8');
  const source = fixture.replace('# rules:\n', 'rules:\n').replace(new RegExp(`^#   ${enabled}:\\n#     - [^\\n]+`, 'm'), block => block.replace(/^# /gm, ''));
  fs.writeFileSync(file, source);
  expect(migrateProjectConfigDefaults(root)).toMatchObject({ status: 'updated' });
  const migrated = fs.readFileSync(file, 'utf8');
  const expected = { 'tasks.before': ['Include observable verification outcomes'], 'semantic-delta.before': ['Preserve complete target content'] };
  expect(parse(migrated).hooks).toEqual({ [enabled + '.before']: expected[(enabled + '.before') as keyof typeof expected] });
  const sibling = enabled === 'tasks' ? 'semantic-delta' : 'tasks';
  const activated = migrated.replace(new RegExp(`^  # ${sibling}\\.before:\\n  #   - [^\\n]+`, 'm'), block => block.replace(/^  # /gm, '  '));
  expect(parse(activated).hooks).toEqual(expected);
});
