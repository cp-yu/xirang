import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';

interface WorkflowStep {
  name?: string;
  run?: string;
}

interface Workflow {
  jobs?: {
    [job: string]: {
      steps?: WorkflowStep[];
    };
  };
}

describe('Windows Definition cutover coverage', () => {
  it('executes defaults, records, and Candidate promotion on Windows', () => {
    const workflow = parse(readFileSync('.github/workflows/windows.yml', 'utf8')) as Workflow;
    const commands = Object.values(workflow.jobs ?? {}).flatMap(job => job.steps ?? []).map(step => step.run ?? '').join('\n');
    for (const testPath of [
      'test/core/project-config.test.ts', 'test/core/setup.test.ts', 'test/core/update.test.ts',
      'test/core/record/paths.test.ts', 'test/core/record/workspace.test.ts', 'test/core/record/target.test.ts',
      'test/integration/record-workflow.test.ts', 'test/commands/candidate-init.test.ts',
      'test/commands/candidate-validate.test.ts', 'test/core/candidate-digest.test.ts',
      'test/core/candidate-history.test.ts', 'test/commands/candidate-promote.test.ts',
    ]) expect(commands).toContain(testPath);
  });
});
