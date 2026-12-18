import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { assignments } from '../../../src/core/quality/command-schema.js';
import { qualityCommands } from '../../../src/core/quality/protocol.js';
import { getApplyChangeSkillTemplate } from '../../../src/core/templates/skill-templates.js';
import { markdownCodeBlocks } from '../../helpers/markdown-script.js';
import { runCLI } from '../../helpers/run-cli.js';

const reference = () => getApplyChangeSkillTemplate().referenceFiles!.find(file => file.path === 'references/quality/cli.md')!.content;

describe('quality protocol projection', () => {
  it.each(['review', 'opt'] as const)('projects the %s assignment input into help and Apply', async role => {
    const help = await runCLI(['workspace', role + '-check', '--help']);
    expect(help.exitCode, help.stderr).toBe(0);
    for (const content of [reference(), help.stdout]) {
      const schemas = markdownCodeBlocks(content, 'json').map(block => JSON.parse(block));
      expect(schemas).toContainEqual(z.toJSONSchema(assignments[role], { io: 'input' }));
      expect(content).toContain('--assignment <id>');
    }
    expect(help.stdout.includes('--resume')).toBe(role === 'opt');
  });

  it('accepts non-blank group names but only implementation goal IDs for early Review', () => {
    const group = { reviewKind: 'full', scope: 'group' };
    for (const goals of [[], ['Import', ' \t'], [1]]) {
      expect(assignments.review.safeParse({ ...group, goals }).success).toBe(false);
    }
    const named = { ...group, goals: ['统一判定', 'G1'] };
    expect(assignments.review.parse(named)).toEqual(named);
    for (const goals of [[], ['G1', '统一判定'], ['R1'], ['G01']]) {
      expect(assignments.review.safeParse({ reviewKind: 'early-partial', goals }).success).toBe(false);
    }
  });

  it('offers the same public subcommands in help and in the reference', async () => {
    const help = await runCLI(['quality', '--help']);
    const baselineHelp = await runCLI(['quality', 'baseline', '--help']);
    for (const name of Object.keys(qualityCommands)) {
      expect(help.stdout).toContain(name + ' ');
      expect(reference()).toContain('xirang quality ' + name);
    }
    expect(baselineHelp.stdout).toContain('--exchange-root <root>');
    expect(reference()).toContain('--exchange-root <root>');
    expect(reference()).not.toContain('quality seal');
  });
});
