import { describe, it, expect } from 'vitest';
import { Command } from 'commander';
import { introspectCommands } from '../../../src/core/completions/introspect.js';

describe('introspect', () => {
  it('提取顶层命令基本信息', () => {
    const program = new Command();
    program
      .command('check')
      .description('Check active Changes');

    const result = introspectCommands(program);

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('check');
    expect(result[0].description).toBe('Check active Changes');
  });

  it('递归提取子命令', () => {
    const program = new Command();
    const contractCmd = program
      .command('contract')
      .description('Manage Element Contracts');

    contractCmd
      .command('show')
      .description('Show a contract');

    contractCmd
      .command('check')
      .description('Validate a contract');

    const result = introspectCommands(program);

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('contract');
    expect(result[0].subcommands).toHaveLength(2);
    expect(result[0].subcommands?.[0].name).toBe('show');
    expect(result[0].subcommands?.[1].name).toBe('check');
  });

  it('提取 flag 定义', () => {
    const program = new Command();
    program
      .command('list')
      .description('List items')
      .option('--json', 'Output as JSON')
      .option('-y, --yes', 'Skip confirmation');

    const result = introspectCommands(program);

    expect(result[0].flags).toHaveLength(2);

    const jsonFlag = result[0].flags.find(f => f.name === 'json');
    expect(jsonFlag).toBeDefined();
    expect(jsonFlag?.description).toBe('Output as JSON');
    expect(jsonFlag?.takesValue).toBe(false);

    const yesFlag = result[0].flags.find(f => f.name === 'yes');
    expect(yesFlag).toBeDefined();
    expect(yesFlag?.short).toBe('y');
  });

  it('提取带参数值的 flags', () => {
    const program = new Command();
    const cmd = program
      .command('list')
      .description('List active Changes');

    const sortOption = cmd.createOption('--sort <order>', 'Sort Changes')
      .choices(['recent', 'name']);
    cmd.addOption(sortOption);

    const result = introspectCommands(program);

    const sortFlag = result[0].flags.find(f => f.name === 'sort');
    expect(sortFlag).toBeDefined();
    expect(sortFlag?.takesValue).toBe(true);
    expect(sortFlag?.values).toEqual(['recent', 'name']);
  });

  it('提取位置参数', () => {
    const program = new Command();
    program
      .command('check [change]')
      .description('Check a Change');

    const result = introspectCommands(program);

    expect(result[0].acceptsPositional).toBe(true);
  });

  it('过滤 hidden 命令', () => {
    const program = new Command();
    program
      .command('list')
      .description('List items');

    program
      .command('experimental', { hidden: true })
      .description('Experimental command');

    program
      .command('__complete', { hidden: true })
      .description('Internal completion');

    const result = introspectCommands(program);

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('list');
  });

  it('合并 positionalType 从 POSITIONAL_TYPE_MAP', () => {
    const program = new Command();
    program
      .command('archive [change-name]')
      .description('Archive a change');

    const result = introspectCommands(program);

    expect(result[0].acceptsPositional).toBe(true);
    expect(result[0].positionalType).toBe('archive-change-id');
  });

  it('嵌套子命令的 positionalType 注入', () => {
    const program = new Command();
    const model = program.command('model');
    model.command('show-outline [identity]');

    const result = introspectCommands(program);

    expect(result[0].subcommands).toHaveLength(1);
    expect(result[0].subcommands?.[0]).toMatchObject({ positionalType: 'element-id', singleElementArgument: true });
  });

  it('quality 命令通过反射可发现', async () => {
    const { program } = await import('../../../src/cli/index.js');

    const quality = introspectCommands(program).find((command) => command.name === 'quality');

    expect(quality).toBeDefined();
    expect(quality?.subcommands?.map((command) => command.name)).toEqual([
      'baseline',
      'assign',
      'open',
      'import',
      'skip-opt',
      'changed-files',
      'status',
    ]);
    expect(quality?.subcommands?.every((command) => command.positionalType === 'change-id')).toBe(true);
    expect(quality?.subcommands?.every((command) => command.flags.length > 0)).toBe(true);
  });

  it('distinguishes model operands and option value providers from similarly named non-model options', () => {
    const program = new Command();
    const model = program.command('model');
    model.command('search-elements [query]').option('--change <name>');
    model.command('show-neighborhood <identities...>').option('--change <name>');
    model.command('list-references').option('--element <identity>');
    program.command('other').option('--element <identity>').option('--change <name>');

    const [definition, other] = introspectCommands(program);
    const [search, neighbors, references] = definition.subcommands!;
    expect(search.positionalType).toBe('text');
    expect(neighbors.positionalType).toBe('element-id');
    expect(neighbors.singleElementArgument).toBeUndefined();
    expect(search.flags[0].valueType).toBe('change-id');
    expect(references.flags[0].valueType).toBe('element-id');
    expect(other.flags.every(flag => flag.valueType === undefined)).toBe(true);
  });

  it('过滤 negate options', () => {
    const program = new Command();
    program
      .command('archive')
      .description('Archive a change')
      .option('--no-validate', 'Skip validation');

    const result = introspectCommands(program);

    // Commander.js converts --no-xxx to a boolean flag stored as xxx (no "no-" prefix)
    // The negate flag should be filtered out, leaving no flags
    const flags = result[0].flags;

    // Since --no-validate creates a negate option, it should be filtered
    expect(flags).toHaveLength(0);
  });

  it('排除 --help 和 --version', () => {
    const program = new Command();
    program
      .command('list')
      .description('List items');

    const result = introspectCommands(program);

    const helpFlag = result[0].flags.find(f => f.name === 'help');
    const versionFlag = result[0].flags.find(f => f.name === 'version');

    expect(helpFlag).toBeUndefined();
    expect(versionFlag).toBeUndefined();
  });
});
