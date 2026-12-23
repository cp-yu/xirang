import { promises as fs } from 'node:fs';
import path from 'node:path';
import { projectConfigPath } from '../../src/core/project-config-path.js';
import { PARTITIONS } from '../../src/core/model/types.js';

export interface ElementFixture {
  identity: string;
  kind?: string;
  parent?: string | null;
  title?: string;
  definition?: string;
  sections?: string;
  /** Override the unit filename when identities would collide on case-insensitive filesystems. */
  fileName?: string;
}

export interface ElementKindFixture {
  identity: string;
  contract?: 'required' | 'optional';
  root?: boolean;
  parents?: string[];
  children?: string[];
  body?: string;
}

export interface ModelFixture {
  elementKinds?: ElementKindFixture[];
  relationshipKinds?: Array<{ identity: string; sourceKinds?: string[]; targetKinds?: string[]; body?: string }>;
  elements?: ElementFixture[];
  relationships?: Array<{ source: string; kind: string; target: string }>;
}

function list(key: string, values?: string[]): string {
  if (values === undefined) return '';
  if (values.length === 0) return `${key}: []\n`;
  return `${key}:\n${values.map(item => `  - ${item}\n`).join('')}`;
}

export function elementKindUnit(kind: ElementKindFixture): string {
  const content = `---\nentity: element-kind\nidentity: ${kind.identity}\ncontract: ${kind.contract ?? 'optional'}\n`
    + (kind.root ? 'root: true\n' : '')
    + list('parents', kind.parents)
    + list('children', kind.children)
    + `---\n${kind.body ?? ''}`;
  return content.endsWith('\n') ? content : `${content}\n`;
}

function renderElement(element: ElementFixture, mode: 'model' | 'locator' | 'ADDED' | 'MODIFIED'): string {
  const operation = mode === 'ADDED' || mode === 'MODIFIED' ? `operation: ${mode}\n` : '';
  const declaration = mode === 'locator' ? '' : `kind: ${element.kind ?? 'capability'}\n`
    + `parent: ${element.parent === undefined ? 'root' : element.parent === null ? 'null' : element.parent}\n`
    + (mode === 'model' ? `title: ${JSON.stringify(element.title ?? element.identity)}\n` : '')
    + `definition: ${JSON.stringify(element.definition ?? `Definition of ${element.identity}.`)}\n`;
  const header = `---\n${operation}entity: element-declaration\nidentity: ${element.identity}\n${declaration}---\n`;
  return element.sections ? `${header}\n${element.sections}\n` : header;
}

export function elementUnit(element: ElementFixture): string {
  return renderElement(element, 'model');
}

export function deltaElementUnit(element: ElementFixture, operation?: 'ADDED' | 'MODIFIED'): string {
  return renderElement(element, operation ?? 'locator');
}

/** Writes a three-partition Semantic Model below `root` (a model root, not the project root). */
export async function writeModel(root: string, fixture: ModelFixture): Promise<void> {
  for (const partition of PARTITIONS) await fs.mkdir(path.join(root, partition), { recursive: true });
  for (const kind of fixture.elementKinds ?? []) {
    await fs.writeFile(path.join(root, 'metamodel', `${kind.identity}.md`), elementKindUnit(kind), 'utf8');
  }
  for (const kind of fixture.relationshipKinds ?? []) {
    const content = `---\nentity: relationship-kind\nidentity: ${kind.identity}\n`
      + list('sourceKinds', kind.sourceKinds) + list('targetKinds', kind.targetKinds) + `---\n${kind.body ?? ''}`;
    await fs.writeFile(
      path.join(root, 'metamodel', `${kind.identity}.md`),
      content.endsWith('\n') ? content : `${content}\n`,
      'utf8',
    );
  }
  for (const element of fixture.elements ?? []) {
    await fs.writeFile(path.join(root, 'elements', `${element.fileName ?? element.identity}.md`), elementUnit(element), 'utf8');
  }
  const byKind = new Map<string, string[]>();
  for (const relationship of fixture.relationships ?? []) {
    byKind.set(relationship.kind, [
      ...(byKind.get(relationship.kind) ?? []),
      `  - source: ${relationship.source}\n    kind: ${relationship.kind}\n    target: ${relationship.target}\n`,
    ]);
  }
  for (const [kind, entries] of byKind) {
    await fs.writeFile(path.join(root, 'relationships', `${kind}.yaml`), `relationships:\n${entries.join('')}`, 'utf8');
  }
}

/** The canonical minimal model: one root kind, one Project Root. */
export function minimalModel(overrides: ModelFixture = {}): ModelFixture {
  return {
    elementKinds: [
      { identity: 'project', root: true },
      { identity: 'domain' },
      { identity: 'capability' },
      ...(overrides.elementKinds ?? []),
    ],
    elements: [
      { identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Project root definition.' },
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
