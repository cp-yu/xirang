import { ArtifactError, formatSourceLocation, repairSuffix } from '../core/artifact-repair.js';
import type { Command } from 'commander';
import { stringify as stringifyYaml } from 'yaml';
import { describeError, diagnostic, formatLocatedIssue } from '../utils/output.js';
import { PARTITIONS } from '../core/model/types.js';
import { hookOutputText, readOutputHook } from '../core/hooks/load.js';
import {
  getCandidateStatus,
  initializeCandidate,
  type CandidateBaselineInput,
  type CandidateStatus,
} from '../core/candidate/workspace.js';
import {
  candidateIssuePath,
  validateCandidate,
  type CandidateValidationResult,
} from '../core/candidate/validator.js';
import {
  promoteCandidate,
  requirePromotionWorkspace,
} from '../core/candidate/promotion.js';

function baselineFromOptions(options: { from?: string; fromPath?: string }): CandidateBaselineInput {
  if (options.fromPath && options.from) {
    throw new Error('Use either --from <current|clean> or --from-path <path>, not both.');
  }
  if (options.fromPath) return { kind: 'path', path: options.fromPath };
  if (options.from === 'current' || options.from === 'clean') return { kind: options.from };
  if (options.from) throw new Error('--from must be "current" or "clean".');
  throw new Error('Candidate init requires --from <current|clean> or --from-path <path>.');
}

export function formatCandidateStatus(status: CandidateStatus): string {
  if (!status.active) {
    return [
      'No active Candidate.',
      status.guidance.init,
      `History: ${status.history.count} build(s), ${status.history.bytes} byte(s)`,
    ].join('\n');
  }
  const ready = Object.values(status.readiness).every(Boolean);
  return [
    `Candidate: active (${status.baseline?.kind ?? 'unknown'} baseline)`,
    ...PARTITIONS.map(partition => `${partition}: ${status.inventory.partitions[partition].length} file(s)`),
    `Candidate bytes: ${status.inventory.bytes}`,
    `History: ${status.history.count} build(s), ${status.history.bytes} byte(s)`,
    `Validation readiness: ${ready ? 'ready' : 'incomplete'}`,
    `Resume: ${status.guidance.resume}`,
    `Restart: ${status.guidance.restart}`,
  ].join('\n');
}

function printStatus(status: CandidateStatus): void {
  console.log(formatCandidateStatus(status));
}

export function formatCandidateValidation(result: CandidateValidationResult): string {
  const lines = [
    `Candidate validation: ${result.valid ? 'valid' : 'invalid'}`,
    ...PARTITIONS.map(partition => `${partition}: ${result.inventory.partitions[partition].length} file(s)`),
    `Candidate bytes: ${result.inventory.bytes}`,
    `Formal comparison baseline: ${result.comparison.baseline === 'formal' ? 'available' : result.comparison.baseline}`,
    ...(result.comparison.diff === 'available'
      ? [`Formal diff entries: ${result.diff!.summary.total}`, stringifyYaml(result.diff!.entries, { lineWidth: 0 }).trimEnd()]
      : [`Formal diff: unavailable (formal model ${result.comparison.baseline})`]),
  ];
  if (result.reviewDigest) lines.push(`Review digest: ${result.reviewDigest}`);
  for (const item of result.diagnostics) {
    const location = item.location ? ':' + formatSourceLocation(item.location) : item.line ? ':' + item.line : '';
    lines.push(`${item.level} ${item.code} ${candidateIssuePath(item)}${location} ${item.message}${repairSuffix(item)}`);
  }
  return lines.join('\n');
}

export function registerCandidateCommand(program: Command): void {
  const candidate = program
    .command('candidate')
    .description('Manage the active Project Build Candidate');

  candidate
    .command('init')
    .description('Create the isolated active Candidate workspace')
    .option('--from <kind>', 'Starting point: current or clean')
    .option('--from-path <path>', 'Use an explicit source directory carrying the four Semantic Model partitions')
    .action(async (options: { from?: string; fromPath?: string }) => {
      await initializeCandidate(process.cwd(), baselineFromOptions(options));
    });

  candidate
    .command('status')
    .description('Report active Candidate state without writing files')
    .option('--json', 'Output structured JSON')
    .option('--details', 'Include inventory and history statistics')
    .action(async (options: { json?: boolean; details?: boolean }) => {
      let status: CandidateStatus;
      try {
        status = await getCandidateStatus(process.cwd());
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'INVALID_CANDIDATE_PATH') throw error;
        diagnostic(describeError(error), 'INVALID_CANDIDATE_PATH', options.json);
        process.exitCode = 1;
        return;
      }
      if (options.details) { if (options.json) console.log(JSON.stringify(status)); else printStatus(status); }
      else console.log(options.json ? JSON.stringify({ active: status.active, ...(status.active ? { baseline: status.baseline } : {}) }) : status.active ? `Candidate: active (${status.baseline?.kind ?? 'unknown'})` : 'No active Candidate.');
    });

  candidate
    .command('validate')
    .description('Validate the complete Candidate and compute its review digest')
    .option('--json', 'Output structured JSON')
    .option('--details', 'Include comparison and inventory')
    .action(async (options: { json?: boolean; details?: boolean }) => {
      const result = await validateCandidate(process.cwd());
      if (result.diagnostics.length) console.error(options.json ? JSON.stringify({ diagnostics: result.diagnostics }) : result.diagnostics.map(d => d.level + ' ' + formatLocatedIssue({ ...d, source: d.source ?? 'candidate' })).join('\n'));
      if (result.valid) console.log(options.json ? JSON.stringify(options.details ? { ...result, diagnostics: undefined } : { reviewDigest: result.reviewDigest }) : options.details ? formatCandidateValidation({ ...result, diagnostics: [] }) : result.reviewDigest);
      if (!result.valid) process.exitCode = 1;
    });

  candidate
    .command('promote')
    .description('Promote the exact user-confirmed Candidate version')
    .requiredOption('--digest <reviewDigest>', 'User-confirmed Candidate review digest')
    .option('--json', 'Output structured JSON')
    .action(async (options: { digest: string; json?: boolean }) => {
      try {
        // promoteCandidate recovers pending promotions before mutating formal source.
        await requirePromotionWorkspace(process.cwd());
        const hooks = await readOutputHook(process.cwd(), 'build.after');
        const result = await promoteCandidate(process.cwd(), options.digest);
        console.log(options.json ? JSON.stringify({ historyPath: result.historyPath, hooks, ...(result.record ? { record: result.record } : {}) }) : [result.historyPath, hookOutputText(hooks)].filter(Boolean).join('\n'));
        if (!options.json && result.record) console.log(`Record ${result.record.filename}: ${result.record.status}${result.record.reason ? ` (${result.record.reason})` : ''}`);
      } catch (error) {
        const message = `${describeError(error)}\nCandidate promotion failed; no active Build Record was removed.`;
        if (options.json && error instanceof ArtifactError) {
          console.error(JSON.stringify({ code: 'COMMAND_ERROR', message, diagnostics: error.issues }));
        } else diagnostic(message, 'COMMAND_ERROR', options.json);
        process.exitCode = 1;
      }
    });
}
