import { afterAll, describe, it, expect } from 'vitest';
import { promises as fs } from 'fs';
import path from 'path';
import { tmpdir } from 'os';
import { runCLI, cliProjectRoot } from '../helpers/run-cli.js';
import { AI_TOOLS } from '../../src/core/config.js';

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

const tempRoots: string[] = [];

async function prepareFixture(fixtureName: string): Promise<string> {
  const base = await fs.mkdtemp(path.join(tmpdir(), 'xirang-cli-e2e-'));
  tempRoots.push(base);
  const projectDir = path.join(base, 'project');
  await fs.mkdir(projectDir, { recursive: true });
  const fixtureDir = path.join(cliProjectRoot, 'test', 'fixtures', fixtureName);
  await fs.cp(fixtureDir, projectDir, { recursive: true });
  return projectDir;
}

function expectJsonOnlyOutput(result: Awaited<ReturnType<typeof runCLI>>) {
  expect(result.exitCode).toBe(0);
  expect(result.stderr).toBe('');
  expect(() => JSON.parse(result.stdout).data).not.toThrow();
}

afterAll(async () => {
  await Promise.all(tempRoots.map((dir) => fs.rm(dir, { recursive: true, force: true })));
});

describe('xirang CLI e2e basics', () => {
  it('shows help output', async () => {
    const result = await runCLI(['--help']);
    expect(result.exitCode).toBe(0);
    expect(result.stdout).toContain('Usage: xirang');
    expect(result.stderr).toBe('');
  });

  it('exposes Project Build Candidate commands without retired command families', async () => {
    const candidateHelp = await runCLI(['candidate', '--help']);
    expect(candidateHelp.exitCode).toBe(0);
    expect(candidateHelp.stdout).toContain('init');
    expect(candidateHelp.stdout).toContain('status');
    expect(candidateHelp.stdout).toContain('check');
    expect(candidateHelp.stdout).toContain('promote');

    const rootHelp = await runCLI(['--help']);
    expect(rootHelp.stdout).toContain('setup');
    expect(rootHelp.stdout).not.toMatch(/^\s*(init|bootstrap|migrate)\b/m);
  });

  it.each([['view'], ['arch', 'export']])('rejects removed commands (%s)', async (...command) => {
    const result = await runCLI(command);
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('Unknown command');
  });

  it('exposes only the xirang npm bin', async () => {
    const pkgRaw = await fs.readFile(path.join(cliProjectRoot, 'package.json'), 'utf-8');
    const pkg = JSON.parse(pkgRaw);
    expect(pkg.bin).toEqual({ xirang: './bin/xirang.js' });
  });

  it('shows dynamic tool ids in setup help', async () => {
    const result = await runCLI(['setup', '--help']);
    expect(result.exitCode).toBe(0);

    const expectedTools = AI_TOOLS.filter((tool) => tool.skillsDir)
      .map((tool) => '`' + tool.value + '`')
      .join(', ');
    const normalizedOutput = result.stdout.replace(/\s+/g, ' ').trim();
    expect(normalizedOutput).toContain(
      `using \`all\` or \`none\` or a comma-separated list of ${expectedTools}`
    );
    expect(normalizedOutput).not.toContain('--project-definition');
  });

  it('reports the package version', async () => {
    const pkgRaw = await fs.readFile(path.join(cliProjectRoot, 'package.json'), 'utf-8');
    const pkg = JSON.parse(pkgRaw);
    const result = await runCLI(['--version']);
    expect(result.exitCode).toBe(0);
    expect(result.stdout.trim()).toBe(pkg.version);
  });

  it('validates the tmp-init fixture with --all --json', async () => {
    const projectDir = await prepareFixture('tmp-init');
    const result = await runCLI(['check', '--all', '--json'], { cwd: projectDir });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toMatchObject({ success: true, data: { total: expect.any(Number), failed: 0 } });
  });

  it('keeps list --json free of spinner output', async () => {
    const projectDir = await prepareFixture('tmp-init');
    const result = await runCLI(['list', '--json'], { cwd: projectDir });
    expectJsonOnlyOutput(result);
  });

  it('keeps status --json free of spinner output', async () => {
    const projectDir = await prepareFixture('tmp-init');
    const result = await runCLI(['status', 'c1', '--json'], { cwd: projectDir });
    expectJsonOnlyOutput(result);
  });

  it('reports an unknown active Change in the fixture', async () => {
    const projectDir = await prepareFixture('tmp-init');
    const result = await runCLI(['check', 'does-not-exist'], { cwd: projectDir });
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('CHANGE_UNKNOWN');
    expect(result.stderr).toContain('does-not-exist');
  });

  describe('setup command non-interactive options', () => {

    it('rejects the retired definition option before creating a project', async () => {
      const project = await prepareFixture('tmp-init');
      const fresh = path.join(project, 'fresh');
      const result = await runCLI(['setup', fresh, '--tools', 'none', '--project-definition=Not saved', '--json'], { cwd: project });
      expect(result.exitCode).toBe(1);
      const { message, suggestion } = JSON.parse(result.stdout).diagnostics[0];
      expect(message).toContain('`--project-definition`');
      expect(suggestion).toContain('Semantic Model Build');
      await expect(fs.access(fresh)).rejects.toMatchObject({ code: 'ENOENT' });
    });

    it('rejects the retired definition option without refreshing an existing workspace', async () => {
      const project = await prepareFixture('tmp-init');
      const managed = path.join(project, '.xirang');
      const snapshot = async () => {
        const entries = (await fs.readdir(managed, { recursive: true, withFileTypes: true })).filter(entry => entry.isFile());
        return new Map(await Promise.all(entries.map(async entry => {
          const file = path.join(entry.parentPath, entry.name);
          return [path.relative(managed, file), await fs.readFile(file)] as const;
        })));
      };
      const before = await snapshot();
      const result = await runCLI(['setup', '--tools', 'pi', '--project-definition', 'Not saved'], { cwd: project });
      expect(result.exitCode).toBe(1);
      expect(result.stderr).toContain('--project-definition');
      expect(await snapshot()).toEqual(before);
      await expect(fs.lstat(path.join(project, '.pi'))).rejects.toMatchObject({ code: 'ENOENT' });
    });

    it('initializes with --tools list option', async () => {
      const projectDir = await prepareFixture('tmp-init');
      const emptyProjectDir = path.join(projectDir, '..', 'empty-project');
      await fs.mkdir(emptyProjectDir, { recursive: true });

      const result = await runCLI(
        ['setup', '--tools', 'claude'],
        { cwd: emptyProjectDir },
      );
      expect(result.exitCode).toBe(0);
      expect(result.stdout).toBe('');


      await expect(fs.access(path.join(emptyProjectDir, '.xirang', 'model'))).rejects.toMatchObject({ code: 'ENOENT' });
      // New init creates skills, not CLAUDE.md
      const claudeSkillPath = path.join(emptyProjectDir, '.claude/skills/xirang-explore/SKILL.md');
      const cursorSkillPath = path.join(emptyProjectDir, '.cursor/skills/xirang-explore/SKILL.md');
      expect(await fileExists(claudeSkillPath)).toBe(true);
      expect(await fileExists(cursorSkillPath)).toBe(false); // Not selected
    });

    it('initializes with --tools none option', async () => {
      const projectDir = await prepareFixture('tmp-init');
      const emptyProjectDir = path.join(projectDir, '..', 'empty-project');
      await fs.mkdir(emptyProjectDir, { recursive: true });

      const result = await runCLI(
        ['setup', '--tools', 'none'],
        { cwd: emptyProjectDir },
      );
      expect(result.exitCode).toBe(0);
      expect(result.stdout).toBe('');

      // With --tools none, no tool skills should be created
      const claudeSkillPath = path.join(emptyProjectDir, '.claude/skills/xirang-explore/SKILL.md');
      const cursorSkillPath = path.join(emptyProjectDir, '.cursor/skills/xirang-explore/SKILL.md');

      expect(await fileExists(claudeSkillPath)).toBe(false);
      expect(await fileExists(cursorSkillPath)).toBe(false);
    });

    it('returns error for invalid tool names', async () => {
      const projectDir = await prepareFixture('tmp-init');
      const emptyProjectDir = path.join(projectDir, '..', 'empty-project');
      await fs.mkdir(emptyProjectDir, { recursive: true });

      const result = await runCLI(['setup', '--tools', 'invalid-tool'], { cwd: emptyProjectDir });
      expect(result.exitCode).toBe(1);
      expect(result.stderr).toContain('Invalid Agent tool selection `invalid-tool`');
      expect(result.stderr).toContain('supported values are');
    });

    it('returns error when combining reserved keywords with explicit ids', async () => {
      const projectDir = await prepareFixture('tmp-init');
      const emptyProjectDir = path.join(projectDir, '..', 'empty-project');
      await fs.mkdir(emptyProjectDir, { recursive: true });

      const result = await runCLI(['setup', '--tools', 'all,claude'], { cwd: emptyProjectDir });
      expect(result.exitCode).toBe(1);
      expect(result.stderr).toContain('The reserved values `all` and `none` cannot be combined with other values');
    });
  });
});
