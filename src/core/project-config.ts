import { diagnosticKey, yamlValue } from './yaml-diagnostic.js';
import { ArtifactError, artifactRepair, invalidUtf8Line, sourceLocation } from './artifact-repair.js';
import { discoverExtensions, extensionDiagnostic, extensionPositions, type ExtensionProblem } from './hooks/manifest.js';
import { reportDiagnostic, askConfig } from '../utils/output.js';
import { stopWork } from '../utils/diagnostic-registry.js';
import { cliLiteral } from '../utils/cli-text.js';
import { accessSync, constants, readFileSync, statSync } from 'fs';
import { isAlias, isMap, isNode, isPair, isScalar, isSeq, LineCounter, parseDocument, visit, type Document } from 'yaml';
import type { ArtifactRepair } from './artifact-repair.js';
import { z } from 'zod';
import { projectConfigPath, resolveConfigReference } from './project-config-path.js';
import { builtInExtensions, hookNames } from './hooks/registry.js';
import {
  GUIDANCE_FIELDS, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS, ProjectConfigSchema, isExtensionConfigKey,
  guidancePath, IGNORED_PROJECT_CONFIG_PATHS, incompatibleFields, retiredReviewFields, configValue, fieldDefault,
} from './project-config-schema.js';

export { GUIDANCE_FIELDS, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS, ProjectConfigSchema, isExtensionConfigKey };

export const extensionConfigValues = Symbol('extensionConfigValues');
export type ProjectConfig = z.infer<typeof ProjectConfigSchema> & {
  [extensionConfigValues]?: Record<string, unknown>;
  [extensionPositions]?: number[];
};

const MAX_CONTEXT_SIZE = 50 * 1024; // 50KB hard limit

type MaterializedProjectConfigDefaults = Pick<ProjectConfig, 'schema'> &
  Partial<Pick<ProjectConfig, 'proseLanguage'>> & {
    decomposition: typeof PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.decomposition;
    modelMaintenance: typeof PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.modelMaintenance;
    model: typeof PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.model;
    extensions: string[];
    git: typeof PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git;
  };

function cloneFunctionalDefaults() {
  return {
    decomposition: PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.decomposition,
    modelMaintenance: PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.modelMaintenance,
    model: {
      outline: {
        ...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.model.outline,
      },
    },
    extensions: [...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.extensions],
    git: {
      isolation: PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git.isolation,
      merge: {
        ...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git.merge,
      },
      branch: {
        ...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git.branch,
      },
    },
  };
}

export function materializeProjectConfigDefaults(
  config: Pick<ProjectConfig, 'schema'> & Partial<Pick<ProjectConfig, 'proseLanguage'>>
): MaterializedProjectConfigDefaults {
  const defaults = cloneFunctionalDefaults();
  return config.proseLanguage
    ? { schema: config.schema, proseLanguage: config.proseLanguage, ...defaults }
    : { schema: config.schema, ...defaults };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype;
}

function pathsOverlap(a: readonly PropertyKey[], b: readonly PropertyKey[]) {
  return a.length > 0 && b.length > 0 && a.slice(0, b.length).every((part, i) => String(part) === String(b[i]));
}

/** Preserve source container types and array positions for repeated selections. */
export function projectExtensionPath(result: Record<string, unknown>, namespace: string, root: unknown, parts: string[]): boolean {
  let source = root;
  let target = result;
  let key = namespace;
  for (const part of parts) {
    if (!part || part === 'prototype' || part in Object.prototype || !source || typeof source !== 'object' || !Object.hasOwn(source, part)) return false;
    if (Array.isArray(source) && !/^(0|[1-9]\d*)$/.test(part)) return false;
    target = (target[key] ??= Array.isArray(source) ? [] : {}) as Record<string, unknown>;
    source = (source as Record<string, unknown>)[part];
    key = part;
  }
  target[key] = structuredClone(source);
  return true;
}

export function addExtensionConfigValues(snapshot: ReturnType<typeof readProjectConfigFile>, namespaces: ReadonlySet<string>, select: readonly string[] = []) {
  const { config, raw, document, source, issues } = snapshot;
  const rejected = new Set<string>();
  if (!config || !isPlainRecord(raw) || !document || source === undefined) return rejected;
  const values = config[extensionConfigValues] ??= Object.create(null);
  for (const namespace of namespaces) {
    if (!isExtensionConfigKey(namespace)) continue;
    if (!Object.hasOwn(raw, namespace)) {
      values[namespace] = undefined;
      continue;
    }
    const value = raw[namespace];
    const invalid: PropertyKey[][] = [];
    const ancestors = new WeakSet<object>();
    const verified = new WeakSet<object>();
    function inspect(value: unknown, parts: PropertyKey[], labels: PropertyKey[]) {
      if (value === null || typeof value === 'string' || typeof value === 'boolean' || (typeof value === 'number' && Number.isFinite(value))) return;
      if (Array.isArray(value) || isPlainRecord(value)) {
        if (verified.has(value)) return;
        if (!ancestors.has(value)) {
          ancestors.add(value);
          const before = invalid.length;
          for (const [key, child] of Object.entries(value)) {
            const part = Array.isArray(value) ? Number(key) : key;
            inspect(child, [...parts, part], [...labels, Array.isArray(value) ? part : diagnosticKey(value, key)]);
          }
          ancestors.delete(value);
          if (before === invalid.length) verified.add(value);
          return;
        }
      }
      const field = labels.join('.');
      const cyclic = typeof value === 'object' && value !== null && ancestors.has(value);
      let location: ArtifactRepair['location'];
      // Paths into an alias or merge may not have a literal node. Use the closest source node available.
      for (let end = parts.length; end > 0; end--) {
        const node = document!.getIn(parts.slice(0, end), true);
        if (isNode(node) && node.range) {
          location = sourceLocation(source!, node.range[0]);
          break;
        }
      }
      invalid.push(parts);
      issues.push({ level: 'error', code: 'CONFIG_EXTENSION_VALUE_UNREPRESENTABLE', field, parts,
        message: cyclic ? 'Circular YAML alias prevents projecting this extension configuration.' : 'Extension configuration value cannot be represented as ordinary YAML and JSON data.',
        suggestion: 'Use acyclic mappings, sequences, strings, booleans, finite numbers or null.',
        repair: projectRepair(location, labels) });
    }
    inspect(value, [namespace], [diagnosticKey(raw, namespace)]);
    if (!invalid.length) values[namespace] = value;
    else {
      rejected.add(namespace);
      // An invalid namespace cannot be projected as a whole, but requested independent values can.
      const selected: Record<string, unknown> = Object.create(null);
      for (const key of select) {
        const parts = key.split('.');
        if (parts[0] !== namespace || invalid.some(path => pathsOverlap(path, parts))) continue;
        projectExtensionPath(selected, namespace, value, parts.slice(1));
      }
      if (Object.hasOwn(selected, namespace)) values[namespace] = selected[namespace];
    }
  }
  return rejected;
}

export interface ConfigIssue {
  level: 'error' | 'warning';
  code: string;
  field: string;
  /** Logical path segments; a hook name or literal YAML key can contain dots. */
  parts?: readonly PropertyKey[];
  message: string;
  suggestion?: string;
  repair?: ArtifactRepair;
  line?: number;
}

/** Keep individual valid fields even when an adjacent value is malformed. */
function interpretProjectConfig(raw: Record<string, unknown>): ProjectConfig {
  const fields = ProjectConfigSchema.shape;
  const config: ProjectConfig = {};
  const schema = fields.schema.safeParse(raw.schema);
  if (schema.success && schema.data !== undefined) config.schema = schema.data;
  const language = fields.proseLanguage.safeParse(raw.proseLanguage === undefined ? raw.docLanguage : raw.proseLanguage);
  if (language.success && language.data !== undefined) config.proseLanguage = language.data;
  if (typeof raw.context === 'string' && Buffer.byteLength(raw.context) <= MAX_CONTEXT_SIZE) config.context = raw.context;
  if (Array.isArray(raw.extensions)) {
    const positions: number[] = [];
    config.extensions = raw.extensions.filter((value, index): value is string => {
      if (typeof value !== 'string' || !value.trim()) return false;
      positions.push(index);
      return true;
    });
    if (positions.length !== raw.extensions.length) config[extensionPositions] = positions;
  }
  if (isPlainRecord(raw.hooks)) {
    config.hooks = {};
    for (const [name, values] of Object.entries(raw.hooks)) {
      if (hookNames.includes(name) && Array.isArray(values)) {
        config.hooks[name] = values.filter((v): v is string => typeof v === 'string' && !!v.trim());
      }
    }
  }
  for (const key of GUIDANCE_FIELDS) {
    const selected = guidancePath.safeParse(raw[key] === undefined ? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS[key] : raw[key]);
    if (selected.success) config[key] = selected.data;
  }
  // A retired key is not permission to use a default or a competing policy.
  for (const [retired, current] of retiredReviewFields) {
    if (Object.hasOwn(raw, retired)) delete config[current];
  }
  const defaults = cloneFunctionalDefaults();
  if (raw.model !== undefined) {
    config.model = fields.model.safeParse(raw.model).data ?? defaults.model;
  }
  const git: NonNullable<ProjectConfig['git']> = defaults.git;
  config.git = git;
  if (isPlainRecord(raw.git)) {
    const shape = fields.git.unwrap().shape;
    const guide = shape.commitGuide.safeParse(raw.git.commitGuide);
    if (guide.success && guide.data !== undefined) git.commitGuide = guide.data;
    git.isolation = shape.isolation.safeParse(raw.git.isolation).data ?? defaults.git.isolation;
    git.merge = shape.merge.safeParse(raw.git.merge).data ?? defaults.git.merge;
    git.branch = shape.branch.safeParse(raw.git.branch).data ?? defaults.git.branch;
  }
  return config;
}

function projectRepair(location?: ArtifactRepair['location'], field?: PropertyKey[]) {
  return { ...artifactRepair('project.yaml', undefined, field, location),
    agentPrompt: 'Preserve unrelated values, comments and layout. Run xirang config check after the authorized repair and report the changes and result.' };
}

/** Resolve a YAML warning to its field when the parser identifies an explicit tag. */
function taggedFields(document: Document) {
  const fields = new Map<number, readonly PropertyKey[]>();
  const paths = new WeakMap<object, readonly PropertyKey[]>();
  visit(document, (key, node, ancestors) => {
    const parent = ancestors.at(-1);
    const inherited = (parent && paths.get(parent)) ?? [];
    if (isPair(node)) {
      const name = isScalar(node.key) ? String(node.key.value) : isAlias(node.key) ? '*' + node.key.source : undefined;
      if (name === undefined) return visit.SKIP;
      const parts = [...inherited, name];
      paths.set(node, parts);
      for (const token of node.srcToken?.sep ?? []) if (token.type === 'tag') fields.set(token.offset, parts);
    } else if (isNode(node)) {
      const parts = typeof key === 'number' ? [...inherited, key] : inherited;
      paths.set(node, parts);
      if (typeof key === 'number' && isSeq(parent) && parent.srcToken && 'items' in parent.srcToken) {
        for (const token of parent.srcToken.items[key]?.start ?? []) if (token.type === 'tag') fields.set(token.offset, parts);
      }
    }
  });
  return fields;
}

export function readProjectConfigFile(projectRoot: string) {
  const file = projectConfigPath(projectRoot);
  const issues: ConfigIssue[] = [];
  const lines = new LineCounter();
  let source: string | undefined;
  let document: Document | undefined;
  let raw: unknown;
  if (!file.present) {
    issues.push({ level: 'error', code: 'CONFIG_FILE_MISSING', field: '', message: `Project configuration file not found: ${file.path}`,
      suggestion: 'Restore the original configuration from Git or a backup. Only if the project never had one, run `xirang setup` to create it.' });
    return { ...file, config: null, raw, document, source, lines, issues };
  }
  try {
    if (file.pathError) throw file.pathError;
    const bytes = readFileSync(file.path);
    const invalid = invalidUtf8Line(bytes);
    if (invalid) {
      issues.push({ level: 'error', code: 'CONFIG_UNREADABLE', field: '', line: invalid.line, message: 'Expected UTF-8 at line ' + invalid.line,
        repair: projectRepair() });
      return { ...file, config: null, raw, document, source, lines, issues };
    }
    source = bytes.toString('utf8');
    // The library's pretty errors include adjacent, potentially unrelated settings.
    document = parseDocument(source, { lineCounter: lines, logLevel: 'error', prettyErrors: false, keepSourceTokens: true });
    if (document.errors.length) throw document.errors[0];
    raw = yamlValue(document);
    if (document.warnings.length) {
      const tagged = taggedFields(document);
      for (const warning of document.warnings) {
        const parts = tagged.get(warning.pos[0]);
        issues.push({ level: 'warning', code: 'CONFIG_WARNING', parts, field: parts?.join('.') ?? '',
          line: lines.linePos(warning.pos[0]).line, message: warning.message });
      }
    }
  } catch (error) {
    const offset = document?.errors[0]?.pos[0];
    const location = source !== undefined && offset !== undefined ? sourceLocation(source, offset) : undefined;
    const reason = error instanceof Error ? error.message : String(error);
    issues.push({ level: 'error', code: 'CONFIG_UNREADABLE', field: '',
      message: location ? reason + ' at line ' + location.line : reason,
      repair: source !== undefined ? projectRepair(location) : undefined });
  }
  const config = isPlainRecord(raw) ? interpretProjectConfig(raw) : null;
  return { ...file, config, raw, document, source, lines, issues };
}

const legacyContainers: Record<string, z.ZodType> = {
  apply: z.object({}),
  'git.commitMessage': z.object({}),
  'git.archive': z.object({ commitMessage: z.object({ convention: z.unknown() }) }),
  'git.merge.commitMessage': z.object({ convention: z.unknown() }),
};

export function inspectConfigValues(snapshot: ReturnType<typeof readProjectConfigFile>, ownership?: Pick<ReturnType<typeof discoverExtensions>, 'namespaces' | 'conflicts'>, check = false) {
  const { raw, document, source, lines, issues } = snapshot;
  const invalidPaths: PropertyKey[][] = [];
  const incompatible = new Set<ConfigIssue>();
  const result = { invalidPaths, incompatible };
  if (!document || source === undefined || raw === undefined) return result;
  const refs = snapshot.config?.extensions;
  // Core queries and managed refreshes do not open extension manifests.
  const deferExtensionFields = !ownership && refs?.some(ref => !builtInExtensions.includes(ref));
  const ignoredAncestors = new WeakSet<object>();
  function keyOffset(parts: readonly PropertyKey[]) {
    if (!parts.length) return undefined;
    const parent = document!.getIn(parts.slice(0, -1), true);
    const node = isMap(parent) ? parent.items.find(pair => String(pair.key) === String(parts.at(-1)))?.key
      : document!.getIn(parts, true);
    return isNode(node) ? node.range?.[0] : undefined;
  }
  function ignored(value: unknown, parts: readonly PropertyKey[]) {
    const field = parts.join('.');
    if (!check && field === 'propose') return;
    const offset = keyOffset(parts);
    issues.push({ field, parts, level: 'warning', code: 'CONFIG_FIELD_RETIRED', message: `Configuration field ${cliLiteral(field)} is retired and ignored.`,
      suggestion: `Remove ${cliLiteral(field)}.` + (field.startsWith('git.') && field !== 'git.merge.messageFrom' ? ' Use `git.commitGuide` for commit guidance.' : ''),
      line: offset === undefined ? undefined : lines.linePos(offset).line });
    if (!check || !value || typeof value !== 'object' || ignoredAncestors.has(value)) return;
    ignoredAncestors.add(value);
    for (const [key, child] of Object.entries(value)) ignored(child, [...parts, diagnosticKey(value, key)]);
    ignoredAncestors.delete(value);
  }
  const invalid = (parts: PropertyKey[], describe: (path: PropertyKey[], original?: string) => string,
    code = 'CONFIG_VALUE_INVALID', suggestion?: string) => {
    let owner: unknown = raw;
    const path = parts.map(key => {
      const label = typeof key === 'string' ? diagnosticKey(owner, key) : key;
      owner = owner && typeof owner === 'object' ? (owner as Record<PropertyKey, unknown>)[key] : undefined;
      return label;
    });
    const field = path.join('.');
    const offset = keyOffset(path);
    const location = offset !== undefined && path.some((key, i) => key !== parts[i]) ? sourceLocation(source, offset) : undefined;
    const node = document.getIn(parts, true);
    // Show the source spelling without expanding aliases or exposing collection contents.
    const original = isAlias(node) ? cliLiteral('*' + node.source) : isScalar(node) ? shown(node.value)
      : isSeq(node) ? (node.items.length ? undefined : '`[]`') : isMap(node) && !node.items.length ? '`{}`' : undefined;
    const issue: ConfigIssue = { field, parts, message: describe(path, original), level: 'error', code, line: offset === undefined ? undefined : lines.linePos(offset).line,
      suggestion, repair: projectRepair(location, path) };
    invalidPaths.push(parts);
    issues.push(issue);
    return issue;
  };
  function visit(value: unknown, schema: z.ZodType, parts: PropertyKey[]) {
    while (schema instanceof z.ZodOptional || schema instanceof z.ZodDefault) schema = schema.unwrap() as z.ZodType;
    if (schema instanceof z.ZodObject && isPlainRecord(value)) {
      for (const [key, child] of Object.entries(value)) {
        const path = [...parts, key];
        const field = path.join('.');
        // Registered paths use dots only between keys. Literal dots belong to the YAML key.
        const registered = path.every(part => !String(part).includes('.'));
        if (registered && incompatibleFields.includes(field)) {
          const replacement = retiredReviewFields.get(field);
          if (replacement && Object.hasOwn(value, replacement)) invalidPaths.push([replacement]);
          incompatible.add(invalid(path, keys => `Incompatible configuration field ${cliLiteral(keys.join('.'))}.`, 'CONFIG_KEY_UNKNOWN',
            replacement ? `Use ${cliLiteral(replacement)} instead.` : undefined));
        } else if (registered && IGNORED_PROJECT_CONFIG_PATHS.some(item => item === field)) ignored(child, path);
        else if (registered && Object.hasOwn(legacyContainers, field)) visit(child, legacyContainers[field], path);
        else if (!Object.hasOwn(schema.shape, key)) {
          if (!parts.length && (ownership?.conflicts.has(key) ||
            (isExtensionConfigKey(key) && (deferExtensionFields || (ownership ? ownership.namespaces.has(key) : refs?.includes(key)))))) continue;
          invalid(path, keys => `Unknown configuration field ${cliLiteral(keys.join('.'))}.`, 'CONFIG_KEY_UNKNOWN');
        } else visit(child, schema.shape[key], path);
      }
    } else {
      const result = schema.safeParse(value);
      if (!result.success) for (const error of result.error.issues) {
        if (parts[0] === 'hooks' && error.code === 'invalid_key') {
          const message = (keys: PropertyKey[]) => `Unknown hook point ${cliLiteral(String(keys[parts.length]))}; expected one of ${hookNames.map(cliLiteral).join(', ')}.`;
          invalid([...parts, ...error.path], message, 'HOOK_POINT_UNKNOWN');
        } else invalid([...parts, ...error.path], (keys, original) => describeSchemaIssue(schema, error, keys, original));
      }
    }
  }
  if (!isPlainRecord(raw)) {
    invalid([], () => 'Project configuration must be a YAML mapping.');
    return result;
  }
  visit(raw, ProjectConfigSchema, []);
  const contextBytes = typeof raw.context === 'string' ? Buffer.byteLength(raw.context) : 0;
  if (contextBytes > MAX_CONTEXT_SIZE) {
    invalid(['context'], () => `Configuration field \`context\` is ${contextBytes} bytes, exceeding the ${MAX_CONTEXT_SIZE}-byte limit.`);
  }
  return result;
}

function describeSchemaIssue(schema: z.ZodType, issue: z.core.$ZodIssue, path: PropertyKey[], original?: string): string {
  const field = cliLiteral(path.join('.'));
  const value = original ? ` ${original}` : '';
  const invalid = `Invalid value${value} for configuration field ${field}`;
  switch (issue.code) {
    case 'invalid_value': {
      const problem = path[0] === 'schema' ? `Unsupported schema value${value} for configuration field ${field}` : invalid;
      return `${problem}; expected one of ${issue.values.map(option => cliLiteral(String(option))).join(', ')}.`;
    }
    case 'invalid_type': {
      const types: Partial<Record<string, string>> = { object: 'a YAML mapping', array: 'a YAML sequence', string: 'a string', int: 'an integer',
        number: 'a number', boolean: 'a boolean' };
      const expected = types[issue.expected];
      return expected ? `${invalid}; expected ${expected}.` : `${invalid}.`;
    }
    case 'too_small':
      return issue.origin === 'string' ? `${invalid}; expected a nonempty string.` : `${invalid}; expected at least ${issue.minimum}.`;
    case 'custom':
      if (path[0] === 'hooks') return `${invalid}; expected a nonempty string.`;
      if (schema === guidancePath) {
        return `${invalid}; expected an absolute or project-root relative file path.`;
      }
  }
  return `${invalid}.`;
}

function shown(value: unknown) {
  if (typeof value !== 'string') return cliLiteral(JSON.stringify(value) ?? String(value));
  const limit = 60;
  const clipped = value.length > limit ? `${value.slice(0, limit)}… (${value.length} characters)` : value;
  return cliLiteral(clipped);
}

/** State what replaced an invalid value, so a fallback is not mistaken for an explicit value. */
function describeIssue(issue: ConfigIssue, config: ProjectConfig | null) {
  if (issue.code !== 'CONFIG_VALUE_INVALID') return issue.message;
  const direct = issue.parts?.length && issue.parts.every(part => !String(part).includes('.'));
  // The projection supplies schema and extensions defaults; configured guidance paths are never substituted.
  const fallback = config && direct && (configValue(config, issue.field) !== undefined || ['schema', 'extensions'].includes(issue.field))
    ? fieldDefault(issue.field) : undefined;
  if (!config) return issue.message;
  return `${issue.message.slice(0, -1)}${fallback !== undefined ? `; using default ${shown(fallback)}` : '; ignored'}.`;
}

export interface ConfigReportOptions {
  path: string;
  /** The interpreted configuration, used to show which value replaced an invalid one. */
  config: ProjectConfig | null;
  level: (issue: ConfigIssue) => 'error' | 'warning';
  /** The selected fields affected by this issue; an empty list means the issue is unrelated. */
  affectedFields?: (issue: ConfigIssue) => readonly string[];
  /** Point load-time warnings at the fields whose data they affect. */
  affects?: boolean;
  /** Other workflows use configuration as an input rather than returning its values. */
  runtime?: boolean;
  /** Problems from extension discovery outside the selected fields. */
  omitted?: number;
  json?: boolean;
}

function configDiagnostic(issue: ConfigIssue, { path, config, level, runtime, affects }: ConfigReportOptions, affected?: readonly string[]) {
  const line = issue.line ?? issue.repair?.location?.line;
  const impact = level(issue);
  return {
    code: issue.code, level: impact, message: runtime ? issue.message : describeIssue(issue, config), path,
    scope: { kind: 'config', ref: issue.field || path, file: path, ...(line !== undefined && { line }) },
    ...(affects && issue.field && (issue.code === 'CONFIG_EXTENSION_VALUE_UNREPRESENTABLE' || (impact === 'warning' && issue.code === 'CONFIG_VALUE_INVALID')) &&
      { affects: affected ?? [issue.field] }),
    suggestion: issue.suggestion ? `${askConfig} ${issue.suggestion}` : askConfig, repair: issue.repair,
  };
}

/** Report configuration issues once each; the repair template and prompt appear on the first issue only. */
export function reportConfigIssues(issues: readonly ConfigIssue[], options: ConfigReportOptions) {
  const { path, affectedFields, runtime, json } = options;
  let omitted = options.omitted ?? 0;
  for (const issue of issues) {
    const affected = affectedFields?.(issue);
    if (issue.field && affected?.length === 0) {
      omitted++;
      continue;
    }
    const diagnostic = configDiagnostic(issue, options, affected);
    reportDiagnostic(diagnostic, json, runtime ? [path, issue.field, diagnostic.message].filter(Boolean).join(': ') : undefined);
  }
  if (omitted) {
    reportDiagnostic({
      code: 'CONFIG_ISSUES_OMITTED', level: 'info',
      message: `${omitted} other configuration ${omitted === 1 ? 'issue does' : 'issues do'} not affect the selected fields.`,
      suggestion: 'Run `xirang config check` to list them.', scope: { kind: 'config', ref: path, file: path },
    }, json);
  }
}

/** Missing files alone permit callers to select defaults. */
export function loadProjectConfig(projectRoot: string, options: {
  includeExtensionValues?: boolean;
  reportMissing?: boolean;
  json?: boolean;
  select?: readonly string[];
  affects?: boolean;
} = {}) {
  const { includeExtensionValues, reportMissing, json, affects, select = [] } = options;
  const snapshot = readProjectConfigFile(projectRoot);
  const { config, raw, issues } = snapshot;
  const discovery = includeExtensionValues && config ? discoverExtensions(projectRoot, config) : undefined;
  if (discovery) addExtensionConfigValues(snapshot, discovery.namespaces, select);
  const { incompatible } = inspectConfigValues(snapshot, discovery);
  // An extension problem affects a selection only when it leaves a selected extension field without its owner.
  const unowned = discovery ? select.filter(key => isExtensionConfigKey(key) && !discovery.namespaces.has(key.split('.')[0])) : [];
  const nameOf = (problem: ExtensionProblem) => problem.extension ?? problem.declaredName;
  const declares = (name: string, key: string) => key === name || key.startsWith(name + '.');
  const causes = new Map<string, string>();
  for (const key of unowned) {
    const problem = discovery!.errors.find(item => nameOf(item) && declares(nameOf(item)!, key));
    if (problem) causes.set(key, problem.code);
  }
  const unexplained = unowned.filter(key => !causes.has(key));
  const extensionProblems = [...(discovery?.errors ?? []), ...(discovery?.warnings ?? [])];
  const selectedProblems = !select.length ? extensionProblems : (discovery?.errors ?? []).flatMap(problem => {
    const name = nameOf(problem);
    if (name) return unowned.some(key => declares(name, key)) ? [problem] : [];
    if (!unexplained.length) return [];
    return [{ ...problem,
      message: `${problem.message} It may be why ${unexplained.map(cliLiteral).join(', ')} cannot be selected; no extension name can be read from it.` }];
  });
  // A field whose declaration is known to be broken is reported through that problem, not also as unknown.
  const claimed = new Set([...causes.keys()].map(key => key.split('.')[0]));
  const reportable = !snapshot.present && !reportMissing ? [] : issues.filter(issue =>
    !(issue.code === 'CONFIG_KEY_UNKNOWN' && issue.parts?.length === 1 && claimed.has(String(issue.parts[0]))));
  const affectedFields = (issue: ConfigIssue) => {
    const alias = issue.field === 'docLanguage' && configValue(raw, 'proseLanguage') === undefined;
    const path = alias ? ['proseLanguage'] : issue.parts?.map(String) ?? [];
    if (path.length === 1) path[0] = retiredReviewFields.get(path[0]) ?? path[0];
    // Dropping an invalid array item changes the collection; its original index is only a source location.
    if (path[0] === 'extensions') path.splice(1);
    if (path[0] === 'hooks') path.splice(2);
    const field = path.join('.');
    const rejectedExtension = issue.code === 'CONFIG_EXTENSION_VALUE_UNREPRESENTABLE';
    if (!select.length) return rejectedExtension ? path.slice(0, 1) : field ? [field] : [];
    const overlapping = [...new Set(select.flatMap(key => {
      const selected = key.startsWith('hooks.') ? ['hooks', key.slice(6)] : key.split('.');
      const overlap = pathsOverlap(path, selected);
      // Report a specific child when a parent selection contained it, or the requested child of a malformed parent.
      return overlap ? [rejectedExtension || path.length < selected.length ? key : field] : [];
    }))];
    // A dropped or replaced `extensions` entry may also be why a selected extension field has no owner.
    return field === 'extensions' && issue.code === 'CONFIG_VALUE_INVALID' ? [...overlapping, ...unexplained] : overlapping;
  };
  const rejectedSelections = new Set(select.length ? issues.filter(issue =>
    issue.code === 'CONFIG_EXTENSION_VALUE_UNREPRESENTABLE' && affectedFields(issue).length > 0) : []);
  const level = (issue: ConfigIssue) => !config || incompatible.has(issue) || rejectedSelections.has(issue) ? issue.level : 'warning';
  reportConfigIssues(reportable, { path: snapshot.path, config, level, affectedFields, affects, runtime: options.select === undefined, json,
    omitted: extensionProblems.length - selectedProblems.length });
  for (const problem of selectedProblems) {
    const name = problem.extension;
    const omittedValue = affects && !select.length && problem.code === 'EXTENSION_IDENTITY_CONFLICT' && name &&
      isExtensionConfigKey(name) && !discovery?.namespaces.has(name) && isPlainRecord(raw) && Object.hasOwn(raw, name);
    reportDiagnostic({ ...extensionDiagnostic(problem), level: 'warning', ...(omittedValue && { affects: [name] }) }, json);
  }
  return { ...snapshot, incompatible: [...incompatible].some(issue => affectedFields(issue).length > 0),
    rejectedSelection: rejectedSelections.size > 0, causes };
}

export function readProjectConfig(projectRoot: string, options: { requireCompatibleRules?: boolean } = {}): ProjectConfig | null {
  const snapshot = readProjectConfigFile(projectRoot);
  return snapshot.present ? runtimeConfig(snapshot, options.requireCompatibleRules) : null;
}

/** Referenced guidance files that cannot be read. */
export function unreadableReferences(projectRoot: string, fields: readonly string[], values: unknown) {
  return fields.flatMap((field): ConfigIssue[] => {
    const value = configValue(values, field);
    if (typeof value !== 'string') return [];
    const target = resolveConfigReference(projectRoot, field, value);
    try {
      accessSync(target, constants.R_OK);
      if (!statSync(target).isFile()) throw new Error('not a readable file');
      return [];
    } catch (error) {
      return [{ level: field === 'git.commitGuide' ? 'warning' : 'error', code: 'CONFIG_REFERENCE_UNREADABLE', field,
        message: `Cannot read ${cliLiteral(field)} at ${cliLiteral(target)} (${cliLiteral(error instanceof Error ? error.message : String(error))}).`,
        suggestion: 'Correct the reference or make the configured guidance readable.' }];
    }
  });
}

/** Report configuration issues before work starts, and return whether any of them would stop it later. */
function reportWorkBlockers(projectRoot: string, snapshot: ReturnType<typeof readProjectConfigFile>,
  discovery?: ReturnType<typeof discoverExtensions>) {
  const { config, path, issues } = snapshot;
  if (discovery) addExtensionConfigValues(snapshot, discovery.namespaces);
  const { incompatible } = inspectConfigValues(snapshot, discovery);
  // Work must not proceed without requested guidance or extensions, or with a value that cannot be read.
  const requested: readonly unknown[] = [...GUIDANCE_FIELDS, 'extensions'];
  const stops = (issue: ConfigIssue) => incompatible.has(issue) || issue.code === 'CONFIG_EXTENSION_VALUE_UNREPRESENTABLE' ||
    (issue.code === 'CONFIG_VALUE_INVALID' && requested.includes(issue.parts?.[0]));
  const missing = unreadableReferences(projectRoot, GUIDANCE_FIELDS, config).map(issue => {
    const field = issue.field as typeof GUIDANCE_FIELDS[number];
    const restore = config?.[field] === PROJECT_CONFIG_FUNCTIONAL_DEFAULTS[field] ? ' Run `xirang update` to restore the default file.' : '';
    return { ...issue, suggestion: issue.suggestion + restore };
  });
  const blockers = [...issues.filter(stops), ...missing].map(issue => (
    { ...issue, suggestion: [issue.suggestion, stopWork].filter(Boolean).join(' ') }));
  reportConfigIssues(issues.filter(issue => !stops(issue)), { path, config, level: () => 'warning', runtime: true });
  reportConfigIssues(blockers, { path, config: null, level: () => 'error' });
  return blockers.length > 0;
}

/**
 * Hooks already need the declarations. Use that same discovery to distinguish conflicts from unrelated unknown fields.
 * With `preflight`, a missing file fails the read, and problems that would stop later work are reported too and mark
 * the configuration as blocked.
 */
export function readHookConfig(projectRoot: string, preflight = false) {
  const snapshot = readProjectConfigFile(projectRoot);
  const discovered = snapshot.config ? discoverExtensions(projectRoot, snapshot.config) : undefined;
  // Without a usable file there is nothing further to check.
  const checkAhead = preflight && !!snapshot.config;
  const blocked = checkAhead && reportWorkBlockers(projectRoot, snapshot, discovered);
  const useDefaults = !snapshot.present && !preflight;
  const config = checkAhead ? snapshot.config : useDefaults ? null : runtimeConfig(snapshot, true, discovered);
  return { config, discovery: discovered ?? discoverExtensions(projectRoot, config), blocked };
}

/** Interpret a configuration that work depends on; one that is missing or cannot be used fails. */
function runtimeConfig(snapshot: ReturnType<typeof readProjectConfigFile>, requireCompatibleRules = false,
  discovery?: ReturnType<typeof discoverExtensions>): ProjectConfig {
  const { config, path, issues } = snapshot;
  const { incompatible } = inspectConfigValues(snapshot, discovery);
  const level = (issue: ConfigIssue) => !config || incompatible.has(issue) ? issue.level : 'warning';
  const report = { path, config, level, runtime: true };
  if (!config || (requireCompatibleRules && incompatible.size)) {
    // The CLI reports the original issues when handling the failure, not a second generic error.
    const diagnostics = issues.map(issue => configDiagnostic(issue, report));
    const first = diagnostics.find(issue => issue.level === 'error')!;
    throw new ArtifactError(`${path}: ${first.message}`, [first, ...diagnostics.filter(issue => issue !== first)]);
  }
  reportConfigIssues(issues, report);
  return config;
}
