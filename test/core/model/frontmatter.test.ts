import { describe, expect, it } from 'vitest';
import { parse as parseYaml } from 'yaml';
import { renderFrontmatter, splitFrontmatter } from '../../../src/core/model/frontmatter.js';

describe('splitFrontmatter', () => {
  it('separates frontmatter from body', () => {
    const result = splitFrontmatter('---\ndefinition: Example\nidentity: domain\n---\nBody line\n');
    expect(result).toEqual({
      ok: true,
      data: { definition: 'Example', identity: 'domain' },
      body: 'Body line\n',
      bodyStartLine: 5,
    });
  });

  it('normalizes CRLF line endings', () => {
    const result = splitFrontmatter('---\r\ndefinition: Example\r\nidentity: domain\r\n---\r\nBody\r\n');
    expect(result).toEqual({ ok: true, data: { definition: 'Example', identity: 'domain' }, body: 'Body\n', bodyStartLine: 5 });
  });

  it('accepts a closing delimiter at EOF or with horizontal whitespace on its own line', () => {
    const unit = '---\ndefinition: Example\nidentity: domain\n---';
    const data = { definition: 'Example', identity: 'domain' };
    expect(splitFrontmatter(unit)).toEqual({ ok: true, data, body: '', bodyStartLine: 5 });
    expect(splitFrontmatter(`${unit}\t \nBody\n---\n`)).toEqual({ ok: true, data, body: 'Body\n---\n', bodyStartLine: 5 });
  });

  it('reports UNIT_FRONTMATTER_MALFORMED when the closing delimiter is missing', () => {
    const result = splitFrontmatter('---\ndefinition: Example\nidentity: domain\n');
    expect(result).toMatchObject({ ok: false, code: 'UNIT_FRONTMATTER_MALFORMED' });
  });

  it('reports UNIT_FRONTMATTER_MALFORMED when the opening delimiter is missing', () => {
    expect(splitFrontmatter('definition: Example\n')).toMatchObject({ ok: false, code: 'UNIT_FRONTMATTER_MALFORMED' });
  });

  it('reports UNIT_FRONTMATTER_MALFORMED for invalid YAML', () => {
    expect(splitFrontmatter('---\na: [1, 2\n---\n')).toMatchObject({ ok: false, code: 'UNIT_FRONTMATTER_MALFORMED' });
  });

  it('reports UNIT_FRONTMATTER_MALFORMED when the document is not a mapping', () => {
    expect(splitFrontmatter('---\n- one\n---\n')).toMatchObject({ ok: false, code: 'UNIT_FRONTMATTER_MALFORMED' });
  });

  it('accepts an empty body', () => {
    expect(splitFrontmatter('---\nidentity: item\n---\n')).toEqual({
      ok: true,
      data: { identity: 'item' },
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
      identity: 'cap.source-reader',
    });
    expect(rendered).toBe([
      '---',
      'identity: cap.source-reader',
      'parent: domain.architecture',
      'definition: Reads source modules',
      '---',
      '',
    ].join('\n'));
  });

  it('places operation before identity for delta units', () => {
    const rendered = renderFrontmatter('element-declaration', { identity: 'a', operation: 'MODIFIED' });
    expect(rendered.split('\n').slice(1, 3)).toEqual(['operation: MODIFIED', 'identity: a']);
  });

  it('omits undefined optional fields and emits explicit null parents', () => {
    expect(renderFrontmatter('element-declaration', { identity: 'a', parent: null, note: undefined }))
      .toBe('---\nidentity: a\nparent: null\n---\n');
  });

  it('renders tags as a block sequence and empty lists inline', () => {
    expect(renderFrontmatter('element-declaration', { identity: 'a', tags: ['b', 'a'] }))
      .toBe('---\nidentity: a\ntags:\n  - b\n  - a\n---\n');
    expect(renderFrontmatter('element-declaration', { tags: [] })).toContain('tags: []');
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
    const values = { identity: 'k', tags: ['b', 'a'] };
    expect(renderFrontmatter('element-declaration', values)).toBe(renderFrontmatter('element-declaration', values));
  });

  it('round-trips through splitFrontmatter', () => {
    const values = { identity: 'id', definition: 'A: definition', parent: null, note: 'k' };
    const result = splitFrontmatter(renderFrontmatter('element-declaration', values));
    expect(result).toEqual({ ok: true, data: values, body: '', bodyStartLine: 7 });
  });
});
