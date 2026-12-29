import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { validateArchitecture } from '../../../src/utils/architecture-validator.js';
import { validateSemanticModel } from '../../../src/core/model/validator.js';
import { parseSemanticModelFiles } from '../../../src/core/model/parser.js';
import type { ModelDiagnostic } from '../../../src/core/model/types.js';

function report(files: Record<string, string>) {
  const parsed = parseSemanticModelFiles(Object.entries(files));
  return validateArchitecture([...parsed.diagnostics, ...validateSemanticModel(parsed.model)]);
}

const ROOT = '---\nidentity: root\nparent: null\ntitle: Root\ndefinition: S\n---\n' + sections(section('Intent'));

function element(identity: string, parent = 'root', contract = sections(section('Behavior'))): string {
  return `---\nidentity: ${identity}\nparent: ${parent}\ntitle: T\ndefinition: S\n---\n${contract}`;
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
      'elements/root.md': ROOT,
      'elements/a.md': element('a'),
      'elements/b.md': element('b', 'a'),
    });
    expect(result).toEqual({ success: true, errors: [], warnings: [] });
  });

  it('rejects missing and multiple Project Roots', () => {
    expect(report({
      'elements/a.md': element('a', 'missing'),
    }).errors.map(item => item.code)).toContain('PROJECT_ROOT_MISSING');

    expect(report({
      'elements/root.md': ROOT,
      'elements/root2.md': element('root2', 'null'),
    }).errors.map(item => item.code)).toContain('PROJECT_ROOT_DUPLICATE');
  });

  it('rejects containment cycles and unknown parents', () => {
    const cycle = report({
      'elements/root.md': ROOT,
      'elements/a.md': element('a', 'b'),
      'elements/b.md': element('b', 'a'),
    });
    expect(cycle.errors.map(item => item.code)).toContain('ELEMENT_CONTAINMENT_CYCLE');

    const missing = report({
      'elements/root.md': ROOT,
      'elements/a.md': element('a', 'ghost'),
    });
    expect(missing.errors.map(item => item.code)).toContain('ELEMENT_PARENT_UNKNOWN');
  });

  function precedesEdges(pairs: ReadonlyArray<readonly [string, string]>, kind = 'precedes'): string {
    return `identity: ${kind}\ndefinition: Connects.\nrelationships:\n` + pairs.map(([source, target]) => `  - source: ${source}\n    target: ${target}\n`).join('');
  }

  function relationReport(kind: string, pairs: ReadonlyArray<readonly [string, string]>) {
    return report({
      'elements/root.md': ROOT,
      'elements/a.md': element('node.A'),
      'elements/b.md': element('node.B', 'root'),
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

  it('rejects unresolved relationship endpoints', () => {
    const result = report({
      'elements/root.md': ROOT,
      'elements/a.md': element('a'),
      'relationships/invokes.yaml': 'identity: invokes\ndefinition: Calls.\nrelationships:\n  - source: a\n    target: ghost\n',
    });
    expect(result.errors.map(item => item.code)).toContain('RELATIONSHIP_ENDPOINT_UNKNOWN');
  });

  it('rejects an Element that omits a Contract', () => {
    expect(report({ 'elements/root.md': element('root', 'null', '') }).errors.map(issue => issue.code))
      .toContain('ELEMENT_CONTRACT_MISSING');
  });

  it('rejects duplicate Section names within their hosts', () => {
    const duplicateSections = report({
      'elements/root.md': ROOT,
      'elements/a.md': element('a', 'root', sections(section('R'), section('R'))),
    });
    expect(duplicateSections.errors.map(item => item.code)).toContain('SECTION_NAME_DUPLICATE');
  });

  it('accepts repeated example headings inside one Section', () => {
    const result = report({
      'elements/root.md': ROOT,
      'elements/a.md': element('a', 'root', sections('### Section: R\n\nBody.\n\n#### S\n\ntext\n\n#### S\n\ntext')),
    });
    expect(result.errors).toEqual([]);
  });

});
