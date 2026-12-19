import { validateCandidateSemanticModel } from '../../../src/core/candidate/validator.js';
import { formalBaselineDiagnostics } from '../../../src/core/model/formal-state.js';
import { describe, expect, it } from 'vitest';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { parseSemanticModelFiles } from '../../../src/core/model/parser.js';
import { validateSemanticModel } from '../../../src/core/model/validator.js';
import { compileChange } from '../../../src/core/change-compiler.js';
import { createModelRoot } from './fixtures.js';
import { runCLI } from '../../helpers/run-cli.js';

const kind = '---\nentity: element-kind\nidentity: business\ncontract: required\ncontractFormat: business-specification\n---\n';
const contract = `## Contract

### Section: Scope and Non-goals
库存 SHALL 不负责支付。

### Section: Business Logic
库存 SHALL 原子扣减并在到期时返还。

#### 扣减与返还

data flows and diagrams may be kept together:

\`\`\`mermaid
stateDiagram-v2
  Available --> Reserved
  Reserved --> Available
\`\`\`

### Section: Edge Cases and Exception Handling
库存 SHALL 拒绝空商品 ID。

### Section: Key Examples
以下结果 SHALL 成立。

#### 库存不足
库存为零时下单失败，库存不变。
`;

function files(body = contract, kindText = kind): [string, string][] {
  return [
    ['metamodel/project.md', '---\nentity: element-kind\nidentity: project\ncontract: optional\nroot: true\n---\n'],
    ['metamodel/business.md', kindText],
    ['elements/root.md', '---\nentity: element-declaration\nidentity: root\nkind: project\nparent: null\ntitle: Root\ndefinition: Project.\n---\n'],
    ['elements/inventory.md', '---\nentity: element-declaration\nidentity: inventory\nkind: business\nparent: root\ntitle: 库存\ndefinition: 库存管理。\n---\n\n' + body],
  ];
}

async function createProject(body = contract, kindText = kind): Promise<string> {
  const project = await createModelRoot({});
  const root = path.join(project, '.xirang/model');
  for (const partition of ['elements', 'metamodel', 'relationships', 'views']) {
    await fs.mkdir(path.join(root, partition), { recursive: true });
  }
  await fs.writeFile(path.join(project, '.xirang', 'config.yaml'), 'schema: semantic-model\n');
  for (const [name, text] of files(body, kindText)) {
    await fs.writeFile(path.join(root, name), text);
  }
  return project;
}

function diagnostics(body = contract, kindText = kind) {
  const parsed = parseSemanticModelFiles(files(body, kindText));
  return [...parsed.diagnostics, ...validateSemanticModel(parsed.model)];
}

describe('Contract validation and source locations', () => {
  it('uses the actual Markdown markers, including repeated names, and ignores examples in fenced code', () => {
    const body = contract.replace('stateDiagram-v2', '### Section: Key Examples\n#### 库存不足')
      + '\n### Section: Business Logic\n';
    const units = files(body);
    const issues = formalBaselineDiagnostics({ parsed: parseSemanticModelFiles(units) });
    const lines = units[3][1].split('\n');
    expect(issues.find(issue => issue.code === 'DUPLICATE_SECTION_NAME')).toMatchObject({
      line: lines.lastIndexOf('### Section: Business Logic') + 1, repair: { templatePath: expect.any(String) },
    });
  });

  it.each([
    ['~~~', '~~~', ''],
    ['<!--', '-->', '<!-- Only a comment. -->'],
  ])('locates empty Section failures after a %s example in single, bulk and Change validation', async (start, end, rule) => {
    const code = 'SECTION_EMPTY';
    const marker = '### Section: Business Logic';
    const example = [start, marker, 'Example only', end].join('\n');
    const body = [contract.slice(0, contract.indexOf(marker)), example, '', marker, rule,
      contract.slice(contract.indexOf('### Section: Edge'))].join('\n').replaceAll('\n', '\r\n');
    const project = await createProject(body);
    const source = files(body)[3][1];
    const delta = '---\nentity: element-declaration\nidentity: inventory\ndefinition: 库存管理。\n---\n\n'
      + body.replace('## Contract', '## MODIFIED Sections');
    const unit = 'elements/cases/inventory.md';
    const compiled = await compileChange(project, 'prose', { deltaFiles: new Map([[unit, delta]]) });
    const lineOf = (text: string) => text.split(/\r?\n/).lastIndexOf(marker) + 1;
    const repair = { templatePath: expect.any(String) };
    expect(compiled.diagnostics.find(issue => issue.code === code)).toMatchObject({ line: lineOf(delta), repair });
    for (const args of [['inventory', '--type', 'contract'], ['--contracts']]) {
      const result = await runCLI(['check', ...args, '--json'], { cwd: project });
      expect(result.exitCode).toBe(1);
      const issues = JSON.parse(result.stdout).diagnostics;
      expect(issues.find((item: { code: string }) => item.code === code)).toMatchObject({ scope: { line: lineOf(source) }, repair });
    }
  });

  it('reports only the empty repeated Section body', async () => {
    const excerpt = '  ### Section: Business Logic\r\n<!-- Nothing yet. -->';
    const body = contract + '\n' + excerpt;
    const project = await createProject(body);
    const result = await runCLI(['check', 'inventory', '--type', 'contract', '--json'], { cwd: project });
    const line = files(body)[3][1].split('\n').findIndex(line => line.startsWith('  ### Section:')) + 1;
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues.filter((item: { code: string }) => item.code === 'SECTION_EMPTY')).toMatchObject([{
      scope: expect.objectContaining({ line }),
      repair: expect.objectContaining({ templatePath: expect.any(String) }),
    }]);
  });

  it('reports the former ## Specification container with the generic diagnostic that points to ## Contract', () => {
    const body = contract.replace('## Contract', '## Specification');
    const units = files(body);
    const candidate = validateCandidateSemanticModel(units.map(([path, text]) => ({ path, bytes: Buffer.from(text) })));
    const formal = diagnostics(body);
    for (const issues of [candidate, formal]) {
      expect(issues.filter(item => item.code === 'UNSUPPORTED_CONTRACT_CONTENT')).toMatchObject([{
        line: 10, message: expect.stringContaining('## Contract'),
      }]);
    }
    expect(candidate.map(item => item.code)).toEqual(formal.map(item => item.code));
  });

  it('preserves the identity field from a noncanonical path without attaching repairs to missing references', () => {
    const units = files();
    units[3] = ['elements/any.md', units[3][1].replace('identity: inventory', 'identity: bad name # private').replace('parent: root', 'parent: absent')];
    for (const issues of [formalBaselineDiagnostics({ parsed: parseSemanticModelFiles(units) }),
      validateCandidateSemanticModel(units.map(([path, text]) => ({ path, bytes: Buffer.from(text) })))]) {
      expect(issues.find(item => item.code === 'INVALID_IDENTITY')).toMatchObject({ path: 'elements/any.md', line: 3,
        repair: { field: ['identity'], templatePath: expect.any(String) } });
      expect(issues.some(item => item.message.includes('absent') && !item.repair)).toBe(true);
    }
  });

  it('keeps the decoded line at each architecture reader', async () => {
    const project = await createProject();
    await fs.writeFile(path.join(project, '.xirang/model/elements/inventory.md'), Buffer.from('---\n\xff\n---\n', 'latin1'));
    const rejected = await runCLI(['new', 'change', 'invalid-baseline'], { cwd: project });
    expect(rejected.exitCode).toBe(1);
    expect(rejected.stderr).toContain('elements/inventory.md:2');
    await expect(fs.stat(path.join(project, '.xirang/changes/invalid-baseline'))).rejects.toMatchObject({ code: 'ENOENT' });
    for (const args of [['query', 'root'], ['search', 'root'], ['impact', 'root'], ['outline'], ['snapshot'], ['export']]) {
      const result = await runCLI(['arch', ...args], { cwd: project });
      expect(result.exitCode).toBe(1);
      expect(result.stderr, args[0]).toContain('elements/inventory.md:2');
      expect(result.stderr).not.toContain('/w==');
    }
  });

  it('checks the Contract policy independently of a retired format or the titles chosen by the author', () => {
    expect(diagnostics('')).toMatchObject([{ code: 'MISSING_REQUIRED_CONTRACT' }]);
    expect(diagnostics('', kind.replace('required', 'optional'))).toEqual([]);
    expect(diagnostics('## Contract\n\n### Section: 扣减\n库存 SHALL 原子扣减。\n',
      kind.replace('business-specification', '[custom]'))).toEqual([]);
  });

  it('keeps examples in their actual Sections without requiring a minimum count', async () => {
    const body = '## Contract\n\n### Section: Stock\nStock MUST never be negative.\n\n'
      + '#### Empty stock\n\n### Section: Key Examples\nExamples SHALL be observable.\n';
    const units = files(body);
    expect(validateCandidateSemanticModel(units.map(([path, text]) => ({ path, bytes: Buffer.from(text) })))).toEqual([]);
    const project = await createProject(body);
    for (const args of [['arch', 'check'], ['check', 'inventory', '--type', 'contract'], ['check', '--contracts']]) {
      expect(await runCLI(args, { cwd: project })).toMatchObject({ exitCode: 0, stderr: '' });
    }
    const query = await runCLI(['arch', 'query', 'inventory', '--contract', '--json'], { cwd: project });
    const sections = JSON.parse(query.stdout).data.elements.inventory.contract.sections;
    expect(sections).toEqual([
      { title: 'Stock', body: 'Stock MUST never be negative.\n\n#### Empty stock' },
      { title: 'Key Examples', body: 'Examples SHALL be observable.' },
    ]);
  });

  it('projects only the Contract policy in query and metamodel output', async () => {
    const project = await createProject();
    const outline = await runCLI(['arch', 'outline', '--metamodel', '--format', 'json'], { cwd: project });
    const query = await runCLI(['arch', 'query', 'inventory', '--json'], { cwd: project });
    const text = await runCLI(['arch', 'query', 'inventory'], { cwd: project });
    for (const result of [outline, query, text]) {
      expect(result.exitCode).toBe(0);
      expect(result.stdout).not.toMatch(/contractFormat|business-specification/);
    }
    expect(JSON.parse(query.stdout).data.elements.inventory.contract).toEqual({
      required: true, present: true, sectionCount: 4, included: false,
    });
    expect(text.stdout).toMatch(/contract:.*required.*present.*4.*--contract/);
  });
});
