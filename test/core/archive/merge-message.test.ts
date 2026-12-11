import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';


const projectRoot = process.cwd();

describe('archive merge message runtime boundary', () => {
  it('keeps archive CLI independent from runtime merge message generation', () => {
    const archiveSource = readFileSync(join(projectRoot, 'src', 'core', 'archive.ts'), 'utf-8');

    expect(archiveSource).not.toContain('archive/merge-message');
    expect(archiveSource).not.toContain('generateMergeMessage');
    expect(existsSync(join(projectRoot, 'src', 'core', 'archive', 'merge-message.ts'))).toBe(false);
  });

});
