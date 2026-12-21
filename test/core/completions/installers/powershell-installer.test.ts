import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { PowerShellInstaller } from '../../../../src/core/completions/installers/powershell-installer.js';
import { promises as fs } from 'fs';
import path from 'path';
import os from 'os';
import { randomUUID } from 'crypto';

describe('PowerShellInstaller', () => {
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

  describe('user-managed profiles', () => {
    it.each(['missing', 'empty', 'malformed', 'imports', 'example', 'cross-block'])('leaves the profile alone without PowerShell: %s', async kind => {
      process.env.PATH = testHomeDir;
      const dir = path.join(testHomeDir, "User's $literal folder");
      const profile = process.env.PROFILE = path.join(dir, 'profile.ps1');
      const target = path.join(dir, 'XirangCompletion.ps1');
      const other = path.join(dir, 'OPSXCompletion.ps1');
      await fs.mkdir(dir);
      await fs.writeFile(other, '# other');
      const managed = `# Xirang:START\n. "${target}"\n# Xirang:END\n`;
      const originals: Record<string, Buffer> = {
        empty: Buffer.alloc(0),
        malformed: Buffer.from([0xfe, 0xff, 0x01]),
        imports: Buffer.from(`${managed}. "$PSScriptRoot/XirangCompletion.ps1"\n# Xirang:START`),
        example: Buffer.from(`\ufeff$sample = ‘example\r\n${managed}’`, 'utf16le'),
        'cross-block': Buffer.from(`begin {\n# Xirang:START\n}\nprocess {\n. "${target}"\n}\nend {\n# Xirang:END\n}`),
      };
      const original = originals[kind];
      if (original) await fs.writeFile(profile, original);
      const read = vi.spyOn(fs, 'readFile');
      const first = await installer.install('# first');
      expect(first).toMatchObject({ success: true, installedPath: target });
      expect(first.instructions?.join('\n')).toContain(target.replaceAll("'", "''"));
      await fs.utimes(target, new Date(0), new Date(0));
      const mtime = (await fs.stat(target)).mtimeMs;
      expect(await installer.install('# first')).toMatchObject({ success: true, instructions: first.instructions });
      expect((await fs.stat(target)).mtimeMs).toBe(mtime);
      const update = await installer.install('# second');
      expect(update).toMatchObject({ success: true, instructions: first.instructions });
      expect(await fs.readFile(update.backupPath!, 'utf8')).toBe('# first');
      expect(await fs.readFile(target, 'utf8')).toBe('# second');
      const removal = await installer.uninstall();
      expect(removal.success).toBe(true);
      expect(removal.instructions?.join('\n')).toContain(target);
      expect(read.mock.calls.map(([name]) => name)).not.toContain(profile);
      await expect(fs.access(target)).rejects.toMatchObject({ code: 'ENOENT' });
      expect(await fs.readFile(other, 'utf8')).toBe('# other');
      if (original) expect(await fs.readFile(profile)).toEqual(original);
      else await expect(fs.access(profile)).rejects.toMatchObject({ code: 'ENOENT' });
    });

    it('leaves both Windows profiles alone and uses one script path', async () => {
      Object.defineProperty(process, 'platform', { value: 'win32' });
      const home = path.join(testHomeDir, 'Home With Spaces');
      const windows = new PowerShellInstaller(home);
      const root = path.join(home, 'Documents', 'PowerShell');
      const script = path.join(root, 'XirangCompletion.ps1');
      const result = await windows.install('# script');
      expect(result).toMatchObject({ success: true, installedPath: script });
      expect(result.instructions?.join('\n')).toContain(script);
      expect(await fs.readdir(root)).toEqual(['XirangCompletion.ps1']);
      await expect(fs.access(path.join(home, 'Documents', 'WindowsPowerShell'))).rejects.toMatchObject({ code: 'ENOENT' });
      expect((await windows.uninstall()).success).toBe(true);
      expect(await fs.readdir(root)).toEqual([]);
    });

    it('uses filesystem identity when the script and profile differ only in case', async () => {
      const profile = process.env.PROFILE = path.join(testHomeDir, 'xirangcompletion.ps1');
      const target = path.join(testHomeDir, 'XirangCompletion.ps1');
      await fs.writeFile(profile, '# user profile');
      const sameFile = await fs.access(target).then(() => true, () => false);
      const first = await installer.install('# first');
      expect(first.success).toBe(!sameFile);
      if (!sameFile) {
        expect(first.installedPath).toBe(target);
        const update = await installer.install('# second');
        expect(update.success).toBe(true);
        expect(await fs.readFile(update.backupPath!, 'utf8')).toBe('# first');
        expect(await fs.readFile(target, 'utf8')).toBe('# second');
      }
      expect((await installer.uninstall()).success).toBe(!sameFile);
      expect(await fs.readFile(profile, 'utf8')).toBe('# user profile');
      if (!sameFile) await expect(fs.access(target)).rejects.toMatchObject({ code: 'ENOENT' });
    });

    it('does not create a missing profile through a case alias', async () => {
      const profile = process.env.PROFILE = path.join(testHomeDir, 'xirangcompletion.ps1');
      const target = path.join(testHomeDir, 'XirangCompletion.ps1');
      await fs.writeFile(target, '# probe');
      const aliased = await fs.access(profile).then(() => true, () => false);
      await fs.unlink(target);
      expect((await installer.install('# first')).success).toBe(!aliased);
      await expect(fs.access(profile)).rejects.toMatchObject({ code: 'ENOENT' });
      expect(await fs.readdir(testHomeDir)).toEqual(aliased ? [] : [path.basename(target)]);
    });

    it('protects a profile even when its case variant is another link to it', async () => {
      const profile = process.env.PROFILE = path.join(testHomeDir, 'xirangcompletion.ps1');
      const target = path.join(testHomeDir, 'XirangCompletion.ps1');
      await fs.writeFile(profile, '# user profile');
      if (!await fs.access(target).then(() => true, () => false)) await fs.link(profile, target);
      expect((await installer.install('# new')).success).toBe(false);
      expect((await installer.uninstall()).success).toBe(false);
      expect(await fs.readFile(profile, 'utf8')).toBe('# user profile');
      expect(await fs.readFile(target, 'utf8')).toBe('# user profile');
    });

    it('refuses to overwrite or unlink a profile that is itself named like the script', async () => {
      const profile = process.env.PROFILE = path.join(testHomeDir, 'XirangCompletion.ps1');
      await fs.writeFile(profile, '# user');
      expect((await installer.install('# new')).success).toBe(false);
      expect((await installer.uninstall()).success).toBe(false);
      expect(await fs.readFile(profile, 'utf8')).toBe('# user');
    });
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
      const result = await installer.install(mockCompletionScript);

      expect(result.success).toBe(true);
      expect(result.message).toContain('installed');
      expect(result.installedPath).toContain('XirangCompletion.ps1');
      expect(result.backupPath).toBeUndefined();
    });

    it('should create parent directories if they do not exist', async () => {
      const result = await installer.install(mockCompletionScript);

      expect(result.success).toBe(true);
      const targetPath = installer.getInstallationPath();
      const fileExists = await fs.access(targetPath).then(() => true).catch(() => false);
      expect(fileExists).toBe(true);
    });

    it('should write completion script content correctly', async () => {
      await installer.install(mockCompletionScript);

      const targetPath = installer.getInstallationPath();
      const content = await fs.readFile(targetPath, 'utf-8');
      expect(content).toBe(mockCompletionScript);
    });

    it('should detect when already installed with same content', async () => {
      await installer.install(mockCompletionScript);

      const result = await installer.install(mockCompletionScript);

      expect(result.success).toBe(true);
      expect(result.message).toBe('The installed completion script is up to date.');
      expect(result.backupPath).toBeUndefined();
    });

    it('should update when content is different', async () => {
      await installer.install(mockCompletionScript);

      const updatedScript = mockCompletionScript + '\n# Updated version';
      const result = await installer.install(updatedScript);

      expect(result.success).toBe(true);
      expect(result.message).toContain('updated successfully');
      expect(result.backupPath).toBeDefined();
    });

    it('should create backup when updating existing installation', async () => {
      await installer.install(mockCompletionScript);

      const updatedScript = mockCompletionScript + '\n# Updated';
      const result = await installer.install(updatedScript);

      expect(result.success).toBe(true);
      expect(result.backupPath).toBeDefined();

      // Verify backup contains original content
      const backupContent = await fs.readFile(result.backupPath!, 'utf-8');
      expect(backupContent).toBe(mockCompletionScript);
    });

    it('should include backup path in message when updating', async () => {
      await installer.install(mockCompletionScript);

      const updatedScript = mockCompletionScript + '\n# Updated';
      const result = await installer.install(updatedScript);

      expect(result.success).toBe(true);
      expect(result.message).toContain('backed up');
      expect(result.backupPath).toBeDefined();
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
      const result = await installer.install('');

      expect(result.success).toBe(true);
      const targetPath = installer.getInstallationPath();
      const content = await fs.readFile(targetPath, 'utf-8');
      expect(content).toBe('');
    });

    it('should handle completion script with special characters', async () => {
      const specialScript = `# PowerShell with special chars: ' " \` $ @\n$test = "value"`;

      const result = await installer.install(specialScript);

      expect(result.success).toBe(true);
      const targetPath = installer.getInstallationPath();
      const content = await fs.readFile(targetPath, 'utf-8');
      expect(content).toBe(specialScript);
    });
  });

  describe('uninstall', () => {
    const mockCompletionScript = `# PowerShell completion script
$xirangCompleter = {}
Register-ArgumentCompleter -CommandName xirang -ScriptBlock $xirangCompleter
`;

    it('should successfully uninstall when completion script exists', async () => {
      await installer.install(mockCompletionScript);

      const result = await installer.uninstall();

      expect(result.success).toBe(true);
      expect(result.message).toBe('Uninstalled the completion script.');
    });

    it('should remove the completion file', async () => {
      await installer.install(mockCompletionScript);
      const targetPath = installer.getInstallationPath();

      await installer.uninstall();

      const fileExists = await fs.access(targetPath).then(() => true).catch(() => false);
      expect(fileExists).toBe(false);
    });

    it('should return failure when completion script is not installed', async () => {
      const result = await installer.uninstall();

      expect(result.success).toBe(false);
      expect(result.message).toBe('No completion script is installed.');
    });

    // Skip on Windows: fs.chmod() on directories doesn't restrict write access on Windows
    // Windows uses ACLs which Node.js chmod doesn't control
    it('should return failure on permission error', async context => {
      if (process.platform === 'win32') return context.skip();
      await installer.install(mockCompletionScript);
      const targetPath = installer.getInstallationPath();
      const parentDir = path.dirname(targetPath);

      // Make parent directory read-only
      await fs.chmod(parentDir, 0o444);
      const result = await installer.uninstall();

      // Restore permissions
      await fs.chmod(parentDir, 0o755);

      expect(result.success).toBe(false);
      expect(result.message).toContain('Cannot uninstall completion script');
    });

    it('should handle uninstall when parent directory does not exist', async () => {
      const result = await installer.uninstall();

      expect(result.success).toBe(false);
      expect(result.message).toBe('No completion script is installed.');
    });
  });

});
