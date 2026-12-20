import { lstat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { Command } from 'commander';
import { CliError } from '../utils/diagnostic-registry.js';
import { createChange } from '../utils/change-utils.js';
import { initializeChangeExchange } from '../core/exchange.js';
import { XIRANG_DIR_NAME } from '../core/config.js';
import { loadChangeContext, resolveArtifactOutputs } from '../core/artifact-graph/index.js';
import { formatArtifactRepair, type ArtifactRepair } from '../core/artifact-repair.js';
import type { TaskStructureIssue } from '../core/parsers/task-structure.js';
import { FileSystemUtils } from '../utils/file-system.js';
import {
  implementationStatus, readTaskProgress, type ImplementationStatus, type TaskProgress,
} from '../utils/task-progress.js';
import { PARTITIONS } from '../core/model/types.js';
import { listBoundRecords } from '../core/record/workspace.js';
import { qualityFacts } from '../core/quality/state.js';
import { loadQualityRecord, QualityEngineError, type QualityRecord } from '../core/quality/engine.js';
import { diagnostic, reportDiagnostic, resultData } from '../utils/output.js';
import { validateChangeExists, getAvailableChanges, getStatusLabel } from './workflow/shared.js';

export interface StatusOptions { change?: string; json?: boolean; quality?: boolean; records?: boolean; details?: boolean }

export interface StatusArtifact {
  id: string;
  outputPath: string;
  status: 'done' | 'ready' | 'blocked';
  missingDeps: string[];
  /** Existing files. The semantic-delta artifact lists them only with `--details`. */
  outputs?: string[];
  /** Existing file count per Semantic Delta partition. */
  partitions?: Array<{ partition: string; files: number }>;
  completionMarker?: { path: string; present: boolean };
}

/** Blockers are workflow facts. Each code has one owner: the stage that repairs it. */
export interface StatusBlocker {
  code: 'ARTIFACT_MISSING' | 'TASKS_UNREADABLE' | TaskStructureIssue['code'];
  path: string;
  line?: number;
  message: string;
  owner: 'propose';
  repair?: ArtifactRepair;
}

export type StatusQuality =
  | { status: 'skipped' | 'absent' | 'unreadable' }
  | ReturnType<typeof presentQuality>;

function presentQuality(record: QualityRecord) {
  const { reviews, opt } = qualityFacts(record);
  return { status: 'present' as const, reviews, opt: opt && 'reason' in opt ? { disposition: 'not-performed' as const, reason: opt.reason } : opt };
}

export interface WorkflowStatus {
  change: string;
  workflow: string;
  formation: { status: 'ready' | 'blocked'; applyRequires: string[]; artifacts: StatusArtifact[] };
  implementation: {
    status: ImplementationStatus;
    goals: TaskProgress;
    corrections: TaskProgress;
    skipped: Array<{ id: string; reason: string }>;
  };
  quality: StatusQuality;
  records?: { filename: string }[];
  blockers: StatusBlocker[];
}

const GOAL_TRACKING_FILE = 'tasks.md';
const SEMANTIC_DELTA = 'semantic-delta';

export async function loadWorkflowStatus(
  projectRoot: string, changeName: string,
  { quality: includeQuality = true, records: includeRecords = true, details = false }: Pick<StatusOptions, 'quality' | 'records' | 'details'> = {},
): Promise<WorkflowStatus> {
  const context = loadChangeContext(projectRoot, changeName);
  const outputRoot = FileSystemUtils.canonicalizeExistingPath(projectRoot);
  const relative = (file: string) => path.relative(outputRoot, file).split(path.sep).join('/');
  const { progress, issues, unreadable } = await readTaskProgress(context.changeDir);
  const blockers: StatusBlocker[] = [];
  const ready = new Set(context.graph.getNextArtifacts(context.completed));
  const blocked = context.graph.getBlocked(context.completed);
  const artifacts: StatusArtifact[] = [];
  for (const id of context.graph.getBuildOrder()) {
    const definition = context.graph.getArtifact(id)!;
    const status = context.completed.has(id) ? 'done' : ready.has(id) ? 'ready' : 'blocked';
    const files = resolveArtifactOutputs(context.changeDir, definition.generates);
    const artifact: StatusArtifact = {
      id, outputPath: definition.generates, status, missingDeps: status === 'blocked' ? blocked[id] ?? [] : [],
    };
    if (id === SEMANTIC_DELTA) {
      const counts = new Map<string, number>(PARTITIONS.map(partition => [partition, 0]));
      for (const file of files) {
        const partition = path.relative(context.changeDir, file).split(path.sep)[0];
        counts.set(partition, (counts.get(partition) ?? 0) + 1);
      }
      artifact.partitions = [...counts].map(([partition, count]) => ({ partition, files: count }));
      if (details) artifact.outputs = files.map(relative);
    } else artifact.outputs = files.map(relative);
    if (definition.completionMarker) {
      const marker = path.join(context.changeDir, definition.completionMarker);
      const stat = await lstat(marker).catch((error: NodeJS.ErrnoException) => { if (error.code === 'ENOENT') return undefined; throw error; });
      artifact.completionMarker = { path: relative(marker), present: !!stat?.isFile() };
    }
    artifacts.push(artifact);
    if (status !== 'done' && !(id === 'tasks' && unreadable)) blockers.push({
      code: 'ARTIFACT_MISSING', path: definition.generates, message: `Missing required artifact: ${id}`, owner: 'propose',
    });
  }

  for (const { code, line, message, repair } of issues) {
    blockers.push({ code, path: GOAL_TRACKING_FILE, line, message, owner: 'propose', repair });
  }
  if (unreadable) blockers.push({ code: 'TASKS_UNREADABLE', path: GOAL_TRACKING_FILE, message: unreadable.message, owner: 'propose' });

  const result: WorkflowStatus = {
    change: changeName,
    workflow: context.schemaName,
    formation: { status: blockers.length ? 'blocked' : 'ready', applyRequires: ['tasks'], artifacts },
    implementation: {
      status: implementationStatus(progress), goals: progress.goals, corrections: progress.corrections, skipped: progress.skipped,
    },
    quality: { status: 'skipped' },
    blockers,
  };
  if (includeQuality) {
    result.quality = { status: 'absent' };
    try {
      const record = await loadQualityRecord(context.changeDir);
      if (record) result.quality = presentQuality(record);
    } catch (cause) {
      result.quality = { status: 'unreadable' };
      const code = cause instanceof QualityEngineError ? cause.code : 'QUALITY_RECORD_UNREADABLE';
      reportDiagnostic({
        code, message: (cause as Error).message, level: 'warning', affects: ['quality'],
        scope: { kind: 'change', ref: changeName, file: '.quality.json' },
        suggestion: 'Check the Quality record before relying on review status. Other Change facts are still available.',
      });
    }
  }
  if (includeRecords) {
    result.records = (await listBoundRecords(outputRoot, changeName)).map(({ filename }) => ({ filename }));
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
  const status = await loadWorkflowStatus(projectRoot, name, options);
  if (options.json) resultData(status);
  else printStatusText(status);
}

function progressLine(label: string, { total, done, skipped, pending, pendingIds }: TaskProgress): string {
  const counts = `${label}: ${total} total, ${done} done, ${skipped} skipped, ${pending} pending`;
  return pending ? `${counts} (${pendingIds.join(', ')})` : counts;
}

function textValue(value: string, indent: string): string {
  return value.replace(/\r?\n/g, `\n${indent}`);
}

function printQuality(quality: StatusQuality): void {
  console.log(`quality: ${quality.status}`);
  if (quality.status !== 'present') return;
  console.log(`  reviews: ${quality.reviews.length}`);
  for (const review of quality.reviews) {
    console.log(`    assignmentId: ${review.assignmentId}, reviewKind: ${review.reviewKind}, commit: ${review.commit}`
      + (review.scope ? `, scope: ${review.scope}` : ''));
    if (review.goals) console.log(`      goals: ${textValue(review.goals.join(', '), '        ')}`);
    if (review.subject) console.log(`      subject: ${textValue(review.subject, '        ')}`);
    if (review.references) console.log(`      references: ${review.references.join(', ')}`);
  }
  const { opt } = quality;
  console.log(`  opt: ${opt?.disposition ?? 'none'}`);
  if (opt && 'reason' in opt) console.log(`    reason: ${textValue(opt.reason, '      ')}`);
  if (opt && 'opinions' in opt) for (const opinion of opt.opinions) {
    console.log(`    assignmentId: ${opinion.assignmentId}, baseCommit: ${opinion.baseCommit}, resultCommit: ${opinion.resultCommit}, readOnly: ${opinion.readOnly}`);
    if (opinion.scope) console.log(`      scope: ${textValue(opinion.scope, '        ')}`);
    if (opinion.constraints) console.log(`      constraints: ${textValue(opinion.constraints, '        ')}`);
  }
}

export function printStatusText(status: WorkflowStatus): void {
  const { formation, implementation, quality, records, blockers } = status;
  console.log(`${status.change} [${status.workflow}]`);
  console.log(`formation: ${formation.status} (applyRequires: ${formation.applyRequires.join(', ')})`);
  console.log(`implementation: ${implementation.status}`);
  if (implementation.status !== 'invalid') {
    console.log('  ' + progressLine('goals', implementation.goals));
    console.log('  ' + progressLine('corrections', implementation.corrections));
    for (const { id, reason } of implementation.skipped) console.log(`  skipped ${id}: ${textValue(reason, '    ')}`);
  }
  printQuality(quality);
  if (records) console.log(`records: ${records.length ? records.map(record => record.filename).join(', ') : 'none'}`);
  console.log(blockers.length ? 'blockers:' : 'blockers: none');
  for (const blocker of blockers) {
    const location = `${blocker.path}${blocker.line ? ':' + blocker.line : ''}`;
    console.log(`  ${blocker.code} ${location}: ${textValue(blocker.message, '    ')} (owner: ${blocker.owner})`);
    if (blocker.repair) console.log(`    ${textValue(formatArtifactRepair(blocker.repair), '    ')}`);
  }
  console.log('artifacts:');
  for (const artifact of formation.artifacts) {
    const requires = artifact.missingDeps.length ? ` (requires: ${artifact.missingDeps.join(', ')})` : '';
    console.log(`  ${getStatusLabel(artifact.status)} ${artifact.id}: ${artifact.outputPath}${requires}`);
    if (artifact.partitions) console.log('    ' + artifact.partitions.map(({ partition, files }) => `${partition} ${files}`).join(', '));
    for (const output of artifact.outputs ?? []) console.log(`    ${output}`);
    if (artifact.completionMarker) console.log(`    ${artifact.completionMarker.path}: ${artifact.completionMarker.present ? 'present' : 'missing'}`);
  }
}

export interface NewChangeOptions {
  description?: string;
}

export async function newChangeCommand(name: string | undefined, options: NewChangeOptions): Promise<void> {
  if (!name) {
    throw new CliError('ARGUMENT_INVALID', 'Missing required argument <name>');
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
    .option('--details', 'List every Semantic Delta file')
    .option('--json', 'Output as JSON')
    .action(statusCommand);

  const newCmd = program.command('new').description('Create new items (experimental)');

  newCmd
    .command('change <name>')
    .description('Create a new change directory (experimental)')
    .option('--description <text>', 'Description to add to README.md')
    .action(newChangeCommand);
}
