import { assertChangesRoot } from '../core/change-plan.js';
import { promises as fs } from 'fs';
import path from 'path';
import { XIRANG_DIR_NAME } from '../core/config.js';
import { IDENTITY_PATTERN } from '../core/model/types.js';
import { readCurrentBaseline } from '../core/model/current-model.js';
import { isUnreadableUnit } from '../core/model/parser.js';

export async function getActiveChangeIds(root: string = process.cwd(), onFailure?: (error: unknown, directory: string, change?: string) => void): Promise<string[]> {
  const changesPath = path.join(root, XIRANG_DIR_NAME, 'changes');
  try {
    assertChangesRoot(changesPath);
    const entries = await fs.readdir(changesPath, { withFileTypes: true });
    const result: string[] = [];
    for (const entry of entries) {
      if (!entry.isDirectory() || entry.name.startsWith('.') || entry.name === 'archive') continue;
      const proposalPath = path.join(changesPath, entry.name, 'proposal.md');
      try {
        if ((await fs.lstat(proposalPath)).isFile()) result.push(entry.name);
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') onFailure?.(error, path.dirname(proposalPath), entry.name);
      }
    }
    return result.sort();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      if (!onFailure) throw error;
      onFailure(error, changesPath);
    }
    return [];
  }
}

/** A Contract is not an independent object: its identity is the Element that carries it. */
export async function getContractElementIds(root: string = process.cwd()): Promise<string[]> {
  const { parsed } = await readCurrentBaseline(root);
  const unreadable = parsed.diagnostics.find(isUnreadableUnit);
  if (unreadable) throw new Error(`${unreadable.code} ${unreadable.path}: ${unreadable.message}`);
  return parsed.model.elements
    .filter(element => element.sections.length > 0 && IDENTITY_PATTERN.test(element.declaration.identity))
    .map(element => element.declaration.identity).sort();
}
