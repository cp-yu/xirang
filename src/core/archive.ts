import { cliLiteral } from '../utils/cli-text.js';
import { CliError } from '../utils/diagnostic-registry.js';
import { describeError, diagnostic, reportDiagnostic, resultData } from '../utils/output.js';
import { CHANGE_ARCHIVE_DIR_NAME, XIRANG_DIR_NAME } from './config.js';
import { constants, promises as fs } from 'node:fs';
import { requireNoCompetingWrite, runWindowsPowerShell, withWriteClaim } from './write-claim.js';
import path from 'path';
import { formatTaskCounts, getTaskProgressForChange, implementationStatus } from '../utils/task-progress.js';
import { applyPreparedChangeSync, assertPreparedDelta, formatSyncDiagnostic, prepareChangeSync } from './change-sync.js';
import { archiveExchange, originalProjectRoot } from './exchange.js';
import { type ArchivePath, childPath, hasArchiveHistoryDirectory, pendingArchivePath, readArchiveHistory, resolveArchiveHistory, statIfPresent } from './archive-paths.js';
import { selectActiveChange } from './change-utils.js';
import { validateChangeName } from '../utils/change-utils.js';
import { assertRegularDirectories } from './record/paths.js';
import { CHANGE_INSTANCE_ID_FILE } from './change-instance.js';
import { QUALITY_FILE } from './quality/engine.js';
import { listBoundRecords, withRecordWriteLock } from './record/workspace.js';
import { isInteractive } from '../utils/interactive.js';
import { archiveCheckout, checkArchivePaths } from './archive-git.js';
import { readOutputHook } from './hooks/load.js';

export interface ArchiveMoveFileSystem {
  rename: typeof fs.rename;
  copyFile: typeof fs.copyFile;
  chmod: typeof fs.chmod;
  symlink: typeof fs.symlink;
  rm: typeof fs.rm;
  rmdir: typeof fs.rmdir;
  mkdir: typeof fs.mkdir;
  mkdtemp: typeof fs.mkdtemp;
}

function incompleteArchive(location: string): Error {
  return Object.assign(new CliError('ARCHIVE_INCOMPLETE', 'Cannot archive the Change because an earlier archive operation has not completed.'), { path: location });
}

async function readWindowsLinkType(location: string): Promise<'dir' | 'file' | 'junction'> {
  // Windows stores the directory bit on the link, even when its target does not exist.
  const script = "$ErrorActionPreference = 'Stop'; $file = $env:XIRANG_ARCHIVE_LINK; "
    + "$attrs = [IO.File]::GetAttributes($file); $item = Get-Item -LiteralPath $file -Force; "
    + "if ($item.LinkType -eq 'Junction') { 'junction' } elseif ($attrs -band [IO.FileAttributes]::Directory) { 'dir' } else { 'file' }";
  const { stdout } = await runWindowsPowerShell(script, { ...process.env, XIRANG_ARCHIVE_LINK: location });
  const type = stdout.trim();
  if (type === 'dir' || type === 'file' || type === 'junction') return type;
  throw new CliError('ARCHIVE_ENTRY_UNSUPPORTED', `Cannot determine Windows link type: ${location}`);
}

const ARCHIVE_CONTROL_FILES = new Set([CHANGE_INSTANCE_ID_FILE, '.git-isolation.json', QUALITY_FILE]);

async function hasArchiveEntry(directory: ArchivePath, changeRoot = false): Promise<boolean> {
  const entries = await fs.readdir(directory, { withFileTypes: true, encoding: 'buffer' });
  for (const entry of entries) {
    if (changeRoot && entry.isFile() && ARCHIVE_CONTROL_FILES.has(entry.name.toString())) continue;
    if (!entry.isDirectory() || await hasArchiveEntry(childPath(directory, entry.name))) return true;
  }
  return false;
}

async function assertRecordDestinations(changeDir: string, files: string[]): Promise<boolean> {
  const directory = path.join(changeDir, 'records');
  const stat = await statIfPresent(directory);
  if (stat && !stat.isDirectory()) throw new CliError('ARCHIVE_RECORD_CONFLICT', `Archive Record destination is not a regular directory: ${directory}`);
  for (const file of files) {
    const target = path.join(directory, path.basename(file));
    if (await statIfPresent(target)) throw new CliError('ARCHIVE_RECORD_CONFLICT', `Archive Record destination conflict: ${target}`);
  }
  return !!stat;
}

/** Install under the archive lock; the source is exclusive until this transaction completes. */
export async function moveDirectory(
  src: string,
  dest: string,
  overrides: Partial<ArchiveMoveFileSystem> = {},
  options: { apply?: (install: () => Promise<void>) => Promise<void>; json?: boolean; boundRecords?: string[] } = {},
): Promise<void> {
  const filesystem = { ...fs, ...overrides };
  const windows = process.platform === 'win32';
  const finalizedDirectories: ArchivePath[] = [];
  const remove = (directory: string) => filesystem.rm(directory, { recursive: true, force: true });
  const copyContents = async (from: ArchivePath, to: ArchivePath, mode: number): Promise<void> => {
    const names = windows ? await fs.readdir(from) : await fs.readdir(from, { encoding: 'buffer' });
    for (const name of names) {
      const source = childPath(from, name);
      const target = childPath(to, name);
      const entry = await fs.lstat(source);
      if (entry.isDirectory()) {
        await filesystem.mkdir(target, windows ? undefined : 0o700);
        await copyContents(source, target, entry.mode);
      } else if (entry.isSymbolicLink()) {
        if (windows) {
          await filesystem.symlink(await fs.readlink(source), target, await readWindowsLinkType(String(source)));
        } else {
          await filesystem.symlink(await fs.readlink(source, { encoding: 'buffer' }), target);
        }
      } else if (entry.isFile()) {
        await filesystem.copyFile(source, target, constants.COPYFILE_EXCL);
      } else throw new CliError('ARCHIVE_ENTRY_UNSUPPORTED', `Unsupported archive entry type: ${source}`);
    }
    if (!windows) {
      await filesystem.chmod(to, mode & 0o7777);
      finalizedDirectories.push(to);
    }
  };

  const pending = pendingArchivePath(dest);
  await fs.mkdir(pending).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'EEXIST') throw incompleteArchive(dest);
    throw error;
  });
  let reserved = false;
  let pendingRemoved = false;
  let sourceRoot: string | undefined;
  let captured: string | undefined;
  let createdRecords: string | undefined;
  const movedRecords: Array<{ from: string; to: string }> = [];
  try {
    await filesystem.mkdir(dest, windows ? undefined : 0o700).catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'EEXIST') throw new CliError('ARCHIVE_ALREADY_EXISTS', `Archive '${path.basename(dest)}' already exists.`);
      throw error;
    });
    reserved = true;
    const install = async () => {
      // Rename within the source filesystem so rollback can restore the original tree verbatim.
      sourceRoot = await filesystem.mkdtemp(path.join(path.dirname(src), '.archive-source-'));
      const local = path.join(sourceRoot, path.basename(src));
      await filesystem.rename(src, local);
      captured = local;
      const records = options.boundRecords ?? [];
      if (records.length) {
        const directory = path.join(captured, 'records');
        if (!await assertRecordDestinations(captured, records)) {
          await filesystem.mkdir(directory);
          createdRecords = directory;
        }
        for (const from of records) {
          if (!(await statIfPresent(from))?.isFile()) throw new CliError('ARCHIVE_RECORD_CONFLICT', `Archive Record source is not a regular file: ${from}`);
          const to = path.join(directory, path.basename(from));
          // Where the directory ignores case, a Record moved earlier in this batch can already hold this name.
          if (await statIfPresent(to)) throw new CliError('ARCHIVE_RECORD_CONFLICT', `Archive Record filename conflicts with another Record in the Change: ${from}`);
          await filesystem.rename(from, to);
          movedRecords.push({ from, to });
        }
      }
      await copyContents(captured, dest, (await fs.lstat(captured)).mode);
      await filesystem.rmdir(pending);
      pendingRemoved = true;
    };
    if (options.apply) await options.apply(install);
    else await install();
  } catch (error) {
    const failures: unknown[] = [];
    if (captured) {
      for (const { from, to } of movedRecords.reverse()) {
        try {
          if (await statIfPresent(from)) throw new Error(`Archive Record rollback destination conflict: ${from}`);
          await filesystem.rename(to, from);
        } catch (rollbackError) { failures.push(rollbackError); }
      }
      if (createdRecords && !failures.length) await filesystem.rmdir(createdRecords).catch(error => failures.push(error));
      const retained = captured;
      try {
        if (failures.length) throw new Error('Cannot restore the bound Decision Record files.');
        await filesystem.rename(captured, src);
        captured = undefined;
      } catch (rollbackError) {
        failures.push(rollbackError, new Error(`The original Change remains at ${cliLiteral(retained)}.`));
      }
    }
    try {
      // Keep the marker if any part of the move has not been rolled back.
      if (reserved) {
        // Reset only our private destination directories, parent first, so read-only modes cannot block rollback.
        for (const directory of finalizedDirectories.reverse()) await filesystem.chmod(directory, 0o700);
        await remove(dest);
      }
      if (!captured && !pendingRemoved) await filesystem.rmdir(pending);
    } catch (rollbackError) { failures.push(rollbackError); }
    if (sourceRoot && !captured) await filesystem.rmdir(sourceRoot).catch(rollbackError => failures.push(rollbackError));
    if (failures.length) throw Object.assign(new AggregateError([error, ...failures], 'Cannot archive the Change, and rollback was incomplete.'), { code: 'ARCHIVE_ROLLBACK_FAILED' });
    throw error;
  }
  // Disposal is outside the archive transaction; it cannot undo a committed archive.
  if (sourceRoot) await remove(sourceRoot).catch(error => {
    diagnostic(`Cannot remove the temporary archive copy at ${cliLiteral(sourceRoot!)} (${cliLiteral(describeError(error))}).`, 'ARCHIVE_STAGING_CLEANUP', options.json);
  });
}

export interface ArchiveOptions {
  json?: boolean;
  yes?: boolean;
  abandon?: boolean;
}

export class ArchiveCommand {
  constructor(private readonly filesystem: Partial<ArchiveMoveFileSystem> = {}) {}

  async execute(changeName?: string, options: ArchiveOptions = {}): Promise<void> {
    const projectRoot = process.cwd();
    const changesDir = path.join(projectRoot, XIRANG_DIR_NAME, 'changes');
    const archiveDir = path.join(changesDir, CHANGE_ARCHIVE_DIR_NAME);
    try {
      await fs.access(changesDir);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
      throw Object.assign(new CliError('CHANGE_DISCOVERY_FAILED', `The workspace has no Change directory at ${cliLiteral(changesDir)}.`), {
        suggestion: 'Run `xirang setup` to create the workspace directories.',
      });
    }
    await assertRegularDirectories([path.join(projectRoot, XIRANG_DIR_NAME), changesDir], 'CHANGE_PATH_INVALID', 'Managed Change');
    if (!changeName) {
      if (options.json || !isInteractive(undefined, process.stdout)) throw new CliError('CHANGE_REQUIRED', 'A Change name is required for non-interactive archive.');
      changeName = await selectActiveChange(changesDir, { message: 'Which Change should be archived?', json: options.json }) ?? undefined;
      if (!changeName) {
        diagnostic('No Change was selected for Archive.', 'ARCHIVE_CANCELLED', options.json);
        return;
      }
    }
    const name = validateChangeName(changeName);
    if (!name.valid || changeName === CHANGE_ARCHIVE_DIR_NAME) throw new CliError('CHANGE_NAME_INVALID', name.error ?? 'Invalid archive Change name.');
    const changeDir = path.join(changesDir, changeName);
    const active = await statIfPresent(changeDir);
    const mode = options.abandon ? 'abandon' : 'default';
    const report = (location: string, alreadyArchived = false, movedRecords: string[] = []) => {
      const archive = path.relative(projectRoot, location).split(path.sep).join('/');
      if (alreadyArchived && !options.json) diagnostic('Already archived.', 'CHANGE_ALREADY_ARCHIVED', false);
      if (options.json) resultData({ archive, ...(alreadyArchived ? { alreadyArchived } : { mode }), ...(movedRecords.length ? { movedRecords } : {}) });
      else console.log([archive, !alreadyArchived && 'Mode: ' + mode, ...movedRecords.map(file => 'Moved Record: ' + file)].filter(Boolean).join('\n'));
    };
    const historyChanged = () => new CliError('ARCHIVE_CHANGED', `Cannot archive Change ${cliLiteral(changeName)} because its archive state changed during this command.`);
    const requireCompleteHistory = async (name: string) => {
      const history = await readArchiveHistory(archiveDir, options.abandon);
      const { pending, receipts, changed } = await resolveArchiveHistory(history, name);
      if (pending) throw incompleteArchive(pending);
      if (changed) throw historyChanged();
      return receipts?.[0];
    };
    if (!active?.isDirectory()) {
      const receipt = await requireCompleteHistory(changeName);
      if ((await statIfPresent(changeDir))?.isDirectory()) throw historyChanged();
      if (!receipt) throw new CliError('CHANGE_UNKNOWN', `Unknown Change ${cliLiteral(changeName)}.`);
      report(receipt, true);
      return;
    }

    await requireNoCompetingWrite(changesDir, 'archive');
    // Validated before the Change moves; delivered only with a new successful archive.
    const deliverGuidance = await readOutputHook(projectRoot, 'archive.after');
    const parent = options.abandon ? path.join(archiveDir, 'abandoned') : archiveDir;
    const archiveName = `${new Date().toISOString().split('T')[0]}-${changeName}`;
    const archivePath = path.join(parent, archiveName);
    const historyParents = parent === archiveDir ? [archiveDir] : [archiveDir, parent];
    const ensureUnoccupied = async () => {
      await requireCompleteHistory(changeName);
      const existing = await statIfPresent(archivePath);
      if (existing) throw new CliError('ARCHIVE_ALREADY_EXISTS', `Archive entry ${cliLiteral(archiveName)} already exists.`);
    };
    // Preflight and the locked read can encounter the same damaged header.
    const reportedRouting = new Set<string>();
    const readBoundRecords = () => listBoundRecords(projectRoot, changeName!, issue => {
      const key = JSON.stringify(issue);
      if (reportedRouting.has(key)) return;
      reportedRouting.add(key);
      reportDiagnostic({ ...issue, level: 'warning',
        suggestion: 'Check the Decision Record binding using `xirang record` before relying on its transfer.',
      }, options.json, issue.message);
    });
    let movedRecords: string[] = [];
    const move = async (prepared?: Awaited<ReturnType<typeof prepareChangeSync>>) => {
      const checkout = prepared ? await archiveCheckout(projectRoot) : undefined;
      await withWriteClaim(changesDir, 'archive', () => withRecordWriteLock(projectRoot, async () => {
        const current = await fs.lstat(changeDir).catch((error: NodeJS.ErrnoException) => {
          if (error.code !== 'ENOENT') throw error;
          return undefined;
        });
        if (!current?.isDirectory() || current.dev !== active.dev || current.ino !== active.ino) {
          throw new CliError('ARCHIVE_CHANGED', `Cannot archive Change ${cliLiteral(changeName)} because it changed during this command.`);
        }
        await ensureUnoccupied();
        const records = await readBoundRecords();
        const boundRecords = records.map(record => record.absolutePath);
        if (boundRecords.length) await assertRecordDestinations(changeDir, boundRecords);
        if (checkout) await checkArchivePaths(checkout, changeDir, boundRecords);
        // Capture worktree routing before the active Change moves. Local failures
        // are reported only after the archive transaction has succeeded.
        const source = await originalProjectRoot(projectRoot, changeDir).catch(error => ({ error }));
        const created: string[] = [];
        try {
          for (const directory of historyParents) {
            if (await hasArchiveHistoryDirectory(directory)) continue;
            await fs.mkdir(directory);
            created.push(directory);
          }
          await moveDirectory(changeDir, archivePath, this.filesystem, {
            json: options.json, boundRecords,
            apply: prepared ? async install => {
              await assertPreparedDelta(changeDir, prepared);
              const result = await applyPreparedChangeSync(projectRoot, prepared, { postWrite: install });
              for (const warning of result.cleanupWarnings) diagnostic(warning, 'MODEL_STAGING_CLEANUP', options.json);
            } : undefined,
          });
          movedRecords = records.map(record => record.filename);
        } catch (error) {
          const failures: unknown[] = [];
          for (const directory of created.reverse()) {
            await fs.rmdir(directory).catch((cause: NodeJS.ErrnoException) => {
              if (cause.code !== 'ENOENT') failures.push(cause);
            });
          }
          if (failures.length) throw Object.assign(new AggregateError([error, ...failures], 'Cannot restore the Archive history directories.'), { code: 'ARCHIVE_ROLLBACK_FAILED' });
          throw error;
        }
        if (typeof source === 'string') {
          await archiveExchange(source, projectRoot, changeName!, archivePath, options.json);
        } else {
          diagnostic(`Cannot locate the Agent Exchange (${cliLiteral(describeError(source.error))}).`, 'EXCHANGE_ROOT_UNRESOLVED', options.json);
        }
      }, options.json), options.json);
    };
    const ask = async (message: string, prompt: string) => {
      if (options.json || !isInteractive(undefined, process.stdout)) throw new CliError('CONFIRMATION_REQUIRED', message);
      const { confirm } = await import('@inquirer/prompts');
      const config = { message: prompt, default: false };
      if (await confirm(config)) return true;
      diagnostic('Archive cancelled.', 'ARCHIVE_CANCELLED', options.json);
      return false;
    };
    await ensureUnoccupied();
    if (options.abandon) {
      const progress = await getTaskProgressForChange(changesDir, changeName, options.json);
      const { goals, corrections } = progress;
      if (goals.total + corrections.total > 0) {
        const status = implementationStatus(progress);
        reportDiagnostic({
          code: 'ARCHIVE_PROGRESS', scope: { kind: 'change', ref: changeName, file: 'tasks.md' },
          message: `Implementation status in \`tasks.md\` is ${cliLiteral(status)}: ${formatTaskCounts(progress)}.`,
          implementation: { status, goals, corrections },
        }, options.json);
      }
      if (!options.yes && !(await ask(`Abandoning Change ${cliLiteral(changeName)} requires confirmation.`,
        `Abandon Change ${cliLiteral(changeName)} and archive it without applying its Semantic Delta?`))) return;
      await move();
    } else {
      // A tree containing only directories has no Delta files and therefore no model writes.
      if (!await hasArchiveEntry(changeDir, true) && !(await readBoundRecords()).length) {
        throw Object.assign(new CliError('CHANGE_EMPTY', 'Cannot deliver a completely empty Change.'), {
          suggestion: 'Add an artifact before delivery or use `--abandon`.',
        });
      }
      const prepared = await prepareChangeSync(projectRoot, changeName);
      for (const warning of prepared.warnings) reportDiagnostic({ ...warning, level: 'warning' }, options.json, formatSyncDiagnostic(warning));
      const progress = await getTaskProgressForChange(changesDir, changeName, options.json);
      const { checklist, goals, corrections } = progress;
      const invalid = checklist === 'invalid';
      if (invalid || goals.pending || corrections.pending) {
        const impact = invalid ? 'Task completion is unknown because `tasks.md` is invalid or unreadable'
          : `Tasks in \`tasks.md\` are incomplete: ${formatTaskCounts(progress)}`;
        if (options.yes) {
          reportDiagnostic({ code: invalid ? 'TASKS_INVALID' : 'TASKS_GOALS_INCOMPLETE', level: 'warning',
            message: `${impact}; continuing with Archive because \`--yes\` was supplied.`,
            suggestion: 'Check the reported tasks against the authorized scope of delivery.',
          }, options.json);
        } else if (!(await ask(`${impact}.`, `${impact}. Continue?`))) return;
      }
      await move(prepared);
    }
    report(archivePath, false, movedRecords);
    deliverGuidance();
  }
}
