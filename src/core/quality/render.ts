import type { assignmentResult } from './assignment-result.js';
import type { changedFiles } from './changed-files.js';
import type { QualityStatus } from './state.js';

type Primitive = string | number | boolean | null | undefined;
const isPrimitive = (value: unknown): value is Primitive => value === null || typeof value !== 'object';
const isEmpty = (value: unknown) => Array.isArray(value) ? !value.length : !!value && typeof value === 'object' && !Object.keys(value).length;

/** Labelled lines for nested data: no JSON, one level of indentation per nesting. */
export function renderValue(value: unknown, pad = ''): string[] {
  if (Array.isArray(value)) {
    return value.flatMap(item => {
      if (isPrimitive(item)) return String(item).split('\n').map((line, index) => pad + (index ? '  ' : '- ') + line);
      const [first = '', ...rest] = renderValue(item, pad + '  ');
      return [pad + '- ' + first.slice(pad.length + 2), ...rest];
    });
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).filter(([, item]) => item !== undefined).flatMap(([key, item]) => {
      if (isEmpty(item)) return [`${pad}${key}: none`];
      if (isPrimitive(item) && !String(item).includes('\n')) return [`${pad}${key}: ${String(item)}`];
      return [`${pad}${key}:`, ...renderValue(item, pad + '  ')];
    });
  }
  return String(value).split('\n').map(line => pad + line);
}

export function renderChangedFiles({ baseCommit, head, files }: Awaited<ReturnType<typeof changedFiles>>) {
  return [
    `Changed files: ${files.length}`,
    `baseCommit: ${baseCommit}`,
    `head: ${head}`,
    ...files.flatMap(({ status, path, origin, category }) => [
      ...path.split('\n').map((line, index) => `${index === 0 ? status + ' ' : '  '}${line}`),
      `  origin: ${origin}; category: ${category}`,
    ]),
  ];
}

export function renderAssignmentResult({ operation, role, assignmentId, commit, ...details }: ReturnType<typeof assignmentResult>) {
  return [`${operation} ${role} assignment ${assignmentId} at ${commit}`, ...renderValue(details)];
}

export function renderQualityStatus({ change, record, baseline, review, opt, outstanding, gaps, assignments, ...history }: QualityStatus) {
  return [
    `Quality status for ${change}: record ${record}`,
    ...renderValue({ baseline, review, opt, outstanding, gaps, assignments, ...history }),
  ];
}
