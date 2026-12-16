import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { impactArchitecture } from '../../dist/commands/arch/impact.js';

function list(key, values) {
  return `${key}:\n${values.map(item => `  - ${item}\n`).join('')}`;
}

function elementUnit(identity, kind, parent) {
  return `---\nentity: element-declaration\nidentity: ${identity}\nkind: ${kind}\nparent: ${parent === null ? 'null' : parent}\ntitle: ${JSON.stringify(identity)}\ndefinition: ${JSON.stringify(`Definition of ${identity}.`)}\n---\n`;
}

async function writeLeafModel(root) {
  const modelRoot = path.join(root, '.xirang', 'model');
  await Promise.all(['metamodel', 'elements', 'relationships', 'views'].map(partition =>
    fs.mkdir(path.join(modelRoot, partition), { recursive: true })));
  await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), 'schema: semantic-model\n');
  await fs.writeFile(path.join(modelRoot, 'metamodel', 'project.md'),
    `---\nentity: element-kind\nidentity: project\ncontract: optional\nroot: true\n${list('children', ['capability'])}---\n`, 'utf8');
  await fs.writeFile(path.join(modelRoot, 'metamodel', 'capability.md'),
    `---\nentity: element-kind\nidentity: capability\ncontract: optional\n${list('parents', ['project'])}children: []\n---\n`, 'utf8');
  await fs.writeFile(path.join(modelRoot, 'elements', 'project.root.md'),
    elementUnit('project.root', 'project', null), 'utf8');
  await fs.writeFile(path.join(modelRoot, 'elements', 'leaf.md'),
    elementUnit('leaf', 'capability', 'project.root'), 'utf8');
}

const root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-impact-leaf-'));
try {
  await writeLeafModel(root);
  const result = await impactArchitecture(root, ['leaf'], { depth: Number.MAX_SAFE_INTEGER });
  if (result.refinementContext.some(context => context.direction === 'descendant')) {
    throw new Error('leaf impact returned descendant context');
  }
} finally {
  await fs.rm(root, { recursive: true, force: true });
}
