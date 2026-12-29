import { Command } from 'commander';
import { formatLocatedIssue, reportDiagnostic, reportIssue, resultData, setExitCode } from '../../utils/output.js';
import { readCurrentBaseline } from '../../core/model/current-model.js';
import { checkCurrentModel } from '../../core/validation/current-model.js';
import { ArtifactError } from '../../core/artifact-repair.js';
import { isEmptySemanticModel, type SemanticModel } from '../../core/model/types.js';
import { readExpectedModel } from '../expected-model.js';
import { failureHandled, invalidArgument } from './failure.js';
import { cliLiteral } from '../../utils/cli-text.js';

export type Source = { model: 'current' } | { model: 'expected'; change: string };
export interface Selection { source: Source; model: SemanticModel }

export async function readModel(root: string, change?: string): Promise<Selection | undefined> {
  if (change !== undefined) {
    const expected = await readExpectedModel(root, change);
    return expected && { source: { model: 'expected', change }, model: expected.target };
  }
  const { parsed } = await readCurrentBaseline(root);
  const diagnostics = checkCurrentModel(parsed);
  for (const issue of diagnostics) if (issue.level === 'warning') reportIssue(issue);
  const errors = diagnostics.filter(issue => issue.level === 'error');
  if (errors.length) throw new ArtifactError(errors.map(formatLocatedIssue).join('\n'), errors);
  return { source: { model: 'current' }, model: parsed.model };
}

export function numberOption(name: string, raw: string, min = 0): number {
  const n = Number(raw);
  if (!/^\d+$/.test(raw) || !Number.isSafeInteger(n) || n < min) {
    throw invalidArgument(name, `${cliLiteral(name)} requires a ${min ? 'positive' : 'non-negative'} integer.`);
  }
  return n;
}

export function sourceLine(source: Source): string {
  return source.model === 'expected' ? `Source: expected (${cliLiteral(source.change)})` : 'Source: current';
}

/** All single-model projections validate and identify the same complete source. */
export function query<T extends object>(command: Command,
  project: (model: SemanticModel, args: string[], options: ReturnType<Command['opts']>) => T,
  render: (data: T) => string,
): void {
  command.option('--change <name>', 'Read the complete Expected Semantic Model of an active Change instead of the current model.')
    .option('--json', 'Output as JSON.')
    .action(failureHandled(async (...args: unknown[]) => {
      const options = command.opts();
      const selected = await readModel(process.cwd(), options.change);
      if (!selected) return setExitCode(1);
      const { model, source } = selected;
      const data = project(model, args.slice(0, -2).flat().filter(v => v !== undefined) as string[], options);
      if (isEmptySemanticModel(model)) reportDiagnostic({
        code: 'MODEL_EMPTY', level: 'info', message: 'The Semantic Model has no semantic content.',
        suggestion: 'Continue Explore using authorized project evidence and record user confirmations; Propose can form the first Change without running Build.',
        scope: { kind: 'model', ref: source.model === 'current' ? 'current' : `expected:${source.change}` },
      });
      if (options.json) resultData({ source, ...data });
      else console.log(`${sourceLine(source)}\n${render(data)}`);
    }));
}
