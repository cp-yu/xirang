import { markdownCodeBlocks } from '../helpers/markdown-script.js';
import { describe, expect, it } from 'vitest';

import { generateSubagentContent } from '../../src/core/shared/subagent-generation.js';
import { getReviewerSubagentTemplate } from '../../src/core/templates/workflows/reviewer.js';

function normalizePrompt(content: string): string {
  return content.slice(content.indexOf('## Role')).replace(/\n"""\s*$/, '').replace(/\s+/g, ' ').trim();
}

describe('xirang reviewer skill content', () => {
  it('renders the recurring-finding protocol marker', () => {
    const instructions = getReviewerSubagentTemplate().prompt;

    expect(instructions).toMatch(/Recurs:\s+<earlier commit>/);
  });
  it('projects the strict formal opinion schema', () => {
    const instructions = getReviewerSubagentTemplate().prompt;
    const parsedSchema = markdownCodeBlocks(instructions, 'json').map(value => JSON.parse(value))
      .find(schema => Array.isArray(schema.properties.reviewKind.enum));
    expect(parsedSchema).toBeDefined();
    expect(parsedSchema.required).toEqual(['reviewKind', 'commit', 'result', 'summary', 'findings']);
    expect(new Set(parsedSchema.properties.reviewKind.enum)).toEqual(new Set(['full-change', 'incremental']));
    expect(parsedSchema.properties).not.toHaveProperty('reviewId');
    expect(parsedSchema.properties).not.toHaveProperty('scope');
  });

  it('keeps generated Codex and Claude Reviewer prompt bodies equivalent', () => {
    const template = getReviewerSubagentTemplate();
    const codex = generateSubagentContent(template, 'codex', 'test');
    const claude = generateSubagentContent(template, 'claude', 'test');

    expect(normalizePrompt(codex)).toBe(normalizePrompt(claude));
    expect(normalizePrompt(codex)).toBe(normalizePrompt(template.prompt));
  });
});
