import { ArtifactError } from '../../core/artifact-repair.js';
import { issueMessage, reportIssue, resultData, setExitCode } from '../../utils/output.js';
import type { Command } from 'commander';
import { compileChangeDelta } from '../../core/change-compiler.js';
import { elementReferences } from '../../core/model/element-references.js';
import { currentBaselineDiagnostics, readCurrentBaseline } from '../../core/model/current-model.js';
import type { ElementDeclaration, SemanticModel } from '../../core/model/types.js';
import type { ChangeDiagnostic } from '../../core/semantic-diff.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import { requireActiveChange } from './active-change.js';
import { requireElementIdentities } from './element-lookup.js';
import { ArchFailure, failureHandled } from './failure.js';

type ReferenceLocation = { in: 'definition' } | { in: 'section'; title: string };

export interface RemovalDependencies {
  count: number;
  relationships: Array<{ source: string; kind: string; target: string }>;
  references: Array<{ source: string; at: ReferenceLocation }>;
  descendants: string[];
}

export interface RemovalPlan {
  subject: { identity: string; title: string };
  analysis: { mode: 'current-only' } | ({ mode: 'against-change'; change: string } & (
    { complete: false; reason: string } | { complete?: never; reason?: never }
  ));
  unresolved: RemovalDependencies;
  /** Null when no Change was selected: handled dependencies were not analysed. */
  handled: RemovalDependencies | null;
  /** Context, not a dependency. */
  parent: string | null;
}

/** The plan plus the compilation diagnostics, which are reported beside it rather than inside it. */
export interface RemovalAnalysis {
  plan: RemovalPlan;
  diagnostics: ChangeDiagnostic[];
}

function locationKey(at: ReferenceLocation): string {
  return at.in === 'definition' ? 'definition' : `section:${at.title}`;
}

const dependencyKeys = {
  descendant: (identity: string) => `descendant:${identity}`,
  relationship: (item: { source: string; kind: string; target: string }) => `relationship:${item.source}\0${item.kind}\0${item.target}`,
  reference: (item: { source: string; at: ReferenceLocation }) => `reference:${item.source}\0${locationKey(item.at)}`,
};

function dependencies(model: SemanticModel, subject: string): RemovalDependencies {
  const childrenOf = new Map<string, string[]>();
  for (const { declaration } of model.elements) {
    if (declaration.parent === null) continue;
    const children = childrenOf.get(declaration.parent);
    if (children) children.push(declaration.identity);
    else childrenOf.set(declaration.parent, [declaration.identity]);
  }
  const descendants: string[] = [];
  const seenDescendants = new Set([subject]);
  const remaining = [...(childrenOf.get(subject) ?? [])];
  while (remaining.length) {
    const identity = remaining.pop()!;
    // A materialized target may still have a containment cycle and diagnostics.
    if (seenDescendants.has(identity)) continue;
    seenDescendants.add(identity);
    descendants.push(identity);
    for (const child of childrenOf.get(identity) ?? []) remaining.push(child);
  }
  descendants.sort(compareCodePoints);

  const relationships = model.relationships
    .filter(relationship => relationship.source === subject || relationship.target === subject)
    .map(({ source, kind, target }) => ({ source, kind, target }))
    .sort((left, right) => compareCodePoints(dependencyKeys.relationship(left), dependencyKeys.relationship(right)));

  const references: RemovalDependencies['references'] = [];
  const seen = new Set<string>();
  for (const { source, target, section } of elementReferences(model)) {
    // The subject's own Definition and Contract disappear with its declaration.
    if (target !== subject || source === subject) continue;
    const reference = { source, at: section === undefined ? { in: 'definition' as const } : { in: 'section' as const, title: section } };
    const key = dependencyKeys.reference(reference);
    if (seen.has(key)) continue;
    seen.add(key);
    references.push(reference);
  }
  references.sort((left, right) => compareCodePoints(dependencyKeys.reference(left), dependencyKeys.reference(right)));

  return { count: descendants.length + relationships.length + references.length, relationships, references, descendants };
}

function withoutResolved(current: RemovalDependencies, unresolved: RemovalDependencies): RemovalDependencies {
  const still = new Set([
    ...unresolved.descendants.map(dependencyKeys.descendant),
    ...unresolved.relationships.map(dependencyKeys.relationship),
    ...unresolved.references.map(dependencyKeys.reference),
  ]);
  const descendants = current.descendants.filter(identity => !still.has(dependencyKeys.descendant(identity)));
  const relationships = current.relationships.filter(item => !still.has(dependencyKeys.relationship(item)));
  const references = current.references.filter(item => !still.has(dependencyKeys.reference(item)));
  return { count: descendants.length + relationships.length + references.length, relationships, references, descendants };
}

function findDeclaration(models: SemanticModel[], identity: string): ElementDeclaration | undefined {
  for (const model of models) {
    const found = model.elements.find(element => element.declaration.identity === identity);
    if (found) return found.declaration;
  }
  return undefined;
}

/** A failed lookup keeps the source diagnostics gathered so far, so they are not lost with the plan. */
class RemovalQueryError extends ArchFailure {
  constructor(failure: ArchFailure, readonly issues: ChangeDiagnostic[]) {
    super(failure.diagnostics);
  }
}

export async function planRemove(
  projectRoot: string,
  identity: string,
  change?: string,
): Promise<RemovalAnalysis> {
  if (change !== undefined) await requireActiveChange(projectRoot, change);
  const baseline = await readCurrentBaseline(projectRoot);
  const diagnostics = currentBaselineDiagnostics(baseline).map(issue => ({ ...issue, source: 'current' as const }));
  if (diagnostics.some(issue => issue.level === 'error')) {
    throw new ArtifactError(diagnostics.map(issueMessage).join('\n'), diagnostics);
  }
  const current = baseline.parsed.model;
  const compilation = change ? await compileChangeDelta(projectRoot, change, { base: baseline.parsed }) : null;
  const compiled = compilation?.compiled;
  if (compiled && compiled.target === null) {
    throw new ArtifactError(compiled.diagnostics.map(issueMessage).join('\n'), compiled.diagnostics);
  }
  const target = compiled?.target ?? current;
  const issues = compiled?.diagnostics ?? diagnostics;
  const models = [target, current];
  try {
    requireElementIdentities(models, [identity]);
  } catch (error) {
    if (error instanceof ArchFailure) throw new RemovalQueryError(error, issues);
    throw error;
  }
  const subject = findDeclaration(models, identity)!;

  const unresolved = dependencies(target, subject.identity);
  const rejected = compilation?.applicationDiagnostics.filter(issue => issue.level === 'error') ?? [];
  const partial = rejected.length === 0 ? {} : {
    complete: false as const,
    reason: `Not all Semantic Delta operations were applied (${rejected[0].code}${rejected.length > 1 ? ` and ${rejected.length - 1} more errors` : ''})`,
  };
  return {
    plan: {
      subject: { identity: subject.identity, title: subject.title },
      analysis: change ? { mode: 'against-change', change, ...partial } : { mode: 'current-only' },
      unresolved,
      handled: change ? withoutResolved(dependencies(current, subject.identity), unresolved) : null,
      parent: subject.parent,
    },
    diagnostics: issues,
  };
}

function dependencyLines(dependencies: RemovalDependencies, indentation: string): string[] {
  const lines: string[] = [];
  if (dependencies.relationships.length) {
    lines.push(`${indentation}relationships:`,
      ...dependencies.relationships.map(item => `${indentation}  ${item.source} --${item.kind}--> ${item.target}`));
  }
  if (dependencies.references.length) {
    lines.push(`${indentation}references:`, ...dependencies.references.map(item =>
      `${indentation}  ${item.source} (${item.at.in === 'definition' ? 'Definition' : `Section: ${item.at.title}`})`));
  }
  if (dependencies.descendants.length) {
    lines.push(`${indentation}descendants:`, ...dependencies.descendants.map(identity => `${indentation}  ${identity}`));
  }
  return lines;
}

export function renderRemovalPlan(plan: RemovalPlan): string {
  const { analysis } = plan;
  const mode = analysis.mode === 'current-only' ? 'current-only (no --change)' : `against-change ${analysis.change}`;
  const partial = analysis.mode === 'against-change' && analysis.complete === false
    ? `; complete: false; reason: ${analysis.reason}` : '';
  const lines = [
    `plan-remove ${plan.subject.identity}   analysis: ${mode}${partial}`,
    `title: ${plan.subject.title}`,
    `unresolved: ${plan.unresolved.count}`,
    ...dependencyLines(plan.unresolved, '  '),
  ];
  if (plan.handled === null) lines.push('handled: not analysed (no --change)');
  else lines.push(`handled: ${plan.handled.count}`, ...dependencyLines(plan.handled, '  '));
  lines.push(`context (not a dependency): parent=${plan.parent ?? '(none)'}`);
  return lines.join('\n');
}

export function registerPlanRemoveCommand(arch: Command): void {
  arch
    .command('plan-remove <element-id>')
    .description('Plan the reconciliation needed before removing an Element.')
    .option('--change <name>', 'Analyze the Expected Semantic Model of the named active Change.')
    .option('--json', 'Output as JSON.')
    .action(failureHandled(async (identity: string, options: { change?: string; json?: boolean }) => {
      try {
        const { plan, diagnostics } = await planRemove(process.cwd(), identity, options.change);
        for (const issue of diagnostics) {
          reportIssue(issue, options.json, options.change ?? 'model');
        }
        if (options.json) resultData(plan);
        else console.log(renderRemovalPlan(plan));
        setExitCode(diagnostics.some(issue => issue.level === 'error') ? 1 : 0);
      } catch (error) {
        if (error instanceof ArtifactError || error instanceof RemovalQueryError) {
          for (const issue of error.issues) reportIssue(issue, options.json, issue.source === 'current' ? undefined : options.change);
        }
        if (!(error instanceof ArtifactError)) throw error;
        setExitCode(1);
      }
    }));
}
