import { posix } from 'node:path';
import { RECORDS_DIRECTORY } from '../record/paths.js';
import { XIRANG_DIR_NAME } from '../config.js';
import type { SemanticModel } from '../model/types.js';
import { parseDecisionRecord, RecordDocumentError } from '../record/document.js';
import { recordTargetIssues } from '../record/structure.js';
import { listBoundRecords } from '../record/workspace.js';
import type { ValidationIssue } from './types.js';

/** Check bound record claims against a complete target, never against a partial preview. */
export async function validateChangeRecords(projectRoot: string, change: string, target: SemanticModel) {
  const recordsPath = posix.join(XIRANG_DIR_NAME, RECORDS_DIRECTORY);
  const issues: ValidationIssue[] = [];
  const unreadable = (message: string, filename?: string) => {
    issues.push({ level: 'error', code: 'RECORD_UNREADABLE', message,
      path: filename ? posix.join(recordsPath, filename) : recordsPath });
  };
  const bound = await listBoundRecords(projectRoot, change, ({ message, repair, scope }) => {
    issues.push({ level: 'error', code: 'RECORD_UNREADABLE', message, repair, path: scope.file, line: scope.line });
  }, unreadable).catch((error: Error) => {
    unreadable(error.message);
    return [];
  });
  for (const { filename, bytes } of bound) {
    const path = posix.join(recordsPath, filename);
    try {
      const { payload } = parseDecisionRecord(bytes, path);
      for (const message of recordTargetIssues(payload.structure, target)) {
        issues.push({ level: 'error', path, code: 'RECORD_STRUCTURE_MISMATCH', message });
      }
    } catch (error) {
      if (!(error instanceof RecordDocumentError)) throw error;
      issues.push({ level: 'error', path, code: 'RECORD_INVALID', message: error.message, repair: error.repair, line: error.line });
    }
  }
  return { checked: bound.length > 0 || issues.length > 0, issues };
}
