import { promises as fs } from 'node:fs';
import path from 'node:path';
import { projectConfigPath } from '../../src/core/project-config-path.js';
import { PARTITIONS } from '../../src/core/model/types.js';

export interface ElementFixture {
  identity: string;
  tags?: string[];
  note?: string;
  parent?: string | null;
  title?: string;
  definition?: string;
  sections?: string;
  /** Override the unit filename when identities would collide on case-insensitive filesystems. */
  fileName?: string;
}

export interface ModelFixture {
  relationshipKinds?: Array<{ identity: string; definition?: string }>;
  elements?: ElementFixture[];
  relationships?: Array<{ source: string; kind: string; target: string }>;
}

function renderElement(element: ElementFixture, mode: 'model' | 'locator' | 'ADDED' | 'MODIFIED'): string {
  const operation = mode === 'ADDED' || mode === 'MODIFIED' ? `operation: ${mode}\n` : '';
  const declaration = mode === 'locator' ? '' : `parent: ${element.parent === undefined ? 'root' : element.parent === null ? 'null' : element.parent}\n`
    + (element.tags === undefined ? '' : `tags: ${JSON.stringify(element.tags)}\n`)
    + (element.note === undefined ? '' : `note: ${JSON.stringify(element.note)}\n`)
    + (mode === 'model' ? `title: ${JSON.stringify(element.title ?? element.identity)}\n` : '')
    + `definition: ${JSON.stringify(element.definition ?? `Definition of ${element.identity}.`)}\n`;
  const header = `---\n${operation}identity: ${element.identity}\n${declaration}---\n`;
  const implicit = mode === 'model' ? '## Contract' : mode === 'ADDED' ? '## ADDED Sections' : '';
  const sections = element.sections ?? (implicit && `${implicit}\n\n### Section: Default\n\nDefault content.`);
  return sections ? `${header}\n${sections}\n` : header;
}

export function elementUnit(element: ElementFixture): string {
  return renderElement(element, 'model');
}

export function deltaElementUnit(element: ElementFixture, operation?: 'ADDED' | 'MODIFIED'): string {
  return renderElement(element, operation ?? 'locator');
}

/** Writes a two-partition Semantic Model below `root` (a model root, not the project root). */
export async function writeModel(root: string, fixture: ModelFixture): Promise<void> {
  for (const partition of PARTITIONS) await fs.mkdir(path.join(root, partition), { recursive: true });
  for (const element of fixture.elements ?? []) {
    await fs.writeFile(path.join(root, 'elements', `${element.fileName ?? element.identity}.md`), elementUnit(element), 'utf8');
  }
  for (const kind of fixture.relationshipKinds ?? []) {
    const entries = (fixture.relationships ?? []).filter(r => r.kind === kind.identity)
      .map(r => `  - source: ${JSON.stringify(r.source)}\n    target: ${JSON.stringify(r.target)}\n`);
    const content = `identity: ${JSON.stringify(kind.identity)}\ndefinition: ${JSON.stringify(kind.definition ?? `Definition of ${kind.identity}.`)}\n`
      + (entries.length ? `relationships:\n${entries.join('')}` : 'relationships: []\n');
    await fs.writeFile(path.join(root, 'relationships', `${kind.identity}.yaml`), content, 'utf8');
  }
}

export function minimalModel(overrides: ModelFixture = {}): ModelFixture {
  return {
    elements: [
      { identity: 'root', parent: null, title: 'Root', definition: 'Project root definition.' },
      ...(overrides.elements ?? []),
    ],
    relationshipKinds: overrides.relationshipKinds,
    relationships: overrides.relationships,
  };
}

/** Writes a Semantic Model in a simulated setup workspace; use writeModel for raw trees. */
export async function writeProjectModel(projectRoot: string, fixture: ModelFixture): Promise<void> {
  await writeModel(path.join(projectRoot, '.xirang', 'model'), fixture);
  const config = projectConfigPath(projectRoot);
  if (!config.present) await fs.writeFile(config.path, 'schema: semantic-model\n', { flag: 'wx' });
}

export async function writeChangeDelta(
  projectRoot: string,
  changeName: string,
  files: Record<string, string>,
): Promise<string> {
  const changeDir = path.join(projectRoot, '.xirang', 'changes', changeName);
  for (const [relative, content] of Object.entries(files)) {
    const target = path.join(changeDir, ...relative.split('/'));
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, content, 'utf8');
  }
  return changeDir;
}
