import { cliLiteral } from '../../utils/cli-text.js';
import { CliError } from '../../utils/diagnostic-registry.js';
import { ArtifactError, sourceLocation } from '../artifact-repair.js';
import { formatLocatedIssue } from '../../utils/output.js';
import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { stringify as stringifyYaml } from 'yaml';
import { readFileYaml } from '../model/frontmatter.js';
import { retiredPartitionIssues } from '../model/parser.js';
import { XIRANG_DIR_NAME } from '../config.js';
import { currentBaselineDiagnostics, readCurrentBaseline, requireWorkspaceSetup } from '../model/current-model.js';
import { PARTITIONS, type Partition } from '../model/types.js';
import { assertRegularDirectories } from '../record/paths.js';
import { checkedHistoryDirectory, pathExists as exists } from '../promotion-paths.js';
import { withCandidateWrite } from './promotion.js';
import { compareUtf8Bytes } from './canonical.js';

export type CandidateBaselineInput =
  | { kind: 'clean' }
  | { kind: 'current' }
  | { kind: 'path'; path: string };

export type CandidateBaseline =
  | { kind: 'clean'; reference: null }
  | { kind: 'current'; reference: '.xirang' }
  | { kind: 'path'; reference: string };

interface CandidateStatusBase {
  inventory: {
    partitions: Record<Partition, string[]>;
    bytes: number;
  };
  history: { count: number; bytes: number };
  readiness: Record<'metadata' | 'build' | Partition, boolean>;
}

export type CandidateStatus = CandidateStatusBase & (
  | {
      active: false;
      baseline: null;
      guidance: { init: string };
    }
  | {
      active: true;
      baseline: CandidateBaseline | null;
      guidance: { resume: string; restart: string };
    }
);

async function assertDirectory(target: string, label: string): Promise<void> {
  const stat = await fs.lstat(target).catch(() => null);
  if (stat?.isSymbolicLink()) throw new CliError('CANDIDATE_PATH_INVALID', `${label} path ${cliLiteral(target)} is a symbolic link.`);
  if (!stat?.isDirectory()) throw new CliError('CANDIDATE_PATH_INVALID', `${label} path ${cliLiteral(target)} is not a directory.`);
}

async function assertNoSymlinks(root: string): Promise<void> {
  const rootStat = await fs.lstat(root);
  if (rootStat.isSymbolicLink()) throw new CliError('CANDIDATE_SYMLINK_UNSUPPORTED', `Candidate source path ${cliLiteral(root)} is a symbolic link.`);

  const entries = await fs.readdir(root, { withFileTypes: true });
  for (const entry of entries) {
    const target = path.join(root, entry.name);
    const stat = await fs.lstat(target);
    if (stat.isSymbolicLink()) throw new CliError('CANDIDATE_SYMLINK_UNSUPPORTED', `Candidate source path ${cliLiteral(target)} is a symbolic link.`);
    if (stat.isDirectory()) await assertNoSymlinks(target);
    else if (!stat.isFile()) throw new CliError('CANDIDATE_FILE_INVALID', `Candidate source path ${cliLiteral(target)} is not a regular file.`);
  }
}

async function copySource(source: string, staging: string): Promise<void> {
  const retired = await retiredPartitionIssues(source);
  if (retired.length) throw new ArtifactError(retired.map(formatLocatedIssue).join('\n'), retired);
  for (const partition of PARTITIONS) {
    const directory = path.join(source, partition);
    const destination = path.join(staging, partition);
    if (!await exists(directory)) {
      await fs.mkdir(destination);
      continue;
    }
    await assertDirectory(directory, partition);
    await assertNoSymlinks(directory);
    // Where the file system ignores case, skipping would silently drop a file whose path differs only in case.
    await fs.cp(directory, destination, { recursive: true, force: false, errorOnExist: true }).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== 'ERR_FS_CP_EEXIST' || !error.path) throw error;
      const target = path.relative(staging, error.path).split(path.sep).join('/');
      throw new CliError('CANDIDATE_PATH_INVALID', `Candidate source path ${cliLiteral(target)} is the same as another source path on this file system.`);
    });
  }
}

interface PathSemantics {
  relative(from: string, to: string): string;
  isAbsolute(target: string): boolean;
  sep: string;
}

export function toCanonicalProjectRelativePath(
  projectRoot: string,
  target: string,
  pathSemantics: PathSemantics = path,
): string {
  const relative = pathSemantics.relative(projectRoot, target);
  if (pathSemantics.isAbsolute(relative)) {
    throw new CliError('CANDIDATE_PATH_INVALID', 'Candidate baseline must use the same filesystem root as the project.');
  }
  return relative.split(pathSemantics.sep).join('/') || '.';
}

async function resolveBaseline(
  projectRoot: string,
  input: CandidateBaselineInput,
  staging: string,
): Promise<CandidateBaseline> {
  if (input.kind === 'clean') {
    for (const partition of PARTITIONS) await fs.mkdir(path.join(staging, partition));
    return { kind: 'clean', reference: null };
  }

  if (input.kind === 'current') {
    const baseline = await readCurrentBaseline(projectRoot);
    const errors = currentBaselineDiagnostics(baseline).filter(item => item.level === 'error');
    if (errors.length) throw new ArtifactError(errors.map(formatLocatedIssue).join('\n'), errors);
    for (const partition of PARTITIONS) await fs.mkdir(path.join(staging, partition));
    for (const [file, bytes] of baseline.files) {
      const output = path.join(staging, ...file.split('/'));
      await fs.mkdir(path.dirname(output), { recursive: true });
      await fs.writeFile(output, bytes, { flag: 'wx' });
    }
    return { kind: 'current', reference: '.xirang' };
  }
  const source = path.resolve(projectRoot, input.path);
  const reference = toCanonicalProjectRelativePath(projectRoot, source);
  const outsideProject = reference === '..' || reference.startsWith('../');
  const sourceAnchor = outsideProject ? path.parse(source).root : projectRoot;
  const ancestors = [sourceAnchor];
  const fromAnchor = path.relative(sourceAnchor, source);
  if (fromAnchor) {
    for (const component of fromAnchor.split(path.sep)) ancestors.push(path.join(ancestors.at(-1)!, component));
  }
  await assertRegularDirectories(ancestors, 'CANDIDATE_PATH_INVALID', 'Candidate source');
  await copySource(source, staging);
  return { kind: 'path', reference };
}

export async function initializeCandidate(
  projectRootInput: string,
  input: CandidateBaselineInput,
): Promise<CandidateStatus> {
  return withCandidateWrite(projectRootInput, root => createCandidate(root, input));
}

async function createCandidate(projectRoot: string, input: CandidateBaselineInput): Promise<CandidateStatus> {
  const xirangRoot = path.join(projectRoot, XIRANG_DIR_NAME);
  const candidate = path.join(xirangRoot, 'candidate');
  if (await exists(candidate)) throw new CliError('CANDIDATE_ALREADY_EXISTS', 'The active Candidate at `.xirang/candidate` already exists.');

  const staging = path.join(xirangRoot, `.candidate-${randomUUID()}`);
  try {
    await fs.mkdir(staging, { recursive: false });
    const baseline = await resolveBaseline(projectRoot, input, staging);
    await fs.writeFile(path.join(staging, 'build.md'), '\n', 'utf8');
    const metadata = {
      schemaVersion: 1,
      createdAt: new Date().toISOString(),
      baseline,
    };
    await fs.writeFile(path.join(staging, 'candidate.yaml'), stringifyYaml(metadata), 'utf8');
    const status = await candidateStatus(staging, await historyStatus(projectRoot));
    await fs.rename(staging, candidate);
    return status;
  } catch (error) {
    await fs.rm(staging, { recursive: true, force: true }).catch(() => undefined);
    throw error;
  }
}

async function statusInventory(root: string, onFile?: (target: string) => void) {
  const directories = new Set<string>();
  let bytes = 0;

  async function walk(directory: string): Promise<void> {
    for (const name of await fs.readdir(directory)) {
      const target = path.join(directory, name);
      const stat = await fs.lstat(target);
      if (stat.isDirectory()) {
        if (directory === root) directories.add(name);
        await walk(target);
      } else if (stat.isFile()) {
        onFile?.(target);
        bytes += stat.size;
      } else {
        throw Object.assign(new Error(`Invalid Candidate status path ${cliLiteral(target)}.`), {
          code: 'CANDIDATE_PATH_INVALID', path: target,
        });
      }
    }
  }

  if (!await assertRegularDirectories([root], 'CANDIDATE_PATH_INVALID', 'Candidate', true)) return undefined;
  await walk(root);
  return { directories, bytes };
}

async function historyStatus(projectRoot: string): Promise<{ count: number; bytes: number }> {
  const builds = await checkedHistoryDirectory(projectRoot, 'builds');
  const inventory = await statusInventory(builds);
  return { count: inventory?.directories.size ?? 0, bytes: inventory?.bytes ?? 0 };
}

function emptyPartitionInventory(): Record<Partition, string[]> {
  return Object.fromEntries(PARTITIONS.map(partition => [partition, [] as string[]])) as Record<Partition, string[]>;
}

function emptyPartitionReadiness(): Record<Partition, boolean> {
  return Object.fromEntries(PARTITIONS.map(partition => [partition, false])) as Record<Partition, boolean>;
}

export async function getCandidateStatus(projectRootInput: string): Promise<CandidateStatus> {
  const projectRoot = path.resolve(projectRootInput);
  const xirangRoot = path.join(projectRoot, XIRANG_DIR_NAME);
  const candidate = path.join(xirangRoot, 'candidate');
  await assertRegularDirectories([projectRoot, xirangRoot], 'CANDIDATE_PATH_INVALID', 'Candidate', true);
  await requireWorkspaceSetup(projectRoot);
  return candidateStatus(candidate, await historyStatus(projectRoot));
}

async function candidateStatus(candidate: string, history: CandidateStatus['history']): Promise<CandidateStatus> {
  const files: string[] = [];
  const inventory = await statusInventory(candidate, target => {
    files.push(path.relative(candidate, target).split(path.sep).join('/'));
  });
  if (!inventory) {
    return {
      active: false,
      baseline: null,
      inventory: { partitions: emptyPartitionInventory(), bytes: 0 },
      history,
      readiness: {
        metadata: false,
        build: false,
        ...emptyPartitionReadiness(),
      },
      guidance: {
        init: 'Run "xirang candidate init" with an explicit starting point.',
      },
    };
  }

  files.sort(compareUtf8Bytes);
  const metadata = files.includes('candidate.yaml');
  let baseline: CandidateBaseline | null = null;
  if (metadata) {
    const metadataPath = path.join(candidate, 'candidate.yaml');
    const source = await fs.readFile(metadataPath, 'utf8');
    const file = path.posix.join(XIRANG_DIR_NAME, 'candidate', 'candidate.yaml');
    try {
      const value = readFileYaml(source, file)?.baseline;
      // Project only baseline scalars; validation of the full document belongs to candidate check.
      if (value != null) {
        if (typeof value.kind !== 'string' || (value.reference != null && typeof value.reference !== 'string')) {
          throw new Error('Expected a baseline kind and a string or null reference.');
        }
        baseline = { kind: value.kind, reference: value.reference };
      }
    } catch (error) {
      const offset = (error as { pos?: number[] }).pos?.[0];
      const message = `Invalid Candidate metadata: ${(error as Error).message}`;
      throw new ArtifactError(message, [{ source: 'candidate', path: file, code: 'CANDIDATE_METADATA_INVALID', message,
        location: offset === undefined ? undefined : sourceLocation(source, offset) }]);
    }
  }
  const partitions: Record<Partition, string[]> = emptyPartitionInventory();
  const readiness = emptyPartitionReadiness();
  for (const partition of PARTITIONS) {
    partitions[partition] = files.filter(file => file.startsWith(`${partition}/`));
    readiness[partition] = inventory.directories.has(partition);
  }

  return {
    active: true,
    baseline,
    inventory: { partitions, bytes: inventory.bytes },
    history,
    readiness: {
      metadata,
      build: files.includes('build.md'),
      ...readiness,
    },
    guidance: {
      resume: 'Continue editing the active .xirang/candidate workspace.',
      restart: 'Explicitly remove or archive .xirang/candidate, then run "xirang candidate init" again.',
    },
  };
}
