import { spawnSync } from 'node:child_process';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runCLI } from '../helpers/run-cli.js';
import { deltaElementUnit, minimalModel, writeModel, writeProjectModel } from '../helpers/model-fixture.js';

describe('real completion installer output', () => {
  let home: string;
  beforeEach(async () => {
    home = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-completion-output-'));
    vi.spyOn(os, 'homedir').mockReturnValue(home);
  });
  afterEach(async () => {
    vi.restoreAllMocks();
    await fs.rm(home, { recursive: true, force: true });
  });

  it('only serves current-model identifiers and ordinary active Changes to the completion protocol', async () => {
    const outside = path.join(home, 'elsewhere');
    const active = path.join(home, '.xirang', 'changes', 'demo-active');
    const history = path.join(home, '.xirang', 'changes', 'archive', 'demo-old');
    const noProposal = path.join(home, '.xirang', 'changes', 'demo-incomplete');
    const invalidName = path.join(home, '.xirang', 'changes', 'Demo Invalid');
    const root = { identity: 'current-element', parent: null, sections: '## Contract\n\n### Section: Rule\nAlways applies.\n' };
    await writeProjectModel(home, { ...minimalModel(), elements: [root] });
    await writeModel(path.join(home, '.xirang', 'candidate'), { ...minimalModel(), elements: [{ ...root, identity: 'candidate-element' }] });
    for (const dir of [active, history, noProposal, invalidName, outside]) await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(active, 'proposal.md'), '# Active Change\n');
    await fs.writeFile(path.join(history, 'proposal.md'), '# Archived Change\n');
    await fs.writeFile(path.join(invalidName, 'proposal.md'), '# Invalid Change name\n');
    const delta = path.join(active, 'elements');
    await fs.mkdir(delta);
    await fs.writeFile(path.join(delta, 'delta-only.md'), deltaElementUnit({ identity: 'delta-only', parent: root.identity,
      sections: '## ADDED Sections\n\n### Section: Rule\nAlways applies.\n' }, 'ADDED'));
    await fs.writeFile(path.join(delta, 'broken.md'), '---\nidentity: [broken\n');

    const options = { cwd: home };
    expect(await runCLI(['__complete', 'contracts'], options)).toMatchObject({ exitCode: 0, stdout: 'current-element\tElement Contract\n', stderr: '' });
    expect(await runCLI(['__complete', 'changes'], options)).toMatchObject({ exitCode: 0, stdout: 'demo-active\tactive Change\n', stderr: '' });
    for (const type of ['changes', 'contracts']) {
      expect(await runCLI(['__complete', type], { cwd: outside })).toMatchObject({ exitCode: 1, stdout: '', stderr: '' });
    }
  });

  it.for(['bash', 'fish'])('routes %s completion by command and argument rather than fixed word offsets', async (shell, context) => {
    if (spawnSync(shell, ['--version']).status !== 0) return context.skip();
    const generated = await runCLI(['completion', 'generate', shell]);
    expect(generated.exitCode).toBe(0);
    // Without bash-completion, Readline emits a separate word for the equals sign.
    const probe = shell === 'bash' ? `
      probe() {
        COMP_LINE=$1
        shift
        COMP_WORDS=("$@")
        COMP_CWORD=$(($# - 1))
        _xirang_completion
        echo "<\${COMPREPLY[*]}>"
      }
      probe 'xirang quality assign demo --project-root=/tmp r' xirang quality assign demo --project-root = /tmp r
      probe 'xirang --no-color quality --no-color assign --project-root /tmp demo o' xirang --no-color quality --no-color assign --project-root /tmp demo o
      probe 'xirang quality assign --project-root=/tmp/a==b@c demo r' xirang quality assign --project-root = /tmp/a == b @ c demo r
      probe 'xirang quality assign demo --project-root=r' xirang quality assign demo --project-root = r
      probe 'xirang quality assign demo --project-root=/tmp/a==r' xirang quality assign demo --project-root = /tmp/a == r
    ` : `
      complete -C 'xirang --no-color quality --no-color assign demo r'
      complete -C 'xirang quality assign --project-root=/tmp demo o'
      complete -C 'xirang --no-color model check --'
    `;
    const script = path.join(home, `probe.${shell}`);
    await fs.writeFile(script, generated.stdout + '\n' + probe);
    const result = spawnSync(shell, shell === 'bash' ? ['--noprofile', '--norc', script] : ['--no-config', script], {
      cwd: home, encoding: 'utf8', env: { ...process.env, HOME: home, BASH_ENV: '' },
    });
    expect(result.status, result.stderr).toBe(0);
    const words = result.stdout.trim().split(/\r?\n/).map(line => line.split('\t')[0]);
    expect(words).toEqual(shell === 'bash' ? ['<review>', '<opt>', '<review>', '<>', '<>'] : ['review', 'opt', '--json']);
  });

  it.for(['bash', 'fish', 'pwsh'])('offers only applicable model candidates through %s completion', async (shell, context) => {
    const version = spawnSync(shell, ['--version']);
    if (version.error && (version.error as NodeJS.ErrnoException).code === 'ENOENT') return context.skip();
    expect(version.error).toBeUndefined();
    const generated = await runCLI(['completion', 'generate', shell === 'pwsh' ? 'powershell' : shell]);
    expect(generated.exitCode, generated.stderr).toBe(0);
    // The hidden CLI protocol is covered separately. A native command on PATH supplies predictable
    // replies so this test isolates interpretation by the generated shell script.
    // npm installs both forms on Windows; Git Bash runs the extensionless one, PowerShell the `.cmd`.
    if (process.platform === 'win32' && shell === 'pwsh') {
      await fs.writeFile(path.join(home, 'xirang.cmd'), '@echo off\nif "%2"=="contracts" echo current-element\nif "%2"=="changes" echo demo-active\n');
    } else {
      await fs.writeFile(path.join(home, 'xirang'), '#!/bin/sh\ncase "$2" in\ncontracts) printf "current-element\\tElement Contract\\n" ;;\nchanges) printf "demo-active\\tactive Change\\n" ;;\nesac\n', { mode: 0o755 });
    }
    const cases = [
      ['model get-el', 'get-elements'],
      ['model get-elements --ch', '--change'],
      ['model get-elements already-typed curr', 'current-element'],
      ['model list-references --element curr', 'current-element'],
      ['model show-outline --depth 0 curr', 'current-element'],
      ['model show-outline already-typed curr', ''],
      ['model get-elements --change dem', 'demo-active'],
      ['model get-elements --change demo-active curr', ''],
      ['model get-elements --change=demo-active curr', ''],
      ['model list-relationships --change demo-active --element curr', ''],
      ['model list-references --direction curr', ''],
      ['model show-diff --change demo-active curr', ''],
      ['model show-diff --change dem', 'demo-active'],
    ];
    const lines = cases.map(([command]) => `xirang ${command}`);
    const shellProbe = {
      bash: `probe() {
        COMP_LINE=$1
        shift
        COMP_WORDS=("$@")
        COMP_CWORD=$(($# - 1))
        _xirang_completion
        printf '<%s>\\n' "\${COMPREPLY[*]}"
      }\n${lines.map(line => `probe '${line}' ${line.replace('=', ' = ')}`).join('\n')}`,
      fish: lines.map(line => `printf '<%s>\\n' (complete -C '${line}' | string split -f1 \\t | string join ' ')`).join('\n'),
      pwsh: lines.map(line => `$line = '${line}'; '<' + ((TabExpansion2 -InputScript $line -CursorColumn $line.Length).CompletionMatches.CompletionText -join ' ') + '>'`).join('\n'),
    }[shell];
    const script = path.join(home, `probe.${shell === 'pwsh' ? 'ps1' : shell}`);
    await fs.writeFile(script, generated.stdout + '\n' + shellProbe);
    const args = { bash: ['--noprofile', '--norc'], fish: ['--no-config'], pwsh: ['-NoProfile', '-NonInteractive', '-File'] }[shell];
    const result = spawnSync(shell, [...args!, script], {
      cwd: home, encoding: 'utf8', env: { ...process.env, HOME: home, BASH_ENV: '', PATH: `${home}${path.delimiter}${process.env.PATH}` },
    });
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout.trim().split(/\r?\n/)).toEqual(cases.map(([, candidate]) => `<${candidate}>`));
  });

  it('loads the literal POSIX path rather than its PowerShell separator alias', async context => {
    if (process.platform === 'win32' || spawnSync('pwsh', ['--version']).status !== 0) return context.skip();
    const dir = path.join(home, 'back\\slash');
    const target = path.join(dir, 'XirangCompletion.ps1');
    const alias = path.join(home, 'back', 'slash', 'XirangCompletion.ps1');
    await fs.mkdir(path.dirname(alias), { recursive: true });
    await fs.writeFile(alias, "throw 'wrong script'");
    const env = { PROFILE: path.join(dir, 'profile.ps1'), HOME: home };
    for (const json of [true, false]) {
      const result = await runCLI(['completion', 'install', 'powershell', ...(json ? ['--json'] : [])], { env });
      expect(result.exitCode, result.stderr).toBe(0);
      const command = json ? JSON.parse(result.stdout).data.instructions.at(-1) : result.stdout.trimEnd().split('\n').at(-1);
      const loaded = spawnSync('pwsh', ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command',
        `$ErrorActionPreference='Stop'; ${command}; (Get-Command Get-XirangChanges).Name`], {
        cwd: home, env: { ...process.env, ...env }, encoding: 'utf8',
      });
      expect(loaded.status, loaded.stderr).toBe(0);
      expect(loaded.stdout.trim()).toBe('Get-XirangChanges');
    }
    const removed = await runCLI(['completion', 'uninstall', 'powershell', '--yes'], { env });
    expect(removed.exitCode).toBe(0);
    await expect(fs.access(target)).rejects.toMatchObject({ code: 'ENOENT' });
    expect(await fs.readFile(alias, 'utf8')).toBe("throw 'wrong script'");
  });

  it('provides a literal PowerShell import without reading or creating a profile or requiring a shell', async () => {
    const dir = path.join(home, "User's $literal folder");
    const profile = path.join(dir, 'profile.ps1');
    const target = path.join(dir, 'XirangCompletion.ps1');
    const env = { PROFILE: profile, PATH: home };
    const result = await runCLI(['completion', 'install', 'powershell', '--verbose', '--json'], { env });
    expect(result.exitCode, result.stderr).toBe(0);
    const { installedPath, instructions } = JSON.parse(result.stdout).data;
    expect(installedPath).toEqual(target);
    expect(instructions.join('\n')).toContain(`. '${target.replaceAll("'", "''")}'`);
    expect(await fs.readdir(dir)).toEqual(['XirangCompletion.ps1']);
    const removed = await runCLI(['completion', 'uninstall', 'powershell', '--yes', '--json'], { env });
    expect(removed.exitCode, removed.stderr).toBe(0);
    expect(JSON.parse(removed.stdout).data.instructions.join('\n')).toContain(target);
    expect(await fs.readdir(dir)).toEqual([]);
  });

  it.each(['bash', 'zsh', 'fish', 'powershell'])('keeps generated and installed %s completions on the current command tree', async shell => {
    const profile = path.join(home, 'profile.ps1');
    const env = { ZSH: '', PROFILE: profile, XDG_CONFIG_HOME: home, XIRANG_NO_AUTO_CONFIG: '' };
    for (const name of ['.bashrc', '.zshrc', 'profile.ps1']) await fs.writeFile(path.join(home, name), '# User configuration\n');
    const generated = await runCLI(['completion', 'generate', shell], { env });
    expect(generated.exitCode, generated.stderr).toBe(0);
    expect(generated.stdout).toMatch(/\bcompletion\b/);
    expect(generated.stdout).not.toMatch(/\bfeedback\b/i);
    const installed = await runCLI(['completion', 'install', shell, '--verbose', '--json'], { env });
    expect(installed.exitCode, installed.stderr).toBe(0);
    const script = await fs.readFile(JSON.parse(installed.stdout).data.installedPath, 'utf8');
    const structured = await runCLI(['completion', 'generate', shell, '--json'], { env });
    expect(structured).toMatchObject({ exitCode: 0, stderr: '' });
    expect(JSON.parse(structured.stdout).data.script.trimEnd()).toBe(generated.stdout.trimEnd());
    const refused = await runCLI(['completion', 'uninstall', shell, '--json'], { env });
    expect(refused).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(refused.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'CONFIRMATION_REQUIRED' }] });
    await expect(fs.readFile(JSON.parse(installed.stdout).data.installedPath, 'utf8')).resolves.toBe(script);
    expect(script).toMatch(/\bcompletion\b/);
    expect(script).not.toMatch(/\b(?:feedback|review-check|opt-check|from-path|not-performed)\b/i);
    for (const word of ['skip-opt', 'changed-files', 'editor', 'files', 'current', 'clean', 'inventory', 'comparison', 'structure', 'refresh-baseline']) {
      expect(script).toContain(word);
    }
  });

  it.each(['bash', 'zsh', 'fish', 'powershell'])('keeps %s first/repeated installs and uninstall within the output contract', async shell => {
    const profile = path.join(home, 'profile.ps1');
    const env = { ZSH: '', PROFILE: profile, XDG_CONFIG_HOME: home, XIRANG_NO_AUTO_CONFIG: '' };
    for (const name of ['.bashrc', '.zshrc', 'profile.ps1']) await fs.writeFile(path.join(home, name), '# User configuration\n');
    for (const json of [true, false]) {
      for (let install = 0; install < 2; install++) {
        const result = await runCLI(['completion', 'install', shell, ...(json ? ['--json'] : [])], { env });
        expect(result.exitCode, result.stderr).toBe(0);
        if (json && shell === 'fish') expect(JSON.parse(result.stdout)).toEqual({ success: true });
        else if (shell === 'fish') expect(result.stdout).toBe('');
        else if (json) expect(JSON.parse(result.stdout).data.instructions).toEqual(expect.arrayContaining([expect.stringMatching(/restart|exec |\$PROFILE/i)]));
        else expect(result.stdout).toMatch(/restart|exec |\$PROFILE/i);
        expect(json ? JSON.stringify(JSON.parse(result.stdout).data ?? {}) : result.stdout).not.toMatch(/installed|up to date|activate automatically|available immediately/i);
        if (json) expect(result.stderr).toBe('');
      }
      const removed = await runCLI(['completion', 'uninstall', shell, '--yes', ...(json ? ['--json'] : [])], { env });
      expect(removed.exitCode, removed.stderr).toBe(0);
      if (shell === 'powershell') {
        const instructions = json ? JSON.parse(removed.stdout).data.instructions.join('\n') : removed.stdout;
        expect(instructions).toContain(path.join(home, 'XirangCompletion.ps1'));
        expect(instructions).toContain('$PROFILE');
        expect(await fs.readFile(profile, 'utf8')).toBe('# User configuration\n');
      } else if (json) {
        expect(removed.stderr).toBe('');
        expect(JSON.parse(removed.stdout)).toEqual({ success: true });
      } else expect(removed.stdout).toBe('');
    }
    for (const name of ['.bashrc', '.zshrc', 'profile.ps1']) expect(await fs.readFile(path.join(home, name), 'utf8')).toContain('# User configuration');
  });
});
