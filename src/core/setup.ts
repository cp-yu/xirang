import { CliError } from '../utils/diagnostic-registry.js';
import { diagnostic, reportDiagnostic } from '../utils/output.js';
import { cliLiteral } from '../utils/cli-text.js';
/**
 * Setup Command
 *
 * Sets up Xirang with managed workflow skills.
 * This is the sole project and tool setup command.
 */

import path from 'path';
import ora from 'ora';
import { gitOutput } from './quality/baseline.js';
import { ensureExchange } from './exchange.js';
import { createRequire } from 'module';
import { FileSystemUtils } from '../utils/file-system.js';
import {
  AI_TOOLS,
  XIRANG_DIR_NAME,
  AIToolOption,
} from './config.js';
import { PALETTE } from './styles/palette.js';
import { isInteractive } from '../utils/interactive.js';
import { serializeConfig } from './config-prompts.js';
import { promises as fs } from 'node:fs';
import { projectConfigPath, workspaceDirectoryExists } from './project-config-path.js';
import { loadProjectConfig, readProjectConfigFile, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS } from './project-config.js';
import {
  getToolsWithSkillsDir,
  getToolStates,
  type ToolSkillStatus,
} from './shared/index.js';
import { getAvailableTools } from './available-tools.js';
import { installGitExtension, syncHookDocumentation } from './hooks/workspace.js';
import { ArtifactSyncEngine, reportToolRefresh, requireToolDelivery } from './templates/sync-engine.js';
const require = createRequire(import.meta.url);
const { version: XIRANG_VERSION } = require('../../package.json');

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const DEFAULT_SCHEMA = 'semantic-model';

const PROGRESS_SPINNER = {
  interval: 80,
  frames: ['░░░', '▒░░', '▒▒░', '▒▒▒', '▓▒▒', '▓▓▒', '▓▓▓', '▒▓▓', '░▒▓'],
};

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

type SetupCommandOptions = {
  tools?: string;
  force?: boolean;
  interactive?: boolean;
};

// -----------------------------------------------------------------------------
// Setup Command Class
// -----------------------------------------------------------------------------

export class SetupCommand {
  private readonly toolsArg?: string;
  private readonly force: boolean;
  private readonly interactiveOption?: boolean;

  constructor(options: SetupCommandOptions = {}) {
    this.toolsArg = options.tools;
    this.force = options.force ?? false;
    this.interactiveOption = options.interactive;
  }

  async execute(targetPath: string): Promise<void> {
    const projectPath = path.resolve(targetPath);
    const xirangDir = XIRANG_DIR_NAME;
    const xirangPath = path.join(projectPath, xirangDir);

    const extendMode = workspaceDirectoryExists(xirangPath);

    // Detect available tools in the project (task 7.1)
    const detectedTools = getAvailableTools(projectPath);

    // Show animated welcome screen (interactive mode only)
    const canPrompt = this.canPromptInteractively();
    if (canPrompt) {
      const { showWelcomeScreen } = await import('../ui/welcome-screen.js');
      await showWelcomeScreen();
    }

    const proseLanguage = await this.promptForProseLanguage(projectPath);

    // Get tool states before processing
    const toolStates = getToolStates(projectPath);

    // Get tool selection (pass detected tools for pre-selection)
    const selectedToolIds = await this.getSelectedTools(toolStates, extendMode, detectedTools, projectPath);

    // Validate selected tools
    this.validateTools(selectedToolIds);

    const batch = ArtifactSyncEngine.planProject(projectPath, selectedToolIds, XIRANG_VERSION, true);
    ArtifactSyncEngine.checkProjectReferenceDirectories(projectPath, batch.references);

    // Permission probing can create parents, so it must follow read-only validation.
    if (!(await FileSystemUtils.ensureWritePermissions(projectPath))) {
      throw new CliError('PROJECT_NOT_WRITABLE', `Cannot write to project root directory ${cliLiteral(projectPath)} because of insufficient permissions.`);
    }

    // Create directory structure and config
    await this.createDirectoryStructure(xirangPath, extendMode);
    await ensureExchange(projectPath);

    await installGitExtension(projectPath);
    await syncHookDocumentation(projectPath);
    const { syncTools } = await batch.syncReferences();
    const results = await syncTools(true);
    reportToolRefresh(results);

    // Configuration is independent of tool delivery. Preserve both failures.
    const extensions = await this.createConfig(projectPath, proseLanguage).catch(error => {
      requireToolDelivery(results, error);
      throw error;
    });
    requireToolDelivery(results);
    await this.displaySuccessMessage(projectPath, extensions);
  }

  // ═══════════════════════════════════════════════════════════
  // VALIDATION & SETUP
  // ═══════════════════════════════════════════════════════════

  private canPromptInteractively(): boolean {
    if (this.interactiveOption === false) return false;
    if (this.toolsArg !== undefined) return false;
    return isInteractive({ interactive: this.interactiveOption });
  }

  // ═══════════════════════════════════════════════════════════
  // TOOL SELECTION
  // ═══════════════════════════════════════════════════════════

  private async getSelectedTools(
    toolStates: Map<string, ToolSkillStatus>,
    extendMode: boolean,
    detectedTools: AIToolOption[],
    projectPath: string
  ): Promise<string[]> {
    // Check for --tools flag first
    const nonInteractiveSelection = this.resolveToolsArg();
    if (nonInteractiveSelection !== null) {
      return nonInteractiveSelection;
    }

    const validTools = getToolsWithSkillsDir();
    const detectedToolIds = new Set(detectedTools.map((t) => t.value));
    const configuredToolIds = new Set(
      [...toolStates.entries()]
        .filter(([, status]) => status.configured)
        .map(([toolId]) => toolId)
    );
    const shouldPreselectDetected = !extendMode && configuredToolIds.size === 0;
    const canPrompt = this.canPromptInteractively();

    if (!canPrompt) {
      throw new CliError('ARGUMENT_INVALID',
        `Non-interactive setup requires \`--tools\` with one of ${['all', 'none', ...validTools].map(cliLiteral).join(', ')}.`
      );
    }

    if (validTools.length === 0) {
      throw new CliError('TOOL_NONE_AVAILABLE',
        'No Agent tools are available for skill generation.'
      );
    }

    // Interactive mode: show searchable multi-select
    const { searchableMultiSelect } = await import('../prompts/searchable-multi-select.js');

    // Build choices: pre-select configured tools; keep detected tools visible but unselected.
    const sortedChoices = validTools
      .map((toolId) => {
        const tool = AI_TOOLS.find((t) => t.value === toolId);
        const status = toolStates.get(toolId);
        const configured = status?.configured ?? false;
        const detected = detectedToolIds.has(toolId);

        return {
          name: tool?.name || toolId,
          value: toolId,
          configured,
          detected: detected && !configured,
          preSelected: configured || (shouldPreselectDetected && detected && !configured),
        };
      })
      .sort((a, b) => {
        // Configured tools first, then detected (not configured), then everything else.
        if (a.configured && !b.configured) return -1;
        if (!a.configured && b.configured) return 1;
        if (a.detected && !b.detected) return -1;
        if (!a.detected && b.detected) return 1;
        return 0;
      });

    const configuredNames = validTools
      .filter((toolId) => configuredToolIds.has(toolId))
      .map((toolId) => AI_TOOLS.find((t) => t.value === toolId)?.name || toolId);

    if (configuredNames.length > 0) {
      console.log(`Xirang configured: ${configuredNames.join(', ')} (pre-selected)`);
    }

    const detectedOnlyNames = detectedTools
      .filter((tool) => !configuredToolIds.has(tool.value))
      .map((tool) => tool.name);

    if (detectedOnlyNames.length > 0) {
      const detectionLabel = shouldPreselectDetected
        ? 'pre-selected for first-time setup'
        : 'not pre-selected';
      console.log(`Detected tool directories: ${detectedOnlyNames.join(', ')} (${detectionLabel})`);
    }

    const selectedTools = await searchableMultiSelect({
      message: `Select tools to set up (${validTools.length} available)`,
      pageSize: 15,
      choices: sortedChoices,
      validate: (selected: string[]) => selected.length > 0 || 'Select at least one tool',
    });

    if (selectedTools.length === 0) {
      throw new CliError('ARGUMENT_INVALID', 'At least one Agent tool must be selected.');
    }

    return selectedTools;
  }

  private resolveToolsArg(): string[] | null {
    if (typeof this.toolsArg === 'undefined') {
      return null;
    }

    const raw = this.toolsArg.trim();
    if (raw.length === 0) {
      throw new CliError('ARGUMENT_INVALID',
        `Option \`--tools\` requires a value from ${['all', 'none', ...getToolsWithSkillsDir()].map(cliLiteral).join(', ')}.`
      );
    }

    const availableTools = getToolsWithSkillsDir();
    const availableSet = new Set(availableTools);
    const availableList = ['all', 'none', ...availableTools].map(cliLiteral).join(', ');

    const lowerRaw = raw.toLowerCase();
    if (lowerRaw === 'all') {
      return availableTools;
    }

    if (lowerRaw === 'none') {
      return [];
    }

    const tokens = raw
      .split(',')
      .map((token) => token.trim())
      .filter((token) => token.length > 0);

    if (tokens.length === 0) {
      throw new CliError('ARGUMENT_INVALID',
        `Option \`--tools\` requires at least one value from ${availableList}.`
      );
    }

    const normalizedTokens = tokens.map((token) => token.toLowerCase());

    if (normalizedTokens.some((token) => token === 'all' || token === 'none')) {
      throw new CliError('ARGUMENT_INVALID', `The reserved values \`all\` and \`none\` cannot be combined with other values for \`--tools\`; supported values are ${availableList}.`);
    }

    const invalidTokens = tokens.filter(
      (_token, index) => !availableSet.has(normalizedTokens[index])
    );

    if (invalidTokens.length > 0) {
      throw new CliError('ARGUMENT_INVALID',
        `Invalid Agent tool selection ${invalidTokens.map(cliLiteral).join(', ')}; supported values are ${availableList}.`
      );
    }

    // Deduplicate while preserving order
    const deduped: string[] = [];
    for (const token of normalizedTokens) {
      if (!deduped.includes(token)) {
        deduped.push(token);
      }
    }

    return deduped;
  }

  private validateTools(toolIds: string[]): void {
    for (const toolId of toolIds) {
      const tool = AI_TOOLS.find((t) => t.value === toolId);
      if (!tool) {
        const validToolIds = getToolsWithSkillsDir();
        throw new CliError('ARGUMENT_INVALID',
          `Unknown Agent tool ${cliLiteral(toolId)}; supported tools are ${validToolIds.map(cliLiteral).join(', ')}.`
        );
      }

      if (!tool.skillsDir) {
        const validToolsWithSkills = getToolsWithSkillsDir();
        throw new CliError('ARGUMENT_INVALID',
          `Agent tool ${cliLiteral(toolId)} does not support skill generation; supported tools are ${validToolsWithSkills.map(cliLiteral).join(', ')}.`
        );
      }
    }
  }

  // ═══════════════════════════════════════════════════════════
  // DIRECTORY STRUCTURE
  // ═══════════════════════════════════════════════════════════

  private async createDirectoryStructure(xirangPath: string, extendMode: boolean): Promise<void> {
    if (extendMode) {
      // In extend mode, just ensure directories exist without spinner
      for (const dir of this.structureDirectories(xirangPath)) {
        await FileSystemUtils.createDirectory(dir);
      }
      return;
    }

    const spinner = this.startSpinner('Creating Xirang structure...');

    for (const dir of this.structureDirectories(xirangPath)) {
      await FileSystemUtils.createDirectory(dir);
    }

    spinner.stopAndPersist({
      symbol: PALETTE.white('▌'),
      text: PALETTE.white('Xirang structure created'),
    });
  }

  private structureDirectories(xirangPath: string): string[] {
    return [
      xirangPath,
      path.join(xirangPath, 'changes'),
      path.join(xirangPath, 'changes', 'archive'),
      path.join(xirangPath, 'references'),
    ];
  }

  // ═══════════════════════════════════════════════════════════
  // CONFIG FILE
  // ═══════════════════════════════════════════════════════════

  private async promptForProseLanguage(projectPath: string): Promise<string | undefined> {
    if (!this.canPromptInteractively()) {
      return undefined;
    }

    const currentProseLanguage = readProjectConfigFile(projectPath).config?.proseLanguage;
    const { input } = await import('@inquirer/prompts');
    const response = await input({
      message: 'Xirang document language (optional, e.g. en, zh-CN, pt-BR)',
      default: currentProseLanguage ?? '',
      validate: (value: string) => {
        if (value.trim().length === 0) {
          return true;
        }
        return value.trim().length > 0 || 'Enter a non-empty language or leave it blank';
      },
    });

    const normalized = response.trim();
    return normalized && normalized !== currentProseLanguage?.trim() ? normalized : undefined;
  }

  private async createConfig(projectPath: string, proseLanguage?: string): Promise<string[] | undefined> {
    const { path, present, document, issues, config } = loadProjectConfig(projectPath);
    if (!present) {
      await fs.writeFile(path, serializeConfig({ schema: DEFAULT_SCHEMA, proseLanguage }), { flag: 'wx' });
      return PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.extensions;
    }
    if (!config) return undefined;
    if (document && proseLanguage && proseLanguage !== config.proseLanguage && !issues.some(issue => issue.level === 'error')) {
      document.set('proseLanguage', proseLanguage);
      await FileSystemUtils.writeFileAtomically(path, String(document));
    }
    return config.extensions ?? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.extensions;
  }

  // ═══════════════════════════════════════════════════════════
  // UI & OUTPUT
  // ═══════════════════════════════════════════════════════════

  private async displaySuccessMessage(projectPath: string, extensions: string[] | undefined): Promise<void> {
    const message = `Project configuration is at ${cliLiteral(projectConfigPath(projectPath).path)}; enabled extensions: ${extensions ? extensions.map(cliLiteral).join(', ') || 'none' : 'unknown'}.`;
    reportDiagnostic({ code: 'CONFIG_GUIDANCE', message,
      suggestion: 'See `.xirang/hooks.md` for Hooks. Run `xirang config` for documentation, `xirang config project` for effective values, or `xirang config check` to check the project configuration.' }, undefined, message);
    if (!(await gitOutput(projectPath, ['rev-parse', '--show-toplevel']).catch(() => ''))) {
      diagnostic('Apply, Quality and Archive with delivery require a Git checkout.', 'GIT_CHECKOUT_REQUIRED');
    }
  }

  private startSpinner(text: string) {
    return ora({
      text,
      isSilent: !this.canPromptInteractively(),
      stream: process.stderr,
      color: 'gray',
      spinner: PROGRESS_SPINNER,
    }).start();
  }
}
