import path from 'node:path';
import { readFile, lstat, stat } from 'node:fs/promises';
import {
  loadChangeContext, formatChangeStatus, resolveArtifactOutputs,
  type ChangeStatus,
} from '../../core/artifact-graph/index.js';
import { FileSystemUtils } from '../../utils/file-system.js';
import { reportTaskIssue, taskProgress, type TaskProgress } from '../../utils/task-progress.js';
import { validateTaskStructure, type TaskStructureIssue } from '../../core/parsers/task-structure.js';
import { listBoundRecords } from '../../core/record/workspace.js';
import { readQualityCompletion } from '../../core/quality/state.js';
import { validateChangeExists, getAvailableChanges, getStatusIndicator } from './shared.js';

export interface StatusOptions { change?: string; json?: boolean; quality?: boolean; records?: boolean }
export interface WorkflowStatus extends ChangeStatus {
  applyRequires: string[];
  artifacts: Array<ChangeStatus['artifacts'][number] & {
    outputs?: string[];
    completionMarker?: { path: string; present: boolean };
  }>;
  state: 'blocked' | 'ready' | 'needs_review' | 'needs_optimize' | 'all_done';
  goals: TaskProgress;
  requiredCorrections: TaskProgress;
  records?: { filename: string }[];
  gaps: Array<{ path: string; message: string }>;
}

const APPLY_REQUIRED_ARTIFACT = 'tasks';
const GOAL_TRACKING_FILE = 'tasks.md';

export async function loadWorkflowStatus(
  projectRoot: string, changeName: string, includeQuality = true, includeRecords = true,
  onTaskIssue?: (issue: TaskStructureIssue) => void,
): Promise<WorkflowStatus> {
  const context = loadChangeContext(projectRoot, changeName);
  const { artifacts, ...status } = formatChangeStatus(context);
  const result: WorkflowStatus = {
    ...status, applyRequires: [APPLY_REQUIRED_ARTIFACT], artifacts, state: 'ready',
    goals: taskProgress([]), requiredCorrections: taskProgress([]), gaps: [],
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
    if (result.applyRequires.includes(artifact.id) && artifact.status !== 'done') {
      result.gaps.push({ path: artifact.outputPath, message: `Missing required artifact: ${artifact.id}` });
    }
  }
  const trackingPath = path.join(context.changeDir, GOAL_TRACKING_FILE);
  let tracking: string | undefined;
  try {
    if ((await stat(trackingPath)).isFile()) tracking = await readFile(trackingPath, 'utf8');
    else result.gaps.push({ path: GOAL_TRACKING_FILE, message: 'Tracking path must be a regular file' });
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    const message = code === 'ENOENT' ? 'Tracking file is missing' : `Cannot read tracking file (${code ?? String(error)})`;
    result.gaps.push({ path: GOAL_TRACKING_FILE, message });
  }
  if (tracking !== undefined) {
    const validation = validateTaskStructure(tracking);
    for (const issue of validation.issues) {
      result.gaps.push({ path: GOAL_TRACKING_FILE, message: `Line ${issue.line}: ${issue.message}` });
      onTaskIssue?.(issue);
    }
    result.goals = taskProgress(validation.goals);
    result.requiredCorrections = taskProgress(validation.requiredCorrections);
  }
  if (result.gaps.length) result.state = 'blocked';
  else if (includeQuality && !result.goals.remaining && !result.requiredCorrections.remaining) {
    const quality = await readQualityCompletion(context.changeDir, projectRoot);
    result.state = quality.status;
    result.gaps.push(...quality.gaps.map(message => ({ path: '.quality.json', message })));
    if (quality.diagnostic) result.gaps.push({ path: '.quality.json', message: quality.diagnostic });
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
    console.log(options.json ? JSON.stringify({ changes: [] }) : 'No active changes.');
    return;
  }
  const name = await validateChangeExists(options.change, projectRoot, { activeOnly: true });
  const status = await loadWorkflowStatus(projectRoot, name, options.quality, options.records,
    issue => reportTaskIssue(name, issue, !!options.json));
  if (options.json) console.log(JSON.stringify(status));
  else printStatusText(status);
}

export function printStatusText(status: WorkflowStatus): void {
  const complete = status.artifacts.filter(a => a.status === 'done').length;
  console.log(`${status.changeName} (${status.schemaName}): ${status.state}`);
  console.log(`${complete}/${status.artifacts.length} artifacts complete`);
  for (const [name, group] of [['Goals', status.goals], ['Required Corrections', status.requiredCorrections]] as const) {
    console.log(`${name}: ${group.total} total, ${group.completed} completed, ${group.skipped} skipped, ${group.remaining} remaining`);
  }
  for (const artifact of status.artifacts) {
    console.log(`${getStatusIndicator(artifact.status)} ${artifact.id}: ${artifact.outputPath}${artifact.missingDeps?.length ? ` (requires: ${artifact.missingDeps.join(', ')})` : ''}`);
    for (const output of artifact.outputs ?? []) console.log(`  ${output}`);
    if (artifact.completionMarker) console.log(`  ${artifact.completionMarker.path}: ${artifact.completionMarker.present ? 'present' : 'missing'}`);
  }
  for (const record of status.records ?? []) console.log(`Record ${record.filename}`);
  for (const gap of status.gaps) console.log(`${gap.path}: ${gap.message}`);
}
