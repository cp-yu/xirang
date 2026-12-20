import { CliError } from '../utils/diagnostic-registry.js';
import { ArtifactError } from './artifact-repair.js';
import { compileChangeDelta } from './change-compiler.js';
import { readCurrentBaseline } from './model/current-model.js';
import { changeRoot, modelRoot } from './model/paths.js';
import { decodeSemanticFiles, parseSemanticModelFiles, readDeltaTree, readModelTree } from './model/parser.js';
import { Validator } from './validation/validator.js';
import { writeMinimal } from './model/sync-writer.js';
import { semanticModelFingerprint, type ChangeDiagnostic } from './semantic-diff.js';
import { PARTITIONS, type ModelDiagnostic, type Partition } from './model/types.js';
import {
  applySemanticTreeManifest,
  archiveSnapshotFingerprint,
  buildManifest,
  MODEL_PATH_PREFIX,
  type PreparedSyncManifestEntry,
  type SyncTransactionFileSystem,
} from './model/transaction.js';

export type PartitionCounts = Record<Partition, number>;

export interface PreparedChangeSync {
  semanticModelFingerprint: string;
  targetFingerprint: string;
  targetModelFingerprint: string;
  verifyPaths: () => Promise<void>;
  deltaFingerprint: string;
  partitions: PartitionCounts;
  manifest: PreparedSyncManifestEntry[];
  warnings: ChangeDiagnostic[];
}

function emptyCounts(): PartitionCounts {
  return Object.fromEntries(PARTITIONS.map(partition => [partition, 0])) as PartitionCounts;
}

function countPartitions(manifest: PreparedSyncManifestEntry[]): PartitionCounts {
  const counts = emptyCounts();
  for (const entry of manifest) {
    const partition = entry.path.slice(MODEL_PATH_PREFIX.length + 1).split('/')[0] as Partition;
    if (partition in counts) counts[partition] += 1;
  }
  return counts;
}

export function formatSyncDiagnostic(item: ChangeDiagnostic): string {
  const source = item.source ? `${item.source}:` : '';
  const line = item.line === undefined ? '' : `:${item.line}`;
  const identity = item.identity ? ` [${item.identity.replaceAll('\0', ' / ')}]` : '';
  return `${source}${item.path}${line}${identity}: ${item.code}: ${item.message}`;
}

function parseModelTree(files: ReadonlyMap<string, Buffer>) {
  const diagnostics: ModelDiagnostic[] = [];
  const parsed = parseSemanticModelFiles(decodeSemanticFiles(files, diagnostics));
  parsed.diagnostics.unshift(...diagnostics);
  return parsed;
}

function verifyTargetModel(files: ReadonlyMap<string, Buffer>, fingerprint: string): void {
  const { model, diagnostics } = parseModelTree(files);
  const errors = diagnostics.filter(item => item.level === 'ERROR');
  if (errors.length) throw new CliError('SEMANTIC_MODEL_INVALID', errors.map(item => formatSyncDiagnostic({ ...item, source: 'current' })).join('\n'));
  if (semanticModelFingerprint(model) !== fingerprint) {
    throw new CliError('TARGET_ROUNDTRIP_MISMATCH', 'Semantic Model units do not reconstruct the Expected Semantic Model; verify the Delta and its Section boundaries.');
  }
}

export async function prepareChangeSync(projectRoot: string, changeName: string): Promise<PreparedChangeSync> {
  const { files: units, parsed: base } = await readCurrentBaseline(projectRoot);
  const before = new Map([...units].map(([file, bytes]) => [`${MODEL_PATH_PREFIX}/${file}`, bytes]));
  const changeDir = changeRoot(projectRoot, changeName);
  const deltaSnapshot = await readDeltaTree(changeDir);
  const deltaReadDiagnostics: ModelDiagnostic[] = [];
  const files = decodeSemanticFiles(deltaSnapshot, deltaReadDiagnostics, 'delta');
  const { compiled } = await compileChangeDelta(projectRoot, changeName, {
    base, deltaFiles: files, deltaReadDiagnostics, allowAlreadyApplied: true,
  });
  const errors = compiled.diagnostics.filter(item => item.level === 'ERROR');
  if (errors.length || !compiled.target) {
    throw new ArtifactError(errors.map(formatSyncDiagnostic).join('\n'), errors);
  }

  const notation = await new Validator().validateChangeDeltaSpecs(changeDir, { files, allowAlreadyApplied: true });
  if (!notation.valid) {
    throw new CliError('INVALID_DELTA', notation.issues.map(issue => `${issue.path}: ${issue.message}`).join('\n'));
  }
  let verifyPaths!: () => Promise<void>;
  const after = await writeMinimal(modelRoot(projectRoot), base, compiled.target, units, check => { verifyPaths = check; });
  const targetModelFingerprint = semanticModelFingerprint(compiled.target);
  verifyTargetModel(after, targetModelFingerprint);
  const manifest = buildManifest(units, after).map(entry => ({ ...entry, path: `${MODEL_PATH_PREFIX}/${entry.path}` }));
  return {
    semanticModelFingerprint: archiveSnapshotFingerprint(before),
    targetFingerprint: archiveSnapshotFingerprint(after),
    targetModelFingerprint,
    verifyPaths,
    deltaFingerprint: archiveSnapshotFingerprint(deltaSnapshot),
    partitions: countPartitions(manifest),
    manifest,
    warnings: compiled.diagnostics.filter(item => item.level === 'WARNING'),
  };
}

export async function assertPreparedDelta(changeDir: string, prepared: PreparedChangeSync): Promise<void> {
  if (archiveSnapshotFingerprint(await readDeltaTree(changeDir)) !== prepared.deltaFingerprint) {
    throw new CliError('DELTA_CHANGED', `Semantic Delta changed after validation at ${changeDir}; verify the Change and retry`);
  }
}

export async function applyPreparedChangeSync(
  projectRoot: string,
  prepared: PreparedChangeSync,
  options: {
    filesystem?: Partial<SyncTransactionFileSystem>;
    postWrite?: () => Promise<void>;
  } = {},
): Promise<{ partitions: PartitionCounts; files: string[]; cleanupWarnings: string[] }> {
  const cleanupWarnings = await applySemanticTreeManifest(projectRoot, prepared.semanticModelFingerprint, prepared.manifest, {
    filesystem: options.filesystem,
    preWrite: prepared.verifyPaths,
    postWrite: async () => {
      const installed = await readModelTree(modelRoot(projectRoot));
      if (archiveSnapshotFingerprint(installed) !== prepared.targetFingerprint) {
        throw new CliError('TARGET_ROUNDTRIP_MISMATCH', 'Installed Semantic Model does not match the prepared target; verify the model paths and retry');
      }
      verifyTargetModel(installed, prepared.targetModelFingerprint);
      await options.postWrite?.();
    },
  });
  return { partitions: prepared.partitions, files: prepared.manifest.map(entry => entry.path), cleanupWarnings };
}
