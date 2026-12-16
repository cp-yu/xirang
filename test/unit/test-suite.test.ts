import path from 'node:path';
import { expect, it } from 'vitest';
import { groups, planTests, testId, workerLimit } from '../../scripts/test-suite.mjs';

it('assigns the generic writeback protocol independently of path separators and the editor', () => {
  const file = path.join('test', 'core', 'expected-model-writeback.test.ts');
  for (const name of [file, file.replaceAll('/', '\\')]) {
    expect(groups['change-lifecycle'].heavy).toContain(testId(name));
  }
});

it('refuses unassigned files and competing assignments even outside a requested group', () => {
  const file = path.join('test', 'extra.test.ts');
  expect(() => planTests([file])).toThrow(/Unassigned.*extra/);
  const both = { light: ['extra'], heavy: ['extra'] };
  expect(() => planTests([file], { sample: both })).toThrow(/Multiple.*extra/);
  const light = { light: ['extra'], heavy: [] };
  expect(() => planTests([file], { a: light, b: light })).toThrow(/Multiple.*extra/);
});

it.each([
  [16, '', 8, 4], [2, '', 2, 2], [1, '', 1, 1], [0, '', 1, 1],
  [16, '2', 2, 2], [16, '1', 1, 1], [16, '1.5', 8, 4], [2, '5', 5, 5],
] as const)('uses available parallelism %i and override "%s"', (cpu, override, light, heavy) => {
  expect(workerLimit('light', cpu, override)).toBe(light);
  expect(workerLimit('heavy', cpu, override)).toBe(heavy);
});
