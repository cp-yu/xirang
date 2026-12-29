import {
  PROJECT_CONFIG_FUNCTIONAL_DEFAULTS, extensionConfigValues,
  type ProjectConfig,
} from './project-config.js';

export interface NormalizedProjectConfig {
  schema?: string;
  proseLanguage?: string;
  context?: string;
  decomposition?: string;
  modelMaintenance?: string;
  correctionReview?: string;
  optimizationReview?: string;
  model: {
    outline: {
      depth: number;
    };
  };
  extensions: string[];
  hooks: Record<string, string[]>;
  git: {
    isolation: 'ask' | 'branch' | 'worktree' | 'none';
    commitGuide?: string;
    merge: {
      strategy: 'no-ff' | 'ff-only' | 'squash';
    };
    branch: {
      deleteAfterArchive: boolean;
    };
  };
}

function normalizeString(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export function normalizeProjectConfig(config: ProjectConfig | null): NormalizedProjectConfig {
  const model = {
    outline: {
      depth:
        config?.model?.outline?.depth
        ?? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.model.outline.depth,
    },
  };

  const extensions = config?.extensions ?? [...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.extensions];
  const hooks = config?.hooks ?? {};
  const defaults = PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git;
  const git = {
    isolation: config?.git?.isolation ?? 'ask' as const,
    ...(config?.git?.commitGuide ? { commitGuide: config.git.commitGuide } : {}),
    merge: { strategy: config?.git?.merge?.strategy ?? defaults.merge.strategy },
    branch: { deleteAfterArchive: config?.git?.branch?.deleteAfterArchive ?? defaults.branch.deleteAfterArchive },
  };

  if (!config) {
    return { schema: 'semantic-model', model, extensions, hooks, git };
  }


  return {
    ...Object.fromEntries(Object.entries(config[extensionConfigValues] ?? {}).filter(([, value]) => value !== undefined)),
    schema: normalizeString(config.schema) ?? 'semantic-model',
    proseLanguage: normalizeString(config.proseLanguage),
    context: config.context,
    decomposition: config.decomposition,
    modelMaintenance: config.modelMaintenance,
    correctionReview: config.correctionReview,
    optimizationReview: config.optimizationReview,
    model,
    extensions,
    hooks,
    git,
  };
}
