import { describe, expect, it } from 'vitest';
import { parseSemanticModel, readModelTree } from '../../../src/core/model/parser.js';
import { createModelRoot } from './fixtures.js';

const CAPABILITY = [
  '---',
  'identity: cap.reader',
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
  'identity: invokes', 'definition: Call edges.', 'custom: true', 'relationships:',
  '  - source: cap.reader',
  '    target: cap.writer',
  '  - source: cap.writer',
  '    target: cap.reader',
  '',
].join('\n');

describe('parseSemanticModel', () => {
  it('parses both partitions', async () => {
    const root = await createModelRoot({
      'elements/cap.reader.md': CAPABILITY,
      'relationships/invokes.yaml': RELATIONSHIPS,
    });

    const parsed = await parseSemanticModel(root);
    expect(parsed.diagnostics).toEqual([]);
    expect(parsed.model.relationshipKinds).toEqual([{ identity: 'invokes', definition: 'Call edges.' }]);
    expect(parsed.model.relationships).toEqual([
      { source: 'cap.reader', kind: 'invokes', target: 'cap.writer' },
      { source: 'cap.writer', kind: 'invokes', target: 'cap.reader' },
    ]);
  });

  it('ignores dotfiles in partitions so VCS placeholders never break parsing', async () => {
    const root = await createModelRoot({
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
      'elements/a.md': '---\nidentity: a\ntitle: A\ndefinition: Project A.\n---\n',
      'elements/b.md': '---\nidentity: b\nparent: null\ntitle: B\ndefinition: Project B.\n---\n',
    });
    const parents = (await parseSemanticModel(root)).model.elements.map(item => item.declaration.parent);
    expect(parents).toEqual([null, null]);
  });

  it('rejects legacy summary and an empty definition explicitly', async () => {
    const root = await createModelRoot({
      'elements/legacy.md': '---\nidentity: legacy\ntitle: Legacy\nsummary: Old text\n---\n',
      'elements/both.md': '---\nidentity: both\ntitle: Both\ndefinition: Current text\nsummary: Old text\n---\n',
      'elements/empty.md': '---\nidentity: empty\ntitle: Empty\ndefinition: "  "\n---\n',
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

  it('does not reinterpret misplaced or retired units', async () => {
    const root = await createModelRoot({
      'elements/a.md': RELATIONSHIPS, 'relationships/a.yaml': CAPABILITY,
      'metamodel/nested/k.md': CAPABILITY, 'metamodel/.gitkeep': '',
    });
    const parsed = await parseSemanticModel(root, true);
    expect(parsed.diagnostics.map(issue => issue.path).sort()).toEqual([
      'elements/a.md', 'metamodel/nested/k.md', 'relationships/a.yaml',
    ]);
    expect(parsed.model).toEqual({ elements: [], relationships: [], relationshipKinds: [] });
  });

  it.each([
    ['kind: project', 'ELEMENT_KIND_RETIRED'], ['entity: element-declaration', 'ELEMENT_ENTITY_RETIRED'],
    ['tags: [A, a]', 'ELEMENT_TAGS_INVALID'], ['tags: [""]', 'ELEMENT_TAGS_INVALID'],
    ['tags: [true]', 'ELEMENT_TAGS_INVALID'], ['tags: null', 'ELEMENT_TAGS_INVALID'],
    ['note: [one]', 'ELEMENT_NOTE_INVALID'],
  ])('rejects %s at its source', async (field, code) => {
    const source = CAPABILITY.replace('identity:', `${field}\nidentity:`);
    const parsed = await parseSemanticModel(await createModelRoot({ 'elements/test.md': source }));
    expect(parsed.diagnostics).toMatchObject([{ code, line: 2, path: 'elements/test.md' }]);
  });

  it('ignores file names when resolving identities', async () => {
    const root = await createModelRoot({ 'elements/completely-unrelated-name.md': CAPABILITY });
    const parsed = await parseSemanticModel(root);
    expect(parsed.model.elements[0].declaration.identity).toBe('cap.reader');
    expect(parsed.index.moduleOf('element-declaration', 'cap.reader')?.path).toBe('elements/completely-unrelated-name.md');
  });

  it('accepts an element sharing its identity with a Relationship Kind', async () => {
    const root = await createModelRoot({
      'elements/project.root.md': '---\nidentity: project.root\nparent: null\ntitle: Root\ndefinition: Root project definition.\n---\n',
      'relationships/nested/other.yaml': 'identity: implementation\ndefinition: Implements.\nrelationships: []',
      'elements/implementation.md': '---\nidentity: implementation\nparent: project.root\ntitle: Implementation\ndefinition: Implementation axis definition.\n---\n',
    });
    const parsed = await parseSemanticModel(root);
    expect(parsed.diagnostics).toEqual([]);
    expect(parsed.model.elements.map(item => item.declaration.identity)).toEqual(['implementation', 'project.root']);
    expect(parsed.model.relationshipKinds.map(item => item.identity)).toEqual(['implementation']);
  });

  it('rejects contract content outside the Sections section', async () => {
    const head = '---\nidentity: a\ntitle: A\ndefinition: Capability A.\n---\n';
    for (const body of [
      '\n## Contract\n\n### Section: R\n\nBody.\n\n## Notes\n\nTrailing.\n',
      '\n## Purpose\n\nWhy it exists.\n\n## Contract\n\n### Section: R\n\nBody.\n',
      '\nLoose prose without any section.\n',
    ]) {
      const parsed = await parseSemanticModel(await createModelRoot({ 'elements/a.md': head + body }));
      expect(parsed.diagnostics.map(item => item.code)).toEqual(['ELEMENT_CONTRACT_CONTENT_UNSUPPORTED']);
    }
  });

  it('rejects incomplete, split and legacy relationship files without losing other evidence', async () => {
    const root = await createModelRoot({
      'relationships/ok.yaml': RELATIONSHIPS,
      'relationships/split.yaml': 'identity: invokes\ndefinition: Calls.\nrelationships: []',
      'relationships/empty.yaml': 'identity: empty\ndefinition: " "\nrelationships: []',
      'relationships/old.yaml': 'relationships:\n  - source: a\n    kind: uses\n    target: b\n',
      'relationships/field.yaml': 'identity: uses\ndefinition: Uses.\nrelationships: [{source: a, kind: uses, target: b}]',
      'elements/broken.md': '---\nidentity: broken\n',
    });
    const parsed = await parseSemanticModel(root);
    expect(parsed.diagnostics.map(({ code }) => code)).toEqual(expect.arrayContaining([
      'IDENTITY_DUPLICATE', 'RELATIONSHIP_DEFINITION_MISSING', 'IDENTITY_MISSING',
      'RELATIONSHIP_FIELD_UNSUPPORTED', 'UNIT_FRONTMATTER_MALFORMED',
    ]));
    expect(parsed.model.relationships).toHaveLength(2);
  });

  it('returns an empty model when the root does not exist', async () => {
    const parsed = await parseSemanticModel('/nonexistent/model/root');
    expect(parsed.model).toEqual({ relationshipKinds: [], elements: [], relationships: [] });
    expect(parsed.diagnostics).toEqual([]);
  });
});