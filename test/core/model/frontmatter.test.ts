import { describe, expect, it } from 'vitest';
import { parse as parseYaml } from 'yaml';
import { renderFrontmatter, splitFrontmatter } from '../../../src/core/model/frontmatter.js';

describe('splitFrontmatter', () => {
  it('separates frontmatter from body', () => {
    const result = splitFrontmatter('---\nentity: element-kind\nidentity: domain\n---\nBody line\n');
    expect(result).toEqual({
      ok: true,
      data: { entity: 'element-kind', identity: 'domain' },
      body: 'Body line\n',
      bodyStartLine: 5,
    });
  });

  it('normalizes CRLF line endings', () => {
    const result = splitFrontmatter('---\r\nentity: element-kind\r\nidentity: domain\r\n---\r\nBody\r\n');
    expect(result).toEqual({ ok: true, data: { entity: 'element-kind', identity: 'domain' }, body: 'Body\n', bodyStartLine: 5 });
  });

  it('accepts a closing delimiter at EOF or with horizontal whitespace on its own line', () => {
    const unit = '---\nentity: element-kind\nidentity: domain\n---';
    const data = { entity: 'element-kind', identity: 'domain' };
    expect(splitFrontmatter(unit)).toEqual({ ok: true, data, body: '', bodyStartLine: 5 });
    expect(splitFrontmatter(`${unit}\t \nBody\n---\n`)).toEqual({ ok: true, data, body: 'Body\n---\n', bodyStartLine: 5 });
  });

  it('reports UNIT_FRONTMATTER_MALFORMED when the closing delimiter is missing', () => {
    const result = splitFrontmatter('---\nentity: element-kind\nidentity: domain\n');
    expect(result).toMatchObject({ ok: false, code: 'UNIT_FRONTMATTER_MALFORMED' });
  });

  it('reports UNIT_FRONTMATTER_MALFORMED when the opening delimiter is missing', () => {
    expect(splitFrontmatter('entity: element-kind\n')).toMatchObject({ ok: false, code: 'UNIT_FRONTMATTER_MALFORMED' });
  });

  it('reports UNIT_FRONTMATTER_MALFORMED for invalid YAML', () => {
    expect(splitFrontmatter('---\na: [1, 2\n---\n')).toMatchObject({ ok: false, code: 'UNIT_FRONTMATTER_MALFORMED' });
  });

  it('reports UNIT_FRONTMATTER_MALFORMED when the document is not a mapping', () => {
    expect(splitFrontmatter('---\n- one\n---\n')).toMatchObject({ ok: false, code: 'UNIT_FRONTMATTER_MALFORMED' });
  });

  it('accepts an empty body', () => {
    expect(splitFrontmatter('---\nentity: element-declaration\n---\n')).toEqual({
      ok: true,
      data: { entity: 'element-declaration' },
      body: '',
      bodyStartLine: 4,
    });
  });
});

describe('renderFrontmatter', () => {
  it('orders keys by entity type rather than object insertion order', () => {
    const rendered = renderFrontmatter('element-declaration', {
      definition: 'Reads source modules',
      title: 'Source Reader',
      parent: 'domain.architecture',
      kind: 'capability',
      identity: 'cap.source-reader',
    });
    expect(rendered).toBe([
      '---',
      'entity: element-declaration',
      'identity: cap.source-reader',
      'kind: capability',
      'parent: domain.architecture',
      'definition: Reads source modules',
      '---',
      '',
    ].join('\n'));
  });

  it('places operation before entity for delta units', () => {
    const rendered = renderFrontmatter('element-declaration', { identity: 'a', operation: 'MODIFIED' });
    expect(rendered.split('\n').slice(1, 3)).toEqual(['operation: MODIFIED', 'entity: element-declaration']);
  });

  it('omits undefined optional fields and emits explicit null parents', () => {
    const rendered = renderFrontmatter('element-kind', { identity: 'domain', contract: 'required', root: true });
    expect(rendered).toBe('---\nentity: element-kind\nidentity: domain\ncontract: required\nroot: true\n---\n');
    expect(renderFrontmatter('element-declaration', { identity: 'a', parent: null })).toContain('parent: null\n');
  });

  it('renders list fields as block sequences and empty lists inline', () => {
    expect(renderFrontmatter('relationship-kind', { identity: 'uses', sourceKinds: ['b', 'a'], targetKinds: [] }))
      .toBe('---\nentity: relationship-kind\nidentity: uses\nsourceKinds:\n  - b\n  - a\ntargetKinds: []\n---\n');
  });

  it('quotes scalars that are unsafe as plain YAML', () => {
    const values: Record<string, string> = {
      star: '*',
      colon: 'a: b',
      hash: 'a #b',
      multiline: 'line one\nline two',
      quoted: 'he said "hi"',
      numeric: '42',
      boolish: 'true',
      padded: ' spaced ',
      empty: '',
      tab: 'a\tb',
    };
    for (const [, value] of Object.entries(values)) {
      const rendered = renderFrontmatter('element-declaration', { identity: 'v', definition: value });
      const parsed = parseYaml(rendered.slice(4, rendered.length - 4)) as Record<string, unknown>;
      expect(parsed.definition).toBe(value);
    }
    expect(renderFrontmatter('element-declaration', { identity: 'v', definition: '*' })).toContain('definition: "*"\n');
  });

  it('is a pure function of its input', () => {
    const values = { identity: 'k', sourceKinds: ['b', 'a'] };
    expect(renderFrontmatter('relationship-kind', values)).toBe(renderFrontmatter('relationship-kind', values));
  });

  it('round-trips through splitFrontmatter', () => {
    const values = { identity: 'id', definition: 'A: definition', parent: null, kind: 'k' };
    const result = splitFrontmatter(renderFrontmatter('element-declaration', values));
    expect(result).toEqual({ ok: true, data: { entity: 'element-declaration', ...values }, body: '', bodyStartLine: 8 });
  });
});
