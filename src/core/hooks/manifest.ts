import path from 'node:path';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { z } from 'zod';
import { isExtensionConfigKey } from '../project-config.js';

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
export function extensionNamespaces(root: string, refs: readonly string[]): Set<string> {
  const result = new Set<string>();
  for (const ref of refs) {
    try {
      const { name } = readExtensionManifest(root, extensionDirectory(root, ref));
      result.add(name);
    } catch { /* Extension validation reports unreadable manifests independently. */ }
  }
  return result;
}
