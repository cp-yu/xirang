import { readChangeTasks } from '../core/change-plan.js';
import { attachValidationRepair } from '../core/model/repair.js';
import { XIRANG_DIR_NAME } from '../core/config.js';
import ora from 'ora';
import { diagnostic, reportDiagnostic, resultData, setExitCode } from '../utils/output.js';
import { cliLiteral } from '../utils/cli-text.js';
import path from 'path';
import { validateChangeRecords } from '../core/validation/change-records.js';
import { Validator } from '../core/validation/validator.js';
import { isInteractive } from '../utils/interactive.js';
import { isContractId, validationContractElementIds, getActiveChangeIds } from '../utils/item-discovery.js';
import { nearestMatches } from '../utils/match.js';
import type { ValidationIssue, ValidationReport } from '../core/validation/types.js';
import { readCurrentSemanticModel, type CompiledChange, type CompiledDelta } from '../core/change-compiler.js';
import { isUnreadableUnit, readDeltaFiles, type ParsedModel } from '../core/model/parser.js';
import { modelDiagnosticsByOwner, isCurrentModelLocationIssue } from '../core/model/current-model.js';
import { sourceModuleOf, type ModelIndex } from '../core/model/index-map.js';
import { DIAGNOSTIC_UNIT, publicModelDiagnostic, type ModelDiagnostic } from '../core/model/types.js';
import { CHANGE_LEGEND, changeCounts, changeObjects, renderChangeIndex, renderCounts } from '../core/change-diff-renderer.js';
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

type ItemType = 'change' | 'contract';
type CheckStatus = 'ok' | 'failed' | 'skipped';
interface ChangeChecks { delta: CheckStatus; target: CheckStatus; tasks: CheckStatus; records: CheckStatus }

interface ExecuteOptions {
  all?: boolean;
  changes?: boolean;
  contracts?: boolean;
  change?: string;
  type?: string;
  strict?: boolean;
  json?: boolean;
  preview?: boolean;
  noInteractive?: boolean;
  interactive?: boolean; // Commander sets this to false when --no-interactive is used
  concurrency?: string;
}

interface BulkItemResult {
  id: string;
  type: ItemType;
  valid: boolean;
  issues: ValidationIssue[];
}

export class ValidateCommand {
  async execute(itemName: string | undefined, options: ExecuteOptions = {}): Promise<void> {
    const interactive = isInteractive(options);
    const opts = { strict: !!options.strict, json: !!options.json, preview: !!options.preview };

    if (options.change) {
      await this.validateExplicitChange(options.change, opts);
      return;
    }

    // Handle bulk flags first
    if (options.all || options.changes || options.contracts) {
      await this.runBulkValidation({
        changes: !!options.all || !!options.changes,
        contracts: !!options.all || !!options.contracts,
      }, { strict: !!options.strict, json: !!options.json, concurrency: options.concurrency, noInteractive: !interactive });
      return;
    }

    // No item and no flags
    if (!itemName) {
      if (interactive) {
        await this.runInteractiveSelector({ ...opts, concurrency: options.concurrency });
        return;
      }
      this.printNonInteractiveHint();
      setExitCode(1);
      return;
    }

    // Direct item validation with type detection or override
    const typeOverride = this.normalizeType(options.type);
    if (options.type && !typeOverride) {
      diagnostic(`Invalid value ${cliLiteral(options.type)} for \`--type\`; expected \`change\` or \`contract\`.`, 'ARGUMENT_INVALID');
      setExitCode(1);
      return;
    }
    if (typeOverride === 'change') await this.validateExplicitChange(itemName, opts);
    else await this.validateDirectItem(itemName, { ...opts, typeOverride });
  }

  private normalizeType(value?: string): ItemType | undefined {
    if (!value) return undefined;
    const v = value.toLowerCase();
    if (v === 'change' || v === 'contract') return v;
    return undefined;
  }

  private async runInteractiveSelector(opts: { strict: boolean; json: boolean; preview: boolean; concurrency?: string }): Promise<void> {
    const { select } = await import('@inquirer/prompts');
    const choice = await select({
      message: 'What would you like to check?',
      choices: [
        { name: 'All Changes and Element Contracts', value: 'all' },
        { name: 'All Changes', value: 'changes' },
        { name: 'All Element Contracts', value: 'contracts' },
        { name: 'Select a Change or Element Contract', value: 'one' },
      ],
    });

    if (choice === 'all') return this.runBulkValidation({ changes: true, contracts: true }, opts);
    if (choice === 'changes') return this.runBulkValidation({ changes: true, contracts: false }, opts);
    if (choice === 'contracts') return this.runBulkValidation({ changes: false, contracts: true }, opts);

    const [changes, base] = await Promise.all([getActiveChangeIds(), readCurrentSemanticModel(process.cwd())]);
    const contracts = validationContractElementIds(base);
    const items: { name: string; value: { type: ItemType; id: string } }[] = [];
    items.push(...changes.map(id => ({ name: `change/${id}`, value: { type: 'change' as const, id } })));
    items.push(...contracts.map(id => ({ name: 'contract/' + contractLabel(base, id), value: { type: 'contract' as const, id } })));
    const discoveryIssues = contractDiscoveryIssues(base);
    // Discovering some selectable items does not make the collection complete.
    if (discoveryIssues.length) {
      if (items.length && !opts.json) reportDiagnostic({ code: 'CHANGE_DISCOVERY_FAILED', level: 'warning', message: 'The Element Contract list is incomplete.', suggestion: 'Select a listed Change or Element Contract to check it.' });
      this.reportContractDiscoveryIssues(discoveryIssues, opts.json);
    }
    if (items.length === 0) {
      if (!discoveryIssues.length) diagnostic('No Changes or Element Contracts are available to check.', 'TARGET_MISSING');
      setExitCode(1);
      return;
    }
    const picked = await select<{ type: ItemType; id: string }>({ message: 'Which Change or Element Contract should be checked?', choices: items });
    await this.validateByType(picked.type, picked.id, opts, base);
  }

  private printNonInteractiveHint(): void {
    reportDiagnostic({ code: 'TARGET_MISSING', message: 'No check target was specified.',
      suggestion: 'Run `xirang check --all`, `xirang check --changes`, `xirang check --contracts` or `xirang check <item-name>`.' });
  }

  private async validateDirectItem(itemName: string, opts: { typeOverride?: ItemType; strict: boolean; json: boolean; preview?: boolean }): Promise<void> {
    if (opts.typeOverride === 'contract') {
      await this.validateByType('contract', itemName, opts);
      return;
    }
    const [changes, base] = await Promise.all([getActiveChangeIds(), readCurrentSemanticModel(process.cwd())]);
    const contracts = validationContractElementIds(base);
    const isChange = changes.includes(itemName);
    const isContract = contracts.includes(itemName) || base.diagnostics.some(item =>
      item.omittedOwner?.entity === 'element-declaration' && item.omittedOwner.identity === itemName);

    const type = isChange ? 'change' : isContract ? 'contract' : undefined;

    if (!type) {
      if (this.reportContractDiscoveryIssues(contractDiscoveryIssues(base, itemName), opts.json, contractLabel(base, itemName))) {
        setExitCode(1);
        return;
      }
      const suggestions = nearestMatches(itemName, [...changes, ...contracts.filter(isContractId)]);
      reportDiagnostic({ code: 'TARGET_UNKNOWN', message: `Unknown check target ${cliLiteral(itemName)}.`,
        suggestion: suggestions.length ? 'Did you mean: ' + suggestions.map(cliLiteral).join(', ') + '?' : 'Check the identity and active Changes in this workspace.' });
      setExitCode(1);
      return;
    }

    if (isChange && isContract) {
      reportDiagnostic({ code: 'TARGET_AMBIGUOUS', message: `Name ${cliLiteral(contractLabel(base, itemName))} matches both a Change and an Element Contract.`,
        suggestion: 'Pass `--type change` or `--type contract`.' });
      setExitCode(1);
      return;
    }

    await this.validateByType(type, itemName, opts, base);
  }

  private async validateExplicitChange(id: string, opts: { strict: boolean; json: boolean; preview?: boolean }): Promise<void> {
    const changes = await getActiveChangeIds();
    if (!changes.includes(id)) {
      const suggestions = nearestMatches(id, changes);
      reportDiagnostic({ code: 'CHANGE_UNKNOWN', message: `Unknown active Change ${cliLiteral(id)}.`, candidates: changes,
        suggestion: suggestions.length ? 'Did you mean: ' + suggestions.map(cliLiteral).join(', ') + '?' : 'Check the identity and active Changes in this workspace.' });
      setExitCode(1);
      return;
    }

    await this.validateByType('change', id, opts);
  }

  private async validateByType(type: ItemType, id: string, opts: { strict: boolean; json: boolean; preview?: boolean }, base?: ParsedModel): Promise<void> {
    const validator = new Validator(opts.strict);
    if (type === 'change') {
      const changeDir = path.join(process.cwd(), XIRANG_DIR_NAME, 'changes', id);
      const result = await this.validateChangeWithPreview(validator, id, changeDir, base, opts.strict);
      if (opts.strict && result.report.summary.warnings) result.report.valid = false;
      this.printReport('change', id, result.report, opts.json);
      if (opts.json) {
        resultData({
          change: id, valid: result.report.valid, checks: result.checks,
          ...(opts.preview ? { preview: this.preview(result.compiled) } : {}),
        });
      } else if (opts.preview) {
        this.printPreview(id, result.report.valid, this.preview(result.compiled));
      }
      setExitCode(result.report.valid ? 0 : 1);
      return;
    }
    const currentModel = base ?? await readCurrentSemanticModel(process.cwd());
    const locationIssues = currentModel.diagnostics.filter(isCurrentModelLocationIssue);
    if (this.reportContractDiscoveryIssues(locationIssues, opts.json, contractLabel(currentModel, id))) {
      if (opts.json) resultData({ identity: isContractId(id) ? id : null, valid: false });
      setExitCode(1);
      return;
    }
    const report = validateElementContract(validator, id, currentModel);
    if (opts.strict && report.summary.warnings) report.valid = false;
    this.printReport('contract', contractLabel(currentModel, id), report, opts.json);
    if (opts.json) resultData({ identity: isContractId(id) ? id : null, valid: report.valid });
    setExitCode(report.valid ? 0 : 1);
  }

  /** The object-level difference; incomplete when no fully determined target could be formed. */
  private preview(compiled: CompiledChange) {
    const objects = changeObjects(compiled.diff);
    // An unreadable Plan file does not make the computed Semantic Delta any less complete.
    const failure = compiled.diagnostics.filter(item => item.level === 'error' && item.source !== 'plan');
    const complete = compiled.target !== null && failure.length === 0;
    const reason = complete ? undefined
      : failure.length ? `${failure[0].code}: ${failure[0].message}${failure.length > 1 ? ` (and ${failure.length - 1} more errors)` : ''}`
        : 'the Expected Semantic Model cannot be fully determined';
    return { complete, ...(reason ? { reason } : {}), counts: changeCounts(objects), objects };
  }

  private printPreview(id: string, valid: boolean, preview: ReturnType<ValidateCommand['preview']>): void {
    console.log([
      ...(preview.complete ? [] : [`preview incomplete: ${preview.reason}`]),
      `Change ${id}: ${valid ? 'valid' : 'invalid'}`,
      renderCounts(preview.counts),
      `objects (${CHANGE_LEGEND}):`,
      ...(preview.objects.length ? renderChangeIndex(preview.objects) : ['No change entries.']),
    ].join('\n'));
  }

  private reportContractDiscoveryIssues(issues: ModelDiagnostic[], json: boolean, id?: string): boolean {
    if (!issues.length) return false;
    this.printReport('contract', id ?? issues[0].path, { valid: false, issues: issues.map(item => modelIssue(item)) }, json);
    return true;
  }

  private printReport(type: ItemType, id: string, report: Pick<ValidationReport, 'valid' | 'issues'>, json: boolean): void {
    for (const issue of report.issues) {
      reportDiagnostic({ ...issue, id, type, code: issue.code ?? 'INTERNAL_ERROR' }, json);
    }
  }

  private async validateChangeWithPreview(
    validator: Validator,
    id: string,
    changeDir: string,
    base?: ParsedModel,
    strict = false,
  ): Promise<{ report: ValidationReport; compiled: CompiledChange; checks: ChangeChecks }> {
    const deltaReadDiagnostics: ModelDiagnostic[] = [];
    const files = await readDeltaFiles(changeDir, deltaReadDiagnostics);
    const currentModel = base ?? await readCurrentSemanticModel(process.cwd());
    const { change, notation } = await validator.compileAndValidateDelta(process.cwd(), id, {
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
      ? await validateChangeRecords(process.cwd(), id, compiled.target) : undefined;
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
    return { report: mergeValidationReports(notationReport, compilerReport, tasks.report), compiled, checks };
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

  private async runBulkValidation(scope: { changes: boolean; contracts: boolean }, opts: { strict: boolean; json: boolean; concurrency?: string; noInteractive?: boolean }): Promise<void> {
    const spinner = !opts.json && !opts.noInteractive ? ora('Checking…').start() : undefined;
    let discoveryFailed = false;
    const changeIds = scope.changes ? await getActiveChangeIds(process.cwd(), error => {
      discoveryFailed = true;
      reportDiagnostic({ code: 'CHANGE_DISCOVERY_FAILED', type: 'change', message: (error as Error).message,
        suggestion: 'Check access to the Change directories and their `proposal.md` files.' });
    }) : [];
    if (!scope.contracts && !changeIds.length) {
      spinner?.stop();
      if (opts.json) resultData({ total: 0, passed: 0, failed: 0 });
      setExitCode(discoveryFailed ? 1 : 0);
      return;
    }
    const base = await readCurrentSemanticModel(process.cwd());
    const contractIds = scope.contracts ? validationContractElementIds(base) : [];
    const contractDiagnostics = contractIds.length ? modelDiagnosticsByOwner(base) : [];
    const unowned = scope.contracts && !changeIds.length ? contractDiscoveryIssues(base) : [];
    for (const item of unowned) {
      this.printReport('contract', item.path, { valid: false, issues: [modelIssue(item)] }, opts.json);
    }

    const concurrency = normalizeConcurrency(opts.concurrency) ?? normalizeConcurrency(process.env.XIRANG_CONCURRENCY) ?? 6;
    const validator = new Validator(opts.strict);
    const queue = [
      ...changeIds.map(id => ({ type: 'change' as const, id })),
      ...contractIds.map(id => ({ type: 'contract' as const, id })),
    ].values();
    const results: BulkItemResult[] = [];
    const worker = async () => {
      for (const { id, type } of queue) {
        try {
          const report = type === 'change'
            ? (await this.validateChangeWithPreview(validator, id, path.join(process.cwd(), XIRANG_DIR_NAME, 'changes', id), base, opts.strict)).report
            : validateElementContract(validator, id, base, contractDiagnostics);
          const valid = report.valid && (!opts.strict || report.summary.warnings === 0);
          results.push({ id, type, valid, issues: report.issues });
        } catch (error) {
          results.push({ id, type, valid: false, issues: [{ level: 'error', code: 'INTERNAL_ERROR', path: '', message: (error as Error).message }] });
        }
      }
    };
    const total = changeIds.length + contractIds.length;
    try {
      await Promise.all(Array.from({ length: Math.min(concurrency, total) }, worker));
    } finally {
      spinner?.stop();
    }
    for (const result of results.sort((a, b) => a.id.localeCompare(b.id))) {
      const label = result.type === 'contract' ? contractLabel(base, result.id) : result.id;
      this.printReport(result.type, label, result, opts.json);
    }
    const failed = results.filter(result => !result.valid).length;
    if (opts.json) resultData({ total, passed: total - failed, failed });
    setExitCode(failed || unowned.length || discoveryFailed ? 1 : 0);
  }

}

function contractLabel(parsed: ParsedModel, id: string): string {
  return isContractId(id) ? id : parsed.index.moduleOf('element-declaration', id)?.path ?? '<invalid identity>';
}

function couldSupplyKind(item: ModelDiagnostic, kind: string): boolean {
  const owner = item.omittedOwner;
  return owner !== undefined && (!owner.entity || owner.entity === 'element-kind') && (!owner.identity || owner.identity === kind);
}

function contractDiscoveryIssues(base: ParsedModel, identity?: string): ModelDiagnostic[] {
  const unknownKinds = new Set(base.model.elements.flatMap(({ declaration }) =>
    (!identity || declaration.identity === identity) && !base.contractElementIds.has(declaration.identity)
    && !base.index.moduleOf('element-kind', declaration.kind) ? [declaration.kind] : []));
  return base.diagnostics.filter(item => {
    if (isCurrentModelLocationIssue(item)) return true;
    if (item.level !== 'error') return false;
    const owner = item.omittedOwner;
    const mayBeElement = !owner?.entity || owner.entity === 'element-declaration';
    if (identity && owner && mayBeElement && (!owner.identity || owner.identity === identity)) return true;
    if (item.identity || (identity && owner?.identity && owner.identity !== identity && mayBeElement)) return false;
    if (item.entity === 'element-declaration' || (mayBeElement && isUnreadableUnit(item))) return true;
    return [...unknownKinds].some(kind => couldSupplyKind(item, kind));
  });
}

function modelIssue(item: ModelDiagnostic, index?: ModelIndex): ValidationIssue {
  const { entity, identity } = item[DIAGNOSTIC_UNIT] ?? item;
  const output = publicModelDiagnostic(item);
  const address = output[DIAGNOSTIC_UNIT]?.identity ?? output.identity;
  const unitPath = item.path || (index && entity && identity ? sourceModuleOf(index, entity, identity)?.path : undefined);
  return {
    level: item.level, code: item.code, path: unitPath ?? '',
    ...(address ? { identity: address } : {}),
    ...(item.line !== undefined ? { line: item.line } : {}),
    repair: item.repair,
    message: item.message, suggestion: item.suggestion,
  };
}

/** Contracts are addressed by Element identity; their storage unit comes from the model index. */
function validateElementContract(validator: Validator, identity: string, parsed: ParsedModel, modelDiagnostics?: ModelDiagnostic[]): ValidationReport {
  const duplicates = parsed.diagnostics.filter(item => item.code === 'IDENTITY_DUPLICATE'
    && item.entity === 'element-declaration' && item.identity === identity);
  if (duplicates.length) return { valid: false, issues: duplicates.map(item => modelIssue(item)),
    summary: { errors: duplicates.length, warnings: 0, info: 0 } };
  const element = parsed.model.elements.find(item => item.declaration.identity === identity);
  if (!element) {
    const issues = contractDiscoveryIssues(parsed, identity);
    if (issues.length) return { valid: false, issues: issues.map(item => modelIssue({ ...item, identity: item.omittedOwner?.identity })),
      summary: { errors: issues.length, warnings: 0, info: 0 } };
    const suggestions = nearestMatches(identity, validationContractElementIds(parsed).filter(isContractId));
    const message = `Unknown Element ${cliLiteral(contractLabel(parsed, identity))}.`;
    const suggestion = suggestions.length ? `Did you mean: ${suggestions.map(cliLiteral).join(', ')}?` : undefined;
    return { valid: false, issues: [{ level: 'error', code: 'TARGET_UNKNOWN', path: 'file', message, suggestion }], summary: { errors: 1, warnings: 0, info: 0 } };
  }
  const unitPath = parsed.index.moduleOf('element-declaration', identity)?.path ?? `elements/${identity}.md`;
  const kind = element.declaration.kind;
  const report = validator.validateElementContract(element, unitPath);
  const source = parsed.sources?.get(unitPath);
  for (const issue of report.issues) attachValidationRepair(issue, unitPath, source, false);
  const unresolvedKind = !parsed.index.moduleOf('element-kind', kind);
  const diagnostics = (modelDiagnostics ?? modelDiagnosticsByOwner(parsed)).filter(item => {
    const owner = item.omittedOwner ?? item;
    return owner.entity === 'element-declaration' && owner.identity === identity
      || owner.entity === 'element-kind' && owner.identity === kind
      || unresolvedKind && couldSupplyKind(item, kind);
  });
  const errors = diagnostics.filter(item => item.level === 'error').length;
  const warnings = diagnostics.filter(item => item.level === 'warning').length;
  return mergeValidationReports(report, {
    valid: errors === 0,
    issues: diagnostics.map(item => modelIssue(item, parsed.index)),
    summary: { errors, warnings, info: 0 },
  });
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
