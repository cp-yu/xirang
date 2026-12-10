import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parse } from 'yaml';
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
