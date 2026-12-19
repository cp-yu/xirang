import { describe, expect, it } from 'vitest';

import { generateSubagentContent } from '../../../src/core/shared/subagent-generation.js';
import { getReviewerSubagentTemplate } from '../../../src/core/templates/workflows/reviewer.js';

describe('reviewer subagent template', () => {
  it('routes semantic navigation and evidence checks to shared references', () => {
    const { prompt, referenceDependencies } = getReviewerSubagentTemplate();

    expect(prompt).toContain('model/context.md');
    expect(prompt).toContain('.xirang/references/model/expected.md');
    expect(referenceDependencies?.map(file => file.path)).toContain('references/model/expected.md');
    expect(prompt).toContain('implementation/coding.md');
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
