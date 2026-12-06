import { createHash } from 'node:crypto';
import { existsSync, lstatSync, promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { describeError, diagnostic } from '../utils/output.js';
import { XIRANG_DIR_NAME } from './config.js';
import { createViewSourceWatcher } from './view-source-watcher.js';
import { compileChangeDelta } from './change-compiler.js';
import { deriveLocalNames } from './likec4/local-names.js';
import { generateLikeC4 } from './likec4/generator.js';
import { publishLikeC4Directory } from './likec4/artifact-cache.js';
import { likec4CacheDir } from './likec4/paths.js';
import {
  projectBrowserArchitecture,
  projectBrowserDeclaration,
  type BrowserSemanticModel,
} from './likec4/definition.js';
import { resolveViewSelection, type ResolvedViewSelection } from './likec4/runtime-projection.js';
import { formalBaselineDiagnostics, readFormalBaseline } from './model/formal-state.js';
import { serializeElementUnit } from './model/serializer.js';
import { emptySemanticModel, PARTITIONS, relationshipIdentity, type Partition, type SemanticModel } from './model/types.js';
import { projectContractLinks, type ContractLink, type ContractOrigin } from './contract-links.js';
import type { ChangeDiagnostic, ChangeDiff } from './semantic-diff.js';
import { runLikeC4 } from '../commands/arch/runner.js';
import { validateCandidateSnapshot } from './candidate/validator.js';
import type { ParsedModel } from './model/parser.js';

export interface ViewLaunchOptions {
  projectRoot: string;
  likec4SourceDir: string;
  changeManifestFile: string;
  startupManifestFallback?: (message: string) => ViewRuntimeSnapshot;
  setRefreshFailureReporter?: (report: (revision: number, issue: ChangeDiagnostic) => void) => void;
  listen?: string;
  port?: number;
  json?: boolean;
}

export type ViewLauncher = (options: ViewLaunchOptions) => Promise<void>;

export function findXirangProjectRoot(startPath: string): string | undefined {
  let current = path.resolve(startPath);

  while (true) {
    try {
      // Discover the entry itself so a dangling link is still rejected as this workspace.
      lstatSync(path.join(current, XIRANG_DIR_NAME));
      return current;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    }

    const parent = path.dirname(current);
    if (parent === current) {
      return undefined;
    }
    current = parent;
  }
}

export const launchEmbeddedLikeC4: ViewLauncher = async ({
  likec4SourceDir, changeManifestFile, startupManifestFallback, setRefreshFailureReporter, listen, port, json,
}) => {
  const args = [
    'start',
    likec4SourceDir,
    '--xirang-change-manifest',
    changeManifestFile,
  ];
  if (listen !== undefined) {
    args.push('--listen', listen);
  }
  if (port !== undefined) {
    args.push('--port', String(port));
  }
  await runLikeC4(args, {
    json,
    ...(startupManifestFallback ? { startupManifestFallback } : {}),
    ...(setRefreshFailureReporter ? {
      onServerReady: send => setRefreshFailureReporter((revision, issue) => send({ type: 'xirang-refresh-failed', revision, issue })),
    } : {}),
  });
};

function runtimeLikeC4(model: SemanticModel): { likec4Sources: Record<string, string>; likec4ElementPaths: Record<string, string> };
function runtimeLikeC4(model: SemanticModel, sourcesKey: 'diffLikec4Sources', pathsKey: 'diffLikec4ElementPaths'): { diffLikec4Sources: Record<string, string>; diffLikec4ElementPaths: Record<string, string> };
function runtimeLikeC4(
  model: SemanticModel,
  sourcesKey: 'likec4Sources' | 'diffLikec4Sources' = 'likec4Sources',
  pathsKey: 'likec4ElementPaths' | 'diffLikec4ElementPaths' = 'likec4ElementPaths',
): { likec4Sources?: Record<string, string>; likec4ElementPaths?: Record<string, string>; diffLikec4Sources?: Record<string, string>; diffLikec4ElementPaths?: Record<string, string> } {
  const names = deriveLocalNames(model.elements);
  const sources = Object.fromEntries(generateLikeC4(model));
  const paths = Object.fromEntries(model.elements.map(element => [element.declaration.identity, names.pathOf(element.declaration.identity)]));
  return { [sourcesKey]: sources, [pathsKey]: paths };
}
export interface ViewRuntimeSemanticModel {
  id: 'full-model';
  label: 'Full Model';
  source: 'semantic-model';
  valid: boolean;
  targetUnavailable?: boolean;
  lastPublished?: boolean;
  sourceFingerprint: string;
  partitionFingerprints: Record<Partition, string>;
  architecture: BrowserSemanticModel;
  contracts: Record<string, string>;
  contractLinks: Record<string, ContractLink[]>;
  contractFingerprint: string;
  likec4Sources: Record<string, string>;
  likec4ElementPaths: Record<string, string>;
  diagnostics: ChangeDiagnostic[];
}

export interface ViewRuntimeChangeDerivedView {
  change: string;
  label: string;
  valid: boolean;
  comparisonUnavailable?: boolean;
  targetUnavailable?: boolean;
  lastPublished?: boolean;
  semanticModelFingerprint?: string;
  changeFingerprint?: string;
  sourceFingerprint?: string;
  diffSourceFingerprint?: string;
  partitionFingerprints?: Record<Partition, string>;
  diff?: ChangeDiff;
  architecture?: BrowserSemanticModel;
  diffArchitecture?: BrowserSemanticModel;
  /** element identity → Contract markdown; the only Contract transport to the Browser. */
  contracts?: Record<string, string>;
  contractLinks?: Record<string, ContractLink[]>;
  contractFingerprint?: string;
  likec4Sources?: Record<string, string>;
  likec4ElementPaths?: Record<string, string>;
  diffLikec4Sources?: Record<string, string>;
  diffLikec4ElementPaths?: Record<string, string>;
  diagnostics: ChangeDiagnostic[];
  /** Change plan files (design.md, proposal.md, tasks.md — keys are file basenames). */
  changePlan?: Record<string, string>;
  /** Authored Views resolved against this Change's Expected Semantic Model. */
  authoredViews?: Record<string, ViewRuntimeAuthoredView>;
}

export interface ViewRuntimeCandidateSource {
  id: 'candidate';
  label: 'Candidate';
  source: 'candidate';
  valid: boolean;
  comparisonUnavailable?: boolean;
  lastPublished?: boolean;
  semanticModelFingerprint?: string;
  sourceFingerprint?: string;
  diffSourceFingerprint?: string;
  partitionFingerprints?: Record<Partition, string>;
  diff?: ChangeDiff;
  architecture?: BrowserSemanticModel;
  diffArchitecture?: BrowserSemanticModel;
  /** element identity → Contract markdown; the only Contract transport to the Browser. */
  contracts?: Record<string, string>;
  contractLinks?: Record<string, ContractLink[]>;
  contractFingerprint?: string;
  likec4Sources?: Record<string, string>;
  likec4ElementPaths?: Record<string, string>;
  diffLikec4Sources?: Record<string, string>;
  diffLikec4ElementPaths?: Record<string, string>;
  diagnostics: ChangeDiagnostic[];
  /** Authored Views resolved against the Candidate target model instance. */
  authoredViews?: Record<string, ViewRuntimeAuthoredView>;
}

/** A View Selection entry: its display label plus the resolved selection boundary. */
export interface ViewRuntimeAuthoredView extends ResolvedViewSelection {
  title: string;
}

export interface ViewRuntimeSnapshot {
  version: 5;
  refreshRevision?: number;
  modelFingerprint: string;
  model: ViewRuntimeSemanticModel;
  authoredViews: Record<string, ViewRuntimeAuthoredView>;
  candidate?: ViewRuntimeCandidateSource;
  changes: Record<string, ViewRuntimeChangeDerivedView>;
}

function runtimeFingerprint(value: unknown): string {
  return createHash('sha256').update(JSON.stringify(value)).digest('hex');
}

export async function listActiveChanges(projectRoot: string): Promise<string[]> {
  const changesDir = path.join(projectRoot, XIRANG_DIR_NAME, 'changes');
  const entries = await fs.readdir(changesDir, { withFileTypes: true }).catch(() => []);
  return entries
    .filter(entry => entry.isDirectory() && entry.name !== 'archive' && !entry.name.startsWith('.'))
    .map(entry => entry.name)
    .sort((left, right) => left.localeCompare(right));
}

/** Elements without a Contract are absent, so a lookup miss is exactly "no Contract". */
export function projectContracts(model: SemanticModel): Record<string, string> {
  const contracts: Record<string, string> = {};
  for (const element of [...model.elements].sort((left, right) =>
    left.declaration.identity.localeCompare(right.declaration.identity))) {
    if (element.sections.length === 0) continue;
    contracts[element.declaration.identity] = serializeElementUnit(element);
  }
  return contracts;
}

function sourceUnits(parsed: ParsedModel, root: string): Map<string, string> {
  return new Map(parsed.model.elements.flatMap(element => {
    const module = parsed.index.moduleOf('element-declaration', element.declaration.identity);
    return module ? [[path.resolve(root, ...module.path.split('/')), element.declaration.identity] as const] : [];
  }));
}

function contractRuntime(model: SemanticModel, origin: ContractOrigin, units: ReadonlyMap<string, string>) {
  const contractLinks = projectContractLinks(model, origin, units);
  const origins = model.elements.flatMap(e => e.sections.map(s => [e.declaration.identity, s.name, origin(e.declaration.identity, s.name)]));
  return {
    contracts: projectContracts(model),
    contractLinks,
    contractFingerprint: runtimeFingerprint({ origins, units: [...units].sort(), contractLinks }),
  };
}

function parsedContracts(parsed: ParsedModel, root: string) {
  const units = sourceUnits(parsed, root);
  const paths = new Map([...units].map(([file, identity]) => [identity, file]));
  return contractRuntime(parsed.model, identity => paths.get(identity), units);
}

export function projectBrowserDiff(diff: ChangeDiff): ChangeDiff {
  const projectEntry = (entry: ChangeDiff['entries'][number]): ChangeDiff['entries'][number] => ({
    ...entry,
    ...(entry.kind === 'element-declaration' && entry.before
      ? { before: projectBrowserDeclaration(entry.before as SemanticModel['elements'][number]['declaration']) }
      : {}),
    ...(entry.kind === 'element-declaration' && entry.after
      ? { after: projectBrowserDeclaration(entry.after as SemanticModel['elements'][number]['declaration']) }
      : {}),
  });
  return { ...diff, entries: diff.entries.map(projectEntry) };
}

function hashString(content: string): string {
  return createHash('sha256').update(content).digest('hex');
}

export function partitionFingerprints(model: SemanticModel): Record<Partition, string> {
  const byPartition: Record<Partition, unknown> = {
    elements: model.elements,
    metamodel: [model.elementKinds, model.relationshipKinds],
    relationships: model.relationships,
    views: model.views,
  };
  return Object.fromEntries(
    PARTITIONS.map(partition => [partition, runtimeFingerprint(byPartition[partition])]),
  ) as Record<Partition, string>;
}

function buildSemanticModelSource(formal: ParsedModel | undefined, projectRoot: string, diagnostics: ChangeDiagnostic[]): ViewRuntimeSemanticModel {
  const valid = !diagnostics.some(item => item.level === 'ERROR');
  const renderable = valid && formal ? formal.model : emptySemanticModel();
  const fingerprints = partitionFingerprints(renderable);
  return {
    id: 'full-model',
    label: 'Full Model',
    source: 'semantic-model',
    valid,
    ...(!valid ? { targetUnavailable: true } : {}),
    sourceFingerprint: hashString(JSON.stringify(fingerprints)),
    partitionFingerprints: fingerprints,
    architecture: projectBrowserArchitecture(renderable),
    ...(valid && formal ? parsedContracts(formal, path.join(projectRoot, XIRANG_DIR_NAME, 'model')) : contractRuntime(renderable, () => undefined, new Map())),
    ...runtimeLikeC4(renderable),
    diagnostics,
  };
}

function unionSemanticModels(before: SemanticModel, after: SemanticModel): SemanticModel {
  const elements = new Map(before.elements.map(item => [item.declaration.identity, item]))
  for (const item of after.elements) elements.set(item.declaration.identity, item)
  const elementKinds = new Map(before.elementKinds.map(item => [item.identity, item]))
  for (const item of after.elementKinds) elementKinds.set(item.identity, item)
  const relationshipKinds = new Map(before.relationshipKinds.map(item => [item.identity, item]))
  for (const item of after.relationshipKinds) relationshipKinds.set(item.identity, item)
  const relationships = new Map(before.relationships.map(item => [relationshipIdentity(item), item]))
  for (const item of after.relationships) relationships.set(relationshipIdentity(item), item)
  return {
    ...after,
    elementKinds: [...elementKinds.values()],
    relationshipKinds: [...relationshipKinds.values()],
    elements: [...elements.values()],
    relationships: [...relationships.values()],
  }
}


/** Authored Views of one model instance resolved against that same instance. */
function sourceAuthoredViews(target: SemanticModel): Record<string, ViewRuntimeAuthoredView> {
  const views: Record<string, ViewRuntimeAuthoredView> = {};
  for (const view of target.views) {
    views[view.identity] = {
      title: view.title ?? view.identity,
      ...resolveViewSelection(view, target),
    };
  }
  return views;
}

/**
 * Target + before-after union runtime derivation shared by Change-derived and Candidate sources,
 * so the manifest alignment contract holds by construction. `includeRuntime` carries each
 * caller's validity gate: the Change path computes whenever a target exists, while the
 * Candidate path computes only for valid snapshots (broken targets cannot be rendered).
 */
function runtimeProjectionFor(
  formalModel: SemanticModel | null | undefined,
  target: SemanticModel | null | undefined,
  includeRuntime: boolean,
  contractProjection: ReturnType<typeof contractRuntime>,
): {
  partitionFingerprints?: Record<Partition, string>;
  architecture?: BrowserSemanticModel;
  contracts?: Record<string, string>;
  contractLinks?: Record<string, ContractLink[]>;
  contractFingerprint?: string;
  likec4Sources?: Record<string, string>;
  likec4ElementPaths?: Record<string, string>;
  authoredViews?: Record<string, ViewRuntimeAuthoredView>;
  diffSourceFingerprint?: string;
  diffArchitecture?: BrowserSemanticModel;
  diffLikec4Sources?: Record<string, string>;
  diffLikec4ElementPaths?: Record<string, string>;
} {
  const unionModel = formalModel && target ? unionSemanticModels(formalModel, target) : undefined;
  return {
    ...(target && includeRuntime ? { partitionFingerprints: partitionFingerprints(target) } : {}),
    ...(target ? { architecture: projectBrowserArchitecture(target) } : {}),
    ...(target && includeRuntime ? contractProjection : {}),
    ...(target && includeRuntime ? runtimeLikeC4(target) : {}),
    ...(target ? { authoredViews: sourceAuthoredViews(target) } : {}),
    ...(unionModel && includeRuntime ? { diffSourceFingerprint: hashString(JSON.stringify(partitionFingerprints(unionModel))) } : {}),
    ...(unionModel && includeRuntime ? { diffArchitecture: projectBrowserArchitecture(unionModel) } : {}),
    ...(unionModel && includeRuntime ? runtimeLikeC4(unionModel, 'diffLikec4Sources', 'diffLikec4ElementPaths') : {}),
  };
}

async function buildChangeDerivedView(
  projectRoot: string, change: string, formal: ParsedModel, formalDiagnostics: ChangeDiagnostic[],
): Promise<ViewRuntimeChangeDerivedView> {
  const comparisonUnavailable = formalDiagnostics.some(issue => issue.level === 'ERROR');
  try {
    const compiledDelta = await compileChangeDelta(projectRoot, change, { base: formal });
    const compiled = compiledDelta.compiled;
    const formalUnits = sourceUnits(formal, path.join(projectRoot, XIRANG_DIR_NAME, 'model'));
    const basePaths = new Map([...formalUnits].map(([file, identity]) => [identity, file]));
    const sectionPaths = new Map<string, string>();
    const units = new Map(formalUnits);
    for (const source of compiledDelta.sources) {
      const file = path.resolve(projectRoot, XIRANG_DIR_NAME, 'changes', change, ...source.path.split('/'));
      for (const entity of source.entities) {
        if (entity.entity === 'element-declaration') units.set(file, entity.identity);
        if (entity.entity === 'section') {
          sectionPaths.set(entity.identity, file);
          units.set(file, entity.identity.slice(0, entity.identity.indexOf('#')));
        }
      }
    }
    const readOnly = comparisonUnavailable ? compiledDelta.readOnlyTarget() : undefined;
    const target = comparisonUnavailable ? readOnly ?? emptySemanticModel() : compiled.target;
    const projection = contractRuntime(target ?? compiledDelta.base.model,
      (identity, section) => sectionPaths.get(`${identity}#${section}`) ?? basePaths.get(identity), units);
    const runtime = runtimeProjectionFor(comparisonUnavailable ? undefined : compiledDelta.base.model,
      target, compiled.valid || comparisonUnavailable, projection);
    const changeRoot = path.join(projectRoot, XIRANG_DIR_NAME, 'changes', change);
    const planFiles = ['design.md', 'proposal.md', 'tasks.md'] as const;
    const planResults = await Promise.allSettled(
      planFiles.map(file =>
        fs.readFile(path.join(changeRoot, file), 'utf8')
          .then(content => [file, content] as const),
      ),
    );
    const changePlan: Record<string, string> = {};
    for (const result of planResults) {
      if (result.status === 'fulfilled') changePlan[result.value[0]] = result.value[1];
    }
    return {
      change,
      label: change,
      valid: compiled.valid,
      ...(comparisonUnavailable ? { comparisonUnavailable, targetUnavailable: !readOnly } : {}),
      semanticModelFingerprint: compiled.formalFingerprint,
      changeFingerprint: compiled.changeFingerprint,
      sourceFingerprint: comparisonUnavailable
        ? runtimeFingerprint(['target-only', runtime.partitionFingerprints])
        : hashString(compiled.formalFingerprint + compiled.changeFingerprint),
      ...(runtime.diffSourceFingerprint ? { diffSourceFingerprint: runtime.diffSourceFingerprint } : {}),
      ...(runtime.partitionFingerprints ? { partitionFingerprints: runtime.partitionFingerprints } : {}),
      ...(!comparisonUnavailable ? { diff: projectBrowserDiff(compiled.diff) } : {}),
      ...(runtime.architecture ? { architecture: runtime.architecture } : {}),
      ...(runtime.diffArchitecture ? { diffArchitecture: runtime.diffArchitecture } : {}),
      ...(runtime.likec4Sources && runtime.likec4ElementPaths
        ? { likec4Sources: runtime.likec4Sources, likec4ElementPaths: runtime.likec4ElementPaths }
        : {}),
      ...(runtime.diffLikec4Sources && runtime.diffLikec4ElementPaths
        ? { diffLikec4Sources: runtime.diffLikec4Sources, diffLikec4ElementPaths: runtime.diffLikec4ElementPaths }
        : {}),
      ...(runtime.contracts ? { contracts: runtime.contracts, contractLinks: runtime.contractLinks, contractFingerprint: runtime.contractFingerprint } : {}),
      ...(runtime.authoredViews ? { authoredViews: runtime.authoredViews } : {}),
      diagnostics: comparisonUnavailable
        ? [...formalDiagnostics.map(issue => ({ ...issue, source: 'formal' as const })),
          ...compiled.diagnostics.filter(issue => !formalDiagnostics.some(formalIssue =>
            formalIssue.code === issue.code && formalIssue.message === issue.message && formalIssue.path === issue.path))]
        : compiled.diagnostics,
      ...(Object.keys(changePlan).length > 0 ? { changePlan } : {}),
    };
  } catch (error) {
    if (comparisonUnavailable) {
      const model = emptySemanticModel();
      return {
        change, label: change, valid: false, comparisonUnavailable, targetUnavailable: true,
        sourceFingerprint: runtimeFingerprint(['target-only', partitionFingerprints(model)]),
        architecture: projectBrowserArchitecture(model), ...runtimeLikeC4(model),
        diagnostics: [
          ...formalDiagnostics.map(issue => ({ ...issue, source: 'formal' as const })),
          { level: 'ERROR', code: 'CHANGE_RUNTIME_FAILED', path: path.posix.join('.xirang', 'changes', change), message: describeError(error) },
        ],
      };
    }
    return {
      change,
      label: change,
      valid: false,
      diagnostics: [{
        level: 'ERROR',
        code: 'CHANGE_RUNTIME_FAILED',
        path: path.posix.join('.xirang', 'changes', change),
        message: error instanceof Error ? error.message : 'Unable to compile active change',
      }],
    };
  }
}
async function buildCandidateSources(
  projectRoot: string,
  formal: ParsedModel,
): Promise<ViewRuntimeCandidateSource | undefined> {
  const candidateRoot = path.join(projectRoot, XIRANG_DIR_NAME, 'candidate');
  const candidateExists = existsSync(candidateRoot);
  if (!candidateExists) return undefined;

  try {
    const { result, snapshot, parsed: candidateModel, candidateValid } = await validateCandidateSnapshot(projectRoot, formal);

    const runtime = runtimeProjectionFor(
      result.comparison.baseline === 'formal' ? formal.model : undefined,
      candidateModel?.model,
      candidateValid,
      candidateModel ? parsedContracts(candidateModel, candidateRoot) : contractRuntime(emptySemanticModel(), () => undefined, new Map()),
    );
    // The combined fingerprint includes both candidate content and the formal model baseline
    // so the candidate source invalidates when either changes.
    const formalFp = result.comparison.baseline === 'formal' ? result.comparison.formalFingerprint : ''
    const sourceFingerprint = snapshot.reviewDigest
      ? hashString(snapshot.reviewDigest + formalFp)
      : undefined;

    return {
      id: 'candidate',
      label: 'Candidate',
      source: 'candidate',
      valid: candidateValid,
      ...(result.comparison.baseline === 'invalid' ? { comparisonUnavailable: true } : {}),
      ...(result.comparison.baseline === 'formal' ? { semanticModelFingerprint: result.comparison.formalFingerprint } : {}),
      ...(sourceFingerprint ? { sourceFingerprint } : {}),
      ...(runtime.partitionFingerprints ? { partitionFingerprints: runtime.partitionFingerprints } : {}),
      ...(result.diff ? { diff: projectBrowserDiff(result.diff) } : {}),
      ...(runtime.architecture ? { architecture: runtime.architecture } : {}),
      ...(runtime.diffArchitecture ? { diffArchitecture: runtime.diffArchitecture } : {}),
      ...(runtime.diffSourceFingerprint ? { diffSourceFingerprint: runtime.diffSourceFingerprint } : {}),
      ...(runtime.diffLikec4Sources && runtime.diffLikec4ElementPaths
        ? { diffLikec4Sources: runtime.diffLikec4Sources, diffLikec4ElementPaths: runtime.diffLikec4ElementPaths }
        : {}),
      ...(runtime.contracts ? { contracts: runtime.contracts, contractLinks: runtime.contractLinks, contractFingerprint: runtime.contractFingerprint } : {}),
      ...(runtime.likec4Sources && runtime.likec4ElementPaths
        ? { likec4Sources: runtime.likec4Sources, likec4ElementPaths: runtime.likec4ElementPaths }
        : {}),
      ...(runtime.authoredViews ? { authoredViews: runtime.authoredViews } : {}),
      diagnostics: result.diagnostics,
    };
  } catch (error) {
    return {
      id: 'candidate',
      label: 'Candidate',
      source: 'candidate',
      valid: false,
      diagnostics: [{
        level: 'ERROR',
        code: 'CANDIDATE_RUNTIME_FAILED',
        path: path.posix.join('.xirang', 'candidate'),
        message: error instanceof Error ? error.message : 'Unable to build Candidate sources',
      }],
    };
  }
}

function retainLastKnownGood<T extends ViewRuntimeChangeDerivedView | ViewRuntimeCandidateSource>(next: T, previous?: T): T {
  if (next.valid || !previous?.contracts || previous.semanticModelFingerprint !== next.semanticModelFingerprint
    || ('change' in next && next.comparisonUnavailable) || ('change' in previous && previous.comparisonUnavailable)) return next;
  return {
    ...previous,
    valid: false,
    lastPublished: true,
    diagnostics: next.diagnostics,
    ...('change' in next && previous.diff ? { diff: { ...previous.diff, valid: false, diagnostics: next.diagnostics } } : {}),
    ...('changePlan' in next ? { changePlan: next.changePlan } : {}),
  };
}

export async function buildViewRuntimeSnapshot(
  projectRoot: string,
  options: { previous?: ViewRuntimeSnapshot; onlyChange?: string; onlyCandidate?: boolean } = {},
): Promise<ViewRuntimeSnapshot> {
  const baseline = await readFormalBaseline(projectRoot);
  const formal = baseline.parsed;
  const workspaceError = formal.diagnostics.find(issue => issue.path === XIRANG_DIR_NAME);
  if (workspaceError) throw new Error(`${workspaceError.code}: ${workspaceError.message}`);
  const diagnostics = formalBaselineDiagnostics(baseline);
  const freshModel = buildSemanticModelSource(formal, projectRoot, diagnostics);
  const prior = options.previous;
  const sameFormal = prior?.model.sourceFingerprint === freshModel.sourceFingerprint
    && prior.model.contractFingerprint === freshModel.contractFingerprint
    && JSON.stringify(prior.model.diagnostics) === JSON.stringify(diagnostics);
  if (options.onlyCandidate && sameFormal) {
    const { candidate: previousCandidate, ...rest } = prior;
    const nextCandidate = await buildCandidateSources(projectRoot, formal);
    const candidate = nextCandidate ? retainLastKnownGood(nextCandidate, previousCandidate) : undefined;
    return { ...rest, ...(candidate ? { candidate } : {}) };
  }
  const changes = await listActiveChanges(projectRoot);
  const previous = options.previous?.changes ?? {};
  const entries = await Promise.all(
    changes.map(async change => {
      const cached = sameFormal && options.onlyChange && options.onlyChange !== change ? previous[change] : undefined;
      return [change, cached ?? retainLastKnownGood(await buildChangeDerivedView(projectRoot, change, formal, diagnostics), previous[change])] as const;
    }),
  );
  const sources = Object.fromEntries(entries);

  const candidateSources = await buildCandidateSources(projectRoot, formal);
  const semanticModel = !freshModel.valid && prior && !prior.model.targetUnavailable
    ? { ...prior.model, valid: false, lastPublished: true, diagnostics }
    : freshModel;

  // The Browser server consumes the resolved selection directly, so closure, exclude precedence
  // and virtual-root detection stay in one place instead of being re-derived per consumer.
  const authoredViews = freshModel.valid ? sourceAuthoredViews(formal.model) : prior?.authoredViews ?? {};

  return {
    version: 5,
    modelFingerprint: semanticModel.sourceFingerprint,
    model: semanticModel,
    authoredViews,
    ...(candidateSources ? { candidate: retainLastKnownGood(candidateSources, options.previous?.candidate) } : {}),
    changes: sources,
  };
}

async function writeViewRuntimeSnapshot(snapshot: ViewRuntimeSnapshot, target: string): Promise<void> {
  const temporary = `${target}.${process.pid}.${Date.now()}.tmp`;
  try {
    await fs.writeFile(temporary, JSON.stringify(snapshot));
    // On Windows an open reader can briefly prevent replacing the manifest.
    for (let retryDelay = 10; ; retryDelay *= 2) {
      try {
        await fs.rename(temporary, target);
        return;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'EPERM' || retryDelay > 80) throw error;
        await delay(retryDelay);
      }
    }
  } catch (error) {
    try {
      await fs.rm(temporary, { force: true });
    } catch (cleanupError) {
      throw new AggregateError([error, cleanupError], 'Unable to publish or clean up the view manifest');
    }
    throw error;
  }
}

/** Check containment using native path semantics before producing the portable detection key. */
export function normalizeWatcherPath(raw: Buffer | string, root: string, filesystemPath = path): string | null {
  const absolute = filesystemPath.resolve(root, raw.toString());
  const relative = filesystemPath.relative(root, absolute);
  if (relative === '..' || relative.startsWith(`..${filesystemPath.sep}`) || filesystemPath.isAbsolute(relative)) return null;
  return relative.split(filesystemPath.sep).join('/');
}

export function changeFromWatcherPath(normalized: string): string | null {
  const change = normalized.match(/^changes\/([^/]+)(?:\/|$)/)?.[1];
  return change && change !== 'archive' ? change : null;
}

export type WatcherRefresh = { all: true } | { all: false; change: string } | { all: false; candidate: true };

export function watcherRefreshForPath(normalized: string | null): WatcherRefresh | null {
  if (normalized === null || normalized === 'changes' || normalized === 'changes/archive' || normalized.startsWith('changes/archive/')) {
    return { all: true };
  }
  if (normalized === 'model' || PARTITIONS.some(partition =>
    normalized === `model/${partition}` || normalized.startsWith(`model/${partition}/`))) return { all: true };
  if (normalized === 'candidate' || normalized.startsWith('candidate/')) return { all: false, candidate: true };
  const change = changeFromWatcherPath(normalized);
  return change ? { all: false, change } : null;
}

function cachePublicationIssue(target: string, error: unknown): ChangeDiagnostic {
  return { level: 'ERROR', code: 'VIEW_CACHE_PUBLICATION_FAILED', path: target, message: describeError(error) };
}

/** Do not publish projections computed against a Formal model whose cache did not commit. */
function withoutUnpublishedFormal(
  next: ViewRuntimeSnapshot,
  model: ViewRuntimeSemanticModel,
  authoredViews: ViewRuntimeSnapshot['authoredViews'],
  issue: ChangeDiagnostic,
): ViewRuntimeSnapshot {
  const formalIssue = { ...issue, source: 'formal' as const };
  const changes = Object.fromEntries(Object.entries(next.changes).map(([name, source]) => [name, {
    change: source.change,
    label: source.label,
    valid: false,
    comparisonUnavailable: true,
    targetUnavailable: true,
    diagnostics: [formalIssue, ...source.diagnostics],
    ...(source.changePlan ? { changePlan: source.changePlan } : {}),
  }]));
  let candidate = next.candidate;
  if (candidate) {
    const { semanticModelFingerprint: discardedBaseline, diff: discardedDiff, diffArchitecture: discardedArchitecture,
      diffSourceFingerprint: discardedFingerprint, diffLikec4Sources: discardedSources,
      diffLikec4ElementPaths: discardedPaths, ...target } = candidate;
    candidate = {
      ...target,
      sourceFingerprint: target.likec4Sources ? runtimeFingerprint(target.likec4Sources) : undefined,
      comparisonUnavailable: true,
      diagnostics: [formalIssue, ...target.diagnostics],
    };
  }
  return { ...next, model, modelFingerprint: model.sourceFingerprint, authoredViews, candidate, changes };
}

export class ViewCommand {
  constructor(private readonly launch: ViewLauncher = launchEmbeddedLikeC4) {}

  async execute(startPath: string = '.', options: { listen?: string; port?: number; json?: boolean } = {}): Promise<void> {
    const projectRoot = findXirangProjectRoot(startPath);
    if (!projectRoot) {
      throw new Error('未找到 Xirang 项目');
    }

    const snapshotDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-view-'));
    let refreshTimer: NodeJS.Timeout | undefined;
    let refreshing = Promise.resolve();
    let scheduleRefresh: (() => void) | undefined;
    let rescanWatchers = false;
    let refreshAll = false;
    let refreshCandidate = false;
    const refreshChanges = new Set<string>();
    const hasPendingRefresh = () => refreshAll || refreshCandidate || refreshChanges.size > 0;
    const watcherRoot = path.join(projectRoot, XIRANG_DIR_NAME);
    const sourceWatcher = createViewSourceWatcher(watcherRoot, relative =>
      relative !== 'changes/archive' && watcherRefreshForPath(relative) !== null, (filename, rescan) => {
        const normalized = filename ? normalizeWatcherPath(filename, watcherRoot) : null;
        if (filename && !normalized) return;
        const requested = watcherRefreshForPath(normalized);
        if (!requested) return;
        rescanWatchers ||= rescan;
        if (requested.all) refreshAll = true;
        else if ('candidate' in requested) refreshCandidate = true;
        else refreshChanges.add(requested.change);
        scheduleRefresh?.();
      });
    try {
      try {
        sourceWatcher.rescan();
      } catch (error) {
        // Initial read diagnostics still belong in the Browser when watching is unavailable.
        diagnostic(`View source watcher setup failed: ${describeError(error)}`, 'VIEW_SOURCE_WATCH_FAILED', options.json);
      }
      // A change before its parent is armed may not produce an event at all.
      // Read the initial sources only after the watch tree has been scanned.
      let runtimeSnapshot: ViewRuntimeSnapshot = { ...await buildViewRuntimeSnapshot(projectRoot), refreshRevision: 0 };
      // The server must keep watching the same directory. After a degraded startup,
      // publish to the persistent cache as well as the isolated live directory on recovery.
      const cache = likec4CacheDir(projectRoot);
      let live = runtimeSnapshot.model.valid ? cache : path.join(snapshotDirectory, 'sources');
      const published = new Map<string, string>();
      const publish = async (directory: string, model: ViewRuntimeSemanticModel) => {
        if (published.get(directory) === model.sourceFingerprint) return false;
        // After a failed publication the bytes at this destination are unconfirmed.
        published.delete(directory);
        await publishLikeC4Directory(directory, Object.entries(model.likec4Sources));
        published.set(directory, model.sourceFingerprint);
        return true;
      };
      try {
        await publish(live, runtimeSnapshot.model);
      } catch (error) {
        if (live !== cache) throw error;
        const issue = cachePublicationIssue(cache, error);
        const model = buildSemanticModelSource(undefined, projectRoot, [issue]);
        live = path.join(snapshotDirectory, 'sources');
        try {
          await publish(live, model);
        } catch (fallbackError) {
          throw new AggregateError([error, fallbackError], 'Unable to publish the managed LikeC4 cache or start its temporary fallback');
        }
        runtimeSnapshot = withoutUnpublishedFormal(runtimeSnapshot, model, {}, issue);
        diagnostic(`View cache publication failed: ${issue.message}`, issue.code, options.json);
      }
      const changeManifestFile = path.join(snapshotDirectory, 'xirang-change-manifest.json');
      const manifestIssue = (message: string): ChangeDiagnostic => ({
        level: 'ERROR', code: 'VIEW_RUNTIME_REFRESH_FAILED', path: changeManifestFile, message,
      });
      let startupWriteIssue: ChangeDiagnostic | undefined;
      try {
        await writeViewRuntimeSnapshot(runtimeSnapshot, changeManifestFile);
      } catch (error) {
        startupWriteIssue = manifestIssue(describeError(error));
        diagnostic(`View manifest publication failed: ${startupWriteIssue.message}`, startupWriteIssue.code, options.json);
      }
      let revision = 0;
      let reportRefreshFailure: ((revision: number, issue: ChangeDiagnostic) => void) | undefined;
      let pendingRefreshFailure: { revision: number; issue: ChangeDiagnostic } | undefined;
      const reportFailure = (revision: number, issue: ChangeDiagnostic, label: string) => {
        if (reportRefreshFailure) reportRefreshFailure(revision, issue);
        else pendingRefreshFailure = { revision, issue };
        diagnostic(`${label}: ${issue.message}`, issue.code, options.json);
      };
      let retryAll = !!startupWriteIssue;
      const refresh = () => {
        refreshing = refreshing.then(async () => {
          if (!hasPendingRefresh()) return;
          const rescan = rescanWatchers;
          const all = refreshAll || retryAll || rescan;
          const candidate = refreshCandidate;
          const changes = [...refreshChanges];
          rescanWatchers = false;
          refreshAll = false;
          refreshCandidate = false;
          refreshChanges.clear();
          const refreshRevision = ++revision;
          if (rescan) sourceWatcher.rescan();
          let next = runtimeSnapshot;
          if (all) next = await buildViewRuntimeSnapshot(projectRoot, { previous: runtimeSnapshot });
          else {
            for (const change of changes) {
              next = await buildViewRuntimeSnapshot(projectRoot, { previous: next, onlyChange: change });
            }
            if (candidate) {
              next = await buildViewRuntimeSnapshot(projectRoot, { previous: next, onlyCandidate: true });
            }
          }
          const written = new Set<string>();
          if (next.model.valid) {
            let publishing = cache;
            try {
              if (await publish(cache, next.model)) written.add(cache);
              publishing = live;
              if (await publish(live, next.model)) written.add(live);
            } catch (error) {
              for (const directory of written) published.delete(directory);
              retryAll = true;
              // Leave the whole accepted snapshot intact, including its Candidate and Change comparisons.
              reportFailure(refreshRevision, cachePublicationIssue(publishing, error), 'View cache publication failed');
              return;
            }
          }
          next = { ...next, refreshRevision };
          try {
            await writeViewRuntimeSnapshot(next, changeManifestFile);
          } catch (error) {
            for (const directory of written) published.delete(directory);
            throw error;
          }
          runtimeSnapshot = next;
          retryAll = false;
          pendingRefreshFailure = undefined;
        }).catch(error => {
          retryAll = true;
          reportFailure(revision, manifestIssue(describeError(error)), 'View refresh failed');
        });
      };
      const startRefreshing = () => {
        scheduleRefresh = () => {
          if (refreshTimer) clearTimeout(refreshTimer);
          refreshTimer = setTimeout(refresh, 75);
        };
        if (hasPendingRefresh()) scheduleRefresh();
      };
      if (!startupWriteIssue) {
        // Reconcile watcher events observed during the initial build before serving the manifest.
        refresh();
        await refreshing;
        startRefreshing();
      }
      const startupSnapshot = runtimeSnapshot;
      await this.launch({
        projectRoot,
        likec4SourceDir: live,
        changeManifestFile,
        startupManifestFallback: message => {
          const issue = startupWriteIssue ?? manifestIssue(message);
          // A failed handoff did not publish Formal. Only independent, validated sources may be displayed.
          const model = buildSemanticModelSource(undefined, projectRoot, [issue]);
          return withoutUnpublishedFormal(startupSnapshot, model, {}, issue);
        },
        setRefreshFailureReporter: report => {
          reportRefreshFailure = report;
          if (startupWriteIssue) startRefreshing();
          if (pendingRefreshFailure) {
            report(pendingRefreshFailure.revision, pendingRefreshFailure.issue);
            pendingRefreshFailure = undefined;
          }
        },
        listen: options.listen,
        port: options.port,
        json: options.json,
      });
    } finally {
      sourceWatcher.close();
      if (refreshTimer) clearTimeout(refreshTimer);
      await refreshing;
      await fs.rm(snapshotDirectory, { recursive: true, force: true });
    }
  }
}
