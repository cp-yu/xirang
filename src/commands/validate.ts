import { readChangeTasks } from '../core/change-plan.js';
import { XIRANG_DIR_NAME } from '../core/config.js';
import ora from 'ora';
import { describeError, reportDiagnostic, resultData, setExitCode } from '../utils/output.js';
import { cliLiteral } from '../utils/cli-text.js';
import path from 'path';
import { validateChangeRecords } from '../core/validation/change-records.js';
import { Validator } from '../core/validation/validator.js';
import { isInteractive } from '../utils/interactive.js';
import { getActiveChangeIds } from '../utils/item-discovery.js';
import { nearestMatches } from '../utils/match.js';
import type { ValidationIssue, ValidationReport } from '../core/validation/types.js';
import { readCurrentSemanticModel, type CompiledDelta } from '../core/change-compiler.js';
import { readDeltaFiles, type ParsedModel } from '../core/model/parser.js';
import { checkCurrentModel } from '../core/validation/current-model.js';
import type { ModelDiagnostic } from '../core/model/types.js';
import { validateTaskStructure } from '../core/parsers/task-structure.js';

function taskCoverageWarnings({ base, delta }: CompiledDelta, references: ReadonlySet<string>): ValidationIssue[] {
  const removedElements = new Set(delta.entries
    .filter(entry => entry.entity === 'element-declaration' && entry.operation === 'REMOVED')
    .map(entry => entry.identity));
  const currentSections = new Map(removedElements.size === 0 ? [] : base.model.elements
    .filter(({ declaration }) => removedElements.has(declaration.identity))
    .map(({ declaration, sections }) => [declaration.identity, sections]));
  const warnings: ValidationIssue[] = [];
  for (const { entity, identity, operation } of delta.entries) {
    let message: string;
    if (entity === 'section') {
      if (references.has(identity) || (operation === 'REMOVED' && removedElements.has(identity.split('#', 1)[0]))) continue;
      message = `No non-skipped implementation goal references Semantic Delta Section ${cliLiteral(identity)} (${cliLiteral(operation)}).`;
    } else if (entity === 'element-declaration' && operation === 'REMOVED') {
      const sections = currentSections.get(identity);
      if (!sections?.length || sections.some(({ name }) => references.has(`${identity}#${name}`))) continue;
      message = `No non-skipped implementation goal references a current Semantic Model Section of removed Element ${cliLiteral(identity)}.`;
    } else continue;
    warnings.push({ level: 'warning', path: 'tasks.md', identity, message,
      code: entity === 'section' ? 'DELTA_SECTION_UNREFERENCED' : 'DELTA_REMOVED_ELEMENT_UNREFERENCED',
      suggestion: 'Check the current commitments and any recorded skips to determine whether required work is missing.' });
  }
  return warnings;
}

type ItemType = 'change' | 'model';
type CheckStatus = 'ok' | 'failed' | 'skipped';
interface ChangeChecks { delta: CheckStatus; target: CheckStatus; tasks: CheckStatus; records: CheckStatus }

interface ExecuteOptions {
  all?: boolean;
  changes?: boolean;
  strict?: boolean;
  json?: boolean;
  noInteractive?: boolean;
  interactive?: boolean;
  concurrency?: string;
}

interface CheckOptions {
  strict: boolean;
  json: boolean;
  interactive: boolean;
  concurrency?: string;
}

interface BulkItemResult {
  id: string;
  type: ItemType;
  valid: boolean;
  issues: ValidationIssue[];
}

async function discoverChanges(root: string) {
  const failures: { error: unknown; file: string; change?: string }[] = [];
  const ids = await getActiveChangeIds(root, (error, directory, change) => {
    failures.push({ error, file: path.relative(root, directory).split(path.sep).join('/'), change });
  });
  return { ids, failures };
}

function reportDiscoveryFailures({ failures }: Awaited<ReturnType<typeof discoverChanges>>, selected?: string): boolean {
  const relevant = failures.filter(({ change }) => !selected || !change || change === selected);
  for (const { error, file } of relevant) {
    reportDiagnostic({ code: 'CHANGE_DISCOVERY_FAILED',
      message: `Cannot discover active Changes at ${cliLiteral(file)} (${cliLiteral(describeError(error))}).`,
      scope: { kind: 'directory', ref: file, file },
      suggestion: 'Check access to the Change directories and their `proposal.md` files.' });
  }
  return relevant.length > 0;
}

function reportIssues(type: ItemType, id: string, issues: readonly ValidationIssue[], json: boolean): void {
  for (const issue of issues) {
    reportDiagnostic({ ...issue, id, type, code: issue.code ?? 'INTERNAL_ERROR' }, json);
  }
}

export class ValidateCommand {
  async execute(changeName: string | undefined, options: ExecuteOptions = {}): Promise<void> {
    const opts = { strict: !!options.strict, json: !!options.json, interactive: isInteractive(options), concurrency: options.concurrency };
    if (!options.all && !options.changes && !changeName && !opts.interactive) {
      reportDiagnostic({ code: 'TARGET_MISSING', message: 'No check target was specified.',
        suggestion: 'Run `xirang check --all`, `xirang check --changes` or `xirang check <change>`.' });
      setExitCode(1);
      return;
    }

    const root = process.cwd();
    const discovery = await discoverChanges(root);
    if (options.all || options.changes) return this.runBulkValidation(root, discovery, !!options.all, opts);

    if (!changeName) {
      const { select } = await import('@inquirer/prompts');
      // A Change can itself be named `all`, so choices carry their scope separately.
      const all = { all: true } as const;
      const choice = await select<{ all: true } | { change: string }>({
        message: 'What would you like to check?',
        choices: [
          { name: 'All active Changes and the current Semantic Model', value: all },
          ...discovery.ids.map(id => ({ name: `Change ${cliLiteral(id)}`, value: { change: id } })),
        ],
      });
      if ('all' in choice) return this.runBulkValidation(root, discovery, true, opts);
      changeName = choice.change;
    }

    if (reportDiscoveryFailures(discovery, changeName)) {
      setExitCode(1);
      return;
    }
    if (!discovery.ids.includes(changeName)) {
      const suggestions = nearestMatches(changeName, discovery.ids);
      reportDiagnostic({ code: 'CHANGE_UNKNOWN', type: 'change', id: changeName,
        message: `Unknown active Change ${cliLiteral(changeName)}.`, candidates: discovery.ids,
        suggestion: suggestions.length ? 'Did you mean: ' + suggestions.map(cliLiteral).join(', ') + '?' : undefined });
      setExitCode(1);
      return;
    }

    const { report, checks } = await this.validateChange(new Validator(opts.strict), root, changeName, opts.strict);
    const valid = report.valid && (!opts.strict || report.summary.warnings === 0);
    reportIssues('change', changeName, report.issues, opts.json);
    if (opts.json) resultData({ change: changeName, valid, checks });
    setExitCode(valid ? 0 : 1);
  }

  private async validateChange(
    validator: Validator,
    root: string,
    id: string,
    strict: boolean,
    base?: ParsedModel,
  ): Promise<{ report: ValidationReport; checks: ChangeChecks }> {
    const changeDir = path.join(root, XIRANG_DIR_NAME, 'changes', id);
    const deltaReadDiagnostics: ModelDiagnostic[] = [];
    const files = await readDeltaFiles(changeDir, deltaReadDiagnostics);
    const currentModel = base ?? await readCurrentSemanticModel(root);
    const { change, notation } = await validator.compileAndValidateDelta(root, id, {
      base: currentModel, deltaFiles: files, deltaReadDiagnostics,
    });
    const { compiled } = change;
    const notationReport = { ...notation, issues: notation.issues.map(item => ({ ...item, source: 'delta' as const })) };
    const compilerIssues: ValidationIssue[] = compiled.diagnostics.map(item => ({
      level: item.level, code: item.code, location: item.location,
      path: item.path,
      ...(item.source ? { source: item.source } : {}),
      ...(item.line !== undefined ? { line: item.line } : {}),
      ...(item.identity ? { identity: item.identity } : {}),
      repair: item.repair,
      message: item.message, suggestion: item.suggestion,
    }));
    const records = compiled.valid && compiled.target
      ? await validateChangeRecords(root, id, compiled.target) : undefined;
    const recordIssues = records?.issues ?? [];
    const allCompilerIssues = [...compilerIssues, ...recordIssues];
    const compilerReport: ValidationReport = {
      valid: compiled.valid && !recordIssues.some(item => item.level === 'error'),
      issues: allCompilerIssues,
      summary: {
        errors: allCompilerIssues.filter(item => item.level === 'error').length,
        warnings: allCompilerIssues.filter(item => item.level === 'warning').length,
        info: 0,
      },
    };
    const tasks = await this.validateTasksStructure(changeDir, change);
    const failed = (issues: readonly Pick<ValidationIssue, 'level'>[]) => issues.some(item => item.level === 'error' || (strict && item.level === 'warning'));
    const checks: ChangeChecks = {
      delta: failed(notationReport.issues) || failed(change.inputDiagnostics) ? 'failed' : 'ok',
      target: !compiled.target || failed(compilerIssues.filter(item => item.source !== 'plan')) ? 'failed' : 'ok',
      tasks: !tasks.present ? 'skipped' : failed(tasks.report.issues) ? 'failed' : 'ok',
      records: records?.checked ? (failed(recordIssues) ? 'failed' : 'ok') : 'skipped',
    };
    return { report: mergeValidationReports(notationReport, compilerReport, tasks.report), checks };
  }

  private async validateTasksStructure(changeDir: string, change: CompiledDelta): Promise<{ report: ValidationReport; present: boolean }> {
    let content: Buffer | undefined;
    try {
      content = await readChangeTasks(changeDir);
    } catch (cause) {
      return {
        present: true,
        report: {
          valid: false,
          issues: [{ level: 'error', path: 'tasks.md', code: 'TASKS_UNREADABLE', message: `Cannot read \`tasks.md\` (${cliLiteral((cause as Error).message)}).` }],
          summary: { errors: 1, warnings: 0, info: 0 },
        },
      };
    }
    if (content === undefined) {
      return { present: false, report: { valid: true, issues: [], summary: { errors: 0, warnings: 0, info: 0 } } };
    }

    const result = validateTaskStructure(content, change.taskSectionLookup());
    const issues: ValidationIssue[] = result.issues.map((issue) => ({
      code: issue.code, level: issue.level,
      path: 'tasks.md',
      ...(issue.line ? { line: issue.line } : {}),
      ...(issue.identity ? { identity: issue.identity } : {}),
      ...(issue.repair ? { repair: issue.repair } : {}),
      message: issue.message,
    }));

    if (result.goals.length) issues.push(...taskCoverageWarnings(change, result.references));

    return {
      present: true,
      report: {
        valid: result.valid,
        issues,
        summary: {
          errors: issues.filter((issue) => issue.level === 'error').length,
          warnings: issues.filter((issue) => issue.level === 'warning').length,
          info: 0,
        },
      },
    };
  }

  private async runBulkValidation(
    root: string,
    discovery: Awaited<ReturnType<typeof discoverChanges>>,
    includeModel: boolean,
    opts: CheckOptions,
  ): Promise<void> {
    const discoveryFailed = reportDiscoveryFailures(discovery);
    const spinner = opts.interactive ? ora('Checking…').start() : undefined;
    const results: BulkItemResult[] = [];
    try {
      if (includeModel || discovery.ids.length) {
        const base = await readCurrentSemanticModel(root);
        const concurrency = normalizeConcurrency(opts.concurrency) ?? normalizeConcurrency(process.env.XIRANG_CONCURRENCY) ?? 6;
        const validator = new Validator(opts.strict);
        const queue = discovery.ids.values();
        const worker = async () => {
          for (const id of queue) {
            try {
              const { report } = await this.validateChange(validator, root, id, opts.strict, base);
              const valid = report.valid && (!opts.strict || report.summary.warnings === 0);
              results.push({ id, type: 'change', valid, issues: report.issues });
            } catch (error) {
              results.push({ id, type: 'change', valid: false, issues: [{ level: 'error', code: 'INTERNAL_ERROR', path: '', message: describeError(error) }] });
            }
          }
        };
        await Promise.all(Array.from({ length: Math.min(concurrency, discovery.ids.length) }, worker));
        if (includeModel) {
          const issues = checkCurrentModel(base);
          const valid = !issues.some(issue => issue.level === 'error' || (opts.strict && issue.level === 'warning'));
          results.push({ id: 'current', type: 'model', valid, issues });
        }
      }
    } finally {
      spinner?.stop();
    }
    for (const result of results.sort((a, b) => a.id.localeCompare(b.id))) {
      reportIssues(result.type, result.id, result.issues, opts.json);
    }
    const total = results.length;
    const failed = results.filter(result => !result.valid).length;
    if (opts.json) resultData({ total, passed: total - failed, failed });
    setExitCode(failed || discoveryFailed ? 1 : 0);
  }
}

function mergeValidationReports(...reports: ValidationReport[]): ValidationReport {
  const issues = reports.flatMap((report) => report.issues);
  const errors = reports.reduce((sum, report) => sum + report.summary.errors, 0);
  const warnings = reports.reduce((sum, report) => sum + report.summary.warnings, 0);
  const info = reports.reduce((sum, report) => sum + report.summary.info, 0);
  const valid = reports.every((report) => report.valid);

  return {
    valid,
    issues,
    summary: {
      errors,
      warnings,
      info,
    },
  };
}

function normalizeConcurrency(value?: string): number | undefined {
  if (!value) return undefined;
  const n = parseInt(value, 10);
  if (Number.isNaN(n) || n <= 0) return undefined;
  return n;
}
