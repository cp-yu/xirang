import fs from 'node:fs';
import path from 'node:path';
import { readFileYaml } from '../model/frontmatter.js';

const RELEASE_VERSION = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/;

export function readToolFrontmatter(content: string, file: string) {
  const frontmatter = /^(---\r?\n)([\s\S]*?)\r?\n---\r?\n/.exec(content);
  return frontmatter && readFileYaml(frontmatter[2], file, content, frontmatter[1].length);
}

function managedVersion(content: string, file: string, authors: readonly string[]): string | null {
  try {
    const data = readToolFrontmatter(content, file);
    const { author, generatedBy } = data?.metadata ?? {};
    return author !== undefined && authors.includes(author) && typeof generatedBy === 'string' && RELEASE_VERSION.test(generatedBy) ? generatedBy : null;
  } catch {
    return null;
  }
}

export function generatedSkillVersion(content: string, file: string): string | null {
  return managedVersion(content, file, ['xirang']);
}

/** Previous generator names are evidence only at explicitly retired paths. */
export function hasRetiredArtifactOwnership(content: string, file: string): boolean {
  return managedVersion(content, file, ['xirang', 'opsx', 'openspec']) !== null;
}

export function hasGeneratedSkillOwnership(content: string, file: string): boolean {
  return generatedSkillVersion(content, file) !== null;
}

/** Find the first existing ancestor that is not a real workspace directory. */
export function blockedArtifactParent(projectPath: string, file: string): string | undefined {
  const parent = path.dirname(file);
  const directories = path.relative(projectPath, parent).split(path.sep).filter(Boolean);
  if (directories[0] === '..') return parent;
  let directory = projectPath;
  for (const part of directories) {
    directory = path.join(directory, part);
    try {
      if (!fs.lstatSync(directory).isDirectory()) return directory;
    } catch (error) {
      // An absent branch can be created; all subsequent directories are absent too.
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
      throw error;
    }
  }
  return undefined;
}

export function hasRealArtifactParents(projectPath: string, file: string): boolean {
  return blockedArtifactParent(projectPath, file) === undefined;
}
