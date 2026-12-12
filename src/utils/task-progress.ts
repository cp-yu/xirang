import { readChangeTasks } from '../core/change-plan.js';
import path from 'node:path';
import {
  formatTaskIssue, validateTaskStructure,
  type TaskStructureIssue, type TaskStructureValidation,
} from '../core/parsers/task-structure.js';
import { diagnostic } from './output.js';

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
  if (json) {
    const { code, line, message, repair } = issue;
    console.error(JSON.stringify({ code, change, path: 'tasks.md', line, message, repair }));
  } else console.error(`${change}: ${formatTaskIssue(issue)}`);
}

export async function getTaskProgressForChange(changesDir: string, changeName: string, json = false) {
  let content: string | undefined;
  try {
    content = await readChangeTasks(path.join(changesDir, changeName));
  } catch (error) {
    diagnostic(`${changeName}: tasks.md: ${(error as Error).message}`, 'UNREADABLE_TASKS', json);
    return { ...taskProgress([]), valid: false };
  }
  if (content === undefined) return { ...taskProgress([]), valid: true };
  const tasks = validateTaskStructure(content);
  for (const issue of tasks.issues) reportTaskIssue(changeName, issue, json);
  return { ...taskProgress(tasks.goals), valid: tasks.valid };
}

export function formatTaskStatus(progress: TaskProgress & { valid: boolean }): string {
  if (!progress.valid) return 'Invalid tasks';
  if (progress.total === 0) return 'No tasks';
  if (progress.completed === progress.total) return '✓ Complete';
  const counts = `${progress.completed}/${progress.total} goals`;
  if (!progress.skipped) return counts;
  return `${counts}, ${progress.skipped} skipped${progress.remaining ? '' : ' (resolved)'}`;
}
