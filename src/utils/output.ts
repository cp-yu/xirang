import { formatArtifactRepair, repairSuffix, type ArtifactRepair, type LocatedIssue } from '../core/artifact-repair.js';

let jsonOutput = false;

export function setJsonOutput(enabled: boolean): void {
  jsonOutput = enabled;
}

export function describeError(error: unknown): string {
  if (error instanceof AggregateError) return [error.message, ...error.errors.map(describeError)].join('\n');
  return error instanceof Error ? error.message : String(error);
}

export function diagnostic(message: string, code = 'COMMAND_ERROR', json = jsonOutput, repair?: ArtifactRepair): void {
  if (json) console.error(JSON.stringify({ code, message, repair }));
  else console.error(repair ? `${message}\n${formatArtifactRepair(repair)}` : message);
}

export function issueMessage(issue: LocatedIssue): string {
  const line = issue.line === undefined ? '' : ':' + issue.line;
  const location = issue.path ? issue.path + line + ': ' : '';
  return location + issue.code + ': ' + issue.message;
}

export function formatLocatedIssue(issue: LocatedIssue & { location?: { line: number } }): string {
  return issueMessage({ ...issue, line: issue.line ?? issue.location?.line }) + repairSuffix(issue);
}

export function reportIssue(issue: LocatedIssue, json = jsonOutput, context?: string): void {
  const message = (context ? context + ': ' : '') + issueMessage(issue);
  if (json && issue.repair) {
    const { code, path, line, repair } = issue;
    console.error(JSON.stringify({ code, message, path, line, repair }));
  } else diagnostic(message, issue.code, json, issue.repair);
}
