import { describe, expect, it } from 'vitest';
import { validateTaskStructure } from '../../src/core/parsers/task-structure.js';
import {
  changeTaskProgress, formatTaskStatus, implementationStatus, listedStatus, readTaskProgress, taskProgress,
} from '../../src/utils/task-progress.js';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const goal = (mark: string, id: string, skip?: string) => [
  `- [${mark}] ${id}: Deliver ${id}`,
  '  - Contract: `feature` / Section "Behavior"',
  '  - Verify: Behavior is observable.',
  ...(skip ? [`  - Skip: ${skip}`] : []),
];

function progressOf(...lines: string[]) {
  const tasks = validateTaskStructure(lines.join('\n'));
  expect(tasks.issues).toEqual([]);
  return changeTaskProgress('valid', tasks);
}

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
    expect(taskProgress(tasks.goals)).toEqual({ total: 2, done: 0, skipped: 1, pending: 1, pendingIds: ['G2'] });
    expect(taskProgress(tasks.requiredCorrections)).toEqual({ total: 1, done: 0, skipped: 0, pending: 1, pendingIds: ['R1'] });
  });
});

describe('implementation status shared by status, list and archive --abandon', () => {
  it('stays in progress when every Goal is done but a Required Correction is pending', () => {
    const progress = progressOf('## Goals', ...goal('x', 'G1'), ...goal('x', 'G2'), '## Required Corrections', '- [ ] R1: Repair');
    expect(progress.goals).toMatchObject({ total: 2, done: 2, pending: 0, pendingIds: [] });
    expect(progress.corrections).toMatchObject({ total: 1, pending: 1, pendingIds: ['R1'] });
    expect(implementationStatus(progress)).toBe('in-progress');
    expect(listedStatus(progress)).toBe('in-progress');
    expect(formatTaskStatus(progress)).toContain('R1');
  });

  it('treats Goals none with a pending correction as in progress and a finished one as no-goals', () => {
    const pending = progressOf('## Goals: none', '## Required Corrections', '- [ ] R1: Repair');
    expect(pending.goals).toMatchObject({ total: 0, pending: 0 });
    expect([implementationStatus(pending), listedStatus(pending)]).toEqual(['in-progress', 'in-progress']);
    const done = progressOf('## Goals: none', '## Required Corrections', '- [x] R1: Repair');
    expect([implementationStatus(done), listedStatus(done)]).toEqual(['complete', 'no-goals']);
  });

  it.each([
    ['nothing checked', [...goal(' ', 'G1'), ...goal(' ', 'G2')], 'not-started'],
    ['partly checked', [...goal('x', 'G1'), ...goal(' ', 'G2')], 'in-progress'],
    ['all checked', [...goal('x', 'G1'), ...goal('x', 'G2')], 'complete'],
    ['disposed with a skip', [...goal('x', 'G1'), ...goal('-', 'G2', 'Dropped')], 'resolved'],
    ['pending and skipped', [...goal(' ', 'G1'), ...goal('-', 'G2', 'Dropped')], 'in-progress'],
  ])('derives the status when %s', (_label, items, status) => {
    expect(implementationStatus(progressOf('## Goals', ...items))).toBe(status);
  });

  it('lists the reason of each skipped Goal and correction without counting subtasks', () => {
    const progress = progressOf('## Goals', ...goal('x', 'G1'), ...goal('-', 'G2', 'Dropped'),
      '## Required Corrections', '- [x] R1: Repair', '- [-] R2: Cancel', '  - Skip: Not needed.');
    expect(progress.skipped).toEqual([{ id: 'G2', reason: 'Dropped' }, { id: 'R2', reason: 'Not needed.' }]);
  });

  it('gives an invalid or missing checklist no partial counts', async () => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-task-progress-'));
    try {
      expect((await readTaskProgress(root)).progress).toMatchObject({ checklist: 'missing', goals: { total: 0 } });
      await fs.writeFile(path.join(root, 'tasks.md'), [...goal('x', 'G1'), '', '## Notes', '- [ ] G2: Not a goal'].join('\n'));
      const { progress, issues } = await readTaskProgress(root);
      expect(issues.length).toBeGreaterThan(0);
      expect(progress).toMatchObject({ checklist: 'invalid', goals: { total: 0, done: 0, pendingIds: [] }, skipped: [] });
      expect([implementationStatus(progress), listedStatus(progress)]).toEqual(['invalid', 'invalid']);
    } finally { await fs.rm(root, { recursive: true, force: true }); }
  });
});
