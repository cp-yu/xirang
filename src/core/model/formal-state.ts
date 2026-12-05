import { promises as fs } from 'node:fs';
import path from 'node:path';
import { projectConfigPath } from '../project-config-path.js';
import { decodeSemanticFiles, parseSemanticModelFiles, readModelTree } from './parser.js';
import { validateSemanticModel } from './validator.js';
import { modelRoot } from './paths.js';
import { PARTITIONS, type ModelDiagnostic } from './types.js';

async function directoryExists(directory: string): Promise<boolean> {
  const stat = await fs.lstat(directory).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== 'ENOENT') throw error;
    return undefined;
  });
  if (!stat) return false;
  if (!stat.isDirectory()) throw new Error(`${directory} must be a directory, not a file or symbolic link.`);
  return true;
}

/** Absence is a missing managed directory, not an empty or unreadable tree. */
export async function inspectFormalLocation(projectRoot: string): Promise<{ exists: boolean; diagnostics: ModelDiagnostic[] }> {
  const root = modelRoot(projectRoot);
  const diagnostics: ModelDiagnostic[] = [];
  const check = async (directory: string, relative: string): Promise<boolean> => {
    try {
      return await directoryExists(directory);
    } catch (error) {
      diagnostics.push({ level: 'ERROR', code: 'INVALID_SEMANTIC_DIRECTORY', path: relative, message: (error as Error).message });
      return false;
    }
  };
  const workspace = await check(path.dirname(root), '.xirang');
  const exists = workspace && await check(root, '.');
  if (!workspace && !diagnostics.length) {
    diagnostics.push({ level: 'ERROR', code: 'MISSING_WORKSPACE', path: '.xirang',
      message: 'Semantic Model unavailable: run xirang setup first.' });
  } else if (!exists && !diagnostics.length) {
    try {
      const config = projectConfigPath(projectRoot).path;
      if (!(await fs.lstat(config)).isFile()) throw new Error(`${config} must be a regular file.`);
    } catch (error) {
      diagnostics.push({ level: 'ERROR', code: 'MISSING_WORKSPACE', path: '.xirang',
        message: (error as NodeJS.ErrnoException).code === 'ENOENT'
          ? 'Semantic Model unavailable: run xirang setup first.' : (error as Error).message });
    }
  }
  return { exists, diagnostics };
}

export async function inspectFormalModel(projectRoot: string) {
  const state = await inspectFormalLocation(projectRoot);
  if (state.exists) for (const partition of PARTITIONS) {
    try {
      if (!await directoryExists(path.join(modelRoot(projectRoot), partition))) {
        state.diagnostics.push({ level: 'ERROR', code: 'MISSING_MODEL_PARTITION', path: partition,
          message: `Missing Formal model partition: ${partition}` });
      }
    } catch (error) {
      state.diagnostics.push({ level: 'ERROR', code: 'INVALID_SEMANTIC_DIRECTORY', path: partition, message: (error as Error).message });
    }
  }
  return state;
}

export const MISSING_FORMAL_MODEL: ModelDiagnostic = {
  level: 'ERROR', code: 'MISSING_FORMAL_MODEL', path: '.',
  message: 'Semantic Model unavailable: this workspace is set up but has no published Formal model. You can continue Explore using authorized project evidence, record user confirmations, and use Propose to form the complete target of the first Change without running Build. A separate Build is also available.',
};

/** Read bytes and parse once, preserving partial evidence for Change diagnostics. */
export async function readFormalBaseline(projectRoot: string, state?: Awaited<ReturnType<typeof inspectFormalModel>>) {
  const { exists, diagnostics } = state ?? await inspectFormalModel(projectRoot);
  const issues: ModelDiagnostic[] = [];
  const files = exists ? await readModelTree(modelRoot(projectRoot), false, issues) : new Map<string, Buffer>();
  const parsed = parseSemanticModelFiles(decodeSemanticFiles(files, issues));
  parsed.diagnostics.unshift(...diagnostics, ...issues.filter(item =>
    !diagnostics.some(existing => existing.code === item.code && existing.path === item.path)));
  return { exists, files, parsed };
}

/** Complete baseline validity; absence is allowed only by explicitly baseline-aware consumers. */
export function formalBaselineDiagnostics({ exists, parsed }: Pick<Awaited<ReturnType<typeof readFormalBaseline>>, 'exists' | 'parsed'>, allowAbsent = false): ModelDiagnostic[] {
  if (exists) return [...parsed.diagnostics, ...validateSemanticModel(parsed.model, parsed.diagnostics)];
  return allowAbsent || parsed.diagnostics.length ? parsed.diagnostics : [MISSING_FORMAL_MODEL];
}
