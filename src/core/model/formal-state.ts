import { promises as fs } from 'node:fs';
import path from 'node:path';
import { projectConfigPath } from '../project-config-path.js';
import { decodeSemanticFiles, parseSemanticModelFiles, readModelTree } from './parser.js';
import { validateSemanticModel } from './validator.js';
import { modelRoot } from './paths.js';
import type { ModelDiagnostic } from './types.js';

async function directoryExists(directory: string): Promise<boolean> {
  const stat = await fs.lstat(directory).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== 'ENOENT') throw error;
    return undefined;
  });
  if (!stat) return false;
  if (!stat.isDirectory()) throw new Error(`${directory} must be a directory, not a file or symbolic link.`);
  return true;
}

/** Check managed ancestors before reading any model bytes. */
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

/** Read bytes and parse once, preserving partial evidence for Change diagnostics. */
export async function readFormalBaseline(projectRoot: string) {
  const { exists, diagnostics } = await inspectFormalLocation(projectRoot);
  const issues: ModelDiagnostic[] = [];
  const files = exists ? await readModelTree(modelRoot(projectRoot), false, issues) : new Map<string, Buffer>();
  const parsed = parseSemanticModelFiles(decodeSemanticFiles(files, issues));
  parsed.diagnostics.unshift(...diagnostics, ...issues);
  return { exists, files, parsed };
}

/** Directory absence carries no semantic meaning in an initialized workspace. */
export function formalBaselineDiagnostics({ parsed }: Pick<Awaited<ReturnType<typeof readFormalBaseline>>, 'parsed'>): ModelDiagnostic[] {
  return [...parsed.diagnostics, ...validateSemanticModel(parsed.model, parsed.diagnostics)];
}
