import { promises as fs } from 'node:fs';
import path from 'node:path';
import { projectConfigPath } from '../project-config-path.js';
import { decodeSemanticFiles, parseSemanticModelFiles, readModelTree, type ParsedModel } from './parser.js';
import { sourceModuleOf } from './index-map.js';
import { attachValidationRepair } from './repair.js';
import { validateSemanticModel } from './validator.js';
import type { YamlWarningSink } from './frontmatter.js';
import { modelRoot } from './paths.js';
import { publicModelDiagnostic, type ModelDiagnostic } from './types.js';

async function directoryExists(directory: string): Promise<boolean> {
  const stat = await fs.lstat(directory).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== 'ENOENT') throw error;
    return undefined;
  });
  if (!stat) return false;
  if (!stat.isDirectory()) throw new Error(`${directory} must be a directory, not a file or symbolic link.`);
  return true;
}

/** The setup boundary is independent of any Semantic Model, Candidate or recovery directory. */
export async function workspaceSetupIssue(projectRoot: string): Promise<ModelDiagnostic | undefined> {
  const workspace = path.dirname(modelRoot(projectRoot));
  try {
    if (!await directoryExists(workspace)) return missingWorkspace();
  } catch (error) {
    return { level: 'ERROR', code: 'INVALID_SEMANTIC_DIRECTORY', path: '.xirang', message: (error as Error).message };
  }
  try {
    const config = projectConfigPath(projectRoot).path;
    if (!(await fs.lstat(config)).isFile()) return missingWorkspace(`${config} must be a regular file.`);
  } catch (error) {
    return missingWorkspace((error as NodeJS.ErrnoException).code === 'ENOENT' ? undefined : (error as Error).message);
  }
}

function missingWorkspace(message = 'Semantic Model unavailable: run xirang setup first.'): ModelDiagnostic {
  return { level: 'ERROR', code: 'MISSING_WORKSPACE', path: '.xirang', message };
}

/** A boundary failure makes Semantic Model discovery unavailable, not an empty result. */
export function isCurrentModelLocationIssue(item: ModelDiagnostic): boolean {
  return item.level === 'ERROR' && (item.code === 'MISSING_WORKSPACE'
    || (item.code === 'INVALID_SEMANTIC_DIRECTORY' && !item.omittedOwner));
}

export async function requireWorkspaceSetup(projectRoot: string): Promise<void> {
  const issue = await workspaceSetupIssue(projectRoot);
  if (issue) throw Object.assign(new Error(`${issue.code}: ${issue.message}`), { code: issue.code });
}

/** Check managed ancestors before reading any model bytes. */
export async function inspectCurrentModelLocation(projectRoot: string): Promise<{ exists: boolean; diagnostics: ModelDiagnostic[] }> {
  const workspaceIssue = await workspaceSetupIssue(projectRoot);
  if (workspaceIssue) return { exists: false, diagnostics: [workspaceIssue] };
  try {
    return { exists: await directoryExists(modelRoot(projectRoot)), diagnostics: [] };
  } catch (error) {
    return { exists: false, diagnostics: [{ level: 'ERROR', code: 'INVALID_SEMANTIC_DIRECTORY', path: '.', message: (error as Error).message }] };
  }
}

/** Read bytes and parse once, preserving partial evidence for Change diagnostics. */
export async function readCurrentBaseline(projectRoot: string, onWarning?: YamlWarningSink) {
  const { exists, diagnostics } = await inspectCurrentModelLocation(projectRoot);
  const issues: ModelDiagnostic[] = [];
  const files = exists ? await readModelTree(modelRoot(projectRoot), false, issues) : new Map<string, Buffer>();
  const parsed = parseSemanticModelFiles(decodeSemanticFiles(files, issues, 'current', onWarning), onWarning);
  parsed.diagnostics.unshift(...diagnostics, ...issues);
  return { exists, files, parsed };
}

/** Directory absence carries no semantic meaning in an initialized workspace. */
export function currentBaselineDiagnostics({ parsed }: Pick<Awaited<ReturnType<typeof readCurrentBaseline>>, 'parsed'>): ModelDiagnostic[] {
  return parsedModelDiagnostics(parsed, parsed.diagnostics);
}

export function parsedModelDiagnostics(parsed: ParsedModel, sourceIssues: readonly ModelDiagnostic[] = []): ModelDiagnostic[] {
  return modelDiagnosticsByOwner(parsed, sourceIssues).map(publicModelDiagnostic);
}

/** Internal ownership keys are needed for Contract selection. Project only after dispatch. */
export function modelDiagnosticsByOwner(parsed: ParsedModel, sourceIssues: readonly ModelDiagnostic[] = parsed.diagnostics): ModelDiagnostic[] {
  const issues = validateSemanticModel(parsed.model, sourceIssues);
  for (const issue of issues) {
    if (!issue.entity || !issue.identity) continue;
    const path = sourceModuleOf(parsed.index, issue.entity, issue.identity)?.path;
    if (path) {
      if (issue.entity === 'relationship') issue.path = path;
      attachValidationRepair(issue, path, parsed.sources?.get(path), false);
    }
  }
  return [...parsed.diagnostics, ...issues];
}
