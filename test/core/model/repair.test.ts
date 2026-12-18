import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';
import { validateCandidateSemanticModel } from '../../../src/core/candidate/validator.js';
import { formatArtifactRepair } from '../../../src/core/artifact-repair.js';
import { decodeSemanticFiles, parseSemanticModelFiles } from '../../../src/core/model/parser.js';
import { parseSemanticDeltaFiles } from '../../../src/core/model/delta.js';

it('reports the relationship address without disclosing siblings from a YAML merge', () => {
  const source = '%YAML 1.1\n---\nrelationships: [{source: PRIVATE, kind: uses, <<: {target: [wrong]}}]\n';
  const issue = parseSemanticModelFiles(new Map([['relationships/edge.yaml', source]])).diagnostics[0];
  expect(issue.line).toBe(3);
  expect(JSON.stringify(issue)).not.toContain('PRIVATE');
  expect(formatArtifactRepair(issue.repair!)).not.toContain('PRIVATE');
  expect(issue.repair?.templatePath).toContain('relationship.yaml');
});

it.each([
  ['relationships/r.yaml', 'relationships:\n  - source: a\n    kind: uses\n    target: *unknown\n', 'MALFORMED_UNIT'],
  ['elements/x.md', '---\nentity: element-declaration\nidentity: x\nkind: *unknown\n---\n', 'MALFORMED_FRONTMATTER'],
])('omits the root line for conversion errors in %s', (path, source, code) => {
  for (const issue of issuesFor(path, source, code)) {
    expect(issue).toMatchObject({ path, message: expect.stringContaining('Unresolved alias'), repair: { templatePath: expect.any(String) } });
    expect(issue?.line).toBeUndefined();
  }
});

it.each(['model', 'delta'])('offers parseable %s choices when the type is unknown', group => {
  const parse = group === 'model' ? parseSemanticModelFiles : parseSemanticDeltaFiles;
  for (const source of ['', '---\nentity: relationship-kind\nidentity: [oops\n---\nprivate']) {
    const { repair } = parse(new Map([['elements/x.md', source]])).diagnostics[0];
    const index = repair!.templatePath;
    expect(path.isAbsolute(index)).toBe(true);
    expect(path.basename(index)).toBe(group + '.md');
    expect(formatArtifactRepair(repair!)).not.toContain('private');
    const links = [...readFileSync(index, 'utf8').matchAll(/\]\(([^)]+)\)/g)];
    expect(links.map(([, name]) => name).sort()).toEqual([
      'authored-view.md', 'element-declaration.md', 'element-kind.md', 'relationship-kind.md', 'relationship.yaml',
    ].map(name => `${group}-${name}`));
    for (const [, name] of links) {
      const template = readFileSync(path.join(path.dirname(index), name), 'utf8');
      const unit = name.endsWith('.yaml') ? 'relationships/r.yaml'
        : name.endsWith('-kind.md') ? 'metamodel/x.md' : name.endsWith('-view.md') ? 'views/v.md' : 'elements/x.md';
      expect(parse(new Map([[unit, template]])).diagnostics, name).toEqual([]);
    }
  }
});

const file = 'elements/example.md';
const header = '---\nentity: element-declaration\nidentity: x\nkind: k\nparent: root\ndefinition: d\n---\n';

it.each(['\n', '\r\n', '\r'])('isolates source lines across %j endings', eol => {
  const files = (text: string) => new Map([[file, text.replaceAll('\n', eol)]]);
  const formal = parseSemanticModelFiles(files(header + 'outside\n## Specification\n### Section: OK\nbody'));
  expect(formal.diagnostics[0]).toMatchObject({ line: 8, repair: { templatePath: expect.stringContaining('model-element-declaration.md') } });
  const delta = parseSemanticDeltaFiles(files(header + '## INVALID Sections\n### Section: OK\nbody'));
  expect(delta.diagnostics.find(issue => issue.code === 'UNSUPPORTED_OPERATION')).toMatchObject({
    line: 8, repair: { templatePath: expect.stringContaining('delta-element-declaration.md') },
  });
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
          repair: { templatePath: expect.any(String) } });
        expect(JSON.stringify(issue)).not.toContain('private');
      }
    }
  }
});

it.each([
  ['relationships: []\n---\n# personal\nrelationships: private', '---'],
  ['relationships: []\n--- {relationships: private}', '---'],
  ['relationships: [\n - foo # personal\n - bar # private\n ]', '-'],
])('locates the first failing token in a relationship container %s', (source, _fragment) => {
  for (const eol of ['\n', '\r\n', '\r']) {
    for (const issue of issuesFor('relationships/unit.yaml', source.replaceAll('\n', eol), 'MALFORMED_UNIT')) {
      expect(issue).toMatchObject({ line: 2, repair: { templatePath: expect.any(String) } });
      expect(JSON.stringify(issue)).not.toMatch(/private|personal/);
    }
  }
});

it.each(['\t', '\t\t', '\t  '])('locates YAML indentation errors for %j', fragment => {
  for (const eol of ['\n', '\r\n', '\r']) {
    const unit = header.replace('kind: k', fragment + 'kind: k').replaceAll('\n', eol);
    for (const [index, issue] of issuesFor(file, unit, 'MALFORMED_FRONTMATTER').entries()) {
      expect(issue).toMatchObject({ line: index === 2 ? 5 : 4, repair: { templatePath: expect.any(String) } });
    }
    const container = 'relationships:' + eol + fragment + '- source: x';
    for (const issue of issuesFor('relationships/unit.yaml', container, 'MALFORMED_UNIT')) {
      expect(issue).toMatchObject({ line: 2, repair: { templatePath: expect.any(String) } });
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
  const source = '---\nentity: ' + entity + '\nidentity: x\n' + extra + field + ':\n  - first\n  - bad name # private\n---';
  for (const [index, issue] of issuesFor(path, source, code).entries()) {
    const line = source.split('\n').findIndex(row => row.includes('bad name')) + 1;
    expect(issue).toMatchObject({ line: line + (index === 2 ? 1 : 0), repair: { field: [field, 1] } });
    expect(JSON.stringify(issue)).not.toContain('private');
  }
});

it.each([
  ['element-kind', 'contract: optional\nnodePresentation:\n  color', 'INVALID_NODE_PRESENTATION', ['nodePresentation', 'color']],
  ['relationship-kind', 'presentation:\n  line', 'INVALID_RELATIONSHIP_PRESENTATION', ['presentation', 'line']],
  ['element-declaration', 'entity', 'UNKNOWN_ENTITY', ['entity']],
] as const)('does not echo invalid values for %s in Formal, Candidate or Delta', (entity, key, code, field) => {
  const declaration = key === 'entity' ? '' : 'entity: ' + entity + '\n';
  const source = '---\n' + declaration + 'identity: x\n' + key + ': |\n    PRIVATE\n    other detail\n---\n';
  for (const issue of issuesFor('metamodel/x.md', source, code)) {
    expect(issue).toMatchObject({ code, line: expect.any(Number), repair: { field, templatePath: expect.any(String) } });
    expect.soft(JSON.stringify(issue)).not.toMatch(/PRIVATE|other detail/);
  }
});

it.each([
  ['element-kind', 'nodePresentation', 'INVALID_NODE_PRESENTATION'],
  ['relationship-kind', 'presentation', 'INVALID_RELATIONSHIP_PRESENTATION'],
])('keeps alias keys private in %s field lists', (entity, presentation, code) => {
  const source = '---\nentity: ' + entity + '\nidentity: x\n' + (entity === 'element-kind' ? 'contract: optional\n' : '')
    + presentation + ':\n  color: &policy PRIVATE\n  *policy : bad\n  bad.key: bad\n---\n';
  for (const issue of issuesFor('metamodel/x.md', source, code)) {
    expect.soft(JSON.stringify(issue)).not.toContain('PRIVATE');
    expect(issue?.message).toContain('bad.key');
    expect(issue?.repair).toMatchObject({ field: [presentation, '*policy'], location: { column: 3 } });
  }
});

it.each([true, false])('locates alias keys in a relationship mapping (container %s)', container => {
  const source = 'relationships:\n  - source: root\n    kind: uses\n    target: child\n    operation: &key "PRIVATE note"\n'
    + (container ? '' : '    ') + '*key : bad\n';
  const code = container ? 'UNSUPPORTED_RELATIONSHIP_CONTAINER_FIELD' : 'UNSUPPORTED_RELATIONSHIP_FIELD';
  for (const issue of issuesFor('relationships/r.yaml', source, code)) {
    expect.soft(JSON.stringify(issue)).not.toContain('PRIVATE');
    expect(issue?.message).toContain('*key');
  }
});

it('protects alias keys when rejecting extra fields on REMOVED declarations', () => {
  const source = '---\nentity: element-declaration\noperation: REMOVED\nidentity: x\ndefinition: &key PRIVATE\n*key : 1\nbad.key: 2\n---\n';
  const issues = parseSemanticDeltaFiles(new Map([[file, source]])).diagnostics;
  expect.soft(JSON.stringify(issues)).not.toContain('PRIVATE');
  expect(issues).toContainEqual(expect.objectContaining({ line: 6, repair: expect.objectContaining({ field: ['*key'] }) }));
  expect(JSON.stringify(issues)).toContain('bad.key');
});

it('keeps source lookup and independent errors for a folded alias used as identity', () => {
  const source = '---\nentity: element-declaration\ndefinition: &notes >-\n  PRIVATE\n  second line\nidentity: *notes\nkind: thing\nparent: absent\n---\n';
  const candidate = validateCandidateSemanticModel([{ path: file, bytes: Buffer.from(source) }]);
  const delta = parseSemanticDeltaFiles(new Map([[file, source.replace('---\n', '---\noperation: ADDED\n')]]));
  expect(candidate.some(item => item.code === 'MISSING_PARENT' && item.message.includes('absent'))).toBe(true);
  for (const issues of [candidate, delta.diagnostics]) {
    expect(issues.find(item => item.code === 'INVALID_IDENTITY')).toMatchObject({
      path: file, line: issues === candidate ? 6 : 7, repair: { field: ['identity'] },
    });
    expect.soft(JSON.stringify(issues)).not.toMatch(/PRIVATE|second line/);
  }
});

it.each(['identity', 'parent', 'kind', 'of', 'target'])('does not echo invalid %s in secondary diagnostics', field => {
  const block = '|\n      PRIVATE\n      other detail\n';
  const source = field === 'target' ? 'relationships:\n  - source: root\n    kind: uses\n    target: ' + block
    : (field === 'of' ? '---\nentity: authored-view\nidentity: x\ninclude: "*"\nof: root\n---\n' : header)
      .replace(new RegExp('^' + field + ': .*\\n', 'm'), field + ': ' + block);
  const path = field === 'target' ? 'relationships/links.yaml' : file;
  const candidate = validateCandidateSemanticModel([{ path, bytes: Buffer.from(source) }]);
  if (field === 'parent') expect(candidate.some(item => item.code === 'MISSING_PARENT')).toBe(true);
  if (field === 'kind') expect(candidate.some(item => item.code === 'UNDECLARED_ELEMENT_KIND')).toBe(true);
  if (field === 'of') expect(candidate.some(item => item.code === 'UNRESOLVED_VIEW_REFERENCE')).toBe(true);
  const delta = parseSemanticDeltaFiles(new Map([[path, source.replace('---\n', '---\noperation: MODIFIED\n')]]));
  for (const issues of [candidate, delta.diagnostics]) {
    expect(issues.some(item => item.repair?.field?.at(-1) === field)).toBe(true);
    expect.soft(JSON.stringify(issues)).not.toMatch(/PRIVATE|other detail/);
  }
});

it('locates undecodable bytes without echoing them in Formal, Candidate and Delta diagnostics', () => {
  const bytes = Buffer.concat([Buffer.from(header), Buffer.from([255]), Buffer.from('\nprivate')]);
  const issues = validateCandidateSemanticModel([{ path: file, bytes }]);
  for (const origin of ['formal', 'delta'] as const) {
    const diagnostics: import('../../../src/core/model/types.js').ModelDiagnostic[] = [];
    expect(decodeSemanticFiles(new Map([[file, bytes]]), diagnostics, origin).size).toBe(0);
    expect(diagnostics[0]).toMatchObject({ line: 8, repair: { templatePath: expect.stringContaining(origin === 'delta' ? 'delta-element-declaration.md' : 'model-element-declaration.md') } });
    expect(JSON.stringify(diagnostics)).not.toMatch(/private|\/w==|�/);
  }
  expect(issues).toContainEqual(expect.objectContaining({ code: 'NON_UTF8_UNIT_CONTENT',
    repair: expect.objectContaining({ templatePath: expect.stringContaining('model-element-declaration.md') }) }));
});
