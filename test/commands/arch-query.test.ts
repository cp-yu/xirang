import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { formatArchitectureQueryText, queryArchitecture } from '../../src/commands/arch/query.js';
import { writeProjectModel } from '../helpers/model-fixture.js';
import { runCLI } from '../helpers/run-cli.js';

const DEFINITION = `First paragraph ${'界'.repeat(130)}.\n\nSecond paragraph remains complete.`;
const CONTRACT = '## Specification\n\n### Section: Stable behavior\nThe system SHALL behave.\n\n#### Acceptance Case: Existing behavior\n- **WHEN** invoked\n- **THEN** behavior is preserved';

describe('architecture query', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-query-'));
    await writeProjectModel(root, {
      elementKinds: [
        { identity: 'project', contract: 'required', root: true, children: ['capability'] },
        { identity: 'capability', parents: ['project', 'capability'], children: ['capability'] },
      ],
      relationshipKinds: [{ identity: 'invokes' }],
      elements: [
        {
          identity: 'project.root',
          kind: 'project',
          parent: null,
          title: 'Project',
          definition: 'Project definition',
          sections: CONTRACT,
        },
        {
          identity: 'cap.long',
          parent: 'project.root',
          title: 'Long Definition',
          definition: DEFINITION,
          sections: CONTRACT,
        },
        {
          identity: 'cap.related',
          parent: 'cap.long',
          title: 'Related',
          definition: 'Related definition',
          sections: CONTRACT,
        },
      ],
      relationships: [
        { source: 'cap.long', kind: 'invokes', target: 'cap.related' },
      ],
    });
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('returns complete Declarations for only the explicit stable identities', async () => {
    const result = await queryArchitecture(root, ['cap.long']);
    const element = result.elements['cap.long'];
    const text = formatArchitectureQueryText(result);

    expect(Object.keys(result.elements)).toEqual(['cap.long']);
    expect(element).toEqual({
      entity: 'element',
      identity: 'cap.long',
      kind: 'capability',
      parent: 'project.root',
      title: 'Long Definition',
      definition: DEFINITION,
      contract: { required: false, present: true, sectionCount: 1, included: false },
    });
    expect(result.notIncluded).toEqual(['hierarchy', 'relationships', 'references']);
    for (const line of DEFINITION.split('\n').filter(Boolean)) expect(text).toContain(line);
    expect(Object.keys(element).sort()).toEqual(['contract', 'definition', 'entity', 'identity', 'kind', 'parent', 'title']);
  });

  it('deduplicates and stably sorts a batch without expanding Contracts', async () => {
    const result = await queryArchitecture(root, ['project.root', 'cap.long', 'project.root']);

    expect(Object.keys(result.elements)).toEqual(['cap.long', 'project.root']);
    expect(result.elements['cap.long'].contract).not.toHaveProperty('sections');
    expect(result.elements['project.root'].contract).toEqual({ required: true, present: true, sectionCount: 1, included: false });
  });

  it('reports an absent Contract as not present rather than not included', async () => {
    await writeProjectModel(root, { elements: [
      { identity: 'cap.bare', parent: 'project.root', title: 'Bare', definition: 'No Contract unit' },
    ] });

    const result = await queryArchitecture(root, ['cap.bare'], { contract: true });

    expect(result.elements['cap.bare'].contract).toEqual({
      required: false, present: false, sectionCount: 0, included: true, sections: [],
    });
  });

  it('reads a requested Declaration with a missing required Contract without weakening validation', async () => {
    const identity = 'project.root';
    await writeProjectModel(root, { elements: [
      { identity, kind: 'project', parent: null, title: 'Project', definition: 'Project definition' },
    ] });
    const query = ['arch', 'query', identity];
    for (const included of [false, true]) {
      const result = await runCLI([...query, ...(included ? ['--contract'] : []), '--json'], { cwd: root });
      expect(result.exitCode, result.stdout).toBe(0);
      const { data, diagnostics } = JSON.parse(result.stdout);
      expect(data.elements[identity]).toMatchObject({ identity, definition: 'Project definition' });
      expect(data.elements[identity].contract).toEqual({
        required: true, present: false, sectionCount: 0, included, ...(included ? { sections: [] } : {}),
      });
      expect(diagnostics).toMatchObject([{
        code: 'MISSING_REQUIRED_CONTRACT', level: 'warning', scope: { kind: 'element', ref: identity, file: path.posix.join('elements', `${identity}.md`) },
      }]);
    }

    for (const [args, code] of [
      [['arch', 'query', 'cap.long'], 'MISSING_REQUIRED_CONTRACT'],
      [[...query, 'absent'], 'ELEMENT_NOT_FOUND'],
    ] as const) {
      const result = await runCLI([...args, '--json'], { cwd: root });
      expect(result.exitCode).toBe(1);
      const { data, diagnostics } = JSON.parse(result.stdout);
      expect(data).toBeUndefined();
      expect(diagnostics).toContainEqual(expect.objectContaining({ code, level: 'error' }));
    }
    const validation = await runCLI(['arch', 'validate', '--json'], { cwd: root });
    expect(validation.exitCode).toBe(1);
    expect(JSON.parse(validation.stdout)).toMatchObject({ data: { valid: false }, diagnostics: [{
      code: 'MISSING_REQUIRED_CONTRACT', level: 'error', identity,
    }] });
  });

  it('attaches complete Contracts only to explicitly requested identities', async () => {
    const result = await queryArchitecture(root, ['cap.long'], { contract: true });
    const text = formatArchitectureQueryText(result);

    expect(Object.keys(result.elements)).toEqual(['cap.long']);
    expect(result.elements['cap.long'].contract).toEqual({
      required: false,
      present: true,
      sectionCount: 1,
      included: true,
      sections: [{
        title: 'Stable behavior',
        body: 'The system SHALL behave.',
        acceptanceCases: [{
          title: 'Existing behavior',
          body: '- **WHEN** invoked\n- **THEN** behavior is preserved',
        }],
      }],
    });
    expect(text).toContain('### Section: Stable behavior');
    expect(text).toContain('The system SHALL behave.');
    expect(text).toContain('#### Acceptance Case: Existing behavior');
    expect(text).toContain('- **WHEN** invoked\n- **THEN** behavior is preserved');
    expect(JSON.stringify(result)).not.toContain('cap.related');
  });

  it('fails the whole batch for unknown identities and derived FQNs', async () => {
    await expect(queryArchitecture(root, ['cap.long', 'missing.element']))
      .rejects.toMatchObject({ code: 'ELEMENT_NOT_FOUND', message: expect.stringContaining('missing.element') });
    await expect(queryArchitecture(root, ['root.long']))
      .rejects.toMatchObject({ code: 'ELEMENT_NOT_FOUND', message: expect.stringContaining('stable identity') });

    const cli = await runCLI(['arch', 'query', 'cap.long', 'cap.lng', 'missing.element', '--json'], { cwd: root });
    expect(cli.exitCode).not.toBe(0);
    const output = JSON.parse(cli.stdout);
    expect(output.success).toBe(false);
    expect(output.data).toBeUndefined();
    expect(output.diagnostics).toEqual([
      expect.objectContaining({ code: 'ELEMENT_NOT_FOUND', scope: expect.objectContaining({ ref: 'cap.lng' }), candidates: expect.arrayContaining(['cap.long']) }),
      expect.objectContaining({ code: 'ELEMENT_NOT_FOUND', scope: expect.objectContaining({ ref: 'missing.element' }) }),
    ]);
  });

  it('rejects a legacy Declaration through every Agent-facing read command', async () => {
    const unitPath = path.join(root, '.xirang', 'model', 'elements', 'cap.long.md');
    const unit = await fs.readFile(unitPath, 'utf8');
    await fs.writeFile(unitPath, unit.replace('\ndefinition:', '\nsummary:'), 'utf8');

    for (const args of [
      ['arch', 'query', 'cap.long', '--json'],
      ['arch', 'search', 'Long', '--json'],
      ['arch', 'impact', 'cap.long', '--json'],
    ]) {
      const result = await runCLI(args, { cwd: root });
      expect(result.exitCode, args.join(' ')).toBe(1);
      expect(`${result.stdout}\n${result.stderr}`).toContain('LEGACY_ELEMENT_SUMMARY');
    }
  });
});
