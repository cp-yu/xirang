import { describe, expect, it } from 'vitest';
import { validateTaskStructure } from '../../src/core/parsers/task-structure.js';
import { taskProgress } from '../../src/utils/task-progress.js';

describe('taskProgress', () => {
  it('counts only top-level goals and preserves completed work under a cancelled goal', () => {
    const tasks = validateTaskStructure(`## Goals
- [-] G1: Export settings
  - Contract: \`feature\` / Section "Export"
  - Verify: Settings can be exported.
  - [x] Serialize settings
  - [-] Write the file
  - Skip: User cancelled export.
- [ ] G2: Import settings
  - Contract: \`feature\` / Section "Import"
  - Verify: Settings can be imported.
  - [x] Check the reader
## Required Corrections
- [ ] R1: Repair import
`);
    expect(tasks.issues).toEqual([]);
    expect(tasks.goals[0].subtasks).toMatchObject([
      { state: 'completed' }, { state: 'skipped', skip: 'User cancelled export.' },
    ]);
    expect(taskProgress(tasks.goals)).toEqual({ total: 2, completed: 0, skipped: 1, remaining: 1 });
  });
});
