import fs from 'node:fs';
import path from 'node:path';
import { getSystemErrorMessage } from 'node:util';
import { cliLiteral } from '../../utils/cli-text.js';
import { visibleFilename } from './paths.js';
import { serializeSemanticModel } from './serializer.js';
import { PARTITIONS, type SemanticModel } from './types.js';

export function outsideProject(root: string, directory: string, paths: path.PlatformPath = path): boolean {
  const relative = paths.relative(root, directory);
  return paths.isAbsolute(relative) || relative === '..' || relative.startsWith(`..${paths.sep}`);
}

export function exportFailureReason(error: unknown, directory: string): string {
  const issue = error as NodeJS.ErrnoException;
  if (!issue.code || !issue.errno || issue.errno >= 0) return issue.message;
  const location = issue.path && issue.path !== directory ? ` at ${cliLiteral(issue.path)}` : '';
  return `${getSystemErrorMessage(issue.errno)}${location} (${cliLiteral(issue.code)})`;
}

function destination(root: string, directory: string) {
  let ancestor = directory;
  const missing: string[] = [];
  while (!fs.lstatSync(ancestor, { throwIfNoEntry: false })) {
    const parent = path.dirname(ancestor);
    if (parent === ancestor) throw new Error('the filesystem root is unavailable');
    missing.unshift(path.basename(ancestor));
    ancestor = parent;
  }
  // Resolve the existing prefix once, then write through that path, not a caller's symlink.
  const base = fs.realpathSync.native(ancestor);
  if (!outsideProject(fs.realpathSync.native(root), path.join(base, ...missing))) {
    throw new Error('the directory must be outside the project');
  }
  if (!fs.statSync(base).isDirectory()) throw new Error(ancestor === directory ? 'the path is not a directory' : `${cliLiteral(ancestor)} is not a directory`);
  if (!missing.length && fs.readdirSync(base).length) throw new Error('the directory is not empty');
  return { ancestor, base, missing };
}

/** Only undo our own exclusive creations, never a pre-existing directory or a replacement. */
export function exportSemanticModel(root: string, directory: string, model: SemanticModel): void {
  const { ancestor, base, missing } = destination(root, directory);
  const files = serializeSemanticModel(model);
  const names = new Set<string>();
  let nextAlias = 0;
  const created: { name: string; stat?: fs.BigIntStats }[] = [];
  // Log the path before any further I/O. If stat fails, report it rather than deleting blindly.
  const remember = (name: string, fd?: number) => {
    const entry: (typeof created)[number] = { name };
    created.push(entry);
    entry.stat = fd === undefined ? fs.lstatSync(name, { bigint: true }) : fs.fstatSync(fd, { bigint: true });
  };
  const mkdir = (name: string) => {
    fs.mkdirSync(name);
    remember(name);
    return name;
  };
  try {
    const output = missing.reduce((parent, part) => mkdir(path.join(parent, part)), base);
    // Check the existing prefix again after creating missing directories. This is
    // a consistency check, not a lock against concurrent directory replacement.
    if (fs.realpathSync.native(ancestor) !== base) throw new Error('the export path changed');
    for (const partition of PARTITIONS) mkdir(path.join(output, partition));
    for (const [relative, content] of files) {
      // The serializer uses identity-based keys. Keep those names where portable, but
      // never let component limits, device names or case folding drop a semantic unit.
      const key = relative.toLowerCase();
      const file = visibleFilename(path.basename(relative));
      const fallback = file.length > 255 || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])\./i.test(file) || names.has(key);
      const name = path.join(output, path.dirname(relative), fallback ? `%${++nextAlias}${path.extname(file)}` : file);
      names.add(key);
      const fd = fs.openSync(name, 'wx');
      try {
        remember(name, fd);
        fs.writeFileSync(fd, content);
      } finally {
        fs.closeSync(fd);
      }
    }
  } catch (error) {
    const remaining: string[] = [];
    for (const { name, stat } of created.reverse()) {
      try {
        const current = fs.lstatSync(name, { bigint: true, throwIfNoEntry: false });
        if (!current) continue;
        if (!stat || current.dev !== stat.dev || current.ino !== stat.ino) remaining.push(name);
        else if (stat.isDirectory()) fs.rmdirSync(name);
        else fs.unlinkSync(name);
      } catch {
        remaining.push(name);
      }
    }
    if (remaining.length) throw new Error(`${exportFailureReason(error, directory)}; cannot clean up ${remaining.map(cliLiteral).join(', ')}`);
    throw error;
  }
}
