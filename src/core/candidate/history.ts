import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { stringify as stringifyYaml } from 'yaml';
import { assertRegularDirectories, RECORDS_DIRECTORY, validateRecordFilename } from '../record/paths.js';
import { XIRANG_DIR_NAME } from '../config.js';
import { modelRoot } from '../model/paths.js';
import { SEMANTIC_PARTITIONS } from '../model/transaction.js';

export interface CandidatePromotionMetadata {
  schemaVersion: 1;
  reviewDigest: string;
  promotedAt: string;
  previousFormalFingerprint: string;
  previous: Record<string, string>;
}

export interface CandidateHistoryReservation {
  id: string;
  directory: string;
  relativePath: string;
  finalize(metadata: CandidatePromotionMetadata): Promise<void>;
  discard(): Promise<void>;
}

function buildId(now: Date, reviewDigest: string): string {
  return `${now.toISOString().replace(/[:.]/g, '-')}-${reviewDigest.slice(0, 12)}-${randomUUID()}`;
}

export function createCandidateHistoryRelativePath(now: Date, reviewDigest: string): string {
  return `${XIRANG_DIR_NAME}/history/builds/${buildId(now, reviewDigest)}`;
}

export async function checkedHistoryDirectory(
  projectRoot: string,
  area: 'builds' | 'recovery',
  id?: string,
): Promise<string> {
  const workspace = path.join(projectRoot, XIRANG_DIR_NAME);
  const history = path.join(workspace, 'history');
  const directories = [projectRoot, workspace, history, path.join(history, area)];
  if (id !== undefined) {
    if (!/^[a-zA-Z0-9._-]+$/.test(id) || id === '.' || id === '..') throw new Error('Invalid Candidate history ID.');
    directories.push(path.join(history, area, id));
  }
  await assertRegularDirectories(directories, 'INVALID_CANDIDATE_PATH', 'Candidate history', true);
  return directories.at(-1)!;
}

export async function reserveCandidateHistory(
  projectRoot: string,
  reviewDigest: string,
  buildBytes: Uint8Array,
  now: Date,
  relativePath = createCandidateHistoryRelativePath(now, reviewDigest),
  recordSource?: { filename: string; bytes: Uint8Array },
): Promise<CandidateHistoryReservation> {
  if (!/^\.xirang\/history\/builds\/[^/]+$/.test(relativePath)) {
    throw new Error(`Invalid Candidate history path: ${relativePath}`);
  }
  const id = path.posix.basename(relativePath);
  const directory = await checkedHistoryDirectory(projectRoot, 'builds', id);
  await fs.mkdir(path.dirname(directory), { recursive: true });
  await fs.mkdir(directory, { recursive: false });

  try {
    await fs.writeFile(path.join(directory, 'build.md'), buildBytes);
    if (recordSource) {
      const records = path.join(directory, RECORDS_DIRECTORY);
      await fs.mkdir(records);
      await fs.writeFile(path.join(records, validateRecordFilename(recordSource.filename)), recordSource.bytes);
    }
    for (const name of SEMANTIC_PARTITIONS) {
      const source = path.join(modelRoot(projectRoot), name);
      const target = path.join(directory, 'previous', name);
      if (await fs.stat(source).then(() => true, () => false)) {
        await fs.cp(source, target, { recursive: true });
      } else {
        await fs.mkdir(target, { recursive: true });
      }
    }
  } catch (error) {
    await fs.rm(directory, { recursive: true, force: true });
    throw error;
  }

  return {
    id,
    directory,
    relativePath,
    async finalize(metadata): Promise<void> {
      await fs.writeFile(path.join(directory, 'promotion.yaml'), stringifyYaml(metadata), 'utf8');
    },
    async discard(): Promise<void> {
      await fs.rm(directory, { recursive: true, force: true });
    },
  };
}
