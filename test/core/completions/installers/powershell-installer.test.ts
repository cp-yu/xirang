import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { hasPowerShell } from '../../../helpers/powershell.js';
import { withOutput } from '../../../../src/utils/output.js';
import { PowerShellInstaller } from '../../../../src/core/completions/installers/powershell-installer.js';
import { promises as fs } from 'fs';
import path from 'path';
import os from 'os';
import { randomUUID } from 'crypto';

describe('PowerShellInstaller', () => {
  const withParser = it.runIf(hasPowerShell);
  let testHomeDir: string;
  let installer: PowerShellInstaller;
  let originalPlatform: NodeJS.Platform;
  let originalEnv: NodeJS.ProcessEnv;

  beforeEach(async () => {
    testHomeDir = path.join(os.tmpdir(), `xirang-powershell-test-${randomUUID()}`);
    await fs.mkdir(testHomeDir, { recursive: true });
    installer = new PowerShellInstaller(testHomeDir);
    originalPlatform = process.platform;
    originalEnv = { ...process.env };
    delete process.env.PROFILE;
  });

  afterEach(async () => {
    await fs.rm(testHomeDir, { recursive: true, force: true });
    // Restore platform and environment
    Object.defineProperty(process, 'platform', {
      value: originalPlatform,
    });
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  describe('getProfilePath', () => {
    it('should prefer PROFILE environment variable when set', () => {
      process.env.PROFILE = '/custom/profile/path.ps1';
      const result = installer.getProfilePath();
      expect(result).toBe('/custom/profile/path.ps1');
    });

    it('should return Windows default path when on win32 platform', () => {
      delete process.env.PROFILE;
      Object.defineProperty(process, 'platform', {
        value: 'win32',
      });

      const result = installer.getProfilePath();
      expect(result).toBe(path.join(testHomeDir, 'Documents', 'PowerShell', 'Microsoft.PowerShell_profile.ps1'));
    });

    it('should return Unix default path when on darwin platform', () => {
      delete process.env.PROFILE;
      Object.defineProperty(process, 'platform', {
        value: 'darwin',
      });

      const result = installer.getProfilePath();
      expect(result).toBe(path.join(testHomeDir, '.config', 'powershell', 'Microsoft.PowerShell_profile.ps1'));
    });

    it('should return Unix default path when on linux platform', () => {
      delete process.env.PROFILE;
      Object.defineProperty(process, 'platform', {
        value: 'linux',
      });

      const result = installer.getProfilePath();
      expect(result).toBe(path.join(testHomeDir, '.config', 'powershell', 'Microsoft.PowerShell_profile.ps1'));
    });
  });

  describe('getInstallationPath', () => {
    it('should return path relative to profile directory', () => {
      delete process.env.PROFILE;
      Object.defineProperty(process, 'platform', {
        value: 'darwin',
      });

      const result = installer.getInstallationPath();
      expect(result).toBe(path.join(testHomeDir, '.config', 'powershell', 'XirangCompletion.ps1'));
    });

    it('should work with custom PROFILE environment variable', () => {
      process.env.PROFILE = path.join(testHomeDir, 'custom', 'profile.ps1');
      const result = installer.getInstallationPath();
      expect(result).toBe(path.join(testHomeDir, 'custom', 'XirangCompletion.ps1'));
    });

    it('should return Windows path when on Windows platform', () => {
      delete process.env.PROFILE;
      Object.defineProperty(process, 'platform', {
        value: 'win32',
      });

      const result = installer.getInstallationPath();
      expect(result).toBe(path.join(testHomeDir, 'Documents', 'PowerShell', 'XirangCompletion.ps1'));
    });
  });

  describe('backupExistingFile', () => {
    it('should return undefined when file does not exist', async () => {
      const nonExistentPath = path.join(testHomeDir, 'does-not-exist.ps1');
      const backupPath = await installer.backupExistingFile(nonExistentPath);
      expect(backupPath).toBeUndefined();
    });

    it('should create backup with timestamp in filename', async () => {
      const filePath = path.join(testHomeDir, 'test.ps1');
      await fs.writeFile(filePath, 'test content');

      const backupPath = await installer.backupExistingFile(filePath);

      expect(backupPath).toBeDefined();
      expect(backupPath).toMatch(/\.backup-\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}/);
    });

    it('should copy file content to backup', async () => {
      const filePath = path.join(testHomeDir, 'test.ps1');
      const originalContent = '# Original PowerShell completion script\n$completer = {}';
      await fs.writeFile(filePath, originalContent);

      const backupPath = await installer.backupExistingFile(filePath);

      expect(backupPath).toBeDefined();
      const backupContent = await fs.readFile(backupPath!, 'utf-8');
      expect(backupContent).toBe(originalContent);
    });

    it('should create backup next to original file', async () => {
      const filePath = path.join(testHomeDir, 'subdir', 'test.ps1');
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.writeFile(filePath, 'content');

      const backupPath = await installer.backupExistingFile(filePath);

      expect(backupPath).toBeDefined();
      expect(path.dirname(backupPath!)).toBe(path.dirname(filePath));
    });
  });

  describe('configureProfile', () => {
    const mockScriptPath = '/path/to/XirangCompletion.ps1';

    it('should create profile with markers when file does not exist', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const profilePath = installer.getProfilePath();

      const result = await installer.configureProfile(mockScriptPath);

      expect(result).toBe(true);
      const content = await fs.readFile(profilePath, 'utf-8');
      expect(content).toContain('# Xirang:START');
      expect(content).toContain('# Xirang:END');
      expect(content).toContain(`. "${mockScriptPath}"`);
    });

    withParser('should append markers and config when file exists without markers', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });
      await fs.writeFile(profilePath, '# My custom PowerShell config\nWrite-Host "Hello"');

      const result = await installer.configureProfile(mockScriptPath);

      expect(result).toBe(true);
      const content = await fs.readFile(profilePath, 'utf-8');
      expect(content).toContain('# Xirang:START');
      expect(content).toContain('# Xirang:END');
      expect(content).toContain(mockScriptPath);
      expect(content).toContain('# My custom PowerShell config');
      expect(content).toContain('Write-Host "Hello"');
    });

    // Skip on Windows: Windows has dual profile paths (PowerShell Core + Windows PowerShell 5.1),
    // so even if one profile is already configured, the second one will be configured and return true
    withParser('should skip configuration when script line already exists', async context => {
      if (process.platform === 'win32') return context.skip();
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });

      const initialContent = [
        '# Xirang:START - Xirang completion (managed block, do not edit manually)',
        `. "${mockScriptPath}"`,
        '# Xirang:END',
        '',
        '# My custom config',
        'Write-Host "Custom"',
      ].join('\n');

      await fs.writeFile(profilePath, initialContent);

      const result = await installer.configureProfile(mockScriptPath);

      // Should return false because already configured (anyConfigured = false)
      expect(result).toBe(false);
      const content = await fs.readFile(profilePath, 'utf-8');
      // Content should be unchanged
      expect(content).toBe(initialContent);
    });

    withParser('should preserve user content outside markers', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });

      const initialContent = [
        '# User config before',
        'Set-Variable -Name "test" -Value "before"',
        '',
        '# Xirang:START',
        '# Old config',
        '# Xirang:END',
        '',
        '# User config after',
        'Set-Variable -Name "test" -Value "after"',
      ].join('\n');

      await fs.writeFile(profilePath, initialContent);

      const result = await installer.configureProfile(mockScriptPath);

      expect(result).toBe(true);
      const content = await fs.readFile(profilePath, 'utf-8');
      expect(content).toContain('# User config before');
      expect(content).toContain('Set-Variable -Name "test" -Value "before"');
      expect(content).toContain('# User config after');
      expect(content).toContain('Set-Variable -Name "test" -Value "after"');
    });

    it('should generate correct PowerShell syntax in config', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const profilePath = installer.getProfilePath();

      await installer.configureProfile(mockScriptPath);

      const content = await fs.readFile(profilePath, 'utf-8');
      expect(content).toContain('# Xirang:START');
      expect(content).toContain(`. "${mockScriptPath}"`);
      expect(content).toContain('# Xirang:END');
    });

    // Skip on Windows: fs.chmod() doesn't reliably restrict write access on Windows
    // (admin users can bypass read-only attribute, and CI runners often have elevated privileges)
    withParser('should return false on write permission error', async context => {
      if (process.platform === 'win32') return context.skip();
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });
      await fs.writeFile(profilePath, '# Test');

      // Make file read-only
      await fs.chmod(profilePath, 0o444);

      const result = await installer.configureProfile(mockScriptPath);

      // Restore permissions for cleanup
      await fs.chmod(profilePath, 0o644);

      expect(result).toBe(false);
    });
  });

  describe('removeProfileConfig', () => {
    it('should return false when profile does not exist', async () => {
      const result = await installer.removeProfileConfig();
      expect(result).toBe(false);
    });

    withParser('should return false when profile exists but has no markers', async () => {
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });
      await fs.writeFile(profilePath, '# My custom config\nWrite-Host "Hello"');

      const result = await installer.removeProfileConfig();

      expect(result).toBe(false);
      const content = await fs.readFile(profilePath, 'utf-8');
      expect(content).toBe('# My custom config\nWrite-Host "Hello"');
    });

    withParser('removes only the target import from a block with other configuration', async () => {
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });

      const beforeImport = [
        '# Xirang:START',
        '# User settings within the block',
        'if (Test-Path "/another-script.ps1") {',
        '    . "/another-script.ps1"',
        '}',
      ];
      const afterImport = ['# Xirang:END', '', '# My config'];
      const target = installer.getInstallationPath();
      await fs.writeFile(profilePath, [...beforeImport, `    . "${target}"`, ...afterImport].join('\n'));

      expect(await installer.removeProfileConfig()).toBe(true);
      await expect(fs.readFile(profilePath, 'utf-8')).resolves.toBe([...beforeImport, ...afterImport].join('\n'));
    });

    withParser('removes adjacent target-only blocks without trimming profile content', async () => {
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });
      const targetLine = `. "${installer.getInstallationPath()}"`;
      const targetBlock = ['# Xirang:START', targetLine, '# Xirang:END', ''].join('\r\n');
      const before = '  # Before  \r\n\r\n';
      const after = `\n${targetLine}\n\t# After  \r\n\r\n`;
      await fs.writeFile(profilePath, before + targetBlock + targetBlock + after);

      expect(await installer.removeProfileConfig()).toBe(true);
      await expect(fs.readFile(profilePath, 'utf-8')).resolves.toBe(before + after);
    });

    withParser('removes the complete block and warns about an earlier unmatched start', async () => {
      const stdout = vi.spyOn(console, 'log').mockImplementation(() => {});
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });

      const initialContent = [
        '# Xirang:START',
        '# Xirang:START',
        `. "${installer.getInstallationPath()}"`,
        '# Xirang:END',
      ].join('\n');

      await fs.writeFile(profilePath, initialContent);
      await withOutput(true, async () => {
        expect(await installer.removeProfileConfig()).toBe(true);
      });
      expect(JSON.parse(stdout.mock.calls[0][0])).toMatchObject({
        diagnostics: [{ level: 'warning', code: 'COMPLETION_WARNING', message: expect.stringContaining('no matching end marker') }],
      });
      await expect(fs.readFile(profilePath, 'utf-8')).resolves.toBe('# Xirang:START\n');
    });

    withParser('should return false on invalid marker placement', async () => {
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });

      const initialContent = [
        '# Xirang:END',
        '# Config',
        '# Xirang:START',
      ].join('\n');

      await fs.writeFile(profilePath, initialContent);

      const result = await installer.removeProfileConfig();

      expect(result).toBe(false);
    });
  });

  it('refuses to update or uninstall an existing profile without a parser', async () => {
    const profile = process.env.PROFILE = path.join(testHomeDir, 'profile.ps1');
    const target = installer.getInstallationPath();
    const original = `# Xirang:START\n. "${target}"\n# Xirang:END\n`;
    await fs.writeFile(profile, original);
    await fs.writeFile(target, '# original');
    process.env.PATH = testHomeDir;
    expect(await installer.install('# changed')).toMatchObject({ success: false, message: expect.stringContaining('PowerShell') });
    expect(await installer.uninstall()).toMatchObject({ success: false, message: expect.stringContaining('PowerShell') });
    expect(await fs.readFile(target, 'utf8')).toBe('# original');
    expect(await fs.readFile(profile, 'utf8')).toBe(original);
    expect(await fs.readdir(testHomeDir)).toHaveLength(2);
  });

  withParser('checks both profiles before making any change and never runs profile commands', async () => {
    Object.defineProperty(process, 'platform', { value: 'win32' });
    const core = installer.getProfilePath();
    const desktop = path.join(testHomeDir, 'Documents', 'WindowsPowerShell', path.basename(core));
    const target = installer.getInstallationPath();
    for (const profile of [core, desktop]) await fs.mkdir(path.dirname(profile), { recursive: true });
    const original = `[IO.File]::WriteAllText("$env:PROFILE_PROBE", 'executed')\n`;
    const invalid = '$sample = “text\n. "/path/to/file.ps1"\n”';
    const probe = process.env.PROFILE_PROBE = path.join(testHomeDir, 'executed');
    await fs.writeFile(core, original);
    await fs.writeFile(desktop, invalid);
    expect(await installer.install('# new')).toMatchObject({ success: false, message: expect.stringContaining('syntax error') });
    await expect(fs.access(target)).rejects.toMatchObject({ code: 'ENOENT' });
    expect(await fs.readFile(core, 'utf8')).toBe(original);
    const installed = `${original}# Xirang:START\n. "${target}"\n# Xirang:END\n`;
    await fs.writeFile(core, installed);
    await fs.writeFile(target, '# old');
    expect(await installer.uninstall()).toMatchObject({ success: false, message: expect.stringContaining('syntax error') });
    expect(await fs.readFile(core, 'utf8')).toBe(installed);
    expect(await fs.readFile(desktop, 'utf8')).toBe(invalid);
    expect(await fs.readFile(target, 'utf8')).toBe('# old');
    await expect(fs.access(probe)).rejects.toMatchObject({ code: 'ENOENT' });
  });

  withParser.each(['begin', 'process', 'end'])('does not append a bare import after a named %s block', async block => {
    const profile = process.env.PROFILE = path.join(testHomeDir, 'profile.ps1');
    const original = `${block} {\n    $sample = 'profile worked'\n}\n`;
    await fs.writeFile(profile, original);
    expect(await installer.install('# new')).toMatchObject({ success: false, message: expect.stringContaining('proposed profile') });
    expect(await fs.readFile(profile, 'utf8')).toBe(original);
    await expect(fs.access(installer.getInstallationPath())).rejects.toMatchObject({ code: 'ENOENT' });
  });

  withParser.each(['begin', 'process', 'end'])('removes a complete managed import directly inside %s', async block => {
    const profile = process.env.PROFILE = path.join(testHomeDir, 'profile.ps1');
    const target = installer.getInstallationPath();
    const before = `${block} {\n    $sample = 'profile worked'\n`;
    await fs.writeFile(target, '# original');
    await fs.writeFile(profile, `${before}    # Xirang:START\n    . "${target}"\n    # Xirang:END\n}\n`);
    expect(await installer.uninstall()).toMatchObject({ success: true });
    expect(await fs.readFile(profile, 'utf8')).toBe(`${before}}\n`);
    await expect(fs.access(target)).rejects.toMatchObject({ code: 'ENOENT' });
  });

  withParser.each(['$sample = 1', '# existing\r\n$sample = ‘example’', '# last line   '])(
    'restores an unterminated final line byte for byte: %s', async original => {
      const profile = process.env.PROFILE = path.join(testHomeDir, 'profile.ps1');
      await fs.writeFile(profile, original);
      expect(await installer.install('# new')).toMatchObject({ success: true });
      expect(await installer.uninstall()).toMatchObject({ success: true });
      expect(await fs.readFile(profile)).toEqual(Buffer.from(original));
    }
  );

  withParser('retains the script if a user import would still reference it after cleanup', async () => {
    const profile = process.env.PROFILE = path.join(testHomeDir, 'profile.ps1');
    const target = installer.getInstallationPath();
    const original = `# Xirang:START\n. "${target}"\n# Xirang:END\n.  '${target}'\n`;
    await fs.writeFile(profile, original);
    await fs.writeFile(target, '# original');
    expect(await installer.uninstall()).toMatchObject({ success: false });
    expect(await fs.readFile(profile, 'utf8')).toBe(original);
    expect(await fs.readFile(target, 'utf8')).toBe('# original');
  });

  withParser.each(['if ($true) {', '& {'])('keeps the script if a target import has ambiguous scope: %s', async open => {
    const profile = process.env.PROFILE = path.join(testHomeDir, 'profile.ps1');
    const target = installer.getInstallationPath();
    const original = `${open}\n# Xirang:START\n. "${target}"\n# Xirang:END\n}\n`;
    await fs.writeFile(target, '# old');
    await fs.writeFile(profile, original);
    expect(await installer.uninstall()).toMatchObject({ success: false });
    expect(await fs.readFile(profile, 'utf8')).toBe(original);
    expect(await fs.readFile(target, 'utf8')).toBe('# old');
  });

  describe('install', () => {
    const mockCompletionScript = `# PowerShell completion script for Xirang
$xirangCompleter = {
    param($wordToComplete, $commandAst, $cursorPosition)
    # Completion logic here
}
Register-ArgumentCompleter -CommandName xirang -ScriptBlock $xirangCompleter
`;

    it('should install completion script for the first time', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const result = await installer.install(mockCompletionScript);

      expect(result.success).toBe(true);
      expect(result.message).toContain('installed');
      expect(result.installedPath).toContain('XirangCompletion.ps1');
      expect(result.backupPath).toBeUndefined();
    });

    it('should create parent directories if they do not exist', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const result = await installer.install(mockCompletionScript);

      expect(result.success).toBe(true);
      const targetPath = installer.getInstallationPath();
      const fileExists = await fs.access(targetPath).then(() => true).catch(() => false);
      expect(fileExists).toBe(true);
    });

    it('should write completion script content correctly', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);

      const targetPath = installer.getInstallationPath();
      const content = await fs.readFile(targetPath, 'utf-8');
      expect(content).toBe(mockCompletionScript);
    });

    withParser('should detect when already installed with same content', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);

      const result = await installer.install(mockCompletionScript);

      expect(result.success).toBe(true);
      expect(result.message).toBe('The installed completion script is up to date.');
      expect(result.backupPath).toBeUndefined();
    });

    withParser('should update when content is different', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);

      const updatedScript = mockCompletionScript + '\n# Updated version';
      const result = await installer.install(updatedScript);

      expect(result.success).toBe(true);
      expect(result.message).toContain('updated successfully');
      expect(result.backupPath).toBeDefined();
    });

    withParser('should create backup when updating existing installation', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);

      const updatedScript = mockCompletionScript + '\n# Updated';
      const result = await installer.install(updatedScript);

      expect(result.success).toBe(true);
      expect(result.backupPath).toBeDefined();

      // Verify backup contains original content
      const backupContent = await fs.readFile(result.backupPath!, 'utf-8');
      expect(backupContent).toBe(mockCompletionScript);
    });

    it('should configure PowerShell profile when not disabled', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const result = await installer.install(mockCompletionScript);

      expect(result.success).toBe(true);
      expect(result.profileConfigured).toBe(true);
      expect(result.message).toContain('profile configured');
      expect(result.instructions).toBeUndefined();
    });

    // Note: XIRANG_NO_AUTO_CONFIG support was removed from PowerShell installer
    // Profile is now always auto-configured if possible

    // Skip on Windows: fs.chmod() doesn't reliably restrict write access on Windows
    // (admin users can bypass read-only attribute, and CI runners often have elevated privileges)
    withParser('should provide instructions when profile cannot be configured', async context => {
      if (process.platform === 'win32') return context.skip();
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      // Make profile directory read-only to prevent configuration
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });
      await fs.writeFile(profilePath, '# Test');
      await fs.chmod(profilePath, 0o444);

      const result = await installer.install(mockCompletionScript);

      // Restore permissions
      await fs.chmod(profilePath, 0o644);

      expect(result.success).toBe(true);
      expect(result.profileConfigured).toBe(false);
      expect(result.instructions).toBeDefined();
      expect(result.instructions!.some(i => i.includes('Test-Path'))).toBe(true);
    });

    withParser('should include backup path in message when updating', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);

      const updatedScript = mockCompletionScript + '\n# Updated';
      const result = await installer.install(updatedScript);

      expect(result.success).toBe(true);
      expect(result.message).toContain('backed up');
      expect(result.backupPath).toBeDefined();
    });

    withParser('uses the same target from both default Windows PowerShell profiles', async () => {
      Object.defineProperty(process, 'platform', { value: 'win32' });
      const home = path.join(testHomeDir, 'Home With Spaces');
      const windowsInstaller = new PowerShellInstaller(home);
      const core = path.join(home, 'Documents', 'PowerShell', 'Microsoft.PowerShell_profile.ps1');
      const desktop = path.join(home, 'Documents', 'WindowsPowerShell', 'Microsoft.PowerShell_profile.ps1');
      const target = path.join(path.dirname(core), 'XirangCompletion.ps1');
      const original = '  # User config  \r\n';
      for (const profile of [core, desktop]) {
        await fs.mkdir(path.dirname(profile), { recursive: true });
        await fs.writeFile(profile, original);
      }

      expect(await windowsInstaller.install(mockCompletionScript)).toMatchObject({ success: true, installedPath: target });
      await expect(fs.readFile(target, 'utf-8')).resolves.toBe(mockCompletionScript);
      for (const profile of [core, desktop]) {
        expect(await fs.readFile(profile, 'utf-8')).toContain(`. "${target}"\r\n`);
      }

      expect(await windowsInstaller.uninstall()).toMatchObject({ success: true });
      await expect(fs.access(target)).rejects.toMatchObject({ code: 'ENOENT' });
      for (const profile of [core, desktop]) {
        await expect(fs.readFile(profile, 'utf-8')).resolves.toBe(original);
      }
    });

    it('should handle installation with paths containing spaces', async () => {
      const spacedHomeDir = path.join(os.tmpdir(), `xirang powershell test ${randomUUID()}`);
      await fs.mkdir(spacedHomeDir, { recursive: true });

      const spacedInstaller = new PowerShellInstaller(spacedHomeDir);
      const result = await spacedInstaller.install(mockCompletionScript);

      expect(result.success).toBe(true);
      expect(result.installedPath).toContain('xirang powershell test');

      // Cleanup
      await fs.rm(spacedHomeDir, { recursive: true, force: true });
    });

    // Skip on Windows: fs.chmod() on directories doesn't restrict write access on Windows
    // Windows uses ACLs which Node.js chmod doesn't control
    it('should return failure on permission error', async context => {
      if (process.platform === 'win32') return context.skip();
      const targetPath = installer.getInstallationPath();
      const targetDir = path.dirname(targetPath);
      await fs.mkdir(targetDir, { recursive: true });

      // Make target directory read-only to simulate permission error
      await fs.chmod(targetDir, 0o444);

      const result = await installer.install(mockCompletionScript);

      // Restore permissions for cleanup
      await fs.chmod(targetDir, 0o755);

      expect(result.success).toBe(false);
      expect(result.message).toContain('Cannot install completion script');
    });

    it('should handle empty completion script', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const result = await installer.install('');

      expect(result.success).toBe(true);
      const targetPath = installer.getInstallationPath();
      const content = await fs.readFile(targetPath, 'utf-8');
      expect(content).toBe('');
    });

    it('should handle completion script with special characters', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const specialScript = `# PowerShell with special chars: ' " \` $ @\n$test = "value"`;

      const result = await installer.install(specialScript);

      expect(result.success).toBe(true);
      const targetPath = installer.getInstallationPath();
      const content = await fs.readFile(targetPath, 'utf-8');
      expect(content).toBe(specialScript);
    });
  });

  describe('encoding preservation', () => {
    const mockScriptPath = '/path/to/XirangCompletion.ps1';
    const utf16leBom = Buffer.from([0xff, 0xfe]);
    const utf8Bom = Buffer.from([0xef, 0xbb, 0xbf]);

    /**
     * Helper: write a file in UTF-16 LE with BOM, the way Windows PowerShell does.
     */
    function writeUtf16LeFile(filePath: string, text: string): Promise<void> {
      const body = Buffer.from(text, 'utf16le');
      return fs.writeFile(filePath, Buffer.concat([utf16leBom, body]));
    }

    /**
     * Helper: write a file in UTF-8 with BOM.
     */
    function writeUtf8BomFile(filePath: string, text: string): Promise<void> {
      const body = Buffer.from(text, 'utf-8');
      return fs.writeFile(filePath, Buffer.concat([utf8Bom, body]));
    }

    withParser('should preserve UTF-16 LE BOM when configuring profile', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });

      const originalText = '. "C:\\Code\\SystemConfig\\Powershell\\profile.ps1"\r\n';
      await writeUtf16LeFile(profilePath, originalText);

      const result = await installer.configureProfile(mockScriptPath);
      expect(result).toBe(true);

      // Read back raw bytes and verify BOM is preserved
      const raw = await fs.readFile(profilePath);
      expect(raw[0]).toBe(0xff);
      expect(raw[1]).toBe(0xfe);

      // Decode and verify content is intact
      const content = raw.subarray(2).toString('utf16le');
      expect(content).toContain('. "C:\\Code\\SystemConfig\\Powershell\\profile.ps1"');
      expect(content).toContain('# Xirang:START');
      expect(content).toContain(`. "${mockScriptPath}"`);
      expect(content).toContain('# Xirang:END');
    });

    withParser('should preserve UTF-16 LE BOM when removing profile config', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });

      const textWithBlock = [
        '. "C:\\Code\\profile.ps1"',
        '# Xirang:START',
        `. "${installer.getInstallationPath()}"`,
        '# Xirang:END',
        '',
      ].join('\n');
      await writeUtf16LeFile(profilePath, textWithBlock);

      const result = await installer.removeProfileConfig();
      expect(result).toBe(true);

      // Verify BOM is preserved
      const raw = await fs.readFile(profilePath);
      expect(raw[0]).toBe(0xff);
      expect(raw[1]).toBe(0xfe);

      // Verify content: original line kept, Xirang block removed
      const content = raw.subarray(2).toString('utf16le');
      expect(content).toContain('. "C:\\Code\\profile.ps1"');
      expect(content).not.toContain('# Xirang:START');
      expect(content).not.toContain('# Xirang:END');
    });

    withParser('should preserve UTF-8 BOM when configuring profile', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });

      await writeUtf8BomFile(profilePath, '# My profile\n');

      const result = await installer.configureProfile(mockScriptPath);
      expect(result).toBe(true);

      const raw = await fs.readFile(profilePath);
      expect(raw[0]).toBe(0xef);
      expect(raw[1]).toBe(0xbb);
      expect(raw[2]).toBe(0xbf);

      const content = raw.subarray(3).toString('utf-8');
      expect(content).toContain('# My profile');
      expect(content).toContain('# Xirang:START');
    });

    it.each([
      ['unsupported UTF-16 BE', Buffer.from([0xfe, 0xff, 0, 0x23])],
      ['truncated UTF-16 LE', Buffer.from([0xff, 0xfe, 0x23])],
      ['invalid UTF-8', Buffer.from([0x23, 0x20, 0x80])],
    ] as const)('rejects %s without changing either file', async (_, original) => {
      const profile = process.env.PROFILE = path.join(testHomeDir, 'custom-profile.ps1');
      await fs.writeFile(profile, original);
      expect(await installer.install('# new')).toMatchObject({ success: false });
      await expect(fs.access(installer.getInstallationPath())).rejects.toMatchObject({ code: 'ENOENT' });
      expect(await fs.readFile(profile)).toEqual(original);
    });

    withParser('should handle plain UTF-8 files without BOM (no regression)', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      const profilePath = installer.getProfilePath();
      await fs.mkdir(path.dirname(profilePath), { recursive: true });

      await fs.writeFile(profilePath, '# Plain UTF-8\n', 'utf-8');

      const result = await installer.configureProfile(mockScriptPath);
      expect(result).toBe(true);

      const raw = await fs.readFile(profilePath);
      // Should NOT have any BOM
      expect(raw[0]).not.toBe(0xff);
      expect(raw[0]).not.toBe(0xfe);
      expect(raw[0]).not.toBe(0xef);

      const content = raw.toString('utf-8');
      expect(content).toContain('# Plain UTF-8');
      expect(content).toContain('# Xirang:START');
    });

    withParser('round-trips an explicit UTF-16 LE profile with spaced paths and other managed imports', async () => {
      const profilePath = path.join(testHomeDir, 'custom profiles', 'Microsoft.PowerShell_profile.ps1');
      process.env.PROFILE = profilePath;
      const target = path.join(path.dirname(profilePath), 'XirangCompletion.ps1');
      const legacy = path.join(path.dirname(profilePath), 'OPSXCompletion.ps1');
      const foreign = path.join(testHomeDir, 'elsewhere', 'XirangCompletion.ps1');
      const originalText = [
        '  # Préférences  ',
        '# Xirang:START - Xirang completion (managed block, do not edit manually)',
        `. "${legacy}"`,
        '# Xirang:END',
        '# Xirang:START',
        `. "${foreign}"`,
        `# . "${target}"`,
        '# Xirang:END',
        '',
        '',
      ].join('\r\n');
      await fs.mkdir(path.dirname(profilePath), { recursive: true });
      await writeUtf16LeFile(profilePath, originalText);
      await fs.writeFile(legacy, '# Old completion script');
      const originalBytes = await fs.readFile(profilePath);

      expect(await installer.uninstall()).toMatchObject({ success: false });
      await expect(fs.readFile(profilePath)).resolves.toEqual(originalBytes);
      const mockScript = '# completion script';
      expect(await installer.install(mockScript)).toMatchObject({ success: true, profileConfigured: true, installedPath: target });
      const installedBytes = await fs.readFile(profilePath);
      expect(installedBytes.subarray(0, originalBytes.length)).toEqual(originalBytes);
      expect(installedBytes.subarray(originalBytes.length).toString('utf16le')).toContain(`\r\n. "${target}"\r\n# Xirang:END\r\n`);
      await fs.utimes(target, new Date('2000-01-01'), new Date('2000-01-01'));
      const initialMtime = (await fs.stat(target)).mtimeMs;

      expect(await installer.install(mockScript)).toMatchObject({ success: true, installedPath: target });
      expect((await fs.stat(target)).mtimeMs).toBe(initialMtime);
      const updatedScript = `${mockScript}\n# Updated`;
      const updated = await installer.install(updatedScript);
      expect(updated).toMatchObject({ success: true, installedPath: target, backupPath: expect.stringContaining(`${target}.backup-`) });
      await expect(fs.readFile(updated.backupPath!, 'utf-8')).resolves.toBe(mockScript);
      await expect(fs.readFile(target, 'utf-8')).resolves.toBe(updatedScript);
      await expect(fs.readFile(profilePath)).resolves.toEqual(installedBytes);

      expect(await installer.uninstall()).toMatchObject({ success: true });
      await expect(fs.access(target)).rejects.toMatchObject({ code: 'ENOENT' });
      await expect(fs.readFile(profilePath)).resolves.toEqual(originalBytes);
      await expect(fs.readFile(legacy, 'utf-8')).resolves.toBe('# Old completion script');
    });
  });

  describe('uninstall', () => {
    const mockCompletionScript = `# PowerShell completion script
$xirangCompleter = {}
Register-ArgumentCompleter -CommandName xirang -ScriptBlock $xirangCompleter
`;

    withParser.each([
      ["$sample = @'", "'@"],
      ['$sample = @"', '"@'],
      ["$sample = 'alternate", "text'"],
      ['$sample = ‘typographic quotation', '’'],
      ['$sample = @“', '”@'],
      ['<#', '#>'],
      ['function Show-Sample {', '}'],
    ])('ignores a complete configuration example inside %s during install and uninstall', async (open, close) => {
      const profile = process.env.PROFILE = path.join(testHomeDir, 'profile.ps1');
      const importLine = `. "${installer.getInstallationPath()}"`;
      const original = [
        open, '# Xirang:START - Xirang completion (managed block, do not edit manually)',
        importLine, '# Xirang:END', close, '',
      ].join('\r\n');
      await fs.writeFile(profile, original);
      expect(await installer.install(mockCompletionScript)).toMatchObject({ success: true, profileConfigured: true });
      expect((await fs.readFile(profile, 'utf8')).slice(original.length)).toContain(importLine);
      expect(await installer.uninstall()).toMatchObject({ success: true });
      expect(await fs.readFile(profile, 'utf8')).toBe(original);
    });

    withParser('repairs a missing import on a same-script reinstall without rewriting the script', async () => {
      const profile = process.env.PROFILE = path.join(testHomeDir, 'profile.ps1');
      const target = installer.getInstallationPath();
      const sample = `$sample = ‘example\n# Xirang:START\n. "${target}"\n# Xirang:END\n’\n`;
      await fs.writeFile(profile, sample);
      await fs.writeFile(target, mockCompletionScript);
      await fs.utimes(target, new Date('2000-01-01'), new Date('2000-01-01'));
      const before = (await fs.stat(target)).mtimeMs;
      expect(await installer.install(mockCompletionScript)).toMatchObject({ success: true, profileConfigured: true });
      expect((await fs.stat(target)).mtimeMs).toBe(before);
      expect((await fs.readFile(profile, 'utf8')).slice(sample.length)).toContain(`. "${target}"`);
      expect(await installer.uninstall()).toMatchObject({ success: true });
      expect(await fs.readFile(profile, 'utf8')).toBe(sample);
    });

    withParser('can remove its own complete block after an unrelated unterminated marker', async () => {
      const profile = process.env.PROFILE = path.join(testHomeDir, 'profile.ps1');
      const original = '# Xirang:START - Xirang completion (managed block, do not edit manually)\n. "other.ps1"\n';
      await fs.writeFile(profile, original);
      expect(await installer.install(mockCompletionScript)).toMatchObject({ success: true, profileConfigured: true });
      expect(await installer.uninstall()).toMatchObject({ success: true });
      expect(await fs.readFile(profile, 'utf8')).toBe(original);
      await expect(fs.access(installer.getInstallationPath())).rejects.toMatchObject({ code: 'ENOENT' });
    });

    withParser('retains the script when its import is in an incomplete block', async () => {
      const profile = process.env.PROFILE = path.join(testHomeDir, 'profile.ps1');
      const original = `# Xirang:START\n. "${installer.getInstallationPath()}"\n`;
      await fs.writeFile(profile, original);
      await fs.writeFile(installer.getInstallationPath(), mockCompletionScript);
      expect(await installer.uninstall()).toMatchObject({ success: false });
      expect(await fs.readFile(profile, 'utf8')).toBe(original);
      expect(await fs.readFile(installer.getInstallationPath(), 'utf8')).toBe(mockCompletionScript);
    });

    withParser('should successfully uninstall when completion script exists', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);

      const result = await installer.uninstall();

      expect(result.success).toBe(true);
      expect(result.message).toBe('Uninstalled the completion script.');
    });

    withParser('should remove the completion file', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);
      const targetPath = installer.getInstallationPath();

      await installer.uninstall();

      const fileExists = await fs.access(targetPath).then(() => true).catch(() => false);
      expect(fileExists).toBe(false);
    });

    withParser('should remove profile configuration', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);
      const profilePath = installer.getProfilePath();

      await installer.uninstall();

      const content = await fs.readFile(profilePath, 'utf-8');
      expect(content).not.toContain('# Xirang:START');
      expect(content).not.toContain('# Xirang:END');
    });

    it('should return failure when completion script is not installed', async () => {
      const result = await installer.uninstall();

      expect(result.success).toBe(false);
      expect(result.message).toBe('No completion script is installed.');
    });

    withParser('should accept yes option parameter', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);

      const result = await installer.uninstall({ yes: true });

      expect(result.success).toBe(true);
      expect(result.message).toBe('Uninstalled the completion script.');
    });

    withParser('should handle both script and config removal', async () => {
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);

      const targetPath = installer.getInstallationPath();
      const profilePath = installer.getProfilePath();

      // Verify both exist
      const scriptExists = await fs.access(targetPath).then(() => true).catch(() => false);
      const profileContent = await fs.readFile(profilePath, 'utf-8');
      expect(scriptExists).toBe(true);
      expect(profileContent).toContain('# Xirang:START');

      await installer.uninstall();

      // Verify both are removed/cleaned
      const scriptExistsAfter = await fs.access(targetPath).then(() => true).catch(() => false);
      const profileContentAfter = await fs.readFile(profilePath, 'utf-8');
      expect(scriptExistsAfter).toBe(false);
      expect(profileContentAfter).not.toContain('# Xirang:START');
    });

    // Skip on Windows: fs.chmod() on directories doesn't restrict write access on Windows
    // Windows uses ACLs which Node.js chmod doesn't control
    withParser('should return failure on permission error', async context => {
      if (process.platform === 'win32') return context.skip();
      delete process.env.XIRANG_NO_AUTO_CONFIG;
      await installer.install(mockCompletionScript);
      const targetPath = installer.getInstallationPath();
      const parentDir = path.dirname(targetPath);

      // Make parent directory read-only
      await fs.chmod(parentDir, 0o444);
      const result = await installer.uninstall();

      // Restore permissions
      await fs.chmod(parentDir, 0o755);

      // On some systems, the access check fails which returns "not installed"
      // On others, the unlink fails which returns "Failed to uninstall"
      expect(result.success).toBe(false);
      expect(
        result.message === 'No completion script is installed.' ||
        result.message.includes('Failed to uninstall completion script')
      ).toBe(true);
    });

    it('should handle uninstall when parent directory does not exist', async () => {
      const result = await installer.uninstall();

      expect(result.success).toBe(false);
      expect(result.message).toBe('No completion script is installed.');
    });
  });

});
