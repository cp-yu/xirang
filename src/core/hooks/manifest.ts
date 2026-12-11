import path from 'node:path';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { z } from 'zod';

const schema = z.strictObject({
  name: z.string().trim().min(1),
  hooks: z.record(z.string(), z.string().trim().min(1)),
  configNamespace: z.string().trim().min(1).optional(),
});
export function extensionDirectory(root: string, ref: string) {
  return ref === 'git' ? path.join(root, '.xirang', 'extensions', ref) : path.resolve(root, ref);
}
export function readExtensionManifest(directory: string) {
  return schema.parse(parse(readFileSync(path.join(directory, 'extension.yaml'), 'utf8')));
}
export function extensionNamespaces(root: string, refs: readonly string[]): Map<string, string> {
  const result = new Map<string, string>();
  for (const ref of refs) {
    try {
      const { name, configNamespace } = readExtensionManifest(extensionDirectory(root, ref));
      if (configNamespace) result.set(configNamespace, name);
    } catch { /* Extension validation reports unreadable manifests independently. */ }
  }
  return result;
}
