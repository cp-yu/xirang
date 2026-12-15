import { AsyncLocalStorage } from 'node:async_hooks';
import { formatArtifactRepair, formatSourceLocation, repairSuffix, type ArtifactRepair, type LocatedIssue } from '../core/artifact-repair.js';

interface Issue {
  message: string;
  code?: string;
  level?: string;
  severity?: string;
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
}

interface Invocation {
  json: boolean;
  stream: boolean;
  exitCode: number;
  data?: unknown;
  diagnostics: Issue[];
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

export async function withOutput(json: boolean, action: () => Promise<void>): Promise<void> {
  const current: Invocation = { json, stream: false, diagnostics: [], exitCode: 0 };
  await output.run(current, action);
  process.exitCode = current.exitCode;
  if (json && !current.stream) {
    const { exitCode, data, diagnostics } = current;
    console.log(JSON.stringify({ success: exitCode === 0, data, diagnostics: diagnostics.length ? diagnostics : undefined }));
  }
}

/** Supply structured data, or display it directly for commands with no separate text formatter. */
export function resultData(data: unknown): void {
  const current = output.getStore();
  if (current?.json && !current.stream) current.data = data;
  else console.log(JSON.stringify(data));
}

export function describeError(error: unknown): string {
  if (error instanceof AggregateError) return [error.message, ...error.errors.map(describeError)].join('\n');
  return error instanceof Error ? error.message : String(error);
}

const infoCodes = new Set(['CONFIG_GUIDANCE', 'RESTART_REQUIRED', 'TOOL_DISCOVERY', 'ARCHIVE_PROGRESS', 'ARCHIVE_ALREADY_ARCHIVED',
  'REFERENCES_UPDATED', 'REFERENCES_RETIRED', 'TOOL_ARTIFACTS_RETIRED', 'CANCELLED', 'ARCHIVE_CANCELLED']);
const warningCodes = new Set(['GIT_CHECKOUT_REQUIRED', 'NO_CONFIGURED_TOOLS', 'EXCHANGE_OWNER_UNCERTAIN',
  'EXCHANGE_CHANGE_SIZE', 'EXCHANGE_ARCHIVE_SIZE', 'EXCHANGE_SIZE_FAILED', 'EXCHANGE_ARCHIVE_FAILED', 'EXCHANGE_ROOT', 'INVALID_RECORD_ROUTING', 'INCOMPLETE_GOALS',
  'INVALID_TASKS', 'LIKEC4_STALE_BUILD', 'LIKEC4_DIAGNOSTIC', 'QUALITY_READ_FAILED', 'UNMANAGED_FILE']);

export const askConfig = 'Ask the user how to resolve this configuration issue unless they have already decided.';

function nextStep(code: string, issue: Issue): string {
  if (issue.suggestion) return issue.suggestion;
  if (issue.fix) return issue.fix;
  if (issue.repair) return 'Use the current template to repair the artifact within your authorization, then validate again.';
  switch (code) {
    case 'MISSING_WORKSPACE': case 'SEMANTIC_MODEL_MISSING': return 'Check the project root and run xirang setup there if the workspace is not initialized.';
    case 'NO_CONFIGURED_TOOLS': return 'Run xirang setup to select tools before trying to refresh their files.';
    case 'UNMANAGED_FILE': return 'Review the preserved file with its owner before moving it or adopting managed content.';
    case 'PROMOTION_FAILED': return 'Recheck Candidate status and validate the current Candidate before requesting confirmation of its digest.';
    case 'CONFIG_KEY_NOT_FOUND': return 'Check the available keys with xirang config list.';
    case 'INVALID_CONFIG_SELECTION': return 'Check the supported project fields with xirang config.';
    case 'ENTITY_PARTITION_MISMATCH': return 'Check the declared entity and its storage partition before moving the unit.';
    case 'CONFIRMATION_REQUIRED': return 'Ask the user for approval before retrying with --yes.';
    case 'INVALID_ARGUMENT': case 'INVALID_INPUT': return 'Check the command help and supply the required arguments or input.';
    case 'DIRTY_BASELINE': return 'Ask the user whether to include the listed changes with --include-dirty or stop.';
    case 'RELEVANT_DRIFT': return 'Compare the affected model context with the confirmed record and resolve the drift before reuse.';
    case 'GLOBAL_CONFIG_WARNING': return 'Inspect the global file at xirang config path and correct it before writing settings.';
    case 'CONFIG_REFERENCE_UNREADABLE': case 'CONFIG_WARNING': return askConfig;
    case 'FILESYSTEM_WARNING': return 'Verify the path, file type and permissions before retrying.';
    case 'COMPLETION_WARNING': return 'Inspect the affected shell configuration and verify the installed script before reloading.';
    case 'EXCHANGE_CHANGE_SIZE': case 'EXCHANGE_ARCHIVE_SIZE': case 'EXCHANGE_SIZE_FAILED':
      return 'Inspect the Exchange files and retain any pending delivery or required evidence before cleanup.';
    case 'EXCHANGE_OWNER_UNCERTAIN': return 'Verify the Change identity and ownership of existing Exchange files before delegation.';
    case 'EXCHANGE_ARCHIVE_FAILED': case 'EXCHANGE_ROOT': return 'Check the original Exchange and archive location; do not repeat the formal archive.';
    case 'GIT_CHECKOUT_REQUIRED': return 'Use a Git checkout for Apply, Quality and delivery.';
    case 'INVALID_RECORD_ROUTING': return 'Check the record binding using xirang record before relying on its transfer.';
    case 'INCOMPLETE_GOALS': case 'INVALID_TASKS': return 'Check the reported tasks against the authorized scope of delivery.';
    case 'LIKEC4_STALE_BUILD': case 'LIKEC4_DIAGNOSTIC': return 'Check the renderer build and reported model sources before relying on the export.';
  }
  if (code.endsWith('_CLEANUP')) return 'Keep the operation result. Check ownership and active writers before cleaning up leftover paths.';
  if (issue.path) return 'Check the reported source and prerequisites, correct the problem within your authorization and revalidate.';
  return 'Check the command usage and reported prerequisite. Verify the current state before retrying.';
}

export function reportDiagnostic(issue: Issue, json = isJsonOutput(), text?: string): void {
  const current = output.getStore();
  const code = issue.code ?? 'COMMAND_ERROR';
  if (current?.stream || !current) {
    console.error(json ? JSON.stringify(issue) : [text ?? issue.message, issue.suggestion, issue.repair && formatArtifactRepair(issue.repair)].filter(Boolean).join('\n'));
    return;
  }
  const level = (issue.level ?? issue.severity)?.toLowerCase() ?? (infoCodes.has(code) ? 'info'
    : warningCodes.has(code) || code.endsWith('_WARNING') || code.endsWith('_CLEANUP') ? 'warning' : 'error');
  const suggestion = level === 'info' ? issue.suggestion : nextStep(code, issue);
  if (current?.json) {
    current.diagnostics.push({ ...issue, code, level, suggestion });
    return;
  }
  const position = issue.location ? formatSourceLocation(issue.location) : issue.line;
  const location = [issue.source, issue.path, position].filter(Boolean).join(':');
  const label = [issue.id ?? issue.change, location, !position && issue.identity && `[${issue.identity.replaceAll('\0', ' / ')}]`].filter(Boolean).join(' ');
  const message = text ?? `${level.toUpperCase()} ${label ? label + ': ' : ''}${issue.message.startsWith(code + ':') ? '' : code + ': '}${issue.message}`;
  console.error([message, suggestion, issue.repair && formatArtifactRepair(issue.repair)].filter(Boolean).join('\n'));
}

export function diagnostic(message: string, code = 'COMMAND_ERROR', json = isJsonOutput(), repair?: ArtifactRepair): void {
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
