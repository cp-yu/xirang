import { describe, expect, it } from 'vitest';

import { getReviewerSubagentTemplate } from '../../src/core/templates/workflows/reviewer.js';

describe('reviewer correctness escalation contract', () => {
  it('treats unsupported behavior and violated design decisions as critical', () => {
    const instructions = getReviewerSubagentTemplate().prompt;

    expect(instructions).toContain('A behavior change not supported by a goal, Delta Section or design decision is CRITICAL');
    expect(instructions).toContain('A design decision violated by implementation is CRITICAL');
  });

});
