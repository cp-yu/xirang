import { cliLiteral } from '../../utils/cli-text.js';
import { CliError } from '../../utils/diagnostic-registry.js';
import { ArtifactError } from '../artifact-repair.js';
import { formatLocatedIssue } from '../../utils/output.js';
import { promises as fs } from 'node:fs';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { removeRecordIfIdentical } from '../record/workspace.js';
import { checkedHistoryDirectory, pathExists as exists } from '../promotion-paths.js';
import { assertRegularDirectories } from '../record/paths.js';
import { XIRANG_DIR_NAME } from '../config.js';
import { withWriteClaim } from '../write-claim.js';
import { compareUtf8Bytes } from './canonical.js';
import {
  applySemanticDirectoryTransaction,
  buildManifest,
  readSemanticDirectoryJournal,
  readSemanticDirectoryTree,
  readSemanticTree,
  recoverSemanticDirectoryTransaction,
  semanticTreeFingerprint,
  SEMANTIC_DIRECTORY_JOURNAL,
  MODEL_PATH_PREFIX,
  SEMANTIC_PARTITIONS,
  type SemanticDirectoryTransactionFileSystem,
} from '../model/transaction.js';
import { parsedModelDiagnostics, requireWorkspaceSetup } from '../model/current-model.js';
import { modelRoot, PARTITION_KEEP_FILE } from '../model/paths.js';
import { parseSemanticModel } from '../model/parser.js';
import {
  createCandidateHistoryRelativePath,
  reserveCandidateHistory,
  type CandidateHistoryReservation,
} from './history.js';
import {
  validateCandidateDirectory,
  validateCandidateSnapshot,
  type CandidateSnapshot,
} from './validator.js';

export interface CandidatePromotionOptions {
  now?: () => Date;
  transactionFilesystem?: Partial<SemanticDirectoryTransactionFileSystem>;
}

export interface CandidatePromotionResult {
  reviewDigest: string;
  historyPath: string;
  files: string[];
  record?: { filename: string; status: 'removed' | 'changed' | 'missing' | 'retained'; reason?: string };
}

interface CandidatePromotionMarker {
  schemaVersion: 1;
  historyPath: string;
  reviewDigest: string;
}

const CANDIDATE_PROMOTION_MARKER = 'candidate-promotion.json';

function isPartitionFile(relativePath: string): boolean {
  return SEMANTIC_PARTITIONS.some(partition => relativePath.startsWith(`${partition}/`));
}

function buildBytes(snapshot: CandidateSnapshot): Buffer {
  const file = snapshot.files.find(entry => entry.path === 'build.md');
  if (!file) throw new Error('The Candidate is missing `build.md`.');
  return Buffer.from(file.bytes);
}

async function stageCandidateTarget(stagingRoot: string, targetTree: ReadonlyMap<string, Buffer>): Promise<void> {
  for (const partition of SEMANTIC_PARTITIONS) await fs.mkdir(path.join(stagingRoot, partition));
  for (const [relative, bytes] of targetTree) {
    const target = path.join(stagingRoot, ...relative.slice(MODEL_PATH_PREFIX.length + 1).split('/'));
    await fs.mkdir(path.dirname(target), { recursive: true });
    // Where the file system ignores case, overwriting would silently drop a file whose path differs only in case.
    await fs.writeFile(target, bytes, { flag: 'wx' }).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== 'EEXIST') throw error;
      throw new CliError('CANDIDATE_PATH_INVALID', `Candidate file ${cliLiteral(relative.slice(MODEL_PATH_PREFIX.length + 1))} is the same as another Candidate file on this file system.`);
    });
  }
}

async function setCandidateWritable(root: string): Promise<void> {
  if (!await exists(root)) return;
  const stat = await fs.lstat(root);
  await fs.chmod(root, stat.isDirectory() ? 0o755 : 0o644);
  if (!stat.isDirectory()) return;
  for (const entry of await fs.readdir(root)) await setCandidateWritable(path.join(root, entry));
}

async function setCandidateReadOnly(root: string): Promise<void> {
  const stat = await fs.lstat(root);
  if (stat.isDirectory()) {
    for (const entry of await fs.readdir(root)) await setCandidateReadOnly(path.join(root, entry));
    await fs.chmod(root, 0o555);
  } else {
    await fs.chmod(root, 0o444);
  }
}

async function preserveRecoveredCandidate(
  projectRoot: string,
  stagingRoot: string,
  source: string,
): Promise<void> {
  const recoveryRoot = await checkedHistoryDirectory(projectRoot, 'recovery', path.basename(stagingRoot));
  await fs.mkdir(recoveryRoot, { recursive: true });
  const target = path.join(recoveryRoot, 'candidate');
  if (await exists(target)) {
    throw new Error(`Candidate recovery destination ${cliLiteral(target)} already exists.`);
  }
  await setCandidateWritable(source);
  await fs.rename(source, target);
}

async function restoreFrozenCandidate(
  projectRoot: string,
  stagingRoot: string,
  activeCandidate: string,
  frozenCandidate: string,
): Promise<void> {
  if (!await exists(frozenCandidate)) return;
  const source = frozenCandidate;
  if (await exists(activeCandidate)) {
    await preserveRecoveredCandidate(projectRoot, stagingRoot, source);
    return;
  }
  await setCandidateWritable(source);
  await fs.rename(source, activeCandidate);
}

async function writePromotionMarker(stagingRoot: string, marker: CandidatePromotionMarker): Promise<void> {
  const target = path.join(stagingRoot, CANDIDATE_PROMOTION_MARKER);
  const temporary = `${target}.${randomUUID()}.tmp`;
  await fs.writeFile(temporary, `${JSON.stringify(marker, null, 2)}\n`, 'utf8');
  await fs.rename(temporary, target);
}

async function cleanupPromotion(stagingRoot: string): Promise<void> {
  await setCandidateWritable(path.join(stagingRoot, 'candidate'));
  // Retire recovery before recursive deletion can remove the committed journal.
  await fs.rm(path.join(stagingRoot, CANDIDATE_PROMOTION_MARKER), { force: true });
  await fs.rm(stagingRoot, { recursive: true, force: true });
}

async function recoverCandidatePromotion(projectRoot: string, stagingRoot: string): Promise<void> {
  const markerSource = await fs.readFile(path.join(stagingRoot, CANDIDATE_PROMOTION_MARKER), 'utf8')
    .catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
  if (markerSource === null) return cleanupPromotion(stagingRoot);
  const marker = JSON.parse(markerSource) as CandidatePromotionMarker;
  if (marker.schemaVersion !== 1 || !/^\.xirang\/history\/builds\/[^/]+$/.test(marker.historyPath)) {
    throw new Error(`Invalid Candidate promotion recovery marker in ${cliLiteral(stagingRoot)}.`);
  }

  const historyDirectory = await checkedHistoryDirectory(projectRoot, 'builds', path.posix.basename(marker.historyPath));
  const semanticJournal = path.join(stagingRoot, SEMANTIC_DIRECTORY_JOURNAL);
  const semanticState = await exists(semanticJournal)
    ? await recoverSemanticDirectoryTransaction(projectRoot, stagingRoot)
    : 'no-journal';
  if (semanticState !== 'committed') {
    await restoreFrozenCandidate(
      projectRoot,
      stagingRoot,
      path.join(projectRoot, XIRANG_DIR_NAME, 'candidate'),
      path.join(stagingRoot, 'candidate'),
    );
    // Only a prepared journal proves that this history was never committed.
    if (semanticState === 'rolled-back') await fs.rm(historyDirectory, { recursive: true, force: true });
  }
  await cleanupPromotion(stagingRoot);
}

export async function requirePromotionWorkspace(projectRootInput: string) {
  const projectRoot = path.resolve(projectRootInput);
  const xirangRoot = path.join(projectRoot, XIRANG_DIR_NAME);
  await assertRegularDirectories([projectRoot, xirangRoot], 'CANDIDATE_PATH_INVALID', 'Candidate', true);
  await requireWorkspaceSetup(projectRoot);
  return xirangRoot;
}

export async function recoverPendingCandidatePromotions(projectRootInput: string): Promise<void> {
  return withCandidateWrite(projectRootInput, async () => {});
}

/** Recovery and the subsequent write must own the same claim, including cleanup. */
export async function withCandidateWrite<T>(projectRootInput: string, write: (root: string) => Promise<T>): Promise<T> {
  const projectRoot = path.resolve(projectRootInput);
  const xirangRoot = await requirePromotionWorkspace(projectRoot);
  return withWriteClaim(xirangRoot, 'candidate', async () => {
    await recoverPending(projectRoot, xirangRoot);
    return write(projectRoot);
  });
}

async function recoverPending(projectRoot: string, xirangRoot: string): Promise<void> {
  const entries = await fs.readdir(xirangRoot, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  const pending = entries.filter(entry => entry.isDirectory() && entry.name.startsWith('.candidate-promotion-'))
    .map(entry => path.join(xirangRoot, entry.name)).sort(compareUtf8Bytes);
  // A prior cleanup may already have removed the promotion marker, so check the journal on its own.
  for (const stagingRoot of pending) await readSemanticDirectoryJournal(stagingRoot);
  for (const stagingRoot of pending) await recoverCandidatePromotion(projectRoot, stagingRoot);
}

function requireReviewedCandidate(
  validation: Awaited<ReturnType<typeof validateCandidateSnapshot>>,
  suppliedDigest: string,
  validationPrefix: string,
  digestContext = '',
): void {
  const { result, snapshot } = validation;
  const errors = result.diagnostics.filter(issue => issue.level === 'error');
  const messages: string[] = [];
  if (snapshot.reviewDigest !== suppliedDigest) {
    messages.push(`Candidate review digest mismatch${digestContext}: expected ${cliLiteral(suppliedDigest)}, received ${result.valid && snapshot.reviewDigest ? cliLiteral(snapshot.reviewDigest) : 'an invalid Candidate'}.`);
  }
  if (!result.valid) messages.push(validationPrefix);
  if (errors.length) {
    const summary = messages.join('\n');
    const detail = errors.map(item => formatLocatedIssue({ ...item, source: item.source ?? 'candidate' })).join('\n');
    throw new ArtifactError(summary + ': ' + detail, errors, summary);
  }
  if (messages.length) throw new Error(messages.join('\n'));
}

export async function promoteCandidate(
  projectRootInput: string,
  suppliedDigest: string,
  options: CandidatePromotionOptions = {},
): Promise<CandidatePromotionResult> {
  return withCandidateWrite(projectRootInput, root => promoteReviewedCandidate(root, suppliedDigest, options));
}

async function promoteReviewedCandidate(
  projectRoot: string,
  suppliedDigest: string,
  options: CandidatePromotionOptions,
): Promise<CandidatePromotionResult> {
  const initial = await validateCandidateSnapshot(projectRoot);
  requireReviewedCandidate(initial, suppliedDigest, 'Candidate validation failed');

  const xirangRoot = path.join(projectRoot, XIRANG_DIR_NAME);
  const activeCandidate = path.join(xirangRoot, 'candidate');
  const promotedAt = (options.now ?? (() => new Date()))();
  const plannedHistoryPath = createCandidateHistoryRelativePath(promotedAt, suppliedDigest);
  const stagingRoot = path.join(xirangRoot, `.candidate-promotion-${randomUUID()}`);
  const frozenCandidate = path.join(stagingRoot, 'candidate');
  let history: CandidateHistoryReservation | undefined;
  let promotionSucceeded = false;

  await fs.mkdir(stagingRoot, { recursive: false });
  try {
    await writePromotionMarker(stagingRoot, {
      schemaVersion: 1,
      historyPath: plannedHistoryPath,
      reviewDigest: suppliedDigest,
    });
    await fs.rename(activeCandidate, frozenCandidate);
    await setCandidateReadOnly(frozenCandidate);
    const frozen = await validateCandidateDirectory(projectRoot, frozenCandidate);
    requireReviewedCandidate(frozen, suppliedDigest, 'Candidate validation failed after snapshot');

    const previousTree = await readSemanticTree(projectRoot);
    const previousSemanticModelFingerprint = semanticTreeFingerprint(previousTree);
    const targetTree = new Map([...previousTree].filter(([file]) => path.posix.basename(file) === PARTITION_KEEP_FILE));
    for (const file of frozen.snapshot.files) {
      if (isPartitionFile(file.path)) targetTree.set(`${MODEL_PATH_PREFIX}/${file.path}`, Buffer.from(file.bytes));
    }
    const manifest = buildManifest(previousTree, targetTree);
    const recordSource = frozen.snapshot.record;

    await stageCandidateTarget(stagingRoot, targetTree);
    await applySemanticDirectoryTransaction(projectRoot, previousSemanticModelFingerprint, stagingRoot, {
      cleanup: false,
      filesystem: options.transactionFilesystem,
      beforeReplacement: async () => {
        history = await reserveCandidateHistory(
          projectRoot,
          plannedHistoryPath,
          buildBytes(frozen.snapshot),
          recordSource,
        );
        await history.finalize({
          schemaVersion: 1,
          reviewDigest: suppliedDigest,
          promotedAt: promotedAt.toISOString(),
          previousSemanticModelFingerprint,
          previous: Object.fromEntries(SEMANTIC_PARTITIONS.map(partition => [partition, `previous/${partition}`])),
        });
      },
      verifyPrevious: async () => {
        const historyFingerprint = semanticTreeFingerprint(
          await readSemanticDirectoryTree(path.join(history!.directory, 'previous')),
        );
        if (historyFingerprint !== previousSemanticModelFingerprint) {
          throw new Error('Promotion history does not match the complete preimage of the Semantic Model.');
        }
      },
      postWrite: async () => {
        const promoted = await parseSemanticModel(modelRoot(projectRoot));
        const issue = parsedModelDiagnostics(promoted)
          .find(item => item.level === 'error');
        if (issue) throw new ArtifactError(`Post-write validation failed: ${formatLocatedIssue(issue)}`, [issue], 'Post-write validation failed');

        const current = await validateCandidateDirectory(projectRoot, frozenCandidate);
        requireReviewedCandidate(current, suppliedDigest, 'Candidate changed during promotion', ' during promotion');
      },
    });
    promotionSucceeded = true;

    let record: CandidatePromotionResult['record'];
    if (recordSource) {
      const { filename, bytes } = recordSource;
      try {
        record = { filename, status: await removeRecordIfIdentical(projectRoot, filename, bytes) };
      } catch (error) {
        record = { filename, status: 'retained', reason: (error as Error).message };
      }
    }

    return {
      reviewDigest: suppliedDigest,
      historyPath: plannedHistoryPath,
      files: manifest.map(entry => entry.path),
      ...(record ? { record } : {}),
    };
  } catch (error) {
    await restoreFrozenCandidate(projectRoot, stagingRoot, activeCandidate, frozenCandidate);
    if (!(error instanceof AggregateError)) {
      await history?.discard();
      await cleanupPromotion(stagingRoot).catch(() => undefined);
    }
    throw error;
  } finally {
    if (promotionSucceeded) {
      await cleanupPromotion(stagingRoot).catch(() => undefined);
    }
  }
}
