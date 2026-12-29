import { readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';
import { validateCandidateSemanticModel } from '../../../src/core/candidate/validator.js';
import { formatArtifactRepair } from '../../../src/core/artifact-repair.js';
import { decodeSemanticFiles, parseSemanticModelFiles } from '../../../src/core/model/parser.js';
import { parseSemanticDeltaFiles } from '../../../src/core/model/delta.js';

it('reports the relationship address without disclosing siblings from a YAML merge', () => {
  const source = '%YAML 1.1\n---\nidentity: uses\ndefinition: Uses.\nrelationships: [{source: PRIVATE, <<: {target: [wrong]}}]\n';
  const issue = parseSemanticModelFiles(new Map([['relationships/edge.yaml', source]])).diagnostics[0];
  expect(issue.line).toBe(5);
  expect(JSON.stringify(issue)).not.toContain('PRIVATE');
  expect(formatArtifactRepair(issue.repair!)).not.toContain('PRIVATE');
  expect(issue.repair?.templatePath).toContain('relationship.yaml');
});

it.each([
  ['relationships/r.yaml', 'relationships:\n  - source: a\n    kind: uses\n    target: *unknown\n', 'UNIT_MALFORMED'],
  ['elements/x.md', '---\nentity: element-declaration\nidentity: x\nkind: *unknown\n---\n', 'UNIT_FRONTMATTER_MALFORMED'],
])('omits the root line for conversion errors in %s', (path, source, code) => {
  for (const issue of issuesFor(path, source, code)) {
    expect(issue).toMatchObject({ path, message: expect.stringContaining('Unresolved alias'), repair: { templatePath: expect.any(String) } });
    expect(issue?.line).toBeUndefined();
  }
});

it.each(['model', 'delta'])('offers parseable %s templates for the selected partition', group => {
  const parse = group === 'model' ? parseSemanticModelFiles : parseSemanticDeltaFiles;
  for (const unit of ['elements/x.md', 'relationships/sub/r.yaml']) {
    const { repair } = parse(new Map([[unit, '---\nidentity: [oops\n---\nprivate']])).diagnostics[0];
    const template = repair!.templatePath;
    expect(path.isAbsolute(template)).toBe(true);
    expect(formatArtifactRepair(repair!)).not.toContain('private');
    expect(parse(new Map([[unit, readFileSync(template, 'utf8')]])).diagnostics).toEqual([]);
    const index = path.join(path.dirname(template), group + '.md');
    const links = [...readFileSync(index, 'utf8').matchAll(/\]\(([^)]+)\)/g)];
    expect(links.map(([, name]) => name).sort()).toEqual([
      ...(group === 'delta' ? ['element-declaration-modified.md'] : []),
      'element-declaration.md', 'relationship.yaml',
    ].map(name => `${group}-${name}`));
    for (const [, name] of links) {
      const text = readFileSync(path.join(path.dirname(index), name), 'utf8');
      expect(parse(new Map([[name.endsWith('.yaml') ? 'relationships/r.yaml' : 'elements/x.md', text]])).diagnostics).toEqual([]);
    }
  }
});

const file = 'elements/example.md';
const header = '---\ntags: []\nidentity: x\nnote: ok\nparent: root\ndefinition: d\n---\n';

it.each(['\n', '\r\n', '\r'])('isolates source lines across %j endings', eol => {
  const files = (text: string) => new Map([[file, text.replaceAll('\n', eol)]]);
  const current = parseSemanticModelFiles(files(header + 'outside\n## Contract\n### Section: OK\nbody'));
  expect(current.diagnostics[0]).toMatchObject({ line: 8, repair: { templatePath: expect.stringContaining('model-element-declaration.md') } });
  const delta = parseSemanticDeltaFiles(files(header + '## INVALID Sections\n### Section: OK\nbody'));
  expect(delta.diagnostics.find(issue => issue.code === 'DELTA_OPERATION_UNSUPPORTED')).toMatchObject({
    line: 8, repair: { templatePath: expect.stringContaining('delta-element-declaration-modified.md') },
  });
});

it('leaves a well-formed missing parent to semantic validation', () => {
  const source = header;
  expect(parseSemanticModelFiles(new Map([[file, source]])).diagnostics).toEqual([]);
  const issues = validateCandidateSemanticModel([{ path: file, bytes: Buffer.from(source) }]);
  const issue = issues.find(item => item.code === 'ELEMENT_PARENT_UNKNOWN');
  expect(issue).toBeDefined();
  expect(issue?.repair).toBeUndefined();
});

it.each(['--- # private', '---- # private', '---oops\t# private'])('isolates an invalid frontmatter marker %s', marker => {
  for (const eol of ['\n', '\r\n', '\r']) {
    for (const index of [0, 6]) {
      const lines = (header + '## Contract\n---\n').split('\n');
      lines[index] = marker;
      const issues = issuesFor(file, lines.join(eol), 'UNIT_FRONTMATTER_MALFORMED');
      for (const [i, issue] of issues.entries()) {
        expect(issue).toMatchObject({ line: index + (i === 2 && index ? 2 : 1),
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
    for (const issue of issuesFor('relationships/unit.yaml', source.replaceAll('\n', eol), 'UNIT_MALFORMED')) {
      expect(issue).toMatchObject({ line: 2, repair: { templatePath: expect.any(String) } });
      expect(JSON.stringify(issue)).not.toMatch(/private|personal/);
    }
  }
});

it.each(['\t', '\t\t', '\t  '])('locates YAML indentation errors for %j', fragment => {
  for (const eol of ['\n', '\r\n', '\r']) {
    const unit = header.replace('note: ok', fragment + 'note: ok').replaceAll('\n', eol);
    for (const [index, issue] of issuesFor(file, unit, 'UNIT_FRONTMATTER_MALFORMED').entries()) {
      expect(issue).toMatchObject({ line: index === 2 ? 5 : 4, repair: { templatePath: expect.any(String) } });
    }
    const container = 'relationships:' + eol + fragment + '- source: x';
    for (const issue of issuesFor('relationships/unit.yaml', container, 'UNIT_MALFORMED')) {
      expect(issue).toMatchObject({ line: 2, repair: { templatePath: expect.any(String) } });
    }
  }
});

function issuesFor(path: string, current: string, code: string) {
  const delta = current.replace(/^---(\r\n?|\n)(\{)?/, (_, eol, flow) =>
    '---' + eol + (flow ? '{operation: ADDED, ' : 'operation: ADDED' + eol));
  return [
    parseSemanticModelFiles(new Map([[path, current]])).diagnostics,
    validateCandidateSemanticModel([{ path, bytes: Buffer.from(current) }]),
    parseSemanticDeltaFiles(new Map([[path, delta]])).diagnostics,
  ].map(issues => issues.find(issue => issue.code === code));
}

it.each(['entity', 'kind'])('does not disclose the retired %s field value', field => {
  const source = '---\nidentity: x\n' + field + ': |\n    PRIVATE\n    other detail\n---\n';
  for (const issue of issuesFor(file, source, `ELEMENT_${field.toUpperCase()}_RETIRED`)) {
    expect(issue).toMatchObject({ line: expect.any(Number), repair: { field: [field], templatePath: expect.any(String) } });
    expect(JSON.stringify(issue)).not.toMatch(/PRIVATE|other detail/);
  }
});

it.each([true, false])('locates alias keys in a relationship mapping (container %s)', container => {
  const source = 'identity: uses\ndefinition: &key "PRIVATE note"\nrelationships:\n  - source: root\n    target: child\n'
    + (container ? '' : '    ') + '*key : bad\n';
  const code = container ? 'RELATIONSHIP_CONTAINER_FIELD_UNSUPPORTED' : 'RELATIONSHIP_FIELD_UNSUPPORTED';
  const issues = issuesFor('relationships/r.yaml', source, code);
  // Unknown declaration metadata is ignored in complete models but forbidden in a Delta.
  if (container) expect(issues.splice(0, 2)).toEqual([undefined, undefined]);
  for (const issue of issues) {
    expect.soft(JSON.stringify(issue)).not.toContain('PRIVATE');
    expect(issue?.message).toContain('*key');
  }
});

it('keeps distinct alias and literal key locations on relationship containers', () => {
  const source = 'identity: uses\nrelationships:\n  - source: &key PRIVATE\n    target: child\n    operation: ADDED\n*key : a\n"*key": b\n';
  const files = new Map([['relationships/r.yaml', source]]);
  const issues = parseSemanticDeltaFiles(files).diagnostics;
  expect(JSON.stringify(issues)).not.toContain('PRIVATE');
  expect(issues).toMatchObject([6, 7].map(line => ({ line, repair: { field: ['*key'] } })));
});

it('protects alias keys when rejecting extra fields on REMOVED declarations', () => {
  const source = '---\noperation: REMOVED\nidentity: x\ndefinition: &key PRIVATE\n*key : 1\n"*key": 3\nbad.key: 2\n---\n';
  const issues = parseSemanticDeltaFiles(new Map([[file, source]])).diagnostics;
  expect.soft(JSON.stringify(issues)).not.toContain('PRIVATE');
  expect(issues.filter(issue => issue.repair?.field?.[0] === '*key').map(issue => issue.line)).toEqual([5, 6]);
  expect(JSON.stringify(issues)).toContain('bad.key');
});

it('keeps source lookup and independent errors for a folded alias used as identity', () => {
  const source = '---\ntags: []\ndefinition: &notes >-\n  PRIVATE\n  second line\nidentity: *notes\nparent: absent\n---\n';
  const candidate = validateCandidateSemanticModel([{ path: file, bytes: Buffer.from(source) }]);
  const delta = parseSemanticDeltaFiles(new Map([[file, source.replace('---\n', '---\noperation: ADDED\n')]]));
  expect(candidate.some(item => item.code === 'ELEMENT_PARENT_UNKNOWN' && item.message.includes('absent'))).toBe(true);
  for (const issues of [candidate, delta.diagnostics]) {
    expect(issues.find(item => item.code === 'IDENTITY_INVALID')).toMatchObject({
      path: file, line: issues === candidate ? 6 : 7, repair: { field: ['identity'] },
    });
    expect.soft(JSON.stringify(issues)).not.toMatch(/PRIVATE|second line/);
  }
});

it.each(['identity', 'parent', 'target'])('does not echo invalid %s in secondary diagnostics', field => {
  const block = '|\n      PRIVATE\n      other detail\n';
  const source = field === 'target' ? 'identity: uses\ndefinition: Uses.\nrelationships:\n  - source: root\n    target: ' + block
    : header
      .replace(new RegExp('^' + field + ': .*\\n', 'm'), field + ': ' + block);
  const path = field === 'target' ? 'relationships/links.yaml' : file;
  const candidate = validateCandidateSemanticModel([{ path, bytes: Buffer.from(source) }]);
  if (field === 'parent') expect(candidate.some(item => item.code === 'ELEMENT_PARENT_UNKNOWN')).toBe(true);
  const delta = parseSemanticDeltaFiles(new Map([[path, source.replace('---\n', '---\noperation: MODIFIED\n')]]));
  for (const issues of [candidate, delta.diagnostics]) {
    expect(issues.some(item => item.repair?.field?.at(-1) === field)).toBe(true);
    expect.soft(JSON.stringify(issues)).not.toMatch(/PRIVATE|other detail/);
  }
});

it('locates undecodable bytes without echoing them in current Semantic Model, Candidate and Delta diagnostics', () => {
  const bytes = Buffer.concat([Buffer.from(header), Buffer.from([255]), Buffer.from('\nprivate')]);
  const issues = validateCandidateSemanticModel([{ path: file, bytes }]);
  for (const origin of ['current', 'delta'] as const) {
    const diagnostics: import('../../../src/core/model/types.js').ModelDiagnostic[] = [];
    expect(decodeSemanticFiles(new Map([[file, bytes]]), diagnostics, origin).size).toBe(0);
    expect(diagnostics[0]).toMatchObject({ line: 8, repair: { templatePath: expect.stringContaining(origin === 'delta' ? 'delta-element-declaration-modified.md' : 'model-element-declaration.md') } });
    expect(JSON.stringify(diagnostics)).not.toMatch(/private|\/w==|�/);
  }
  expect(issues).toContainEqual(expect.objectContaining({ code: 'UNIT_ENCODING_INVALID',
    repair: expect.objectContaining({ templatePath: expect.stringContaining('model-element-declaration.md') }) }));
});
