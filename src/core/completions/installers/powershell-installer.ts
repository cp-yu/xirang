import { diagnostic } from '../../../utils/output.js';
import { cliLiteral } from '../../../utils/cli-text.js';
import { promises as fs } from 'fs';
import path from 'path';
import os from 'os';
import { InstallationResult } from '../factory.js';
import { profileLines } from './powershell-profile.js';

function profileImportLine(scriptPath: string): string {
  return `. "${scriptPath}"`;
}

/**
 * Installer for PowerShell completion scripts.
 * Works with both Windows PowerShell 5.1 and PowerShell Core 7+
 */
export class PowerShellInstaller {
  private readonly homeDir: string;

  /**
   * Markers for PowerShell profile configuration management
   */
  private readonly PROFILE_MARKERS = {
    start: '# Xirang:START',
    end: '# Xirang:END',
    afterSeparator: '# Xirang:START - Xirang completion (includes preceding newline, do not edit manually)',
  };

  constructor(homeDir: string = os.homedir()) {
    this.homeDir = homeDir;
  }

  /**
   * Detect the encoding of a file by inspecting its BOM (Byte Order Mark).
   * Returns the Node.js BufferEncoding and the raw BOM bytes to preserve on write.
   */
  private detectEncoding(buffer: Buffer): { encoding: BufferEncoding; bom: Buffer } {
    // UTF-16 LE BOM: FF FE
    if (buffer.length >= 2 && buffer[0] === 0xff && buffer[1] === 0xfe) {
      return { encoding: 'utf16le', bom: Buffer.from([0xff, 0xfe]) };
    }
    // UTF-16 BE BOM: FE FF — not natively supported by Node
    if (buffer.length >= 2 && buffer[0] === 0xfe && buffer[1] === 0xff) {
      throw new Error(
        'File is encoded as UTF-16 BE which is not supported. ' +
          'Please re-save as UTF-8 or UTF-16 LE, then retry.',
      );
    }
    // UTF-8 BOM: EF BB BF
    if (buffer.length >= 3 && buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf) {
      return { encoding: 'utf-8', bom: Buffer.from([0xef, 0xbb, 0xbf]) };
    }
    // No BOM → default UTF-8
    return { encoding: 'utf-8', bom: Buffer.alloc(0) };
  }

  /**
   * Read a profile file, preserving its encoding metadata for round-trip writes.
   * Reject lossy decoding before passing the source to PowerShell.
   */
  private async readProfileFile(filePath: string): Promise<{ content: string; encoding: BufferEncoding; bom: Buffer }> {
    const raw = await fs.readFile(filePath);
    const { encoding, bom } = this.detectEncoding(raw);
    const decoder = new TextDecoder(encoding === 'utf16le' ? 'utf-16le' : 'utf-8', { fatal: true, ignoreBOM: true });
    const content = decoder.decode(raw.subarray(bom.length));
    return { content, encoding, bom };
  }

  /**
   * Write a profile file, preserving the original BOM and encoding.
   */
  private async writeProfileFile(filePath: string, content: string, encoding: BufferEncoding, bom: Buffer): Promise<void> {
    const body = Buffer.from(content, encoding);
    await fs.writeFile(filePath, Buffer.concat([bom, body]));
  }

  /**
   * Get PowerShell profile path
   * Prefers $PROFILE environment variable, falls back to platform defaults
   *
   * @returns Profile path
   */
  getProfilePath(): string {
    // Check $PROFILE environment variable (set when running in PowerShell)
    if (process.env.PROFILE) {
      return process.env.PROFILE;
    }

    // Fall back to platform-specific defaults
    if (process.platform === 'win32') {
      // Windows: Documents/PowerShell/Microsoft.PowerShell_profile.ps1
      return path.join(this.homeDir, 'Documents', 'PowerShell', 'Microsoft.PowerShell_profile.ps1');
    } else {
      // macOS/Linux: .config/powershell/Microsoft.PowerShell_profile.ps1
      return path.join(this.homeDir, '.config', 'powershell', 'Microsoft.PowerShell_profile.ps1');
    }
  }

  /**
   * Get all PowerShell profile paths to configure.
   * On Windows, returns both PowerShell Core and Windows PowerShell 5.1 paths.
   * On Unix, returns PowerShell Core path only.
   */
  private getAllProfilePaths(): string[] {
    // If PROFILE env var is set, use only that path
    if (process.env.PROFILE) {
      return [process.env.PROFILE];
    }

    if (process.platform === 'win32') {
      return [
        // PowerShell Core 6+ (cross-platform)
        path.join(this.homeDir, 'Documents', 'PowerShell', 'Microsoft.PowerShell_profile.ps1'),
        // Windows PowerShell 5.1 (Windows-only)
        path.join(this.homeDir, 'Documents', 'WindowsPowerShell', 'Microsoft.PowerShell_profile.ps1'),
      ];
    } else {
      // Unix systems: PowerShell Core only
      return [path.join(this.homeDir, '.config', 'powershell', 'Microsoft.PowerShell_profile.ps1')];
    }
  }

  /**
   * Get the installation path for the completion script
   *
   * @returns Installation path
   */
  getInstallationPath(): string {
    const profilePath = this.getProfilePath();
    const profileDir = path.dirname(profilePath);
    return path.join(profileDir, 'XirangCompletion.ps1');
  }

  /**
   * Backup an existing completion file if it exists
   *
   * @param targetPath - Path to the file to backup
   * @returns Path to the backup file, or undefined if no backup was needed
   */
  async backupExistingFile(targetPath: string): Promise<string | undefined> {
    try {
      await fs.access(targetPath);
      // File exists, create a backup
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupPath = `${targetPath}.backup-${timestamp}`;
      await fs.copyFile(targetPath, backupPath);
      return backupPath;
    } catch {
      // File doesn't exist, no backup needed
      return undefined;
    }
  }

  // Resolve every profile before writing any file, including the completion script.
  private async profileChanges(scriptPath: string, operation: 'install' | 'remove-imports' | 'uninstall') {
    const importLine = profileImportLine(scriptPath);
    const changes = [];
    for (const profilePath of this.getAllProfilePaths()) {
      let file;
      try {
        file = await this.readProfileFile(profilePath);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
        if (operation !== 'install') continue;
        file = { content: '', encoding: 'utf8' as const, bom: Buffer.alloc(0) };
      }
      const { content, encoding, bom } = file;
      const original = profileLines(content, scriptPath);
      const { lines, code } = original;
      let updated: string;
      if (operation === 'install') {
        if (original.importsTarget) continue;
        const newline = content.match(/\r\n|[\r\n]/)?.[0] ?? '\n';
        const separator = content && !/[\r\n]$/.test(content) ? newline : '';
        updated = content + separator + [
          separator ? this.PROFILE_MARKERS.afterSeparator : `${this.PROFILE_MARKERS.start} - Xirang completion (managed block, do not edit manually)`,
          importLine,
          this.PROFILE_MARKERS.end,
          '',
        ].join(newline);
      } else {
        const unmatchedStart = this.removeManagedProfileImports(lines, code, importLine);
        if (unmatchedStart) {
          diagnostic(`PowerShell profile ${cliLiteral(profilePath)} has a start marker but no matching end marker.`, 'COMPLETION_WARNING');
        }
        updated = lines.join('');
      }
      // Validate the actual edit, not just its input. In particular, named blocks
      // cannot be followed by a bare statement, and a remaining import needs its script.
      const candidate = updated === content || !content ? original : profileLines(updated, scriptPath, 'proposed');
      if (operation === 'install' && content) {
        this.removeManagedProfileImports(candidate.lines, candidate.code, importLine);
        if (!candidate.importsTarget || candidate.lines.join('') !== content) {
          throw new Error('Cannot safely add a reversible PowerShell import');
        }
      }
      if (operation === 'uninstall' && candidate.importsTarget) {
        throw new Error('Cannot remove the script while the PowerShell profile still imports it');
      }
      if (updated !== content) changes.push({ profilePath, updated, encoding, bom });
    }
    return changes;
  }

  async configureProfile(scriptPath: string, installScript?: () => Promise<void>): Promise<boolean> {
    const changes = await this.profileChanges(scriptPath, 'install');
    await installScript?.();
    let configured = false;
    for (const { profilePath, updated, encoding, bom } of changes) {
      try {
        await fs.mkdir(path.dirname(profilePath), { recursive: true });
        await this.writeProfileFile(profilePath, updated, encoding, bom);
        configured = true;
      } catch (error) {
        diagnostic(`Cannot configure ${cliLiteral(profilePath)} (${cliLiteral(String(error))}).`, 'COMPLETION_WARNING');
      }
    }
    return configured;
  }

  private removeManagedProfileImports(lines: string[], code: string[], importLine: string) {
    const { start, end } = this.PROFILE_MARKERS;
    let blockStart = -1;
    let unmatchedStart = false;
    let unresolved = false;
    let imports: number[] = [];
    for (const [index, line] of code.entries()) {
      if (line === start || line.startsWith(`${start} - `)) {
        // A freshly installed block is independent of any earlier incomplete block.
        if (blockStart >= 0) {
          unmatchedStart = true;
          unresolved ||= imports.length > 0;
        }
        blockStart = index;
        imports = [];
      } else if (blockStart >= 0 && line === importLine) {
        imports.push(index);
      } else if (blockStart >= 0 && line === end) {
        if (imports.length && index === blockStart + imports.length + 1) {
          // Only the recorded separator at the very end belongs to this block.
          if (blockStart > 0 && index === lines.length - 1 && code[blockStart] === this.PROFILE_MARKERS.afterSeparator) {
            lines[blockStart - 1] = lines[blockStart - 1].replace(/\r\n$|[\r\n]$/, '');
          }
          lines.fill('', blockStart, index + 1);
        } else {
          for (const at of imports) lines[at] = '';
        }
        blockStart = -1;
        imports = [];
      }
    }
    if (unresolved || imports.length) throw new Error('Cannot safely remove the import from an incomplete PowerShell profile block.');
    return unmatchedStart || blockStart >= 0;
  }

  /**
   * Remove PowerShell profile configuration
   * Used during uninstallation
   *
   * @returns true if removed successfully, false otherwise
   */
  async removeProfileConfig(
    scriptPath = this.getInstallationPath(),
    operation: 'remove-imports' | 'uninstall' = 'remove-imports',
  ): Promise<boolean> {
    const changes = await this.profileChanges(scriptPath, operation);
    for (const { profilePath, updated, encoding, bom } of changes) {
      await this.writeProfileFile(profilePath, updated, encoding, bom);
    }
    return changes.length > 0;
  }

  /**
   * Install the completion script
   *
   * @param completionScript - The completion script content to install
   * @returns Installation result with status and instructions
   */
  async install(completionScript: string): Promise<InstallationResult> {
    try {
      const targetPath = this.getInstallationPath();

      let existing: string | undefined;
      try {
        existing = await fs.readFile(targetPath, 'utf8');
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
      }
      const isUpdate = existing !== undefined;
      let backupPath: string | undefined;
      const profileConfigured = await this.configureProfile(targetPath, async () => {
        if (existing === completionScript) return;
        await fs.mkdir(path.dirname(targetPath), { recursive: true });
        if (isUpdate) backupPath = await this.backupExistingFile(targetPath);
        await fs.writeFile(targetPath, completionScript, 'utf8');
      });
      if (existing === completionScript && !profileConfigured) {
        return {
          success: true,
          installedPath: targetPath,
          message: 'The installed completion script is up to date.',
          instructions: ['If completions are not working, try restarting PowerShell or run: . $PROFILE'],
        };
      }

      // Generate instructions if profile wasn't auto-configured
      const instructions = profileConfigured ? undefined : this.generateInstructions(targetPath);

      // Determine appropriate message
      let message: string;
      if (isUpdate) {
        message = backupPath
          ? 'Completion script updated successfully (previous version backed up)'
          : 'Completion script updated successfully';
      } else {
        message = profileConfigured
          ? 'Completion script installed and PowerShell profile configured successfully'
          : 'Completion script installed successfully for PowerShell';
      }

      return {
        success: true,
        installedPath: targetPath,
        backupPath,
        profileConfigured,
        message,
        instructions,
      };
    } catch (error) {
      return {
        success: false,
        message: `Cannot install completion script (${cliLiteral(error instanceof Error ? error.message : String(error))}).`,
      };
    }
  }

  /**
   * Generate user instructions for enabling completions
   *
   * @param installedPath - Path where the script was installed
   * @returns Array of instruction strings
   */
  private generateInstructions(installedPath: string): string[] {
    const profilePath = this.getProfilePath();

    return [
      '',
      `To enable completions, add the following to your PowerShell profile (${profilePath}):`,
      '',
      '  # Source Xirang completions',
      `  if (Test-Path "${installedPath}") {`,
      `      ${profileImportLine(installedPath)}`,
      '  }',
      '',
      'Then restart PowerShell or run: . $PROFILE',
    ];
  }

  /**
   * Uninstall the completion script
   *
   * @param options - Optional uninstall options
   * @param options.yes - Skip confirmation prompt (handled by command layer)
   * @returns Uninstallation result
   */
  async uninstall(options?: { yes?: boolean }): Promise<{ success: boolean; message: string }> {
    try {
      const targetPath = this.getInstallationPath();

      // Check if installed
      try {
        await fs.access(targetPath);
      } catch {
        return {
          success: false,
          message: 'No completion script is installed.',
        };
      }

      // A profile that cannot be cleaned must not be left importing a missing script.
      await this.removeProfileConfig(targetPath, 'uninstall');
      await fs.unlink(targetPath);

      return {
        success: true,
        message: 'Uninstalled the completion script.',
      };
    } catch (error) {
      return {
        success: false,
        message: `Cannot uninstall completion script (${cliLiteral(error instanceof Error ? error.message : String(error))}).`,
      };
    }
  }
}
