import { parse as parseToml } from 'smol-toml';
import { markdownCodeBlocks } from '../helpers/markdown-script.js';
import { describe, expect, it } from 'vitest';

import { generateSubagentContent } from '../../src/core/shared/subagent-generation.js';
import { getReviewerSubagentTemplate } from '../../src/core/templates/workflows/reviewer.js';

function normalizePrompt(content: string): string {
  return content.slice(content.indexOf('## Role')).replace(/\s+/g, ' ').trim();
}

describe('xirang reviewer skill content', () => {
  it('renders the recurring-finding protocol marker', () => {
    const instructions = getReviewerSubagentTemplate().prompt;

    expect(instructions).toMatch(/Recurs:\s+<earlier commit>/);
  });
  it('projects the strict formal opinion schema', () => {
    const instructions = getReviewerSubagentTemplate().prompt;
    const parsedSchema = markdownCodeBlocks(instructions, 'json').map(value => JSON.parse(value))
      .find(schema => Array.isArray(schema.properties.reviewContext.properties.reviewKind.enum));
    expect(parsedSchema).toBeDefined();
    expect(parsedSchema.required).toEqual(['reviewContext', 'scope', 'result', 'summary', 'findings']);
    expect(new Set(parsedSchema.properties.reviewContext.properties.reviewKind.enum)).toEqual(new Set(['full-change', 'incremental']));
    expect(parsedSchema.properties).not.toHaveProperty('reviewId');
  });

  it('keeps generated Codex and Claude Reviewer prompt bodies equivalent', () => {
    const template = getReviewerSubagentTemplate();
    const codex = parseToml(generateSubagentContent(template, 'codex', 'test')).developer_instructions as string;
    const claude = generateSubagentContent(template, 'claude', 'test');

    expect(normalizePrompt(codex)).toBe(normalizePrompt(claude));
    expect(normalizePrompt(codex)).toBe(normalizePrompt(template.prompt));
  });
});
