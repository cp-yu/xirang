import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  assertContainedPath,
  projectRelativePosix,
  validateRecordFilename,
} from '../../../src/core/record/paths.js';

describe('record paths', () => {
  it('accepts contained portable filenames and rejects escapes and Windows reserved names on every platform', () => {
    for (const name of ['design.md', 'design_2-accepted.md']) expect(validateRecordFilename(name)).toBe(name);
    for (const name of ['../design.md', 'folder/design.md', 'folder\\design.md', 'C:design.md', 'CON.md', 'nul.md', 'COM1.md', '.hidden.md']) expect(() => validateRecordFilename(name)).toThrow('filename');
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
