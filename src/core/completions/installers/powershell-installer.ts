import { constants, promises as fs } from 'node:fs';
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

  private scriptPath(): string {
    const target = this.getInstallationPath();
    // Names differing only in case count as one file: never write or remove the user's profile.
    const profile = path.resolve(this.getProfilePath());
    if (profile.toLowerCase() === target.toLowerCase()) {
      throw new Error(`The PowerShell profile ${profile} conflicts with the completion script ${target}: `
        + 'names differing only in case count as the same file. Point PROFILE at a file with another name.');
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
      const installedPath = this.scriptPath();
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
      const target = this.scriptPath();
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
