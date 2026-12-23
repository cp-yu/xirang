import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  assertContainedPath,
  projectRelativePosix,
  validateRecordFilename,
} from '../../../src/core/record/paths.js';

describe('record paths', () => {
  it('accepts contained portable filenames and rejects escapes and Windows reserved names on every platform', () => {
    for (const name of ['design.md', 'design_2-accepted.md', '1..md', 'a'.repeat(252) + '.md']) expect(validateRecordFilename(name)).toBe(name);
  });

  it.each([
    ['../design.md', /path/i], ['folder\\design.md', /path/i], ['C:design.md', /path/i],
    ['CON.md', /reserved/i], ['nul.extra.md', /reserved/i], ['COM1.md', /reserved/i],
    ['.hidden.md', /start/i], ['', /start/i], ['a b.md', /characters/i],
    ['design.yaml', /\.md/], ['design.MD', /\.md/], ['a'.repeat(253) + '.md', /255/],
  ] as const)('explains why %s is not a portable record filename', (name, reason) => {
    expect(() => validateRecordFilename(name)).toThrow(reason);
  });

  it('checks containment and presents POSIX paths with Windows semantics', () => {
    const root = 'C:\\project with spaces';
    const target = 'C:\\project with spaces\\.xirang\\records\\a-20260729T120000Z-a1b2c3d4.md';
    expect(assertContainedPath(root, target, path.win32)).toBe(target);
    expect(projectRelativePosix(root, target, path.win32)).toBe(
      '.xirang/records/a-20260729T120000Z-a1b2c3d4.md',
    );
    expect(() => assertContainedPath(root, 'C:\\outside\\file.md', path.win32)).toThrow(/outside/i);
    expect(() => assertContainedPath(root, 'D:\\repo\\file.md', path.win32)).toThrow(/outside/i);
  });
});
