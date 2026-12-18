import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

// Exact, project-relative test ids. Discovery is independent of this inventory:
// adding a test requires deciding both its primary responsibility and its cost.
export const groups = {
  'semantic-model': {
    light: [
      'core/contract-links', 'core/model/business-specification', 'core/model/frontmatter', 'core/model/index-map',
      'core/model/kernel-e2e', 'core/model/parser', 'core/model/regression-removed-rules', 'core/model/repair',
      'core/model/serializer', 'core/model/serializer.pbt', 'core/model/validator', 'core/parsers/section-blocks',
      'core/semantic-diff', 'core/validation', 'core/validation.cross-check',
      'core/model/element-references',
    ],
    heavy: [],
  },
  'change-lifecycle': {
    light: [
      'cli-e2e/opsx-query', 'commands/candidate', 'commands/candidate-init', 'commands/candidate-status',
      'commands/diff', 'commands/record', 'commands/show', 'commands/validate.enriched-output',
      'core/archive/merge-message', 'core/artifact-graph/change-context', 'core/artifact-graph/definition',
      'core/artifact-graph/graph', 'core/artifact-graph/outputs', 'core/artifact-graph/state',
      'core/artifact-graph/workflow.integration', 'core/candidate-digest', 'core/candidate-history',
      'core/change-compiler', 'core/change-sync.partitions', 'core/list', 'core/model/candidate-partitions',
      'core/model/delta', 'core/model/sync-writer', 'core/parsers/task-structure', 'core/quality/protocol',
      'core/record/baseline', 'core/record/baseline.property', 'core/record/diff', 'core/record/document',
      'core/record/document.property', 'core/record/paths', 'core/record/structure', 'core/record/target',
      'core/record/validator', 'core/record/workspace', 'core/validation.delta-specs', 'integration/sync-workflow',
      'integration/validate-command', 'utils/change-utils', 'utils/record-discovery-isolation', 'utils/task-progress',
    ],
    heavy: [
      'commands/artifact-workflow', 'commands/candidate-promote', 'commands/candidate-validate', 'commands/expected',
      'commands/quality', 'commands/record-json', 'commands/validate', 'core/archive', 'core/archive-branch-merge',
      'core/expected-model-writeback', 'core/quality/engine', 'integration/archive-workflow', 'integration/exchange',
      'integration/record-workflow', 'integration/snack-workflow', 'integration/workspace-baseline',
    ],
  },
  'project-tooling': {
    light: [
      'core/available-tools', 'core/config-schema', 'core/global-config', 'core/project-config',
      'core/shared/tool-detection', 'core/templates/tool-profile', 'core/workflow-surface',
    ],
    heavy: [
      'cli-e2e/basic', 'commands/config', 'core/setup', 'core/templates/sync-engine', 'core/update',
      'core/workflow-installation', 'integration/commit-guide', 'integration/hooks-command',
    ],
  },
  'architecture-view': {
    light: [
      'commands/arch-outline', 'commands/arch-plan-remove', 'commands/arch-query', 'commands/arch-search',
      'commands/arch-snapshot', 'core/likec4/artifact-cache', 'core/likec4/generator', 'core/likec4/local-names',
      'core/likec4/runner-staleness', 'core/likec4/runtime-projection', 'core/view-likec4-once',
      'core/view-parse-count', 'unit/utils/architecture-validator',
    ],
    heavy: ['commands/arch-impact', 'core/likec4/generator-validate', 'core/likec4/reserved-names', 'core/view', 'integration/arch-command'],
  },
  'agent-work-surface': {
    light: [
      'core/shared/skill-generation', 'core/shared/subagent-generation', 'core/templates/apply-change',
      'core/templates/archive-change', 'core/templates/build', 'core/templates/design-record-reference',
      'core/templates/explore-template', 'core/templates/fragments/notation-consistency',
      'core/templates/fragments/xirang-fragments', 'core/templates/guidance-source', 'core/templates/manifest',
      'core/templates/optimizer-template', 'core/templates/propose-template', 'core/templates/reviewer-template',
      'core/templates/semantic-model-consistency', 'core/templates/skill-templates-parity', 'core/templates/snack-template',
      'core/templates/transforms', 'prompts/searchable-multi-select', 'skills/optimizer-skill-content',
      'skills/reviewer-skill-content', 'skills/reviewer-summary-schema', 'skills/semantic-model-consistency', 'ui/welcome-screen',
    ],
    heavy: ['skills/archive-skill-content', 'skills/skill-template-length-validation'],
  },
  'cli-and-utilities': {
    light: [
      'commands/completion', 'commands/retired-guidance-cli', 'core/completions/completion-provider',
      'core/completions/generators/bash-generator', 'core/completions/generators/fish-generator',
      'core/completions/generators/powershell-generator', 'core/completions/generators/zsh-generator',
      'core/completions/installers/bash-installer', 'core/completions/installers/fish-installer',
      'core/completions/installers/powershell-installer', 'core/completions/installers/zsh-installer',
      'core/completions/introspect', 'core/completions/introspect-regression', 'core/completions/positional-types',
      'integration/completion-output', 'integration/windows-definition-ci', 'utils/file-system', 'utils/interactive',
      'utils/marker-updates', 'utils/shell-detection', 'unit/test-suite',
    ],
    heavy: ['commands/output'],
  },
};

const adapter = 'integration/nvim-writeback';
const consumers = new Set([
  adapter, 'commands/arch-impact', 'commands/expected', 'commands/output', 'core/expected-model-writeback',
  'integration/archive-workflow', 'integration/commit-guide', 'integration/hooks-command',
  'integration/record-workflow', 'integration/workspace-baseline',
  // Source imports can also follow a diagnostic to a generated repair template.
  'commands/candidate-validate', 'commands/config', 'commands/record-json', 'commands/validate',
  'core/model/business-specification', 'core/model/repair',
]);

export function testId(file) {
  return path.relative(path.resolve('test'), file.replaceAll('\\', path.sep)).replaceAll('\\', '/').replace(/\.test\.ts$/, '');
}

/** @param {Record<string, { light: string[], heavy: string[] }>} [inventory] */
export function planTests(files, inventory = groups) {
  const plan = new Map([[adapter, { group: 'nvim', tier: 'heavy' }]]);
  for (const [group, tiers] of Object.entries(inventory)) {
    for (const tier of ['light', 'heavy']) {
      for (const id of tiers[tier]) {
        if (plan.has(id)) throw new Error(`Multiple assignments: test/${id}.test.ts`);
        plan.set(id, { group, tier });
      }
    }
  }
  const discovered = new Set(files.map(testId));
  for (const id of discovered) if (!plan.has(id)) throw new Error(`Unassigned file: test/${id}.test.ts`);
  for (const id of plan.keys()) if (!discovered.has(id)) throw new Error(`Missing file: test/${id}.test.ts`);
  return plan;
}

export function workerLimit(tier, cpus = os.availableParallelism(), raw = process.env.VITEST_MAX_WORKERS) {
  const override = Number(raw);
  return Number.isSafeInteger(override) && override > 0 ? override : Math.max(1, Math.min(cpus, { light: 8, heavy: 4, native: 2 }[tier]));
}

export function prepareTests(files) {
  if (!files.some(file => consumers.has(testId(file)))) return;
  const tsc = createRequire(import.meta.url).resolve('typescript/bin/tsc');
  console.log('Preparing core TypeScript and repair templates');
  execFileSync(process.execPath, [tsc, '--noEmitOnError', '-p', 'tsconfig.json'], { stdio: 'inherit' });
  execFileSync(process.execPath, [path.join('scripts', 'build-repair-templates.js')], { stdio: 'inherit' });
}
