import path from 'node:path';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { z } from 'zod';
import { isExtensionConfigKey, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS } from '../project-config-schema.js';

const schema = z.strictObject({
  name: z.string().trim().min(1),
  hooks: z.record(z.string(), z.string().trim().min(1)),
});
export function extensionDirectory(root: string, ref: string) {
  return ref === 'git' ? path.join(root, '.xirang', 'extensions', ref) : path.resolve(root, ref);
}
export function readExtensionManifest(root: string, directory: string) {
  const manifest = schema.parse(parse(readFileSync(path.join(directory, 'extension.yaml'), 'utf8')));
  const builtInGit = path.relative(extensionDirectory(root, 'git'), directory) === '';
  if (builtInGit && manifest.name !== 'git') {
    throw new Error(`Built-in extension name mismatch: expected 'git', found '${manifest.name}'`);
  }
  if (!builtInGit && !isExtensionConfigKey(manifest.name)) {
    throw new Error(`Extension '${manifest.name}' conflicts with reserved configuration prefix '${manifest.name.split('.')[0]}'`);
  }
  if (manifest.name.includes('.')) throw new Error(`Extension name '${manifest.name}' must not contain a dot`);
  return manifest;
}

// Invalid siblings are diagnosed by config validation. Keep original YAML indices
// when the effective configuration has filtered them out.
export const extensionPositions = Symbol('extensionPositions');
type ExtensionConfig = { extensions?: readonly string[]; [extensionPositions]?: number[] };

interface Declaration {
  directory: string;
  manifest: z.infer<typeof schema>;
  positions: string[];
}

/** Determine ownership across the whole set before any knowledge or values are delivered. */
export function discoverExtensions(root: string, config: ExtensionConfig | null) {
  const refs = config?.extensions ?? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.extensions;
  const owners = new Map<string, Declaration>();
  const errors: Error[] = [];
  const manifests = new Map<string, z.infer<typeof schema>>();
  for (const [index, ref] of refs.entries()) {
    const directory = extensionDirectory(root, ref);
    const position = `extensions[${config?.[extensionPositions]?.[index] ?? index}] (${ref}: ${path.join(directory, 'extension.yaml')})`;
    try {
      const manifest = manifests.get(directory) ?? readExtensionManifest(root, directory);
      manifests.set(directory, manifest);
      const owner = owners.get(manifest.name);
      if (owner) owner.positions.push(position);
      else owners.set(manifest.name, { directory, manifest, positions: [position] });
    } catch (cause) {
      errors.push(new Error(`Cannot read extension ${position}: ${(cause as Error).message}`, { cause }));
    }
  }
  for (const [name, owner] of owners) {
    if (owner.positions.length === 1) continue;
    errors.push(new Error(`Duplicate extension '${name}': ${owner.positions.join(', ')}`));
    owners.delete(name);
  }
  return { extensions: refs, declarations: [...owners.values()], namespaces: new Set(owners.keys()), errors };
}
