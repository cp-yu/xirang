import { validateCandidateSemanticModel } from '../../../src/core/candidate/validator.js';
import { currentBaselineDiagnostics } from '../../../src/core/model/current-model.js';
import { describe, expect, it } from 'vitest';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { parseSemanticModelFiles } from '../../../src/core/model/parser.js';
import { validateSemanticModel } from '../../../src/core/model/validator.js';
import { compileChange } from '../../../src/core/change-compiler.js';
import { createModelRoot } from './fixtures.js';
import { runCLI } from '../../helpers/run-cli.js';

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

function files(body = contract): [string, string][] {
  return [
    ['elements/root.md', '---\nidentity: root\nparent: null\ntitle: Root\ndefinition: Project.\n---\n\n## Contract\n\n### Section: Intent\n\nProject intent.\n'],
    ['elements/inventory.md', '---\nidentity: inventory\nparent: root\ntitle: 库存\ndefinition: 库存管理。\n---\n\n' + body],
  ];
}

async function createProject(body = contract): Promise<string> {
  const project = await createModelRoot({});
  const root = path.join(project, '.xirang/model');
  for (const partition of ['elements', 'relationships']) {
    await fs.mkdir(path.join(root, partition), { recursive: true });
  }
  await fs.writeFile(path.join(project, '.xirang', 'config.yaml'), 'schema: semantic-model\n');
  for (const [name, text] of files(body)) {
    await fs.writeFile(path.join(root, name), text);
  }
  return project;
}

function diagnostics(body = contract) {
  const parsed = parseSemanticModelFiles(files(body));
  return [...parsed.diagnostics, ...validateSemanticModel(parsed.model)];
}

describe('Contract validation and source locations', () => {
  it('uses the actual Markdown markers, including repeated names, and ignores examples in fenced code', () => {
    const body = contract.replace('stateDiagram-v2', '### Section: Key Examples\n#### 库存不足')
      + '\n### Section: Business Logic\n';
    const units = files(body);
    const issues = currentBaselineDiagnostics({ parsed: parseSemanticModelFiles(units) });
    const lines = units[1][1].split('\n');
    expect(issues.find(issue => issue.code === 'SECTION_NAME_DUPLICATE')).toMatchObject({
      line: lines.lastIndexOf('### Section: Business Logic') + 1, repair: { templatePath: expect.any(String) },
    });
  });

  it.each([
    ['~~~', '~~~', ''],
    ['<!--', '-->', '<!-- Only a comment. -->'],
  ])('locates empty Section failures after a %s example in current-model and Delta checks', async (start, end, rule) => {
    const code = 'SECTION_EMPTY';
    const marker = '### Section: Business Logic';
    const example = [start, marker, 'Example only', end].join('\n');
    const body = [contract.slice(0, contract.indexOf(marker)), example, '', marker, rule,
      contract.slice(contract.indexOf('### Section: Edge'))].join('\n').replaceAll('\n', '\r\n');
    const project = await createProject(body);
    const source = files(body)[1][1];
    const delta = '---\nidentity: inventory\n---\n\n'
      + body.replace('## Contract', '## MODIFIED Sections');
    const unit = 'elements/cases/inventory.md';
    const compiled = await compileChange(project, 'prose', { deltaFiles: new Map([[unit, delta]]) });
    const lineOf = (text: string) => text.split(/\r?\n/).lastIndexOf(marker) + 1;
    const repair = { templatePath: expect.any(String) };
    expect(compiled.diagnostics.find(issue => issue.code === code)).toMatchObject({ line: lineOf(delta), repair });
    const result = await runCLI(['model', 'check', '--json'], { cwd: project });
    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues.find((item: { code: string }) => item.code === code)).toMatchObject({ scope: { line: lineOf(source) }, repair });
  });

  it('reports only the empty repeated Section body', async () => {
    const excerpt = '  ### Section: Business Logic\r\n<!-- Nothing yet. -->';
    const body = contract + '\n' + excerpt;
    const project = await createProject(body);
    const result = await runCLI(['model', 'check', '--json'], { cwd: project });
    const line = files(body)[1][1].split('\n').findIndex(line => line.startsWith('  ### Section:')) + 1;
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues.filter((item: { code: string }) => item.code === 'SECTION_EMPTY')).toMatchObject([{
      scope: expect.objectContaining({ line }),
    }]);
    expect(issues.filter(item => item.repair?.templatePath)).toHaveLength(1);
  });

  it('reports the former ## Specification container with the generic diagnostic that points to ## Contract', () => {
    const body = contract.replace('## Contract', '## Specification');
    const units = files(body);
    const candidate = validateCandidateSemanticModel(units.map(([path, text]) => ({ path, bytes: Buffer.from(text) })));
    const current = diagnostics(body);
    for (const issues of [candidate, current]) {
      expect(issues.filter(item => item.code === 'ELEMENT_CONTRACT_CONTENT_UNSUPPORTED')).toMatchObject([{
        line: 8, suggestion: expect.stringContaining('`## Contract`'),
      }]);
    }
    expect(candidate.map(item => item.code)).toEqual(current.map(item => item.code));
  });

  it('preserves the identity field from a noncanonical path without attaching repairs to missing references', () => {
    const units = files();
    units[1] = ['elements/any.md', units[1][1].replace('identity: inventory', 'identity: bad name # private').replace('parent: root', 'parent: absent')];
    for (const issues of [currentBaselineDiagnostics({ parsed: parseSemanticModelFiles(units) }),
      validateCandidateSemanticModel(units.map(([path, text]) => ({ path, bytes: Buffer.from(text) })))]) {
      expect(issues.find(item => item.code === 'IDENTITY_INVALID')).toMatchObject({ path: 'elements/any.md', line: 2,
        repair: { field: ['identity'], templatePath: expect.any(String) } });
      expect(issues.some(item => item.message.includes('absent') && !item.repair)).toBe(true);
    }
  });

  it('keeps the decoded line at each model reader', async () => {
    const project = await createProject();
    await fs.writeFile(path.join(project, '.xirang/model/elements/inventory.md'), Buffer.from('---\n\xff\n---\n', 'latin1'));
    const rejected = await runCLI(['new', 'change', 'invalid-baseline'], { cwd: project });
    expect(rejected.exitCode).toBe(1);
    expect(rejected.stderr).toContain('elements/inventory.md:2');
    await expect(fs.stat(path.join(project, '.xirang/changes/invalid-baseline'))).rejects.toMatchObject({ code: 'ENOENT' });
    for (const args of [['get-elements', 'root'], ['search-elements', 'root'], ['show-neighborhood', 'root'], ['show-outline'],
      ['list-relationships'], ['list-references'], ['list-relationship-kinds'], ['check']]) {
      const result = await runCLI(['model', ...args], { cwd: project });
      expect(result.exitCode).toBe(1);
      expect(result.stderr, args[0]).toContain('elements/inventory.md:2');
      expect(result.stderr).not.toContain('/w==');
    }
  });

  it('requires a Contract regardless of Section titles', () => {
    expect(diagnostics('')).toMatchObject([{ code: 'ELEMENT_CONTRACT_MISSING' }]);
    expect(diagnostics('## Contract\n\n### Section: 扣减\n库存原子扣减。\n')).toEqual([]);
  });

  it('keeps examples in their actual Sections without requiring a minimum count', async () => {
    const body = '## Contract\n\n### Section: Stock\nStock MUST never be negative.\n\n'
      + '#### Empty stock\n\n### Section: Key Examples\nExamples SHALL be observable.\n';
    const units = files(body);
    expect(validateCandidateSemanticModel(units.map(([path, text]) => ({ path, bytes: Buffer.from(text) })))).toEqual([]);
    const project = await createProject(body);
    for (const args of [['model', 'check'], ['check', '--all']]) {
      expect(await runCLI(args, { cwd: project })).toMatchObject({ exitCode: 0, stderr: '' });
    }
    const query = await runCLI(['model', 'get-elements', 'inventory', '--json'], { cwd: project });
    const sections = JSON.parse(query.stdout).data.elements[0].contract.sections;
    expect(sections).toEqual([
      { title: 'Stock', body: 'Stock MUST never be negative.\n\n#### Empty stock' },
      { title: 'Key Examples', body: 'Examples SHALL be observable.' },
    ]);
  });
});
