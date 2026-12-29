import { diagnostic } from '../../utils/output.js';
import { cliLiteral } from '../../utils/cli-text.js';
/**
 * Shared Artifact Sync Engine.
 *
 * Single orchestration engine for planning, rendering, transforming,
 * and writing skill artifacts. Skills-only workflow surface.
 */

import path from 'path';
import * as fs from 'fs';
import { createHash } from 'crypto';
import { parse as parseToml, TomlError } from 'smol-toml';
import { ArtifactError, invalidUtf8Line, type LocatedIssue } from '../artifact-repair.js';
import { FileSystemUtils } from '../../utils/file-system.js';
import { XIRANG_DIR_NAME } from '../config.js';
import {
  generateSkillContent,
  getInstallableSkillTemplates,
  getManagedSkillDirNames,
  RETIRED_STAGE_SKILL,
} from '../shared/skill-generation.js';
import { readToolSkillVersion } from '../shared/tool-detection.js';
import {
  CODEX_AGENT_PROMPT_OPEN,
  getSubagentTemplates,
  generateSubagentContent,
  type SubagentArtifactFormat,
  type SubagentTemplate,
} from '../shared/subagent-generation.js';
import { blockedArtifactParent, hasRealArtifactParents, hasXirangArtifactOwnership, readToolFrontmatter } from '../shared/artifact-ownership.js';
import type { SkillTemplateEntry } from '../shared/skill-generation.js';
import { runTransforms } from './transforms/index.js';
import { ALL_WORKFLOWS, normalizeWorkflowIds, WORKFLOW_TO_SKILL_DIR } from '../workflow-surface.js';
import { ToolProfileRegistry } from './tool-profile/index.js';
import { COMMON_SKILL_NAME, getCommonSkillTemplate } from './workflows/common.js';
import type { SkillReferenceFile } from './types.js';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ArtifactSyncRequest {
  toolId: string;
  projectPath: string;
  workflows: readonly string[];
  version: string;
  requireCompleteDelivery?: boolean;
}

export interface ArtifactSyncResult {
  toolId: string;
  toolName: string;
  skillsWritten: number;
  agentsWritten: number;
  skillsRemoved: number;
  commandsRemoved: number;
  retainedReferences?: string[];
  error?: Error;
}

export interface ArtifactSyncSummary {
  results: ArtifactSyncResult[];
  totalSkillsWritten: number;
  totalAgentsWritten: number;
  totalSkillsRemoved: number;
  totalCommandsRemoved: number;
  failed: ArtifactSyncResult[];
  succeeded: ArtifactSyncResult[];
}

// ---------------------------------------------------------------------------
// Plan types
// ---------------------------------------------------------------------------

interface SharedReferenceSource {
  template: {
    referenceFiles?: readonly SkillReferenceFile[];
    referenceDependencies?: readonly SkillReferenceFile[];
  };
  workflowId: string;
}

export interface SharedReferenceFile {
  fileName: string;
  sourcePath: string;
  content: string;
}

interface ToolSyncPlan {
  toolName: string;
  skillsDir: string;
  agentsDir?: string;
  agentFormat?: SubagentArtifactFormat;
  skillEntries: SkillTemplateEntry[];
  subagentEntries: readonly SubagentTemplate[];
  expectedSkillDirNames: string[];
  managedSkillDirNames: string[];
}

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------

function templates(workflows: readonly string[], tools: readonly string[]) {
  const skillEntries = tools.length ? getInstallableSkillTemplates(normalizeWorkflowIds(workflows)) : [];
  const subagentEntries = tools.some(ToolProfileRegistry.supportsSubagents) ? getSubagentTemplates() : [];
  return { skillEntries, subagentEntries };
}

function referencesFor({ skillEntries, subagentEntries }: ReturnType<typeof templates>) {
  return collectSharedReferenceFiles([
    ...skillEntries,
    ...subagentEntries.map(template => ({ template, workflowId: template.name })),
  ]);
}

function buildPlan(request: ArtifactSyncRequest, shared?: ReturnType<typeof templates>): ToolSyncPlan | null {
  const profile = ToolProfileRegistry.get(request.toolId);
  if (!profile?.skillsDir) return null;
  const { skillEntries, subagentEntries } = shared ?? templates(request.workflows, [request.toolId]);
  return {
    toolName: profile.name,
    skillsDir: profile.skillsDir,
    agentsDir: profile.agentsDir,
    agentFormat: profile.agentFormat,
    skillEntries,
    subagentEntries: profile.agentsDir && profile.agentFormat ? subagentEntries : [],
    expectedSkillDirNames: skillEntries.map((e) => e.dirName),
    managedSkillDirNames: getManagedSkillDirNames(),
  };
}

const REFERENCE_GROUPS = new Set([
  'apply', 'archive', 'artifacts', 'build', 'cli', 'configuration', 'debugging', 'experiments', 'explore',
  'implementation', 'model', 'propose', 'quality', 'records', 'testing',
]);

function toSharedReferenceFileName(referencePath: string): string {
  // Source declarations use POSIX paths; only the filesystem join is platform-specific.
  const [root, group = '', name, ...rest] = referencePath.split('/');
  if (root !== 'references' || !REFERENCE_GROUPS.has(group) ||
      !/^[a-z][a-z0-9-]*\.md$/.test(name ?? '') || rest.length) {
    throw new Error(`Invalid skill reference path: ${referencePath}`);
  }
  return path.posix.join(group, name);
}

function assertToolNeutralReference(referencePath: string, content: string): void {
  if (/\[\[(?:skill|invoke):|\/xirang:|\$xirang-|(?:^|[^\w./-])\/(?:skill:)?xirang-/m.test(content)) {
    throw new Error(`Tool-specific syntax in skill reference file: ${referencePath}`);
  }
}

export function collectSharedReferenceFiles(
  sources: readonly SharedReferenceSource[]
): SharedReferenceFile[] {
  const byFileName = new Map<string, { workflowId: string; reference: SharedReferenceFile }>();

  function add(source: SharedReferenceSource, file: SkillReferenceFile, dependency = false): void {
    const fileName = toSharedReferenceFileName(file.path);
    const previous = byFileName.get(fileName);
    if (previous) {
      // A dependency reuses the canonical file; two owners still conflict.
      if (dependency && previous.reference.content === file.content) return;
      throw new Error(
        `Duplicate skill reference file name: ${fileName} from ${previous.workflowId} and ${source.workflowId}`
      );
    }
    assertToolNeutralReference(file.path, file.content);
    byFileName.set(fileName, {
      workflowId: source.workflowId,
      reference: { fileName, sourcePath: file.path, content: file.content },
    });
  }

  for (const source of sources) {
    for (const file of source.template.referenceFiles ?? []) add(source, file);
  }
  for (const source of sources) {
    for (const file of source.template.referenceDependencies ?? []) add(source, file, true);
  }
  return [...byFileName.values()].map(({ reference }) => reference);
}

const STALE_SHARED_REFERENCE_FILES = [
  'xirang-apply-phase2-optimization.md',
  'xirang-apply-step-3-phase1-verification.md',
  'xirang-apply-step-4-phase2-optimization.md',
  'xirang-apply-step-5-phase3-seal.md',
  'xirang-definition-framing.md',
  'xirang-relation-authoring.md',
] as const;

// Unmarked bodies from the last flat layout (314861fe), after stripping its delivery marker.
// This inventory also restores the baseline's exact-body check for registered tool-local copies.
const BASELINE_FLAT_REFERENCE_HASHES: Readonly<Record<string, string>> = {
  'xirang-apply-design-revision.md': '69365a429ef63928e2007931b02d18e121e84ae379d825c316676e44e693e6fa',
  'xirang-apply-step-1-preparation.md': 'ccf2245ac93c8fd880e36270388d233c5719bb50ae2b5c9303e42ae137eece77',
  'xirang-apply-step-2-branch-isolation.md': '8b02783213294b3af709c3e0e961678495759d9e2dc67ed85871c0106e325201',
  'xirang-apply-step-2-current-branch.md': 'f4c9b16bf2bc53584762c6bd59ba65054b289da0d16e3098372f5a650ec1aebc',
  'xirang-apply-step-2-worktree-isolation.md': '538c67e9f1c7ea31205fbf4de040119a76ec11607901191fce5533bf40bd9e63',
  'xirang-apply-step-3-review.md': '8ed85ec6d24c10241b6f90a335d846297786985a178500ffe3f7b6294b2d1b58',
  'xirang-apply-step-4-optimization.md': '6fa36f05d67d9fb2c62102308a73fe6013c5458ee8491a8189997e84ffb88986',
  'xirang-apply-step-5-seal.md': '91917013e50918bcb8441ef720af7a76f5e1bad6482aeb5beef0156d9d4f1755',
  'xirang-apply-step-6-output.md': 'd77ed0f2da0c33b01681774dd1c193ebc9fbe15e759686135d9fb1acfa07f829',
  'xirang-archive-commit-message.md': 'f018d51eeabef54364df304e91f0817131522d2f2f3d90fd6d072a702ab2da1f',
  'xirang-artifact-design.md': '25b7d8f5c7669bffba96312934b16a48b758148e1cf713ebe54e6202f49776a1',
  'xirang-artifact-proposal.md': 'd49d71525dc429f954df66e82280dc3dacb9a38e0305d48b9d3d34dc247ae2a1',
  'xirang-artifact-semantic-delta.md': 'd1b4c2a09c4242b2393e60baa1f7af6506661dfcbdd8486881971206e8253494',
  'xirang-artifact-tasks.md': 'd77d967f1c0147fa55fa2117bf612b3f338c78a4895ba6c8f7d96ae701d6d429',
  'xirang-boundary-commit-message.md': 'f8d867e9f02d6430567342b806b476cca27ae1495c2302430ae47bf65fe8a1a2',
  'xirang-business-specification-standard.md': '0ffeea568f4f56fb3bb29316b046d9610534b4c4475ff56c54360e17f0433724',
  'xirang-configuration-edit.md': '047572300c162b72b517f44e2be72c535e108e861bfa47d2244bd729d2c1d1af',
  'xirang-decomposition-authoring.md': '15f8e10484e3732abebb3ae3432bce97f2d7ff70b46740131ebb795afecee43b',
  'xirang-design-record-compilation.md': '6716e6af237d077189e857198be52fa11ee69b3eafdba88165d885ca114dd590',
  'xirang-design-record.md': 'ea648ce52bc5b31dd2328e37fdbad4e350f1febb589589c1bc50c2a1aa63dcec',
  'xirang-explore-supperpowers-style.md': '81dfe5863053cc7f28f0733a13dcebf61e327d2554b5d82a9b194a9a42c38e57',
  'xirang-merge-summary-message.md': '68e5562766d8178ae472900b8c84cf24f37a058cac0a9f08fb99f08d19152492',
  'xirang-model-context.md': '8153b497ee74b3626d0a17c97547868cfaa9fb8b901f38bb8487fe9899b17237',
  'xirang-model-notation.md': '654010dd49742151c942b094fcb1eaf83dfd6215dd8e26937823a8820f4ce85d',
  'xirang-optimization-failure-diagnosis.md': '7e411cea5b6a9ca57f721ab44de1477b6ff30496eb086e0891afdf3e3bc1d1b8',
  'xirang-quality-cli.md': 'fc4d8079e419ccbb51f20388ae981eb11708bc8b1ea80f882bb4946c5e0810ff',
  'xirang-quality-recovery.md': '76373d3fb52955c513ce9a48711828c2c280c0dcb4326b055604751668162aab',
  'xirang-semantic-authoring.md': 'b0a0cae56baf195a363f803b1e1e7d19b447d3573448a6d2f0529e631d8d41c0',
  'xirang-semantic-refinement.md': 'a479fd2bcdb827b15cd3e419bfdb49f342b5d618fed1d60f0b57ec9530e2d2b4',
  'xirang-test-quality.md': '52f5b92e60805a00bee1a7c4fc4ce86925a96b7252e4826bb6e7770cd0547368',
};

const RETIRED_STAGE_REFERENCE = 'snack/reconcile.md';
const RETIRED_MANAGED_REFERENCE_HASHES: Readonly<Record<string, string>> = {
  [RETIRED_STAGE_REFERENCE]: '0d2b65bd5705ff92ec806e8c6f60e1be51b7787fcefd03e67e6a4bf3c4a9ffaf',
  'model/expected.md': 'a34435bbe99fca6c70234859c7f40157d7687998f8d9688797edfede8646ac85',
  'testing/test-quality.md': '02d9d5c203760be352876b1c574401e42873bef09a862face6eb9a565b4c06ff',
  'quality/reassessment.md': '5f2071ede71d7dd120945f92f4240dfb183b432e5ba4bdb719fd9a7e64244dbe',
  'quality/opt-reassessment.md': '11902b1d126b6236159b85aa6040c63ee9d0a42cf5cfb433951b371539719415',
  'apply/partial-review.md': 'ff72e02b6aefea8b8adfd30c38834610ed3407724232a2bbed78113c3f08a566',
  'apply/repeated-failure.md': 'fa0381afc77d6769f83fbb2c9ef21f35dbe7aa311187789998abaccd3fc5fcd2',
  'implementation/external-systems.md': 'bab1cd82348c1bd8bf3070d879137454fbed3e6380acb593834b3ad007e02eb5',
  'quality/correction-review.md': '5b7e3c5a40821195eed0ac7d351727650260e2470d6032d1313f1ef6e3f5ea2f',
  'quality/optimization-failure.md': '7e411cea5b6a9ca57f721ab44de1477b6ff30496eb086e0891afdf3e3bc1d1b8',
  'quality/recovery.md': '2745b2539b1287622f8c67ea25f00b4f0fc745e4edb384529444975d6359d423',
  'quality/seal.md': '62da8a57631e19cf96a9773a261122d8bbc9f21b2dc1351d14f55ba6fe20c8fb',
  'quality/wording-clarification.md': '4bd7d989de648e096d10ca383a1650ead85608aadae095b4c92e0f33a65589e4',
  'apply/design-revision.md': '1979cc029a8a289b1e8d3962f38cc04265281bcb868a602467ff0518fb033f21',
  'records/coverage.md': '415d0bcfa3f0611bf5ac28d315f2f6e23fd41d5ff68eda45935f666c8a06844d',
  'apply/isolation-branch.md': '5f8912cc551b3abe491740084ec61c011e4457df34acea4fad45f8a68a79310f',
  'apply/isolation-worktree.md': 'e83446221e14feb0124a1b8279c82db6b6a4118dc08093c654a6ae899af20bf6',
  'apply/isolation-current-branch.md': '9272eebd9cb8a3f7d182b2d84aa7120922f956ca3b4a5a3fd733130e32718c68',
  'archive/git-handoff.md': '19416d3e05c0425da86e028d714a82612ca7b43196afc03551b8122737a7d143',
  'archive/commit-boundary.md': 'a437266611cd5e2b53776ba0c68738780e3e4985951debaab9092f4d2080f201',
  'archive/commit-archive.md': '9775b5fcf25824bc3a7163c155c35c2dd6f2d7b7587fb61436bd057c05aee995',
  'archive/commit-merge-summary.md': 'b378b82e7bdd0c11275c4358ac17a7cf8a0296644da9c650d62be9d1b28f8f02',
  'xirang-configuration-use.md': '290c84f4fa3296985ec0d462ea9d8c15356dfc3028b75dea3630fb0d2720f802',
  'xirang-artifact-specs.md': '67ce28b1dec2286b9961e7912e59762f5bc73f18c3dec7db2ea441d2a8e854fd',
  'xirang-self-read-protocol.md': '60441cc8f4477c03c9eb89fbd3c18aeb5959d7cf5a25ddf8264cff77eaced901',
  'xirang-decision-rules.md': 'f6f5364e560aa9bf22b88c72734f9dcb9188db21832b3c0301b028e484449ae9',
  'xirang-output-protocol.md': 'c840a954078cc0a5dc8c1932d2efb78fe4d0223dec8c8b7ba32bcfd4677e1932',
  'xirang-evidence-protocol.md': '0908fc37927b9cf418ef1c7339559100168d0acbee880ccc728cd7a59bf4ed86',
  'xirang-terminology-awareness.md': 'c6a0cca37dd18bb74196204012e50a3919ee375393b9fb968aa5b7a142692218',
  'xirang-report-schema.md': 'ec1c8fb035345bd57bf08beb8cc0823eb4f75921568b9ce6ba5c9274fbf7c623',
};

const LEGACY_FLAT_REFERENCE_HASHES: Readonly<Record<string, string>> = {
  'xirang-decomposition-use.md': '27d9be6a3f6f4185cefda00b805d9909f530d0d3b85441c24a58940ec9501b79',
  'xirang-artifact-design.md': '1a7ea39e0aa075246b02c26a7bb6d95863ec8e58526244fa44be759ff84e5071',
  'xirang-model-context.md': '8fc434f184f1c3177ad682b8771575e2d141b1ad89123a9c1e41aa5c74c2cb38',
};
const RETIRED_SHARED_REFERENCE_NAMES = new Set([
  'quality/reach.md', 'quality/open-ended-reach.md',
  ...STALE_SHARED_REFERENCE_FILES, ...Object.keys(BASELINE_FLAT_REFERENCE_HASHES),
  ...Object.keys(LEGACY_FLAT_REFERENCE_HASHES), ...Object.keys(RETIRED_MANAGED_REFERENCE_HASHES),
]);

const MANAGED_REFERENCE_MARKER = '<!-- Generated by Xirang -->\n';
function hasManagedReferenceMarker(content: string): boolean {
  return content.replace(/\r\n/g, '\n').startsWith(MANAGED_REFERENCE_MARKER);
}
const LEGACY_AGENT_HASHES: Readonly<Record<string, string>> = {
  "pi:xirang-reviewer": "421e3ca13ef70de651bd0d3516e01d1563657a73ac78f9d76021a26a83180ade",
  "pi:xirang-optimizer": "143f479f1f0524f8b00e9867933bedf06e7e81ec167317bbb1bd585f7816d6c5",
  "pi:xirang-experimenter": "ceda7145a530329fc9d71457e644c41825e2f6c63f513d87a47e13ab6e67b375",
  "claude:xirang-reviewer": "421e3ca13ef70de651bd0d3516e01d1563657a73ac78f9d76021a26a83180ade",
  "claude:xirang-optimizer": "11f5fce90fb0e657ce843efebc9631e4e4487c284c7dcc51f448a741606a224b",
  "claude:xirang-experimenter": "012049acdbd456d44445f85ec4f68d8e8e9b053947d4bebeb0ed733042842f67",
  "opencode:xirang-reviewer": "62d071f41981e059a0854f7c2dbdaf132488cb797e89b2bf31c0d2b5ae6f8f1b",
  "opencode:xirang-optimizer": "92889c144de2318348027cb7b5c6e9b47fb8b637e4bb3af63f83156bb5ce86e8",
  "opencode:xirang-experimenter": "8b397ba73d9165a01be78b702ed0f49bd8af8e602286fbc8e6bf6a007156eed5",
  "codex:xirang-reviewer": "f5eb58a7deed4a498bb26dcec0e073f122cb6962c63c5486270b7936dd6b6580",
  "codex:xirang-optimizer": "e1b820a8abb1cf11e4e299d53dfb0fabf54482dfecc26f42fa76a5f95a3387ae",
  "codex:xirang-experimenter": "249530ca8e4311de37801df39df10913722b959eec399ecb58687b7b705361a1"
};

function reportPreservedUserOwned(file: string): void {
  diagnostic(`Xirang preserved the user-owned file at ${cliLiteral(file)}.`, 'TOOL_FILE_UNMANAGED');
}

async function canReplaceManagedFile(file: string, owned: (content: string) => boolean): Promise<boolean> {
  try {
    const stat = await fs.promises.lstat(file);
    if (!stat.isSymbolicLink() && stat.isFile() && owned(await fs.promises.readFile(file, 'utf8'))) return true;
    reportPreservedUserOwned(file);
    return false;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return true;
    throw error;
  }
}

function ownsRetiredReference(content: string, fileName: string): boolean {
  if (hasManagedReferenceMarker(content)) return true;
  const digest = createHash('sha256').update(content.replace(/\r\n/g, '\n')).digest('hex');
  return digest === BASELINE_FLAT_REFERENCE_HASHES[fileName] || digest === LEGACY_FLAT_REFERENCE_HASHES[fileName] ||
    digest === RETIRED_MANAGED_REFERENCE_HASHES[fileName];
}

/** Validate the whole parent chain before creating or retiring any shared reference. */
function checkProjectReferenceDirectories(projectPath: string, references: readonly SharedReferenceFile[]): void {
  const workspace = path.join(projectPath, XIRANG_DIR_NAME);
  const referencesDir = path.join(workspace, 'references');
  const groups = new Set(references.map(({ fileName }) => path.dirname(path.join(referencesDir, fileName))));
  for (const dir of [workspace, referencesDir, ...groups]) {
    if (!hasRealArtifactParents(projectPath, path.join(dir, '_'))) {
      throw new Error(`Managed reference directory is not a real directory: ${dir}`);
    }
  }
}

async function ensureReferenceDirectory(dir: string): Promise<void> {
  try {
    await fs.promises.mkdir(dir, { recursive: true });
    // Refuse a user-owned link or file at a reference directory path.
    if ((await fs.promises.lstat(dir)).isDirectory()) return;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
  }
  throw new Error(`Managed reference directory is not a directory: ${dir}`);
}

async function writeSharedReferences(
  projectPath: string,
  references: readonly SharedReferenceFile[]
): Promise<number> {
  checkProjectReferenceDirectories(projectPath, references);
  const referencesDir = path.join(projectPath, XIRANG_DIR_NAME, 'references');
  await ensureReferenceDirectory(referencesDir);

  const writes: { file: string; content: string }[] = [];
  for (const reference of references) {
    const file = path.join(referencesDir, reference.fileName);
    await ensureReferenceDirectory(path.dirname(file));
    const normalized = reference.content.replace(/\r\n/g, '\n');
    if (!await canReplaceManagedFile(file, content => hasManagedReferenceMarker(content) ||
      content.replace(/\r\n/g, '\n') === normalized
    )) {
      throw Object.assign(new Error(`Cannot deliver the built-in reference at ${cliLiteral(file)} because it would replace a user-owned object.`), {
        suggestion: 'Review the object with its owner before moving it.',
      });
    }
    const current = await fs.promises.readFile(file, 'utf8').catch((error: NodeJS.ErrnoException) => {
      if (error.code !== 'ENOENT') throw error;
      return undefined;
    });
    if (current?.replace(/\r\n/g, '\n') !== MANAGED_REFERENCE_MARKER + normalized) {
      writes.push({ file, content: MANAGED_REFERENCE_MARKER + reference.content });
    }
  }
  for (const { file, content } of writes) await FileSystemUtils.writeFileAtomically(file, content);
  return writes.length;
}

// The former registrations for tool-local cleanup, by skill directory.
const LEGACY_SKILL_REFERENCES: Readonly<Record<string, readonly string[]>> = {
  'xirang-common': [
    'artifact-proposal.md',
    'artifact-semantic-delta.md',
    'artifact-design.md',
    'artifact-tasks.md',
    'configuration-edit.md',
    'business-specification-standard.md',
    'design-record.md',
    'design-record-compilation.md',
    'semantic-refinement.md',
    'model-context.md',
    'semantic-authoring.md',
    'test-quality.md',
    'decomposition-authoring.md',
    'model-notation.md',
  ],
  'xirang-apply-change': [
    'apply-step-1-preparation.md',
    'apply-step-2-branch-isolation.md',
    'apply-step-2-worktree-isolation.md',
    'apply-step-2-current-branch.md',
    'apply-design-revision.md',
    'quality-recovery.md',
    'quality-cli.md',
    'optimization-failure-diagnosis.md',
    'apply-step-3-review.md',
    'apply-step-4-optimization.md',
    'apply-step-5-seal.md',
    'apply-step-6-output.md',
  ],
  'xirang-archive-change': [
    'archive-commit-message.md',
    'boundary-commit-message.md',
    'merge-summary-message.md',
  ],
  'xirang-explore': [
    'explore-supperpowers-style.md',
  ],
};

async function readRegularFile(file: string): Promise<string | undefined> {
  try {
    if (!(await fs.promises.lstat(file)).isFile()) return undefined;
    return await fs.promises.readFile(file, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return undefined;
  }
}

async function removeOwnedFile(
  projectPath: string, file: string, owns: (content: string, file: string) => boolean, reportPreserved = false,
): Promise<boolean> {
  if (!hasRealArtifactParents(projectPath, file)) return false;
  try {
    if (!(await fs.promises.lstat(file)).isFile() || !owns(await fs.promises.readFile(file, 'utf8'), file)) {
      if (reportPreserved) reportPreservedUserOwned(file);
      return false;
    }
    await fs.promises.unlink(file);
    return true;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false;
    throw error;
  }
}

async function retireToolReferences(projectPath: string, plan: ToolSyncPlan): Promise<void> {
  const skillsDir = path.join(projectPath, plan.skillsDir, 'skills');
  let removed = 0;
  try {
    for (const [dirName, names] of Object.entries(LEGACY_SKILL_REFERENCES)) {
      const skillDir = path.join(skillsDir, dirName);
      const file = path.join(skillDir, 'SKILL.md');
      if (!hasRealArtifactParents(projectPath, file)) continue;
      const skill = await readRegularFile(file);
      if (skill === undefined || !hasXirangArtifactOwnership(skill, file)) continue;
      for (const name of names) {
        if (await removeOwnedFile(projectPath, path.join(skillDir, 'references', name),
          content => ownsRetiredReference(content, `xirang-${name}`))) removed++;
      }
    }
  } finally {
    if (removed) diagnostic(`Removed ${removed} retired tool-local reference file(s) for ${plan.toolName}.`, 'REFERENCES_RETIRED');
  }
}

function renderSkill(entry: SkillTemplateEntry, toolId: string, version: string): string {
  return generateSkillContent(entry.template, version, instructions => runTransforms(instructions, {
    toolId, workflowId: entry.workflowId, artifactType: 'skill',
  }));
}

function unfinishedPrompt(error: TomlError, line: string): boolean {
  return line === CODEX_AGENT_PROMPT_OPEN && error.column === CODEX_AGENT_PROMPT_OPEN.length - 2;
}

function codexAgentModel(content: string): unknown {
  // Without LF, TOML reports a control character instead of an unfinished
  // string. Accept the completed newline only at the generated prompt's EOF.
  const split = content.endsWith('\r') && content.includes(`\n${CODEX_AGENT_PROMPT_OPEN}`);
  try {
    const parsed = parseToml(split ? content + '\n' : content);
    if (split && !(content.endsWith('\n"""\r') && typeof parsed.developer_instructions === 'string')) {
      return parseToml(content).model;
    }
    return parsed.model;
  } catch (error) {
    if (!(error instanceof TomlError)) throw error;
    const lines = content.split('\n');
    const line = lines[error.line - 1]?.replace(/\r$/, '');
    const interruptedOpen = line && error.line === lines.length && CODEX_AGENT_PROMPT_OPEN.startsWith(line);
    if (!interruptedOpen && !unfinishedPrompt(error, line)) throw error;
    // Older Xirang wrote the generated prompt (the last field) in place.
    // Repair its truncated tail only when the preceding user settings parse.
    return parseToml(lines.slice(0, error.line - 1).join('\n') + '\n').model;
  }
}

function extractUserModel(
  content: string,
  extension: string,
  file: string
): string | undefined {
  if (extension === 'toml') {
    const model = codexAgentModel(content);
    return typeof model === 'string' ? model : undefined;
  }

  const fm = readToolFrontmatter(content, file);
  return typeof fm?.model === 'string' ? fm.model : undefined;
}

const RETIRED_SWEEPER_AGENT_NAME = 'xirang-impact-sweeper';
const RETIRED_SWEEPER_AGENT_HASHES = new Set([
  '506e4a65501583b87d24903646bb37f5e57375606e1ce02add7b635549d4ba3f',
  '8aa784ad9ce0968679ff707a0ffc7d4be1e48a902284b5daac44942647dbb83c',
  'bd138bbc5397df5d7e952af0282af4b88369b9a831932ed091442da9ff7c3c73',
  '70561628e52da745070ef469b4ede9a8d88bb9cd785e053ce033d3adf1e363b4',
  '13887e077eb13514c3ecdf469329dd496456b7efc052708a3af65a0516ba6bae',
]);

function ownsRetiredSweeperAgent(content: string, file: string): boolean {
  const hash = createHash('sha256').update(content).digest('hex');
  if (RETIRED_SWEEPER_AGENT_HASHES.has(hash)) return true;
  if (path.extname(file) === '.toml') return content.startsWith(`# Generated by Xirang: ${RETIRED_SWEEPER_AGENT_NAME} `);

  try {
    const parsed = readToolFrontmatter(content, file);
    return (parsed?.metadata?.xirangAgent === RETIRED_SWEEPER_AGENT_NAME && typeof parsed?.metadata?.generatedBy === 'string') ||
      (parsed?.name === RETIRED_SWEEPER_AGENT_NAME && hasXirangArtifactOwnership(content, file));
  } catch { return false; }
}

// Use the same ownership test for replacement and recovery from an interrupted refresh.
function ownsCurrentSubagent(content: string, toolId: string, name: string, extension: string, file: string): boolean {
  const normalized = content.replace(/\r\n/g, '\n').replace(/^model\s*[:=].*\n/gm, '');
  if (createHash('sha256').update(normalized).digest('hex') === LEGACY_AGENT_HASHES[`${toolId}:${name}`]) return true;
  if (extension === 'toml') return content.startsWith(`# Generated by Xirang: ${name} `);
  try {
    const parsed = readToolFrontmatter(content, file);
    return typeof parsed?.metadata?.generatedBy === 'string' && parsed.metadata.xirangAgent === name;
  } catch { return false; }
}

function renderSubagent(template: SubagentTemplate, toolId: string, extension: string, version: string, file: string, existing = ''): string {
  const userModel = extractUserModel(existing, extension, file);
  return generateSubagentContent(userModel && userModel !== 'inherit' ? { ...template, model: userModel } : template, toolId, version);
}

interface ToolArtifact {
  file: string;
  kind: 'skill' | 'agent';
  skillDirName?: string;
  owns: (content: string, file: string) => boolean;
  render: (existing?: string) => string;
}

function* toolArtifacts({ projectPath, toolId, version }: ArtifactSyncRequest, plan: ToolSyncPlan): Generator<ToolArtifact> {
  for (const entry of plan.skillEntries) {
    yield {
      file: path.join(projectPath, plan.skillsDir, 'skills', entry.dirName, 'SKILL.md'),
      kind: 'skill',
      skillDirName: entry.dirName,
      owns: hasXirangArtifactOwnership,
      render: () => renderSkill(entry, toolId, version),
    };
  }
  if (!plan.agentsDir || !plan.agentFormat) return;
  const extension = plan.agentFormat === 'toml' ? 'toml' : 'md';
  for (const template of plan.subagentEntries) {
    const file = path.join(projectPath, plan.agentsDir, 'agents', `${template.name}.${extension}`);
    yield {
      file,
      kind: 'agent',
      owns: content => ownsCurrentSubagent(content, toolId, template.name, extension, file),
      render: existing => renderSubagent(template, toolId, extension, version, file, existing),
    };
  }
}

const settingsSuggestion = 'Work with the owner to correct the Subagent settings before refreshing Xirang guidance.';

// A write interrupted mid-character is recoverable only inside the generated body.
// Never use replacement decoding to recover a user-selected model.
function truncatedAgentBody(bytes: Buffer, file: string): string | undefined {
  let prefix: string;
  try {
    prefix = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes, { stream: true });
  } catch {
    return undefined;
  }
  if (path.extname(file) === '.md') return /^---\r?\n[\s\S]*?\r?\n---\r?\n/.test(prefix) ? prefix : undefined;
  try {
    parseToml(prefix);
  } catch (error) {
    if (error instanceof TomlError && unfinishedPrompt(error, prefix.split(/\r?\n/)[error.line - 1])) return prefix;
  }
  return undefined;
}

// Missing files can be created. Never treat a non-file or unowned file as missing.
function readToolArtifact({ file, kind, owns }: ToolArtifact) {
  try {
    if (!fs.lstatSync(file).isFile()) return null;
    const bytes = fs.readFileSync(file);
    const content = bytes.toString('utf8');
    if (!owns(content, file)) return null;
    const invalid = kind === 'agent' && invalidUtf8Line(bytes);
    if (!invalid) return { content, truncated: false };
    const recovered = truncatedAgentBody(bytes, file);
    if (recovered !== undefined) return { content: recovered, truncated: true };
    const issue = {
      path: file, ...invalid, code: 'TOOL_SETTINGS_INVALID', suggestion: settingsSuggestion,
      message: 'Invalid UTF-8 in managed Subagent file; original preserved.',
    };
    throw new ArtifactError(`${file}:${invalid.line}: ${issue.message}`, [issue]);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw error;
  }
}

function* toolWrites(request: ArtifactSyncRequest, plan: ToolSyncPlan, mode: 'check' | 'changed' | 'all', readySkills?: Set<string>) {
  // Report preserved objects on refresh, not on every no-op update or drift query.
  let refreshing = mode === 'all';
  const preserved: string[] = [];
  const required = mode !== 'check' && request.requireCompleteDelivery;
  for (const artifact of toolArtifacts(request, plan)) {
    const { file, kind, render } = artifact;
    const blocked = blockedArtifactParent(request.projectPath, file);
    if (blocked !== undefined) {
      if (required) {
        const error = new Error(`Cannot deliver ${cliLiteral(file)} because ${cliLiteral(blocked)} is not a real directory; the existing object was preserved.`);
        throw Object.assign(error, { path: blocked });
      }
      continue;
    }
    const current = readToolArtifact(artifact);
    if (current === null) {
      if (refreshing || required) reportPreservedUserOwned(file);
      else if (mode === 'changed') preserved.push(file);
      if (required) throw Object.assign(new Error(`Cannot deliver ${cliLiteral(file)} because it would replace a user-owned object.`), { path: file });
      continue;
    }
    // Render with the same user settings we inspected for ownership.
    const existing = current?.content;
    let content: string;
    try {
      content = render(existing);
    } catch (error) {
      if (error instanceof TomlError && existing !== undefined) {
        const { line, column } = error;
        const start = existing.split(/(?<=\n)/).slice(0, line - 1).join('').length;
        const offset = Buffer.byteLength(existing.slice(0, start + column - 1));
        // smol-toml appends a code frame containing adjacent user settings.
        const message = error.message.split('\n', 1)[0];
        const issue = { path: file, line, location: { line, column, offset }, code: 'TOOL_SETTINGS_INVALID', message, suggestion: settingsSuggestion };
        throw new ArtifactError(`${file}:${line}:${column}: ${message}`, [issue]);
      }
      throw Object.assign(new Error(`Cannot render Xirang guidance for ${cliLiteral(file)}.`, { cause: error }), { path: file });
    }
    // Cleanup runs only after all yielded writes succeed. Skipped user objects never count.
    if (artifact.skillDirName) readySkills?.add(artifact.skillDirName);
    if (mode !== 'all' && !current?.truncated && existing?.replace(/\r\n/g, '\n') === content.replace(/\r\n/g, '\n')) continue;
    if (!refreshing && mode === 'changed') {
      refreshing = true;
      preserved.forEach(reportPreservedUserOwned);
    }
    yield { file, kind, content };
  }
}

const RETIRED_MANAGED_COMMANDS: Readonly<Record<string, readonly string[]>> = {
  claude: ['commands/xirang/apply.md'],
  'github-copilot': ['prompts/xirang-apply.prompt.md'],
};

async function retireToolArtifacts(request: ArtifactSyncRequest, plan: ToolSyncPlan, readySkills: ReadonlySet<string>) {
  const { projectPath, toolId } = request;
  await retireToolReferences(projectPath, plan);
  let commandsRemoved = 0;
  let agentsRemoved = 0;
  let skillsRemoved = 0;
  const retainedReferences: string[] = [];
  try {
    for (const relativePath of RETIRED_MANAGED_COMMANDS[toolId] ?? []) {
      const file = path.join(projectPath, plan.skillsDir, relativePath);
      if (await removeOwnedFile(projectPath, file, hasXirangArtifactOwnership)) commandsRemoved++;
    }
    if (plan.agentsDir && plan.agentFormat) {
      const extension = plan.agentFormat === 'toml' ? 'toml' : 'md';
      const file = path.join(projectPath, plan.agentsDir, 'agents', `${RETIRED_SWEEPER_AGENT_NAME}.${extension}`);
      if (await removeOwnedFile(projectPath, file, ownsRetiredSweeperAgent)) agentsRemoved++;
    }
    const expected = new Set(plan.expectedSkillDirNames);
    for (const name of plan.managedSkillDirNames) {
      if (expected.has(name)) continue;
      if (name === RETIRED_STAGE_SKILL && (!readySkills.has(COMMON_SKILL_NAME) || !readySkills.has(WORKFLOW_TO_SKILL_DIR.propose))) {
        if (readToolSkillVersion(projectPath, plan.skillsDir, name) !== null) retainedReferences.push(RETIRED_STAGE_REFERENCE);
        continue;
      }
      const dir = path.join(projectPath, plan.skillsDir, 'skills', name);
      if (!await removeOwnedFile(projectPath, path.join(dir, 'SKILL.md'), hasXirangArtifactOwnership)) continue;
      skillsRemoved++;
      try { await fs.promises.rmdir(dir); } catch (error) {
        if (!['ENOENT', 'ENOTEMPTY', 'EEXIST'].includes((error as NodeJS.ErrnoException).code ?? '')) throw error;
      }
    }
  } finally {
    const removed = skillsRemoved + agentsRemoved + commandsRemoved;
    if (removed) diagnostic(`Removed ${removed} retired tool artifact(s) for ${plan.toolName}.`, 'TOOL_ARTIFACTS_RETIRED');
  }
  return { skillsRemoved, commandsRemoved, retainedReferences };
}

async function syncTool(
  request: ArtifactSyncRequest, plan: ToolSyncPlan | null, refresh: 'all' | 'changed' | 'none',
  prepareReferences?: (plan: ToolSyncPlan) => Promise<number>,
): Promise<ArtifactSyncResult> {
  const result: ArtifactSyncResult = {
    toolId: request.toolId, toolName: plan?.toolName ?? request.toolId,
    skillsWritten: 0, agentsWritten: 0, skillsRemoved: 0, commandsRemoved: 0,
  };
  try {
    if (!plan) {
      const message = `Cannot determine the skills directory for ${cliLiteral(request.toolId)}.`;
      throw new ArtifactError(message, [{ code: 'TOOL_DELIVERY_FAILED', path: '', message }]);
    }
    const readySkills = new Set<string>();
    if (refresh !== 'none') {
      await prepareReferences?.(plan);
      let skillsWritten = 0;
      let agentsWritten = 0;
      for (const { file, kind, content } of toolWrites(request, plan, refresh, readySkills)) {
        await FileSystemUtils.writeFileAtomically(file, content);
        if (kind === 'skill') skillsWritten++;
        else agentsWritten++;
      }
      // Only a complete publication is ready to activate. Later cleanup cannot undo it.
      result.skillsWritten = skillsWritten;
      result.agentsWritten = agentsWritten;
    }
    Object.assign(result, await retireToolArtifacts(request, plan, readySkills));
  } catch (error) {
    result.error = error instanceof Error ? error : new Error(String(error ?? 'Unknown error'));
  }
  return result;
}

function summarize(results: ArtifactSyncResult[]): ArtifactSyncSummary {
  return {
    results,
    totalSkillsWritten: results.reduce((sum, r) => sum + r.skillsWritten, 0),
    totalAgentsWritten: results.reduce((sum, r) => sum + r.agentsWritten, 0),
    totalSkillsRemoved: results.reduce((sum, r) => sum + r.skillsRemoved, 0),
    totalCommandsRemoved: results.reduce((sum, r) => sum + r.commandsRemoved, 0),
    failed: results.filter((r) => r.error),
    succeeded: results.filter((r) => !r.error),
  };
}

export function reportToolRefresh(summary: ArtifactSyncSummary) {
  if (summary.totalSkillsWritten || summary.totalAgentsWritten) {
    diagnostic('New or refreshed Xirang guidance takes effect in a new Agent tool session.', 'TOOL_RESTART_REQUIRED');
  }
}

/** Keep each tool's diagnostic separate from independent configuration failures. */
export function requireToolDelivery(summary: ArtifactSyncSummary, configError?: NodeJS.ErrnoException): void {
  const issues: (LocatedIssue & { id?: string })[] = [];
  const messages: string[] = [];
  for (const { toolName, toolId, error } of summary.failed) {
    if (!error) continue;
    if (error instanceof ArtifactError) {
      messages.push(error.message);
      for (const detail of error.issues) issues.push({ ...detail, id: toolId });
    } else {
      const message = `${cliLiteral(toolName)}: ${error.message}`;
      messages.push(message);
      const { path: file, code } = error as NodeJS.ErrnoException;
      issues.push({ code: 'TOOL_DELIVERY_FAILED', ...(code && { causeCode: code }), path: file ?? '', id: toolId, message });
    }
  }
  if (configError) {
    messages.push(configError.message);
    const code = 'CONFIG_WRITE_FAILED';
    const message = configError.message.startsWith(code + ': ') ? configError.message.slice(code.length + 2) : configError.message;
    issues.push({ path: configError.path ?? '', code, message });
  }
  if (issues.length) throw new ArtifactError(messages.join('\n'), issues);
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export const ArtifactSyncEngine = {
  async retireProjectReferences(projectPath: string, results: readonly ArtifactSyncResult[] = []): Promise<void> {
    checkProjectReferenceDirectories(projectPath, []);
    const referencesDir = path.join(projectPath, XIRANG_DIR_NAME, 'references');
    await ensureReferenceDirectory(referencesDir);
    let removed = 0;
    try {
      const retained = new Set(results.flatMap(result => result.retainedReferences ?? []));
      for (const fileName of RETIRED_SHARED_REFERENCE_NAMES) {
        if (retained.has(fileName)) continue;
        const file = path.join(referencesDir, fileName);
        if (await removeOwnedFile(projectPath, file, content => ownsRetiredReference(content, fileName), true)) removed++;
      }
    } finally {
      if (removed) diagnostic(`Removed ${removed} retired project reference file(s).`, 'REFERENCES_RETIRED');
    }
  },

  checkProjectReferenceDirectories,
  syncProjectReferences: writeSharedReferences,
  hasToolDrift(request: ArtifactSyncRequest) {
    const plan = buildPlan(request);
    return plan !== null && !toolWrites(request, plan, 'check').next().done;
  },

  /** One fixed workflow set and one source snapshot per setup/update invocation. */
  planProject(projectPath: string, toolIds: readonly string[], version: string, requireCompleteDelivery = false) {
    const shared = templates(ALL_WORKFLOWS, toolIds);
    const references = toolIds.length ? referencesFor(shared) : collectSharedReferenceFiles([
      { template: getCommonSkillTemplate(), workflowId: 'common' },
    ]);
    const tools = toolIds.map(toolId => {
      const request = { projectPath, toolId, version, workflows: ALL_WORKFLOWS, requireCompleteDelivery };
      return { request, plan: buildPlan(request, shared) };
    });
    return {
      references,
      async syncReferences() {
        const written = await writeSharedReferences(projectPath, references);
        return {
          written,
          async syncTools(force: boolean) {
            const results = [];
            for (const { request, plan } of tools) {
              results.push(await syncTool(request, plan, force ? 'all' : 'changed'));
            }
            return summarize(results);
          },
        };
      },
    };
  },

  /** Standalone requests may select different projects and subsets of workflows. */
  async syncOne(request: ArtifactSyncRequest, refresh = true): Promise<ArtifactSyncResult> {
    const plan = buildPlan(request);
    return syncTool(request, plan, refresh ? 'all' : 'none', tool => writeSharedReferences(request.projectPath, referencesFor(tool)));
  },

  async syncAll(requests: ArtifactSyncRequest[], shouldRefresh = (_request: ArtifactSyncRequest) => true): Promise<ArtifactSyncSummary> {
    const results: ArtifactSyncResult[] = [];
    for (const request of requests) results.push(await this.syncOne(request, shouldRefresh(request)));
    return summarize(results);
  },
};
