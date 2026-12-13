import { XIRANG_DIR_NAME } from '../config.js';
import { promises as fs } from 'fs';
import path from 'path';
import { ValidationReport, ValidationIssue } from './types.js';
import {
  CONTRACT_STRUCTURE_GUIDANCE,
  MAX_SECTION_TEXT_LENGTH,
  SECTION_PROSE_EXAMPLE,
  VALIDATION_MESSAGES
} from './constants.js';
import {
  isMarkdownBlank,
  parseDeltaSpec,
  extractContractProse,
} from '../parsers/section-blocks.js';
import { attachModelRepair } from '../model/repair.js';
import { sectionNotationIssues } from '../model/delta.js';
import { compileChangeDelta, type CompileChangeOptions } from '../change-compiler.js';
import { changeRoot, DELTA_NOOP_MARKER } from '../model/paths.js';
import { splitFrontmatter } from '../model/frontmatter.js';
import { readEntity, readDeltaFiles } from '../model/parser.js';
import type { ChangeDiagnostic } from '../semantic-diff.js';
import { DIAGNOSTIC_CONTRACT, IDENTITY_PATTERN, type ModelElement } from '../model/types.js';
import { serializeContract } from '../model/serializer.js';
import { containsShallOrMust } from '../parsers/section-text.js';

export interface ChangeDeltaValidationContext {
  projectRoot?: string;
  allowAlreadyApplied?: boolean;
  files?: ReadonlyMap<string, string>;
  hasUnreadableUnits?: boolean;
  reportedDiagnostics?: readonly ChangeDiagnostic[];
}

export class Validator {
  private strictMode: boolean;

  constructor(strictMode: boolean = false) {
    this.strictMode = strictMode;
  }

  /** Only a full compilation of this snapshot can establish which units need no second pass. */
  async compileAndValidateDelta(
    projectRoot: string, changeName: string, options: CompileChangeOptions & { deltaFiles: ReadonlyMap<string, string> },
  ) {
    const files = new Map(options.deltaFiles.entries());
    const change = await compileChangeDelta(projectRoot, changeName, { ...options, deltaFiles: files });
    const { diagnostics } = change.compiled;
    // A rejected identity can stop parsing before Section notation is checked. Revisit
    // errored units in input order, without relying on a list of specific error codes.
    const errorPaths = new Set(diagnostics.filter(d => d.source === 'delta' && d.level === 'ERROR').map(d => d.path));
    const remaining = new Map([...files].filter(([file]) => errorPaths.has(file)));
    // Only an originally empty snapshot needs the .delta-noop check.
    if (files.size > 0 && remaining.size === 0) return { change, notation: this.createReport([]) };
    const notation = await this.validateChangeDeltaSpecs(changeRoot(projectRoot, changeName), {
      files: remaining,
      reportedDiagnostics: diagnostics,
      hasUnreadableUnits: !!options.deltaReadDiagnostics?.length,
      allowAlreadyApplied: options.allowAlreadyApplied,
    });
    return { change, notation };
  }

  /**
   * Notation-level validation of the Section deltas carried by the change's Element units.
   * Identity resolution against the Formal model belongs to `applySemanticDelta`, not here.
   */
  async validateChangeDeltaSpecs(changeDir: string, context?: ChangeDeltaValidationContext): Promise<ValidationReport> {
    const issues: ValidationIssue[] = [];
    const files = context?.files ?? await readDeltaFiles(changeDir);

    for (const [entryPath, unit, bodyStartLine] of elementDeltaUnits(files, context?.reportedDiagnostics !== undefined)) {
      const plan = parseDeltaSpec(unit);
      for (const notation of sectionNotationIssues(plan, entryPath, bodyStartLine)) {
        const { path, line, code, message } = notation;
        if (!context?.reportedDiagnostics?.some(issue => issue.source === 'delta' && issue.path === path && issue.line === line && issue.code === code)) {
          attachModelRepair(notation, files.get(entryPath)!, true);
          issues.push({ level: 'ERROR', path, line, message, repair: notation.repair });
        }
      }
    }

    if (!context?.allowAlreadyApplied && !context?.hasUnreadableUnits && files.size === 0 && !await declaresExplicitNoDelta(changeDir)) {
      issues.push({ level: 'ERROR', path: 'file', message: this.enrichTopLevelError('change', VALIDATION_MESSAGES.CHANGE_NO_DELTAS) });
    }

    return this.createReport(issues);
  }

  /** Element Contract validation over the IR; the Contract is the `## Specification` section alone. */
  validateElementContract(element: ModelElement, unitPath: string, business = false): ValidationReport {
    const issues: ValidationIssue[] = [];
    const owner = IDENTITY_PATTERN.test(element.declaration.identity) ? element.declaration.identity : undefined;
    if (element.sections.length === 0) {
      issues.push({ level: 'ERROR', path: unitPath, identity: owner, [DIAGNOSTIC_CONTRACT]: { business },
        message: `${VALIDATION_MESSAGES.CONTRACT_NO_SECTIONS}. ${CONTRACT_STRUCTURE_GUIDANCE}` });
    }
    const prose = extractContractProse(serializeContract(element));
    for (const [index, section] of element.sections.entries()) {
      const identity = owner && owner + '#' + section.name;
      const text = prose[index] ?? '';
      if (!containsShallOrMust(text)) {
        const requirement = text ? VALIDATION_MESSAGES.SECTION_NO_SHALL : VALIDATION_MESSAGES.SECTION_EMPTY;
        const occurrence = element.sections.slice(0, index).filter(item => item.name === section.name).length;
        issues.push({ level: 'ERROR', path: unitPath, identity,
          [DIAGNOSTIC_CONTRACT]: { business, section: section.name, occurrence },
          message: `Section "${section.name}": ${requirement}. ${SECTION_PROSE_EXAMPLE}` });
      }
      if (section.body.length > MAX_SECTION_TEXT_LENGTH) {
        issues.push({ level: 'INFO', path: unitPath, identity, message: `Section "${section.name}": ${VALIDATION_MESSAGES.SECTION_TOO_LONG}` });
      }
    }
    return this.createReport(issues);
  }

  private enrichTopLevelError(itemId: string, baseMessage: string): string {
    const msg = baseMessage.trim();
    if (msg === VALIDATION_MESSAGES.CHANGE_NO_DELTAS) {
      return `${msg}. ${VALIDATION_MESSAGES.GUIDE_NO_DELTAS}`;
    }
    return msg;
  }

  private createReport(issues: ValidationIssue[]): ValidationReport {
    const errors = issues.filter(i => i.level === 'ERROR').length;
    const warnings = issues.filter(i => i.level === 'WARNING').length;
    const info = issues.filter(i => i.level === 'INFO').length;
    
    const valid = this.strictMode 
      ? errors === 0 && warnings === 0
      : errors === 0;
    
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

  isValid(report: ValidationReport): boolean {
    return report.valid;
  }
}

/** `.delta-noop` is the explicit declaration that a Change intentionally carries no Semantic Delta. */
async function declaresExplicitNoDelta(changeDir: string): Promise<boolean> {
  return fs.lstat(path.join(changeDir, DELTA_NOOP_MARKER)).then(stat => stat.isFile()).catch(() => false);
}

/** Section notation applies by declared entity, independent of which partition holds the unit. */
function elementDeltaUnits(files: ReadonlyMap<string, string>, alreadyRead: boolean): Array<[string, string, number]> {
  return [...files].flatMap(([file, content]): Array<[string, string, number]> => {
    const split = splitFrontmatter(content, file, alreadyRead ? null : undefined);
    return split.ok && readEntity(split.data) === 'element-declaration'
      && !isMarkdownBlank(split.body) ? [[file, split.body, split.bodyStartLine]] : [];
  });
}
