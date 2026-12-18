import { readChangeTasks } from '../core/change-plan.js';
import path from 'node:path';
import {
  validateTaskStructure,
  type TaskStructureIssue, type TaskStructureValidation,
} from '../core/parsers/task-structure.js';
import { reportDiagnostic } from './output.js';

export interface TaskProgress {
  total: number;
  /** Checked [x] items. */
  done: number;
  /** Disposed [-] items; they count in `total`. */
  skipped: number;
  /** Unchecked [ ] items. */
  pending: number;
  pendingIds: string[];
}

type Tasks = TaskStructureValidation['goals'];

export function taskProgress(tasks: Tasks): TaskProgress {
  const progress: TaskProgress = { total: tasks.length, done: 0, skipped: 0, pending: 0, pendingIds: [] };
  for (const task of tasks) {
    if (task.state === 'pending') {
      progress.pending++;
      progress.pendingIds.push(task.id);
    } else progress[task.state === 'completed' ? 'done' : 'skipped']++;
  }
  return progress;
}

export type ImplementationStatus = 'not-started' | 'in-progress' | 'resolved' | 'complete' | 'invalid';

export interface ChangeTaskProgress {
  checklist: 'missing' | 'invalid' | 'valid';
  goals: TaskProgress;
  corrections: TaskProgress;
  /** Every disposed Goal and Required Correction with its stated reason. */
  skipped: Array<{ id: string; reason: string }>;
}

/** An invalid checklist yields no counts: a partial parse would misstate the work left. */
export function changeTaskProgress(checklist: ChangeTaskProgress['checklist'], tasks?: TaskStructureValidation): ChangeTaskProgress {
  if (checklist !== 'valid' || !tasks) {
    return { checklist, goals: taskProgress([]), corrections: taskProgress([]), skipped: [] };
  }
  return {
    checklist,
    goals: taskProgress(tasks.goals),
    corrections: taskProgress(tasks.requiredCorrections),
    skipped: [...tasks.goals, ...tasks.requiredCorrections]
      .filter(task => task.state === 'skipped').map(task => ({ id: task.id, reason: task.skip ?? '' })),
  };
}

/** One status for Goals and Required Corrections together; `status`, `list` and `archive --abandon` all derive from it. */
export function implementationStatus({ checklist, goals, corrections }: ChangeTaskProgress): ImplementationStatus {
  if (checklist === 'invalid') return 'invalid';
  if (checklist === 'missing') return 'not-started';
  const pending = goals.pending + corrections.pending;
  if (pending) return goals.total && pending === goals.total + corrections.total ? 'not-started' : 'in-progress';
  return goals.skipped + corrections.skipped ? 'resolved' : 'complete';
}

/** `list` refines the shared status for a Change that has no tasks file or no Goals. */
export type ListedStatus = ImplementationStatus | 'no-tasks' | 'no-goals';

export function listedStatus(progress: ChangeTaskProgress): ListedStatus {
  if (progress.checklist === 'missing') return 'no-tasks';
  if (progress.checklist === 'valid' && progress.goals.total === 0 && progress.corrections.pending === 0) return 'no-goals';
  return implementationStatus(progress);
}

export interface TaskReading {
  progress: ChangeTaskProgress;
  issues: TaskStructureIssue[];
  /** Set when tasks.md exists but could not be read. */
  unreadable?: { message: string };
}

/** Reads and summarizes tasks.md without reporting; callers choose how a problem is surfaced. */
export async function readTaskProgress(changeDir: string): Promise<TaskReading> {
  let content: Buffer | undefined;
  try {
    content = await readChangeTasks(changeDir);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    return { progress: changeTaskProgress('invalid'), issues: [], unreadable: { message: `Cannot read tasks.md: ${detail}` } };
  }
  if (content === undefined) return { progress: changeTaskProgress('missing'), issues: [] };
  const tasks = validateTaskStructure(content);
  return { progress: changeTaskProgress(tasks.valid ? 'valid' : 'invalid', tasks), issues: tasks.issues };
}

export async function getTaskProgressForChange(changesDir: string, changeName: string, json = false): Promise<ChangeTaskProgress> {
  const { progress, issues, unreadable } = await readTaskProgress(path.join(changesDir, changeName));
  for (const issue of issues) {
    reportDiagnostic({
      code: issue.code, level: 'warning', message: issue.message, repair: issue.repair,
      scope: { kind: 'change', ref: changeName, file: 'tasks.md', line: issue.line },
      ...(issue.identity && { identity: issue.identity }),
    }, json);
  }
  if (unreadable) {
    reportDiagnostic({
      code: 'UNREADABLE_TASKS', level: 'warning', message: unreadable.message,
      scope: { kind: 'change', ref: changeName, file: 'tasks.md' },
    }, json);
  }
  return progress;
}

function group(label: string, { total, done, skipped, pending, pendingIds }: TaskProgress): string {
  return `${label} ${done}/${total}${skipped ? `, ${skipped} skipped` : ''}${pending ? `, ${pending} pending (${pendingIds.join(' ')})` : ''}`;
}

/** Counts of each group that has items, with the ids of what is still pending. */
export function formatTaskCounts({ goals, corrections }: ChangeTaskProgress): string {
  return [goals.total && group('goals', goals), corrections.total && group('corrections', corrections)]
    .filter(Boolean).join('; ');
}

/** One line for pickers and tables: the status followed by its counts. */
export function formatTaskStatus(progress: ChangeTaskProgress): string {
  const counts = formatTaskCounts(progress);
  return [listedStatus(progress), counts].filter(Boolean).join('  ');
}
