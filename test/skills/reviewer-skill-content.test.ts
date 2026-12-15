import { parse as parseToml } from 'smol-toml';
import { describe, expect, it } from 'vitest';

import { generateSubagentContent } from '../../src/core/shared/subagent-generation.js';
import { getReviewerSubagentTemplate } from '../../src/core/templates/workflows/reviewer.js';

describe('xirang reviewer skill content', () => {
  it.each(['pi', 'claude', 'opencode', 'codex'])('preserves the complete Reviewer prompt in %s', tool => {
    const template = getReviewerSubagentTemplate();
    const generated = generateSubagentContent(template, tool, 'test');
    const body = tool === 'codex' ? String(parseToml(generated).developer_instructions).trimEnd()
      : generated.replace(/^---\n[^]*?\n---\n\n/, '').trimEnd();
    expect(body).toBe(template.prompt.trimEnd());
  });
});
