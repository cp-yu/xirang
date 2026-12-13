import { formatArtifactRepair, formatSourceLocation, repairSuffix, type ArtifactRepair, type LocatedIssue } from '../core/artifact-repair.js';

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
  const line = issue.location ? ':' + formatSourceLocation(issue.location) : issue.line === undefined ? '' : ':' + issue.line;
  const source = issue.source ? issue.source + ':' : '';
  const location = issue.path ? source + issue.path + line + ': ' : '';
  return location + issue.code + ': ' + issue.message;
}

export function formatLocatedIssue(issue: LocatedIssue): string {
  return issueMessage(issue) + repairSuffix(issue);
}

export function reportIssue(issue: LocatedIssue, json = jsonOutput, context?: string): void {
  const message = (context ? context + ': ' : '') + issueMessage(issue);
  if (json && (issue.repair || issue.location || issue.source)) {
    const { code, source, path, line, location, repair } = issue;
    console.error(JSON.stringify({ code, message, source, path, line, location, repair }));
  } else diagnostic(message, issue.code, json, issue.repair);
}
