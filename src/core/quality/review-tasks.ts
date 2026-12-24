import { cliLiteral } from '../../utils/cli-text.js';
import path from 'node:path';
import { compileChangeDelta } from '../change-compiler.js';
import { XIRANG_DIR_NAME } from '../config.js';
import { decodeSemanticFiles, parseSemanticModelFiles } from '../model/parser.js';
import { isIgnoredDeltaFile, MODEL_DIR_NAME } from '../model/paths.js';
import { PARTITIONS } from '../model/types.js';
import { formatTaskIssue, reviewTaskIssues, validateTaskStructure } from '../parsers/task-structure.js';
import { gitBytes, gitOutput } from './baseline.js';
import type { ReviewContext } from './command-schema.js';
import { fail, QualityEngineError } from './engine.js';

// Read the same object tree for tasks and both sources of Section
// identities. Neither ignored local files nor a different checkout are inputs.
async function snapshot(root: string, commit: string, change: string) {
  const modelPrefix = path.posix.join(XIRANG_DIR_NAME, MODEL_DIR_NAME);
  const delta = path.posix.join(XIRANG_DIR_NAME, 'changes', change);
  const units = [modelPrefix, delta].flatMap(dir => PARTITIONS.map(part => path.posix.join(dir, part)));
  const paths = [...units, path.posix.join(delta, 'tasks.md')];
  const tree = await gitOutput(root, ['ls-tree', '-rz', commit, '--', ...paths]);
  const entries = new Map<string, string>();
  for (const row of tree.split('\0')) {
    if (!row) continue;
    const tab = row.indexOf('\t');
    const file = row.slice(tab + 1);
    if (!/^100(?:644|755) blob /.test(row)) fail('COMMITTED_FILE_INVALID', `Path ${cliLiteral(file)} is not a regular file at commit ${cliLiteral(commit)}.`);
    const parts = file.split('/');
    if (file.startsWith(modelPrefix + '/') ? parts.slice(2).some(p => p.startsWith('.')) : isIgnoredDeltaFile(parts.at(-1)!)) continue;
    entries.set(file, row.slice(0, tab).split(' ')[2]);
  }
  const files = new Map<string, Buffer>();
  if (entries.size) {
    const bytes = await gitBytes(root, ['cat-file', '--batch'], [...entries.values()].join('\n') + '\n');
    let offset = 0;
    for (const [file, oid] of entries) {
      const end = bytes.indexOf(10, offset);
      const [id, type, length] = bytes.toString('ascii', offset, end).split(' ');
      const next = end + 1 + Number(length);
      if (id !== oid || type !== 'blob' || bytes[next] !== 10) fail('COMMITTED_FILE_INVALID', `Cannot read ${cliLiteral(file)} at commit ${cliLiteral(commit)}.`);
      files.set(file, bytes.subarray(end + 1, next));
      offset = next + 1;
    }
  }
  const partitionFiles = (prefix: string) => new Map([...files].flatMap(([file, data]) => {
    const relative = file.slice(prefix.length + 1);
    return file.startsWith(prefix + '/') && relative.includes('/') ? [[relative, data] as const] : [];
  }));
  return {
    tasks: files.get(delta + '/tasks.md'),
    async lookup() {
      const base = parseSemanticModelFiles(decodeSemanticFiles(partitionFiles(modelPrefix)));
      const deltaFiles = decodeSemanticFiles(partitionFiles(delta), undefined, 'delta');
      const compiled = await compileChangeDelta(root, change, { base, deltaFiles, plan: { plans: [], diagnostics: [] } });
      const lookup = compiled.taskSectionLookup();
      return (host: string, title: string) => lookup(host, title) === true;
    },
  };
}

export async function checkCommittedTasks({ checkoutRoot, commit, change, assignment }: Omit<ReviewContext, 'assignmentId'>) {
  const tree = await snapshot(checkoutRoot, commit, change);
  const tasksPath = path.posix.join(XIRANG_DIR_NAME, 'changes', change, 'tasks.md');
  if (!tree.tasks) fail('TASKS_MISSING', 'The committed `tasks.md` file is missing.', tasksPath);
  const hasSection = await tree.lookup();
  const structure = validateTaskStructure(tree.tasks, hasSection);
  if (!structure.valid) {
    const diagnostics = structure.issues.map(issue => ({
      code: issue.code === 'TASKS_CONTRACT_UNRESOLVED' ? 'TASKS_CONTRACT_UNRESOLVED' : 'TASKS_INVALID',
      path: tasksPath, line: issue.line, message: issue.message, repair: issue.repair,
    }));
    const unresolved = diagnostics.every(item => item.code === 'TASKS_CONTRACT_UNRESOLVED');
    throw new QualityEngineError(unresolved ? 'TASKS_CONTRACT_UNRESOLVED' : 'TASKS_INVALID',
      structure.issues.map(formatTaskIssue).join('\n'), diagnostics);
  }
  if (assignment.reviewKind !== 'early-partial') return;
  const selection = reviewTaskIssues(tree.tasks, { earlyGoals: assignment.goals, hasSection });
  if (selection.length) {
    throw new QualityEngineError('ASSIGNMENT_GOALS_INVALID', selection.join('\n'),
      selection.map(message => ({ code: 'ASSIGNMENT_GOALS_INVALID', path: tasksPath, message })));
  }
}
