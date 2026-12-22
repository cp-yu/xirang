import { describe, expect, it } from 'vitest';
import { parseSemanticModel, readModelTree } from '../../../src/core/model/parser.js';
import { createModelRoot } from './fixtures.js';

const ROOT_KIND = [
  '---',
  'entity: element-kind',
  'identity: project',
  'contract: optional',
  'root: true',
  '---',
  '',
  'The single root of the project.',
  '',
].join('\n');

const CAPABILITY = [
  '---',
  'entity: element-declaration',
  'identity: cap.reader',
  'kind: capability',
  'parent: domain.architecture',
  'title: Reader',
  'definition: Reads source modules and defines the reader boundary.',
  '---',
  '',
  '## Contract',
  '',
  '### Section: Parses units',
  '',
  'The reader SHALL parse every unit.',
  '',
  '#### Valid unit',
  '',
  '- WHEN a unit is valid',
  '- THEN it is parsed',
  '',
  '#### Invalid unit',
  '',
  '- THEN a diagnostic is produced',
  '',
  '### Section: Builds an index',
  '',
  'The reader SHALL index identities.',
  '',
].join('\n');

const RELATIONSHIPS = [
  'relationships:',
  '  - source: cap.reader',
  '    kind: invokes',
  '    target: cap.writer',
  '  - source: cap.writer',
  '    kind: invokes',
  '    target: cap.reader',
  '',
].join('\n');

describe('parseSemanticModel', () => {
  it('parses all three partitions', async () => {
    const root = await createModelRoot({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/invokes.md': '---\nentity: relationship-kind\nidentity: invokes\nsourceKinds:\n  - capability\n---\n\nCall edges.\n',
      'elements/cap.reader.md': CAPABILITY,
      'relationships/invokes.yaml': RELATIONSHIPS,
    });

    const parsed = await parseSemanticModel(root);
    expect(parsed.diagnostics).toEqual([]);
    expect(parsed.model.elementKinds).toEqual([
      { identity: 'project', contract: 'optional', root: true, body: 'The single root of the project.' },
    ]);
    expect(parsed.model.relationshipKinds).toEqual([
      { identity: 'invokes', sourceKinds: ['capability'], body: 'Call edges.' },
    ]);
    expect(parsed.model.relationships).toEqual([
      { source: 'cap.reader', kind: 'invokes', target: 'cap.writer' },
      { source: 'cap.writer', kind: 'invokes', target: 'cap.reader' },
    ]);
  });

  it('ignores dotfiles in partitions so VCS placeholders never break parsing', async () => {
    const root = await createModelRoot({
      'metamodel/project.md': ROOT_KIND,
      'elements/cap.reader.md': CAPABILITY,
      'elements/.gitkeep': '',
      'relationships/.DS_Store': '\u0000\u0000',
    });

    const parsed = await parseSemanticModel(root);
    expect(parsed.diagnostics).toEqual([]);
    expect(parsed.model.relationships).toEqual([]);
  });

  it('loads legacy title as user metadata without interpreting it or modifying the file', async () => {
    const file = 'elements/cap.reader.md';
    const source = CAPABILITY.replace('title: Reader', 'title: {name: Legacy Reader} # retained');
    const root = await createModelRoot({ [file]: source });
    const parsed = await parseSemanticModel(root);
    expect(parsed.diagnostics).toEqual([]);
    expect(parsed.model.elements[0].declaration).not.toHaveProperty('title');
    expect((await readModelTree(root)).get(file)).toEqual(Buffer.from(source));
  });

  it('reads examples as plain Section body and preserves Section order', async () => {
    const root = await createModelRoot({ 'elements/cap.reader.md': CAPABILITY });
    const [element] = (await parseSemanticModel(root)).model.elements;

    expect(element.declaration).toEqual({
      identity: 'cap.reader',
      kind: 'capability',
      parent: 'domain.architecture',
      definition: 'Reads source modules and defines the reader boundary.',
    });
    expect(element.sections.map(item => item.name)).toEqual(['Parses units', 'Builds an index']);
    expect(element.sections[0]).toEqual({
      name: 'Parses units',
      body: 'The reader SHALL parse every unit.\n\n#### Valid unit\n\n- WHEN a unit is valid\n- THEN it is parsed\n\n#### Invalid unit\n\n- THEN a diagnostic is produced',
    });
    expect(element.sections[0]).not.toHaveProperty('acceptanceCases');
  });

  it.each(['#### Acceptance Case: Old style', '#### Acceptance Case:', '#### Acceptance Case: Twice\n\ntext\n\n#### Acceptance Case: Twice'])(
    'keeps the former Acceptance Case marker %j as ordinary Section text without diagnostics', async marker => {
      const unit = CAPABILITY.slice(0, CAPABILITY.indexOf('#### Valid unit')) + marker + '\n\nOutcome text.\n';
      const root = await createModelRoot({ 'elements/cap.reader.md': unit });
      const parsed = await parseSemanticModel(root);
      expect(parsed.diagnostics.map(item => item.code)).not.toContainEqual(expect.stringMatching(/ACCEPTANCE_CASE/));
      expect(parsed.model.elements[0].sections).toEqual([{
        name: 'Parses units', body: `The reader SHALL parse every unit.\n\n${marker}\n\nOutcome text.`,
      }]);
    });

  it('treats a missing or null parent as the Project Root', async () => {
    const root = await createModelRoot({
      'elements/a.md': '---\nentity: element-declaration\nidentity: a\nkind: project\ntitle: A\ndefinition: Project A.\n---\n',
      'elements/b.md': '---\nentity: element-declaration\nidentity: b\nkind: project\nparent: null\ntitle: B\ndefinition: Project B.\n---\n',
    });
    const parents = (await parseSemanticModel(root)).model.elements.map(item => item.declaration.parent);
    expect(parents).toEqual([null, null]);
  });

  it('rejects legacy summary and an empty definition explicitly', async () => {
    const root = await createModelRoot({
      'elements/legacy.md': '---\nentity: element-declaration\nidentity: legacy\nkind: project\ntitle: Legacy\nsummary: Old text\n---\n',
      'elements/both.md': '---\nentity: element-declaration\nidentity: both\nkind: project\ntitle: Both\ndefinition: Current text\nsummary: Old text\n---\n',
      'elements/empty.md': '---\nentity: element-declaration\nidentity: empty\nkind: project\ntitle: Empty\ndefinition: "  "\n---\n',
    });

    const diagnostics = (await parseSemanticModel(root)).diagnostics;
    expect(diagnostics.filter(item => item.code === 'ELEMENT_SUMMARY_RETIRED')).toHaveLength(2);
    expect(diagnostics.filter(item => item.code === 'ELEMENT_DEFINITION_MISSING')).toHaveLength(2);
    expect(diagnostics.find(item => item.identity === 'legacy')?.suggestion).toBe('Use `definition` instead.');
  });

  it('parses a single relationships container holding many entries', async () => {
    const root = await createModelRoot({ 'relationships/all.yaml': RELATIONSHIPS });
    expect((await parseSemanticModel(root)).model.relationships).toHaveLength(2);
  });

  it('determines entity type from the entry, not from the partition', async () => {
    const root = await createModelRoot({ 'elements/project.md': ROOT_KIND });
    const parsed = await parseSemanticModel(root);

    expect(parsed.diagnostics).toEqual([{
      level: 'warning',
      code: 'UNIT_PARTITION_MISMATCH',
      entity: 'element-kind',
      path: 'elements/project.md',
      message: 'Unit `project` of type `element-kind` is stored in `elements` instead of `metamodel`.',
      identity: 'project',
    }]);
    expect(parsed.model.elementKinds.map(item => item.identity)).toEqual(['project']);
    expect(parsed.index.organizationWarnings()).toEqual([
      { identity: 'project', declared: 'element-kind', partition: 'elements', path: 'elements/project.md' },
    ]);
  });

  it('ignores file names when resolving identities', async () => {
    const root = await createModelRoot({ 'elements/completely-unrelated-name.md': CAPABILITY });
    const parsed = await parseSemanticModel(root);
    expect(parsed.model.elements[0].declaration.identity).toBe('cap.reader');
    expect(parsed.index.moduleOf('element-declaration', 'cap.reader')?.path).toBe('elements/completely-unrelated-name.md');
  });

  it('accepts an element sharing its identity with an element kind', async () => {
    const root = await createModelRoot({
      'metamodel/project.md': '---\nentity: element-kind\nidentity: project\ncontract: optional\nroot: true\n---\n',
      'metamodel/implementation.md': '---\nentity: element-kind\nidentity: implementation\ncontract: optional\n---\n',
      'elements/project.root.md': '---\nentity: element-declaration\nidentity: project.root\nkind: project\nparent: null\ntitle: Root\ndefinition: Root project definition.\n---\n',
      'elements/implementation.md': '---\nentity: element-declaration\nidentity: implementation\nkind: implementation\nparent: project.root\ntitle: Implementation\ndefinition: Implementation axis definition.\n---\n',
    });
    const parsed = await parseSemanticModel(root);
    expect(parsed.diagnostics).toEqual([]);
    expect(parsed.model.elements.map(item => item.declaration.identity)).toEqual(['implementation', 'project.root']);
    expect(parsed.model.elementKinds.map(item => item.identity)).toEqual(['implementation', 'project']);
  });

  it('rejects contract content outside the Sections section', async () => {
    const head = '---\nentity: element-declaration\nidentity: a\nkind: capability\ntitle: A\ndefinition: Capability A.\n---\n';
    for (const body of [
      '\n## Contract\n\n### Section: R\n\nBody.\n\n## Notes\n\nTrailing.\n',
      '\n## Purpose\n\nWhy it exists.\n\n## Contract\n\n### Section: R\n\nBody.\n',
      '\nLoose prose without any section.\n',
    ]) {
      const parsed = await parseSemanticModel(await createModelRoot({ 'elements/a.md': head + body }));
      expect(parsed.diagnostics.map(item => item.code)).toEqual(['ELEMENT_CONTRACT_CONTENT_UNSUPPORTED']);
    }
  });

  it('reports an element kind that declares no contract', async () => {
    const root = await createModelRoot({ 'metamodel/k.md': '---\nentity: element-kind\nidentity: k\n---\n' });
    const parsed = await parseSemanticModel(root);
    expect(parsed.diagnostics.map(item => item.code)).toEqual(['ELEMENT_KIND_CONTRACT_MISSING']);
  });

  it('reports malformed units without aborting the parse', async () => {
    const root = await createModelRoot({
      'elements/broken.md': '---\nentity: element-declaration\nidentity: broken\n',
      'metamodel/unknown.md': '---\nentity: nonsense\nidentity: x\n---\n',
      'relationships/broken.yaml': 'relationships:\n  - source: a\n    kind: uses\n',
      'metamodel/project.md': ROOT_KIND,
    });
    const parsed = await parseSemanticModel(root);
    expect(parsed.diagnostics.map(item => item.code).sort()).toEqual([
      'UNIT_ENTITY_UNKNOWN', 'UNIT_FRONTMATTER_MALFORMED', 'UNIT_MALFORMED',
    ]);
    expect(parsed.model.elementKinds).toHaveLength(1);
  });

  it('returns an empty model when the root does not exist', async () => {
    const parsed = await parseSemanticModel('/nonexistent/model/root');
    expect(parsed.model).toEqual({ elementKinds: [], relationshipKinds: [], elements: [], relationships: [] });
    expect(parsed.diagnostics).toEqual([]);
  });
});