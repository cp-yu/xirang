import { CHANGE_METADATA, isImplementationFirst, readChangeTasks } from '../core/change-plan.js';
import { lstat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Command } from 'commander';
import { createChange } from '../utils/change-utils.js';
import { initializeChangeExchange } from '../core/exchange.js';
import { XIRANG_DIR_NAME } from '../core/config.js';
import {
  loadChangeContext, formatChangeStatus, resolveArtifactOutputs,
  type ChangeStatus,
} from '../core/artifact-graph/index.js';
import { FileSystemUtils } from '../utils/file-system.js';
import { reportTaskIssue, taskProgress, type TaskProgress } from '../utils/task-progress.js';
import { validateTaskStructure, type TaskStructureIssue } from '../core/parsers/task-structure.js';
import { listBoundRecords } from '../core/record/workspace.js';
import { qualityFacts } from '../core/quality/state.js';
import { loadQualityRecord, QualityEngineError } from '../core/quality/engine.js';
import { diagnostic, reportDiagnostic, resultData } from '../utils/output.js';
import { validateChangeExists, getAvailableChanges, getStatusIndicator } from './workflow/shared.js';

export interface StatusOptions { change?: string; json?: boolean; quality?: boolean; records?: boolean }
export interface WorkflowStatus extends ChangeStatus {
  applyRequires: string[];
  artifacts: Array<ChangeStatus['artifacts'][number] & {
    outputs?: string[];
    completionMarker?: { path: string; present: boolean };
  }>;
  state: 'blocked' | 'ready';
  quality?: ReturnType<typeof qualityFacts>;
  goals: TaskProgress;
  requiredCorrections: TaskProgress;
  records?: { filename: string }[];
  gaps: Array<{ path: string; message: string }>;
}

const GOAL_TRACKING_FILE = 'tasks.md';

export async function loadWorkflowStatus(
  projectRoot: string, changeName: string, includeQuality = true, includeRecords = true,
  onTaskIssue?: (issue: TaskStructureIssue) => void,
): Promise<WorkflowStatus> {
  const context = loadChangeContext(projectRoot, changeName);
  const gaps: WorkflowStatus['gaps'] = [];
  const snack = await isImplementationFirst(context.changeDir).catch(error => {
    gaps.push({ path: CHANGE_METADATA, message: String(error) });
    return false;
  });
  const status = formatChangeStatus(context);
  const artifacts = status.artifacts.filter(a => !snack || a.id !== 'tasks');
  const result: WorkflowStatus = {
    ...status, applyRequires: snack ? ['design', 'semantic-delta'] : ['tasks'], artifacts,
    isComplete: artifacts.every(a => a.status === 'done'), state: 'ready',
    goals: taskProgress([]), requiredCorrections: taskProgress([]), gaps,
  };
  const outputRoot = FileSystemUtils.canonicalizeExistingPath(projectRoot);
  for (const artifact of result.artifacts) {
    const definition = context.graph.getArtifact(artifact.id)!;
    Object.assign(artifact, { outputs: resolveArtifactOutputs(context.changeDir, definition.generates).map(p => path.relative(outputRoot, p).split(path.sep).join('/')) });
    if (definition.completionMarker) {
      const marker = path.join(context.changeDir, definition.completionMarker);
      const stat = await lstat(marker).catch((error: NodeJS.ErrnoException) => { if (error.code === 'ENOENT') return undefined; throw error; });
      Object.assign(artifact, { completionMarker: { path: path.relative(outputRoot, marker).split(path.sep).join('/'), present: !!stat?.isFile() } });
    }
    if (artifact.status !== 'done') {
      result.gaps.push({ path: artifact.outputPath, message: `Missing required artifact: ${artifact.id}` });
    }
  }
  let tracking: Buffer | undefined;
  try {
    tracking = await readChangeTasks(context.changeDir);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    const message = `Cannot read tracking file (${code ?? String(error)})`;
    result.gaps.push({ path: GOAL_TRACKING_FILE, message });
  }
  if (tracking !== undefined) {
    const validation = validateTaskStructure(tracking, undefined, snack);
    for (const issue of validation.issues) {
      result.gaps.push({ path: GOAL_TRACKING_FILE, message: `Line ${issue.line}: ${issue.message}` });
      onTaskIssue?.(issue);
    }
    result.goals = taskProgress(validation.goals);
    result.requiredCorrections = taskProgress(validation.requiredCorrections);
  }
  if (result.gaps.length) result.state = 'blocked';
  if (includeQuality) {
    try {
      const record = await loadQualityRecord(context.changeDir);
      if (record) result.quality = qualityFacts(record);
    } catch (cause) {
      const code = cause instanceof QualityEngineError ? cause.code : 'QUALITY_READ_FAILED';
      reportDiagnostic({ code, message: (cause as Error).message, level: 'warning', change: changeName,
        suggestion: 'Check the Quality record before relying on review status. Other Change facts are still available.' });
    }
  }
  if (includeRecords) {
    const records = (await listBoundRecords(outputRoot, changeName)).map(({ filename }) => ({ filename }));
    if (records.length) result.records = records;
  }
  return result;
}

export async function statusCommand(options: StatusOptions): Promise<void> {
  const projectRoot = process.cwd();
  if (!options.change && (await getAvailableChanges(projectRoot)).length === 0) {
    if (options.json) resultData({ changes: [] });
    else console.log('No active changes.');
    return;
  }
  const name = await validateChangeExists(options.change, projectRoot, { activeOnly: true });
  const status = await loadWorkflowStatus(projectRoot, name, options.quality, options.records,
    issue => reportTaskIssue(name, issue, !!options.json));
  if (options.json) resultData(status);
  else printStatusText(status);
}

export function printStatusText(status: WorkflowStatus): void {
  const complete = status.artifacts.filter(a => a.status === 'done').length;
  console.log(`${status.changeName} (${status.schemaName}): ${status.state}`);
  console.log('Apply requires: ' + status.applyRequires.join(', '));
  console.log(`${complete}/${status.artifacts.length} artifacts complete`);
  for (const [name, group] of [['Goals', status.goals], ['Required Corrections', status.requiredCorrections]] as const) {
    console.log(`${name}: ${group.total} total, ${group.completed} completed, ${group.skipped} skipped, ${group.remaining} remaining`);
  }
  for (const artifact of status.artifacts) {
    console.log(`${getStatusIndicator(artifact.status)} ${artifact.id}: ${artifact.outputPath}${artifact.missingDeps?.length ? ` (requires: ${artifact.missingDeps.join(', ')})` : ''}`);
    for (const output of artifact.outputs ?? []) console.log(`  ${output}`);
    if (artifact.completionMarker) console.log(`  ${artifact.completionMarker.path}: ${artifact.completionMarker.present ? 'present' : 'missing'}`);
  }
  if (status.quality) console.log('Quality: ' + JSON.stringify(status.quality));
  for (const record of status.records ?? []) console.log(`Record ${record.filename}`);
  for (const gap of status.gaps) console.log(`${gap.path}: ${gap.message}`);
}

export interface NewChangeOptions {
  description?: string;
}

export async function newChangeCommand(name: string | undefined, options: NewChangeOptions): Promise<void> {
  if (!name) {
    throw new Error('Missing required argument <name>');
  }

  const projectRoot = process.cwd();
  const changeInstanceId = await createChange(projectRoot, name);
  try { await initializeChangeExchange(projectRoot, name, changeInstanceId); }
  catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    diagnostic(`Change created; Exchange ownership could not be established: ${message}`, 'EXCHANGE_OWNER_UNCERTAIN');
  }
  if (options.description) {
    await writeFile(path.join(projectRoot, XIRANG_DIR_NAME, 'changes', name, 'README.md'), `# ${name}\n\n${options.description}\n`, 'utf-8');
  }
}

export function registerArtifactWorkflowCommands(program: Command) {
  program
    .command('status')
    .description('Display artifact completion status for a change (experimental)')
    .option('--change <id>', 'Change name to show status for')
    .option('--no-quality', 'Report artifacts and goals without reading Quality')
    .option('--no-records', 'Skip the bound Record list')
    .option('--json', 'Output as JSON')
    .action(statusCommand);

  const newCmd = program.command('new').description('Create new items (experimental)');

  newCmd
    .command('change <name>')
    .description('Create a new change directory (experimental)')
    .option('--description <text>', 'Description to add to README.md')
    .action(newChangeCommand);
}
