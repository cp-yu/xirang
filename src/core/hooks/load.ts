import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';
import { z } from 'zod';
import { assertHookName, hookPoints } from './registry.js';
import { readProjectConfig } from '../project-config.js';

const manifest = z.object({ name: z.string().trim().min(1), hooks: z.record(z.string(), z.string().trim().min(1)), configNamespace: z.string().trim().min(1).optional() }).strict();
export interface HookSection { source: string; content: string }
export async function loadHooks(root: string, only?: string) {
  if (only !== undefined) assertHookName(only);
  const points = hookPoints.filter(p => only === undefined || p.name === only);
  const sections = new Map(points.map(p => [p.name, [] as HookSection[]]));
  const config = readProjectConfig(root);
  const extensions = config?.extensions ?? ['git'];
  for (const ref of extensions) {
    const directory = ref === 'git' ? path.join(root, '.xirang', 'extensions', ref) : path.resolve(root, ref);
    const filename = path.join(directory, 'extension.yaml');
    try {
      const ext = manifest.parse(parse(await readFile(filename, 'utf8')));
      for (const [name, file] of Object.entries(ext.hooks)) {
        assertHookName(name);
        const dest = sections.get(name);
        if (!dest) continue;
        const content = await readFile(path.resolve(directory, file), 'utf8');
        if (content.trim()) dest.push({ source: ext.name, content });
      }
    } catch (error) { throw new Error('Cannot read extension ' + ref + ' (' + filename + '): ' + (error as Error).message); }
  }
  for (const [name, dest] of sections) {
    const items = config?.hooks?.[name];
    if (items?.length) dest.push({ source: 'project hooks', content: items.join('\n\n') });
  }
  return { extensions, sections };
}
export function renderHook(sections: HookSection[]) {
  return sections.map(s => '**Additional guidance from `' + s.source + '`:**\n\n' + s.content).join('\n\n');
}
export function describeHooks({ extensions, sections }: Awaited<ReturnType<typeof loadHooks>>) {
  return { extensions, points: hookPoints.map(point => ({ ...point, sources: (sections.get(point.name) ?? []).map(s => s.source) })) };
}
