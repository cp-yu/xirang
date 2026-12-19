import { insertHookInstructions } from '../hooks/registry.js';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileYaml } from '../model/frontmatter.js';

export const GUIDANCE_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'guidance');

export function readGuidanceSource(relativePath: string, root = GUIDANCE_DIR) {
  const sourcePath = path.resolve(root, relativePath);
  const relative = path.relative(root, sourcePath);
  if (!relative || relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error(`Guidance source is outside its directory: ${sourcePath}`);
  }
  try {
    const source = readFileSync(sourcePath, 'utf8');
    const match = /^---\r?\n([\s\S]*?)^---\r?\n/m.exec(source);
    if (!match || match.index !== 0) throw new Error('Missing YAML frontmatter');
    // The last newline delimits the source file, not the delivered body.
    const body = source.slice(match[0].length).replace(/\r?\n$/, '');
    return { sourcePath, frontmatter: readFileYaml(match[1], sourcePath, source, source.indexOf('\n') + 1) as unknown, body };
  } catch (error) {
    throw new Error(`Cannot read guidance source '${sourcePath}': ${error instanceof Error ? error.message : String(error)}`, { cause: error });
  }
}

type GuidanceBody = { body: string; sourcePath: string };
type PlaceholderManifest = Readonly<Record<string, (sourcePath: string) => string | GuidanceBody>>;

export function assembleGuidance(source: GuidanceBody & { hookFile?: string }, manifest: PlaceholderManifest, used?: Set<string>): string {
  function expand({ body, sourcePath }: GuidanceBody, active: readonly string[]): string {
    return body.replace(/^[\t ]*\{\{([A-Za-z0-9_-]+)\}\}[\t ]*$/gm, (whole, name: string) => {
      if (!Object.hasOwn(manifest, name)) throw new Error(`Unknown guidance placeholder '${name}' in '${sourcePath}'`);
      if (active.includes(name)) throw new Error(`Cyclic guidance placeholder '${name}' in '${sourcePath}'`);
      used?.add(name);
      const replacement = manifest[name](sourcePath);
      const content = expand(typeof replacement === 'string' ? { body: replacement, sourcePath } : replacement, [...active, name]);
      return whole.slice(0, whole.indexOf('{{')) + content;
    });
  }
  const file = source.hookFile ?? path.relative(GUIDANCE_DIR, source.sourcePath).split(path.sep).join('/');
  return expand({ ...source, body: insertHookInstructions(file, source.body) }, []);
}
