import { describe, expect, it } from 'vitest';

import { getReviewerSubagentTemplate } from '../../src/core/templates/workflows/reviewer.js';

describe('reviewer severity escalation contract', () => {
  it('retains applicable cleanliness and unauthorized-behavior checks', () => {
    const instructions = getReviewerSubagentTemplate().prompt;

    expect(instructions).toContain('Preserve applicable cleanliness and unauthorized-behavior checks');
  });
});
