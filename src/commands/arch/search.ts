import type { ElementDeclaration } from '../../core/model/types.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import { invalidArgument } from './failure.js';
import { readValidArchitecture, reportEmptyModel } from './reader.js';

export interface ArchitectureSearchOptions {
  limit?: number;
}

type SearchField = 'identity' | 'definition' | 'section';
type SearchMatchKind = 'exact' | 'substring';

export interface ArchitectureSearchHit {
  field: SearchField;
  match: SearchMatchKind;
  excerpt: string;
  /** The excerpt is a cut of the field text, which has `totalChars` characters. */
  truncated: boolean;
  totalChars: number;
}

export interface ArchitectureSearchMatch {
  rank: number;
  identity: string;
  kind: string;
  parent: string | null;
  hits: ArchitectureSearchHit[];
}

export interface ArchitectureSearchResult {
  query: string;
  matching: {
    mode: 'literal';
    caseSensitive: false;
    fields: Array<{ field: SearchField; match: SearchMatchKind[] }>;
  };
  result: { total: number; returned: number; limit: number | null; truncated: boolean };
  matches: ArchitectureSearchMatch[];
}

const MATCHING: ArchitectureSearchResult['matching'] = {
  mode: 'literal',
  caseSensitive: false,
  fields: [
    { field: 'identity', match: ['exact', 'substring'] },
    { field: 'definition', match: ['substring'] },
    { field: 'section', match: ['substring'] },
  ],
};

const MAX_EXCERPT_CHARS = 160;

const SUBSTRING_RANK = { identity: 1, definition: 2, section: 3 };

function hitPriority(hit: ArchitectureSearchHit): number {
  return hit.match === 'exact' ? 0 : SUBSTRING_RANK[hit.field];
}

interface RankedCandidate {
  declaration: ElementDeclaration;
  hits: ArchitectureSearchHit[];
  rank: number;
}

/** Map a lowercase match back to the original UTF-16 span, including partial hits inside an expansion. */
function originalSpan(text: string, index: number, length: number): [number, number] {
  let offset = 0;
  let folded = 0;
  let start = 0;
  for (const char of text) {
    if (folded <= index) start = offset;
    offset += char.length;
    folded += char.toLowerCase().length;
    if (folded >= index + length) break;
  }
  return [start, offset];
}

function excerptOf(text: string, folded: string, index: number, length: number): Pick<ArchitectureSearchHit, 'excerpt' | 'truncated' | 'totalChars'> {
  const totalChars = text.length;
  if (totalChars <= MAX_EXCERPT_CHARS) return { excerpt: text, truncated: false, totalChars };
  const [from, to] = totalChars === folded.length ? [index, index + length] : originalSpan(text, index, length);
  const center = Math.ceil((from + to) / 2);
  let start = Math.min(totalChars - MAX_EXCERPT_CHARS, Math.max(0, center - MAX_EXCERPT_CHARS / 2));
  let end = start + MAX_EXCERPT_CHARS;
  // A code point spanning either cut must not become an unpaired surrogate.
  if (start > 0 && text.codePointAt(start - 1)! > 0xffff) start++;
  if (text.codePointAt(end - 1)! > 0xffff) end--;
  return { excerpt: text.slice(start, end), truncated: true, totalChars };
}

export async function searchArchitecture(
  projectRoot: string,
  query: string,
  options: ArchitectureSearchOptions = {},
): Promise<ArchitectureSearchResult> {
  const searchQuery = query.trim();
  if (!searchQuery) throw invalidArgument('query', 'The search query is empty.');
  if (options.limit !== undefined && (!Number.isInteger(options.limit) || options.limit < 1)) {
    throw invalidArgument('--limit', 'Option `--limit` requires a positive integer.');
  }

  const model = await readValidArchitecture(projectRoot);
  reportEmptyModel(model);
  const candidates: RankedCandidate[] = [];

  const needle = searchQuery.toLowerCase();
  function addHit(hits: ArchitectureSearchHit[], field: SearchField, text: string): void {
    const candidate = text.toLowerCase();
    const index = candidate.indexOf(needle);
    if (index < 0) return;
    const match = field === 'identity' && candidate === needle ? 'exact' : 'substring';
    hits.push({ field, match, ...excerptOf(text, candidate, index, needle.length) });
  }

  for (const { declaration, sections } of model.elements) {
    const hits: ArchitectureSearchHit[] = [];
    addHit(hits, 'identity', declaration.identity);
    addHit(hits, 'definition', declaration.definition);
    for (const section of sections) addHit(hits, 'section', section.name);

    if (hits.length === 0) continue;
    hits.sort((left, right) => hitPriority(left) - hitPriority(right) || compareCodePoints(left.excerpt, right.excerpt));
    candidates.push({ declaration, hits, rank: hitPriority(hits[0]) });
  }

  candidates.sort((left, right) => left.rank - right.rank
    || compareCodePoints(left.declaration.identity, right.declaration.identity));
  const limited = options.limit === undefined ? candidates : candidates.slice(0, options.limit);

  return {
    query: searchQuery,
    matching: MATCHING,
    result: {
      total: candidates.length,
      returned: limited.length,
      limit: options.limit ?? null,
      truncated: limited.length < candidates.length,
    },
    matches: limited.map(({ declaration, hits }, index) => ({
      rank: index + 1,
      identity: declaration.identity,
      kind: declaration.kind,
      parent: declaration.parent,
      hits,
    })),
  };
}

function matchingRule(matching: ArchitectureSearchResult['matching']): string {
  const fields = matching.fields
    .map(({ field, match }) => `${field} (${match.join(', ')})`)
    .join(', ');
  return `${matching.mode}, case-${matching.caseSensitive ? 'sensitive' : 'insensitive'}; fields: ${fields}`;
}

export function formatArchitectureSearchText(result: ArchitectureSearchResult): string {
  const { total, returned, limit } = result.result;
  const lines = [
    `search "${result.query}" — ${matchingRule(result.matching)}`,
    `${returned} of ${total} shown (${limit === null ? 'no limit' : `limit ${limit}`})`,
  ];
  if (result.matches.length === 0) {
    lines.push('No matches. This is a literal search: try other words or browse with xirang arch outline.');
  }
  for (const match of result.matches) {
    lines.push(`${match.rank}. ${match.identity} [${match.kind}] parent=${match.parent ?? '(none)'}`);
    for (const hit of match.hits) {
      const cut = hit.truncated ? `, excerpt of ${hit.totalChars} chars` : '';
      const excerpt = hit.excerpt.replaceAll('\n', '\n       ');
      lines.push(`   ${hit.field} (${hit.match}${cut}): ${excerpt}`);
    }
  }
  return lines.join('\n');
}
