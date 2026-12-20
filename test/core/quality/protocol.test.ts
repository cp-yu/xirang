import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { assignments } from '../../../src/core/quality/command-schema.js';
import { getApplyChangeSkillTemplate } from '../../../src/core/templates/skill-templates.js';
import { markdownCodeBlocks } from '../../helpers/markdown-script.js';
import { runCLI } from '../../helpers/run-cli.js';

const reference = () => getApplyChangeSkillTemplate().referenceFiles!.find(file => file.path === 'references/quality/cli.md')!.content;

describe('quality protocol projection', () => {
  it('projects both assignment schemas into quality assign help and Apply', async () => {
    const help = await runCLI(['quality', 'assign', '--help']);
    expect(help.exitCode, help.stderr).toBe(0);
    for (const value of [reference(), help.stdout]) {
      const schemas = markdownCodeBlocks(value, 'json').map(block => JSON.parse(block));
      for (const shape of Object.values(assignments)) {
        expect(schemas).toContainEqual(z.toJSONSchema(shape, { io: 'input' }));
      }
    }
    expect(help.stdout).toMatch(/^Usage: xirang quality assign \[options\] <change> <role>$/m);
    expect(help.stdout).toContain('--project-root <root>');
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

  it('renders the same current assignment and Quality command names in help and the reference', async () => {
    const help = await runCLI(['quality', '--help']);
    const openHelp = await runCLI(['quality', 'open', 'demo', '--help']);
    expect(help.exitCode, help.stderr).toBe(0);
    expect(openHelp.exitCode, openHelp.stderr).toBe(0);
    const commands = ['assign', 'baseline', 'changed-files', 'import', 'open', 'skip-opt', 'status'];
    const helpCommands = Array.from(help.stdout.matchAll(/^  (\S+) \[options\] <change>/gm), match => match[1]);
    const referenceCommands = markdownCodeBlocks(reference(), 'text').flatMap(block =>
      Array.from(block.matchAll(/^xirang quality (\S+) <change>/gm), match => match[1]));
    expect(helpCommands.sort()).toEqual(commands);
    expect(referenceCommands.sort()).toEqual(commands);
    expect(openHelp.stdout).toContain('--assignment <id>');
    expect(openHelp.stdout).toContain('--project-root <root>');
    expect(openHelp.stdout).toContain('--resume');
  });
});
