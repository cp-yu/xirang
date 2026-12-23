import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { compileChange } from '../../src/core/change-compiler.js';
import { deltaElementUnit, elementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';

const OLD_CONTRACT = '## Contract\n\n### Section: Old behavior\nThe system SHALL behave.\n\n#### Existing acceptanceCase\n- **WHEN** old\n- **THEN** result';

describe('compileChange', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-change-compiler-'));
    await writeProjectModel(root, {
      elementKinds: [
        { identity: 'project', root: true, children: ['capability'] },
        { identity: 'domain' },
        { identity: 'capability', parents: ['project', 'capability'] },
      ],
      relationshipKinds: [{ identity: 'invokes' }],
      elements: [
        { identity: 'project.root', kind: 'project', parent: null, title: 'Root', definition: 'Root' },
        { identity: 'old.id', parent: 'project.root', title: 'Old', definition: 'Old summary', sections: OLD_CONTRACT },
        { identity: 'old.child', parent: 'old.id', title: 'Child', definition: 'Child summary' },
        { identity: 'consumer.id', parent: 'project.root', title: 'Consumer', definition: 'Consumer summary' },
      ],
      relationships: [{ source: 'consumer.id', kind: 'invokes', target: 'old.id' }],
    });
  });

  afterEach(async () => fs.rm(root, { recursive: true, force: true }));

  it('owns the Change title used by Show and List', async () => {
    const titled = await writeChangeDelta(root, 'titled-change', {});
    await fs.mkdir(titled, { recursive: true });
    await fs.writeFile(path.join(titled, 'proposal.md'), '# Change: Compiler title\n\n## Why\nReason.\n');
    const canonical = await writeChangeDelta(root, 'canonical-change', {});
    await fs.mkdir(canonical, { recursive: true });
    await fs.writeFile(path.join(canonical, 'proposal.md'), '## Why\nReason.\n\n## What Changes\nNone.\n');

    expect((await compileChange(root, 'titled-change')).title).toBe('Compiler title');
    expect((await compileChange(root, 'canonical-change')).title).toBe('canonical-change');
  });

  it('compiles Declaration and Contract deltas from one immutable current Semantic Model snapshot', async () => {
    await writeChangeDelta(root, 'change-a', {
      'elements/old.id.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: old.id\nkind: capability\nparent: project.root\ndefinition: Changed summary\n---\n\n'
        + '## MODIFIED Sections\n\n### Section: Old behavior\nThe system SHALL behave differently.\n\n#### Existing acceptanceCase\n- **WHEN** old\n- **THEN** changed result\n',
    });

    const result = await compileChange(root, 'change-a');

    expect(result.diagnostics).toEqual([]);
    expect(result.valid).toBe(true);
    const compiled = result.target!.elements.find(item => item.declaration.identity === 'old.id')!;
    expect(compiled.declaration.definition).toBe('Changed summary');
    expect(compiled.sections[0].body).toContain('behave differently');
    expect(result.diff.entries).toEqual(expect.arrayContaining([
      expect.objectContaining({ kind: 'element-declaration', identity: 'old.id', operation: 'MODIFIED', declaredOperation: 'MODIFIED' }),
      expect.objectContaining({ kind: 'section', identity: 'old.id#Old behavior', operation: 'MODIFIED' }),
    ]));
  });

  it.each([
    ['kind: "bad kind"', 'ELEMENT_KIND_FIELD_INVALID'],
    ['parent: invalid/parent', 'ELEMENT_PARENT_INVALID'],
    ['summary: legacy', 'ELEMENT_SUMMARY_RETIRED'],
    ['definition: 100', 'ELEMENT_DEFINITION_MISSING'],
  ])('isolates invalid Declaration %s independently of Section storage', async (field, code) => {
    const host = { identity: 'old.id', parent: 'project.root' };
    const declaration = deltaElementUnit(host, 'MODIFIED')
      .replace(new RegExp(`^${field.split(':')[0]}:.*$`, 'm'), '');
    const invalid = declaration.replace('operation: MODIFIED', `operation: MODIFIED\n${field}`);
    for (const filled of [true, false]) {
      const body = `## ADDED Sections\n\n### Section: New rule\n\n${filled ? 'The system keeps the rule.' : '<!-- Not written yet. -->'}\n`;
      for (const together of [false, true]) {
        const file = 'elements/declaration.md';
        const sectionFile = together ? file : 'elements/rule.md';
        const files = new Map([[file, invalid + (together ? body : '')]]);
        if (!together) files.set(sectionFile, deltaElementUnit({ ...host, sections: body }));
        const result = await compileChange(root, 'mixed', { deltaFiles: files });
        expect.soft(result.valid).toBe(false);
        expect.soft(result.diff.entries.map(({ kind, identity, operation }) => [kind, identity, operation]))
          .toEqual([['section', 'old.id#New rule', 'ADDED']]);
        expect.soft(result.diagnostics.map(({ code, source, path, identity }) => [code, source, path, identity])).toEqual([
          [code, 'delta', file, host.identity],
          ...(filled ? [] : [['SECTION_EMPTY', 'delta', sectionFile, 'old.id#New rule']]),
        ]);
      }
    }
  });

  it.each([
    ['definition: ""', 'ELEMENT_DEFINITION_MISSING'], ['kind: [invalid]', 'ELEMENT_KIND_FIELD_INVALID'],
  ])('does not let a Section-only header error (%s) veto another source’s Declaration operation', async (field, code) => {
    const host = { identity: 'old.id', parent: 'project.root' };
    const renamed = deltaElementUnit({ ...host, definition: 'Renamed concept.' }, 'MODIFIED');
    const sections = deltaElementUnit({ ...host, sections: '## MODIFIED Sections\n\n### Section: Old behavior\n\nThe system MUST keep the update.' })
      .replace('identity: old.id', `identity: old.id\n${field}`);
    for (const claim of [false, true]) {
      const result = await compileChange(root, 'split-operations', { deltaFiles: new Map([
        ['elements/rename.md', renamed], ['elements/sections.md', claim ? sections.replace(/^---/, '---\noperation: MODIFIED') : sections],
      ]) });
      expect(result.valid).toBe(false);
      expect(result.target).toBeNull();
      expect(result.diagnostics).toContainEqual(expect.objectContaining({ code: claim ? code : 'DELTA_OPERATION_MISSING', identity: host.identity, path: 'elements/sections.md' }));
      expect(result.diff.entries.map(({ kind, identity }) => [kind, identity])).toEqual([
        ...(claim ? [] : [['element-declaration', host.identity]]), ['section', 'old.id#Old behavior'],
      ]);
    }
  });

  it('does not present an incomplete baseline as a complete target even without an addition', async () => {
    await fs.writeFile(path.join(root, '.xirang/model/metamodel/opaque.md'), '---\nentity: element-declaration\ntitle: [\n---\n');
    const result = await compileChange(root, 'partial', { deltaFiles: new Map() });
    expect(result.valid).toBe(false);
    expect(result.target).toBeNull();
  });

  it('resolves a locator without operations only against existing or newly added Elements', async () => {
    const deltaFiles = new Map([['elements/locator.md', deltaElementUnit({ identity: 'new' })]]);
    const missing = await compileChange(root, 'locator', { deltaFiles });
    expect(missing.diagnostics).toMatchObject([{ code: 'DELTA_MODIFIED_TARGET_MISSING', identity: 'new', line: 3 }]);
    deltaFiles.set('elements/new.md', deltaElementUnit({ identity: 'new', parent: 'project.root' }, 'ADDED'));
    expect((await compileChange(root, 'locator', { deltaFiles })).valid).toBe(true);
    deltaFiles.clear();
    deltaFiles.set('elements/locator.md', deltaElementUnit({ identity: 'old.id' }));
    expect(await compileChange(root, 'locator', { deltaFiles })).toMatchObject({ valid: true, diff: { entries: [] } });
  });

  it('reports identity precondition failures against the current Semantic Model', async () => {
    await writeChangeDelta(root, 'broken', {
      'elements/00-navigation.md': deltaElementUnit({ identity: 'old.id' }),
      'elements/old.id.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: old.id\nkind: capability\nparent: project.root\ndefinition: Duplicate\n---\n',
      'elements/ghost.id.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: ghost.id\n---\n',
    });

    const result = await compileChange(root, 'broken');

    expect(result.valid).toBe(false);
    expect(result.diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({ code: 'DELTA_ADDED_TARGET_EXISTS', path: 'elements/old.id.md' }),
      expect.objectContaining({ code: 'DELTA_REMOVED_TARGET_MISSING' }),
    ]));
  });

  it('locates diagnostics at the actual storage unit, never a fixed partition prefix', async () => {
    await writeChangeDelta(root, 'orphan', {
      'elements/old.id.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: old.id\n---\n',
    });

    const result = await compileChange(root, 'orphan');

    expect(result.valid).toBe(false);
    const missingParent = result.diagnostics.find(item => item.code === 'ELEMENT_PARENT_UNKNOWN');
    expect(missingParent?.path).toBe('elements/old.child.md');
    expect(result.diagnostics.every(item => item.path !== 'architecture-delta.c4')).toBe(true);
  });

  it('keeps entity-precise already-applied suppression across same-identity entries', async () => {
    await fs.rm(path.join(root, '.xirang', 'model'), { recursive: true, force: true });
    await writeProjectModel(root, minimalModel({
      elementKinds: [{ identity: 'x' }],
      elements: [{ identity: 'x', kind: 'x', parent: 'root', title: 'X', definition: 'Element X base.' }],
    }));
    await writeChangeDelta(root, 'sup', {
      'elements/x.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: x\nkind: x\nparent: root\ndefinition: Element X changed.\n---\n',
      'metamodel/x.md': '---\noperation: MODIFIED\nentity: element-kind\nidentity: x\ncontract: optional\n---\n',
    });

    const result = await compileChange(root, 'sup', { allowAlreadyApplied: true });

    expect(result.valid).toBe(false);
    expect(result.diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({ code: 'DELTA_ADDED_TARGET_EXISTS', identity: 'x' }),
    ]));
  });

  it('locates element diagnostics at the element unit when a kind shares the identity', async () => {
    await writeProjectModel(root, minimalModel({
      elementKinds: [{ identity: 'implementation' }],
      elements: [{ identity: 'implementation', kind: 'implementation', parent: 'root', title: 'Implementation', definition: 'Implementation axis' }],
    }));
    await writeChangeDelta(root, 'axis', {
      'metamodel/00-kind.md': '---\noperation: MODIFIED\nentity: element-kind\nidentity: implementation\ncontract: optional\n---\n',
      'elements/nested/axis.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: implementation\nkind: implementation\nparent: null\ndefinition: Implementation axis\n---\n',
    });

    const result = await compileChange(root, 'axis');

    expect(result.valid).toBe(false);
    const missingParent = result.diagnostics.find(item => item.code === 'ELEMENT_PARENT_MISSING');
    expect(missingParent?.identity).toBe('implementation');
    expect(missingParent?.path).toBe('elements/nested/axis.md');
  });

  it('validates the Expected Semantic Model, not just the delta', async () => {
    await writeProjectModel(root, minimalModel({
      elementKinds: [{ identity: 'contracted', contract: 'required', parents: ['project'] }],
      elements: [{ identity: 'old.id', kind: 'contracted', parent: 'root', sections: OLD_CONTRACT }],
    }));
    await writeChangeDelta(root, 'remove-contract', {
      'elements/remove-rule.md': deltaElementUnit({ identity: 'old.id', kind: 'contracted', parent: 'root',
        sections: '## REMOVED Sections\n\n### Section: Old behavior\n' }),
    });

    const result = await compileChange(root, 'remove-contract');

    expect(result.valid).toBe(false);
    expect(result.diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({ code: 'ELEMENT_CONTRACT_MISSING', identity: 'old.id', source: 'delta', path: 'elements/remove-rule.md' }),
    ]));
  });

  it('removes an Element together with its Contract in one Expected model', async () => {
    await writeChangeDelta(root, 'remove-obsolete', {
      'elements/old.child.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: old.child\n---\n',
    });

    const result = await compileChange(root, 'remove-obsolete');

    expect(result.valid).toBe(true);
    expect(result.diagnostics).toEqual([]);
    expect(result.target!.elements.map(item => item.declaration.identity))
      .toEqual(['consumer.id', 'old.id', 'project.root']);
  });

  it('derives property entries and Section-level example changes by comparing the current and Expected Semantic Models', async () => {
    await writeChangeDelta(root, 'detail', {
      'elements/old.id.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: old.id\nkind: capability\nparent: project.root\ndefinition: Changed summary\n---\n\n'
        + '## MODIFIED Sections\n\n### Section: Old behavior\nThe system SHALL behave differently.\n\n'
        + '#### Existing acceptanceCase\n- **WHEN** old\n- **THEN** changed result\n\n'
        + '#### New acceptanceCase\n- **WHEN** new\n- **THEN** result\n',
    });

    const result = await compileChange(root, 'detail');

    const element = result.diff.entries.find(entry => entry.kind === 'element-declaration' && entry.identity === 'old.id');
    expect(element?.children).toEqual([
      expect.objectContaining({ kind: 'property', identity: 'old.id.definition', operation: 'MODIFIED' }),
    ]);
    const section = result.diff.entries.find(entry => entry.kind === 'section' && entry.identity === 'old.id#Old behavior');
    expect(section?.children).toEqual([
      expect.objectContaining({ kind: 'property', identity: 'old.id#Old behavior.body', operation: 'MODIFIED',
        after: expect.stringContaining('#### New acceptanceCase\n- **WHEN** new\n- **THEN** result') }),
    ]);
    expect(JSON.stringify(result.diff)).not.toContain('acceptance-case');
  });

  it('checks only the ADDED or MODIFIED Sections it materializes', async () => {
    const declaration = { identity: 'old.id', parent: 'project.root', title: 'Old', definition: 'Old summary' };
    const current = '## Contract\n\n### Section: A\n\nRoot SHALL preserve A.\n\n### Section: B\n\n<!-- Not written yet. -->';
    await fs.writeFile(path.join(root, '.xirang', 'model', 'elements', 'old.id.md'), elementUnit({ ...declaration, sections: current }));
    const file = 'elements/nested/rules.md';
    const modifyA = '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL preserve A.\n\nUpdated detail.';
    const compile = async (sections: string) => {
      await writeChangeDelta(root, 'scoped-prose', { [file]: deltaElementUnit({ ...declaration, sections }) });
      return compileChange(root, 'scoped-prose');
    };
    expect((await compile(modifyA)).diagnostics).toEqual([]);
    expect((await compile(`${modifyA}\n\n### Section: B\n\n<!-- Still not written. -->`)).diagnostics).toEqual([
      expect.objectContaining({ level: 'error', code: 'SECTION_EMPTY', path: file, identity: 'old.id#B', message: expect.stringContaining('is empty') }),
    ]);
    expect((await compile(`${modifyA}\n\n## REMOVED Sections\n\n### Section: B`)).diagnostics).toEqual([]);
  });

  it.each([
    ['<!-- note --> <script>\nconst example = "MUST";\n</script>', true],
    ['<span title="<!--">Root keeps the record.</span>', true],
    ['<!-- note -->\n\n```md\nRoot keeps the record.\n```', true],
    ['<!--\n```\n-->', false],
    ['<!-- first --> <!-- second -->', false],
  ])('recognizes comments from Markdown HTML nodes, not by scanning text (%j)', async (body, valid) => {
    const sections = `## ADDED Sections\n\n### Section: Markdown\n\n${body}`;
    await writeChangeDelta(root, 'markdown-content', {
      'elements/old.id.md': deltaElementUnit({ identity: 'old.id', parent: 'project.root', title: 'Old', definition: 'Old summary', sections }),
    });
    expect((await compileChange(root, 'markdown-content')).valid).toBe(valid);
  });

  it.each(['\u2028', '\u2029'])('preserves Unicode separators inside Section and example titles (%j)', async separator => {
    const name = `Policy${separator}details`;
    const caseName = `Observable${separator}result`;
    const file = 'elements/rule.md';
    const sections = `## ADDED Sections\n\n### Section: ${name}\n\nPolicy text.\n\n#### ${caseName}\n\nThe result MUST be observable.`;
    const result = await compileChange(root, 'unicode', { deltaFiles: new Map([[file,
      deltaElementUnit({ identity: 'old.id', parent: 'project.root', sections }),
    ]]) });
    expect(result.diagnostics).toEqual([]);
    const element = result.target!.elements.find(item => item.declaration.identity === 'old.id')!;
    expect(element.sections.find(section => section.name === name)?.body).toBe(`Policy text.\n\n#### ${caseName}\n\nThe result MUST be observable.`);
  });

  it.each([['relationship-kind', 'project'], ['element-kind', 'invokes']])('attributes a cross-Kind collision to the added %s', async (entity, id) => {
    const file = 'metamodel/nested/conflict.md';
    const unit = `---\nentity: ${entity}\nidentity: ${id}\noperation: ADDED\n${entity === 'element-kind' ? 'contract: optional\n' : ''}---\n`;
    const result = await compileChange(root, 'kind-collision', { deltaFiles: new Map([[file, unit]]) });
    expect(result.diagnostics).toEqual([expect.objectContaining({ code: 'IDENTITY_DUPLICATE', identity: id, source: 'delta', path: file })]);
  });

  it.each([['<!-- Not written yet. -->', false], ['Read the guide.', true]])('checks the content of an already-applied Section addition (%s)', async (body, valid) => {
    const declaration = { identity: 'old.id', parent: 'project.root', title: 'Old', definition: 'Old summary' };
    const section = `### Section: Read\n\n${body}`;
    await fs.writeFile(path.join(root, '.xirang/model/elements/old.id.md'), elementUnit({ ...declaration, sections: `## Contract\n\n${section}` }));
    const result = await compileChange(root, 'already-applied-prose', { allowAlreadyApplied: true, deltaFiles: new Map([
      ['elements/read.md', deltaElementUnit({ ...declaration, sections: `## ADDED Sections\n\n${section}` })],
    ]) });
    expect(result.valid).toBe(valid);
    expect(result.diagnostics).toEqual(valid ? [] : [expect.objectContaining({ code: 'SECTION_EMPTY', path: 'elements/read.md', identity: 'old.id#Read' })]);
  });

  it('treats an already-synced change as applied when allowAlreadyApplied is set', async () => {
    await writeChangeDelta(root, 'applied', {
      'elements/old.id.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: old.id\nkind: capability\nparent: project.root\ndefinition: Old summary\n---\n',
    });

    expect((await compileChange(root, 'applied')).diagnostics.map(item => item.code))
      .toContain('DELTA_ADDED_TARGET_EXISTS');
    expect((await compileChange(root, 'applied', { allowAlreadyApplied: true })).valid).toBe(true);
  });
});
