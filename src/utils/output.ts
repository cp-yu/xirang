import { AsyncLocalStorage } from 'node:async_hooks';
import { stringify } from 'yaml';
import { relationshipFromIdentity, relationshipLabel } from '../core/model/types.js';
import { formatArtifactRepair, formatSourceLocation, repairSuffix, type ArtifactRepair, type LocatedIssue } from '../core/artifact-repair.js';
import { diagnosticRegistry, diagnosticRule } from './diagnostic-registry.js';
export { askConfig } from './diagnostic-registry.js';

interface Scope { kind: string; ref: string; file?: string; line?: number }
interface Issue {
  message: string;
  code: string;
  level?: string;
  severity?: string;
  scope?: Scope;
  suggestion?: string;
  repair?: ArtifactRepair;
  fix?: string;
  path?: string;
  line?: number;
  location?: LocatedIssue['location'];
  source?: string;
  id?: string;
  type?: string;
  change?: string;
  identity?: string;
  affects?: readonly string[];
  cause?: string;
  candidates?: readonly string[];
}

interface GuidanceSection { source: string; kind: 'extension' | 'inline'; content: string }
interface Invocation {
  json: boolean;
  stream: boolean;
  command: string;
  repairs: Set<string>;
  exitCode: number;
  data?: unknown;
  diagnostics: ReturnType<typeof normalize>[];
  guidance: { point: string; sections: readonly GuidanceSection[] }[];
}

const output = new AsyncLocalStorage<Invocation>();

export function isJsonOutput(): boolean {
  return output.getStore()?.json ?? false;
}

export function setExitCode(code: number): void {
  const current = output.getStore();
  if (current) current.exitCode = code;
  else process.exitCode = code;
}

/** A service streams its address and subsequent events; a command completes once. */
export function startStreaming(): void {
  const current = output.getStore();
  if (current) current.stream = true;
}

export function addGuidance(point: string, sections: readonly GuidanceSection[]): void {
  if (sections.length) output.getStore()?.guidance.push({ point, sections });
}

export async function withOutput(json: boolean, action: () => Promise<void>, command = 'xirang'): Promise<void> {
  const current: Invocation = { json, command, repairs: new Set(), stream: false, diagnostics: [], guidance: [], exitCode: 0 };
  await output.run(current, action);
  process.exitCode = current.exitCode;
  if (current.stream) return;
  const { exitCode, data, diagnostics, guidance } = current;
  const success = exitCode === 0;
  if (json) {
    let encoded: string;
    try {
      encoded = JSON.stringify({ success, data, diagnostics: diagnostics.length ? diagnostics : undefined,
        guidance: success && guidance.length ? guidance : undefined });
    } catch {
      process.exitCode = exitCode || 1;
      const failure = normalize({ code: 'INTERNAL_ERROR', message: 'Could not encode the command result as JSON.' }, current);
      encoded = JSON.stringify({ success: false, diagnostics: [failure] });
    }
    console.log(encoded);
    return;
  }
  for (const level of new Set(diagnostics.filter(d => d.affects?.length).map(d => d.level))) {
    const affected = diagnostics.filter(d => d.level === level && d.affects?.length);
    const paths = new Set(affected.flatMap(d => d.affects));
    console.log(`# ${affected.length} ${level}${affected.length === 1 ? ' affects' : 's affect'} ${[...paths].join(', ')} (see stderr)`);
  }
  if (success) for (const { point, sections } of guidance) {
    console.log(`--- Additional guidance: ${point} (not part of the command result) ---`);
    for (const section of sections) console.log(`**Additional guidance from \`${section.source}\`:**\n\n${section.content}`);
  }
}

/** Supply structured data, or display it directly for commands with no separate text formatter. */
export function resultData(data: unknown): void {
  const current = output.getStore();
  if (current?.json && !current.stream) current.data = data;
  else if (current) console.log(stringify(data, { aliasDuplicateObjects: false, lineWidth: 0 }).trimEnd());
  else console.log(JSON.stringify(data));
}

export function describeError(error: unknown): string {
  if (error instanceof AggregateError) return [error.message, ...error.errors.map(describeError)].join('\n');
  return error instanceof Error ? error.message : String(error);
}

function normalize(issue: Issue, current: Invocation) {
  const { path, line, type, id, change, severity, fix, identity, source, ...rest } = issue;
  const registered = diagnosticRule(issue.code);
  const rule = registered ?? diagnosticRegistry.INTERNAL_ERROR;
  const code = registered ? issue.code : 'INTERNAL_ERROR';
  const level = (issue.level ?? severity)?.toLowerCase() ?? rule.level;
  const suggestion = issue.suggestion || fix || (level !== 'info' ? rule.suggestion : undefined);
  const relationship = identity?.includes('\0') ? relationshipFromIdentity(identity) : undefined;
  const object = relationship ? { relationship } : { identity };
  const scope = issue.scope ?? {
    kind: type ?? (change ? 'change' : source ?? (identity ? 'model' : path ? 'file' : 'command')),
    ref: id ?? change ?? (relationship ? relationshipLabel(relationship) : identity) ?? (path || current.command),
    file: path || undefined, line: issue.location?.line ?? line,
  };
  const repair: Partial<ArtifactRepair> | undefined = issue.repair && { ...issue.repair };
  if (repair) for (const key of ['templatePath', 'agentPrompt'] as const) {
    const value = repair[key];
    if (!value) continue;
    if (current.repairs.has(value)) delete repair[key];
    else current.repairs.add(value);
  }
  return { ...rest, ...object, code, level, scope, repair: repair && Object.keys(repair).length ? repair : undefined, source: source !== scope.kind ? source : undefined, suggestion };
}

export function reportDiagnostic<T extends Issue>(issue: T, json = isJsonOutput(), text?: string): void {
  const current = output.getStore();
  if (current?.stream || !current) {
    console.error(json ? JSON.stringify(issue) : [text ?? issue.message, issue.suggestion, issue.repair && formatArtifactRepair(issue.repair)].filter(Boolean).join('\n'));
    return;
  }
  const item = normalize(issue, current);
  current.diagnostics.push(item);
  if (current.json) return;
  const { code, level, scope, suggestion, repair } = item;
  const position = issue.location ? formatSourceLocation(issue.location) : scope.line;
  const location = [issue.source, scope.file, position].filter(Boolean).join(':');
  const label = [scope.kind !== 'command' && scope.ref !== scope.file && scope.ref, location].filter(Boolean).join(' ');
  const message = text ?? `${level}[${code}] ${label ? label + ': ' : ''}${issue.message}`;
  console.error([message, suggestion, repair && formatArtifactRepair(repair)].filter(Boolean).join('\n'));
}

/** Discovery, ownership checks and rendering can inspect the same file within one invocation. */
export function reportFileWarningOnce(issue: LocatedIssue): void {
  if (output.getStore()?.diagnostics.some(item => item.code === issue.code && item.scope.file === issue.path
    && item.location?.offset === issue.location?.offset && item.message === issue.message)) return;
  reportDiagnostic({ ...issue, level: 'warning' });
}

export function diagnostic(message: string, code: string, json = isJsonOutput(), repair?: ArtifactRepair): void {
  reportDiagnostic({ code, message, repair }, json, message);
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

export function reportIssue(issue: LocatedIssue & { level?: string }, json = isJsonOutput(), context?: string): void {
  reportDiagnostic({ ...issue, ...(context && { id: context }) }, json, (context ? context + ': ' : '') + issueMessage(issue));
}
