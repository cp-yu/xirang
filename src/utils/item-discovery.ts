import { assertChangesRoot } from '../core/change-plan.js';
import { promises as fs } from 'fs';
import path from 'path';
import { XIRANG_DIR_NAME } from '../core/config.js';
import { IDENTITY_PATTERN, type ModelElement } from '../core/model/types.js';
import { readFormalBaseline } from '../core/model/formal-state.js';
import { isUnreadableUnit, type ParsedModel } from '../core/model/parser.js';

export async function getActiveChangeIds(root: string = process.cwd(), onFailure?: (error: unknown) => void): Promise<string[]> {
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
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') onFailure?.(error);
      }
    }
    return result.sort();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      if (!onFailure) throw error;
      onFailure(error);
    }
    return [];
  }
}

/** A Contract is not an independent object: its identity is the Element that carries it. */
export async function getContractElementIds(root: string = process.cwd()): Promise<string[]> {
  const { parsed } = await readFormalBaseline(root);
  const unreadable = parsed.diagnostics.find(isUnreadableUnit);
  if (unreadable) throw new Error(`${unreadable.code} ${unreadable.path}: ${unreadable.message}`);
  return selectContractIds(parsed, element => element.sections.length > 0).filter(isContractId);
}

export function isContractId(id: string): boolean {
  return IDENTITY_PATTERN.test(id);
}

/** Includes invalid keys so validation can still dispatch their errors. */
export function validationContractElementIds(parsed: ParsedModel): string[] {
  return [...new Set(selectContractIds(parsed, element => parsed.contractElementIds.has(element.declaration.identity)))];
}

function selectContractIds({ model }: ParsedModel, hasContract: (element: ModelElement) => boolean): string[] {
  const businessKinds = new Set(model.elementKinds
    .filter(kind => kind.contractFormat === 'business-specification').map(kind => kind.identity));
  return model.elements.filter(element => hasContract(element) || businessKinds.has(element.declaration.kind))
    .map(element => element.declaration.identity).sort();
}
