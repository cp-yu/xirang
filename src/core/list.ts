import { assertChangesRoot, changeTitle, projectChangePlan } from './change-plan.js';
import { promises as fs } from 'fs';
import path from 'path';
import { XIRANG_DIR_NAME } from './config.js';
import { compileChange, readCurrentSemanticModel } from './change-compiler.js';
import { changeObjects } from './change-diff-renderer.js';
import type { ParsedModel } from './model/parser.js';
import { loadQualityRecord, QualityEngineError } from './quality/engine.js';
import {
  formatTaskStatus, getTaskProgressForChange, listedStatus, type ChangeTaskProgress, type ListedStatus, type TaskProgress,
} from '../utils/task-progress.js';
import { CliError } from '../utils/diagnostic-registry.js';
import { reportIssue, resultData } from '../utils/output.js';

interface ChangeInfo {
  name: string;
  title: string;
  valid: boolean;
  /** Object-level count from the compiled Change; null when it does not compile. */
  changedObjects: number | null;
  progress: ChangeTaskProgress;
  lastModified: Date;
  quality: 'absent' | 'present';
}

interface ListedChange {
  name: string;
  title: string;
  valid: boolean;
  status: ListedStatus;
  goals: TaskProgress;
  corrections: TaskProgress;
  changedObjects: number | null;
  quality: 'absent' | 'present';
  lastModified: string;
}

interface ListOptions {
  sort?: 'recent' | 'name';
  json?: boolean;
  long?: boolean;
}

async function readQualityStatus(changeDir: string): Promise<ChangeInfo['quality']> {
  try { return await loadQualityRecord(changeDir) ? 'present' : 'absent'; }
  catch (cause) {
    if (cause instanceof QualityEngineError) {
      throw Object.assign(cause, { scope: { kind: 'change', ref: path.basename(changeDir), file: cause.diagnostics[0]?.path } });
    }
    throw cause;
  }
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

function listedChange(change: ChangeInfo): ListedChange {
  return {
    name: change.name, title: change.title, valid: change.valid, status: listedStatus(change.progress),
    goals: change.progress.goals, corrections: change.progress.corrections,
    changedObjects: change.changedObjects, quality: change.quality, lastModified: change.lastModified.toISOString(),
  };
}

export class ListCommand {
  async execute(targetPath: string = '.', options: ListOptions = {}): Promise<void> {
    const { sort = 'recent', json = false, long = false } = options;
    const changesDir = path.join(targetPath, XIRANG_DIR_NAME, 'changes');

    assertChangesRoot(changesDir);
    try {
      await fs.access(changesDir);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
      throw new CliError('WORKSPACE_MISSING', "No Xirang changes directory found. Run 'xirang setup' first.");
    }

    const entries = await fs.readdir(changesDir, { withFileTypes: true });
    const changeDirs = entries
      .filter(entry => entry.isDirectory() && entry.name !== 'archive' && !entry.name.startsWith('.'))
      .map(entry => entry.name);

    if (changeDirs.length === 0) {
      if (json) resultData({ changes: [] });
      else console.log('No active changes found.');
      return;
    }

    const changes: ChangeInfo[] = [];
    let currentModel: ParsedModel | undefined;

    for (const changeDir of changeDirs) {
      const progress = await getTaskProgressForChange(changesDir, changeDir, json);
      const changePath = path.join(changesDir, changeDir);
      const lastModified = await getLastModified(changePath);
      const quality = json ? await readQualityStatus(changePath) : 'absent';
      let title = changeDir;
      let valid = true;
      let changedObjects: number | null = null;

      if (json || long) {
        const plan = await projectChangePlan(changePath, ['proposal.md']);
        title = changeTitle(plan.plans[0]?.content ?? '', changeDir);
        currentModel ??= await readCurrentSemanticModel(targetPath);
        const compiled = await compileChange(targetPath, changeDir, { base: currentModel, plan });
        valid = compiled.valid;
        if (compiled.valid) changedObjects = changeObjects(compiled.diff).length;
        for (const issue of compiled.diagnostics) {
          const diagnostic = { ...issue, change: changeDir, level: 'warning' as const, ...(issue.level === 'error' && { affects: ['changes'] }) };
          reportIssue(diagnostic, json, changeDir);
        }
      }

      changes.push({ name: changeDir, title, valid, changedObjects, progress, lastModified, quality });
    }

    if (sort === 'recent') {
      changes.sort((a, b) => b.lastModified.getTime() - a.lastModified.getTime() || a.name.localeCompare(b.name));
    } else {
      changes.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (json) {
      resultData({ changes: changes.map(listedChange) });
      return;
    }

    if (long) {
      for (const change of changes) {
        const heading = change.title === change.name ? change.name : `${change.name}: ${change.title}`;
        const objects = `changedObjects ${change.valid ? change.changedObjects : 'unavailable'}`;
        console.log(`${heading} [${objects}] [${formatTaskStatus(change.progress)}]`);
      }
      return;
    }

    console.log('Changes:');
    const nameWidth = Math.max(...changes.map(change => change.name.length));
    for (const change of changes) {
      console.log(`  ${change.name.padEnd(nameWidth)}     ${formatTaskStatus(change.progress)}  ${change.lastModified.toISOString().slice(0, 10)}`);
    }
  }
}
