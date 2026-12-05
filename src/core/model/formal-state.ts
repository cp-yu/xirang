import { promises as fs } from 'node:fs';
import path from 'node:path';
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
export async function inspectFormalModel(projectRoot: string): Promise<{ exists: boolean; diagnostics: ModelDiagnostic[] }> {
  const root = modelRoot(projectRoot);
  const diagnostics: ModelDiagnostic[] = [];
  const check = async (directory: string, relative: string, required: boolean): Promise<boolean> => {
    try {
      if (await directoryExists(directory)) return true;
      if (required) diagnostics.push({ level: 'ERROR', code: relative === '.xirang' ? 'MISSING_WORKSPACE' : 'MISSING_MODEL_PARTITION',
        path: relative, message: relative === '.xirang' ? 'Semantic Model unavailable: run xirang setup first.' : `Missing Formal model partition: ${relative}` });
    } catch (error) {
      diagnostics.push({ level: 'ERROR', code: 'INVALID_SEMANTIC_DIRECTORY', path: relative, message: (error as Error).message });
    }
    return false;
  };
  const exists = await check(path.dirname(root), '.xirang', true) && await check(root, '.', false);
  if (exists) for (const partition of PARTITIONS) await check(path.join(root, partition), partition, true);
  return { exists, diagnostics };
}
