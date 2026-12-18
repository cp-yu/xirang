import { diagnostic, reportIssue, reportDiagnostic, resultData, setExitCode } from '../utils/output.js';
import { projectChangePlan, readPlanFile } from '../core/change-plan.js';
import path from 'path';
import { compileChange, compileChangeDelta, projectedDeltaEntries } from '../core/change-compiler.js';
import { serializeSemanticModel } from '../core/model/serializer.js';
import { conciseDiffEntries } from '../core/change-diff-renderer.js';
import { XIRANG_DIR_NAME } from '../core/config.js';
import { isInteractive } from '../utils/interactive.js';
import { getActiveChangeIds } from '../utils/item-discovery.js';
import { nearestMatches } from '../utils/match.js';

interface ShowOptions {
  json?: boolean;
  review?: boolean;
  noInteractive?: boolean;
}

export class ShowCommand {
  async execute(itemName?: string, options: ShowOptions = {}): Promise<void> {
    if (!itemName) {
      if (isInteractive(options)) {
        const { select } = await import('@inquirer/prompts');
        const changes = await getActiveChangeIds();
        if (changes.length === 0) {
          diagnostic('No changes found.');
          setExitCode(1);
          return;
        }
        itemName = await select<string>({
          message: 'Pick a change',
          choices: changes.map(id => ({ name: id, value: id })),
        });
      } else {
        this.printNonInteractiveHint();
        setExitCode(1);
        return;
      }
    }

    const changes = await getActiveChangeIds();
    if (!changes.includes(itemName)) {
      const suggestions = nearestMatches(itemName, changes);
      reportDiagnostic({ code: 'UNKNOWN_ITEM', message: "Unknown item '" + itemName + "'",
        suggestion: suggestions.length ? 'Did you mean: ' + suggestions.join(', ') + '?' : 'Check the identity and active Changes in this workspace.' });
      setExitCode(1);
      return;
    }

    const changeDir = path.join(process.cwd(), XIRANG_DIR_NAME, 'changes', itemName);
    if (options.review && options.json) {
      const plan = await projectChangePlan(changeDir);
      const result = await compileChangeDelta(process.cwd(), itemName, { plan });
      const compiled = result.compiled;
      const common = { id: itemName, title: compiled.title, valid: compiled.valid };
      for (const issue of compiled.diagnostics) reportIssue(issue);
      if (!compiled.valid || !compiled.target) {
        setExitCode(1);
        return;
      }
      const before = serializeSemanticModel(result.base.model);
      const after = serializeSemanticModel(compiled.target);
      const entries = projectedDeltaEntries(result);
      const sources = result.sources.map(source => {
        const paths = new Set(source.entities.map(({ entity, identity }) => {
          const host = identity.split('#')[0];
          if (entity === 'relationship') return `relationships/${identity.split('\0')[1]}.yaml`;
          if (entity === 'element-kind' || entity === 'relationship-kind') return `metamodel/${host}.md`;
          return entity === 'authored-view' ? `views/${host}.md` : `elements/${host}.md`;
        }));
        return {
          path: source.path,
          entries: source.navigationOnly ? [] : source.entities.flatMap(({ entity, identity }) => {
            const operation = entries.find(entry => entry.entity === entity && entry.identity === identity)?.operation;
            return operation ? [{ entity, identity, operation }] : [];
          }),
          before: [...paths].map(file => before.get(file)?.toString('utf8') ?? '').join('\n\n'),
          after: [...paths].map(file => after.get(file)?.toString('utf8') ?? '').join('\n\n'),
        };
      });
      resultData({ ...common, sources, plans: plan.plans });
      return;
    }

    if (!options.json) {
      const { content, issue } = await readPlanFile(changeDir, 'proposal.md');
      if (issue) {
        reportIssue(issue, false);
        setExitCode(1);
        return;
      }
      console.log(content);
      return;
    }

    const compiled = await compileChange(process.cwd(), itemName);
    for (const issue of compiled.diagnostics) reportIssue(issue);
    if (!compiled.valid) { setExitCode(1); return; }
    resultData({
      id: itemName,
      title: compiled.title,
      valid: compiled.valid,
      summary: compiled.diff.summary,
      entries: conciseDiffEntries(compiled.diff),
    });
  }

  private printNonInteractiveHint(): void {
    reportDiagnostic({ code: 'CHANGE_REQUIRED', message: 'Nothing to show.', suggestion: 'Run xirang show <change> with an active Change name.' });
  }
}
