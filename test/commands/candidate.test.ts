import { Command } from 'commander';
import { describe, expect, it } from 'vitest';
import { registerCandidateCommand } from '../../src/commands/candidate.js';

describe('Candidate command registration', () => {
  it('registers init and status with their current options', () => {
    const program = new Command();
    registerCandidateCommand(program);

    const candidate = program.commands.find((command) => command.name() === 'candidate');
    expect(candidate).toBeDefined();
    expect(candidate?.commands.map((command) => command.name())).toEqual([
      'init',
      'status',
      'validate',
      'promote',
    ]);

    const init = candidate?.commands.find((command) => command.name() === 'init');
    expect(init?.options.map((option) => option.long)).toEqual(['--from', '--from-path']);
    const status = candidate?.commands.find((command) => command.name() === 'status');
    expect(status?.options.map((option) => option.long)).toEqual(['--json', '--details']);
    const validate = candidate?.commands.find((command) => command.name() === 'validate');
    expect(validate?.options.map((option) => option.long)).toEqual(['--json', '--details']);
    const promote = candidate?.commands.find((command) => command.name() === 'promote');
    expect(promote?.options.map((option) => option.long)).toEqual(['--digest', '--json']);
  });
});
