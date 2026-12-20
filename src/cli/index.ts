import { CliError } from '../utils/diagnostic-registry.js';
import { ArtifactError, type ArtifactRepair } from '../core/artifact-repair.js';
import { Command, CommanderError, Option } from 'commander';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { describeError, reportDiagnostic, reportIssue, resultData, setExitCode, withOutput } from '../utils/output.js';
import { cliLiteral } from '../utils/cli-text.js';
import path from 'path';
import { promises as fs } from 'fs';
import { AI_TOOLS, XIRANG_DIR_NAME } from '../core/config.js';
import { UpdateCommand } from '../core/update.js';
import { ListCommand } from '../core/list.js';
import { ArchiveCommand, type ArchiveOptions } from '../core/archive.js';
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
  'list', 'archive', 'config project', 'config check', 'check', 'expected', 'show', 'status', 'new',
]);

async function requireProjectRoot(root: string) {
  const isProject = async (dir: string) => {
    const workspace = path.join(dir, XIRANG_DIR_NAME);
    try {
      const stat = await fs.lstat(workspace);
      if (dir === root && !stat.isDirectory()) {
        throw Object.assign(new CliError('MANAGED_PATH_UNSAFE', `Workspace path ${cliLiteral(workspace)} is not a directory or is a symbolic link.`), { path: workspace });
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
      suggestion = `Run from ${cliLiteral(dir)}, which contains \`${XIRANG_DIR_NAME}\`.`;
      break;
    }
    if (dir === path.parse(dir).root) break;
  }
  throw Object.assign(new Error(`Directory ${cliLiteral(root)} does not contain a \`${XIRANG_DIR_NAME}\` workspace.`), {
    code: 'PROJECT_DIRECTORY_MISSING', scope: { kind: 'directory', ref: root }, suggestion,
  });
}

function createProgram(): Command {
  const program = new Command();
  program
    .name('xirang')
    .description('Develop with Agents and a Semantic Model.')
    .version(version, '-V, --version', 'Show the Xirang version.');

  // Global options
  program.option('--no-color', 'Disable color output.');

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
  const toolsOptionDescription = `Configure Agent tools non-interactively using ${['all', 'none'].map(cliLiteral).join(' or ')} or a comma-separated list of ${availableToolIds.map(cliLiteral).join(', ')}.`;

  program
    .command('setup [path]')
    .description('Set up Xirang in your project.')
    .option('--tools <tools>', toolsOptionDescription)
    .addOption(new Option('--project-definition [definition]').hideHelp())
    .on('option:project-definition', () => {
      throw Object.assign(new CliError('ARGUMENT_INVALID', 'The `xirang setup` command no longer accepts `--project-definition`.'), {
        suggestion: 'Remove `--project-definition` to set up the workspace, then define the project in Semantic Model Build or the first Change.',
      });
    })
    .option('--force', 'Archive retired managed files without prompting.')
    .action(async (targetPath = '.', options?: { tools?: string; force?: boolean }) => {
      const resolvedPath = path.resolve(targetPath);

      try {
        const stats = await fs.stat(resolvedPath);
        if (!stats.isDirectory()) {
          throw new CliError('ARGUMENT_INVALID', `Path ${cliLiteral(targetPath)} is not a directory.`);
        }
      } catch (error) {
        if (error instanceof CliError) throw error;
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
          throw new CliError('FILESYSTEM_ERROR', `Cannot access path ${cliLiteral(targetPath)} (${cliLiteral(describeError(error))}).`);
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
    .description('Refresh Xirang guidance in the current project.')
    .argument('[path]', 'Path to the current project root directory (default: `.`).')
    .option('--force', 'Force update even when tools are up to date.')
    .action(async (targetPath = '.', options?: { force?: boolean }) => {
      const root = process.cwd();
      if (path.relative(root, path.resolve(targetPath))) {
        throw Object.assign(new CliError('ARGUMENT_INVALID', `Update path ${cliLiteral(targetPath)} does not resolve to the current project root directory.`), {
          suggestion: 'Change to the target project root directory and run `xirang update` there.',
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
    .description('List active Changes.')
    .option('--changes', 'List active Changes (the default).')
    .addOption(new Option('--sort <order>', 'Sort by `recent` or `name`.').choices(['recent', 'name']).default('recent'))
    .option('--json', 'Output as JSON.')
    .option('--long', 'Show title, changed objects, Goals and Required Corrections.')
    .action(async (options?: { changes?: boolean; sort?: 'recent' | 'name'; json?: boolean; long?: boolean }) => {
      const listCommand = new ListCommand();
      await listCommand.execute('.', options);
    });

  program
    .command('archive [change-name]')
    .description('Apply the Semantic Delta and archive a Change, or archive it without applying the Delta.')
    .option('-y, --yes', 'Skip confirmation prompts.')
    .option('--abandon', 'Archive without applying the Semantic Delta.')
    .action(async (changeName?: string, options?: ArchiveOptions) => {
      await new ArchiveCommand().execute(changeName, options);
    });

  registerConfigCommand(program);

  // Top-level check command
  program
    .command('check [item-name]')
    .description('Check Changes and Element Contracts.')
    .option('--all', 'Check all active Changes and Element Contracts.')
    .option('--changes', 'Check all active Changes.')
    .option('--contracts', 'Check all Element Contracts.')
    .option('--change <name>', 'Check the named active Change.')
    .option('--type <type>', 'Select `change` or `contract` when a name matches both.')
    .option('--strict', 'Treat warnings as errors.')
    .option('--json', 'Output as JSON.')
    .option('--preview', 'Preview the effective semantic changes.')
    .option('--concurrency <n>', 'Set the maximum concurrent checks (default: `XIRANG_CONCURRENCY` or `6`).')
    .option('--no-interactive', 'Disable interactive prompts.')
    .action(async (itemName?: string, options?: { all?: boolean; changes?: boolean; contracts?: boolean; change?: string; type?: string; strict?: boolean; json?: boolean; noInteractive?: boolean; concurrency?: string }) => {
      const validateCommand = new ValidateCommand();
      await validateCommand.execute(itemName, options);
    });

  program.command('expected <change> [identities...]')
    .description('List a Change’s affected objects or read them in the Expected Semantic Model.')
    .option('--all', 'Read all changed objects in the Expected Semantic Model.')
    .option('--json', 'Output as JSON.')
    .action(expectedCommand);

  // Top-level show command
  program
    .command('show [item-name]')
    .description('Show a Change.')
    .option('--json', 'Output as JSON.')
    .option('--review', 'Output the read-only editor projection for inspecting the Change.')
    .option('--no-interactive', 'Disable interactive prompts.')
    .action(async (itemName?: string, options?: { json?: boolean; review?: boolean; noInteractive?: boolean; [k: string]: any }) => {
      const showCommand = new ShowCommand();
      await showCommand.execute(itemName, options ?? {});
    });

  // Completion command with subcommands
  const completionCmd = program
    .command('completion')
    .description('Manage shell completions for the Xirang CLI.');

  completionCmd
    .command('generate [shell]')
    .description('Write a shell completion script to standard output.')
    .action(async (shell?: string, options?: { json?: boolean }) => {
      const completionCommand = new CompletionCommand(program);
      await completionCommand.generate({ shell, json: options?.json });
    });

  completionCmd
    .command('install [shell]')
    .description('Install a shell completion script.')
    .option('--verbose', 'Show detailed installation output.')
    .action(async (shell?: string, options?: { verbose?: boolean; json?: boolean }) => {
      const completionCommand = new CompletionCommand(program);
      await completionCommand.install({ shell, verbose: options?.verbose, json: options?.json });
    });

  completionCmd
    .command('uninstall [shell]')
    .description('Uninstall a shell completion script.')
    .option('-y, --yes', 'Skip confirmation prompts.')
    .action(async (shell?: string, options?: { yes?: boolean }) => {
      const completionCommand = new CompletionCommand(program);
      await completionCommand.uninstall({ shell, yes: options?.yes });
    });

  // Hidden command for machine-readable completion data
  program
    .command('__complete <type>', { hidden: true })
    .description('Output completion data in machine-readable format (internal use).')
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
    command.helpCommand(false).helpOption('-h, --help', 'Show help for this command.').exitOverride();
    if (!command.commands.length && !command.options.some(option => option.long === '--json')) {
      command.option('--json', 'Output as JSON.');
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

// Commander supplies argument diagnostics as English text, including optional suggested spellings.
function commanderDiagnostic(content: string, usage: string) {
  const text = content.trim().replace(/^error: /, '');
  const suggested = /^([\s\S]+)\n\(Did you mean (?:one of )?([^\n]+)\?\)$/.exec(text);
  const problem = suggested?.[1] ?? text;
  const choice = /^option '([^']*)' argument '([\s\S]*)' is invalid\. Allowed choices are (.+)\.$/.exec(problem);
  const unknown = /^unknown (option|command) '([\s\S]*)'$/.exec(problem);
  const excess = /^too many arguments( for '[^']*')?\. Expected (\d+) arguments? but got (\d+)\.$/.exec(problem);
  const quoted = (value: string) => value.replace(/'([^']*)'/g, (_, literal: string) => cliLiteral(literal));
  const message = choice
    ? `Invalid value ${cliLiteral(choice[2])} for ${cliLiteral(choice[1])}; expected one of ${choice[3].split(', ').map(cliLiteral).join(', ')}.`
    : unknown ? `Unknown ${unknown[1]} ${cliLiteral(unknown[2])}.`
      : excess ? `Too many arguments${quoted(excess[1] ?? '')}: expected ${excess[2]} but got ${excess[3]}.`
        : `${quoted(problem[0].toUpperCase() + problem.slice(1)).replace(/\.$/, '')}.`;
  const help = `Run ${cliLiteral(usage + ' --help')} for the supported arguments and options.`;
  const suggestion = suggested ? `Try ${suggested[2].split(', ').map(cliLiteral).join(' or ')}. ${help}` : help;
  return { code: 'ARGUMENT_INVALID', message, suggestion };
}

export async function runCli(argv: string[] = process.argv): Promise<void> {
  const cli = createProgram();
  const args = argv.slice(2);
  const { json, missingValue, command } = outputMode(cli, args);
  await withOutput(json, async () => {
    if (missingValue) {
      reportDiagnostic({ code: 'ARGUMENT_INVALID', message: `Option ${cliLiteral(missingValue)} requires a value.`,
        suggestion: `Supply a value for ${cliLiteral(missingValue)} before \`--json\`.` });
      setExitCode(1);
      return;
    }
    const configure = (command: Command, usage: string) => {
      command.configureOutput({
        ...(json && { writeOut: resultData }),
        writeErr: content => reportDiagnostic({
          code: 'ARGUMENT_INVALID', message: 'A subcommand is required.',
          suggestion: `Run ${cliLiteral(usage + ' --help')} for the supported commands.`,
        }, json, content.trim()),
        outputError: content => {
          const issue = commanderDiagnostic(content, usage);
          reportDiagnostic(issue, json, issue.message);
        },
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
