import { validateCandidateSemanticModel } from '../../../src/core/candidate/validator.js';
import { formalBaselineDiagnostics } from '../../../src/core/model/formal-state.js';
import { describe, expect, it } from 'vitest';
import { promises as fs, readFileSync } from 'node:fs';
import path from 'node:path';
import { parseSemanticModel, parseSemanticModelFiles } from '../../../src/core/model/parser.js';
import { serializeSemanticModel } from '../../../src/core/model/serializer.js';
import { validateSemanticModel } from '../../../src/core/model/validator.js';
import { compileChange } from '../../../src/core/change-compiler.js';
import { createModelRoot } from './fixtures.js';
import { runCLI } from '../../helpers/run-cli.js';

const kind = '---\nentity: element-kind\nidentity: business\ncontract: required\ncontractFormat: business-specification\n---\n';
const contract = `## Specification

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

### Section: Key Acceptance Cases
以下结果 SHALL 成立。

#### Acceptance Case: 库存不足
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

describe('business specification 4+N', () => {
  it.each([
    [contract.replace('### Section: Business Logic', '### Section: Other'), 'MISSING_BUSINESS_SECTION', '## Specification'],
    [contract.replace('库存 SHALL 拒绝空商品 ID。', ''), 'EMPTY_BUSINESS_SECTION', '### Section: Edge Cases and Exception Handling'],
    [contract.slice(0, contract.indexOf('#### Acceptance Case:')), 'MISSING_KEY_ACCEPTANCE_CASE', '### Section: Key Acceptance Cases'],
    [contract + '\n#### Acceptance Case: 第二项\n', 'EMPTY_KEY_ACCEPTANCE_CASE', '#### Acceptance Case: 第二项'],
    [contract.replace('#### 扣减与返还', '#### Acceptance Case: misplaced'), 'MISPLACED_ACCEPTANCE_CASE', '#### Acceptance Case: misplaced'],
  ])('locates $1 format errors in Formal and Candidate sources', (body, code, marker) => {
    const units = files(body).map(([file, text]) => [file, text.replaceAll('\n', '\r\n')] as [string, string]);
    const source = units[3][1];
    for (const issues of [formalBaselineDiagnostics({ parsed: parseSemanticModelFiles(units) }),
      validateCandidateSemanticModel(units.map(([path, text]) => ({ path, bytes: Buffer.from(text) })))]) {
      const issue = issues.find(item => item.code === code);
      expect(issue).toMatchObject({ path: 'elements/inventory.md', line: source.split('\n').findIndex(line => line.trim() === marker) + 1,
        repair: { agentPrompt: expect.any(String), templatePath: expect.stringContaining('model-business-element.md') } });
      const template = readFileSync(issue!.repair!.templatePath, 'utf8');
      expect(diagnostics(template.slice(template.indexOf('## Specification')))).toEqual([]);
    }
  });

  it('uses the actual Markdown markers, including repeated names, and ignores examples in fenced code', () => {
    const body = contract.replace('stateDiagram-v2', '### Section: Key Acceptance Cases\n#### Acceptance Case: 库存不足')
      + '\n#### Acceptance Case: 库存不足\n\n### Section: Business Logic\n';
    const units = files(body);
    const issues = formalBaselineDiagnostics({ parsed: parseSemanticModelFiles(units) });
    const lines = units[3][1].split('\n');
    for (const [code, marker] of [['DUPLICATE_SECTION_NAME', '### Section: Business Logic'],
      ['EMPTY_BUSINESS_SECTION', '### Section: Business Logic'], ['DUPLICATE_ACCEPTANCE_CASE_NAME', '#### Acceptance Case: 库存不足']]) {
      expect(issues.find(issue => issue.code === code)).toMatchObject({ line: lines.lastIndexOf(marker) + 1, repair: { templatePath: expect.any(String) } });
    }
  });

  it.each([
    ['~~~', '~~~', '', 'SECTION_NO_PROSE'],
    ['<!--', '-->', 'Actual rule without a keyword.', 'SECTION_NO_NORMATIVE_KEYWORD'],
  ])('locates prose failures after a %s example in single, bulk and Change validation', async (start, end, rule, code) => {
    const marker = '### Section: Business Logic';
    const example = [start, marker, 'Example only', end].join('\n');
    const body = [contract.slice(0, contract.indexOf(marker)), example, '', marker, rule,
      contract.slice(contract.indexOf('### Section: Edge'))].join('\n').replaceAll('\n', '\r\n');
    const project = await createProject(body);
    const source = files(body)[3][1];
    const delta = '---\nentity: element-declaration\nidentity: inventory\ndefinition: 库存管理。\n---\n\n'
      + body.replace('## Specification', '## MODIFIED Sections');
    const unit = 'elements/cases/inventory.md';
    const compiled = await compileChange(project, 'prose', { deltaFiles: new Map([[unit, delta]]) });
    const lineOf = (text: string) => text.split(/\r?\n/).lastIndexOf(marker) + 1;
    const checks = [compiled.diagnostics.find(issue => issue.code === code)];
    for (const args of [['inventory', '--type', 'contract'], ['--contracts']]) {
      const result = await runCLI(['validate', ...args, '--json'], { cwd: project });
      expect(result.exitCode).toBe(1);
      const issues = JSON.parse(result.stdout).diagnostics;
      checks.push(issues.find((item: { message: string }) => item.message.startsWith('Section "Business Logic":')));
    }
    for (const [index, issue] of checks.entries()) {
      expect.soft(issue).toMatchObject({ line: lineOf(index ? source : delta), repair: { templatePath: expect.any(String) } });
    }
    if (!rule) expect(compiled.diagnostics.find(issue => issue.code === 'EMPTY_BUSINESS_SECTION')).toMatchObject({
      line: lineOf(delta), repair: { templatePath: expect.any(String) },
    });
  });

  it('reports only the failing repeated Section body before its first case', async () => {
    const excerpt = '  ### Section: Business Logic\r\n#### Detail\r\nActual rule.';
    const body = contract + '\n' + excerpt + '\r\n\r\n#### Acceptance Case: Example\r\nUnrelated case.';
    const project = await createProject(body);
    const result = await runCLI(['validate', 'inventory', '--type', 'contract', '--json'], { cwd: project });
    const line = files(body)[3][1].split('\n').findIndex(line => line.startsWith('  ### Section:')) + 1;
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
      line, message: expect.stringContaining('Section must contain SHALL'),
      repair: expect.objectContaining({ templatePath: expect.any(String) }),
    }));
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

  it('accepts English headings with localized prose, diagrams and arbitrary additional Sections', () => {
    expect(diagnostics(contract + '\n### Section: 独立保留策略\nSHALL 保留必要记录。\n')).toEqual([]);
  });

  it.each(['Scope and Non-goals', 'Business Logic', 'Edge Cases and Exception Handling', 'Key Acceptance Cases'])(
    'rejects renaming or omitting the fixed Section %s', name => {
      const result = diagnostics(contract.replace(`### Section: ${name}`, '### Section: 自选标题'));
      expect(result).toContainEqual(expect.objectContaining({ code: 'MISSING_BUSINESS_SECTION', level: 'ERROR', identity: 'inventory' }));
    },
  );

  it('rejects duplicates and empty required Sections', () => {
    expect(diagnostics(contract + '\n### Section: Business Logic\nSHALL do it.\n'))
      .toContainEqual(expect.objectContaining({ code: 'DUPLICATE_SECTION_NAME' }));
    expect(diagnostics(contract.replace('库存 SHALL 拒绝空商品 ID。', '   ')))
      .toContainEqual(expect.objectContaining({ code: 'EMPTY_BUSINESS_SECTION' }));
  });

  it('requires a nonempty acceptance case in its dedicated Section', () => {
    expect(diagnostics(contract.slice(0, contract.indexOf('#### Acceptance Case:'))))
      .toContainEqual(expect.objectContaining({ code: 'MISSING_KEY_ACCEPTANCE_CASE' }));
    expect(diagnostics(contract.replace('库存为零时下单失败，库存不变。', '')))
      .toContainEqual(expect.objectContaining({ code: 'EMPTY_KEY_ACCEPTANCE_CASE' }));
    expect(diagnostics(contract.replace('#### 扣减与返还', '#### Acceptance Case: misplaced')))
      .toContainEqual(expect.objectContaining({ code: 'MISPLACED_ACCEPTANCE_CASE' }));
  });

  it('does not infer applicability from prose, identities or titles', () => {
    expect(diagnostics('## Specification\n\n### Section: 概念定义\nSHALL define business-specification and inventory.\n',
      kind.replace('contractFormat: business-specification\n', ''))).toEqual([]);
  });

  it('rejects an unknown format or optional business contract policy', () => {
    expect(diagnostics(contract, kind.replace('business-specification', 'typo')))
      .toContainEqual(expect.objectContaining({ code: 'INVALID_CONTRACT_FORMAT' }));
    expect(diagnostics(contract, kind.replace('contract: required', 'contract: optional')))
      .toContainEqual(expect.objectContaining({ code: 'INVALID_BUSINESS_CONTRACT_POLICY' }));
    expect(diagnostics('')).toContainEqual(expect.objectContaining({ code: 'MISSING_BUSINESS_SECTION' }));
  });

  it('preserves the declared format through parse/serialize round trips', async () => {
    const parsed = parseSemanticModelFiles(files());
    const business = parsed.model.elementKinds.find(item => item.identity === 'business');
    expect(business).toHaveProperty('contractFormat', 'business-specification');
    const serialized = serializeSemanticModel(parsed.model);
    const root = await createModelRoot(Object.fromEntries([...serialized].map(([name, bytes]) => [name, bytes.toString()])));
    expect((await parseSemanticModel(root)).model).toEqual(parsed.model);
  });

  it('validates the complete expected model rather than requiring all four Sections in each delta', async () => {
    const project = await createProject();
    const changeDir = path.join(project, '.xirang', 'changes', 'test', 'elements', 'cases');
    await fs.mkdir(changeDir, { recursive: true });
    const unit = '---\nentity: element-declaration\nidentity: inventory\ndefinition: 库存管理。\n---\n\n';
    await fs.writeFile(path.join(changeDir, 'inventory.md'), unit + '## MODIFIED Sections\n\n### Section: Business Logic\n库存 SHALL 原子扣减，30 分钟未支付时返还。\n');
    const compiled = await compileChange(project, 'test');
    expect(compiled.diagnostics).toEqual([]);
    expect(compiled.valid).toBe(true);
    await fs.writeFile(path.join(changeDir, 'inventory.md'), unit + '## REMOVED Sections\n\n### Section: Key Acceptance Cases\n');
    const invalid = await compileChange(project, 'test');
    expect(invalid.valid).toBe(false);
    expect(invalid.diagnostics).toContainEqual(expect.objectContaining({
      code: 'MISSING_BUSINESS_SECTION', identity: 'inventory#Key Acceptance Cases', path: 'elements/cases/inventory.md',
      repair: expect.objectContaining({ templatePath: expect.any(String) }),
    }));
  });

  it('locates each missing business Section at the declaration that introduces the requirement', async () => {
    const project = await createProject('## Specification\n\n### Section: Old\nSHALL hold.\n');
    const change = path.join(project, '.xirang/changes/retype');
    const unit = 'elements/nested/retype.md';
    await fs.mkdir(path.join(change, 'elements/nested'), { recursive: true });
    await fs.writeFile(path.join(change, 'proposal.md'), '# Retype inventory\n');
    await fs.writeFile(path.join(project, '.xirang/model/elements/inventory.md'), files('## Specification\n\n### Section: Old\nSHALL hold.\n')[3][1]
      .replace('kind: business', 'kind: capability'));
    await fs.writeFile(path.join(project, '.xirang/model/metamodel/capability.md'), kind.replace('identity: business', 'identity: capability')
      .replace('contractFormat: business-specification\n', ''));
    await fs.writeFile(path.join(change, unit), files('')[3][1].replace('---\nentity:', '---\noperation: MODIFIED\nentity:'));
    const result = await runCLI(['validate', '--change', 'retype', '--json'], { cwd: project });
    expect(result.exitCode).toBe(1);
    const issues = JSON.parse(result.stdout).diagnostics;
    expect(issues).toHaveLength(4);
    expect(issues).toEqual(expect.arrayContaining(['Scope and Non-goals', 'Business Logic', 'Edge Cases and Exception Handling', 'Key Acceptance Cases']
      .map(name => expect.objectContaining({ path: unit, identity: `inventory#${name}`, message: expect.stringContaining('MISSING_BUSINESS_SECTION') }))));
  });

  it('applies a Kind format change to existing instances even without Element deltas', async () => {
    const project = await createProject('## Specification\n\n### Section: Old\nSHALL hold.\n',
      kind.replace('contractFormat: business-specification\n', ''));
    const delta = path.join(project, '.xirang/changes/format/metamodel');
    await fs.mkdir(delta, { recursive: true });
    await fs.writeFile(path.join(delta, 'business.md'), kind.replace('---\nentity:', '---\noperation: MODIFIED\nentity:'));
    const compiled = await compileChange(project, 'format');
    expect(compiled.valid).toBe(false);
    expect(compiled.diagnostics.filter(item => item.code === 'MISSING_BUSINESS_SECTION')).toHaveLength(4);
  });

  it('enforces the format through architecture, direct Contract and bulk CLI validation', async () => {
    const project = await createProject();
    for (const args of [['arch', 'validate', '--json'], ['validate', 'inventory', '--type', 'contract', '--json'], ['validate', '--contracts', '--json']]) {
      expect((await runCLI(args, { cwd: project })).exitCode).toBe(0);
    }
    for (const body of [contract.replace('### Section: Business Logic', '### Section: 自选机制'), '']) {
      await fs.writeFile(path.join(project, '.xirang/model/elements/inventory.md'), files(body)[3][1]);
      for (const args of [['arch', 'validate', '--json'], ['validate', 'inventory', '--type', 'contract', '--json'], ['validate', '--contracts', '--json']]) {
        const result = await runCLI(args, { cwd: project });
        expect(result.exitCode).toBe(1);
        expect(JSON.parse(result.stdout).success).toBe(false);
        expect(result.stdout).toContain('MISSING_BUSINESS_SECTION');
        expect(result.stdout).toContain('"agentPrompt"');
        expect(result.stdout).toContain('"templatePath"');
      }
    }
  });

  it('locates incomplete business structures and explains the minimum valid Contract', async () => {
    const project = await createProject(contract.replace('### Section: Business Logic', '### Section: Other logic'));
    const result = await runCLI(['validate', 'inventory', '--type', 'contract', '--json'], { cwd: project });
    expect(result.exitCode).toBe(1);
    const issue = JSON.parse(result.stdout).diagnostics.find((item: { identity?: string }) => item.identity === 'inventory#Business Logic');
    expect(issue.path).toBe('elements/inventory.md');
    expect(issue.repair).toMatchObject({ templatePath: expect.any(String) });
    expect(issue.message).toContain('model/business-specification.md');
    expect(issue.message).not.toContain('## Specification');
    expect(await fs.readFile(issue.repair.templatePath, 'utf8')).toContain('#### Acceptance Case:');
  });

  it('exposes the format to Agents through outline and query', async () => {
    const project = await createProject();
    const outline = await runCLI(['arch', 'outline', '--metamodel', '--format', 'json'], { cwd: project });
    expect(outline.exitCode).toBe(0);
    expect(JSON.parse(outline.stdout).data.metamodel.elementKinds).toContainEqual(expect.objectContaining({
      identity: 'business', contractFormat: 'business-specification',
    }));
    const query = await runCLI(['arch', 'query', 'inventory', '--json'], { cwd: project });
    expect(query.exitCode).toBe(0);
    expect(JSON.parse(query.stdout).data.elements.inventory.contractFormat).toBe('business-specification');
  });

});
