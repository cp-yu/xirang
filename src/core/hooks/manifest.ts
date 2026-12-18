import path from 'node:path';
import { readFileSync, realpathSync } from 'node:fs';
import { parse } from 'yaml';
import { z } from 'zod';
import { isExtensionConfigKey, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS } from '../project-config-schema.js';

const schema = z.strictObject({
  name: z.string().trim().min(1),
  hooks: z.record(z.string(), z.string().trim().min(1)),
});

export type ExtensionProblemCode =
  'EXTENSION_MANIFEST_INVALID' | 'EXTENSION_HOOK_UNKNOWN' | 'EXTENSION_KNOWLEDGE_UNREADABLE' | 'EXTENSION_IDENTITY_CONFLICT';

/** One independently reportable extension problem; `message` states the reason with its positions and paths. */
export interface ExtensionProblem {
  code: ExtensionProblemCode;
  message: string;
  /** Declared extension name, when the declaration could be read. */
  extension?: string;
  /** Configured reference, used when no name is known. */
  ref?: string;
  file?: string;
  point?: string;
  /** Conflicting configuration positions of a repeated identity. */
  references?: string[];
}

/** A declaration whose name conflicts with an identity or configuration root the framework owns. */
class IdentityConflict extends Error {
  constructor(message: string, readonly extension: string) { super(message); }
}

export function extensionDirectory(root: string, ref: string) {
  return ref === 'git' ? path.join(root, '.xirang', 'extensions', ref) : path.resolve(root, ref);
}
/** 身份比较前统一真实路径：macOS /var→/private/var、Windows 短名等别名不得拆分同一目录。 */
function realDirectory(directory: string) {
  try {
    return realpathSync(directory);
  } catch {
    return directory;
  }
}
export function readExtensionManifest(root: string, directory: string) {
  const manifest = schema.parse(parse(readFileSync(path.join(directory, 'extension.yaml'), 'utf8')));
  const builtInGit = isBuiltInExtension(root, directory);
  if (builtInGit && manifest.name !== 'git') {
    throw new IdentityConflict(`Built-in extension name mismatch: expected 'git', found '${manifest.name}'`, manifest.name);
  }
  if (!builtInGit && !isExtensionConfigKey(manifest.name)) {
    throw new IdentityConflict(`Extension '${manifest.name}' conflicts with reserved configuration prefix '${manifest.name.split('.')[0]}'`, manifest.name);
  }
  if (manifest.name.includes('.')) throw new Error(`Extension name '${manifest.name}' must not contain a dot`);
  return manifest;
}

/** Whether a directory is the built-in Git extension, however it is referenced. */
export function isBuiltInExtension(root: string, directory: string) {
  return realDirectory(extensionDirectory(root, 'git')) === realDirectory(directory);
}

// Invalid siblings are diagnosed by config validation. Keep original YAML indices
// when the effective configuration has filtered them out.
export const extensionPositions = Symbol('extensionPositions');
type ExtensionConfig = { extensions?: readonly string[]; [extensionPositions]?: number[] };

/** Determine ownership across the whole set before any knowledge or values are delivered. */
export function discoverExtensions(root: string, config: ExtensionConfig | null) {
  const refs = config?.extensions ?? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.extensions;
  const owners = new Map<string, string[]>();
  const errors: ExtensionProblem[] = [];
  const manifests = new Map<string, z.infer<typeof schema>>();
  for (const [index, ref] of refs.entries()) {
    const directory = realDirectory(extensionDirectory(root, ref));
    const file = path.join(directory, 'extension.yaml');
    const position = `extensions[${config?.[extensionPositions]?.[index] ?? index}] (${ref}: ${file})`;
    try {
      const manifest = manifests.get(directory) ?? readExtensionManifest(root, directory);
      manifests.set(directory, manifest);
      const owner = owners.get(manifest.name);
      if (owner) owner.push(position);
      else owners.set(manifest.name, [position]);
    } catch (cause) {
      errors.push({
        code: cause instanceof IdentityConflict ? 'EXTENSION_IDENTITY_CONFLICT' : 'EXTENSION_MANIFEST_INVALID',
        message: `Cannot read extension ${position}: ${(cause as Error).message}`, ref, file,
        ...(cause instanceof IdentityConflict && { extension: cause.extension }),
      });
    }
  }
  for (const [name, positions] of owners) {
    if (positions.length === 1) continue;
    errors.push({ code: 'EXTENSION_IDENTITY_CONFLICT', message: `Duplicate extension '${name}': ${positions.join(', ')}`, extension: name, references: positions });
    owners.delete(name);
  }
  return { extensions: refs, manifests, namespaces: new Set(owners.keys()), errors };
}
