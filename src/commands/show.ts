import { diagnostic, reportIssue, reportDiagnostic, resultData, setExitCode } from '../utils/output.js';
import { cliLiteral } from '../utils/cli-text.js';
import { projectChangePlan } from '../core/change-plan.js';
import path from 'path';
import { compileChangeDelta, projectedDeltaEntries } from '../core/change-compiler.js';
import type { DeltaEntry } from '../core/model/delta.js';
import { relationshipFromIdentity, type Relationship } from '../core/model/types.js';
import { serializeSemanticModel } from '../core/model/serializer.js';
import { CHANGE_LEGEND, changeCounts, changeObjects, renderChangeIndex, renderCounts } from '../core/change-diff-renderer.js';
import { XIRANG_DIR_NAME } from '../core/config.js';
import { isInteractive } from '../utils/interactive.js';
import { nearestMatches } from '../utils/match.js';
import { getAvailableChanges } from './workflow/shared.js';

type ReviewEntry = { entity: Exclude<DeltaEntry['entity'], 'relationship'>; identity: string; operation: DeltaEntry['operation'] } | (Relationship & {
  entity: 'relationship';
  operation: DeltaEntry['operation'];
});

interface ShowOptions {
  json?: boolean;
  editor?: boolean;
  noInteractive?: boolean;
}

export class ShowCommand {
  async execute(itemName?: string, options: ShowOptions = {}): Promise<void> {
    if (options.editor && !options.json) {
      reportDiagnostic({ code: 'ARGUMENT_INVALID', message: 'The editor projection option `--editor` requires `--json`.',
        suggestion: `Run ${cliLiteral(`xirang show ${itemName ?? '<change>'} --editor --json`)}.` });
      setExitCode(1);
      return;
    }
    if (!itemName && !isInteractive(options)) {
      this.printNonInteractiveHint();
      setExitCode(1);
      return;
    }
    const root = process.cwd();
    const changes = (await getAvailableChanges(root)).sort();
    if (!itemName) {
      if (changes.length === 0) {
        diagnostic('No active Changes are available to show.', 'CHANGE_REQUIRED');
        setExitCode(1);
        return;
      }
      const { select } = await import('@inquirer/prompts');
      itemName = await select<string>({
        message: 'Which Change should be shown?',
        choices: changes.map(id => ({ name: id, value: id })),
      });
    }

    if (!changes.includes(itemName)) {
      const suggestions = nearestMatches(itemName, changes);
      reportDiagnostic({ code: 'TARGET_UNKNOWN', message: `Unknown active Change ${cliLiteral(itemName)}.`,
        suggestion: suggestions.length ? 'Did you mean: ' + suggestions.map(cliLiteral).join(', ') + '?' : 'Check the identity and active Changes in this workspace.' });
      setExitCode(1);
      return;
    }

    const changeDir = path.join(root, XIRANG_DIR_NAME, 'changes', itemName);
    const plan = await projectChangePlan(changeDir, options.editor ? undefined : ['proposal.md']);
    const result = await compileChangeDelta(root, itemName, { plan });
    const { compiled } = result;
    for (const issue of compiled.diagnostics) reportIssue(issue);
    if (!compiled.valid || !compiled.target) {
      setExitCode(1);
      return;
    }
    if (options.editor) {
      const common = { change: itemName, title: compiled.title, valid: compiled.valid };
      const before = serializeSemanticModel(result.base.model);
      const after = serializeSemanticModel(compiled.target);
      const entries = projectedDeltaEntries(result);
      const sources = result.sources.map(source => {
        const paths = new Set(source.entities.map(({ entity, identity }) => {
          const host = identity.split('#')[0];
          if (entity === 'relationship') return `relationships/${relationshipFromIdentity(identity).kind}.yaml`;
          if (entity === 'element-kind' || entity === 'relationship-kind') return `metamodel/${host}.md`;
          return `elements/${host}.md`;
        }));
        return {
          path: source.path,
          entries: source.navigationOnly ? [] : source.entities.flatMap(({ entity, identity }): ReviewEntry[] => {
            const operation = entries.find(entry => entry.entity === entity && entry.identity === identity)?.operation;
            if (!operation) return [];
            if (entity !== 'relationship') return [{ entity, identity, operation }];
            return [{ entity, operation, ...relationshipFromIdentity(identity) }];
          }),
          before: [...paths].map(file => before.get(file)?.toString('utf8') ?? '').join('\n\n'),
          after: [...paths].map(file => after.get(file)?.toString('utf8') ?? '').join('\n\n'),
        };
      });
      resultData({ ...common, sources, plans: plan.plans });
      return;
    }

    const objects = changeObjects(compiled.diff);
    const counts = changeCounts(objects);
    const proposal = plan.plans.find(file => file.path === 'proposal.md')?.content ?? null;
    if (options.json) {
      resultData({ change: itemName, title: compiled.title, valid: compiled.valid, counts, objects, proposal });
      return;
    }
    console.log([
      `Change ${itemName}${compiled.title === itemName ? '' : ` — ${compiled.title}`}  valid`,
      renderCounts(counts),
      `objects (${CHANGE_LEGEND}):`,
      ...(objects.length ? renderChangeIndex(objects) : ['No change entries.']),
      '--- proposal.md ---',
    ].join('\n'));
    process.stdout.write(proposal ?? '(proposal.md not found)\n');
  }

  private printNonInteractiveHint(): void {
    reportDiagnostic({ code: 'CHANGE_REQUIRED', message: 'No Change was specified.', suggestion: 'Run `xirang show <change>` with an active Change name.' });
  }
}
