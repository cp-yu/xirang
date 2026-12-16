import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { discoverExtensions } from './manifest.js';
import { assertHookName, hookPoints } from './registry.js';
import { readProjectConfig, type ProjectConfig } from '../project-config.js';

export interface HookSection { source: string; content: string }
type HookConfig = Pick<ProjectConfig, 'extensions' | 'hooks'> | null;

async function scanHooks(root: string, only: string | undefined, config: HookConfig, onError: (error: Error) => void) {
  if (only !== undefined) assertHookName(only);
  const points = hookPoints.filter(p => only === undefined || p.name === only);
  const sections = new Map(points.map(p => [p.name, [] as HookSection[]]));
  const { extensions, manifests, namespaces, errors } = discoverExtensions(root, config);
  for (const error of errors) {
    onError(new Error(`${error.message}${only ? ' for hook ' + only : ''}. Inform the user.`, { cause: error }));
  }
  // Loading fails above on discovery errors. A workspace check still inspects
  // each distinct directory, including both sides of an identity conflict.
  for (const [directory, ext] of manifests) {
    for (const [name, file] of Object.entries(ext.hooks)) {
      const report = (error: unknown) => {
        const filename = path.join(directory, 'extension.yaml');
        onError(new Error(`Cannot read extension ${ext.name} for hook ${only ?? name} (${filename}): ${(error as Error).message}. Inform the user.`, { cause: error }));
      };
      try { assertHookName(name); } catch (error) { report(error); }
      if (only !== undefined && name !== only) continue;
      try {
        const content = await readFile(path.resolve(directory, file), 'utf8');
        if (namespaces.has(ext.name) && content.trim()) sections.get(name)?.push({ source: ext.name, content });
      } catch (error) { report(error); }
    }
  }
  for (const [name, dest] of sections) {
    const items = config?.hooks?.[name];
    if (items?.length) dest.push({ source: 'project hooks', content: items.join('\n\n') });
  }
  return { extensions, sections, namespaces };
}
export function loadHooks(root: string, only?: string, config: HookConfig = readProjectConfig(root, { requireCompatibleRules: true })) {
  return scanHooks(root, only, config, error => { throw error; });
}

export async function checkHookWorkspace(root: string, config: HookConfig) {
  const errors: Error[] = [];
  const { namespaces } = await scanHooks(root, undefined, config, error => errors.push(error));
  return { errors, namespaces };
}
export function renderHook(sections: HookSection[]) {
  return sections.map(s => '**Additional guidance from `' + s.source + '`:**\n\n' + s.content).join('\n\n');
}
export async function readOutputHook(root: string, point: 'archive.after' | 'build.after') {
  const sections = (await loadHooks(root, point)).sections.get(point) ?? [];
  return sections.length ? { [point]: renderHook(sections) } : undefined;
}

export function hookOutputText(hooks: Record<string, string> | undefined) {
  return hooks && ['hooks:', ...Object.entries(hooks).map(([name, body]) => name + ':\n' + body)].join('\n');
}
export function describeHooks({ extensions, sections }: Awaited<ReturnType<typeof loadHooks>>) {
  return { extensions, points: hookPoints.map(({ name, guarantee, delivery, location }) => ({ name, guarantee, delivery, location, sources: (sections.get(name) ?? []).map(s => s.source) })) };
}
