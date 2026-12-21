import { CliError } from '../utils/diagnostic-registry.js';
import { ArtifactError } from '../core/artifact-repair.js';
import { Option, type Command } from 'commander';
import { stringify as stringifyYaml } from 'yaml';
import { describeError, reportDiagnostic, reportIssue, resultData, setExitCode } from '../utils/output.js';
import type { ChangeDiffEntry } from '../core/semantic-diff.js';
import { PARTITIONS, relationshipLabel, type Relationship, type Section } from '../core/model/types.js';
import { readOutputHook } from '../core/hooks/load.js';
import {
  getCandidateStatus,
  initializeCandidate,
  type CandidateBaselineInput,
  type CandidateStatus,
} from '../core/candidate/workspace.js';
import {
  validateCandidate,
  type CandidateValidationResult,
} from '../core/candidate/validator.js';
import {
  promoteCandidate,
  requirePromotionWorkspace,
} from '../core/candidate/promotion.js';

function baselineFromOptions(options: { current?: boolean; clean?: boolean; from?: string }): CandidateBaselineInput {
  const selected = [options.current, options.clean, options.from !== undefined].filter(Boolean).length;
  if (selected !== 1) {
    throw new CliError('ARGUMENT_INVALID', 'Candidate initialization requires exactly one of `--current`, `--clean` or `--from <path>`.');
  }
  if (options.current) return { kind: 'current' };
  if (options.clean) return { kind: 'clean' };
  return { kind: 'path', path: options.from! };
}

function statusData(status: CandidateStatus, includeInventory: boolean) {
  const { active, baseline, inventory, history, readiness } = status;
  const missing = [
    ...(!readiness.metadata ? ['candidate.yaml'] : []),
    ...(!readiness.build ? ['build.md'] : []),
    ...PARTITIONS.filter(name => !readiness[name]),
  ];
  return {
    active,
    ...(active && {
      baseline,
      completeness: { status: missing.length ? 'incomplete' : 'complete', missing },
      counts: Object.fromEntries(PARTITIONS.map(name => [name, inventory.partitions[name].length])),
      validation: 'not-run',
    }),
    ...(includeInventory && { inventory, history, nextSteps: status.guidance }),
  };
}

/** Preserve the actual comparison, not the compiler's internal keys, fingerprints or duplicated child bodies. */
function comparisonEntry({ kind, identity, operation, before, after, children }: ChangeDiffEntry) {
  if (kind === 'relationship') return { entity: kind, operation, ...((after ?? before) as Relationship) };
  const content = (value: unknown) => {
    if (kind !== 'section' || !value) return value;
    const { name, body } = value as Section;
    return { title: name, body };
  };
  const position = children?.find(item => item.kind === 'property' && item.identity === `${identity}.position`);
  return { entity: kind, identity, operation, before: content(before), target: content(after),
    ...(position && { position: { before: position.before, target: position.after } }) };
}

function validationData(result: CandidateValidationResult, includeComparison: boolean) {
  const { valid, reviewDigest, inventory, comparison, diff, diagnostics } = result;
  if (!valid) {
    const counts = { candidate: 0, current: 0 };
    for (const issue of diagnostics) {
      if (issue.level === 'error') counts[issue.source === 'current' ? 'current' : 'candidate']++;
    }
    return { valid, counts };
  }
  return { valid, reviewDigest, ...(includeComparison && { inventory, comparison, diff: diff?.entries.map(comparisonEntry) }) };
}

export function registerCandidateCommand(program: Command): void {
  const candidate = program
    .command('candidate')
    .description('Manage the active Candidate for Semantic Model Build.');

  candidate
    .command('init')
    .description('Create an isolated workspace for the active Candidate.')
    .addOption(new Option('--current', 'Start from the current Semantic Model.').conflicts(['clean', 'from']))
    .addOption(new Option('--clean', 'Start from an empty model.').conflicts(['current', 'from']))
    .addOption(new Option('--from <path>', 'Copy the three Semantic Model partitions from the specified directory.').conflicts(['current', 'clean']))
    .action(async (options: { current?: boolean; clean?: boolean; from?: string }) => {
      await initializeCandidate(process.cwd(), baselineFromOptions(options));
    });

  candidate
    .command('status')
    .description('Report the state of the active Candidate without writing files.')
    .option('--json', 'Output as JSON.')
    .option('--inventory', 'Include the inventory and Build history statistics.')
    .action(async (options: { json?: boolean; inventory?: boolean }) => {
      const data = statusData(await getCandidateStatus(process.cwd()), !!options.inventory);
      if (options.json) resultData(data);
      else console.log(`Candidate: ${data.active ? data.completeness!.status : 'inactive'}\n` +
        stringifyYaml(data, { aliasDuplicateObjects: false, lineWidth: 0 }).trimEnd());
    });

  candidate
    .command('check')
    .description('Check the complete Candidate and compute its review digest.')
    .option('--json', 'Output as JSON.')
    .option('--comparison', 'Include the comparison and inventory.')
    .action(async (options: { json?: boolean; comparison?: boolean }) => {
      const result = await validateCandidate(process.cwd());
      for (const issue of result.diagnostics) reportIssue({ ...issue, source: issue.source ?? 'candidate' });
      const data = validationData(result, !!options.comparison);
      if (options.json) resultData(data);
      else if (data.valid) {
        console.log(`valid\nreviewDigest ${data.reviewDigest}`);
        if (options.comparison) {
          const diff = data.diff?.map(entry => 'source' in entry
            ? { entity: entry.entity, operation: entry.operation, relationship: relationshipLabel(entry) }
            : entry);
          console.log(stringifyYaml({ inventory: data.inventory, comparison: data.comparison, diff },
            { aliasDuplicateObjects: false, lineWidth: 0 }).trimEnd());
        }
      }
      if (!data.valid) setExitCode(1);
    });

  candidate
    .command('promote')
    .description('Promote the exact user-confirmed Candidate version.')
    .requiredOption('--digest <reviewDigest>', 'User-confirmed Candidate review digest.')
    .option('--json', 'Output as JSON.')
    .action(async (options: { digest: string; json?: boolean }) => {
      try {
        // promoteCandidate recovers pending promotions before mutating the current Semantic Model.
        await requirePromotionWorkspace(process.cwd());
        const deliverGuidance = await readOutputHook(process.cwd(), 'build.after');
        const result = await promoteCandidate(process.cwd(), options.digest);
        if (options.json) resultData({ historyPath: result.historyPath, ...(result.record ? { record: result.record } : {}) });
        else console.log(result.historyPath);
        if (!options.json && result.record) console.log(`Record ${result.record.filename}: ${result.record.status}${result.record.reason ? ` (${result.record.reason})` : ''}`);
        deliverGuidance();
      } catch (error) {
        if (error instanceof CliError && error.code === 'MODEL_TRANSACTION_VERSION_UNSUPPORTED') throw error;
        const reason = error instanceof ArtifactError ? error.summary : describeError(error);
        const causes = reason.split('\n').map(line => line.trim().replace(/\.$/, '')).filter(Boolean).join('; ');
        const message = error instanceof CliError && error.code === 'CANDIDATE_WRITE_BUSY'
          ? `${causes}; no active Build Record was removed.`
          : `Cannot promote the Candidate, and no active Build Record was removed: ${causes}.`;
        if (error instanceof ArtifactError && error.issues.length) {
          for (const issue of error.issues) reportIssue({ ...issue, source: issue.source ?? 'candidate' });
          reportDiagnostic({ code: 'CANDIDATE_PROMOTION_FAILED', message, cause: error.issues[0].code });
        } else {
          const detail = error as NodeJS.ErrnoException;
          reportDiagnostic({ code: detail.syscall ? 'FILESYSTEM_ERROR' : detail.code ?? 'CANDIDATE_PROMOTION_FAILED',
            level: 'error', message, path: detail.path });
        }
        setExitCode(1);
      }
    });
}
