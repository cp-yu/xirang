import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { formatArchitectureSearchText, searchArchitecture } from '../../src/commands/arch/search.js';
import { minimalModel, writeProjectModel } from '../helpers/model-fixture.js';
import { runCLI } from '../helpers/run-cli.js';

const LONG_DEFINITION = `First paragraph ${'界'.repeat(130)}.\n\nSecond paragraph contains UnicodeNeedle.`;

describe('architecture search', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-search-'));
    await writeProjectModel(root, minimalModel({
      elements: [
        {
          identity: 'cap.impact',
          title: 'Impact Sweeper',
          definition: 'Collects architecture context across the full project boundary.',
          sections: [
            '## Contract',
            '',
            '### Section: Impact behavior',
            'The system SHALL behave.',
            '',
            '```md',
            '### Section: FencedOnlyToken',
            'Example only.',
            '```',
            '',
            '#### Existing behavior',
            '- **WHEN** invoked',
            '- **THEN** behavior is preserved',
          ].join('\n'),
        },
        { identity: 'cap.exact', definition: 'Exact identity candidate definition.' },
        { identity: 'z.cap.exact', definition: 'Partial identity.' },
        { identity: 'a.section-only', definition: 'Other candidate.', sections: '## Contract\n\n### Section: cap.exact\n\nKeep the result.' },
        { identity: 'cap.definition-only', title: 'Definition Candidate', definition: 'Contains cap.exact in the full Definition.' },
        { identity: 'cap.alpha', title: 'Match Alpha', definition: 'First stable match definition.' },
        { identity: 'cap.zeta', title: 'Match Zeta', definition: 'Second stable match definition.' },
        {
          identity: 'cap.long',
          title: 'Long Definition',
          definition: LONG_DEFINITION,
        },
      ],
    }));
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('returns a finite candidate projection with one hit per matching field', async () => {
    const result = await searchArchitecture(root, 'Impact');

    expect(result.query).toBe('Impact');
    expect(result.matches).toHaveLength(1);
    expect(result.matches[0]).toMatchObject({
      rank: 1,
      identity: 'cap.impact',
      kind: 'capability',
      parent: 'root',
    });
    expect(result.matches[0].hits).toEqual([
      { field: 'identity', match: 'substring', excerpt: 'cap.impact', truncated: false, totalChars: 10 },
      { field: 'section', match: 'substring', excerpt: 'Impact behavior', truncated: false, totalChars: 15 },
    ]);
    expect(Object.keys(result.matches[0]).sort()).toEqual(['hits', 'identity', 'kind', 'parent', 'rank']);
    expect(JSON.stringify(result)).not.toMatch(/sections|The system SHALL|Collects architecture context/);
  });

  it('echoes the matching rule and reports the result window', async () => {
    const result = await searchArchitecture(root, 'Match', { limit: 1 });

    expect(result.matching).toMatchObject({ mode: 'literal', caseSensitive: false });
    expect(result.matching.fields.map(item => item.field)).toEqual(['identity', 'definition', 'section']);
    expect(result.result).toEqual({ total: 2, returned: 1, limit: 1, truncated: true });
    expect((await searchArchitecture(root, 'Match')).result).toEqual({ total: 2, returned: 2, limit: null, truncated: false });
    expect((await searchArchitecture(root, 'Match', { limit: 5 })).result).toEqual({ total: 2, returned: 2, limit: 5, truncated: false });
  });

  it('sorts by strongest match then stable identity and applies limit afterward', async () => {
    const exact = await searchArchitecture(root, 'cap.exact', { limit: 1 });
    const exactUnlimited = await searchArchitecture(root, 'cap.exact');
    expect(exact.matches).toEqual(exactUnlimited.matches.slice(0, 1));
    expect(exact.matches.map(match => match.identity)).toEqual(['cap.exact']);
    expect(exact.result.total).toBe(4);
    expect(exactUnlimited.matches.map(match => match.identity)).toEqual([
      'cap.exact', 'z.cap.exact', 'cap.definition-only', 'a.section-only',
    ]);
    expect(exactUnlimited.matches.map(match => match.rank)).toEqual([1, 2, 3, 4]);
    expect(exact.matches[0].hits[0]).toMatchObject({ field: 'identity', match: 'exact', excerpt: 'cap.exact' });
    // Whole-field matches outside identity still use the substring rule.
    expect(exactUnlimited.matches.at(-1)?.hits).toMatchObject([
      { field: 'section', match: 'substring', excerpt: 'cap.exact' },
    ]);

    const stable = await searchArchitecture(root, 'Match', { limit: 1 });
    const stableUnlimited = await searchArchitecture(root, 'Match');
    expect(stable.matches).toEqual(stableUnlimited.matches.slice(0, 1));
    expect(stable.matches.map(match => match.identity)).toEqual(['cap.alpha']);
  });

  it('keeps limited search projections as prefixes at limit boundaries', async () => {
    const unlimited = await searchArchitecture(root, 'Match');

    for (const limit of [1, unlimited.result.total, unlimited.result.total + 1]) {
      const limited = await searchArchitecture(root, 'Match', { limit });
      expect(limited.matches).toEqual(unlimited.matches.slice(0, limit));
      expect(limited.result.total).toBe(unlimited.result.total);
      expect(limited.result.truncated).toBe(limit < unlimited.result.total);
    }
  });

  it('marks a cut Definition excerpt with its original length', async () => {
    const result = await searchArchitecture(root, 'UnicodeNeedle');

    expect(result.matches).toHaveLength(1);
    expect(result.matches[0].hits).toHaveLength(1);
    const [hit] = result.matches[0].hits;
    expect(hit).toMatchObject({ field: 'definition', match: 'substring', truncated: true, totalChars: LONG_DEFINITION.length });
    expect(hit.excerpt).toContain('UnicodeNeedle');
    expect(hit.excerpt.length).toBeLessThan(200);
    expect(formatArchitectureSearchText(result)).toContain(String(LONG_DEFINITION.length));
  });

  it.each([
    ['I', 'NeedleXyz', 'NEEDLEXYZ'],
    ['İ', 'NeedleXyz', 'NEEDLEXYZ'],
    ['İΣ😀', 'Straße', 'straße'],
    ['İ', 'İ'.repeat(90) + 'Xyz', 'i\u0307'.repeat(90) + 'xyz'],
    ['I', 'i\u0307'.repeat(77) + 'Xyz', 'İ'.repeat(77) + 'xyz'],
  ])('locates the original hit after case conversion (case %#)', async (prefix, original, query) => {
    const text = prefix.repeat(100) + original + 'z'.repeat(200);
    await writeProjectModel(root, minimalModel({ elements: [
      { identity: 'a.section', sections: `## Contract\n\n### Section: ${text}\n\nKeep this behavior.` },
      { identity: 'z.definition', definition: text },
    ] }));
    const result = await searchArchitecture(root, query);
    expect(result.matches.map(m => m.identity)).toEqual(['z.definition', 'a.section']);
    expect((await searchArchitecture(root, query, { limit: 1 })).matches).toEqual(result.matches.slice(0, 1));
    for (const { hits: [hit] } of result.matches) {
      expect(hit).toMatchObject({ match: 'substring', truncated: true, totalChars: text.length });
      expect(hit.excerpt).toContain(original);
      expect(text).toContain(hit.excerpt);
    }
  });

  it('keeps both ends of excerpts on code point boundaries', async () => {
    const definition = '😀'.repeat(90) + 'Needle' + '😀'.repeat(90);
    await writeProjectModel(root, minimalModel({ elements: [{ identity: 'emoji', definition }] }));
    const result = await searchArchitecture(root, 'needle');
    const { excerpt } = result.matches.find(match => match.identity === 'emoji')!.hits[0];
    expect(excerpt).toContain('Needle');
    expect(definition).toContain(excerpt);
    expect(excerpt).toBe(Buffer.from(excerpt).toString());
  });

  it('ignores title metadata and only reports the strongest identity hit', async () => {
    expect((await searchArchitecture(root, 'Impact Sweeper')).matches).toEqual([]);
    const result = await searchArchitecture(root, 'CAP.LONG');
    expect(result.matches[0].hits).toEqual([
      expect.objectContaining({ match: 'exact', truncated: false }),
    ]);
  });

  it('keeps complete Declaration text behind explicit arch query', async () => {
    const results = [
      await searchArchitecture(root, 'cap.exact'),
      await searchArchitecture(root, 'cap.long'),
      await searchArchitecture(root, 'Impact behavior'),
    ];

    for (const result of results) {
      expect(formatArchitectureSearchText(result)).not.toContain('Exact identity candidate definition.');
    }
    expect(formatArchitectureSearchText(results[1])).not.toContain(LONG_DEFINITION);
    expect(formatArchitectureSearchText(results[1])).toContain('cap.long');
  });

  it('shows the same window and rule in text as in the result', async () => {
    const result = await searchArchitecture(root, 'Match', { limit: 1 });
    const text = formatArchitectureSearchText(result);

    expect(text).toContain('1 of 2 shown');
    expect(text).toContain('cap.alpha');
    expect(text).not.toContain('cap.zeta');
    expect(text).toMatch(/case-insensitive/);
  });

  it('returns identical matches and ordering across process locale settings', async () => {
    const originalLang = process.env.LANG;
    try {
      const results = [];
      for (const locale of ['en_US.UTF-8', 'tr_TR.UTF-8', 'sv_SE.UTF-8']) {
        process.env.LANG = locale;
        results.push(await searchArchitecture(root, 'IMPACT'));
      }

      expect(results[1]).toEqual(results[0]);
      expect(results[2]).toEqual(results[0]);
      expect(results[0].matches.map(match => match.identity)).toEqual(['cap.impact']);
      expect(results[0].matches[0].hits[0]).toMatchObject({ field: 'identity', match: 'substring', excerpt: 'cap.impact' });
    } finally {
      if (originalLang === undefined) delete process.env.LANG;
      else process.env.LANG = originalLang;
    }
  });

  it('returns empty matches that still echo the rule, without semantic inference', async () => {
    const result = await searchArchitecture(root, 'scanner');

    expect(result).toMatchObject({ query: 'scanner', matches: [], result: { total: 0, returned: 0, limit: null, truncated: false } });
    expect(result.matching.mode).toBe('literal');
    expect(await searchArchitecture(root, 'FencedOnlyToken')).toMatchObject({ matches: [], result: { total: 0 } });
    expect(formatArchitectureSearchText(result)).toContain('scanner');
  });

  it('rejects an empty query or invalid limit as ARGUMENT_INVALID', async () => {
    await expect(searchArchitecture(root, '  ')).rejects.toMatchObject({ code: 'ARGUMENT_INVALID' });
    for (const limit of [0, -1, 1.5, Number.NaN]) {
      await expect(searchArchitecture(root, 'Match', { limit })).rejects.toMatchObject({ code: 'ARGUMENT_INVALID' });
    }
    const cli = await runCLI(['arch', 'search', 'Match', '--limit', 'abc', '--json'], { cwd: root });
    expect(cli.exitCode).toBe(1);
    expect(JSON.parse(cli.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'ARGUMENT_INVALID' }] });
  });

  it('reports an empty Semantic Model as info MODEL_EMPTY instead of data guidance', async () => {
    const empty = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-search-empty-'));
    try {
      await fs.mkdir(path.join(empty, '.xirang', 'model'), { recursive: true });
      await fs.writeFile(path.join(empty, '.xirang', 'config.yaml'), 'schema: semantic-model\n');
      const cli = await runCLI(['arch', 'search', 'anything', '--json'], { cwd: empty });
      const output = JSON.parse(cli.stdout);

      expect(cli.exitCode).toBe(0);
      expect(output.data.matches).toEqual([]);
      expect(output.data).not.toHaveProperty('guidance');
      expect(output.data).not.toHaveProperty('diagnostics');
      expect(output.diagnostics).toEqual([expect.objectContaining({ code: 'MODEL_EMPTY', level: 'info' })]);
    } finally {
      await fs.rm(empty, { recursive: true, force: true });
    }
  });

  it('reads only the Semantic Model without changing the project', async () => {
    const changeDir = path.join(root, '.xirang', 'changes', 'active', 'elements');
    await fs.mkdir(changeDir, { recursive: true });
    await fs.writeFile(path.join(changeDir, 'cap.impact.md'),
      `---\noperation: MODIFIED\nentity: element-declaration\nidentity: cap.impact\n---\n\n## ADDED Sections\n\n### Section: ChangeOnlyToken\nIt SHALL hold.\n`);
    const sourceDir = path.join(root, 'src');
    await fs.mkdir(sourceDir, { recursive: true });
    await fs.writeFile(path.join(sourceDir, 'code.ts'), 'export const CodeOnlyToken = true;\n');
    const before = await fs.readdir(root, { recursive: true });

    expect((await searchArchitecture(root, 'ChangeOnlyToken')).matches).toEqual([]);
    expect((await searchArchitecture(root, 'CodeOnlyToken')).matches).toEqual([]);
    expect(await fs.readdir(root, { recursive: true })).toEqual(before);
  });
});
