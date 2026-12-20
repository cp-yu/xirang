import path from 'node:path';
import { XIRANG_DIR_NAME } from '../core/config.js';
import { diagnostic, reportDiagnostic, resultData, isJsonOutput, setExitCode } from '../utils/output.js';
import type { Command } from 'commander';
import { CompletionFactory } from '../core/completions/factory.js';
import { introspectCommands } from '../core/completions/introspect.js';
import { detectShell, SupportedShell } from '../utils/shell-detection.js';
import { CompletionProvider } from '../core/completions/completion-provider.js';
import { listArchiveChoices, listDatedArchiveChoices } from '../core/archive-paths.js';

interface GenerateOptions {
  shell?: string;
  json?: boolean;
}

interface InstallOptions {
  shell?: string;
  verbose?: boolean;
  json?: boolean;
}

interface UninstallOptions {
  shell?: string;
  yes?: boolean;
}

interface CompleteOptions {
  type: string;
}

/**
 * Command for managing shell completions for Xirang CLI
 */
export class CompletionCommand {
  private completionProvider: CompletionProvider;
  private program: Command;

  constructor(program: Command) {
    this.completionProvider = new CompletionProvider();
    this.program = program;
  }
  /**
   * Resolve shell parameter or exit with error
   *
   * @param shell - The shell parameter (may be undefined)
   * @param operationName - Name of the operation (for error messages)
   * @returns Resolved shell or null if should exit
   */
  private resolveShellOrExit(shell: string | undefined, operationName: string): SupportedShell | null {
    const normalizedShell = this.normalizeShell(shell);

    if (!normalizedShell) {
      const detectionResult = detectShell();

      if (detectionResult.shell && CompletionFactory.isSupported(detectionResult.shell)) {
        return detectionResult.shell;
      }

      // Shell was detected but not supported
      if (detectionResult.detected && !detectionResult.shell) {
        diagnostic(`Error: Shell '${detectionResult.detected}' is not supported yet. Currently supported: ${CompletionFactory.getSupportedShells().join(', ')}`, 'SHELL_UNSUPPORTED');
        setExitCode(1);
        return null;
      }

      // No shell specified and cannot auto-detect
      reportDiagnostic({ code: 'SHELL_REQUIRED', message: 'Could not auto-detect shell. Please specify shell explicitly.',
        suggestion: 'Run xirang completion ' + operationName + ' with one of: ' + CompletionFactory.getSupportedShells().join(', ') });
      setExitCode(1);
      return null;
    }

    if (!CompletionFactory.isSupported(normalizedShell)) {
      diagnostic(`Error: Shell '${normalizedShell}' is not supported yet. Currently supported: ${CompletionFactory.getSupportedShells().join(', ')}`, 'SHELL_UNSUPPORTED');
      setExitCode(1);
      return null;
    }

    return normalizedShell;
  }

  /**
   * Generate completion script and output to stdout
   *
   * @param options - Options for generation (shell type)
   */
  async generate(options: GenerateOptions = {}): Promise<void> {
    const shell = this.resolveShellOrExit(options.shell, 'generate');
    if (!shell) return;

    await this.generateForShell(shell, !!options.json);
  }

  /**
   * Install completion script to the appropriate location
   *
   * @param options - Options for installation (shell type, verbose output)
   */
  async install(options: InstallOptions = {}): Promise<void> {
    const shell = this.resolveShellOrExit(options.shell, 'install');
    if (!shell) return;

    await this.installForShell(shell, options.verbose || false, !!options.json);
  }

  /**
   * Uninstall completion script from the installation location
   *
   * @param options - Options for uninstallation (shell type, yes flag)
   */
  async uninstall(options: UninstallOptions = {}): Promise<void> {
    const shell = this.resolveShellOrExit(options.shell, 'uninstall');
    if (!shell) return;

    await this.uninstallForShell(shell, options.yes || false);
  }

  /**
   * Generate completion script for a specific shell
   */
  private async generateForShell(shell: SupportedShell, json: boolean): Promise<void> {
    const generator = CompletionFactory.createGenerator(shell);
    const commands = introspectCommands(this.program);
    const script = generator.generate(commands);
    if (json) resultData({ script });
    else console.log(script);
  }

  /**
   * Install completion script for a specific shell
   */
  private async installForShell(shell: SupportedShell, verbose: boolean, json: boolean): Promise<void> {
    const generator = CompletionFactory.createGenerator(shell);
    const installer = CompletionFactory.createInstaller(shell);


    try {
      // Generate the completion script
      const commands = introspectCommands(this.program);
      const script = generator.generate(commands);

      // Install it
      const result = await installer.install(script);

      if (result.success) {
        if (json) {
          for (const warning of result.warnings ?? []) diagnostic(warning, 'COMPLETION_WARNING', true);
          const instructions = result.instructions?.length ? result.instructions :
            result.zshrcConfigured || result.bashrcConfigured || result.profileConfigured ? [`Restart your ${shell} shell to activate completions.`] : [];
          const data = { ...(verbose ? { installedPath: result.installedPath, backupPath: result.backupPath } : {}), ...(instructions.length ? { instructions } : {}) };
          if (Object.keys(data).length) resultData(data);
          return;
        }

        if (verbose && result.installedPath) {
          console.log(`  Installed to: ${result.installedPath}`);
          if (result.backupPath) {
            console.log(`  Backup created: ${result.backupPath}`);
          }

          // Check if any shell config was updated
          const configWasUpdated = result.zshrcConfigured || result.bashrcConfigured || result.profileConfigured;

          if (configWasUpdated) {
            const configPaths: Record<string, string> = {
              zsh: '~/.zshrc',
              bash: '~/.bashrc',
              fish: '~/.config/fish/config.fish',
              powershell: '$PROFILE',
            };
            const configPath = configPaths[shell] || 'config file';
            console.log(`  ${configPath} configured automatically`);
          }
        }

        // Display warnings if present
        if (result.warnings && result.warnings.length > 0) {
          for (const warning of result.warnings) {
            diagnostic(warning, 'COMPLETION_WARNING');
          }
        }

        // Print instructions (only shown if .zshrc wasn't auto-configured)
        if (result.instructions && result.instructions.length > 0) {
          for (const instruction of result.instructions) {
            console.log(instruction);
          }
        } else {
          // Check if any shell config was updated (InstallationResult has: zshrcConfigured, bashrcConfigured, profileConfigured)
          const configWasUpdated = result.zshrcConfigured || result.bashrcConfigured || result.profileConfigured;

          if (configWasUpdated) {

            // Shell-specific reload instructions
            const reloadCommands: Record<string, string> = {
              zsh: 'exec zsh',
              bash: 'exec bash',
              fish: 'exec fish',
              powershell: '. $PROFILE',
            };
            const reloadCmd = reloadCommands[shell] || `restart your ${shell} shell`;

            console.log(`Restart your shell or run: ${reloadCmd}`);
          }
        }
      } else {
        diagnostic(`✗ ${result.message}`, 'COMPLETION_INSTALL_FAILED');
        setExitCode(1);
      }
    } catch (error) {
      diagnostic(`✗ Failed to install completion script: ${error instanceof Error ? error.message : String(error)}`, 'COMPLETION_INSTALL_FAILED');
      setExitCode(1);
    }
  }

  /**
   * Uninstall completion script for a specific shell
   */
  private async uninstallForShell(shell: SupportedShell, skipConfirmation: boolean): Promise<void> {
    const installer = CompletionFactory.createInstaller(shell);

    // Prompt for confirmation unless --yes flag is provided
    if (!skipConfirmation && isJsonOutput()) {
      diagnostic('Uninstalling shell completion requires confirmation.', 'CONFIRMATION_REQUIRED');
      setExitCode(1);
      return;
    }
    if (!skipConfirmation) {
      const { confirm } = await import('@inquirer/prompts');

      // Get shell-specific config file path
      const configPaths: Record<string, string> = {
        zsh: '~/.zshrc',
        bash: '~/.bashrc',
        fish: 'Fish configuration',  // Fish doesn't modify profile, just removes script file
        powershell: '$PROFILE',
      };
      const configPath = configPaths[shell] || `${shell} configuration`;

      const confirmed = await confirm({
        message: `Remove Xirang configuration from ${configPath}?`,
        default: false,
      });

      if (!confirmed) {
        diagnostic('Uninstall cancelled.', 'OPERATION_CANCELLED');
        return;
      }
    }


    try {
      const result = await installer.uninstall();


      if (result.success) {

      } else {
        diagnostic(`✗ ${result.message}`, 'COMPLETION_UNINSTALL_FAILED');
        setExitCode(1);
      }
    } catch (error) {
      diagnostic(`✗ Failed to uninstall completion script: ${error instanceof Error ? error.message : String(error)}`, 'COMPLETION_UNINSTALL_FAILED');
      setExitCode(1);
    }
  }

  /**
   * Output machine-readable completion data for shell consumption
   * Format: tab-separated "id\tdescription" per line
   *
   * @param options - Options specifying completion type
   */
  async complete(options: CompleteOptions): Promise<void> {
    const type = options.type.toLowerCase();
    const suggestions: string[] = [];
    const add = (value: string) => isJsonOutput() ? suggestions.push(value) : console.log(value);

    try {
      switch (type) {
        case 'changes': {
          const changeIds = await this.completionProvider.getChangeIds();
          for (const id of changeIds) {
            add(`${id}\tactive change`);
          }
          break;
        }
        case 'contracts': {
          const contractElementIds = await this.completionProvider.getContractElementIds();
          for (const id of contractElementIds) {
            add(`${id}\tElement Contract`);
          }
          break;
        }
        case 'archive-changes': {
          const changesDir = path.join(process.cwd(), XIRANG_DIR_NAME, 'changes');
          for (const [id, state] of await listArchiveChoices(changesDir)) {
            if (id !== 'archive') add(`${id}\t${state} change`);
          }
          break;
        }
        case 'archived-changes': {
          const archivedIds = await listDatedArchiveChoices(path.join(process.cwd(), XIRANG_DIR_NAME, 'changes', 'archive'));
          for (const id of archivedIds) {
            add(`${id}\tarchived change`);
          }
          break;
        }
        default:
          if (isJsonOutput()) diagnostic('Unsupported completion type.', 'ARGUMENT_INVALID');
          setExitCode(1);
          return;
      }
      if (isJsonOutput()) resultData(suggestions);
    } catch (error) {
      if (isJsonOutput()) diagnostic((error as Error).message, 'COMPLETION_QUERY_FAILED');
      setExitCode(1);
    }
  }

  /**
   * Normalize shell parameter to lowercase
   */
  private normalizeShell(shell?: string): string | undefined {
    return shell?.toLowerCase();
  }
}
