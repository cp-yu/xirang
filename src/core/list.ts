import { assertChangesRoot, changeTitle, projectChangePlan } from './change-plan.js';
import { promises as fs } from 'fs';
import path from 'path';
import { parseSemanticDeltaFiles } from './model/delta.js';
import { readDeltaFiles } from './model/parser.js';
import type { ModelDiagnostic } from './model/types.js';
import { XIRANG_DIR_NAME } from './config.js';
import { readListQuality } from './quality/engine.js';
import { formatTaskStatus, getTaskProgressForChange, type TaskProgress } from '../utils/task-progress.js';
import { reportIssue } from '../utils/output.js';

interface ChangeInfo {
  name: string;
  title: string;
  deltaCount: number;
  progress: TaskProgress & { valid: boolean };
  lastModified: Date;
  qualityStatus?: 'clean' | 'dirty' | 'MISSING';
  qualityClarification?: { commit: string; basedOn: string };
}

interface ListOptions {
  sort?: 'recent' | 'name';
  json?: boolean;
  long?: boolean;
}

async function readQualityStatus(
  changeDir: string,
  projectRoot: string
): Promise<Pick<ChangeInfo, 'qualityStatus' | 'qualityClarification'>> {
  const { qualityStatus, clarification } = await readListQuality(changeDir, projectRoot);
  return {
    qualityStatus,
    ...(clarification ? { qualityClarification: { commit: clarification.commit, basedOn: clarification.basedOn } } : {}),
  };
}

async function getLastModified(dirPath: string): Promise<Date> {
  let latest: Date | null = null;

  async function walk(dir: string): Promise<void> {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else {
        const stat = await fs.lstat(fullPath);
        if (latest === null || stat.mtime > latest) latest = stat.mtime;
      }
    }
  }

  await walk(dirPath);
  if (latest === null) return (await fs.stat(dirPath)).mtime;
  return latest;
}

function formatRelativeTime(date: Date): string {
  const diffMins = Math.floor((Date.now() - date.getTime()) / 60_000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 30) return date.toLocaleDateString();
  if (diffDays > 0) return `${diffDays}d ago`;
  if (diffHours > 0) return `${diffHours}h ago`;
  if (diffMins > 0) return `${diffMins}m ago`;
  return 'just now';
}

export class ListCommand {
  async execute(targetPath: string = '.', options: ListOptions = {}): Promise<void> {
    const { sort = 'recent', json = false, long = false } = options;
    const changesDir = path.join(targetPath, XIRANG_DIR_NAME, 'changes');

    assertChangesRoot(changesDir);
    try {
      await fs.access(changesDir);
    } catch {
      throw new Error("No Xirang changes directory found. Run 'xirang setup' first.");
    }

    const entries = await fs.readdir(changesDir, { withFileTypes: true });
    const changeDirs = entries
      .filter(entry => entry.isDirectory() && entry.name !== 'archive' && !entry.name.startsWith('.'))
      .map(entry => entry.name);

    if (changeDirs.length === 0) {
      console.log(json ? JSON.stringify({ changes: [] }) : 'No active changes found.');
      return;
    }

    const changes: ChangeInfo[] = [];

    for (const changeDir of changeDirs) {
      const progress = await getTaskProgressForChange(changesDir, changeDir, json);
      const changePath = path.join(changesDir, changeDir);
      const lastModified = await getLastModified(changePath);
      const quality = json ? await readQualityStatus(changePath, targetPath) : undefined;
      let title = changeDir;
      let deltaCount = 0;

      if (json || long) {
        const plan = await projectChangePlan(changePath, ['proposal.md']);
        title = changeTitle(plan.plans[0]?.content ?? '', changeDir);
        const diagnostics: ModelDiagnostic[] = [];
        const files = await readDeltaFiles(changePath, diagnostics);
        const parsed = parseSemanticDeltaFiles(files, undefined, issue => diagnostics.push(issue));
        deltaCount = parsed.delta.entries.length;
        for (const issue of plan.diagnostics) reportIssue(issue, json, changeDir);
        for (const issue of [...diagnostics, ...parsed.diagnostics]) {
          if (issue.level === 'WARNING' || issue.repair) reportIssue({ ...issue, source: 'delta' }, json, changeDir);
        }
      }

      changes.push({
        name: changeDir,
        title,
        deltaCount,
        progress,
        lastModified,
        ...quality,
      });
    }

    if (sort === 'recent') {
      changes.sort((a, b) => b.lastModified.getTime() - a.lastModified.getTime() || a.name.localeCompare(b.name));
    } else {
      changes.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (json) {
      const jsonOutput = changes.map(change => ({
        name: change.name,
        title: change.title,
        deltaCount: change.deltaCount,
        completedTasks: change.progress.completed,
        skippedTasks: change.progress.skipped,
        totalTasks: change.progress.total,
        lastModified: change.lastModified.toISOString(),
        status: !change.progress.valid ? 'invalid-tasks'
          : !change.progress.total ? 'no-goals'
          : change.progress.remaining ? 'in-progress'
          : change.progress.skipped ? 'resolved' : 'complete',
        qualityStatus: change.qualityStatus ?? 'MISSING',
        ...(change.qualityClarification ? { qualityClarification: change.qualityClarification } : {}),
      }));
      console.log(JSON.stringify({ changes: jsonOutput }));
      return;
    }

    if (long) {
      for (const change of changes) {
        const { progress } = change;
        const tasks = progress.valid && progress.total && !progress.skipped
          ? `goals ${progress.completed}/${progress.total}` : formatTaskStatus(progress);
        console.log(`${change.name}: ${change.title} [deltas ${change.deltaCount}] [${tasks}]`);
      }
      return;
    }

    console.log('Changes:');
    const nameWidth = Math.max(...changes.map(change => change.name.length));
    for (const change of changes) {
      const status = formatTaskStatus(change.progress);
      console.log(`  ${change.name.padEnd(nameWidth)}     ${status.padEnd(12)}  ${formatRelativeTime(change.lastModified)}`);
    }
  }
}
