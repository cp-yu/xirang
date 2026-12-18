import { readChangeTasks } from '../core/change-plan.js';
import path from 'node:path';
import {
  validateTaskStructure,
  type TaskStructureIssue, type TaskStructureValidation,
} from '../core/parsers/task-structure.js';
import { diagnostic, reportDiagnostic } from './output.js';

export interface TaskProgress {
  total: number;
  completed: number;
  skipped: number;
  remaining: number;
}

export function taskProgress(tasks: TaskStructureValidation['goals']): TaskProgress {
  const progress = { total: tasks.length, completed: 0, skipped: 0, remaining: 0 };
  for (const task of tasks) progress[task.state === 'pending' ? 'remaining' : task.state]++;
  return progress;
}

export function reportTaskIssue(change: string, issue: TaskStructureIssue, json: boolean): void {
  reportDiagnostic({ ...issue, change, path: 'tasks.md' }, json);
}

export interface ChangeTaskProgress extends TaskProgress {
  checklist: 'missing' | 'invalid' | 'valid';
  requiredCorrections: TaskProgress;
}

export async function getTaskProgressForChange(changesDir: string, changeName: string, json = false): Promise<ChangeTaskProgress> {
  const dir = path.join(changesDir, changeName);
  const empty = { ...taskProgress([]), requiredCorrections: taskProgress([]) };
  try {
    const content = await readChangeTasks(dir);
    if (content === undefined) return { ...empty, checklist: 'missing' };
    const tasks = validateTaskStructure(content);
    for (const issue of tasks.issues) reportTaskIssue(changeName, issue, json);
    return {
      ...taskProgress(tasks.goals), requiredCorrections: taskProgress(tasks.requiredCorrections),
      checklist: tasks.valid ? 'valid' : 'invalid',
    };
  } catch (error) {
    diagnostic(`${changeName}: tasks.md: ${(error as Error).message}`, 'UNREADABLE_TASKS', json);
    return { ...empty, checklist: 'invalid' };
  }
}

export function formatTaskStatus(progress: ChangeTaskProgress): string {
  if (progress.checklist === 'invalid') return 'Invalid tasks';
  if (progress.checklist === 'missing') return 'No tasks';
  if (progress.total === 0) return 'No goals';
  if (progress.completed === progress.total) return '✓ Complete';
  const counts = `${progress.completed}/${progress.total} goals`;
  if (!progress.skipped) return counts;
  return `${counts}, ${progress.skipped} skipped${progress.remaining ? '' : ' (resolved)'}`;
}
