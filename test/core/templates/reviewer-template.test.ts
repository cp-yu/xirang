import { describe, expect, it } from 'vitest';

import { generateSubagentContent } from '../../../src/core/shared/subagent-generation.js';
import { getReviewerSubagentTemplate } from '../../../src/core/templates/workflows/reviewer.js';

describe('reviewer subagent template', () => {
  it('includes Xirang philosophy and shared semantic navigation context', () => {
    const prompt = getReviewerSubagentTemplate().prompt;

    expect(prompt).toContain('model/context.md');
    expect(prompt).toContain('testing/test-quality.md');
    expect(prompt).not.toMatch(/arch query[^\n]*(--relations|--depth)/);
  });

  it('provides read-only responsibility without tool-level denial', () => {
    const template = getReviewerSubagentTemplate();
    expect(template.name).toBe('xirang-reviewer');
    expect(template.tools).toBeUndefined();
    expect(template.disallowedTools).toBeUndefined();
    expect(template.mode).toBe('workspace-write');
    expect(template.prompt).toContain('xirang workspace review-check "<change>" --project-root "<projectRoot>" --assignment <assignmentId>');
    expect(generateSubagentContent(template, 'claude', 'TEST')).not.toContain('tools:');
    expect(generateSubagentContent(template, 'pi', 'TEST')).not.toContain('tools:');
    expect(generateSubagentContent(template, 'opencode', 'TEST')).toContain('edit: allow');
    expect(generateSubagentContent(template, 'codex', 'TEST')).toContain('sandbox_mode = "workspace-write"');
  });

});
