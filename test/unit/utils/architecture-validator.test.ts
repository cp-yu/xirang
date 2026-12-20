import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { validateArchitecture } from '../../../src/utils/architecture-validator.js';
import { validateSemanticModel } from '../../../src/core/model/validator.js';
import { parseSemanticModelFiles } from '../../../src/core/model/parser.js';
import type { ModelDiagnostic } from '../../../src/core/model/types.js';

function report(files: Record<string, string>) {
  const managed = {
    'metamodel/domain.md': '---\nentity: element-kind\nidentity: domain\ncontract: optional\n---\n',
    'metamodel/capability.md': CAPABILITY_KIND,
  };
  const parsed = parseSemanticModelFiles(Object.entries({ ...managed, ...files }));
  return validateArchitecture([...parsed.diagnostics, ...validateSemanticModel(parsed.model)]);
}

const ROOT_KIND = '---\nentity: element-kind\nidentity: project\ncontract: optional\nroot: true\n---\n';
const CAPABILITY_KIND = '---\nentity: element-kind\nidentity: capability\ncontract: optional\n---\n';
const ROOT = '---\nentity: element-declaration\nidentity: root\nkind: project\nparent: null\ntitle: Root\ndefinition: S\n---\n';

function element(identity: string, parent = 'root', kind = 'capability', contract = ''): string {
  return `---\nentity: element-declaration\nidentity: ${identity}\nkind: ${kind}\nparent: ${parent}\ntitle: T\ndefinition: S\n---\n${contract}`;
}

function sections(...blocks: string[]): string {
  return `\n## Contract\n\n${blocks.join('\n\n')}\n`;
}

function section(name: string): string {
  return `### Section: ${name}\n\nBody.\n\n#### S\n\n- **WHEN** condition\n- **THEN** result`;
}

describe('architecture validator', () => {
  it('projects Semantic Model diagnostics onto the architecture report shape', () => {
    const file = path.posix.join('elements', 'a.md');
    const diagnostics: ModelDiagnostic[] = [
      { level: 'error', code: 'E1', path: file, line: 2, message: 'broken', identity: 'a' },
      { level: 'warning', code: 'W1', path: '', message: 'note' },
    ];
    expect(validateArchitecture(diagnostics)).toEqual({
      success: false,
      errors: [{ code: 'E1', message: 'broken', path: file, line: 2, identity: 'a' }],
      warnings: [{ path: '', code: 'W1', message: 'note' }],
    });
  });

  it('accepts one Project Root with arbitrary-depth single-parent containment', () => {
    const result = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': CAPABILITY_KIND,
      'elements/root.md': ROOT,
      'elements/a.md': element('a'),
      'elements/b.md': element('b', 'a'),
    });
    expect(result).toEqual({ success: true, errors: [], warnings: [] });
  });

  it('rejects missing and multiple Project Roots', () => {
    expect(report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': CAPABILITY_KIND,
      'elements/a.md': element('a', 'null'),
    }).errors.map(item => item.code)).toContain('PROJECT_ROOT_MISSING');

    expect(report({
      'metamodel/project.md': ROOT_KIND,
      'elements/root.md': ROOT,
      'elements/root2.md': element('root2', 'null', 'project'),
    }).errors.map(item => item.code)).toContain('PROJECT_ROOT_DUPLICATE');
  });

  it('rejects containment cycles and unknown parents', () => {
    const cycle = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': CAPABILITY_KIND,
      'elements/root.md': ROOT,
      'elements/a.md': element('a', 'b'),
      'elements/b.md': element('b', 'a'),
    });
    expect(cycle.errors.map(item => item.code)).toContain('ELEMENT_CONTAINMENT_CYCLE');

    const missing = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': CAPABILITY_KIND,
      'elements/root.md': ROOT,
      'elements/a.md': element('a', 'ghost'),
    });
    expect(missing.errors.map(item => item.code)).toContain('ELEMENT_PARENT_UNKNOWN');
  });

  function precedesEdges(pairs: ReadonlyArray<readonly [string, string]>, kind = 'precedes'): string {
    return 'relationships:\n' + pairs.map(([source, target]) => `  - source: ${source}\n    kind: ${kind}\n    target: ${target}\n`).join('');
  }

  function relationReport(kind: string, pairs: ReadonlyArray<readonly [string, string]>) {
    return report({
      'metamodel/project.md': ROOT_KIND,
      [path.posix.join('metamodel', `${kind}.md`)]: `---\nentity: relationship-kind\nidentity: ${kind}\n---\n`,
      'elements/root.md': ROOT,
      'elements/a.md': element('node.A'),
      'elements/b.md': element('node.B', 'root', 'domain'),
      'elements/c.md': element('node.C'),
      [path.posix.join('relationships', `${kind}.yaml`)]: precedesEdges(pairs, kind),
    });
  }

  it.each([
    [[['node.B', 'node.C'], ['node.C', 'node.A'], ['node.A', 'node.B']], '`node.A` → `node.B` → `node.C` → `node.A`'],
    [[['node.B', 'node.B']], '`node.B` → `node.B`'],
  ] as const)('reports a canonical closed precedes cycle for %j', (relationships, cycle) => {
    expect(relationReport('precedes', relationships)).toMatchObject({ success: false, errors: [{
      code: 'RELATIONSHIP_PRECEDES_CYCLE', message: expect.stringContaining(cycle),
    }] });
  });

  it('accepts a precedes DAG with converging paths and does not apply the DAG rule to other Kinds', () => {
    expect(relationReport('precedes', [['node.A', 'node.B'], ['node.A', 'node.C'], ['node.B', 'node.C']]).success).toBe(true);
    expect(relationReport('invokes', [['node.A', 'node.B'], ['node.B', 'node.A']]).success).toBe(true);
  });

  it('rejects duplicate identities and unresolved relationship endpoints', () => {
    const result = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': CAPABILITY_KIND,
      'metamodel/invokes.md': '---\nentity: relationship-kind\nidentity: invokes\n---\n',
      'elements/root.md': ROOT,
      'elements/a.md': element('a'),
      'relationships/invokes.yaml': 'relationships:\n  - source: a\n    kind: invokes\n    target: ghost\n',
    });
    expect(result.errors.map(item => item.code)).toContain('RELATIONSHIP_ENDPOINT_UNKNOWN');
  });

  it('rejects an Element Kind without an explicit contract', () => {
    const result = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': '---\nentity: element-kind\nidentity: capability\n---\n',
      'elements/root.md': ROOT,
      'elements/a.md': element('a'),
    });
    expect(result.errors.map(item => item.code)).toContain('ELEMENT_KIND_CONTRACT_MISSING');
  });

  it('rejects an Element that omits a required Contract', () => {
    const result = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': '---\nentity: element-kind\nidentity: capability\ncontract: required\n---\n',
      'elements/root.md': ROOT,
      'elements/a.md': element('a'),
    });
    expect(result.errors.map(item => item.code)).toContain('ELEMENT_CONTRACT_MISSING');
  });

  it('rejects containment that violates declared Element Kind constraints', () => {
    const result = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': '---\nentity: element-kind\nidentity: capability\ncontract: optional\nparents:\n  - capability\n---\n',
      'elements/root.md': ROOT,
      'elements/a.md': element('a'),
    });
    expect(result.errors.map(item => item.code)).toContain('ELEMENT_CONTAINMENT_INVALID');
  });

  it('rejects duplicate Section names within their hosts', () => {
    const duplicateSections = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': CAPABILITY_KIND,
      'elements/root.md': ROOT,
      'elements/a.md': element('a', 'root', 'capability', sections(section('R'), section('R'))),
    });
    expect(duplicateSections.errors.map(item => item.code)).toContain('SECTION_NAME_DUPLICATE');
  });

  it('accepts repeated example headings inside one Section', () => {
    const result = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': CAPABILITY_KIND,
      'elements/root.md': ROOT,
      'elements/a.md': element('a', 'root', 'capability', sections('### Section: R\n\nBody.\n\n#### S\n\ntext\n\n#### S\n\ntext')),
    });
    expect(result.errors).toEqual([]);
  });

  it('requires declared Element and Relationship Kinds', () => {
    const result = report({
      'metamodel/project.md': ROOT_KIND,
      'elements/root.md': ROOT,
      'elements/a.md': element('a', 'root', 'missing-kind'),
      'relationships/unknown.yaml': 'relationships:\n  - source: root\n    kind: missing-relation-kind\n    target: a\n',
    });
    expect(result.errors.map(item => item.code)).toEqual(expect.arrayContaining([
      'ELEMENT_KIND_UNKNOWN',
      'RELATIONSHIP_KIND_UNKNOWN',
    ]));
  });

  it('reports undeclared Relationship Kinds independently from unresolved endpoints', () => {
    const result = report({
      'metamodel/project.md': ROOT_KIND,
      'elements/root.md': ROOT,
      'relationships/unknown.yaml': 'relationships:\n  - source: root\n    kind: missing-relation-kind\n    target: ghost\n',
    });

    expect(result.errors.map(item => item.code)).toEqual(expect.arrayContaining([
      'RELATIONSHIP_ENDPOINT_UNKNOWN',
      'RELATIONSHIP_KIND_UNKNOWN',
    ]));
  });

  it('requires every Kind constraint reference to resolve without requiring symmetry', () => {
    const unresolved = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': '---\nentity: element-kind\nidentity: capability\ncontract: optional\nparents:\n  - missing-parent-kind\nchildren:\n  - missing-child-kind\n---\n',
      'metamodel/invokes.md': '---\nentity: relationship-kind\nidentity: invokes\nsourceKinds:\n  - missing-source-kind\ntargetKinds:\n  - missing-target-kind\n---\n',
      'elements/root.md': ROOT,
    });
    expect(unresolved.errors.filter(item => item.code === 'KIND_REFERENCE_UNKNOWN')).toHaveLength(4);

    const asymmetric = report({
      'metamodel/project.md': ROOT_KIND,
      'metamodel/capability.md': '---\nentity: element-kind\nidentity: capability\ncontract: optional\nparents:\n  - project\n---\n',
      'elements/root.md': ROOT,
      'elements/a.md': element('a'),
    });
    expect(asymmetric.errors.map(item => item.code)).not.toContain('KIND_REFERENCE_UNKNOWN');
  });

});
