import type { TestProject } from 'vitest/node';
import { prepareTests } from './scripts/test-suite.mjs';

// Native Vitest also needs the current artifacts before its first worker starts.
export function setup(project: TestProject) {
  prepareTests(project.vitest.state.getPaths());
}
