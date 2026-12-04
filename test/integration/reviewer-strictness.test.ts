import { describe, expect, it } from 'vitest';

import { generateSubagentContent } from '../../src/core/shared/subagent-generation.js';
import { getReviewerSubagentTemplate } from '../../src/core/templates/workflows/reviewer.js';

const reviewer = generateSubagentContent(getReviewerSubagentTemplate(), 'pi', 'TEST');

describe('reviewer strictness integration contract', () => {
  it('treats a violated design decision as critical even when a code comment explains the deviation', () => {
    expect(reviewer).toContain('A design decision violated by implementation is CRITICAL, even if a code comment explains the deviation');
  });

  it('does not treat TODO markers alone as findings', () => {
    expect(reviewer).toContain('TODO/FIXME/HACK comments alone are not findings');
  });

  it('retains applicable cleanliness and unauthorized-behavior checks', () => {
    expect(reviewer).toContain('Preserve applicable cleanliness and unauthorized-behavior checks');
  });
});
