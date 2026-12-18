import { ArtifactError } from '../../core/artifact-repair.js';
import { diagnostic, issueMessage, reportIssue, resultData, setExitCode } from '../../utils/output.js';
import type { Command } from 'commander';
import { compileChange } from '../../core/change-compiler.js';
import { elementReferences, referenceLocation } from '../../core/model/element-references.js';
import { formalBaselineDiagnostics, readFormalBaseline } from '../../core/model/formal-state.js';
import type { ElementDeclaration, SemanticModel } from '../../core/model/types.js';
import type { ChangeDiagnostic } from '../../core/semantic-diff.js';

export type RemovalDependencyType = 'descendant' | 'relationship' | 'reference';

export interface RemovalDependency {
  type: RemovalDependencyType;
  identity: string;
  detail: string;
}

export interface RemovalPlan {
  subject: { id: string; title: string };
  change: string | null;
  context: Array<{ type: 'parent'; identity: string; detail: string }>;
  handled: RemovalDependency[];
  unresolved: RemovalDependency[];
  requiredCount: number;
  diagnostics: ChangeDiagnostic[];
}

function dependencyKey(item: RemovalDependency): string {
  return `${item.type}:${item.identity}`;
}

function dependencies(model: SemanticModel, subject: string): RemovalDependency[] {
  const parents = new Map(model.elements.map(element => [element.declaration.identity, element.declaration.parent]));
  const result: RemovalDependency[] = [];

  for (const identity of parents.keys()) {
    if (identity === subject) continue;
    let parent = parents.get(identity) ?? null;
    while (parent) {
      if (parent === subject) {
        result.push({ type: 'descendant', identity: `element:${identity}`, detail: `${identity} remains contained by ${subject}` });
        break;
      }
      parent = parents.get(parent) ?? null;
    }
  }

  for (const relationship of model.relationships) {
    if (relationship.source !== subject && relationship.target !== subject) continue;
    result.push({
      type: 'relationship',
      identity: `relationship:${relationship.source}|${relationship.kind}|${relationship.target}`,
      detail: `${relationship.source} -[${relationship.kind}]-> ${relationship.target}`,
    });
  }
  for (const { source, target, section } of elementReferences(model)) {
    // The subject's own Definition and Contract disappear with its declaration.
    if (target !== subject || source === subject) continue;
    result.push({
      type: 'reference',
      identity: section === undefined ? `element:${source}` : `section:${source}#${section}`,
      detail: `${source} (${referenceLocation(section)}) references ${subject}`,
    });
  }
  return result.sort((left, right) => dependencyKey(left).localeCompare(dependencyKey(right)));
}

function findDeclaration(models: SemanticModel[], identity: string): ElementDeclaration | undefined {
  for (const model of models) {
    const found = model.elements.find(element => element.declaration.identity === identity);
    if (found) return found.declaration;
  }
  return undefined;
}

class RemovalQueryError extends Error {
  constructor(message: string, readonly issues: ChangeDiagnostic[]) {
    super(message);
  }
}

export async function planRemove(
  projectRoot: string,
  identity: string,
  change?: string,
): Promise<RemovalPlan> {
  const baseline = await readFormalBaseline(projectRoot);
  const diagnostics = formalBaselineDiagnostics(baseline).map(issue => ({ ...issue, source: 'formal' as const }));
  const errors = diagnostics.filter(item => item.level === 'ERROR');
  if (errors.length) throw new ArtifactError(errors.map(issueMessage).join('\n'), errors);
  const formal = baseline.parsed.model;
  const compiled = change ? await compileChange(projectRoot, change, { base: baseline.parsed }) : null;
  if (compiled && compiled.target === null) {
    throw new ArtifactError(compiled.diagnostics.map(issueMessage).join('\n'), compiled.diagnostics);
  }
  const target = compiled?.target ?? formal;
  const issues = compiled?.diagnostics ?? diagnostics;
  const subject = findDeclaration([target, formal], identity);
  if (!subject) throw new RemovalQueryError(`Element not found: ${identity}`, issues);

  const unresolved = dependencies(target, subject.identity);
  const unresolvedKeys = new Set(unresolved.map(dependencyKey));
  const handled = change ? dependencies(formal, subject.identity).filter(item => !unresolvedKeys.has(dependencyKey(item))) : [];
  const parent = findDeclaration([target, formal], subject.identity)?.parent ?? null;
  const parentElement = parent ? findDeclaration([target, formal], parent) : undefined;

  return {
    subject: { id: subject.identity, title: subject.title },
    change: change ?? null,
    context: parentElement ? [{ type: 'parent', identity: `element:${parentElement.identity}`, detail: parentElement.title }] : [],
    handled,
    unresolved,
    requiredCount: unresolved.length,
    diagnostics: issues,
  };
}

export function renderRemovalPlan(plan: Omit<RemovalPlan, 'diagnostics'>): string {
  const describe = (item: RemovalDependency) => `${item.type}: ${item.type === 'reference' ? item.detail : item.identity}`;
  const lines = [
    `Removal plan: ${plan.subject.id}`,
    `Required before target can validate: ${plan.requiredCount}`,
    '',
    'Handled',
    ...(plan.handled.length ? plan.handled.map(item => `  ✓ ${describe(item)}`) : ['  None.']),
    '',
    'Unresolved',
    ...(plan.unresolved.length ? plan.unresolved.map(item => `  - ${describe(item)}`) : ['  None.']),
  ];
  if (plan.context.length) lines.push('', 'Context', ...plan.context.map(item => `  ${item.type}: ${item.identity}`));
  return `${lines.join('\n')}\n`;
}

export function registerPlanRemoveCommand(arch: Command): void {
  arch
    .command('plan-remove <element-id>')
    .description('Plan explicit reconciliation required before removing an Element')
    .option('--change <name>', 'Analyze a selected active change target')
    .option('--json', 'Output structured JSON')
    .action(async (identity: string, options: { change?: string; json?: boolean }) => {
      try {
        const { diagnostics, ...result } = await planRemove(process.cwd(), identity, options.change);
        for (const issue of diagnostics) {
          reportIssue(issue, options.json, options.change ?? 'model');
        }
        if (options.json) resultData(result);
        else console.log(renderRemovalPlan(result).trimEnd());
        setExitCode(diagnostics.some(issue => issue.level === 'ERROR') ? 1 : 0);
      } catch (error) {
        if (error instanceof ArtifactError || error instanceof RemovalQueryError) {
          for (const issue of error.issues) reportIssue(issue, options.json, issue.source === 'formal' ? undefined : options.change);
        }
        if (!(error instanceof ArtifactError)) diagnostic((error as Error).message);
        setExitCode(1);
      }
    });
}
