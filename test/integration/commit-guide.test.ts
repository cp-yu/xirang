import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { expect, it } from 'vitest';
import { stringify } from 'yaml';

const exec = promisify(execFile);
const cli = path.resolve('bin', 'xirang.js');

it('reads commit guidance from the project, an absolute path or the user home without a fallback template', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-commit-guide-'));
  try {
    const home = path.join(root, 'user home');
    await fs.mkdir(home);
    await fs.mkdir(path.join(root, '.xirang'));
    const config = path.join(root, '.xirang', 'config.yaml');
    const options = { cwd: root, env: { ...process.env, HOME: home, USERPROFILE: home } };
    const read = () => exec(process.execPath, [cli, 'config', 'project', '--read', 'git.commitGuide'], options);
    const guide = path.join(home, 'guide.md');
    await fs.writeFile(guide, '# How to commit\n');
    for (const ref of ['~/guide.md', guide, path.relative(root, guide).split(path.sep).join('/')]) {
      await fs.writeFile(config, stringify({ configVersion: 3, schema: 'semantic-model', git: { commitGuide: ref } }));
      expect(await read()).toMatchObject({ stdout: '# git.commitGuide: ' + ref + '\n# How to commit\n', stderr: '' });
    }
    await fs.unlink(guide);
    expect(await read()).toMatchObject({ stdout: '', stderr: expect.stringContaining('git.commitGuide') });
    await fs.writeFile(config, 'schema: semantic-model\n');
    expect(await read()).toMatchObject({ stdout: '', stderr: '' });
  } finally { await fs.rm(root, { recursive: true, force: true }); }
});
