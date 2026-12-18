import { CliError } from '../utils/diagnostic-registry.js';
import { ArtifactError, type ArtifactRepair } from '../core/artifact-repair.js';
import { Command, CommanderError, Option } from 'commander';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { describeError, reportDiagnostic, reportIssue, resultData, setExitCode, startStreaming, withOutput } from '../utils/output.js';
import path from 'path';
import { promises as fs } from 'fs';
import { AI_TOOLS, XIRANG_DIR_NAME } from '../core/config.js';
import { UpdateCommand } from '../core/update.js';
import { ListCommand } from '../core/list.js';
import { ArchiveCommand, type ArchiveOptions } from '../core/archive.js';
import { ViewCommand } from '../core/view.js';
import { ValidateCommand } from '../commands/validate.js';
import { expectedCommand } from '../commands/expected.js';
import { ShowCommand } from '../commands/show.js';
import { CompletionCommand } from '../commands/completion.js';
import { registerConfigCommand } from '../commands/config.js';
import { registerQualityCommand } from '../commands/quality.js';
import { registerWorkspaceCommands } from '../commands/workspace.js';
import { registerHooksCommand } from '../commands/hooks.js';
import { registerArchCommand } from '../commands/arch/index.js';
import { registerCandidateCommand } from '../commands/candidate.js';
import { registerRecordCommand } from '../commands/record.js';
import { registerDeltaCommand } from '../commands/delta.js';
import { registerArtifactWorkflowCommands } from '../commands/artifact-workflow.js';

const require = createRequire(import.meta.url);
const { version } = require('../../package.json');

const projectCommands = new Set([
  'update', 'quality', 'workspace', 'hooks', 'extensions', 'arch', 'candidate', 'record', 'delta',
  'list', 'view', 'archive', 'config project', 'config check', 'validate', 'expected', 'show', 'status', 'new',
]);

async function requireProjectRoot(root: string) {
  const isProject = async (dir: string) => {
    const workspace = path.join(dir, XIRANG_DIR_NAME);
    try {
      const stat = await fs.lstat(workspace);
      if (dir === root && !stat.isDirectory()) {
        throw Object.assign(new CliError('UNSAFE_MANAGED_PATH', `${workspace} must be a real directory, not a file or symbolic link.`), { path: workspace });
      }
      return stat.isDirectory();
    }
    catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT' || dir !== root) return false;
      throw error;
    }
  };
  if (await isProject(root)) return;
  let suggestion: string | undefined;
  for (let dir = path.dirname(root); dir !== root; dir = path.dirname(dir)) {
    if (await isProject(dir)) {
      suggestion = `Run from ${dir}, which contains ${XIRANG_DIR_NAME}.`;
      break;
    }
    if (dir === path.parse(dir).root) break;
  }
  throw Object.assign(new Error(`No ${XIRANG_DIR_NAME} directory in ${root}.`), {
    code: 'PROJECT_ROOT_NOT_FOUND', scope: { kind: 'directory', ref: root }, suggestion,
  });
}

function createProgram(): Command {
  const program = new Command();
  program
    .name('xirang')
    .description('AI-native system for semantic-model-driven development')
    .version(version);

  // Global options
  program.option('--no-color', 'Disable color output');

  // Apply global color preference before any command runs.
  program.hook('preAction', async (_thisCommand, actionCommand) => {
    const group = actionCommand.parent === program ? actionCommand.name() : actionCommand.parent!.name();
    const key = group === 'config' ? `config ${actionCommand.name()}` : group;
    if (projectCommands.has(key)) await requireProjectRoot(process.cwd());
    if (actionCommand.optsWithGlobals().color === false) {
      process.env.NO_COLOR = '1';
    }
  });

  const availableToolIds = AI_TOOLS.filter((tool) => tool.skillsDir).map((tool) => tool.value);
  const toolsOptionDescription = `Configure AI tools non-interactively. Use "all", "none", or a comma-separated list of: ${availableToolIds.join(', ')}`;

  program
    .command('setup [path]')
    .description('Set up Xirang in your project')
    .option('--tools <tools>', toolsOptionDescription)
    .addOption(new Option('--project-definition [definition]').hideHelp())
    .on('option:project-definition', () => {
      throw new CliError('INVALID_ARGUMENT', 'setup no longer accepts --project-definition. Remove it to set up the workspace, then define the project in Build or the first Change.');
    })
    .option('--force', 'Archive retired managed files without prompting')
    .action(async (targetPath = '.', options?: { tools?: string; force?: boolean }) => {
      const resolvedPath = path.resolve(targetPath);

      try {
        const stats = await fs.stat(resolvedPath);
        if (!stats.isDirectory()) {
          throw new CliError('INVALID_ARGUMENT', `Path "${targetPath}" is not a directory`);
        }
      } catch (error) {
        if (error instanceof CliError) throw error;
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
          throw new CliError('FILESYSTEM_ERROR', `Cannot access path "${targetPath}": ${describeError(error)}`);
        }
      }

      const { SetupCommand } = await import('../core/setup.js');
      await new SetupCommand({
        tools: options?.tools,
        force: options?.force,
      }).execute(targetPath);
    });

  program
    .command('update')
    .description('Update Xirang instruction files in the current project')
    .argument('[path]', 'Must resolve to the current project root (default: .)')
    .option('--force', 'Force update even when tools are up to date')
    .action(async (targetPath = '.', options?: { force?: boolean }) => {
      const root = process.cwd();
      if (path.relative(root, path.resolve(targetPath))) {
        throw Object.assign(new CliError('INVALID_ARGUMENT', 'The update path must resolve to the current project root.'), {
          suggestion: 'Change to the target project root and run xirang update there.',
        });
      }
      await new UpdateCommand({ force: options?.force }).execute(root);
    });

  registerQualityCommand(program);
  registerWorkspaceCommands(program);
  registerHooksCommand(program);
  registerArchCommand(program);
  registerCandidateCommand(program);
  registerRecordCommand(program);
  registerDeltaCommand(program);

  program
    .command('list')
    .description('List active changes')
    .option('--changes', 'List changes explicitly (default)')
    .addOption(new Option('--sort <order>', 'Sort order').choices(['recent', 'name']).default('recent'))
    .option('--json', 'Output as JSON (for programmatic use)')
    .option('--long', 'Show title, changed objects, Goals and Required Corrections')
    .action(async (options?: { changes?: boolean; sort?: 'recent' | 'name'; json?: boolean; long?: boolean }) => {
      const listCommand = new ListCommand();
      await listCommand.execute('.', options);
    });

  program
    .command('view')
    .description('Browse the Semantic Model in the embedded web viewer')
    .option('--listen <address>', 'IP address to listen on')
    .option('--port <n>', 'Web server port', (value) => Number(value))
    .action(async (options: { listen?: string; port?: number; json?: boolean }) => {
      startStreaming();
      const viewCommand = new ViewCommand();
      await viewCommand.execute('.', { listen: options.listen, port: options.port, json: options.json });
    });

  program
    .command('archive [change-name]')
    .description('Apply and archive a change, or archive an abandoned change')
    .option('-y, --yes', 'Skip confirmation prompts')
    .option('--abandon', 'Archive without applying the Semantic Delta')
    .action(async (changeName?: string, options?: ArchiveOptions) => {
      await new ArchiveCommand().execute(changeName, options);
    });

  registerConfigCommand(program);

  // Top-level validate command
  program
    .command('validate [item-name]')
    .description('Validate changes and Element Contracts')
    .option('--all', 'Validate all changes and Element Contracts')
    .option('--changes', 'Validate all changes')
    .option('--contracts', 'Validate all Element Contracts')
    .option('--change <name>', 'Validate an explicit change')
    .option('--type <type>', 'Specify item type when ambiguous: change|contract')
    .option('--strict', 'Enable strict validation mode')
    .option('--json', 'Encode diagnostics and requested results as JSON')
    .option('--preview', 'Show the Change semantic difference')
    .option('--concurrency <n>', 'Max concurrent validations (defaults to env XIRANG_CONCURRENCY or 6)')
    .option('--no-interactive', 'Disable interactive prompts')
    .action(async (itemName?: string, options?: { all?: boolean; changes?: boolean; contracts?: boolean; change?: string; type?: string; strict?: boolean; json?: boolean; noInteractive?: boolean; concurrency?: string }) => {
      const validateCommand = new ValidateCommand();
      await validateCommand.execute(itemName, options);
    });

  program.command('expected <change> [identities...]')
    .description('List changed objects or read selected expected content')
    .option('--all', 'Read all changed objects')
    .option('--json', 'Output as JSON')
    .action(expectedCommand);

  // Top-level show command
  program
    .command('show [item-name]')
    .description('Show a change')
    .option('--json', 'Output as JSON')
    .option('--review', 'Output the read-only editor review projection')
    .option('--no-interactive', 'Disable interactive prompts')
    .action(async (itemName?: string, options?: { json?: boolean; review?: boolean; noInteractive?: boolean; [k: string]: any }) => {
      const showCommand = new ShowCommand();
      await showCommand.execute(itemName, options ?? {});
    });

  // Completion command with subcommands
  const completionCmd = program
    .command('completion')
    .description('Manage shell completions for Xirang CLI');

  completionCmd
    .command('generate [shell]')
    .description('Generate completion script for a shell (outputs to stdout)')
    .action(async (shell?: string, options?: { json?: boolean }) => {
      const completionCommand = new CompletionCommand(program);
      await completionCommand.generate({ shell, json: options?.json });
    });

  completionCmd
    .command('install [shell]')
    .description('Install completion script for a shell')
    .option('--verbose', 'Show detailed installation output')
    .action(async (shell?: string, options?: { verbose?: boolean; json?: boolean }) => {
      const completionCommand = new CompletionCommand(program);
      await completionCommand.install({ shell, verbose: options?.verbose, json: options?.json });
    });

  completionCmd
    .command('uninstall [shell]')
    .description('Uninstall completion script for a shell')
    .option('-y, --yes', 'Skip confirmation prompts')
    .action(async (shell?: string, options?: { yes?: boolean }) => {
      const completionCommand = new CompletionCommand(program);
      await completionCommand.uninstall({ shell, yes: options?.yes });
    });

  // Hidden command for machine-readable completion data
  program
    .command('__complete <type>', { hidden: true })
    .description('Output completion data in machine-readable format (internal use)')
    .action(async (type: string) => {
      try {
        const completionCommand = new CompletionCommand(program);
        await completionCommand.complete({ type });
      } catch (error) {
        // Silently fail for graceful shell completion experience
        setExitCode(1);
      }
    });

  registerArtifactWorkflowCommands(program);
  function configure(command: Command) {
    command.helpCommand(false).exitOverride();
    if (!command.commands.length && !command.options.some(option => option.long === '--json')) {
      command.option('--json', 'Encode the command result and diagnostics as JSON');
    }
    command.commands.forEach(configure);
  }
  configure(program);
  return program;
}

// Keep parsed options and callbacks local to each invocation.
export const program = createProgram();

function outputMode(root: Command, args: string[]) {
  let command: Command | undefined = root;
  const names: string[] = [];
  let missingValue: string | undefined;
  let json = false;
  let format: string | undefined;
  for (let i = 0; i < args.length; i++) {
    const token = args[i];
    if (token === '--') break;
    if (!token.startsWith('-')) {
      if (command?.commands.length) {
        command = command.commands.find(child => child.name() === token);
        if (command) names.push(command.name());
      }
      continue;
    }
    if (token === '--json') json = true;
    const [flag] = token.split('=', 1);
    if (!command) continue;
    let option: Option | undefined;
    for (let owner: Command | null = command; owner && !option; owner = owner.parent) {
      option = owner.options.find(item => item.long === flag || item.short === flag);
    }
    if (!option) continue;
    if (!token.includes('=') && option.required && args[i + 1] === '--json') {
      missingValue ??= flag;
      continue;
    }
    const value = token.includes('=') ? token.slice(flag.length + 1)
      : option.required || (option.optional && args[i + 1] && !args[i + 1].startsWith('-')) ? args[++i] : undefined;
    if (flag === '--format' && ['outline', 'snapshot'].includes(command.name())) format = value;
  }
  return { json: json || format === 'json', missingValue, command: names.join(' ') || 'xirang' };
}

export async function runCli(argv: string[] = process.argv): Promise<void> {
  const cli = createProgram();
  const args = argv.slice(2);
  const { json, missingValue, command } = outputMode(cli, args);
  await withOutput(json, async () => {
    if (missingValue) {
      reportDiagnostic({ code: 'INVALID_ARGUMENT', message: `Option ${missingValue} requires a value.`,
        suggestion: `Supply a value for ${missingValue} before --json.` });
      setExitCode(1);
      return;
    }
    const configure = (command: Command, usage: string) => {
      command.configureOutput({
        ...(json && { writeOut: resultData }),
        writeErr: content => reportDiagnostic({
          code: 'INVALID_ARGUMENT', message: content.trim(),
          suggestion: 'Run ' + usage + ' --help for the supported arguments and options.',
        }, json, content.trim()),
      });
      for (const child of command.commands) configure(child, usage + ' ' + child.name());
    };
    configure(cli, 'xirang');
    if (args.find(arg => !arg.startsWith('-')) === 'quality') cli.enablePositionalOptions();
    try {
      await cli.parseAsync(argv);
    } catch (error) {
      if (error instanceof CommanderError) {
        setExitCode(error.exitCode);
        return;
      }
      if (error instanceof ArtifactError && error.issues.length) {
        for (const issue of error.issues) reportIssue(issue);
      } else {
        const detail = error as NodeJS.ErrnoException & { repair?: ArtifactRepair; suggestion?: string; scope?: { kind: string; ref: string } };
        reportDiagnostic({ code: detail?.syscall ? 'FILESYSTEM_ERROR' : detail?.code ?? 'INTERNAL_ERROR',
          level: 'error', message: describeError(error), path: detail?.path, scope: detail?.scope,
          suggestion: detail?.suggestion, repair: detail?.repair });
      }
      setExitCode(1);
    }
  }, command);
}

const currentFile = fileURLToPath(import.meta.url);
const entryFile = process.argv[1] ? path.resolve(process.argv[1]) : null;

if (entryFile === currentFile) {
  await runCli(process.argv);
}
