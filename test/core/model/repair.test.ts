import { expect, it } from 'vitest';
import { validateCandidateSemanticModel } from '../../../src/core/candidate/validator.js';
import { formatArtifactRepair } from '../../../src/core/artifact-repair.js';
import { decodeSemanticFiles, parseSemanticModelFiles } from '../../../src/core/model/parser.js';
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
    expect(repair?.fragment).toBe(broken.startsWith('---') ? 'identity: [oops' : broken);
    expect(parse(new Map([[file, repair!.template]])).diagnostics).toEqual([]);
  }
});

const file = 'elements/example.md';
const header = '---\nentity: element-declaration\nidentity: x\nkind: k\nparent: root\ndefinition: d\n---\n';

it.each(['\n', '\r\n', '\r'])('isolates source lines across %j endings', eol => {
  const files = (text: string) => new Map([[file, text.replaceAll('\n', eol)]]);
  const formal = parseSemanticModelFiles(files(header + 'outside\n## Specification\n### Section: OK\nbody'));
  expect(formal.diagnostics[0]).toMatchObject({ line: 8, repair: { fragment: 'outside' } });
  const malformed = parseSemanticModelFiles(files(header + '## Specification\n### Section:\nbody'));
  expect(malformed.diagnostics[0].repair?.fragment).toBe('### Section:');
  const delta = parseSemanticDeltaFiles(files(header + '## INVALID Sections\n### Section: OK\nbody'));
  expect(delta.diagnostics.find(issue => issue.code === 'UNSUPPORTED_OPERATION')?.repair?.fragment).toBe('## INVALID Sections');
  const removed = header.replace('entity:', 'operation: REMOVED\nentity:') + '## REMOVED Sections\n### Section: OK\n';
  const issue = parseSemanticDeltaFiles(files(removed)).diagnostics.find(item => item.code === 'UNEXPECTED_REMOVED_CONTENT');
  expect(issue?.repair?.fragment).toBe(['kind: k', 'parent: root', 'definition: d'].join(eol));
});

it('keeps the template without inventing a source for empty files', () => {
  for (const parse of [parseSemanticModelFiles, parseSemanticDeltaFiles]) {
    const { repair } = parse(new Map([[file, '']])).diagnostics[0];
    expect(repair).not.toHaveProperty('fragment');
    expect(formatArtifactRepair(repair!)).not.toContain('Source:');
    expect(parse(new Map([[file, repair!.template]])).diagnostics).toEqual([]);
  }
});

it('retains only the undecodable line in Formal, Candidate and Delta diagnostics', () => {
  const bytes = Buffer.concat([Buffer.from(header), Buffer.from([255]), Buffer.from('\nprivate')]);
  const issues = validateCandidateSemanticModel([{ path: file, bytes }]);
  for (const origin of ['formal', 'delta'] as const) {
    const diagnostics: import('../../../src/core/model/types.js').ModelDiagnostic[] = [];
    expect(decodeSemanticFiles(new Map([[file, bytes]]), diagnostics, origin).size).toBe(0);
    expect(diagnostics[0]).toMatchObject({ line: 8, repair: { fragment: '/w==', scope: 'base64' } });
    expect(diagnostics[0].repair?.template.includes('operation: ADDED')).toBe(origin === 'delta');
  }
  expect(issues).toContainEqual(expect.objectContaining({ code: 'NON_UTF8_UNIT_CONTENT',
    repair: expect.objectContaining({ fragment: '/w==', scope: 'base64' }) }));
});
