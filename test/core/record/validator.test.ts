import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { readRecordSemanticContext } from '../../../src/core/record/validator.js';
import { minimalModel, writeProjectModel, elementUnit } from '../../helpers/model-fixture.js';

const roots: string[] = [];
afterEach(async () => { for (const root of roots.splice(0)) await fs.rm(root, { recursive: true, force: true }); });
async function workspace() { const root = await fs.mkdtemp(path.join(os.tmpdir(), 'record-context-')); roots.push(root); return root; }

describe('Record 上下文读取', () => {
  it('仅在初始化后允许首次建模使用无 Semantic Model 基准，且只读操作不创建目录', async () => {
    const root = await workspace();
    await expect(readRecordSemanticContext(root)).rejects.toMatchObject({ code: 'MODEL_MISSING' });
    expect(await fs.readdir(root)).toEqual([]);
    await fs.mkdir(path.join(root, '.xirang'));
    await expect(readRecordSemanticContext(root)).rejects.toMatchObject({ code: 'MODEL_MISSING' });
    await fs.writeFile(path.join(root, '.xirang', 'config.yml'), '{}\n');
    expect(await readRecordSemanticContext(root)).toMatchObject({ model: null, semanticModelFingerprint: expect.stringMatching(/^[a-f0-9]{64}$/) });
    expect(await fs.readdir(path.join(root, '.xirang'))).toEqual(['config.yml']);
  });

  it('ignores empty folders and set order but preserves Section order', async () => {
    const root = await workspace();
    await fs.mkdir(path.join(root, '.xirang'));
    await fs.writeFile(path.join(root, '.xirang/config.yaml'), '{}\n');
    const fingerprint = async () => (await readRecordSemanticContext(root)).semanticModelFingerprint;
    const empty = await fingerprint();
    await fs.mkdir(path.join(root, '.xirang/model/elements'), { recursive: true });
    expect(await fingerprint()).toBe(empty);
    const write = (parents: string[], sections: string[]) => writeProjectModel(root, minimalModel({
      elementKinds: [{ identity: 'component', parents }],
      elements: [{ identity: 'item', sections: '## Contract\n\n' + sections.map(name => `### Section: ${name}\n\n${name} content.`).join('\n\n') }],
    }));
    await write(['project', 'domain'], ['One', 'Two']);
    const initial = await fingerprint();
    expect(initial).not.toBe(empty);
    await write(['domain', 'project'], ['One', 'Two']);
    expect(await fingerprint()).toBe(initial);
    await write(['domain', 'project'], ['Two', 'One']);
    expect(await fingerprint()).not.toBe(initial);
  });

  it('存在但解析损坏或语义无效时不得退化为不存在', async () => {
    const root = await workspace();
    await writeProjectModel(root, minimalModel());
    const valid = await readRecordSemanticContext(root);
    expect(valid.model?.elements[0].declaration.identity).toBe('root');
    const file = path.join(root, '.xirang', 'model', 'elements', 'root.md');
    for (const bad of ['---\ninvalid: [\n', elementUnit({ identity: 'root', kind: 'ghost', parent: null })]) {
      await fs.writeFile(file, bad);
      await expect(readRecordSemanticContext(root)).rejects.toMatchObject({ code: 'MODEL_INVALID' });
      expect(await fs.readFile(file, 'utf8')).toBe(bad);
    }
  });

  it('拒绝符号链接，不读取链接指向的模型', async context => {
    if (process.platform === 'win32') return context.skip();
    const root = await workspace(); const outside = await workspace();
    await writeProjectModel(outside, minimalModel());
    await fs.mkdir(path.join(root, '.xirang'));
    await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), 'schema: semantic-model\n');
    await fs.symlink(path.join(outside, '.xirang', 'model'), path.join(root, '.xirang', 'model'));
    await expect(readRecordSemanticContext(root)).rejects.toMatchObject({ code: 'MANAGED_PATH_UNSAFE' });
  });
});
