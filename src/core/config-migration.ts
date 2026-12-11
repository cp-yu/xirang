import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { type CST, Parser, isCollection, isNode, isAlias, isMap, isScalar, parseDocument, Scalar, visit, Document, YAMLMap } from 'yaml';
import { CURRENT_CONFIG_VERSION, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS } from './project-config.js';
import { inspectConfigValues } from './config-check.js';
import { projectConfigPath } from './project-config-path.js';
import { explicitYamlScalarKey } from './config-yaml-key.js';

export interface ConfigMigration {
  fromVersion: number;
  toVersion: number;
  migrate: (content: string) => { content: string; changes?: readonly string[] };
}

export const LEGACY_DECOMPOSITION = 'xirang-semantic-refinement.md';

// Add only real configuration changes; baseline 1 has no unversioned migration.
export const CONFIG_MIGRATIONS: readonly ConfigMigration[] = [{
  fromVersion: 1,
  toVersion: 2,
  migrate(content) {
    if (versionDocument(content).toJS().decomposition !== LEGACY_DECOMPOSITION) return { content };
    const next = PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.decomposition;
    return {
      content: replaceEffectiveScalar(content, 'decomposition', next),
      changes: [`decomposition ${LEGACY_DECOMPOSITION} → ${next}`],
    };
  },
}, { fromVersion: 2, toVersion: 3, migrate: migrateHookConfig }];

// Literal headers and examples shipped by v2 setup. Match only whole YAML
// comment tokens at column zero, never text inside user values.
const v2SetupComments = [
  {
    field: 'configVersion',
    target: 'configVersion',
    header: `# configVersion: Configuration migration version, managed by setup/update; independent of CLI and workflow schema versions.
# Scope: setup/update. Default: 2.`,
    example: '',
    replacement: `# configVersion: Configuration migration version, managed by setup/update; independent of CLI and workflow schema versions.
# Scope: setup/update. Default: 3.`,
  },
  {
    field: 'apply.defaultIsolation',
    target: 'git.isolation',
    header: `# apply.defaultIsolation: Implementation isolation. Allowed: ask, branch, worktree, none.
# Scope: Apply. Default: "ask".`,
    example: '',
    replacement: `# git.isolation: Implementation checkout selection. Allowed: ask, branch, worktree, none.`,
  },
  {
    field: 'git.commitMessage.boundary',
    target: 'git.commitGuide',
    header: `# git.commitMessage.boundary: Project-root relative POSIX path to a boundary commit template.
# Scope: Git boundary commit. Optional; no additional requirement when absent.`,
    example: `# git:
#   commitMessage:
#     boundary: docs/commit-boundary.md`,
    replacement: `# git.commitGuide: Optional path to the project commit guidance file.`,
  },
  {
    field: 'git.commitMessage.archive',
    header: `# git.commitMessage.archive: Project-root relative POSIX path to an archive commit template.
# Scope: Archive. Optional; no additional requirement when absent.`,
    example: `# git:
#   commitMessage:
#     archive: docs/archive-commit.md`,
    replacement: ``,
  },
  {
    field: 'git.commitMessage.merge',
    header: `# git.commitMessage.merge: Project-root relative POSIX path to a merge commit template.
# Scope: Archive merge. Optional; no additional requirement when absent.`,
    example: `# git:
#   commitMessage:
#     merge: docs/merge-summary.md`,
    replacement: ``,
  },
  {
    field: 'stageRules',
    target: 'hooks',
    header: `# stageRules: Additive rules for the selected stage or internal role; absent or empty adds no obligation. Internal roles read their own keys and do not inherit Apply rules. Allowed: propose, explore, apply, archive, build, snack, reviewer, optimizer, experimenter.
# Scope: matching stage or internal role only. Optional; no additional requirement when absent.`,
    example: `# stageRules:
#   explore:
#     - Discuss one question at a time`,
    replacement: `# hooks: Project guidance at registered hook points.
# hooks:
#   explore.before:
#     - Discuss one question at a time`,
  },
  {
    field: 'rules',
    header: `# rules: Additive per-artifact string arrays, keyed by current schema artifact IDs; semantic-delta covers all four partitions. Allowed: proposal, semantic-delta, design, tasks.
# Scope: matching artifact only. Optional; no additional requirement when absent.`,
    example: `# rules:
#   semantic-delta:
#     - Preserve complete target content
#   tasks:
#     - Include observable verification outcomes`,
    replacement: ``,
  },
];

// The v2 serializer grouped these unrelated descriptions before the next active
// key. They can stay at their original positions only when the whole block matches.
const retainedV2SetupComments = [
  `# schema: Built-in workflow schema. Allowed: semantic-model.
# Scope: artifact workflow. Default: "semantic-model".`,
  `# proseLanguage: Language of authored prose; preserve canonical headings, IDs, keys, paths and code tokens.
# Scope: all applicable artifacts. Optional; no additional requirement when absent.
# proseLanguage: zh-CN`,
  `# decomposition: Absolute or project-root relative path to the decomposition guidance file.
# Scope: structural work. Default: ".xirang/references/model/decomposition.md".`,
  `# reach: Absolute or project-root relative guidance path. To customize, copy .xirang/references/quality/reach.md and state which cases a guarantee covers; the review protocol itself is not configurable.
# Scope: guarantee reach. Default: ".xirang/references/quality/reach.md".
# reach: docs/guarantee-reach.md`,
  `# context: Project background, preserved verbatim; maximum 50KB.
# Scope: all applicable artifacts. Optional; no additional requirement when absent.
# context: "Tech stack: TypeScript, Node.js"`,
  `# architecture.outline.definitionDepth: Non-negative Definition loading depth; does not crop the tree or control browser expansion. --definition-depth overrides one query.
# Scope: arch outline. Default: 2.`,
  `# git.merge.strategy: Merge strategy. Allowed: no-ff, ff-only, squash.
# Scope: Archive. Default: "no-ff".`,
  `# git.branch.deleteAfterArchive: Whether to delete the completed change branch. Allowed: true, false.
# Scope: Archive. Default: false.`,
];

function refreshV2SetupComments(source: string) {
  const tokens = new Map(yamlCommentTokens(source).map(token => [token.offset, token.source]));
  const lines = source.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  const offsets: number[] = [];
  let offset = 0;
  for (const line of lines) {
    offsets.push(offset);
    offset += line.length;
  }
  const entries = new Set<string>();
  const accounted = new Set<number>();
  const activeNotes = new Map<string, string[]>();
  const pendingRules = new Map<string, string[]>();
  const removedExampleLines = new Set<number>();
  const result: string[] = [];
  const matches = (start: number, block: string[]) => block.every((line, i) => tokens.get(offsets[start + i]) === line);
  // Check the original text before any header or key moves. This applies to
  // commented examples and live keys equally, even after a document marker.
  function checkLeadingComments(line: number, field: string) {
    for (let n = line - 1; n >= 0; n--) {
      const trimmed = lines[n].trimStart();
      if (!trimmed) continue;
      if (!trimmed.startsWith('#')) break;
      const offset = offsets[n] + lines[n].length - trimmed.length;
      if (!tokens.has(offset)) break; // part of a preceding scalar value
      if (!accounted.has(offset)) throw new Error(`${field}: cannot determine the destination of all leading comments`);
    }
  }
  const original = versionDocument(source);
  const movedKeys = new Map<number, string>();
  for (const field of ['rules', 'stageRules', 'apply']) {
    for (const pair of explicitConfigPairs(original, field)) {
      if (field === 'apply' && isMap(pair.value) && !pair.value.has('defaultIsolation')) continue;
      if (isScalar(pair.key) && pair.key.range) movedKeys.set(pair.key.range[0], field);
    }
  }
  for (let i = 0; i < lines.length; i++) {
    if (removedExampleLines.has(i)) continue;
    const entry = v2SetupComments.find(item => tokens.get(offsets[i]) === item.header.split('\n')[0]);
    if (!entry) {
      const field = movedKeys.get(offsets[i]);
      if (field) checkLeadingComments(i, field);
      if (tokens.has(offsets[i])) {
        const retained = retainedV2SetupComments.find(block => matches(i, block.split('\n')));
        if (retained) retained.split('\n').forEach((_, n) => accounted.add(offsets[i + n]));
      }
      result.push(lines[i]);
      continue;
    }
    if (!matches(i, entry.header.split('\n'))) throw new Error(`${entry.field}: incomplete setup description`);
    const start = i;
    i += entry.header.split('\n').length - 1;
    for (let n = start; n <= i; n++) accounted.add(offsets[n]);
    const example = entry.example.split('\n');
    if (entry.example && matches(i + 1, example)) {
      for (let n = 1; n <= example.length; n++) accounted.add(offsets[i + n]);
      i += example.length;
    } else if (entry.example) {
      // A shipped header and its example are one unit. Consume it only when
      // the commented example is intact or the corresponding live key follows.
      let next = i + 1;
      while (next < lines.length && /^\s*(?:#|$)/.test(lines[next])) next++;
      const path = entry.field.split('.');
      const root = path[0];
      const livePair = explicitConfigPairs(original, root).find(pair => isScalar(pair.key) && pair.key.range?.[0] === offsets[next]);
      let value = livePair?.value;
      for (const key of path.slice(1)) value = isMap(value) ? value.get(key, true) : undefined;
      if (!livePair || value === undefined) throw new Error(`${entry.field}: cannot identify the complete setup example or its active configuration`);
      if (path.length === 1) {
        const notes: string[] = [];
        for (let n = start - 1; n >= 0 && tokens.has(offsets[n]) && !accounted.has(offsets[n]) && result.at(-1) === lines[n]; n--) {
          notes.unshift(tokens.get(offsets[n])!.slice(1));
          accounted.add(offsets[n]);
          result.pop();
        }
        for (let n = i + 1; n < next; n++) {
          const note = tokens.get(offsets[n]);
          if (!note || example.includes(note)) throw new Error(`${entry.field}: cannot safely relocate surrounding comments`);
          notes.push(note.slice(1));
          accounted.add(offsets[n]);
        }
        checkLeadingComments(next, entry.field);
        // A live rule map may contain untouched, commented child examples.
        // Remove those exact source lines for placement under the target hooks.
        const childLines = example.slice(1);
        for (let n = next + 1; n < lines.length; n++) {
          if (!/^\s/.test(lines[n]) && !lines[n].startsWith('#')) break;
          const note = tokens.get(offsets[n]);
          if (!note) continue;
          if (!childLines.includes(note)) {
            if (v2SetupComments.some(item => item.header.startsWith(note + '\n'))) break;
            if (note.startsWith('#   ')) throw new Error(`${entry.field}: cannot identify a commented setup field`);
            continue;
          }
          const index = childLines.indexOf(note);
          const item = childLines[index + 1];
          if (!note.endsWith(':') || !item || !matches(n, [note, item])) {
            throw new Error(`${entry.field}: cannot safely relocate a partial setup example`);
          }
          checkLeadingComments(n, entry.field);
          const point = note.slice('#   '.length, -1) + '.before';
          pendingRules.set(point, [`# ${point}:`, '#   ' + item.slice('#     '.length)]);
          removedExampleLines.add(n);
          removedExampleLines.add(n + 1);
          n++;
        }
        activeNotes.set(entry.field, notes);
        i = next - 1;
      } else if (next !== i + 1) {
        throw new Error(`${entry.field}: cannot safely associate the setup example with the active configuration`);
      }
    }
    if (!activeNotes.has(entry.field)) checkLeadingComments(start, entry.field);
    entries.add(entry.field);
  }
  return { content: result.join(''), entries, activeNotes, pendingRules };
}

/** Place managed text against the completed target so an example can be enabled in place. */
function placeSetupComments(content: string, entries: Set<string>, pendingRules: Map<string, string[]>, newline: string) {
  if (!entries.size) return content;
  const doc = versionDocument(content);
  const effective = doc.toJS();
  const insertions = new Map<number, string[]>();
  function insert(offset: number, indent: string, lines: string[]) {
    const text = lines.map(line => indent + line + newline).join('');
    const chunks = insertions.get(offset) ?? [];
    chunks.push(text);
    insertions.set(offset, chunks);
  }
  for (const entry of v2SetupComments) {
    if (!entries.has(entry.field) || !entry.target) continue;
    const [field, ...lines] = entry.replacement.split('\n');
    const keys = entry.target.split('.');
    const key = keys.at(-1)!;
    const parent = keys.length === 1 ? doc.contents : doc.getIn(keys.slice(0, -1), true);
    const effectiveParent = keys.length === 1 ? effective : effective[keys[0]];
    const target = isMap(parent) && parent.items.find(p => isScalar(p.key) && p.key.value === key);
    if (!target && effectiveParent && Object.hasOwn(effectiveParent, key)) {
      throw new Error(`${entry.target}: cannot place setup comments for an inherited or indirect field`);
    }
    if (target && isScalar(target.key) && target.key.range) {
      const at = target.key.range[0];
      const start = content.lastIndexOf('\n', at - 1) + 1;
      const indent = content.slice(start, at);
      if (!/^ *$/.test(indent)) throw new Error(`${keys.join('.')}: cannot place setup comments in this layout`);
      insert(start, indent, key === 'configVersion' ? [field, ...lines] : [field]);
      if (key === 'hooks' && isMap(target.value) && !Object.hasOwn(effective.hooks, 'explore.before') && !pendingRules.has('explore.before') && !target.value.flow) {
        pendingRules.set('explore.before', ['# explore.before:', '#   - Discuss one question at a time']);
      }
    } else if (keys.length === 1) {
      if (key !== 'hooks') throw new Error(`${key}: missing target for setup comments`);
      if (!isMap(doc.contents) || !doc.contents.range) throw new Error('hooks: cannot locate configuration root');
      insert(doc.contents.range[1], '', [field, ...lines]);
    } else if (isMap(parent) && parent.range && parent.srcToken?.type === 'block-map' && content[parent.range[1] - 1] === '\n') {
      insert(parent.range[1], ' '.repeat(parent.srcToken.indent), [field, key === 'commitGuide' ? '# commitGuide: docs/commit-guide.md' : '# isolation: ask']);
    } else throw new Error(`${keys.join('.')}: cannot place setup comments in this layout`);
  }
  if (pendingRules.size) {
    const hooks = doc.get('hooks', true);
    if (!isMap(hooks) || !hooks.range || hooks.srcToken?.type !== 'block-map' || content[hooks.range[1] - 1] !== '\n') {
      throw new Error('hooks: cannot place inactive rule examples in the target mapping');
    }
    for (const [point, lines] of pendingRules) {
      if (Object.hasOwn(effective.hooks, point)) throw new Error(`hooks.${point}: example conflicts with an active rule`);
      insert(hooks.range[1], ' '.repeat(hooks.srcToken.indent), lines);
    }
  }
  for (const [at, chunks] of [...insertions].sort(([a], [b]) => b - a)) {
    content = content.slice(0, at) + (at && content[at - 1] !== '\n' ? newline : '') + chunks.join('') + content.slice(at);
  }
  return content;
}

function migrateHookConfig(originalContent: string) {
  const { content, entries, activeNotes, pendingRules } = refreshV2SetupComments(originalContent);
  const doc = versionDocument(content);
  const root = doc.contents;
  if (!isMap(root) || !root.range) throw new Error('Expected configuration mapping');
  const changes: string[] = [];
  const newline = content.includes('\r\n') ? '\r\n' : '\n';
  const edits: { start: number; end: number; text: string }[] = [];
  const additions = new Map<string, YAMLMap>();
  const decoded = doc.toJS();
  const expected = doc.toJS();
  const retainedCommitMessage = expected.git && Object.hasOwn(expected.git, 'commitMessage');
  const hasExtensions = Object.hasOwn(expected, 'extensions');
  // Derive the target from decoded effective values, including merged and aliased keys.
  // The independent source edit below may succeed only if it achieves this target.
  for (const source of ['stageRules', 'rules', 'apply']) {
    if (!Object.hasOwn(expected, source)) continue;
    const values = expected[source];
    if (!values || typeof values !== 'object' || Array.isArray(values)) throw new Error(source + ': expected mapping');
    const isolation = source === 'apply';
    if (isolation && !Object.hasOwn(values, 'defaultIsolation')) continue;
    const target = isolation ? 'git' : 'hooks';
    // Copy on write: YAML aliases elsewhere still refer to the original mapping.
    expected[target] = { ...expected[target] };
    for (const [key, value] of Object.entries(values)) {
      if (isolation && key !== 'defaultIsolation') throw new Error('apply: cannot preserve sibling layout');
      const name = isolation ? 'isolation' : key + '.before';
      if (Object.hasOwn(expected[target], name)) throw new Error(`${target}.${name}: destination already exists`);
      expected[target][name] = value;
    }
    delete expected[source];
  }
  if (!hasExtensions) expected.extensions = ['git'];
  for (const [source, target] of [['stageRules', 'hooks'], ['rules', 'hooks'], ['apply', 'git']]) {
    const field = root.items.find(pair => String(pair.key) === source);
    if (!field) {
      const effective = decoded[source];
      if (effective !== undefined && (source !== 'apply' || Object.hasOwn(effective, 'defaultIsolation'))) {
        throw new Error(`${source === 'apply' ? 'apply.defaultIsolation' : source}: cannot relocate an inherited or aliased field`);
      }
      continue;
    }
    const from = field.value;
    if (!isMap(from) || !from.range || !isScalar(field.key) || !field.key.range) throw new Error(source + ': expected explicit mapping');
    if (source === 'apply' && !from.has('defaultIsolation')) {
      if (Object.hasOwn(decoded.apply, 'defaultIsolation')) {
        throw new Error('apply.defaultIsolation: cannot relocate an inherited or aliased field');
      }
      continue;
    }
    if (root.flow || from.anchor || (field.key.commentBefore && !activeNotes.has(source)) || field.key.range[0] !== content.lastIndexOf('\n', field.key.range[0] - 1) + 1) {
      throw new Error(source + ': cannot safely move mapping with surrounding layout');
    }
    // Leave the file untouched when only part of a source mapping would move.
    if (source === 'apply' && from.items.length !== 1) throw new Error('apply: cannot preserve sibling layout');
    const added = additions.get(target) ?? new YAMLMap();
    additions.set(target, added);
    for (const [index, original] of from.items.entries()) {
      const pair = original.clone();
      if (!isScalar(pair.key) || typeof pair.key.value !== 'string' || !isNode(pair.value)) throw new Error(source + ': expected named field with value');
      const key = pair.key.value;
      const next = source === 'apply' ? 'isolation' : key + '.before';
      const comments = [...(index === 0 ? activeNotes.get(source) ?? [] : []), index === 0 && from.commentBefore, index === 0 && from.flow && from.comment, pair.key.commentBefore, pair.value.commentBefore];
      pair.value.commentBefore = undefined;
      if (isScalar(pair.value) || (isCollection(pair.value) && pair.value.flow)) {
        comments.push(pair.value.comment);
        pair.value.comment = undefined;
      }
      pair.key.commentBefore = comments.filter(Boolean).join('\n') || undefined;
      pair.key.value = next;
      added.add(pair);
      changes.push(`${source}.${key} → ${target}.${next}`);
    }
    edits.push({ start: field.key.range[0], end: from.range[2], text: '' });
  }
  let append = '';
  for (const [target, added] of additions) {
    const original = doc.get(target, true);
    const part = new Document();
    part.contents = added;
    if (original === undefined) {
      part.contents = new YAMLMap();
      part.set(target, added);
      append += part.toString({ lineWidth: 0 }).replaceAll('\n', newline);
    } else if (isMap(original) && original.range && original.srcToken?.type === 'block-map') {
      const offset = original.range[1];
      const indent = ' '.repeat(original.srcToken.indent);
      const text = part.toString({ lineWidth: 0 }).trimEnd().split('\n').map(line => indent + line).join(newline);
      edits.push({ start: offset, end: offset, text: (content[offset - 1] === '\n' ? '' : newline) + text + newline });
    } else if (isMap(original) && original.flow && original.range && !added.items.some(p => isNode(p.key) && p.key.commentBefore)) {
      added.flow = true;
      const rendered = part.toString({ lineWidth: 0 }).trim();
      const offset = original.range[1] - 1;
      if (content[offset] !== '}' || !rendered.startsWith('{') || !rendered.endsWith('}')) throw new Error(target + ': cannot safely append flow fields');
      edits.push({ start: offset, end: offset, text: (original.items.length ? ', ' : '') + rendered.slice(1, -1).trim() });
    } else throw new Error(target + ': cannot append fields without changing existing layout');
  }
  if (!hasExtensions) {
    changes.push('extensions: [git]');
    if (root.flow) {
      const offset = root.range[1] - 1;
      edits.push({ start: offset, end: offset, text: ', extensions: [git]' });
    } else append += 'extensions:' + newline + '  - git' + newline;
  }
  if (retainedCommitMessage) changes.push('git.commitMessage is retired; review it and use git.commitGuide');
  if (append) {
    const end = root.range[1];
    edits.push({ start: end, end, text: (content[end - 1] === '\n' ? '' : newline) + append });
  }
  const result = edits.reverse().sort((a, b) => b.start - a.start || b.end - a.end).reduce((s, e) => s.slice(0, e.start) + e.text + s.slice(e.end), content);
  // The source edits preserve unrelated bytes. Independently verify all values and comment tokens before writeback.
  const actual = versionDocument(result).toJS();
  for (const key of new Set([...Object.keys(expected), ...Object.keys(actual)])) {
    if (Object.hasOwn(expected, key) !== Object.hasOwn(actual, key) || !isDeepStrictEqual(expected[key], actual[key])) {
      throw new Error(`${key}: migration would change the effective configuration beyond the requested field moves`);
    }
  }
  const beforeComments = [...yamlComments(content), ...[...activeNotes.values()].flat().map(note => '#' + note)].sort();
  if (!isDeepStrictEqual(beforeComments, yamlComments(result))) {
    throw new Error(`${changes.join(', ')}: migration would change YAML comments`);
  }
  const documented = placeSetupComments(result, entries, pendingRules, newline);
  if (!isDeepStrictEqual(versionDocument(documented).toJS(), actual)) throw new Error('Setup comments changed effective configuration');
  return { content: documented, changes };
}

function yamlCommentTokens(source: string) {
  const comments: { offset: number; source: string }[] = [];
  function collect(token: CST.Token) {
    if (token.type === 'comment') comments.push(token);
    if ('items' in token) for (const item of token.items) {
      item.start.forEach(collect);
      if (item.key) collect(item.key);
      item.sep?.forEach(collect);
      if (item.value) collect(item.value);
    }
    if ('end' in token) token.end?.forEach(collect);
    if ('props' in token) token.props.forEach(collect);
    if (token.type === 'document') {
      token.start.forEach(collect);
      if (token.value) collect(token.value);
    }
  }
  for (const token of new Parser().parse(source)) collect(token);
  return comments;
}

function yamlComments(source: string): string[] {
  return yamlCommentTokens(source).map(token => token.source).sort();
}

export function minimumSupportedConfigVersion(
  target = CURRENT_CONFIG_VERSION,
  migrations = CONFIG_MIGRATIONS,
): number {
  return Math.min(target, ...migrations.map(step => step.fromVersion));
}

export function atomicWriteConfig(file: string, content: string): void {
  const stat = fs.lstatSync(file);
  if (stat.isSymbolicLink()) throw new Error('config is a symbolic link; migrate its target manually');
  const temporary = path.join(path.dirname(file), `.config-${process.pid}-${randomBytes(6).toString('hex')}.tmp`);
  try {
    fs.writeFileSync(temporary, content, { flag: 'wx', mode: stat.mode });
    fs.renameSync(temporary, file);
  } finally {
    if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
  }
}

function versionDocument(content: string) {
  const document = parseDocument(content, { keepSourceTokens: true, logLevel: 'silent' });
  if (document.errors.length) throw new Error('invalid-yaml: ' + document.errors.map(error => error.message).join('; '));
  if (!isMap(document.contents)) throw new Error('invalid-yaml: configuration must be a YAML object');
  return document;
}

function explicitConfigPairs(document: Document, field: string) {
  if (!isMap(document.contents)) return [];
  return document.contents.items.filter(({ key }) => {
    const scalar = isAlias(key) ? key.resolve(document) : key;
    return isScalar(scalar) && explicitYamlScalarKey(key, scalar) === field;
  });
}

/** Change a version's significand without normalizing its sign, precision, base or exponent. */
function renderVersion(node: Scalar, value: number): string {
  const fallback = node.tag === 'tag:yaml.org,2002:float' ? `${value}.0` : String(value);
  if (!node.source || typeof node.value !== 'number' || node.value < 1) return fallback;
  const previous = BigInt(node.value);
  const resize = (digits: bigint) => {
    const scaled = digits * BigInt(value);
    return scaled % previous === 0n ? scaled / previous : undefined;
  };
  const replaceDigits = (original: string, digits: string) => {
    const width = original.replace(/[._]/g, '').length;
    const padded = digits.padStart(width, '0');
    let index = padded.length - width;
    return padded.slice(0, index) + original.replace(/[^._]/g, () => padded[index++]);
  };
  const radix = /^([+-]?0[xob])([\da-f_]+)$/i.exec(node.source);
  if (radix) {
    const base = node.format === 'HEX' ? 16 : node.format === 'OCT' ? 8 : 2;
    const digits = BigInt(value).toString(base);
    return radix[1] + replaceDigits(radix[2], /[A-F]/.test(radix[2]) ? digits.toUpperCase() : digits);
  }
  // A version can use YAML 1.1's sexagesimal syntax with zero higher components.
  const decimal = /^([+-]?(?:[0_]+:)*)([0-9_]*(?:\.[0-9_]*)?)([eE][+-]?\d+)?$/.exec(node.source);
  if (!decimal) return fallback;
  const digits = decimal[2].replace(/[._]/g, '');
  if (!digits) return fallback;
  const scaled = resize(BigInt(digits));
  return scaled === undefined ? fallback : decimal[1] + replaceDigits(decimal[2], scaled.toString()) + (decimal[3] ?? '');
}

/** Keep the token's style and layout while changing its decoded value. */
function renderScalarReplacement(node: Scalar, source: string, value: string | number): string {
  const text = typeof value === 'number' ? renderVersion(node, value) : value;
  if (node.type === Scalar.BLOCK_FOLDED || node.type === Scalar.BLOCK_LITERAL) {
    return source.replace(/(\r?\n[ \t]*)[^ \t\r\n][^\r\n]*/, (_, indent: string) => indent + text);
  }
  if (node.type === Scalar.QUOTE_SINGLE) return `'${text.replaceAll("'", "''")}'`;
  if (node.type === Scalar.QUOTE_DOUBLE) {
    // Escaped newlines and their indentation are not part of the decoded value.
    // Keep them in place, replacing only the fragments of the original value.
    const fragments = source.slice(1, -1).split(/(\\\r?\n[ \t]*)/);
    const chars = [...text];
    let last = fragments.length - 1;
    while (last > 0 && !fragments[last]) last -= 2;
    let offset = 0;
    return `"${fragments.map((part, index) => {
      if (index % 2 || !part) return part;
      // A numeric escape such as \x31 occupies one decoded column, not four.
      const tokens = part.match(/\\(?:x[\da-fA-F]{2}|u[\da-fA-F]{4}|U[\da-fA-F]{8}|.)|./gu) ?? [];
      const end = index === last ? chars.length : offset + tokens.length;
      const replacement = chars.slice(offset, end).map((char, i) => {
        const hex = /^\\([xuU])([\da-fA-F]+)$/.exec(tokens[i] ?? '');
        if (!hex) return JSON.stringify(char).slice(1, -1);
        const code = char.codePointAt(0)!.toString(16).padStart(hex[2].length, '0');
        return `\\${hex[1]}${/[A-F]/.test(hex[2]) ? code.toUpperCase() : code}`;
      }).join('');
      offset = end;
      return replacement;
    }).join('')}"`;
  }
  return text;
}

/** Patch only the selected value and aliases that would otherwise change with it. */
function replaceEffectiveScalar(content: string, field: string, value: string | number): string {
  const document = versionDocument(content);
  const original = document.toJS();
  const pairs = explicitConfigPairs(document, field);
  const node = pairs.at(-1)?.value;
  if (pairs.length > 0 && typeof node === 'undefined') throw new Error(`Cannot identify the effective ${field} declaration`);
  const edits: { start: number; end: number; text: string }[] = [];
  if ((isScalar(node) || isAlias(node)) && node.range) {
    const [start, end] = node.range;
    let spelling = content.slice(start, end);
    const token = node.srcToken;
    const suffix = token?.type === 'block-scalar' ? token.props : token && 'end' in token ? token.end : [];
    const pair = pairs.at(-1)?.srcToken;
    const comments = [...(pair?.sep ?? []), ...(suffix ?? [])].filter(t => t.type === 'comment');
    if (comments.length) {
      const keyStart = pair?.start.find(t => ['explicit-key-ind', 'tag', 'anchor'].includes(t.type))?.offset ?? pair?.key?.offset;
      if (keyStart === undefined || !isMap(document.contents) || document.contents.flow) throw new Error(field + ': cannot safely move comment');
      const line = content.lastIndexOf('\n', keyStart - 1) + 1;
      const indent = content.slice(line, keyStart);
      if (!/^ *$/.test(indent)) throw new Error(field + ': cannot safely locate key line');
      const newline = content.includes('\r\n') ? '\r\n' : '\n';
      const header = comments.map(comment => {
        if (!('source' in comment)) throw new Error(field + ': cannot locate comment');
        return indent + comment.source + newline;
      }).join('');
      edits.push({ start: line, end: line, text: header });
    }
    for (const comment of comments) {
      if (!('source' in comment)) throw new Error(field + ': cannot locate comment');
      const until = comment.offset + comment.source.length;
      const spaceStart = comment.offset - (content.slice(0, comment.offset).match(/[ \t]*$/)?.[0].length ?? 0);
      if (comment.offset >= start && comment.offset < end) spelling = content.slice(start, spaceStart) + content.slice(until, end);
      else edits.push({ start: spaceStart, end: until, text: '' });
    }
    const text = isScalar(node) ? renderScalarReplacement(node, spelling, value) : String(value);
    edits.push({ start, end, text });
    if (isScalar(node) && node.anchor) visit(document, {
      Alias(_key, alias) {
        if (alias.range && alias.resolve(document) === node) {
          const [start, end] = alias.range;
          edits.push({ start, end, text: JSON.stringify(original[field]) });
        }
      },
    });
  } else if (node === undefined && Object.hasOwn(original, field) && isMap(document.contents) && document.contents.range) {
    // An inherited value needs an explicit override; don't edit the merge source.
    const [start] = document.contents.range;
    if (document.contents.flow) edits.push({ start: start + 1, end: start + 1, text: `${field}: ${value}, ` });
    else {
      // The AST range can start after properties of the first key. Insert before
      // the full key token, not between its explicit tag/anchor and its value.
      const map = document.contents.srcToken;
      if (map?.type !== 'block-map') throw new Error(`Cannot locate block mapping for ${field}`);
      const first = map.items[0]?.start.find(token => token.type === 'tag' || token.type === 'anchor' || token.type === 'explicit-key-ind');
      const offset = first?.offset ?? start;
      const indent = ' '.repeat(map.indent);
      const newline = content.includes('\r\n') ? '\r\n' : '\n';
      edits.push({ start: offset, end: offset, text: `${field}: ${value}${newline}${indent}` });
    }
  } else throw new Error(`Cannot migrate ${field} as a YAML scalar`);

  const result = edits.sort((a, b) => b.start - a.start).reduce(
    (source, { start, end, text }) => source.slice(0, start) + text + source.slice(end), content,
  );
  // The private projection can contain aliases back to its root. Updating
  // that object preserves their topology in the expected result.
  original[field] = value;
  if (!isDeepStrictEqual(versionDocument(result).toJS(), original)) {
    throw new Error(`Cannot migrate ${field} without changing other YAML values`);
  }
  return result;
}

export function migrateProjectConfigDefaults(projectRoot: string, options: {
  targetVersion?: number;
  migrations?: readonly ConfigMigration[];
  write?: (file: string, content: string) => void;
} = {}): { status: 'updated' | 'unchanged' | 'skipped'; path: string; reason?: string; changes?: string[] } {
  const { path: file } = projectConfigPath(projectRoot);
  const target = options.targetVersion ?? CURRENT_CONFIG_VERSION;
  const migrations = options.migrations ?? CONFIG_MIGRATIONS;
  try {
    const original = fs.readFileSync(file, 'utf8');
    const current = versionDocument(original).toJS().configVersion;
    if (typeof current !== 'number' || !Number.isInteger(current) || current < 1) throw new Error('invalid-version: configVersion must be an integer >= 1; no unversioned adaptation is performed');
    if (current > target) throw new Error(`newer-version: configVersion ${current} exceeds target ${target}; use a newer CLI, no downgrade`);
    if (migrations.length > 10) throw new Error('migration registry exceeds the 10-operation limit');
    const minimum = minimumSupportedConfigVersion(target, migrations);
    const chain: ConfigMigration[] = [];
    for (let version = current; version < target;) {
      const found = migrations.filter(step => step.fromVersion === version && step.toVersion === version + 1);
      if (found.length !== 1 || found[0].toVersion > target) throw new Error(`unsupported-chain: current ${current}, target ${target}, minimum supported start ${minimum}; use an older CLI for the earlier migrations, then update with the latest CLI`);
      chain.push(found[0]);
      version = found[0].toVersion;
    }
    if (!chain.length) return { status: 'unchanged', path: file };
    let content = original;
    const changes: string[] = [];
    for (const step of chain) {
      const migrated = step.migrate(content);
      content = replaceEffectiveScalar(migrated.content, 'configVersion', step.toVersion);
      changes.push(`configVersion ${step.fromVersion} → ${step.toVersion}`, ...(migrated.changes ?? []));
    }
    const final = versionDocument(content).toJS();
    const errors = inspectConfigValues(final, target).filter(issue => issue.severity === 'error');
    if (errors.length) throw new Error(`invalid-result: ${errors.map(issue => `${issue.field}: ${issue.message}`).join('; ')}`);
    (options.write ?? atomicWriteConfig)(file, content);
    return { status: 'updated', path: file, changes };
  } catch (error) {
    return { status: 'skipped', path: file, reason: error instanceof Error ? error.message : String(error) };
  }
}
