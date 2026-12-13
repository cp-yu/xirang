import { readChangeTasks } from '../core/change-plan.js';
import { attachValidationRepair } from '../core/model/repair.js';
import { repairSuffix, type ArtifactRepair } from '../core/artifact-repair.js';
import { XIRANG_DIR_NAME } from '../core/config.js';
import ora from 'ora';
import { diagnostic } from '../utils/output.js';
import path from 'path';
import { listBoundRecords } from '../core/record/workspace.js';
import { parseDesignRecord } from '../core/record/document.js';
import { recordTargetIssues } from '../core/record/structure.js';
import { Validator } from '../core/validation/validator.js';
import { isInteractive } from '../utils/interactive.js';
import { isContractId, validationContractElementIds, getActiveChangeIds } from '../utils/item-discovery.js';
import { nearestMatches } from '../utils/match.js';
import type { ValidationIssue, ValidationReport } from '../core/validation/types.js';
import { readFormalSemanticModel, compileChangeDelta, type CompiledChange, type CompiledDelta } from '../core/change-compiler.js';
import { isUnreadableUnit, readDeltaFiles, type ParsedModel } from '../core/model/parser.js';
import { modelDiagnosticsByOwner, isFormalLocationIssue } from '../core/model/formal-state.js';
import { formalModuleOf, type ModelIndex } from '../core/model/index-map.js';
import { DIAGNOSTIC_UNIT, publicModelDiagnostic, type ModelDiagnostic } from '../core/model/types.js';
import { conciseDiffEntries, renderChangeDiff } from '../core/change-diff-renderer.js';
import { validateTaskStructure } from '../core/parsers/task-structure.js';

function taskCoverageWarnings({ base, delta }: CompiledDelta, references: ReadonlySet<string>): ValidationIssue[] {
  const removedElements = new Set(delta.entries
    .filter(entry => entry.entity === 'element-declaration' && entry.operation === 'REMOVED')
    .map(entry => entry.identity));
  const formalSections = new Map(removedElements.size === 0 ? [] : base.model.elements
    .filter(({ declaration }) => removedElements.has(declaration.identity))
    .map(({ declaration, sections }) => [declaration.identity, sections]));
  const warnings: ValidationIssue[] = [];
  for (const { entity, identity, operation } of delta.entries) {
    let message: string;
    if (entity === 'section') {
      if (references.has(identity) || (operation === 'REMOVED' && removedElements.has(identity.split('#', 1)[0]))) continue;
      message = `unreferenced-delta-section: No goal references Delta Section "${identity}" (${operation}).`;
    } else if (entity === 'element-declaration' && operation === 'REMOVED') {
      const sections = formalSections.get(identity);
      if (!sections?.length || sections.some(({ name }) => references.has(`${identity}#${name}`))) continue;
      message = `unreferenced-removed-element: No goal references a Formal Section of removed Element "${identity}".`;
    } else continue;
    warnings.push({ level: 'WARNING', path: 'tasks.md', identity, message });
  }
  return warnings;
}

type ItemType = 'change' | 'contract';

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
  durationMs: number;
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
      process.exitCode = 1;
      return;
    }

    // Direct item validation with type detection or override
    const typeOverride = this.normalizeType(options.type);
    if (options.type && !typeOverride) {
      diagnostic(`Invalid type '${options.type}'. Expected change|contract.`);
      process.exitCode = 1;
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
      message: 'What would you like to validate?',
      choices: [
        { name: 'All (changes + contracts)', value: 'all' },
        { name: 'All changes', value: 'changes' },
        { name: 'All Element Contracts', value: 'contracts' },
        { name: 'Pick a specific change or contract', value: 'one' },
      ],
    });

    if (choice === 'all') return this.runBulkValidation({ changes: true, contracts: true }, opts);
    if (choice === 'changes') return this.runBulkValidation({ changes: true, contracts: false }, opts);
    if (choice === 'contracts') return this.runBulkValidation({ changes: false, contracts: true }, opts);

    const [changes, base] = await Promise.all([getActiveChangeIds(), readFormalSemanticModel(process.cwd())]);
    const contracts = validationContractElementIds(base);
    const items: { name: string; value: { type: ItemType; id: string } }[] = [];
    items.push(...changes.map(id => ({ name: `change/${id}`, value: { type: 'change' as const, id } })));
    items.push(...contracts.map(id => ({ name: 'contract/' + contractLabel(base, id), value: { type: 'contract' as const, id } })));
    const discoveryIssues = contractDiscoveryIssues(base);
    // Discovering some selectable items does not make the collection complete.
    if (discoveryIssues.length) {
      if (items.length && !opts.json) diagnostic('The Contract list is incomplete. You can still validate a listed item.');
      this.reportContractDiscoveryIssues(discoveryIssues, opts.json);
    }
    if (items.length === 0) {
      if (!discoveryIssues.length) diagnostic('No items found to validate.');
      process.exitCode = 1;
      return;
    }
    const picked = await select<{ type: ItemType; id: string }>({ message: 'Pick an item', choices: items });
    await this.validateByType(picked.type, picked.id, opts, base);
  }

  private printNonInteractiveHint(): void {
    diagnostic('Nothing to validate. Try one of:');
    diagnostic('  xirang validate --all');
    diagnostic('  xirang validate --changes');
    diagnostic('  xirang validate --contracts');
    diagnostic('  xirang validate <item-name>');
    diagnostic('Or run in an interactive terminal.');
  }

  private async validateDirectItem(itemName: string, opts: { typeOverride?: ItemType; strict: boolean; json: boolean; preview?: boolean }): Promise<void> {
    if (opts.typeOverride === 'contract') {
      await this.validateByType('contract', itemName, opts);
      return;
    }
    const [changes, base] = await Promise.all([getActiveChangeIds(), readFormalSemanticModel(process.cwd())]);
    const contracts = validationContractElementIds(base);
    const isChange = changes.includes(itemName);
    const isContract = contracts.includes(itemName) || base.diagnostics.some(item =>
      item.omittedOwner?.entity === 'element-declaration' && item.omittedOwner.identity === itemName);

    const type = isChange ? 'change' : isContract ? 'contract' : undefined;

    if (!type) {
      if (this.reportContractDiscoveryIssues(contractDiscoveryIssues(base, itemName), opts.json, contractLabel(base, itemName))) {
        process.exitCode = 1;
        return;
      }
      diagnostic(`Unknown item '${itemName}'`);
      const suggestions = nearestMatches(itemName, [...changes, ...contracts.filter(isContractId)]);
      if (suggestions.length) diagnostic(`Did you mean: ${suggestions.join(', ')}?`);
      process.exitCode = 1;
      return;
    }

    if (isChange && isContract) {
      diagnostic(`Ambiguous item '${contractLabel(base, itemName)}' matches both a change and an Element Contract.`);
      diagnostic('Pass --type change|contract.');
      process.exitCode = 1;
      return;
    }

    await this.validateByType(type, itemName, opts, base);
  }

  private async validateExplicitChange(id: string, opts: { strict: boolean; json: boolean; preview?: boolean }): Promise<void> {
    const changes = await getActiveChangeIds();
    if (!changes.includes(id)) {
      diagnostic(`Unknown change '${id}'`);
      const suggestions = nearestMatches(id, changes);
      if (suggestions.length) diagnostic(`Did you mean: ${suggestions.join(', ')}?`);
      process.exitCode = 1;
      return;
    }

    await this.validateByType('change', id, opts);
  }

  private async validateByType(type: ItemType, id: string, opts: { strict: boolean; json: boolean; preview?: boolean }, base?: ParsedModel): Promise<void> {
    const validator = new Validator(opts.strict);
    if (type === 'change') {
      const changeDir = path.join(process.cwd(), XIRANG_DIR_NAME, 'changes', id);
      const start = Date.now();
      const result = await this.validateChangeWithPreview(validator, id, changeDir, base);
      const durationMs = Date.now() - start;
      if (opts.strict && result.report.summary.warnings) result.report.valid = false;
      this.printReport('change', id, result.report, durationMs, opts.json, opts.preview ? result.compiled : undefined);
      process.exitCode = result.report.valid ? 0 : 1;
      return;
    }
    const formal = base ?? await readFormalSemanticModel(process.cwd());
    const locationIssues = formal.diagnostics.filter(isFormalLocationIssue);
    if (this.reportContractDiscoveryIssues(locationIssues, opts.json, contractLabel(formal, id))) {
      process.exitCode = 1;
      return;
    }
    const start = Date.now();
    const report = validateElementContract(validator, id, formal);
    const durationMs = Date.now() - start;
    if (opts.strict && report.summary.warnings) report.valid = false;
    this.printReport('contract', contractLabel(formal, id), report, durationMs, opts.json);
    process.exitCode = report.valid ? 0 : 1;
  }

  private reportContractDiscoveryIssues(issues: ModelDiagnostic[], json: boolean, id?: string): boolean {
    if (!issues.length) return false;
    this.printReport('contract', id ?? issues[0].path, { valid: false, issues: issues.map(item => modelIssue(item)) }, 0, json);
    return true;
  }

  private printReport(type: ItemType, id: string, report: Pick<ValidationReport, 'valid' | 'issues'>, _durationMs: number, json: boolean, compiled?: CompiledChange): void {
    if (report.issues.length) {
      if (json) console.error(JSON.stringify({ id, type, issues: report.issues }));
      else for (const issue of report.issues) {
        const location = issue.line !== undefined ? `:${issue.line}` : issue.identity ? ` [${issue.identity.replaceAll('\0', ' / ')}]` : '';
        diagnostic(`${issue.level} ${id} ${issue.source ? `${issue.source}:` : ''}${issue.path}${location}: ${issue.message}${repairSuffix(issue)}`);
      }
    }
    if (compiled) console.log(json
      ? JSON.stringify({ summary: compiled.diff.summary, entries: conciseDiffEntries(compiled.diff) })
      : renderChangeDiff({ ...compiled.diff, valid: report.valid }).trimEnd());
  }

  private async validateChangeWithPreview(
    validator: Validator,
    id: string,
    changeDir: string,
    base?: ParsedModel,
  ): Promise<{ report: ValidationReport; compiled: CompiledChange }> {
    const deltaReadDiagnostics: ModelDiagnostic[] = [];
    const files = await readDeltaFiles(changeDir, deltaReadDiagnostics);
    const formal = base ?? await readFormalSemanticModel(process.cwd());
    const change = await compileChangeDelta(process.cwd(), id, { base: formal, deltaFiles: files, deltaReadDiagnostics });
    const { compiled } = change;
    const notation = await validator.validateChangeDeltaSpecs(changeDir, {
      files, hasUnreadableUnits: deltaReadDiagnostics.length > 0,
      reportedDiagnostics: compiled.diagnostics,
    });
    const notationReport = { ...notation, issues: notation.issues.map(item => ({ ...item, source: 'delta' as const })) };
    const compilerIssues: ValidationIssue[] = compiled.diagnostics.map(item => ({
      level: item.level,
      path: item.path,
      ...(item.source ? { source: item.source } : {}),
      ...(item.line !== undefined ? { line: item.line } : {}),
      ...(item.identity ? { identity: item.identity } : {}),
      repair: item.repair,
      message: `${item.code}: ${item.message}`,
    }));
    if (compiled.valid && compiled.target) {
      const records = `${XIRANG_DIR_NAME}/records`;
      const reportUnreadable = (message: string, filename?: string, repair?: ArtifactRepair) => {
        const path = filename ? `${records}/${filename}` : records;
        compilerIssues.push({ level: 'ERROR', path, repair, message: `UNREADABLE_RECORD: ${message}` });
      };
      try {
        const bindings = await listBoundRecords(process.cwd(), id, reportUnreadable, reportUnreadable);
        for (const { filename, bytes } of bindings) {
          const source = `${records}/${filename}`;
          try {
            const { payload } = parseDesignRecord(bytes, source);
            for (const message of recordTargetIssues(payload.structure, compiled.target)) {
              compilerIssues.push({ level: 'ERROR', path: source, message: `STRUCTURE_MISMATCH: ${message}` });
            }
          } catch (error) {
            compilerIssues.push({ level: 'ERROR', path: source, repair: (error as { repair?: ArtifactRepair }).repair, message: `INVALID_RECORD: ${(error as Error).message}` });
          }
        }
      } catch (error) {
        reportUnreadable((error as Error).message);
      }
    }
    const compilerReport: ValidationReport = {
      valid: compiled.valid && !compilerIssues.some(item => item.level === 'ERROR'),
      issues: compilerIssues,
      summary: {
        errors: compilerIssues.filter(item => item.level === 'ERROR').length,
        warnings: compilerIssues.filter(item => item.level === 'WARNING').length,
        info: 0,
      },
    };
    return { report: mergeValidationReports(notationReport, compilerReport,
      await this.validateTasksStructure(changeDir, change)), compiled };
  }

  private async validateTasksStructure(changeDir: string, change: CompiledDelta): Promise<ValidationReport> {
    let content: Buffer | undefined;
    try {
      content = await readChangeTasks(changeDir);
    } catch (cause) {
      return {
        valid: false,
        issues: [{ level: 'ERROR', path: 'tasks.md', message: `UNREADABLE_TASKS: Expected a readable tasks.md file. ${(cause as Error).message}` }],
        summary: { errors: 1, warnings: 0, info: 0 },
      };
    }
    if (content === undefined) {
      return { valid: true, issues: [], summary: { errors: 0, warnings: 0, info: 0 } };
    }

    const result = validateTaskStructure(content, change.taskSectionLookup());
    const issues: ValidationIssue[] = result.issues.map((issue) => ({
      level: issue.severity === 'error' ? 'ERROR' as const : 'WARNING' as const,
      path: 'tasks.md',
      ...(issue.line ? { line: issue.line } : {}),
      ...(issue.identity ? { identity: issue.identity } : {}),
      ...(issue.repair ? { repair: issue.repair } : {}),
      message: `${issue.code}: ${issue.message}`,
    }));

    issues.push(...taskCoverageWarnings(change, result.references));

    return {
      valid: result.valid,
      issues,
      summary: {
        errors: issues.filter((issue) => issue.level === 'ERROR').length,
        warnings: issues.filter((issue) => issue.level === 'WARNING').length,
        info: 0,
      },
    };
  }

  private async runBulkValidation(scope: { changes: boolean; contracts: boolean }, opts: { strict: boolean; json: boolean; concurrency?: string; noInteractive?: boolean }): Promise<void> {
    const spinner = !opts.json && !opts.noInteractive ? ora('Validating...').start() : undefined;
    const changeIds = scope.changes ? await getActiveChangeIds() : [];
    if (!scope.contracts && !changeIds.length) {
      spinner?.stop();
      process.exitCode = 0;
      return;
    }
    const base = await readFormalSemanticModel(process.cwd());
    const contractIds = scope.contracts ? validationContractElementIds(base) : [];
    const contractDiagnostics = contractIds.length ? modelDiagnosticsByOwner(base) : [];
    const unowned = scope.contracts && !changeIds.length ? contractDiscoveryIssues(base) : [];
    for (const item of unowned) {
      this.printReport('contract', item.path, { valid: false, issues: [modelIssue(item)] }, 0, opts.json);
    }

    const DEFAULT_CONCURRENCY = 6;
    const concurrency = normalizeConcurrency(opts.concurrency) ?? normalizeConcurrency(process.env.XIRANG_CONCURRENCY) ?? DEFAULT_CONCURRENCY;
    const validator = new Validator(opts.strict);
    const queue: Array<() => Promise<BulkItemResult>> = [];

    for (const id of changeIds) {
      queue.push(async () => {
        const start = Date.now();
        const changeDir = path.join(process.cwd(), XIRANG_DIR_NAME, 'changes', id);
        const { report } = await this.validateChangeWithPreview(validator, id, changeDir, base);
        const durationMs = Date.now() - start;
        return { id, type: 'change' as const, valid: report.valid && (!opts.strict || report.summary.warnings === 0), issues: report.issues, durationMs };
      });
    }
    for (const id of contractIds) {
      queue.push(async () => {
        const start = Date.now();
        const report = validateElementContract(validator, id, base, contractDiagnostics);
        const durationMs = Date.now() - start;
        return { id, type: 'contract' as const, valid: report.valid && (!opts.strict || report.summary.warnings === 0), issues: report.issues, durationMs };
      });
    }

    if (queue.length === 0) {
      spinner?.stop();
      process.exitCode = unowned.length ? 1 : 0;
      return;
    }

    const results: BulkItemResult[] = [];
    let index = 0;
    let running = 0;
    let passed = 0;
    let failed = 0;

    await new Promise<void>((resolve) => {
      const next = () => {
        while (running < concurrency && index < queue.length) {
          const currentIndex = index++;
          const task = queue[currentIndex];
          running++;
          if (spinner) spinner.text = `Validating (${currentIndex + 1}/${queue.length})...`;
          task()
            .then(res => {
              results.push(res);
              if (res.valid) passed++; else failed++;
            })
            .catch((error: any) => {
              const message = error?.message || 'Unknown error';
              const res: BulkItemResult = { id: getPlannedId(currentIndex, changeIds, contractIds) ?? 'unknown', type: getPlannedType(currentIndex, changeIds, contractIds) ?? 'change', valid: false, issues: [{ level: 'ERROR', path: 'file', message }], durationMs: 0 };
              results.push(res);
              failed++;
            })
            .finally(() => {
              running--;
              if (index >= queue.length && running === 0) resolve();
              else next();
            });
        }
      };
      next();
    });

    spinner?.stop();

    results.sort((a, b) => a.id.localeCompare(b.id));

    for (const result of results) {
      const label = result.type === 'contract' ? contractLabel(base, result.id) : result.id;
      this.printReport(result.type, label, result, result.durationMs, opts.json);
    }

    process.exitCode = failed > 0 || unowned.length ? 1 : 0;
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
    if (isFormalLocationIssue(item)) return true;
    if (item.level !== 'ERROR') return false;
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
  const unitPath = item.path || (index && entity && identity ? formalModuleOf(index, entity, identity)?.path : undefined);
  return {
    level: item.level, path: unitPath ?? '',
    ...(address ? { identity: address } : {}),
    ...(item.line !== undefined ? { line: item.line } : {}),
    repair: item.repair,
    message: `${item.code}: ${item.message}`,
  };
}

/** Contracts are addressed by Element identity; their storage unit comes from the model index. */
function validateElementContract(validator: Validator, identity: string, parsed: ParsedModel, modelDiagnostics?: ModelDiagnostic[]): ValidationReport {
  const duplicates = parsed.diagnostics.filter(item => item.code === 'DUPLICATE_FORMAL_IDENTITY'
    && item.entity === 'element-declaration' && item.identity === identity);
  if (duplicates.length) return { valid: false, issues: duplicates.map(item => modelIssue(item)),
    summary: { errors: duplicates.length, warnings: 0, info: 0 } };
  const element = parsed.model.elements.find(item => item.declaration.identity === identity);
  if (!element) {
    const issues = contractDiscoveryIssues(parsed, identity);
    if (issues.length) return { valid: false, issues: issues.map(item => modelIssue({ ...item, identity: item.omittedOwner?.identity })),
      summary: { errors: issues.length, warnings: 0, info: 0 } };
    const suggestions = nearestMatches(identity, validationContractElementIds(parsed).filter(isContractId));
    const message = `Element not found: ${contractLabel(parsed, identity)}${suggestions.length ? `. Did you mean: ${suggestions.join(', ')}?` : ''}`;
    return { valid: false, issues: [{ level: 'ERROR', path: 'file', message }], summary: { errors: 1, warnings: 0, info: 0 } };
  }
  const unitPath = parsed.index.moduleOf('element-declaration', identity)?.path ?? `elements/${identity}.md`;
  const kind = element.declaration.kind;
  const business = parsed.model.elementKinds.find(item => item.identity === kind)?.contractFormat === 'business-specification';
  const report = validator.validateElementContract(element, unitPath, business);
  const source = parsed.sources?.get(unitPath);
  for (const issue of report.issues) attachValidationRepair(issue, unitPath, source, false);
  const unresolvedKind = !parsed.index.moduleOf('element-kind', kind);
  const diagnostics = (modelDiagnostics ?? modelDiagnosticsByOwner(parsed)).filter(item => {
    const owner = item.omittedOwner ?? item;
    return owner.entity === 'element-declaration' && owner.identity === identity
      || owner.entity === 'element-kind' && owner.identity === kind
      || unresolvedKind && couldSupplyKind(item, kind);
  });
  const errors = diagnostics.filter(item => item.level === 'ERROR').length;
  const warnings = diagnostics.filter(item => item.level === 'WARNING').length;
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

function getPlannedId(index: number, changeIds: string[], contractIds: string[]): string | undefined {
  const totalChanges = changeIds.length;
  if (index < totalChanges) return changeIds[index];
  const contractIndex = index - totalChanges;
  return contractIds[contractIndex];
}

function getPlannedType(index: number, changeIds: string[], contractIds: string[]): ItemType | undefined {
  const totalChanges = changeIds.length;
  if (index < totalChanges) return 'change';
  const contractIndex = index - totalChanges;
  if (contractIndex >= 0 && contractIndex < contractIds.length) return 'contract';
  return undefined;
}
