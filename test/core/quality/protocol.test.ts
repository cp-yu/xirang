import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { affirmativeSealSchema, commandSchemas, reviewContextSchema, optContextSchema } from '../../../src/core/quality/command-schema.js';
import { clarificationDiagnostics, optSequenceDiagnostic, qualityInputDiagnostics, qualityReadDiagnostics, qualityDiagnosticExitCode } from '../../../src/core/quality/diagnostics.js';
import { getApplyChangeSkillTemplate } from '../../../src/core/templates/skill-templates.js';
import { markdownCodeBlocks } from '../../helpers/markdown-script.js';
import { runCLI } from '../../helpers/run-cli.js';

const reference = () => getApplyChangeSkillTemplate().referenceFiles!.find(file => file.path === 'references/quality/cli.md')!.content;

function jsonBlocks(markdown: string) {
  return markdownCodeBlocks(markdown, 'json').map(block => JSON.parse(block));
}

describe('quality protocol projection', () => {
  it.each([
    ['review', [{ reviewContext: { reviewKind: 'full-change' } }, { reviewKind: 'clarification' }]],
    ['opt', [{ disposition: 'delivered' }, { disposition: 'not_performed' }]],
    ['seal', [{ canRun: true, testsExpectedToPass: true }]],
  ] as const)('shows callable %s inputs in help and the Apply reference', async (name, variants) => {
    const help = await runCLI(['quality', name, '--help']);
    expect(help.exitCode, help.stderr).toBe(0);
    const schema = z.toJSONSchema(commandSchemas[name], { io: 'input' });
    expect(jsonBlocks(reference())).toContainEqual(schema);
    const blocks = jsonBlocks(help.stdout);
    const helpSchema = name === 'seal' ? z.toJSONSchema(affirmativeSealSchema, { io: 'input' }) : schema;
    expect(blocks.filter(value => '$schema' in value)).toEqual([helpSchema]);
    expect(blocks.filter(value => !('$schema' in value)).map(example => commandSchemas[name].parse(example)))
      .toMatchObject(variants);
    expect(help.stdout).not.toMatch(/--version|recordedRevision|\brevision\b/i);
    for (const { code } of [...qualityInputDiagnostics.common, ...qualityInputDiagnostics[name]]) {
      expect(help.stdout).toContain(`${code} (exit ${qualityDiagnosticExitCode(code)})`);
    }
    if (name !== 'seal') {
      const contextCommand = `xirang workspace ${name}-check demo --context`;
      for (const source of [help.stdout, reference()]) {
        const invocation = source.split('\n').find(line => line.startsWith(`${contextCommand} '`));
        const context = JSON.parse(invocation!.split("'")[1]);
        const contextSchema = name === 'review' ? reviewContextSchema : optContextSchema;
        expect(contextSchema.parse(context)).toEqual(context);
      }
    }
  });

  it('separates successful status output from read failures in help', async () => {
    const help = await runCLI(['quality', 'status', '--help']);
    expect(help.exitCode, help.stderr).toBe(0);
    const [success, failures] = help.stdout.split(/^Read failures:\s*$/m);
    expect(failures.trim().split(/\n{2,}/)).toEqual(
      qualityReadDiagnostics.map(({ code, message }) => `${code} (exit ${qualityDiagnosticExitCode(code)}): ${message}`),
    );
    expect(success).toContain('Exit 0:');
    for (const value of ['needs_review', 'needs_optimize', 'all_done']) {
      expect(success).toContain(`  ${value}:`);
    }
    for (const code of [
      'FULL_CHANGE_REVIEW_REQUIRED',
      'POST_OPT_REVIEW_REQUIRED', 'SEAL_REVIEW_COMMIT_MISMATCH', 'OPT_DISPOSITION_REQUIRED', 'SEAL_REQUIRED',
    ]) {
      expect(success).toContain(`  ${code}:`);
      expect(failures).not.toContain(`${code} (exit `);
    }
  });

  it('projects command names and diagnostic codes into the Apply reference', async () => {
    const rootHelp = await runCLI(['quality', '--help']);
    expect(rootHelp.exitCode).toBe(0);
    const commandList = rootHelp.stdout.trim().split(/^Commands:\s*$/m);
    expect(commandList).toHaveLength(2);
    const commands = Array.from(commandList[1].matchAll(/^\s*([a-z]+) \[options\] <change-name>/gm), match => match[1]);
    expect(commands).toEqual(['baseline', 'review', 'opt', 'seal', 'status']);
    expect(reference()).toContain(`Subcommands: ${commands.map(name => `xirang quality ${name}`).join(', ')}`);
    for (const { code } of [...Object.values(clarificationDiagnostics), optSequenceDiagnostic]) {
      expect(reference()).toContain(`${code}:`);
    }
  });
});
