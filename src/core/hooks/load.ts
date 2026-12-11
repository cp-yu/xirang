import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';
import { z } from 'zod';
import { assertHookName, hookPoints } from './registry.js';
import { readProjectConfig, type ProjectConfig } from '../project-config.js';

const manifest = z.object({ name: z.string().trim().min(1), hooks: z.record(z.string(), z.string().trim().min(1)), configNamespace: z.string().trim().min(1).optional() }).strict();
export interface HookSection { source: string; content: string }
type HookConfig = Pick<ProjectConfig, 'extensions' | 'hooks'> | null;

async function scanHooks(root: string, only: string | undefined, config: HookConfig, onError: (error: Error) => void) {
  if (only !== undefined) assertHookName(only);
  const points = hookPoints.filter(p => only === undefined || p.name === only);
  const sections = new Map(points.map(p => [p.name, [] as HookSection[]]));
  const extensions = config?.extensions ?? ['git'];
  for (const ref of extensions) {
    const directory = ref === 'git' ? path.join(root, '.xirang', 'extensions', ref) : path.resolve(root, ref);
    const filename = path.join(directory, 'extension.yaml');
    const report = (error: unknown, point?: string) => onError(new Error('Cannot read extension ' + ref + (point ? ' for hook ' + point : '') + ' (' + filename + '): ' + (error as Error).message + '. Inform the user.', { cause: error }));
    let ext: z.infer<typeof manifest>;
    try {
      ext = manifest.parse(parse(await readFile(filename, 'utf8')));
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
  return { extensions, sections };
}
export function loadHooks(root: string, only?: string, config: HookConfig = readProjectConfig(root)) {
  return scanHooks(root, only, config, error => { throw error; });
}

export async function checkHookErrors(root: string, config: HookConfig) {
  const errors: Error[] = [];
  await scanHooks(root, undefined, config, error => errors.push(error));
  return errors;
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
  return { extensions, points: hookPoints.map(point => ({ ...point, sources: (sections.get(point.name) ?? []).map(s => s.source) })) };
}
