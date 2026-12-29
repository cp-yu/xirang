import type { Command } from 'commander';
import { compareCodePoints } from '../../utils/stable-order.js';
import { cliLiteral } from '../../utils/cli-text.js';
import { requireElementIdentities } from './element-lookup.js';
import { invalidArgument } from './failure.js';
import { numberOption, query } from './reader.js';

const fields = ['identity', 'definition', 'section', 'tags', 'body', 'note'] as const;
type Field = typeof fields[number];
interface Hit { identity: string; field: Field; section?: string; line: number; text: string }

export function registerElements(group: Command): void {
  query(group.command('get-elements <identities...>').description('Read complete Element Declarations and Contracts, without expanding related Elements.'),
    (model, ids) => {
      const identities = [...new Set(ids)].sort(compareCodePoints);
      requireElementIdentities([model], identities);
      const byId = new Map(model.elements.map(e => [e.declaration.identity, e]));
      const elements = identities.map(id => {
        const { declaration, sections } = byId.get(id)!;
        return { entity: 'element', ...declaration, contract: { sectionCount: sections.length,
          sections: sections.map(({ name, body }) => ({ title: name, body })) } };
      });
      return { elements };
    }, ({ elements }) => elements.map(e => [
      `# element ${e.identity}`, `parent: ${e.parent ?? '(none)'}`, `definition: ${e.definition}`,
      ...(e.tags ? [`tags: ${JSON.stringify(e.tags)}`] : []), ...(e.note !== undefined ? [`note: ${e.note}`] : []),
      `## Contract (${e.contract.sectionCount} sections)`,
      ...e.contract.sections.map(s => `### Section: ${s.title}\n\n${s.body}`),
    ].join('\n')).join('\n\n'));

  query(group.command('search-elements [query]').description('Find every matching line by case-insensitive literal substring or filter Elements by tag. Supply query or --tag or both.')
    .option('--tag <tag>', 'Require an exact tag value, ignoring case. Alone, list one match per Element.')
    .option('--limit <n>', 'Return the first n matching lines after field and identity ordering (positive integer).'),
  (model, [keyword], options) => {
    const tag: string | undefined = options.tag;
    if (keyword === undefined && tag === undefined) throw invalidArgument('query', 'Provide a query or --tag.');
    if (keyword !== undefined && !keyword.trim()) throw invalidArgument('query', 'Provide a non-empty query.');
    if (tag !== undefined && !tag.trim()) throw invalidArgument('--tag', 'Provide a non-empty tag.');
    const needle = keyword?.toLowerCase();
    const limit = options.limit === undefined ? null : numberOption('--limit', options.limit, 1);
    const hits: Hit[] = [];
    for (const { declaration: { identity, definition, tags, note }, sections } of model.elements) {
      const matched = tags?.find(value => value.toLowerCase() === tag?.toLowerCase());
      if (tag !== undefined && matched === undefined) continue;
      if (needle === undefined) {
        hits.push({ identity, field: 'tags', line: 1, text: matched! });
        continue;
      }
      const scan = (field: Field, value: string, section?: string) => {
        value.split(/\r\n?|\n/).forEach((text, i) => {
          if (text.toLowerCase().includes(needle)) hits.push({ identity, field, section, line: i + 1, text });
        });
      };
      scan('identity', identity);
      scan('definition', definition);
      for (const { name, body } of sections) {
        scan('section', name, name);
        scan('body', body, name);
      }
      for (const value of tags ?? []) scan('tags', value);
      if (note !== undefined) scan('note', note);
    }
    const rank = (hit: Hit) => hit.field === 'identity' && hit.identity.toLowerCase() === needle ? -1 : fields.indexOf(hit.field);
    hits.sort((a, b) => rank(a) - rank(b) || compareCodePoints(a.identity, b.identity));
    const matches = limit === null ? hits : hits.slice(0, limit);
    return { query: keyword, tag, matching: { caseSensitive: false, fields: keyword === undefined ? ['tags'] : fields,
      ...(keyword !== undefined && { mode: 'literal' }), ...(tag !== undefined && { tag: 'exact' }) },
      result: { total: hits.length, returned: matches.length, limit, truncated: matches.length < hits.length }, matches };
  }, ({ query: keyword, tag, matching, result, matches }) => [
    `Case-insensitive; ${keyword === undefined ? '' : `literal ${cliLiteral(keyword)}; `}${tag === undefined ? '' : `exact tag ${cliLiteral(tag)}; `}fields: ${matching.fields.join(', ')}`,
    `Matches: ${result.returned}/${result.total}; limit: ${result.limit ?? 'none'}; truncated: ${result.truncated}`,
    ...(matches.length ? matches.map(hit => `${hit.identity}:${hit.field}${hit.section ? ` [${hit.section}]` : ''}:${hit.line}: ${keyword === undefined ? JSON.stringify(hit.text) : hit.text}`)
      : ['No matches. Try another term or browse with `xirang model show-outline`.']),
  ].join('\n'));
}
