import { diagnostic, reportDiagnostic } from '../utils/output.js';
import { cliLiteral } from '../utils/cli-text.js';
/**
 * Update Command
 *
 * Refreshes Xirang skills for configured tools.
 * Supports stale-config cleanup, default reconciliation, and smart update detection.
 */

import path from 'path';
import chalk from 'chalk';
import fs from 'node:fs';
import { createRequire } from 'module';
import { AI_TOOLS, XIRANG_DIR_NAME } from './config.js';
import { readGlobalConfigFile, saveGlobalConfig } from './global-config.js';
import { getAvailableTools } from './available-tools.js';
import { getConfiguredTools } from './shared/tool-detection.js';
import { ALL_WORKFLOWS, WORKFLOW_TO_SKILL_DIR } from './workflow-surface.js';
import { workspaceDirectoryExists } from './project-config-path.js';
import { loadProjectConfig } from './project-config.js';
import { syncHookDocumentation } from './hooks/workspace.js';
import { ArtifactSyncEngine, reportToolRefresh, requireToolDelivery } from './templates/sync-engine.js';
import { hasRetiredArtifactOwnership, hasRealArtifactParents } from './shared/artifact-ownership.js';

const require = createRequire(import.meta.url);
const { version: XIRANG_VERSION } = require('../../package.json');

/**
 * Options for the update command.
 */
export interface UpdateCommandOptions {
  /** Force update even when tools are up to date */
  force?: boolean;
}

/**
 * Scans installed workflow artifacts (skills and managed commands) across all configured tools.
 * Returns the union of detected workflow IDs that match ALL_WORKFLOWS.
 *
 */
export function scanInstalledWorkflows(projectPath: string, toolIds: string[]): string[] {
  const installed = new Set<string>();
  for (const toolId of toolIds) {
    const tool = AI_TOOLS.find((candidate) => candidate.value === toolId);
    if (!tool?.skillsDir) continue;
    const skillsRoot = path.join(projectPath, tool.skillsDir, 'skills');
    for (const workflowId of ALL_WORKFLOWS) {
      const skillFile = path.join(skillsRoot, WORKFLOW_TO_SKILL_DIR[workflowId], 'SKILL.md');
      if (fs.existsSync(skillFile)) installed.add(workflowId);
    }
  }
  return ALL_WORKFLOWS.filter((workflowId) => installed.has(workflowId));
}

export class UpdateCommand {
  private readonly force: boolean;

  constructor(options: UpdateCommandOptions = {}) {
    this.force = options.force ?? false;
  }

  async execute(projectPath: string): Promise<void> {
    const resolvedProjectPath = path.resolve(projectPath);
    const xirangPath = path.join(resolvedProjectPath, XIRANG_DIR_NAME);

    // 1. Check xirang directory exists
    if (!workspaceDirectoryExists(xirangPath)) {
      throw Object.assign(new Error(`Directory ${cliLiteral(resolvedProjectPath)} does not contain a Xirang workspace.`), {
        suggestion: 'Run `xirang setup` to set up the workspace.',
      });
    }

    const configuredTools = getConfiguredTools(resolvedProjectPath);
    const batch = ArtifactSyncEngine.planProject(resolvedProjectPath, configuredTools, XIRANG_VERSION);
    const { written: referencesWritten, syncTools } = await batch.syncReferences();
    if (referencesWritten) diagnostic(`Updated ${referencesWritten} shared reference file(s).`, 'REFERENCES_UPDATED');
    await syncHookDocumentation(resolvedProjectPath);
    loadProjectConfig(resolvedProjectPath, { reportMissing: true });

    // Clean obsolete settings independently of tool discovery.
    this.cleanupObsoleteConfigFields();

    if (configuredTools.length === 0) {
      await ArtifactSyncEngine.retireProjectReferences(resolvedProjectPath);
      diagnostic('No Agent tools are configured.', 'TOOL_NONE_CONFIGURED');
      return;
    }

    const summary = await syncTools(this.force);
    reportToolRefresh(summary);
    requireToolDelivery(summary);

    this.cleanupExpandedWorkflowRemnants(resolvedProjectPath, configuredTools);
    await ArtifactSyncEngine.retireProjectReferences(resolvedProjectPath);
    this.detectNewTools(resolvedProjectPath, configuredTools);
    this.displayExtraWorkflowsNote(resolvedProjectPath, configuredTools, ALL_WORKFLOWS);
  }

  /**
   * Detects new tool directories that aren't currently configured and displays a hint.
   */
  private detectNewTools(projectPath: string, configuredTools: string[]): void {
    const availableTools = getAvailableTools(projectPath);
    const configuredSet = new Set(configuredTools);

    const newTools = availableTools.filter((t) => !configuredSet.has(t.value));

    if (newTools.length > 0) {
      const newToolNames = newTools.map((tool) => tool.name);
      const isSingleTool = newToolNames.length === 1;
      const toolNoun = isSingleTool ? 'tool' : 'tools';
      const pronoun = isSingleTool ? 'it' : 'them';
      const message = `Detected new Agent ${toolNoun}: ${newToolNames.join(', ')}.`;
      reportDiagnostic({ code: 'TOOL_DISCOVERY', message, suggestion: `Run \`xirang setup\` to add ${pronoun}.` }, undefined, chalk.yellow(message));
    }
  }

  /**
   * Displays a note about extra workflows installed outside the fixed workflow set.
   */
  private displayExtraWorkflowsNote(
    projectPath: string,
    configuredTools: string[],
    profileWorkflows: readonly string[]
  ): void {
    const installedWorkflows = scanInstalledWorkflows(projectPath, configuredTools);
    const profileSet = new Set(profileWorkflows);
    const extraWorkflows = installedWorkflows.filter((w) => !profileSet.has(w));

    if (extraWorkflows.length > 0) {
      const message = `${extraWorkflows.length} extra skills are installed outside the standard set.`;
      reportDiagnostic({ code: 'TOOL_DISCOVERY', message, suggestion: 'Run `xirang update` to synchronize guidance.' }, undefined, chalk.dim(message));
    }
  }

  private cleanupObsoleteConfigFields(): void {
    const { raw, valid } = readGlobalConfigFile({ cleanup: true });
    if (!valid || !raw) return;
    const obsolete = ['profile', 'workflows', 'delivery'].filter(key => Object.hasOwn(raw, key));
    if (!obsolete.length) return;
    for (const key of obsolete) delete raw[key];
    saveGlobalConfig(raw);
    diagnostic(`Removed retired global configuration keys ${obsolete.map(cliLiteral).join(', ')}.`, 'GLOBAL_CONFIG_WARNING');
  }

  /**
   * Remove expanded workflow remnants: skill dirs and command files for
   * the 7 workflows that were removed from the registry.
   */
  private cleanupExpandedWorkflowRemnants(projectPath: string, configuredTools: readonly string[]): void {
    const removedSkillDirNames = [
      'opsx-new-change',
      'opsx-continue-change',
      'opsx-ff-change',
      'opsx-verify-change',
      'opsx-sync-specs',
      'opsx-bulk-archive-change',
      'opsx-onboard',
    ];

    const removedCommandSlugs = ['new', 'continue', 'ff', 'verify', 'sync', 'bulk-archive', 'onboard'];

    const toolDirs = [
      ['claude', '.claude', 'commands/xirang'],
      ['cursor', '.cursor', 'commands'],
      ['windsurf', '.windsurf', 'workflows'],
      ['codex', '.codex', ''],
      ['gemini', '.gemini', 'commands/xirang'],
      ['continue', '.continue', 'prompts'],
      ['cline', '.clinerules', 'workflows'],
    ] as const;
    const configured = new Set(configuredTools);
    let cleaned = 0;
    const remove = (file: string): boolean => {
      try {
        if (!hasRealArtifactParents(projectPath, file) || !fs.lstatSync(file).isFile() ||
          !hasRetiredArtifactOwnership(fs.readFileSync(file, 'utf8'), file)) return false;
        fs.unlinkSync(file);
        cleaned++;
        return true;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false;
        throw new Error(`Cannot remove retired artifact ${file}: ${(error as Error).message}`, { cause: error });
      }
    };
    try {
      for (const [toolId, legacyDir, commands] of toolDirs) {
        if (!configured.has(toolId)) continue;
        const base = path.join(projectPath, legacyDir);
        for (const name of removedSkillDirNames) {
          const dir = path.join(base, 'skills', name);
          if (!remove(path.join(dir, 'SKILL.md'))) continue;
          try { fs.rmdirSync(dir); } catch (error) {
            if (!['ENOENT', 'ENOTEMPTY', 'EEXIST'].includes((error as NodeJS.ErrnoException).code ?? '')) {
              throw new Error(`Cannot remove retired skill directory ${dir}: ${(error as Error).message}`, { cause: error });
            }
          }
        }
        if (!commands) continue;
        for (const slug of removedCommandSlugs) {
          const dir = path.join(base, commands);
          for (const ext of ['.md', '.toml', '.prompt', '.prompt.md']) {
            remove(path.join(dir, `xirang-${slug}${ext}`));
          }
          remove(path.join(dir, `${slug}.md`));
        }
      }
    } finally {
      if (cleaned) diagnostic(`Removed ${cleaned} retired workflow artifact(s).`, 'TOOL_ARTIFACTS_RETIRED');
    }
  }
}
