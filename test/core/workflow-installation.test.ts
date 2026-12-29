import { GUIDANCE_FIELDS, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS } from '../../src/core/project-config.js';
import { fileURLToPath } from 'node:url';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import fs from 'fs/promises';
import nodeFs from 'node:fs';
import os from 'os';
import path from 'path';
import { randomUUID } from 'crypto';
import { parse as parseToml } from 'smol-toml';
import { parse as parseYaml } from 'yaml';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import { WorkflowManifestRegistry } from '../../src/core/templates/manifest/index.js';
import { AI_TOOLS } from '../../src/core/config.js';
import { projectReferenceRoutes } from '../helpers/common-guidance.js';
import { getSubagentTemplates } from '../../src/core/shared/subagent-generation.js';
import { getToolSkillStatus } from '../../src/core/shared/tool-detection.js';
import { getSkillTemplates } from '../../src/core/shared/skill-generation.js';
import { runCLI, normalizeOutputPaths } from '../helpers/run-cli.js';
import {
  createWorkflowArtifactPlan,
  getPlannedToolArtifacts,
  MANAGED_STALE_INTERNAL_SKILL_DIR_NAMES,
  resolveEffectiveWorkflows,
} from '../../src/core/workflow-installation.js';
import {
  ArtifactSyncEngine,
  collectSharedReferenceFiles,
} from '../../src/core/templates/sync-engine.js';

type MarkdownNode = { type: string; value?: string; children?: MarkdownNode[] };

function* markdownNodes(node: MarkdownNode): Generator<MarkdownNode> {
  yield node;
  for (const child of node.children ?? []) yield* markdownNodes(child);
}

describe('workflow installation planning', () => {
  let testDir: string;

  beforeEach(async () => {
    testDir = path.join(os.tmpdir(), `xirang-workflow-installation-${randomUUID()}`);
    await fs.mkdir(path.join(testDir, '.xirang'), { recursive: true });
  });

  afterEach(async () => {
    delete process.env.CODEX_HOME;
    await fs.rm(testDir, { recursive: true, force: true });
  });

  async function exists(filePath: string): Promise<boolean> {
    try {
      await fs.stat(filePath);
      return true;
    } catch {
      return false;
    }
  }

  it('keeps profile workflows unchanged when no bootstrap workspace exists', () => {
    expect(resolveEffectiveWorkflows(testDir, ['propose', 'explore', 'apply', 'archive'])).toEqual([
      'propose',
      'explore',
      'apply',
      'archive',
    ]);
  });

  it('does not derive workflows from a retired bootstrap workspace', async () => {
    await fs.mkdir(path.join(testDir, '.xirang', 'bootstrap'), { recursive: true });

    const effective = resolveEffectiveWorkflows(testDir, ['propose', 'explore', 'apply', 'archive']);
    expect(effective).toEqual(['propose', 'explore', 'apply', 'archive']);

    const plan = createWorkflowArtifactPlan(['propose', 'explore', 'apply', 'archive'], testDir);
    expect(plan.workflows).not.toContain('build');
    expect(plan.expectedSkillDirNames).not.toContain('xirang-bootstrap-arch');
  });

  it('treats codex as skills-only for workflow skills and plans subagent artifacts separately', () => {
    const plan = createWorkflowArtifactPlan(['propose', 'explore'], testDir);

    expect(plan.shouldGenerateSkills).toBe(true);
    expect(plan.expectedSkillDirNames).toEqual([
      'xirang-common',
      'xirang-propose',
      'xirang-explore',
    ]);
  });

  it.each(['claude', 'pi', 'opencode', 'codex'])('delivers common for a direct %s stage entry and preserves user skills on update', async toolId => {
    const plan = createWorkflowArtifactPlan(['explore'], testDir);
    const artifacts = getPlannedToolArtifacts(testDir, toolId, plan);
    const skillsDir = path.join(testDir, `.${toolId}`, 'skills');
    const commonPath = path.join(skillsDir, 'xirang-common', 'SKILL.md');
    expect(plan.workflows).toEqual(['explore']);
    expect(plan.expectedSkillDirNames).toContain('xirang-common');
    expect(artifacts.skillFiles).toContain(commonPath);
    expect(artifacts.skillFiles).not.toContain(path.join(testDir, '.xirang', 'references', 'xirang-decomposition-use.md'));

    const userPath = path.join(skillsDir, 'user-skill', 'SKILL.md');
    await fs.mkdir(path.dirname(userPath), { recursive: true });
    await fs.writeFile(userPath, 'user-owned');
    const sync = () => ArtifactSyncEngine.syncOne({ toolId, projectPath: testDir, workflows: ['explore'], version: '0.0.0-test' });
    expect((await sync()).error).toBeUndefined();
    const common = await fs.readFile(commonPath, 'utf8');
    const explore = await fs.readFile(path.join(skillsDir, 'xirang-explore', 'SKILL.md'), 'utf8');
    expect(common).toContain('xirang-explore');
    expect(explore).toContain('xirang-common');
    await fs.writeFile(commonPath, '---\nmetadata: { author: xirang, generatedBy: "0.0.0-stale" }\n---\nstale generated skill');
    expect((await sync()).error).toBeUndefined();
    expect(await fs.readFile(commonPath, 'utf8')).toBe(common);
    expect(await fs.readFile(userPath, 'utf8')).toBe('user-owned');
    for (const fileName of ['model/context.md', 'model/authoring.md', 'model/decomposition-authoring.md', 'implementation/coding.md']) {
      expect(await exists(path.join(testDir, '.xirang', 'references', fileName))).toBe(true);
    }
  });

  it('tracks stale internal skill directories by explicit name', () => {
    expect(MANAGED_STALE_INTERNAL_SKILL_DIR_NAMES).toEqual([
      'xirang-reviewer',
      'xirang-optimizer',
      'xirang-impact-sweeper',
      'xirang-bootstrap-arch',
      'xirang-snack',
    ]);

    const plan = createWorkflowArtifactPlan(['propose', 'explore'], testDir);
    expect(plan.managedSkillDirNames).toEqual([
      'xirang-common', 'xirang-propose', 'xirang-explore', 'xirang-apply-change',
      'xirang-archive-change', 'xirang-build',
      ...MANAGED_STALE_INTERNAL_SKILL_DIR_NAMES,
    ]);
    expect(MANAGED_STALE_INTERNAL_SKILL_DIR_NAMES).not.toContain('xirang-propose');
    expect(MANAGED_STALE_INTERNAL_SKILL_DIR_NAMES).not.toContain('xirang-explore');
    expect(plan.expectedSkillDirNames).not.toContain('opsx-implementer');
    expect(plan.expectedSkillDirNames).not.toContain('xirang-reviewer');
  });

  it('includes shared reference files in planned artifacts', () => {
    const plan = createWorkflowArtifactPlan(['archive', 'apply'], testDir);
    const artifacts = getPlannedToolArtifacts(testDir, 'claude', plan);

    expect(artifacts.skillFiles).toContain(
      path.join(testDir, '.claude', 'skills', 'xirang-archive-change', 'SKILL.md')
    );
    expect(artifacts.skillFiles).toContain(
      path.join(testDir, '.claude', 'skills', 'xirang-apply-change', 'SKILL.md')
    );
    expect(artifacts.skillFiles).toContain(
      path.join(testDir, '.xirang', 'references', 'archive/abandon.md')
    );
    expect(artifacts.skillFiles).toContain(
      path.join(testDir, '.xirang', 'references', 'quality/review-findings.md')
    );
    expect(artifacts.skillFiles).toContain(
      path.join(testDir, '.xirang', 'references', 'explore/return.md')
    );
    expect(artifacts.skillFiles).toContain(
      path.join(testDir, '.xirang', 'references', 'quality/optimization.md')
    );
    expect(artifacts.skillFiles).toContain(
      path.join(testDir, '.xirang', 'references', 'quality/cli.md')
    );
    expect(artifacts.agentFiles).toContain(
      path.join(testDir, '.claude', 'agents', 'xirang-reviewer.md')
    );
    expect(artifacts.agentFiles).toContain(
      path.join(testDir, '.claude', 'agents', 'xirang-optimizer.md')
    );
  });

  it('materializes the shared return-to-Explore reference for Apply alone', async () => {
    const toolId = 'pi';
    const plan = createWorkflowArtifactPlan(['apply'], testDir);
    const artifactPath = path.join(testDir, '.xirang', 'references', 'explore/return.md');
    const artifacts = getPlannedToolArtifacts(testDir, toolId, plan);
    expect(artifacts.skillFiles).toContain(artifactPath);

    const result = await ArtifactSyncEngine.syncOne({ toolId, projectPath: testDir, workflows: ['apply'], version: '0.0.0-test' });
    expect(result.error).toBeUndefined();
    expect((await fs.stat(artifactPath)).isFile()).toBe(true);
  });

  it('refreshes the same-version old skill layout, but does not retire it during repeated setup', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = ['setup', '--tools', 'pi', '--json'];
    const initialized = await runCLI(setup, options);
    expect(initialized.exitCode, initialized.stderr).toBe(0);

    const config = path.join(testDir, '.xirang', 'config.yaml');
    const legacyConfig = 'decomposition: xirang-semantic-refinement.md\n';
    await fs.writeFile(config, legacyConfig);
    const root = path.join(testDir, '.xirang', 'references');
    const marker = '<!-- Generated by Xirang -->\nLegacy guidance\n';
    const oldDecomposition = path.join(root, 'xirang-semantic-refinement.md');
    const oldReview = path.join(root, 'xirang-apply-step-3-review.md');
    await fs.writeFile(oldDecomposition, marker);
    await fs.writeFile(oldReview, marker);
    const userCopy = path.join(testDir, '.pi', 'skills', 'xirang-explore', 'references', 'apply-step-3-review.md');
    await fs.mkdir(path.dirname(userCopy), { recursive: true });
    await fs.writeFile(userCopy, marker);

    const rerun = await runCLI(setup, options);
    expect(rerun.exitCode, rerun.stderr).toBe(0);
    await expect(fs.readFile(config, 'utf8')).resolves.toBe(legacyConfig);
    await expect(fs.readFile(oldDecomposition, 'utf8')).resolves.toBe(marker);
    await expect(fs.readFile(userCopy, 'utf8')).resolves.toBe(marker);

    const skill = path.join(testDir, '.pi', 'skills', 'xirang-apply-change', 'SKILL.md');
    const current = await fs.readFile(skill, 'utf8');
    const previous = current.replaceAll('.xirang/references/quality/review.md', '.xirang/references/xirang-apply-step-3-review.md');
    expect(previous).not.toBe(current);
    // Keep the current generatedBy and new files present: layout drift must itself trigger a refresh.
    await fs.writeFile(skill, previous);
    const update = await runCLI(['update', '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    await expect(fs.readFile(skill, 'utf8')).resolves.toBe(current);
    await expect(fs.readFile(userCopy, 'utf8')).resolves.toBe(marker);
    await expect(fs.access(oldReview)).rejects.toMatchObject({ code: 'ENOENT' });
    await expect(fs.access(oldDecomposition)).rejects.toMatchObject({ code: 'ENOENT' });
    const check = await runCLI(['config', 'check', '--json'], options);
    expect(check.exitCode).toBe(1);
    expect(check.stdout).toContain('CONFIG_REFERENCE_UNREADABLE');
    expect(await fs.readFile(config, 'utf8')).toBe(legacyConfig);
  });

  it('diagnoses obsolete rules without rewriting the active yml across setup and repeated refreshes', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const root = path.join(testDir, '.xirang');
    await fs.mkdir(root, { recursive: true });
    const config = path.join(root, 'config.yml');
    const original = '# team policy\r\ncontext: "private context"\r\nstageRules: {apply: [one]}\r\nrules: {design: [two]}\r\napply: {defaultIsolation: worktree}\r\n';
    await fs.writeFile(config, original);
    for (const command of [['setup', '--tools', 'pi'], ['update'], ['update']]) {
      const result = await runCLI([...command, '--json'], options);
      expect(result).toMatchObject({ exitCode: 0, stderr: '' });
      const diagnostics: { repair?: { templatePath: string } }[] = JSON.parse(result.stdout).diagnostics;
      const repairs = diagnostics.flatMap(issue => issue.repair?.templatePath ? [issue.repair.templatePath] : []);
      expect(repairs.map(file => path.basename(file))).toEqual(['project.yaml']);
      expect(result.stdout).not.toContain('private context');
      expect(await fs.readFile(config, 'utf8')).toBe(original);
      await expect(fs.access(path.join(root, 'config.yaml'))).rejects.toMatchObject({ code: 'ENOENT' });
    }
  });

  it('does not read or synchronize through a linked .xirang directory', async context => {
    if (process.platform === 'win32') return context.skip();
    const target = path.join(testDir, 'external');
    await fs.mkdir(target);
    await fs.writeFile(path.join(target, 'config.yaml'), 'context: private-value\n');
    await fs.rmdir(path.join(testDir, '.xirang'));
    await fs.symlink(target, path.join(testDir, '.xirang'));
    for (const args of [['config', 'project'], ['config', 'check'], ['setup', '--tools', 'pi'], ['update']]) {
      const result = await runCLI([...args, '--json'], { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } });
      expect.soft(result.exitCode, args.join(' ')).not.toBe(0);
      expect.soft(result.stdout + result.stderr).not.toContain('private-value');
    }
    expect(await fs.readdir(target)).toEqual(['config.yaml']);
  });

  it('does not replace a relative config symlink or edit its target', async context => {
    if (process.platform === 'win32') return context.skip();
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'pi', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const config = path.join(testDir, '.xirang', 'config.yaml');
    const target = path.join(testDir, 'team-config.yaml');
    const link = path.relative(path.dirname(config), target);
    const original = '# Team configuration\ndecomposition: xirang-semantic-refinement.md\n';
    await fs.writeFile(target, original);
    await fs.unlink(config);
    await fs.symlink(link, config);
    const retired = path.join(testDir, '.xirang', 'references', 'xirang-semantic-refinement.md');
    await fs.writeFile(retired, '<!-- Generated by Xirang -->\nOld decomposition');

    const update = await runCLI(['update', '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    await expect(fs.readlink(config)).resolves.toBe(link);
    await expect(fs.readFile(target, 'utf8')).resolves.toBe(original);
    await expect(fs.access(retired)).rejects.toMatchObject({ code: 'ENOENT' });
    const check = await runCLI(['config', 'check', '--json'], options);
    expect(check.exitCode).not.toBe(0);
    expect(check.stdout).toContain('CONFIG_UNREADABLE');
    expect(update.stdout).toContain('CONFIG_UNREADABLE');
    const project = await runCLI(['config', 'project', '--json'], options);
    expect(project.exitCode).toBe(1);
    expect(project.stdout).toContain('CONFIG_UNREADABLE');
    expect(project.stdout + project.stderr).not.toContain('xirang-semantic-refinement.md');
  });

  it('keeps a dangling preferred config active instead of reading the fallback', async context => {
    if (process.platform === 'win32') return context.skip();
    const base = nodeFs.realpathSync.native(testDir);
    const options = { cwd: base, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setupArgs = ['setup', '--tools', 'pi', '--json'];
    const setup = await runCLI(setupArgs, options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const preferred = path.join(base, '.xirang', 'config.yaml');
    const fallback = path.join(base, '.xirang', 'config.yml');
    const link = path.join('..', 'missing-team-config.yaml');
    const original = 'context: fallback-only\ndecomposition: xirang-semantic-refinement.md\n';
    await fs.writeFile(fallback, original);
    await fs.unlink(preferred);
    await fs.symlink(link, preferred);

    const update = await runCLI(['update', '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    expect(update.stdout).toContain('CONFIG_UNREADABLE');
    expect(update.stdout).not.toContain('"repair"');
    await expect(fs.readFile(fallback, 'utf8')).resolves.toBe(original);

    const check = await runCLI(['config', 'check', '--json'], options);
    expect(check.exitCode).toBe(1);
    expect(JSON.parse(check.stdout).data).toEqual({ file: { path: preferred, present: true, unusedFiles: [fallback] },
      valid: false, checkable: false, fields: [] });
    expect(check.stdout).toContain('CONFIG_UNREADABLE');
    expect(check.stdout).toContain('config.yaml');
    const project = await runCLI(['config', 'project', '--select', 'context', '--json'], options);
    expect(project).toMatchObject({ exitCode: 1, stderr: '' });
    expect(project.stdout).toContain('CONFIG_UNREADABLE');

    const repeated = await runCLI(setupArgs, options);
    expect(repeated.exitCode, repeated.stderr).toBe(0);
    expect(repeated.stdout).toContain('CONFIG_UNREADABLE');
    await expect(fs.readlink(preferred)).resolves.toBe(link);
    await expect(fs.readFile(fallback, 'utf8')).resolves.toBe(original);

    await fs.unlink(preferred);
    const retry = await runCLI(['update', '--json'], options);
    expect(retry.exitCode, retry.stderr).toBe(0);
    await expect(fs.readFile(fallback, 'utf8')).resolves.toBe(original);
    await expect(fs.lstat(preferred)).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('reports retained unowned registered flat references but not unregistered user files', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'pi', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const root = path.join(testDir, '.xirang', 'references');
    const retained = path.join(root, 'xirang-test-quality.md');
    const unrelated = path.join(root, 'xirang-unregistered.md');
    await fs.writeFile(retained, 'Custom test rules');
    await fs.writeFile(unrelated, 'Unregistered user content');
    const update = await runCLI(['update', '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    expect(update.stderr).toBe('');
    expect(update.stdout).toContain('TOOL_FILE_UNMANAGED');
    expect(update.stdout).toContain('xirang-test-quality.md');
    expect(update.stdout).not.toContain('xirang-unregistered.md');
    expect(update.stdout).not.toMatch(/REFERENCES_RETIRED|TOOL_RESTART_REQUIRED/);
    await expect(fs.readFile(retained, 'utf8')).resolves.toBe('Custom test rules');
    await expect(fs.readFile(unrelated, 'utf8')).resolves.toBe('Unregistered user content');
  });

  it.each(['.pi/skills/xirang-propose', '.pi/agents', '.pi/skills/xirang-propose/SKILL.md'])(
    'fails explicit setup while preserving a user object at %s', async blockedPath => {
      const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
      const blocked = path.join(testDir, ...blockedPath.split('/'));
      await fs.mkdir(path.dirname(blocked), { recursive: true });
      await fs.writeFile(blocked, 'User content');
      const setup = ['setup', '--tools', 'pi', '--json'];
      const failed = await runCLI(setup, options);
      expect(failed.exitCode).not.toBe(0);
      expect(normalizeOutputPaths(failed.stdout, testDir)).toContain(blocked.replaceAll('\\', '\\\\'));
      expect(failed.stdout).not.toContain('TOOL_RESTART_REQUIRED');
      expect(failed.stderr).toBe('');
      await expect(fs.readFile(blocked, 'utf8')).resolves.toBe('User content');
      await fs.rename(blocked, path.join(testDir, 'retained.txt'));
      const retry = await runCLI(setup, options);
      expect(retry.exitCode, retry.stderr).toBe(0);
      await expect(fs.access(path.join(testDir, '.pi', 'skills', 'xirang-propose', 'SKILL.md'))).resolves.toBeUndefined();
      await expect(fs.access(path.join(testDir, '.pi', 'agents', 'xirang-reviewer.md'))).resolves.toBeUndefined();
      await expect(fs.readFile(path.join(testDir, 'retained.txt'), 'utf8')).resolves.toBe('User content');
    },
  );

  it.each(['old', 'header only', 'truncated body'] as const)('finishes a same-version refresh with %s Reviewer output and a user-owned skill directory', async incomplete => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'pi', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const reviewer = path.join(testDir, '.pi', 'agents', 'xirang-reviewer.md');
    const expected = await fs.readFile(reviewer, 'utf8');
    const legacy = expected.replaceAll('.xirang/references/model/context.md', '.xirang/references/xirang-model-context.md');
    expect(legacy).not.toBe(expected);
    const headerEnd = expected.indexOf('\n---\n', 4) + '\n---\n'.length;
    expect(headerEnd).toBeGreaterThan(5);
    await fs.writeFile(reviewer, incomplete === 'old' ? legacy : expected.slice(0, headerEnd + (incomplete === 'truncated body' ? 150 : 0)));
    const userSkillPath = path.join(testDir, '.pi', 'skills', 'xirang-build', 'SKILL.md');
    await fs.unlink(userSkillPath);
    await fs.mkdir(userSkillPath);
    const userNote = path.join(userSkillPath, 'notes.md');
    await fs.writeFile(userNote, 'user notes');
    const oldReference = path.join(testDir, '.xirang', 'references', 'xirang-model-context.md');
    await fs.writeFile(oldReference, '<!-- Generated by Xirang -->\nold context');
    const edited = path.join(testDir, '.xirang', 'references', 'quality', 'review.md');
    const expectedReview = await fs.readFile(edited, 'utf8');
    await fs.writeFile(edited, '<!-- Generated by Xirang -->\nedited review');

    for (let attempt = 0; attempt < 2; attempt++) {
      const before = await fs.stat(reviewer);
      const update = await runCLI(['update', '--json'], options);
      expect(update.exitCode, update.stderr).toBe(0);
      if (attempt === 1) expect(await fs.stat(reviewer)).toMatchObject({ ino: before.ino, mtimeMs: before.mtimeMs });
      await expect(fs.readFile(userNote, 'utf8')).resolves.toBe('user notes');
      await expect(fs.readFile(reviewer, 'utf8')).resolves.toBe(expected);
      await expect(fs.access(oldReference)).rejects.toMatchObject({ code: 'ENOENT' });
      await expect(fs.readFile(edited, 'utf8')).resolves.toBe(expectedReview);
      // The second update must repair an edited managed reference without relying on Agent drift.
      if (attempt === 0) await fs.writeFile(edited, '<!-- Generated by Xirang -->\nedited again');
    }
  });

  it.each(process.platform === 'win32' ? ['file', 'directory'] as const : ['file', 'directory', 'symbolic link'] as const)('does not discover a tool from a user-owned skill %s alone', async kind => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'none', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const skill = path.join(testDir, '.pi', 'skills', 'xirang-propose', 'SKILL.md');
    const note = kind === 'directory' ? path.join(skill, 'notes.md') : kind === 'symbolic link' ? path.join(testDir, 'external.md') : skill;
    await fs.mkdir(path.dirname(skill), { recursive: true });
    await fs.mkdir(path.dirname(note), { recursive: true });
    const bytes = kind === 'symbolic link' ? '---\nmetadata: { author: xirang, generatedBy: "0.0.0-test" }\n---\nmarker outside managed path' : 'User content';
    await fs.writeFile(note, bytes);
    if (kind === 'symbolic link') await fs.symlink(note, skill);
    expect(getToolSkillStatus(testDir, 'pi').configured).toBe(false);
    const before = (await fs.readdir(path.join(testDir, '.pi'), { recursive: true })).sort();

    const update = await runCLI(['update', '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    expect(update.stdout).toContain('TOOL_NONE_CONFIGURED');
    expect(update.stdout).toContain('xirang setup');
    expect((await fs.readdir(path.join(testDir, '.pi'), { recursive: true })).sort()).toEqual(before);
    await expect(fs.readFile(note, 'utf8')).resolves.toBe(bytes);
  });

  it('finishes all registered cleanup without refreshing a synchronized tool or touching user artifacts', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'claude', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const root = path.join(testDir, '.claude');
    const skills = path.join(root, 'skills');
    const oldLocal = path.join(skills, 'xirang-apply-change', 'references', 'apply-step-3-review.md');
    const unrelated = path.join(skills, 'xirang-explore', 'references', 'apply-step-3-review.md');
    const unmarked = path.join(path.dirname(oldLocal), 'apply-step-4-optimization.md');
    const oldText = '<!-- Generated by Xirang -->\nOld review';
    const managed = '---\nmetadata: { author: xirang, generatedBy: "0.0.0-test" }\n---\nOld artifact';
    const retiredCommand = path.join(root, 'commands', 'xirang', 'apply.md');
    const retiredAgent = path.join(root, 'agents', 'xirang-impact-sweeper.md');
    const retiredSkill = path.join(skills, 'xirang-optimizer', 'SKILL.md');
    const userRetiredSkill = path.join(skills, 'xirang-impact-sweeper', 'SKILL.md');
    for (const [file, text] of [
      [oldLocal, oldText], [unrelated, oldText], [unmarked, 'User notes'], [retiredCommand, managed],
      [retiredAgent, managed.replace('metadata:', 'name: xirang-impact-sweeper\nmetadata:')],
      [retiredSkill, managed], [userRetiredSkill, 'User skill'],
    ]) {
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, text);
    }
    const common = path.join(skills, 'xirang-common', 'SKILL.md');
    const propose = path.join(skills, 'xirang-propose', 'SKILL.md');
    await fs.unlink(propose);
    await fs.mkdir(propose);
    const note = path.join(propose, 'notes.md');
    await fs.writeFile(note, 'User directory');
    const before = await fs.stat(common);

    const update = await runCLI(['update', '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    expect(update.stdout).toContain('REFERENCES_RETIRED');
    expect(update.stdout).toContain('TOOL_ARTIFACTS_RETIRED');
    expect(update.stdout).not.toContain('TOOL_RESTART_REQUIRED');
    for (const file of [oldLocal, retiredCommand, retiredAgent, retiredSkill]) {
      await expect(fs.access(file), file).rejects.toMatchObject({ code: 'ENOENT' });
    }
    await expect(fs.readFile(unmarked, 'utf8')).resolves.toBe('User notes');
    await expect(fs.readFile(unrelated, 'utf8')).resolves.toBe(oldText);
    const again = await runCLI(['update', '--json'], options);
    expect(again).toMatchObject({ exitCode: 0, stderr: '' });
    const after = await fs.stat(common);
    expect(after).toMatchObject({ ino: before.ino, mtimeMs: before.mtimeMs });
    await expect(fs.readFile(note, 'utf8')).resolves.toBe('User directory');
    await expect(fs.readFile(userRetiredSkill, 'utf8')).resolves.toBe('User skill');
  });

  it('retires unmarked baseline bodies only at their registered paths', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'pi', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const skills = path.join(testDir, '.pi', 'skills');
    const root = path.join(testDir, '.xirang', 'references');
    // Exact unmarked bodies from the last flat-layout setup (314861fe), filed by its registered skill.
    const fixtures = fileURLToPath(new URL('../fixtures/legacy-reference-bodies/', import.meta.url));
    const inventory = new Set<string>();
    const retired: [string, string][] = [];
    for (const skill of await fs.readdir(fixtures)) {
      for (const name of await fs.readdir(path.join(fixtures, skill))) {
        const content = await fs.readFile(path.join(fixtures, skill, name), 'utf8');
        expect(content).not.toMatch(/^<!-- Generated by Xirang -->/);
        inventory.add(`xirang-${name}`);
        retired.push([path.join(root, `xirang-${name}`), content]);
        retired.push([path.join(skills, skill, 'references', name), content.replace(/\r?\n/g, '\r\n')]);
      }
    }
    const names = (await fs.readFile(new URL('../fixtures/legacy-flat-reference-names.txt', import.meta.url), 'utf8')).trim().split(/\r?\n/);
    expect(inventory).toEqual(new Set(names.filter(name => name !== 'xirang-decomposition-use.md')));
    const oldReview = await fs.readFile(path.join(fixtures, 'xirang-apply-change', 'apply-step-3-review.md'), 'utf8');
    const preserved = [
      [path.join(skills, 'xirang-explore', 'references', 'apply-step-3-review.md'), oldReview],
      [path.join(root, 'xirang-unregistered.md'), oldReview],
    ];
    for (const [file, content] of [...retired, ...preserved]) {
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, content);
    }
    const update = await runCLI(['update', '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    expect(update.stdout).not.toContain('TOOL_RESTART_REQUIRED');
    for (const [file] of retired) await expect(fs.access(file), file).rejects.toMatchObject({ code: 'ENOENT' });
    for (const [file, content] of preserved) await expect(fs.readFile(file, 'utf8')).resolves.toBe(content);
  });

  it.each(['setup', 'update', 'update --force'])('%s keeps OpenSpec and OPSX alongside the Xirang workbench', async entry => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const tools = 'claude,codex,github-copilot';
    const setup = ['setup', '--tools', tools, '--json'];
    if (entry !== 'setup') expect(await runCLI(setup, options)).toMatchObject({ exitCode: 0, stderr: '' });
    const generated = (author: string) => `---\r\nmetadata: { author: ${author}, generatedBy: "0.0.0-test" }\r\n---\r\nOriginal bytes\r\n`;
    const xirang = generated('xirang');
    const reference = '<!-- Generated by Xirang -->\r\nOriginal bytes\r\n';
    const protectedFiles = [
      ['openspec/config.yaml', 'schema: spec-driven\r\n'],
      ['.codex/skills/opsx-new-change/SKILL.md', generated('openspec')],
      ['.claude/skills/opsx-new-change/SKILL.md', xirang],
      ['.claude/skills/opsx-impact-sweeper/SKILL.md', xirang],
      ['.claude/skills/opsx-bootstrap-opsx/SKILL.md', xirang],
      ['.claude/skills/xirang-reviewer/SKILL.md', generated('opsx')],
      ['.claude/skills/xirang-snack/notes.md', 'User notes'],
      ['.codex/skills/xirang-snack/SKILL.md', 'User skill'],
      ['.claude/skills/user-skill/SKILL.md', 'My skill\r\n'],
      ['.claude/commands/opsx/new.md', xirang],
      ['.github/prompts/opsx-apply.prompt.md', xirang],
      ['.xirang/references/opsx-apply-phase2-optimization.md', reference],
    ];
    const toolLocalRetirements = [
      ['.claude/skills/xirang-optimizer/SKILL.md', xirang],
      ['.claude/skills/xirang-snack/SKILL.md', xirang],
      ['.codex/skills/xirang-bootstrap-arch/SKILL.md', xirang],
      ['.github/prompts/xirang-apply.prompt.md', xirang],
    ];
    const updateOnlyRetirements = [
      ['.claude/commands/xirang/new.md', xirang],
      ['.xirang/references/xirang-apply-phase2-optimization.md', reference],
      ['.xirang/references/snack/reconcile.md', reference],
    ];
    for (const [relative, content] of [...protectedFiles, ...toolLocalRetirements, ...updateOnlyRetirements]) {
      const file = path.join(testDir, relative);
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, content);
    }

    const result = await runCLI(entry === 'setup' ? setup : [...entry.split(' '), '--json'], options);
    expect(result, result.stdout).toMatchObject({ exitCode: 0, stderr: '' });
    for (const id of tools.split(',')) expect(getToolSkillStatus(testDir, id).fullyConfigured).toBe(true);
    const preserved = entry === 'setup' ? [...protectedFiles, ...updateOnlyRetirements] : protectedFiles;
    const retired = entry === 'setup' ? toolLocalRetirements : [...toolLocalRetirements, ...updateOnlyRetirements];
    for (const [file, content] of preserved) await expect(fs.readFile(path.join(testDir, file)), file).resolves.toEqual(Buffer.from(content));
    for (const [file] of retired) await expect(fs.access(path.join(testDir, file)), file).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('cleans registered historical Xirang command layouts only for configured tools', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const roots = {
      claude: '.claude/commands/xirang', cursor: '.cursor/commands', windsurf: '.windsurf/workflows',
      gemini: '.gemini/commands/xirang', continue: '.continue/prompts', cline: '.clinerules/workflows',
    } as const;
    const managed = '---\nmetadata: { author: xirang, generatedBy: "0.0.0-test" }\n---\nOld artifact';
    const retired = Object.values(roots).map(dir => path.join(testDir, dir, 'xirang-new.md'));
    const clineHistory = path.join(testDir, roots.cline, 'xirang-new.md');
    const clineCurrent = path.join(testDir, '.cline', 'workflows', 'xirang-new.md');
    const clineOpsxHistory = path.join(testDir, '.clinerules', 'skills', 'opsx-new-change', 'SKILL.md');
    const tools = Object.keys(roots);
    const setup = (ids: string[]) => runCLI(['setup', '--tools', ids.join(','), '--json'], options);
    expect((await setup(tools.filter(id => id !== 'cline'))).exitCode).toBe(0);
    for (const file of [...retired, clineCurrent, clineOpsxHistory]) {
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, managed);
    }
    for (const cline of [false, true]) {
      if (cline) {
        expect((await setup(['cline'])).exitCode).toBe(0);
        await fs.access(path.join(testDir, '.cline', 'skills', 'xirang-common', 'SKILL.md'));
      }
      const update = await runCLI(['update', '--json'], options);
      expect(update.exitCode, update.stdout).toBe(0);
      expect(update.stdout).toContain('TOOL_ARTIFACTS_RETIRED');
      expect(update.stdout).not.toContain('TOOL_RESTART_REQUIRED');
      for (const file of retired) {
        if (!cline && file === clineHistory) await expect(fs.readFile(file, 'utf8')).resolves.toBe(managed);
        else await expect(fs.access(file), file).rejects.toMatchObject({ code: 'ENOENT' });
      }
      for (const file of [clineCurrent, clineOpsxHistory]) await expect(fs.readFile(file, 'utf8'), file).resolves.toBe(managed);
    }
  });

  it.each(['.xirang', '.xirang/references', '.xirang/references/model'])('rejects a linked shared-guidance ancestor at %s before setup or update writes', async relative => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = ['setup', '--tools', 'pi', '--json'];
    const initialized = await runCLI(setup, options);
    expect(initialized.exitCode, initialized.stderr).toBe(0);
    const base = path.join(testDir, '.xirang');
    const config = path.join(base, 'config.yaml');
    const old = path.join(base, 'references', 'xirang-semantic-refinement.md');
    const edited = path.join(base, 'references', 'model', 'decomposition.md');
    const legacyConfig = 'decomposition: xirang-semantic-refinement.md\n';
    const retired = '<!-- Generated by Xirang -->\nOld method';
    const modified = '<!-- Generated by Xirang -->\nLocally edited method';
    await fs.writeFile(config, legacyConfig);
    await fs.writeFile(old, retired);
    await fs.writeFile(edited, modified);
    const linked = path.join(testDir, ...relative.split('/'));
    const outside = path.join(testDir, 'linked-target');
    await fs.rename(linked, outside);
    await fs.symlink(outside, linked, process.platform === 'win32' ? 'junction' : 'dir');
    for (const args of [['update', '--json'], setup]) {
      const result = await runCLI(args, options);
      expect(result.exitCode).not.toBe(0);
      expect(normalizeOutputPaths(result.stdout, testDir)).toContain(linked.replaceAll('\\', '\\\\'));
      await expect(fs.readFile(config, 'utf8')).resolves.toBe(legacyConfig);
      await expect(fs.readFile(old, 'utf8')).resolves.toBe(retired);
      await expect(fs.readFile(edited, 'utf8')).resolves.toBe(modified);
      expect((await fs.lstat(linked)).isSymbolicLink()).toBe(true);
    }
  });

  it('recovers a tool when the managed common skill is the only published skill', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'pi', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const skills = path.join(testDir, '.pi', 'skills');
    const names = await fs.readdir(skills);
    for (const name of names) if (name !== 'xirang-common') await fs.rm(path.join(skills, name), { recursive: true });
    expect(getToolSkillStatus(testDir, 'pi')).toEqual({ configured: true, fullyConfigured: false, skillCount: 0 });
    const update = await runCLI(['update', '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    expect(update.stdout).toContain('TOOL_RESTART_REQUIRED');
    expect((await fs.readdir(skills)).sort()).toEqual(names.sort());
    expect(await runCLI(['update', '--json'], options)).toMatchObject({ exitCode: 0, stderr: '' });
  });

  it.each([
    ['missing version', 'author: xirang'],
    ['foreign generator', 'generatedBy: my-docs-generator'],
    ['foreign generator with Xirang author', 'author: xirang, generatedBy: my-docs-generator'],
    ['foreign author with release version', 'author: my-docs, generatedBy: "0.2.11"'],
    ['release version without Xirang author', 'generatedBy: "0.2.11"'],
    ['legacy brand at an active path', 'author: openspec, generatedBy: "0.2.11"'],
  ])('does not discover or replace a same-name skill with %s', async (_kind, metadata) => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'none', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const skill = path.join(testDir, '.pi', 'skills', 'xirang-propose', 'SKILL.md');
    await fs.mkdir(path.dirname(skill), { recursive: true });
    const user = `---\nname: xirang-propose\nmetadata: { ${metadata} }\n---\nMy skill\n`;
    await fs.writeFile(skill, user);
    expect(getToolSkillStatus(testDir, 'pi').configured).toBe(false);
    const update = await runCLI(['update', '--json'], options);
    expect(update).toMatchObject({ exitCode: 0, stderr: '' });
    expect(update.stdout).toContain('TOOL_NONE_CONFIGURED');
    await expect(fs.readFile(skill, 'utf8')).resolves.toBe(user);
    await expect(fs.readdir(path.join(testDir, '.pi', 'skills'))).resolves.toEqual(['xirang-propose']);
    await expect(fs.access(path.join(testDir, '.pi', 'agents'))).rejects.toMatchObject({ code: 'ENOENT' });
    const references = path.join(testDir, '.xirang', 'references');
    expect((await fs.readdir(references, { recursive: true })).filter(name => name.endsWith('.md'))).toHaveLength(18);

    const explicit = await runCLI(['setup', '--tools', 'pi', '--json'], options);
    expect(explicit.exitCode).not.toBe(0);
    expect(explicit.stdout).toContain('TOOL_FILE_UNMANAGED');
    await expect(fs.readFile(skill, 'utf8')).resolves.toBe(user);
  });

  it.each(['pi', 'none'])('retires owned Review files only and preserves custom policies on update (%s)', async tool => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', tool, '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const dir = path.join(testDir, '.xirang');
    const refs = path.join(dir, 'references');
    await fs.mkdir(path.join(refs, 'apply'), { recursive: true });
    await fs.mkdir(path.join(refs, 'testing'), { recursive: true });
    await fs.mkdir(path.join(refs, 'model'), { recursive: true });
    const retired = ['model/expected', 'testing/test-quality', 'quality/reassessment', 'quality/opt-reassessment', 'apply/repeated-failure', 'quality/correction-review', 'quality/optimization-failure',
      'quality/recovery', 'quality/seal', 'quality/wording-clarification'].map(name => path.join(refs, name + '.md'));
    for (const file of retired) await fs.writeFile(file, '<!-- Generated by Xirang -->\r\nOld');
    const user = path.join(refs, 'apply', 'partial-review.md');
    const custom = path.join(refs, 'quality', 'my-review.md');
    const other = path.join(refs, 'quality', 'my-opt.md');
    await fs.writeFile(user, 'User');
    await fs.writeFile(custom, 'Corrections');
    await fs.writeFile(other, '<!-- Generated by Xirang -->\nImprovements');
    const config = path.join(dir, 'config.yaml');
    const maintenance = path.join(refs, 'team.md');
    await fs.writeFile(maintenance, 'Team policy');
    const choice = 'modelMaintenance: .xirang/references/team.md\ncorrectionReview: .xirang/references/quality/my-review.md\noptimizationReview: .xirang/references/quality/my-opt.md\n';
    await fs.writeFile(config, choice);
    const update = await runCLI(['update', '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    expect(update.stdout).toContain('REFERENCES_RETIRED');
    for (const file of retired) await expect(fs.stat(file)).rejects.toMatchObject({ code: 'ENOENT' });
    expect(await fs.readFile(user, 'utf8')).toBe('User');
    expect(await fs.readFile(config, 'utf8')).toBe(choice);
    const userModelGuide = path.join(refs, 'model', 'expected.md');
    await fs.writeFile(userModelGuide, 'Project-specific guide');
    const repeated = await runCLI(['update', '--force', '--json'], options);
    expect(repeated.exitCode, repeated.stderr).toBe(0);
    expect(await fs.readFile(userModelGuide, 'utf8')).toBe('Project-specific guide');
    for (const [field, value] of [['modelMaintenance', 'Team policy'], ['correctionReview', 'Corrections'], ['optimizationReview', 'Improvements']]) {
      const read = await runCLI(['config', 'project', '--read', field], options);
      expect(read.exitCode, read.stderr).toBe(0);
      expect(read.stdout).toContain(value);
    }
  });

  it('reports and completes cleanup of the historical flat inventory when that is the only change', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'pi', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const root = path.join(testDir, '.xirang', 'references');
    // Independently captured from the pre-migration all-tool setup, plus the retired decomposition guide.
    const inventory = (await fs.readFile(new URL('../fixtures/legacy-flat-reference-names.txt', import.meta.url), 'utf8')).trim().split(/\r?\n/);
    const legacy = inventory.map(name => path.join(root, name));
    const marker = '<!-- Generated by Xirang -->\nOld guidance';
    await Promise.all(legacy.map(file => fs.writeFile(file, marker)));
    const userFile = path.join(root, 'xirang-unregistered.md');
    await fs.writeFile(userFile, marker);

    const update = await runCLI(['update', '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    for (const file of legacy) await expect(fs.access(file), file).rejects.toMatchObject({ code: 'ENOENT' });
    expect(update.stderr).toBe('');
    expect(update.stdout).toContain('REFERENCES_RETIRED');
    expect(update.stdout).not.toContain('TOOL_RESTART_REQUIRED');
    await expect(fs.readFile(userFile, 'utf8')).resolves.toBe(marker);
    expect(await runCLI(['update', '--json'], options)).toMatchObject({ exitCode: 0, stderr: '' });
  });

  it.each([
    { target: 'model/decomposition.md', retired: 'xirang-semantic-refinement.md', kind: 'file' },
    { target: 'model/decomposition.md', retired: 'xirang-semantic-refinement.md', kind: 'directory' },
    { target: 'quality/review.md', retired: 'xirang-apply-step-3-review.md', kind: 'file' },
  ])('does not retire old guidance if a user-owned $kind blocks $target', async ({ target, retired, kind }) => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'pi', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const config = path.join(testDir, '.xirang', 'config.yaml');
    const original = 'decomposition: xirang-semantic-refinement.md\n';
    await fs.writeFile(config, original);
    const root = path.join(testDir, '.xirang', 'references');
    const legacy = path.join(root, retired);
    const replacement = path.join(root, target);
    const oldText = '<!-- Generated by Xirang -->\nOld default';
    await fs.writeFile(legacy, oldText);
    await fs.unlink(replacement);
    if (kind === 'directory') await fs.mkdir(replacement);
    const userFile = kind === 'directory' ? path.join(replacement, 'notes.md') : replacement;
    await fs.writeFile(userFile, 'User notes');

    const blocked = await runCLI(['update', '--json'], options);
    expect(blocked.exitCode).not.toBe(0);
    expect(blocked.stdout).toContain(path.basename(target));
    await expect(fs.readFile(config, 'utf8')).resolves.toBe(original);
    await expect(fs.readFile(legacy, 'utf8')).resolves.toBe(oldText);
    await expect(fs.readFile(userFile, 'utf8')).resolves.toBe('User notes');
    await fs.rm(replacement, { recursive: true });
    const repaired = await runCLI(['update', '--json'], options);
    expect(repaired.exitCode, repaired.stderr).toBe(0);
    await expect(fs.access(legacy)).rejects.toMatchObject({ code: 'ENOENT' });
    expect(await fs.readFile(config, 'utf8')).toBe(original);
  });

  it.each(['setup', 'setup nested', 'update'] as const)('rejects conflicting registrations before %s persists anything', async command => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = ['setup', '--tools', 'pi', '--json'];
    const root = path.join(testDir, '.xirang', 'references');
    if (command === 'update') {
      const initialized = await runCLI(setup, options);
      expect(initialized.exitCode, initialized.stderr).toBe(0);
      await fs.rm(root, { recursive: true });
    } else {
      // Convert the test harness's prepared directory back to a new workspace.
      await fs.rmdir(path.dirname(root));
    }
    const entry = WorkflowManifestRegistry.get('apply')!;
    const template = entry.getSkillTemplate();
    const contentsBefore = (await fs.readdir(testDir, { recursive: true })).sort();
    const override = vi.spyOn(entry, 'getSkillTemplate').mockReturnValue({ ...template, referenceFiles: [
      ...(template.referenceFiles ?? []), { path: 'references/model/context.md', content: 'Conflicting registration' },
    ] });
    try {
      const args = command === 'setup nested' ? [...setup, path.join(testDir, 'absent', 'nested', 'workspace')]
        : command === 'setup' ? setup : ['update', '--json'];
      const result = await runCLI(args, options);
      expect(result.exitCode).not.toBe(0);
      expect(result.stdout).toContain('Duplicate skill reference file name: model/context.md');
      expect((await fs.readdir(testDir, { recursive: true })).sort()).toEqual(contentsBefore);
    } finally {
      override.mockRestore();
    }
  });

  it.each([
    { pathName: 'ordinary update at the same version', installedVersionChanged: false, flags: [] },
    { pathName: 'ordinary update after a version change', installedVersionChanged: true, flags: [] },
    { pathName: 'forced update at the same version', installedVersionChanged: false, flags: ['--force'] },
  ])('repairs missing and edited shared references via $pathName', async ({ installedVersionChanged, flags }) => {
    const workspace = path.join(testDir, 'workspace');
    await fs.mkdir(workspace);
    const options = { cwd: workspace, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'pi', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);

    const referencesDir = path.join(workspace, '.xirang', 'references');
    const missing = ['explore/return.md', 'debugging/diagnosis.md'];
    const edited = 'implementation/code-retirement.md';
    const expected = new Map<string, string>();
    for (const relativePath of [...missing, edited]) {
      const file = path.join(referencesDir, relativePath);
      expected.set(file, await fs.readFile(file, 'utf8'));
      if (relativePath === edited) await fs.writeFile(file, '<!-- Generated by Xirang -->\nedited retirement');
      else await fs.unlink(file);
    }
    if (installedVersionChanged) {
      const skills = path.join(workspace, '.pi', 'skills');
      for (const name of await fs.readdir(skills)) {
        const file = path.join(skills, name, 'SKILL.md');
        const content = await fs.readFile(file, 'utf8');
        const older = content.replace(/^  generatedBy: .+$/m, '  generatedBy: "0.0.0"');
        expect(older).not.toBe(content);
        await fs.writeFile(file, older);
      }
    }

    const update = await runCLI(['update', ...flags, '--json'], options);
    expect(update.exitCode, update.stderr).toBe(0);
    for (const [file, content] of expected) {
      await expect(fs.readFile(file, 'utf8'), file).resolves.toBe(content);
    }
    expect(update.stdout).toContain('REFERENCES_UPDATED');
    if (!flags.length && !installedVersionChanged) expect(update.stdout).not.toContain('TOOL_RESTART_REQUIRED');
  });

  it.each([
    ['opening quotes', 'developer_instructions = """', '', undefined],
    ['split CRLF in prompt', 'developer_instructions = """\r\npartial prompt\r', "model = 'gpt-5'\r\n", 'model = "gpt-5"'],
    ['partial delimiter', 'developer_instructions = """\npartial prompt\n""', String.raw`model = "gpt-\u0035"` + '\n', 'model = "gpt-5"'],
    ['partial field name', 'developer_instr', '', undefined],
  ])('recovers generated Codex reviewer with %s left at EOF', async (_case, body, header, model) => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'codex', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const agent = path.join(testDir, '.codex', 'agents', 'xirang-reviewer.toml');
    const expected = await fs.readFile(agent, 'utf8');
    const prefix = expected.slice(0, expected.indexOf('developer_instructions'));
    await fs.writeFile(agent, prefix + header + body);
    const reference = path.join(testDir, '.xirang', 'references', 'xirang-model-context.md');
    await fs.writeFile(reference, '<!-- Generated by Xirang -->\nold context');
    const update = () => runCLI(['update', '--json'], options);
    const repaired = await update();
    expect(repaired.exitCode, repaired.stderr).toBe(0);
    const result = await fs.readFile(agent, 'utf8');
    expect(result).toBe(model ? expected.replace(/^sandbox_mode/m, `${model}\nsandbox_mode`) : expected);
    await expect(fs.access(reference)).rejects.toMatchObject({ code: 'ENOENT' });
    await expect(update()).resolves.toMatchObject({ exitCode: 0, stderr: '' });
  });

  it('isolates damaged Codex settings while repairing another tool', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', 'codex,pi', '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const agent = path.join(testDir, '.codex', 'agents', 'xirang-reviewer.toml');
    const original = await fs.readFile(agent, 'utf8');
    const prefix = original.slice(0, original.indexOf('developer_instructions'));
    const before = prefix + 'model = "unfinished\ndeveloper_instructions = """';
    await fs.writeFile(agent, before);
    const skill = path.join(testDir, '.pi', 'skills', 'xirang-apply-change', 'SKILL.md');
    const expected = await fs.readFile(skill, 'utf8');
    for (const flags of [[], ['--force']]) {
      await fs.writeFile(skill, expected + 'drift');
      const update = await runCLI(['update', ...flags, '--json'], options);
      expect(update).toMatchObject({ exitCode: 1, stderr: '' });
      expect(JSON.parse(normalizeOutputPaths(update.stdout, testDir)).diagnostics).toEqual(expect.arrayContaining([
        expect.objectContaining({
          code: 'TOOL_SETTINGS_INVALID', scope: expect.objectContaining({ file: agent, ref: 'codex' }), message: expect.stringMatching(/^Invalid TOML.*control characters/),
          location: { line: prefix.split('\n').length, column: 20, offset: Buffer.byteLength(prefix + 'model = "unfinished') },
          suggestion: expect.stringMatching(/owner/i),
        }),
        expect.objectContaining({ code: 'TOOL_RESTART_REQUIRED' }),
      ]));
      expect(update.stdout).not.toContain('unfinished');
      await expect(fs.readFile(skill, 'utf8')).resolves.toBe(expected);
      await expect(fs.readFile(agent, 'utf8')).resolves.toBe(before);
    }
    await fs.writeFile(agent, original);
    const retry = await runCLI(['update', '--json'], options);
    expect(retry).toMatchObject({ exitCode: 0, stderr: '' });
    expect(retry.stdout).not.toContain('TOOL_RESTART_REQUIRED');
  });

  it('protects invalid model bytes but recovers a truncated prompt with a literal U+FFFD model', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    await expect(runCLI(['setup', '--tools', 'codex', '--json'], options)).resolves.toMatchObject({ exitCode: 0 });
    const agent = path.join(testDir, '.codex', 'agents', 'xirang-reviewer.toml');
    const original = await fs.readFile(agent, 'utf8');
    const prefix = original.slice(0, original.indexOf('developer_instructions'));
    const source = (value: Buffer) => Buffer.concat([
      Buffer.from(prefix + 'model = "chosen-'), value, Buffer.from('"\ndeveloper_instructions = """\npartial'),
    ]);
    const bad = source(Buffer.from([0xff]));
    await fs.writeFile(agent, bad);
    const legacy = path.join(testDir, '.xirang', 'references', 'xirang-model-context.md');
    const old = '<!-- Generated by Xirang -->\nold context';
    await fs.writeFile(legacy, old);
    const update = () => runCLI(['update', '--json'], options);
    const blocked = await update();
    expect(blocked).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(normalizeOutputPaths(blocked.stdout, testDir)).diagnostics).toEqual([expect.objectContaining({
      scope: expect.objectContaining({ file: agent, line: prefix.split('\n').length }), message: expect.stringContaining('UTF-8'), level: 'error',
    })]);
    await expect(fs.readFile(agent)).resolves.toEqual(bad);
    await expect(fs.readFile(legacy, 'utf8')).resolves.toBe(old);
    await fs.writeFile(agent, Buffer.concat([source(Buffer.from('\uFFFD')), Buffer.from([0xe6, 0x81])]));
    const repaired = await update();
    expect(repaired).toMatchObject({ exitCode: 0, stderr: '' });
    expect(JSON.parse(repaired.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'TOOL_RESTART_REQUIRED' }));
    expect(parseToml(await fs.readFile(agent, 'utf8'))).toEqual({ ...parseToml(original), model: 'chosen-\uFFFD' });
    await expect(fs.access(legacy)).rejects.toMatchObject({ code: 'ENOENT' });
  });

  function withModel(initial: string, extension: string, setting: string) {
    return extension === 'md' ? initial.replace(/^---\n/, () => `---\n${setting}\n`)
      : initial.replace(/^name =/m, () => `${setting}\nname =`);
  }

  it.each([
    ['codex', 'toml', "model = 'gpt-5'", 'gpt-5'],
    ['codex', 'toml', String.raw`model = "gpt-\u0035"`, 'gpt-5'],
    ['codex', 'toml', String.raw`"model" = "gpt-\U00000035"`, 'gpt-5'],
    ['codex', 'toml', 'model = """\ngpt-5"""', 'gpt-5'],
    ['codex', 'toml', 'model = "vendor/model$$$$preview"', 'vendor/model$$$$preview'],
    ['codex', 'toml', String.raw`model = "vendor/model\b\u007f"`, 'vendor/model\b\u007f'],
    ['pi', 'md', String.raw`model: "vendor/model\b\u0000"`, 'vendor/model\b\u0000'],
    ['pi', 'md', 'model: "vendor/model$$$$preview"', 'vendor/model$$$$preview'],
  ])('preserves decoded model through %s sync: %s %s', async (toolId, extension, setting, expected) => {
    const request = { toolId, projectPath: testDir, workflows: ['explore'], version: '0.0.0-test' };
    const agent = path.join(testDir, `.${toolId}`, 'agents', `xirang-reviewer.${extension}`);
    expect((await ArtifactSyncEngine.syncOne(request)).error).toBeUndefined();
    const initial = await fs.readFile(agent, 'utf8');
    await fs.writeFile(agent, withModel(initial, extension, setting) + '\n# stale\n');
    expect((await ArtifactSyncEngine.syncOne(request)).error).toBeUndefined();
    const refreshed = await fs.readFile(agent, 'utf8');
    expect(refreshed).not.toContain('# stale');
    const metadata = extension === 'toml' ? parseToml(refreshed) : parseYaml(refreshed.split('---\n')[1]);
    expect(metadata.model).toBe(expected);
  });

  it.each([
    ['codex', 'toml', "model = 'gpt-5'", 'model = "gpt-5"'],
    ['pi', 'md', 'model: "vendor/model$$$$preview"', 'model: "vendor/model$$$$preview"'],
  ])('preserves the user model across ordinary update and refresh for %s: %s %s', async (toolId, extension, setting, expected) => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    const setup = await runCLI(['setup', '--tools', toolId, '--json'], options);
    expect(setup.exitCode, setup.stderr).toBe(0);
    const agent = path.join(testDir, `.${toolId}`, 'agents', `xirang-reviewer.${extension}`);
    const initial = await fs.readFile(agent, 'utf8');
    await fs.writeFile(agent, withModel(initial, extension, setting));
    const update = () => runCLI(['update', '--json'], options);
    await expect(update()).resolves.toMatchObject({ exitCode: 0 });
    expect((await fs.readFile(agent, 'utf8')).split('\n')).toContain(expected);

    // Force a same-version refresh through actual prompt drift, not just serialization style.
    await fs.appendFile(agent, '\n# stale content to remove\n');
    const repaired = await update();
    expect(repaired).toMatchObject({ exitCode: 0, stderr: '' });
    expect(JSON.parse(repaired.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'TOOL_RESTART_REQUIRED' }));
    const refreshed = await fs.readFile(agent, 'utf8');
    expect(refreshed.split('\n')).toContain(expected);
    expect(refreshed).not.toContain('stale content to remove');
    const before = await fs.stat(agent);
    const converged = await update();
    expect(converged).toMatchObject({ exitCode: 0, stderr: '' });
    expect(JSON.parse(converged.stdout)).toEqual({ success: true });
    await expect(fs.readFile(agent, 'utf8')).resolves.toBe(refreshed);
    expect(await fs.stat(agent)).toMatchObject({ ino: before.ino, mtimeMs: before.mtimeMs });
  });

  it.each(['claude', 'pi', 'opencode', 'codex'])('安装并更新 %s 的三角色且保留实验者model', async toolId => {
    const plan = createWorkflowArtifactPlan(['explore'], testDir);
    const artifacts = getPlannedToolArtifacts(testDir, toolId, plan);
    const extension = toolId === 'codex' ? 'toml' : 'md';
    const agentDir = path.join(testDir, `.${toolId}`, 'agents');
    for (const name of ['xirang-reviewer', 'xirang-optimizer', 'xirang-experimenter']) {
      expect(artifacts.agentFiles).toContain(path.join(agentDir, `${name}.${extension}`));
      expect(plan.expectedSkillDirNames).not.toContain(name);
    }
    const sync = () => ArtifactSyncEngine.syncOne({ toolId, projectPath: testDir, workflows: ['explore'], version: '0.0.0-test' });
    expect((await sync()).error).toBeUndefined();
    const experimenter = path.join(agentDir, `xirang-experimenter.${extension}`);
    const initial = await fs.readFile(experimenter, 'utf8');
    expect(initial).not.toMatch(/^model[: =]/m);
    const withModel = toolId === 'codex' ? initial.replace('name =', 'model = "user-model"\nname =') : initial.replace('---\n', '---\nmodel: "user-model"\n');
    await fs.writeFile(experimenter, withModel);
    expect((await sync()).error).toBeUndefined();
    expect(await fs.readFile(experimenter, 'utf8')).toMatch(/^model[: =]+"user-model"/m);
    await fs.writeFile(experimenter, withModel.replace('user-model', 'inherit'));
    expect((await sync()).error).toBeUndefined();
    expect(await fs.readFile(experimenter, 'utf8')).not.toMatch(/^model[: =]/m);
  });

  it('removes only the owned entry file when retiring a Xirang skill with user files', async () => {
    const skillDir = path.join(testDir, '.claude', 'skills', 'xirang-reviewer');
    const entry = path.join(skillDir, 'SKILL.md');
    const notes = path.join(skillDir, 'notes.md');
    await fs.mkdir(skillDir, { recursive: true });
    await fs.writeFile(entry, '---\nmetadata: { author: xirang, generatedBy: "0.0.0-test" }\n---\nRetired skill');
    await fs.writeFile(notes, 'User notes');

    const result = await ArtifactSyncEngine.syncOne({
      toolId: 'claude',
      projectPath: testDir,
      workflows: ['propose', 'explore'],
      version: '0.0.0-test',
    });

    expect(result.error).toBeUndefined();
    expect(result.skillsRemoved).toBe(1);
    await expect(fs.access(entry)).rejects.toMatchObject({ code: 'ENOENT' });
    await expect(fs.readFile(notes, 'utf8')).resolves.toBe('User notes');
    await expect(fs.stat(path.join(testDir, '.claude', 'agents', 'xirang-reviewer.md'))).resolves.toBeDefined();
  });

  it('projects Archive and Reviewer references without installing Apply or its exclusive references', async () => {
    const result = await ArtifactSyncEngine.syncOne({
      toolId: 'claude',
      projectPath: testDir,
      workflows: ['archive'],
      version: '0.0.0-test',
    });

    expect(result.error).toBeUndefined();
    const archiveReference = await fs.readFile(
      path.join(testDir, '.xirang', 'references', 'archive/abandon.md'),
      'utf-8'
    );
    expect(archiveReference).toBeTruthy();
    const applyReferences = getSkillTemplates(['apply'])[0].template.referenceFiles ?? [];
    const planned = getPlannedToolArtifacts(
      testDir, 'claude', createWorkflowArtifactPlan(['archive'], testDir)
    );
    for (const reference of applyReferences) {
      const referencePath = path.join(testDir, '.xirang', 'references', reference.path.slice('references/'.length));
      if ([
        'references/debugging/diagnosis.md', 'references/implementation/code-retirement.md', 'references/implementation/coding.md',
        'references/quality/review-after-corrections.md', 'references/quality/review-after-optimization.md',
      ].includes(reference.path)) {
        expect.soft(planned.skillFiles).toContain(referencePath);
        await expect.soft(fs.readFile(referencePath, 'utf8')).resolves.toContain(reference.content.trim());
      } else {
        expect.soft(planned.skillFiles).not.toContain(referencePath);
        await expect.soft(fs.stat(referencePath)).rejects.toMatchObject({ code: 'ENOENT' });
      }
    }
    await expect(fs.stat(path.join(testDir, '.claude', 'skills', 'xirang-apply-change'))).rejects.toThrow();
  });

  it('preserves user reference files and overwrites managed reference files', async () => {
    const referencesDir = path.join(testDir, '.xirang', 'references');
    await fs.mkdir(referencesDir, { recursive: true });
    await fs.writeFile(path.join(referencesDir, 'custom-archive-commit-message.md'), 'user template');
    await fs.mkdir(path.join(referencesDir, 'archive'));
    await fs.writeFile(path.join(referencesDir, 'archive/abandon.md'), '<!-- Generated by Xirang -->\nmodified');

    const result = await ArtifactSyncEngine.syncOne({
      toolId: 'claude',
      projectPath: testDir,
      workflows: ['archive'],
      version: '0.0.0-test',
    });

    expect(result.error).toBeUndefined();
    await expect(
      fs.readFile(path.join(referencesDir, 'custom-archive-commit-message.md'), 'utf-8')
    ).resolves.toBe('user template');
    await expect(
      fs.readFile(path.join(referencesDir, 'archive/abandon.md'), 'utf-8')
    ).resolves.toBeTruthy();
  });

  it('rejects duplicate shared reference file names', () => {
    expect(() =>
      collectSharedReferenceFiles([
        {
          workflowId: 'one',
          template: {
            referenceFiles: [{ path: 'references/archive/details.md', content: 'one' }],
          },
        },
        {
          workflowId: 'two',
          template: {
            referenceFiles: [{ path: 'references/archive/details.md', content: 'one' }],
          },
        },
      ])
    ).toThrow(/Duplicate skill reference file name: archive\/details\.md/);
  });

  async function verifyInstallation(workspace: string, toolIds: string[]) {
    const skills = ['xirang-common', 'xirang-build', 'xirang-explore', 'xirang-propose', 'xirang-apply-change', 'xirang-archive-change'];
    const agents = ['xirang-experimenter', 'xirang-reviewer', 'xirang-optimizer'];
    const expected = AI_TOOLS.filter(tool => toolIds.includes(tool.value)).flatMap(tool => [
      ...(tool.skillsDir ? skills.map(name => `${tool.skillsDir}/skills/${name}/SKILL.md`) : []),
      ...(tool.agentsDir && tool.agentFormat ? agents.map(name => `${tool.agentsDir}/agents/${name}.${tool.agentFormat === 'toml' ? 'toml' : 'md'}`) : []),
    ]).sort();

    const entries = await fs.readdir(workspace, { recursive: true, withFileTypes: true });
    const published = entries.filter(entry => !entry.isDirectory())
      .map(entry => path.relative(workspace, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'))
      .filter(name => !name.startsWith('.xirang/'));
    expect(published.sort(), toolIds.join(',')).toEqual(expected);
    const root = path.join(workspace, '.xirang', 'references');
    const references = await fs.readdir(root, { withFileTypes: true, recursive: true });
    const names = references.filter(entry => !entry.isDirectory()).map(entry =>
      path.relative(workspace, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'),
    );
    expect(names).toEqual(expect.arrayContaining(['.xirang/references/quality/review-after-corrections.md', '.xirang/references/quality/review-after-optimization.md', '.xirang/references/model/context.md']));
    expect(names).not.toContain('.xirang/references/implementation/external-systems.md');
    for (const name of names) expect(name).toMatch(/^\.xirang\/references\/[a-z-]+\/[a-z0-9-]+\.md$/);

    // Installed references are destinations, never roots. Follow each entry's
    // links independently so another stage cannot supply a missing route.
    const routes = (body: string) => [...projectReferenceRoutes(body), ...GUIDANCE_FIELDS
      .filter(field => body.includes(`xirang config project --read ${field}`))
      .map(field => PROJECT_CONFIG_FUNCTIONAL_DEFAULTS[field])];
    // Returning to Explore and revising directly in Propose are independent paths.
    const checkModelRoutes = (file: string, body: string, maintenance: boolean) => {
      expect(body, file).toContain('xirang config project --read decomposition');
      expect(body.includes('xirang config project --read modelMaintenance'), file).toBe(maintenance);
    };
    const returnGuide = path.join(root, 'explore/return.md');
    checkModelRoutes(returnGuide, await fs.readFile(returnGuide, 'utf8'), true);
    const edges = new Map(await Promise.all(names.map(async name =>
      [name, routes(await fs.readFile(path.join(workspace, name), 'utf8'))] as const)));
    const allReached = new Set<string>();
    const modelContext = ['model/context'];
    const authoring = [...modelContext, 'model/authoring'];
    const required: Record<string, string[]> = {
      'xirang-common': ['cli/use', 'configuration/use', 'configuration/edit', 'model/decomposition-authoring'],
      'xirang-build': authoring,
      'xirang-propose': [...authoring, 'model/maintenance', 'configuration/use'],
      'xirang-explore': [...authoring, 'model/maintenance', 'experiments/routing'],
      'xirang-apply-change': [...modelContext, 'experiments/routing'],
      'xirang-reviewer': [...modelContext, 'cli/use'],
      'xirang-optimizer': [...modelContext, 'cli/use'],
    };
    const registered = new Map([
      ...createWorkflowArtifactPlan(WorkflowManifestRegistry.getAllWorkflowIds()).skillTemplates.map(({ dirName, template }) => [dirName, [
        // Common also delivers shared files for use by other entries.
        ...(dirName === 'xirang-common' ? [] : [...template.referenceFiles ?? [], ...template.referenceDependencies ?? []]),
      ]] as const),
      ...getSubagentTemplates().map(role => [role.name, role.referenceDependencies ?? []] as const),
    ]);
    for (const relative of published) {
      const file = path.join(workspace, relative);
      const entry = path.basename(file) === 'SKILL.md' ? path.basename(path.dirname(file)) : path.parse(file).name;
      const content = await fs.readFile(file, 'utf8');
      const meta = file.endsWith('.toml') ? parseToml(content) : parseYaml(content.split('---\n')[1]);
      expect(relative.startsWith('.opencode/agents/') ? meta.metadata.xirangAgent : meta.name, relative).toBe(entry);
      if (['xirang-explore', 'xirang-propose', 'xirang-build'].includes(entry)) {
        checkModelRoutes(relative, content, entry !== 'xirang-build');
      }
      const reached = new Set(routes(content));
      for (const link of reached) {
        if (!edges.has(link)) throw new Error(`${relative} cannot resolve ${link}`);
        allReached.add(link);
        for (const next of edges.get(link)!) reached.add(next);
      }
      expect(reached.has('.xirang/references/model/expected.md'), entry).toBe(false);
      expect(reached.has('.xirang/references/implementation/coding.md'), entry).toBe(
        ['xirang-apply-change', 'xirang-reviewer', 'xirang-optimizer'].includes(entry),
      );
      for (const ref of required[entry] ?? []) expect(reached, entry).toContain(`.xirang/references/${ref}.md`);
      expect(registered.has(entry), entry).toBe(true);
      for (const ref of registered.get(entry)!) expect(reached, entry).toContain(`.xirang/${ref.path}`);
    }
    expect([...allReached].sort()).toEqual(names.sort());
  }

  it('setup and update publish only the supported workflow entry points', async () => {
    const workspace = path.join(testDir, 'workspace');
    const codexHome = path.join(testDir, 'codex-home');
    await fs.mkdir(workspace);
    await fs.mkdir(codexHome);
    const options = { cwd: workspace, env: { XDG_CONFIG_HOME: path.join(testDir, 'config'), CODEX_HOME: codexHome } };
    for (const [label, args] of [
      ['setup', ['setup', '--tools', 'all']],
      ['update', ['update']],
      ['update --force', ['update', '--force']],
    ] as const) {
      const result = await runCLI([...args, '--json'], options);
      expect(result.exitCode, result.stderr).toBe(0);
      await verifyInstallation(workspace, AI_TOOLS.map(tool => tool.value));
      await expect(fs.access(path.join(workspace, '.xirang', 'model'))).rejects.toMatchObject({ code: 'ENOENT' });
      const diagnostics = JSON.parse(result.stdout).diagnostics ?? [];
      expect(diagnostics.some((d: { code: string }) => d.code === 'TOOL_RESTART_REQUIRED')).toBe(label !== 'update');
      expect(result.stderr).toBe('');
      await expect(fs.readdir(codexHome, { recursive: true }), label).resolves.toEqual([]);
    }
  });

  describe.each([
    ['codex', '.codex'],
    ['claude', '.claude'],
    ['pi', '.pi'],
    ['opencode', '.opencode'],
    ['cursor', '.cursor'],
  ] as const)('%s workflow installation', (toolId, toolDir) => {
    const readSkill = (name: string) => fs.readFile(path.join(testDir, toolDir, 'skills', name, 'SKILL.md'), 'utf8');

    it('independently installs complete guidance with reachable references', async () => {
      await fs.rmdir(path.join(testDir, '.xirang'));
      const setup = await runCLI(['setup', '--tools', toolId, '--json'], {
        cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, '.xirang', 'config-home') },
      });
      expect(setup.exitCode, setup.stdout).toBe(0);
      await verifyInstallation(testDir, [toolId]);
      for (const skill of ['xirang-propose', 'xirang-apply-change']) {
        expect(await readSkill(skill)).toContain('.xirang/references/explore/return.md');
      }
      const entry = await readSkill('xirang-explore');
      expect(entry).not.toContain('explore/return.md');
      const reference = await fs.readFile(path.join(testDir, '.xirang/references/explore/return.md'), 'utf8');
      expect(reference).toContain('xirang hooks --read explore.before');
      for (const file of ['authoring', 'business-specification']) {
        expect(reference).toContain(`.xirang/references/model/${file}.md`);
      }
      for (const file of ['propose/drafting.md', 'propose/revision.md']) {
        const route = await fs.readFile(path.join(testDir, '.xirang', 'references', file), 'utf8');
        for (const id of ['proposal', 'design', 'semantic-delta', 'tasks']) {
          expect(projectReferenceRoutes(route), file).toContain(`.xirang/references/artifacts/${id}.md`);
        }
      }
    });
  });

  it('retires obsolete guidance only when managed', async () => {
    const options = { cwd: testDir, env: { XDG_CONFIG_HOME: path.join(testDir, 'config') } };
    expect((await runCLI(['setup', '--tools', 'pi'], options)).exitCode).toBe(0);
    const retired = ['apply/design-revision.md', 'records/coverage.md', 'implementation/external-systems.md'].map(file => path.join(testDir, '.xirang/references', file));
    for (const file of retired) await fs.writeFile(file, '<!-- Generated by Xirang -->\nold');
    expect((await runCLI(['update'], options)).exitCode).toBe(0);
    for (const file of retired) {
      await expect(fs.stat(file)).rejects.toMatchObject({ code: 'ENOENT' });
      await fs.writeFile(file, 'user content');
    }
    expect((await runCLI(['update', '--force'], options)).exitCode).toBe(0);
    for (const file of retired) expect(await fs.readFile(file, 'utf8')).toBe('user content');
  });

  describe('installed stage handoff protocol', () => {
    beforeEach(async () => {
      const result = await ArtifactSyncEngine.syncOne({ toolId: 'pi', projectPath: testDir, workflows: ['apply', 'propose'], version: '0.0.0-test' });
      expect(result.error).toBeUndefined();
    });

    it.each([
      ['records', 'write.md', 'xirang-propose'],
      ['artifacts', 'design.md', 'xirang-propose'],
    ])('routes %s/%s to the installed %s handoff rule', async (folder, file, skill) => {
      const reference = await fs.readFile(path.join(testDir, '.xirang', 'references', folder, file), 'utf8');
      const nodes = [...markdownNodes(unified().use(remarkParse).parse(reference))];
      const locators = nodes.flatMap(node =>
        node.type === 'inlineCode' && node.value?.endsWith('#stage-handoff') ? [node.value] : []);
      expect(locators).toEqual([`${skill}#stage-handoff`]);
      const target = await fs.readFile(path.join(testDir, '.pi', 'skills', skill, 'SKILL.md'), 'utf8');
      expect(target).toMatch(/^## Stage handoff$/m);
    });
  });

  it.each(['[[skill:archive]]', '/xirang:archive', '$xirang-archive-change', '/xirang-archive', '/xirang-archive-change', '/skill:xirang-archive-change'])(
    'rejects a tool-specific invocation in shared reference files: %s', invocation => {
    expect(() =>
      collectSharedReferenceFiles([
        {
          workflowId: 'archive',
          template: {
            referenceFiles: [{ path: 'references/archive/details.md', content: `Use \`${invocation}\`.` }],
          },
        },
      ])
    ).toThrow(/Tool-specific syntax in skill reference file: references\/archive\/details\.md/);
  });

  it.each([
    'references/unregistered/valid.md', 'references/apply/../valid.md',
    'references/apply/deeper/valid.md', 'references/apply.md',
    'references\\apply\\valid.md', 'C:/references/apply/valid.md', '/references/apply/valid.md',
  ])('rejects an unregistered or unsafe reference route: %s', reference => {
    expect(() => collectSharedReferenceFiles([{
      workflowId: 'apply', template: { referenceFiles: [{ path: reference, content: 'guidance' }] },
    }])).toThrow(/Invalid skill reference path/);
  });

  it('detects a malformed path suffix instead of interpreting it as a valid reference', () => {
    const base = '.xirang/references/model/context.md';
    expect(projectReferenceRoutes(`Read \`${base}~\`, or read ${base}.bak. Then reread \`${base}#other\` and \`${base}/\`.`))
      .toEqual([`${base}~`, `${base}.bak`, `${base}#other`, `${base}/`]);
    expect(projectReferenceRoutes(`Read ${base}; then read \`${base}\`. Use \`.xirang/references/artifacts/<id>.md\` for an artifact.`))
      .toEqual([base, base]);
  });

  it('writes one shared reference copy for multiple tools', async () => {
    const summary = await ArtifactSyncEngine.syncAll([
      {
        toolId: 'claude',
        projectPath: testDir,
        workflows: ['archive'],
        version: '0.0.0-test',
      },
      {
        toolId: 'codex',
        projectPath: testDir,
        workflows: ['archive'],
        version: '0.0.0-test',
      },
    ]);

    expect(summary.failed).toEqual([]);
    await expect(
      fs.readFile(
        path.join(testDir, '.xirang', 'references', 'archive/abandon.md'),
        'utf-8'
      )
    ).resolves.toBeTruthy();
    for (const tool of ['.claude', '.codex']) {
      const skills = await fs.readdir(path.join(testDir, tool, 'skills'), { recursive: true });
      expect(skills.map(name => name.split(path.sep)).filter(parts => parts.includes('references'))).toEqual([]);
    }
  });
});
