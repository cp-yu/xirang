import { describe, it, expect } from 'vitest';
import { program } from '../../../src/cli/index.js';
import { introspectCommands } from '../../../src/core/completions/introspect.js';
import { ZshGenerator } from '../../../src/core/completions/generators/zsh-generator.js';
import { BashGenerator } from '../../../src/core/completions/generators/bash-generator.js';

describe('completion of the registered CLI', () => {
  const commands = introspectCommands(program);
  const top = (name: string) => commands.find(c => c.name === name)!;
  const sub = (parent: string, name: string) => top(parent).subcommands!.find(c => c.name === name)!;

  it('uses distinct providers for active Changes, archive history and Element identities', () => {
    for (const name of ['check', 'status', 'show']) {
      expect(top(name)).toMatchObject({ acceptsPositional: true, positionalType: 'change-id' });
    }
    expect(top('archive').positionalType).toBe('archive-change-id');
    for (const name of ['get-elements', 'show-neighborhood']) {
      expect(sub('model', name)).toMatchObject({ acceptsPositional: true, positionalType: 'element-id' });
      expect(sub('model', name).singleElementArgument).toBeUndefined();
    }
    for (const name of ['show-outline', 'plan-remove']) {
      expect(sub('model', name)).toMatchObject({ positionalType: 'element-id', singleElementArgument: true });
    }
    expect(sub('model', 'show-diff').positionalType).toBe('text');
    expect(sub('model', 'export-snapshot').positionalType).toBe('path');
    expect(sub('model', 'search-elements').positionalType).toBe('text');
    expect(sub('completion', 'generate').positionalType).toBe('shell');
    expect(sub('model', 'check').acceptsPositional).toBe(false);
  });

  it('only attaches dynamic model options to registered value arguments', () => {
    const dynamic = top('model').subcommands!.flatMap(command => command.flags.flatMap(flag =>
      flag.valueType ? [`${command.name}.${flag.name}:${flag.valueType}`] : []));
    expect(dynamic.sort()).toEqual([
      'export-snapshot.change:change-id',
      'get-elements.change:change-id',
      'list-references.change:change-id', 'list-references.element:element-id',
      'list-relationship-kinds.change:change-id',
      'list-relationships.change:change-id', 'list-relationships.element:element-id',
      'plan-remove.change:change-id',
      'search-elements.change:change-id',
      'show-diff.change:change-id',
      'show-neighborhood.change:change-id',
      'show-outline.change:change-id',
    ]);
  });

  it('discovers the live options at the right level without shadow commands', () => {
    const names = commands.map(cmd => cmd.name);
    for (const name of ['arch', 'expected', 'workspace', 'verify', 'check-delta', 'bootstrap', 'migrate', 'contract', '__complete']) {
      expect(names).not.toContain(name);
    }
    expect(top('config').flags.map(f => f.name)).not.toContain('scope');
    expect(sub('config', 'set').flags.map(f => f.name)).toContain('string');
    expect(sub('candidate', 'init').flags).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: 'from', takesValue: true }),
      expect.objectContaining({ name: 'clean', takesValue: false }),
      expect.objectContaining({ name: 'current', takesValue: false }),
    ]));
    expect(sub('quality', 'assign').secondPositionalChoices).toEqual(['review', 'opt']);
    expect(sub('quality', 'open').flags.map(f => f.name)).toContain('resume');
    expect(top('status').flags.map(f => f.name)).not.toContain('no-quality');
  });

  it('routes check to active Changes in both Bash and Zsh', () => {
    const bash = new BashGenerator().generate(commands);
    expect(bash).toContain('complete -F _xirang_completion xirang');
    const zsh = new ZshGenerator().generate(commands);
    expect(zsh).toContain('#compdef xirang');
    for (const entry of [bash.match(/^    check\)([\s\S]*?)^      ;;/m)?.[1], zsh.match(/^_xirang_check\(\) \{([\s\S]*?)^}/m)?.[1]]) {
      expect(entry).toContain('_xirang_complete_changes');
      expect(entry).not.toMatch(/_xirang_complete_(?:items|contracts)/);
      expect(entry).toContain('--strict');
    }
  });
});
