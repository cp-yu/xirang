import type { ElementDeclaration } from '../../core/model/types.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import { invalidArgument } from './failure.js';
import { readValidArchitecture, reportEmptyModel } from './reader.js';

export interface ArchitectureSearchOptions {
  limit?: number;
}

type SearchField = 'identity' | 'title' | 'definition' | 'section';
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
  title: string;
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
    { field: 'identity', match: ['exact'] },
    { field: 'title', match: ['exact', 'substring'] },
    { field: 'definition', match: ['substring'] },
    { field: 'section', match: ['substring'] },
  ],
};

const MAX_EXCERPT_CHARS = 160;

interface RankedHit extends ArchitectureSearchHit {
  rank: number;
}

interface RankedCandidate {
  declaration: ElementDeclaration;
  hits: RankedHit[];
  rank: number;
}

function excerptOf(text: string, query: string): Pick<ArchitectureSearchHit, 'excerpt' | 'truncated' | 'totalChars'> {
  const totalChars = text.length;
  if (totalChars <= MAX_EXCERPT_CHARS) return { excerpt: text, truncated: false, totalChars };
  const matchIndex = text.toLowerCase().indexOf(query.toLowerCase());
  const start = Math.max(0, matchIndex - Math.floor((MAX_EXCERPT_CHARS - query.length) / 2));
  const end = Math.min(totalChars, start + MAX_EXCERPT_CHARS);
  return { excerpt: text.slice(Math.max(0, end - MAX_EXCERPT_CHARS), end), truncated: true, totalChars };
}

/** Records one literal hit; returns whether the field text matched. */
function addHit(
  target: RankedHit[],
  query: string,
  field: SearchField,
  text: string,
  rank: number,
  match: SearchMatchKind,
): boolean {
  const candidate = text.toLowerCase();
  const search = query.toLowerCase();
  if (match === 'exact' ? candidate !== search : !candidate.includes(search)) return false;
  target.push({ field, match, ...excerptOf(text, query), rank });
  return true;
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

  for (const element of model.elements) {
    const declaration = element.declaration;
    const hits: RankedHit[] = [];
    addHit(hits, searchQuery, 'identity', declaration.identity, 0, 'exact');
    if (!addHit(hits, searchQuery, 'title', declaration.title, 1, 'exact')) {
      addHit(hits, searchQuery, 'title', declaration.title, 2, 'substring');
    }
    addHit(hits, searchQuery, 'definition', declaration.definition, 3, 'substring');
    for (const section of element.sections) {
      addHit(hits, searchQuery, 'section', section.name, 4, 'substring');
    }

    if (hits.length === 0) continue;
    hits.sort((left, right) => left.rank - right.rank
      || compareCodePoints(left.field, right.field)
      || compareCodePoints(left.excerpt, right.excerpt));
    candidates.push({ declaration, hits, rank: hits[0].rank });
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
      title: declaration.title,
      parent: declaration.parent,
      hits: hits.map(({ rank: _rank, ...hit }) => hit),
    })),
  };
}

function matchingRule(matching: ArchitectureSearchResult['matching']): string {
  const fields = matching.fields
    .map(({ field, match }) => (match.length === 1 && match[0] === 'exact' ? `${field} (exact)` : field))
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
    lines.push(`${match.rank}. ${match.identity} [${match.kind}] "${match.title}" parent=${match.parent ?? '(none)'}`);
    for (const hit of match.hits) {
      const cut = hit.truncated ? `, excerpt of ${hit.totalChars} chars` : '';
      const excerpt = hit.excerpt.replaceAll('\n', '\n       ');
      lines.push(`   ${hit.field} (${hit.match}${cut}): ${excerpt}`);
    }
  }
  return lines.join('\n');
}
