import { promises as fs } from 'node:fs';
import path from 'node:path';

/** Windows file locks (Defender scans, handle release) make recursive temp removal flaky. */
export async function removeTempDir(root: string): Promise<void> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      await fs.rm(root, { recursive: true, force: true });
      return;
    } catch (cause) {
      const code = (cause as NodeJS.ErrnoException).code;
      if (code !== 'EBUSY' && code !== 'EPERM' && code !== 'ENOTEMPTY' && code !== 'EACCES') throw cause;
      if (attempt >= 8) throw cause;
      await new Promise(resolve => setTimeout(resolve, 100 * (attempt + 1)));
    }
  }
}

export async function writeBaselineFixture(root: string, dir: string) {
  await fs.writeFile(path.join(dir, '.quality.json'), JSON.stringify({
    schemaVersion: 8, changeId: path.basename(dir), baseline: { checkoutRoot: root, branchName: 'main', baseCommit: 'a'.repeat(40) },
    reviews: [], opt: null,
  }));
}
