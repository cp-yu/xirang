import { constants, promises as fs, statSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { cliLiteral } from '../../../utils/cli-text.js';
import type { InstallationResult } from '../factory.js';

// PowerShell also treats typographic single quotes as string delimiters.
function importCommand(scriptPath: string): string {
  const literal = `'${scriptPath.replace(/['\u2018-\u201b]/g, '$&$&')}'`;
  // On POSIX the PowerShell provider treats even a literal backslash as a separator.
  // Use the filesystem directly so the guard and loader both address the installed file.
  if (path.sep === '/' && scriptPath.includes('\\')) {
    return `if ([IO.File]::Exists(${literal})) { . ([scriptblock]::Create([IO.File]::ReadAllText(${literal}))) }`;
  }
  return `if (Test-Path -LiteralPath ${literal} -PathType Leaf) { . ${literal} }`;
}

async function conflictsWithProfile(profile: string, target: string, installing: boolean): Promise<boolean> {
  if (profile === target) return true;
  if (profile.toLowerCase() !== target.toLowerCase()) return false;

  // Case sensitivity belongs to the directory, not the OS. Check metadata only.
  const a = statSync(profile, { bigint: true, throwIfNoEntry: false });
  const b = statSync(target, { bigint: true, throwIfNoEntry: false });
  if (a && b) return a.dev === b.dev && a.ino === b.ino;
  if (a || b || !installing) return false;

  // Neither name exists yet. Probe a temporary sibling, never the profile itself.
  const dir = path.dirname(target);
  await fs.mkdir(dir, { recursive: true });
  const probe = await fs.mkdtemp(path.join(dir, '.xirang-case-'));
  try {
    const other = path.basename(probe).replace('.xirang-', '.XIRANG-');
    return !!statSync(path.join(dir, other), { throwIfNoEntry: false });
  } finally {
    await fs.rmdir(probe);
  }
}

/** Manage only the script. The user chooses which PowerShell profiles load it. */
export class PowerShellInstaller {
  constructor(private readonly homeDir = os.homedir()) {}

  getProfilePath(): string {
    if (process.env.PROFILE) return process.env.PROFILE;
    const dir = process.platform === 'win32'
      ? path.join(this.homeDir, 'Documents', 'PowerShell')
      : path.join(this.homeDir, '.config', 'powershell');
    return path.join(dir, 'Microsoft.PowerShell_profile.ps1');
  }

  getInstallationPath(): string {
    return path.resolve(path.dirname(this.getProfilePath()), 'XirangCompletion.ps1');
  }

  private async scriptPath(operation: 'install' | 'uninstall'): Promise<string> {
    const target = this.getInstallationPath();
    if (await conflictsWithProfile(path.resolve(this.getProfilePath()), target, operation === 'install')) {
      throw new Error('The PowerShell profile and completion script paths conflict');
    }
    return target;
  }

  async backupExistingFile(target: string): Promise<string | undefined> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backup = `${target}.backup-${timestamp}`;
    try {
      await fs.copyFile(target, backup, constants.COPYFILE_EXCL);
      return backup;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
      throw error;
    }
  }

  async install(script: string): Promise<InstallationResult> {
    try {
      const installedPath = await this.scriptPath('install');
      const instructions = [
        'Run this command now or add it once to your PowerShell profile (`$PROFILE`) for future sessions:',
        importCommand(installedPath),
      ];
      let existing: Buffer | undefined;
      try {
        const stat = await fs.lstat(installedPath);
        if (!stat.isFile() || stat.nlink !== 1) throw new Error('The completion target is not a standalone file');
        existing = await fs.readFile(installedPath);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
      }
      if (existing?.equals(Buffer.from(script))) {
        return { success: true, installedPath, instructions, message: 'The installed completion script is up to date.' };
      }
      await fs.mkdir(path.dirname(installedPath), { recursive: true });
      const backupPath = existing ? await this.backupExistingFile(installedPath) : undefined;
      await fs.writeFile(installedPath, script, { flag: backupPath ? 'w' : 'wx' });
      return {
        success: true, installedPath, backupPath, instructions,
        message: backupPath ? 'Completion script updated successfully (previous version backed up)' : 'Completion script installed successfully for PowerShell',
      };
    } catch (error) {
      return { success: false, message: `Cannot install completion script (${cliLiteral(error instanceof Error ? error.message : String(error))}).` };
    }
  }

  async uninstall() {
    try {
      const target = await this.scriptPath('uninstall');
      await fs.unlink(target);
      return {
        success: true,
        message: 'Uninstalled the completion script.',
        instructions: [`Remove the import for ${cliLiteral(target)} from any PowerShell profile (\`$PROFILE\`) where you added it.`],
      };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
        return { success: false, message: 'No completion script is installed.' };
      }
      return { success: false, message: `Cannot uninstall completion script (${cliLiteral(error instanceof Error ? error.message : String(error))}).` };
    }
  }
}
