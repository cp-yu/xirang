import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { readExtensionManifest, extensionDirectory } from './manifest.js';
import { assertHookName, hookPoints } from './registry.js';
import { readProjectConfig, type ProjectConfig } from '../project-config.js';

export interface HookSection { source: string; content: string }
type HookConfig = Pick<ProjectConfig, 'extensions' | 'hooks'> | null;

async function scanHooks(root: string, only: string | undefined, config: HookConfig, onError: (error: Error) => void) {
  if (only !== undefined) assertHookName(only);
  const points = hookPoints.filter(p => only === undefined || p.name === only);
  const sections = new Map(points.map(p => [p.name, [] as HookSection[]]));
  const extensions = config?.extensions ?? ['git'];
  const namespaces = new Set<string>();
  for (const ref of extensions) {
    const directory = extensionDirectory(root, ref);
    const filename = path.join(directory, 'extension.yaml');
    let source = ref;
    const report = (error: unknown, point?: string) => onError(new Error('Cannot read extension ' + source + (point ? ' for hook ' + point : '') + ' (' + filename + '): ' + (error as Error).message + '. Inform the user.', { cause: error }));
    let ext: ReturnType<typeof readExtensionManifest>;
    try {
      ext = readExtensionManifest(root, directory);
      source = ext.name;
      namespaces.add(ext.name);
    } catch (error) {
      report(error, only);
      continue;
    }
    for (const [name, file] of Object.entries(ext.hooks)) {
      try {
        assertHookName(name);
        const dest = sections.get(name);
        if (!dest) continue;
        const content = await readFile(path.resolve(directory, file), 'utf8');
        if (content.trim()) dest.push({ source: ext.name, content });
      } catch (error) {
        report(error, only ?? name);
      }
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
export async function readOutputHook(root: string, point: 'archive.after' | 'apply.after' | 'build.after') {
  const sections = (await loadHooks(root, point)).sections.get(point) ?? [];
  return sections.length ? { [point]: renderHook(sections) } : undefined;
}

export function hookOutputText(hooks: Record<string, string> | undefined) {
  return hooks && ['hooks:', ...Object.entries(hooks).map(([name, body]) => name + ':\n' + body)].join('\n');
}
export function describeHooks({ extensions, sections }: Awaited<ReturnType<typeof loadHooks>>) {
  return { extensions, points: hookPoints.map(({ name, guarantee, delivery, location }) => ({ name, guarantee, delivery, location, sources: (sections.get(name) ?? []).map(s => s.source) })) };
}
