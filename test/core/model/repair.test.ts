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
  expect(issue?.line).toBe(5);
  expect(issue?.repair?.fragment).toBe(['kind: k', 'parent: root', 'definition: d'].join(eol));
});

it('leaves a well-formed missing kind to semantic validation', () => {
  const source = header.replace('kind: k', 'kind: missing');
  expect(parseSemanticModelFiles(new Map([[file, source]])).diagnostics).toEqual([]);
  const issues = validateCandidateSemanticModel([{ path: file, bytes: Buffer.from(source) }]);
  const issue = issues.find(item => item.code === 'UNDECLARED_ELEMENT_KIND');
  expect(issue).toBeDefined();
  expect(issue?.repair).toBeUndefined();
});

it.each(['--- # private', '---- # private', '---oops\t# private'])('isolates an invalid frontmatter marker %s', marker => {
  for (const eol of ['\n', '\r\n', '\r']) {
    for (const index of [0, 6]) {
      const lines = (header + '## Specification\n---\n').split('\n');
      lines[index] = marker;
      const issues = issuesFor(file, lines.join(eol), 'MALFORMED_FRONTMATTER');
      // Without the opening marker a Delta is parsed as a YAML container.
      if (!index) issues.pop();
      for (const [i, issue] of issues.entries()) {
        expect(issue).toMatchObject({ line: index + (i === 2 ? 2 : 1),
          repair: { fragment: marker.split(/\s/)[0], scope: 'uncertain' } });
        expect(JSON.stringify(issue)).not.toContain('private');
      }
    }
  }
});

it.each([
  ['relationships: []\n---\n# personal\nrelationships: private', '---'],
  ['relationships: []\n--- {relationships: private}', '---'],
  ['relationships: [\n - foo # personal\n - bar # private\n ]', '-'],
])('locates the first failing token in a relationship container %s', (source, fragment) => {
  for (const eol of ['\n', '\r\n', '\r']) {
    for (const issue of issuesFor('relationships/unit.yaml', source.replaceAll('\n', eol), 'MALFORMED_UNIT')) {
      expect(issue).toMatchObject({ line: 2, repair: { fragment } });
      expect(JSON.stringify(issue)).not.toMatch(/private|personal/);
    }
  }
});

it.each(['\t', '\t\t', '\t  '])('preserves the YAML indentation token %j and its file line', fragment => {
  for (const eol of ['\n', '\r\n', '\r']) {
    const unit = header.replace('kind: k', fragment + 'kind: k').replaceAll('\n', eol);
    for (const [index, issue] of issuesFor(file, unit, 'MALFORMED_FRONTMATTER').entries()) {
      expect(issue).toMatchObject({ line: index === 2 ? 5 : 4, repair: { fragment } });
    }
    const container = 'relationships:' + eol + fragment + '- source: x';
    for (const issue of issuesFor('relationships/unit.yaml', container, 'MALFORMED_UNIT')) {
      expect(issue).toMatchObject({ line: 2, repair: { fragment } });
    }
  }
});

function issuesFor(path: string, formal: string, code: string) {
  const delta = formal.replace(/^---(\r\n?|\n)(\{)?/, (_, eol, flow) =>
    '---' + eol + (flow ? '{operation: ADDED, ' : 'operation: ADDED' + eol));
  return [
    parseSemanticModelFiles(new Map([[path, formal]])).diagnostics,
    validateCandidateSemanticModel([{ path, bytes: Buffer.from(formal) }]),
    parseSemanticDeltaFiles(new Map([[path, delta]])).diagnostics,
  ].map(issues => issues.find(issue => issue.code === code));
}

it.each([
  ['metamodel/k.md', 'element-kind', 'parents', 'INVALID_KIND_CONSTRAINT'],
  ['metamodel/k.md', 'element-kind', 'children', 'INVALID_KIND_CONSTRAINT'],
  ['metamodel/k.md', 'relationship-kind', 'sourceKinds', 'INVALID_KIND_CONSTRAINT'],
  ['metamodel/k.md', 'relationship-kind', 'targetKinds', 'INVALID_KIND_CONSTRAINT'],
  ['views/v.md', 'authored-view', 'include', 'INVALID_VIEW_INCLUDE'],
  ['views/v.md', 'authored-view', 'exclude', 'INVALID_VIEW_EXCLUDE'],
])('isolates the invalid identity in %s %s %s', (path, entity, field, code) => {
  const extra = entity === 'element-kind' ? 'contract: required\n' : field === 'exclude' ? 'include: "*"\n' : '';
  for (const [list, fragment] of [
    ['\n  -', '-'],
    ['\n  - # todo\n  - last', '-'],
    ['\n  - first # note\n  - # todo\n  - last', '-'],
    ['\r\n  - first\r\n  - # todo', '-'],
    ['\n  - first\n  - null # explicit', 'null'],
    ['\n  - ""', '""'],
    ['\n  - first\n  - &empty # private\n  - last', '-'],
    [' [bad name]', 'bad name'],
    [' [first, bad name, last]', 'bad name'],
    ['\n  - first # my-note\n  - bad name # private\n  - last', 'bad name'],
    [' [first, last, 123]', '123'],
    ['\r\n  - valid # note\r\n  - "bad name"\r\n  - next', '"bad name"'],
  ]) {
    const source = '---\nentity: ' + entity + '\nidentity: x\n' + extra + field + ':' + list + '\n---';
    const issues = issuesFor(path, source, code);
    const modified = source.replace('---\n', '---\noperation: MODIFIED\n');
    issues.push(parseSemanticDeltaFiles(new Map([[path, modified]])).diagnostics.find(issue => issue.code === code));
    for (const [index, issue] of issues.entries()) {
      if (fragment === '-') {
        const line = source.split(/\r?\n/).findIndex(row => /^  -(?: &empty)?(?: #.*)?$/.test(row)) + 1;
        expect.soft(issue?.line).toBe(line + (index >= 2 ? 1 : 0));
      }
      expect.soft(issue?.repair?.fragment, list).toBe(fragment);
      expect.soft(issue?.repair).not.toHaveProperty('scope');
    }
  }
});

it.each([
  [file, '---\n{entity: element-declaration, identity: x, kind: k, definition: data, title}\n---', 'INVALID_ELEMENT_TITLE', 'title'],
  ['metamodel/k.md', '---\nentity: element-kind\nidentity: k\ncontract: required\nnodePresentation: {shape: rectangle, "color"}\n---', 'INVALID_NODE_PRESENTATION', '"color"'],
  ['relationships/unit.yaml', 'relationships: [{source: a, kind: uses, target}]', 'MALFORMED_UNIT', 'target'],
  ...['123', '[k]', '"bad kind"'].map(value => [file, header.replace('kind: k', 'kind: ' + value), 'INVALID_ELEMENT_KIND', 'kind: ' + value]),
  [file, header.replace('parent: root', 'parent: bad parent'), 'INVALID_ELEMENT_PARENT', 'parent: bad parent'],
  ...['source', 'kind', 'target'].map(field => ['relationships/unit.yaml',
    'relationships: [{source: x, kind: x, target: x}]'.replace(field + ': x', field + ': bad name'), 'INVALID_IDENTITY', field + ': bad name']),
  ['views/v.md', '---\nentity: authored-view\nidentity: v\ninclude: "*"\nof: bad name\n---', 'INVALID_VIEW_OF', 'of: bad name'],
  [file, header.replace('parent: root', 'parent: 42'), 'INVALID_ELEMENT_PARENT', 'parent: 42'],
  [file, header.replace('parent: root', 'title: 42'), 'INVALID_ELEMENT_TITLE', 'title: 42'],
  [file, header.replace('element-declaration', 'not-an-entity'), 'UNKNOWN_ENTITY', 'entity: not-an-entity'],
  [file, header.replace('identity: x', 'identity: ""'), 'MISSING_IDENTITY', 'identity: ""'],
  [file, header.replace('definition: d', 'definition: ""'), 'MISSING_ELEMENT_DEFINITION', 'definition: ""'],
  ['metamodel/k.md', '---\nentity: element-kind\nidentity: k\ncontract: bogus\n---', 'MISSING_CONTRACT', 'contract: bogus'],
  ['metamodel/k.md', '---\nentity: element-kind\nidentity: k\ncontract: required\nroot: wrong\n---', 'INVALID_KIND_ROOT', 'root: wrong'],
  ['metamodel/k.md', '---\nentity: element-kind\nidentity: k\ncontract: required\nnodePresentation:\n  shape: rectangle # private-note\n  color: invalid\n---', 'INVALID_NODE_PRESENTATION', 'color: invalid'],
  ['metamodel/r.md', '---\nentity: relationship-kind\nidentity: r\npresentation: {color: blue, line: wrong}\n---', 'INVALID_RELATIONSHIP_PRESENTATION', 'line: wrong'],
  ['metamodel/r.md', '---\nentity: relationship-kind\nidentity: r\npresentation:\n  odd.key: yes\n---', 'INVALID_RELATIONSHIP_PRESENTATION', 'odd.key: yes'],
  ['views/v.md', '---\nentity: authored-view\nidentity: v\ninclude: 42\n---', 'INVALID_VIEW_INCLUDE', 'include: 42'],
  ['relationships/unit.yaml', 'relationships:\n  - source: x # private-note\n    kind: uses\n\n    target: 42\n', 'MALFORMED_UNIT', 'target: 42'],
])('locates %s field %s without siblings or comments', (path, input, code, fragment) => {
  for (const eol of ['\n', '\r\n', '\r']) {
    const source = input.replace(fragment + '\n', fragment + ' # private-note\n').replaceAll('\n', eol);
    for (const issue of issuesFor(path, source, code)) {
      expect(issue?.repair?.fragment).toBe(fragment);
      expect(issue?.repair).not.toHaveProperty('scope');
      expect(JSON.stringify(issue)).not.toContain('private-note');
    }
  }
});

it.each([
  ['metamodel/k.md', '---\nentity: element-kind\nidentity: k\nparents: [a]\n---', 'MISSING_CONTRACT', 'identity: k'],
  [file, header.replace('identity: x\n', ''), 'MISSING_IDENTITY', 'entity: element-declaration'],
  ['metamodel/k.md', '---\nentity: element-kind\nidentity: k\n---', 'MISSING_CONTRACT', 'identity: k'],
  ['relationships/unit.yaml', 'relationships:\n  - source: x\n    kind: uses\n  - source: y\n    kind: uses\n    target: z\n', 'MALFORMED_UNIT', 'source: x'],
])('identifies the containing mapping for absent fields in %s', (path, input, code, marker) => {
  for (const issue of issuesFor(path, input, code)) {
    expect(issue?.repair).toMatchObject({ scope: 'uncertain', fragment: expect.stringContaining(marker) });
    expect(issue?.repair?.fragment).not.toContain('source: y');
  }
});

it.each([
  [file, header.replace('parent: root', 'title:\n  - "# literal" # private'), 'INVALID_ELEMENT_TITLE', 'title:\n  - "# literal"'],
  ['relationships/unit.yaml', '- source: a\n  target: b # private', 'MALFORMED_UNIT', '- source: a\n  target: b'],
])('excludes the final block comment in %s', (path, input, code, expected) => {
  for (const eol of ['\n', '\r\n', '\r']) {
    for (const issue of issuesFor(path, input.replaceAll('\n', eol), code)) {
      expect(issue?.repair?.fragment).toBe(expected.replaceAll('\n', eol));
    }
  }
});

it.each(['|- # personal-note\n    invalid', '>2- # personal-note\n    invalid'])('excludes header comments from model diagnostics for %s', value => {
  const source = header.replace('parent: root', 'title:\n  - ' + value);
  for (const issue of issuesFor(file, source, 'INVALID_ELEMENT_TITLE')) {
    expect(issue?.repair).toMatchObject({ fragment: 'title:\n  - ' + value.split(' ')[0], scope: 'uncertain' });
  }
});

it.each(['\n', '\r\n', '\r'])('preserves hashes in block content and limits removed-field excerpts across %j endings', eol => {
  const field = 'title:\n  - |-\n    text # literal';
  const input = header.replace('parent: root', field).replaceAll('\n', eol);
  for (const issue of issuesFor(file, input, 'INVALID_ELEMENT_TITLE')) {
    expect(issue?.repair?.fragment).toBe(field.replaceAll('\n', eol));
    expect(issue?.repair).not.toHaveProperty('scope');
  }
  const removed = ['---', 'operation: REMOVED', 'entity: element-declaration', 'identity: x',
    'definition: >- # personal-note', '  extra', '---', ''].join(eol);
  const issues = parseSemanticDeltaFiles(new Map([[file, removed]])).diagnostics;
  expect(issues.find(item => item.code === 'UNEXPECTED_REMOVED_CONTENT')?.repair)
    .toMatchObject({ fragment: 'definition: >-', scope: 'uncertain' });
});

it.each(['', '\n', ' # private-note\n', '\n# private-note\n', '\n  - source: y\n    kind: reads\n    target: z\n'])(
  'excludes trailing context from relationship messages and fragments %j', tail => {
    for (const eol of ['\n', '\r\n', '\r']) {
      const source = ('relationships:\n  - source: x\n    kind: reads\n    target: [oops' + tail).replaceAll('\n', eol);
      for (const issue of issuesFor('relationships/unit.yaml', source, 'MALFORMED_UNIT')) {
        expect(issue?.repair).toMatchObject({ fragment: 'target: [oops', scope: 'uncertain' });
        expect(JSON.stringify(issue)).not.toMatch(/private-note|source: y/);
      }
    }
  },
);

it.each([
  [file, '---\n{entity: element-declaration, parent: private, kind: [bad}\n---', 'MALFORMED_FRONTMATTER', 'kind: [bad'],
  ['relationships/unit.yaml', 'relationships: [private, {source: bad]', 'MALFORMED_UNIT', '{source: bad'],
])('isolates mismatched flow delimiters in %s', (path, source, code, fragment) => {
  for (const issue of issuesFor(path, source, code)) {
    expect(issue?.repair).toMatchObject({ fragment, scope: 'uncertain' });
    expect(JSON.stringify(issue)).not.toContain('private');
  }
});

it.each(['{one:', '{one', '{one: "# literal"', '{one: [two]', '[one,'])('excludes comment tokens from unclosed %s', value => {
  for (const eol of ['\n', '\r\n', '\r']) {
    const source = ['relationships:', '  - source: x', '    kind: uses', '    target: ' + value + ' # private-note',
      '  - source: y', '    kind: uses', '    target: z'].join(eol);
    for (const issue of issuesFor('relationships/unit.yaml', source, 'MALFORMED_UNIT')) {
      expect(issue?.repair).toMatchObject({ fragment: 'target: ' + value, scope: 'uncertain' });
      expect(JSON.stringify(issue)).not.toMatch(/private-note|source: y/);
    }
  }
});

it.each([
  [file, header.replace('parent: root', 'title: *missing # private-note'), 'MALFORMED_FRONTMATTER', '*missing'],
  ['relationships/unit.yaml', 'relationships: [{source: x, kind: uses, target: *missing}] # private-note', 'MALFORMED_UNIT', '*missing'],
  ['relationships/unit.yaml', '- one\n- two\n', 'MALFORMED_UNIT', '- one\n- two'],
])('preserves conversion or root evidence in %s', (path, input, code, fragment) => {
  for (const eol of ['\n', '\r\n', '\r']) {
    for (const issue of issuesFor(path, input.replaceAll('\n', eol), code)) {
      expect(issue?.repair?.fragment).toBe(fragment.replaceAll('\n', eol));
      expect(JSON.stringify(issue)).not.toMatch(/private-note|definition: d/);
    }
  }
});

it.each([
  ['target: bad name', 'INVALID_IDENTITY', 'target: bad name'],
  ['target: 123', 'MALFORMED_UNIT', 'target: 123'],
  ['target: *bad', 'MALFORMED_UNIT', '*bad'],
  ['target: "bad', 'MALFORMED_UNIT', 'target: "bad'],
  ["target: 'bad", 'MALFORMED_UNIT', "target: 'bad"],
  ['target: [oops', 'MALFORMED_UNIT', 'target: [oops'],
  ['odd: value\n    target: y', 'UNSUPPORTED_RELATIONSHIP_FIELD', 'odd: value'],
])('aligns the relationship line with %s', (field, code, fragment) => {
  const raw = 'relationships:\n  - source: x\n    kind: uses\n    ' + field + '\n# private\n';
  for (const eol of ['\n', '\r\n', '\r']) {
    for (const issue of issuesFor('relationships/unit.yaml', raw.replaceAll('\n', eol), code)) {
      expect(issue).toMatchObject({ line: 4, repair: { fragment } });
    }
  }
});

it.each(['INVALID', 'MODIFIED'])('locates the invalid relationship operation %s', operation => {
  const raw = 'relationships:\n  - source: x\n    kind: uses\n    target: y\n    operation: ' + operation;
  const { diagnostics } = parseSemanticDeltaFiles(new Map([['relationships/unit.yaml', raw]]));
  expect(diagnostics[0]).toMatchObject({ line: 5, repair: { fragment: 'operation: ' + operation } });
});

it.each([
  ['kind: *missing', 'MALFORMED_FRONTMATTER', '*missing'],
  ['kind: bad name', 'INVALID_ELEMENT_KIND', 'kind: bad name'],
  ['kind: [bad]', 'INVALID_ELEMENT_KIND', 'kind: [bad]'],
  ['kind: "bad', 'MALFORMED_FRONTMATTER', 'kind: "bad'],
  ["kind: 'bad", 'MALFORMED_FRONTMATTER', "kind: 'bad"],
])('keeps the frontmatter line and source together for %s', (field, code, fragment) => {
  for (const eol of ['\n', '\r\n', '\r']) {
    const source = header.replace('kind: k', field + '\n# private').replaceAll('\n', eol);
    for (const [index, issue] of issuesFor(file, source, code).entries()) {
      expect(issue).toMatchObject({ line: index === 2 ? 5 : 4, repair: { fragment } });
      if (field.endsWith('bad')) expect(issue?.repair?.scope).toBe('uncertain');
    }
  }
});

it.each(['\n', '\r\n', '\r'])('keeps special-case excerpts paired with their source line for %j', eol => {
  for (const entity of ['element-kind', 'relationship-kind', 'authored-view']) {
    const unit = entity === 'authored-view' ? 'views/v.md' : 'metamodel/k.md';
    for (const [extra, body, line, fragment] of [['extra: value', '', 5, 'extra: value'], ['', 'body', 7, 'body']] as const) {
      const raw = ['---', 'operation: REMOVED', 'entity: ' + entity, 'identity: x', extra, '---', body].join(eol);
      const issues = parseSemanticDeltaFiles(new Map([[unit, raw]])).diagnostics;
      expect.soft(issues.find(i => i.code === 'UNEXPECTED_REMOVED_CONTENT')).toMatchObject({ line, repair: { fragment } });
    }
  }
  const view = ['---', 'entity: authored-view', 'identity: v', 'include: "*"', '---', '', 'body'].join(eol);
  for (const [index, issue] of issuesFor('views/v.md', view, 'VIEW_BODY_UNSUPPORTED').entries()) {
    expect.soft(issue).toMatchObject({ line: index === 2 ? 8 : 7, repair: { fragment: 'body' } });
  }
});

it.each(['', '# private\n', '\n# private\r\n\n'])('isolates the opening marker of empty frontmatter %j', gap => {
  const raw = '---\n' + gap + '---\n';
  const files = new Map([[file, raw]]);
  for (const issues of [parseSemanticModelFiles(files).diagnostics, parseSemanticDeltaFiles(files).diagnostics,
    validateCandidateSemanticModel([{ path: file, bytes: Buffer.from(raw) }])]) {
    expect.soft(issues.find(i => i.code === 'UNKNOWN_ENTITY')).toMatchObject({ line: 1, repair: { fragment: '---', scope: 'uncertain' } });
  }
});

it('locates a removed field after mixed line endings without exposing comments', () => {
  const source = '---\r\noperation: REMOVED\rentity: element-declaration\nidentity: x\r# private\r\nkind: k # note\n---\n';
  const issues = parseSemanticDeltaFiles(new Map([[file, source]])).diagnostics;
  expect(issues.find(i => i.code === 'UNEXPECTED_REMOVED_CONTENT')).toMatchObject({ line: 6, repair: { fragment: 'kind: k' } });
});

it.each([
  [file, header.replace('identity: x', 'identity: x\nidentity: private'), 'MALFORMED_FRONTMATTER', 'identity'],
  ['relationships/r.yaml', 'relationships:\n  - source: x\n    target: x\n    target: private', 'MALFORMED_UNIT', 'target'],
])('locates the repeated YAML key in %s', (path, source, code, fragment) => {
  for (const [index, issue] of issuesFor(path, source, code).entries()) {
    expect(issue).toMatchObject({ line: index === 2 && path === file ? 5 : 4, repair: { fragment } });
    expect(JSON.stringify(issue)).not.toContain('private');
  }
});

it.each([
  [file, header.replace('entity: element-declaration', 'entity: {toString: bad}'), 'UNKNOWN_ENTITY', 'entity'],
  ['metamodel/k.md', '---\nentity: element-kind\nidentity: k\ncontract: required\nnodePresentation: {shape: {toString: bad}}\n---', 'INVALID_NODE_PRESENTATION', 'shape'],
  ['metamodel/r.md', '---\nentity: relationship-kind\nidentity: r\npresentation: {color: {toString: bad}}\n---', 'INVALID_RELATIONSHIP_PRESENTATION', 'color'],
])('diagnoses a mapping with a toString key in %s %s', (path, input, code, key) => {
  for (const issue of issuesFor(path, input, code)) expect(issue?.repair?.fragment).toBe(key + ': {toString: bad}');
});

it('diagnoses a mapping with a toString key in a Delta operation', () => {
  const source = header.replace('entity:', 'operation: {toString: bad}\nentity:');
  const issues = parseSemanticDeltaFiles(new Map([[file, source]])).diagnostics;
  expect(issues.find(i => i.code === 'INVALID_OPERATION')?.repair?.fragment).toBe('operation: {toString: bad}');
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
