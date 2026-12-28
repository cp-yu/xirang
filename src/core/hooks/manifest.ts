import path from 'node:path';
import { readFileSync, realpathSync } from 'node:fs';
import { isMap, isNode, parseDocument } from 'yaml';
import { z } from 'zod';
import { sourceLocation } from '../artifact-repair.js';
import { askConfig, diagnosticRegistry } from '../../utils/diagnostic-registry.js';
import { cliLiteral } from '../../utils/cli-text.js';
import { isExtensionConfigKey, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS } from '../project-config-schema.js';
import { builtInExtensions, hookNames } from './registry.js';

const schema = z.strictObject({
  name: z.string().trim().min(1),
  hooks: z.record(z.string(), z.string().trim().min(1)),
});

export type ExtensionProblemCode =
  'EXTENSION_MANIFEST_INVALID' | 'EXTENSION_HOOK_UNKNOWN' | 'EXTENSION_GUIDANCE_UNREADABLE' |
  'EXTENSION_IDENTITY_CONFLICT' | 'EXTENSION_MANIFEST_WARNING';

/** One independently reportable extension problem; `message` states the reason with its positions and paths. */
export interface ExtensionProblem {
  code: ExtensionProblemCode;
  message: string;
  /** Declared extension name, when the declaration could be read. */
  extension?: string;
  /** Name read from an invalid declaration. It owns nothing, but identifies what the declaration was for. */
  declaredName?: string;
  /** Configured reference, used when no name is known. */
  ref?: string;
  file?: string;
  point?: string;
  location?: ReturnType<typeof sourceLocation>;
  /** Conflicting configuration positions of a repeated identity. */
  references?: string[];
  missingBuiltIn?: boolean;
}

export function isExtensionError(problem: ExtensionProblem) {
  return problem.code !== 'EXTENSION_MANIFEST_WARNING';
}

const restoreBuiltIn = 'Run `xirang setup --tools none` to restore missing built-in extension files.';

export function hookExtensionSuggestion(problems: readonly ExtensionProblem[]) {
  const stop = diagnosticRegistry.HOOK_EXTENSION_INVALID.suggestion;
  return problems.some(problem => problem.missingBuiltIn) ? `${stop} ${restoreBuiltIn}` : stop;
}

export function extensionDiagnostic(problem: ExtensionProblem, forHook = false) {
  const suggestion: Record<ExtensionProblemCode, string> = {
    EXTENSION_MANIFEST_INVALID: 'Correct `extension.yaml` so it has a `name` and a `hooks` map from hook points to hook guidance paths.',
    EXTENSION_HOOK_UNKNOWN: 'Rename the hook point to one of the candidates or remove the entry.',
    EXTENSION_GUIDANCE_UNREADABLE: 'Restore the hook guidance or correct its path in `extension.yaml`.',
    EXTENSION_IDENTITY_CONFLICT: 'Enable each extension name once; rename or remove the conflicting declaration.',
    EXTENSION_MANIFEST_WARNING: 'Check the YAML syntax and tags in `extension.yaml`.',
  };
  const hookError = forHook && isExtensionError(problem);
  return {
    code: hookError ? 'HOOK_EXTENSION_INVALID' : problem.code,
    message: problem.message,
    suggestion: hookError ? hookExtensionSuggestion([problem]) : `${askConfig} ${problem.missingBuiltIn ? restoreBuiltIn : suggestion[problem.code]}`,
    scope: { kind: 'extension', ref: problem.extension ?? problem.ref ?? problem.file ?? '', file: problem.file, line: problem.location?.line },
    location: problem.location,
    ...(problem.point && { point: problem.point }),
    ...(problem.code === 'EXTENSION_HOOK_UNKNOWN' && { candidates: hookNames }),
    ...(problem.references && { references: problem.references }),
  };
}

/** A declaration whose name conflicts with an identity or configuration root the framework owns. */
class IdentityConflict extends Error {
  constructor(message: string, readonly extension: string) { super(message); }
}

export function extensionDirectory(root: string, ref: string) {
  return builtInExtensions.includes(ref) ? path.join(root, '.xirang', 'extensions', ref) : path.resolve(root, ref);
}
/** 身份比较前统一真实路径：macOS /var→/private/var、Windows 短名等别名不得拆分同一目录。 */
function realDirectory(directory: string) {
  try {
    return realpathSync(directory);
  } catch {
    return directory;
  }
}
function readExtensionManifest(directory: string, builtIn: boolean, warn: (warning: ExtensionProblem) => void) {
  const file = path.join(directory, 'extension.yaml');
  const source = readFileSync(file, 'utf8');
  const document = parseDocument(source, { prettyErrors: false, logLevel: 'silent' });
  const name = document.get('name');
  // Recovery from a syntax error can return a garbled name. Trust it only when `name` is written once and every
  // such error follows its whole value; a duplicate key elsewhere leaves parsing intact.
  const entries = isMap(document.contents) ? document.contents.items.filter(item => String(item.key) === 'name') : [];
  const nameEnd = entries.length === 1 && isNode(entries[0].value) ? entries[0].value.range?.[1] : undefined;
  const intact = nameEnd !== undefined && document.errors.every(error => error.code === 'DUPLICATE_KEY' || error.pos[0] > nameEnd);
  const declaredName = intact && typeof name === 'string' ? name.trim() || undefined : undefined;
  for (const warning of document.warnings) {
    warn({ code: 'EXTENSION_MANIFEST_WARNING', message: warning.message, file,
      extension: typeof name === 'string' ? name.trim() : undefined, location: sourceLocation(source, warning.pos[0]) });
  }
  try {
    if (document.errors.length) {
      const error = document.errors[0];
      throw Object.assign(error, { location: sourceLocation(source, error.pos[0]) });
    }
    const manifest = schema.parse(document.toJS());
    if (!builtIn && !isExtensionConfigKey(manifest.name)) {
      throw new IdentityConflict(`Extension ${cliLiteral(manifest.name)} conflicts with reserved configuration prefix ${cliLiteral(manifest.name.split('.')[0])}.`, manifest.name);
    }
    if (manifest.name.includes('.')) throw new Error(`Extension name ${cliLiteral(manifest.name)} must not contain a dot.`);
    return { ...manifest, kind: builtIn ? 'builtin' as const : 'project' as const };
  } catch (cause) {
    throw Object.assign(cause as Error, { declaredName });
  }
}

/** Preserve the requested installation identity before following directory links. */
function builtInNames(root: string, requested: string, directory: string) {
  const direct = builtInExtensions.find(name => path.relative(extensionDirectory(root, name), requested) === '');
  if (direct) return [direct];
  return builtInExtensions.filter(name => realDirectory(extensionDirectory(root, name)) === directory);
}

// Invalid siblings are diagnosed by config validation. Keep original YAML indices
// when the effective configuration has filtered them out.
export const extensionPositions = Symbol('extensionPositions');
type ExtensionConfig = { extensions?: readonly string[]; [extensionPositions]?: number[] };

/** Determine ownership across the whole set before any guidance or values are delivered. */
export function discoverExtensions(root: string, config: ExtensionConfig | null) {
  const refs = config?.extensions ?? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.extensions;
  const references = new Map<string, string[]>();
  const namespaces = new Set<string>();
  const errors: ExtensionProblem[] = [];
  const warnings: ExtensionProblem[] = [];
  const manifests = new Map<string, ReturnType<typeof readExtensionManifest>>();
  const readDirectories = new Set<string>();
  for (const [index, ref] of refs.entries()) {
    const requested = extensionDirectory(root, ref);
    const directory = realDirectory(requested);
    const expected = builtInNames(root, requested, directory);
    const file = path.join(directory, 'extension.yaml');
    const position = `extensions[${config?.[extensionPositions]?.[index] ?? index}] (${ref}: ${file})`;
    try {
      const manifest = manifests.get(directory) ?? readExtensionManifest(directory, expected.length > 0, warning => {
        if (!readDirectories.has(directory)) warnings.push({ ...warning, ref });
      });
      // A mismatched reference still counts toward duplicates, but cannot own configuration.
      const positions = references.get(manifest.name);
      if (positions) positions.push(position);
      else references.set(manifest.name, [position]);

      const mismatch = expected.find(name => name !== manifest.name);
      if (mismatch) {
        throw new IdentityConflict(`The built-in extension name must be ${cliLiteral(mismatch)}, not ${cliLiteral(manifest.name)}.`, manifest.name);
      }
      manifests.set(directory, manifest);
      namespaces.add(manifest.name);
    } catch (cause) {
      const error = cause as NodeJS.ErrnoException & { location?: ExtensionProblem['location']; declaredName?: string };
      errors.push({
        code: cause instanceof IdentityConflict ? 'EXTENSION_IDENTITY_CONFLICT' : 'EXTENSION_MANIFEST_INVALID',
        message: cause instanceof IdentityConflict ? cause.message
          : `Cannot read the manifest at ${cliLiteral(file)} for extension ${cliLiteral(ref)} (${cliLiteral(error.message)}).`,
        ref, file, location: error.location, declaredName: error.declaredName,
        missingBuiltIn: error.code === 'ENOENT' && expected.length > 0,
        ...(cause instanceof IdentityConflict && { extension: cause.extension }),
      });
    } finally {
      readDirectories.add(directory);
    }
  }
  for (const [name, positions] of references) {
    if (positions.length === 1) continue;
    errors.push({ code: 'EXTENSION_IDENTITY_CONFLICT', message: `Duplicate extension ${cliLiteral(name)} at ${positions.map(cliLiteral).join(', ')}.`, extension: name, references: positions });
    namespaces.delete(name);
  }
  const conflicts = new Set(errors.flatMap(issue => issue.code === 'EXTENSION_IDENTITY_CONFLICT' && issue.extension ? [issue.extension] : []));
  return { extensions: refs, manifests, namespaces, errors, warnings, conflicts };
}
