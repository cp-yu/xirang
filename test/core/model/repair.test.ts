import { expect, it } from 'vitest';
import { parseSemanticModelFiles } from '../../../src/core/model/parser.js';
import { parseSemanticDeltaFiles } from '../../../src/core/model/delta.js';

it.each([
  ['elements/unit.md', '---\nentity: element-declaration\nidentity: [oops\n---'],
  ['metamodel/unit.md', '---\nentity: element-kind\nidentity: [oops\n---'],
  ['metamodel/unit.md', '---\nentity: relationship-kind\nidentity: [oops\n---'],
  ['views/unit.md', '---\nentity: authored-view\nidentity: [oops\n---'],
  ['relationships/unit.yaml', 'relationships: 42'],
])('offers parseable templates for %s without copying unrelated content', (file, broken) => {
  const source = broken.endsWith('---') ? broken + '\n\nUnrelated body' : broken;
  for (const parse of [parseSemanticModelFiles, parseSemanticDeltaFiles]) {
    const { repair } = parse(new Map([[file, source]])).diagnostics[0];
    expect(repair?.fragment).toBe(broken);
    expect(parse(new Map([[file, repair!.template]])).diagnostics).toEqual([]);
  }
});
