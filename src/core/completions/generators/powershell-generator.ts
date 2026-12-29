import { CompletionGenerator, CommandDefinition } from '../types.js';
import { POWERSHELL_DYNAMIC_HELPERS } from '../templates/powershell-templates.js';

/**
 * Generates PowerShell completion scripts for the Xirang CLI.
 * Uses Register-ArgumentCompleter for command completion.
 */
export class PowerShellGenerator implements CompletionGenerator {
  readonly shell = 'powershell' as const;

  private stripTrailingCommaFromLastLine(lines: string[]): void {
    if (lines.length === 0) return;
    lines[lines.length - 1] = lines[lines.length - 1].replace(/,\s*$/, '');
  }

  /**
   * Generate a PowerShell completion script
   *
   * @param commands - Command definitions to generate completions for
   * @returns PowerShell completion script as a string
   */
  generate(commands: CommandDefinition[]): string {
    // Build top-level commands using push() for loop clarity
    const commandLines: string[] = [];
    for (const cmd of commands) {
      commandLines.push(`            @{Name="${cmd.name}"; Description="${this.escapeDescription(cmd.description)}"},`);
    }
    this.stripTrailingCommaFromLastLine(commandLines);
    const topLevelCommands = commandLines.join('\n');

    // Build command cases using push() for loop clarity
    const commandCaseLines: string[] = [];
    for (const cmd of commands) {
      commandCaseLines.push(`        "${cmd.name}" {`);
      commandCaseLines.push(...this.generateCommandCase(cmd, '            '));
      commandCaseLines.push('        }');
    }
    const commandCases = commandCaseLines.join('\n');

    // Dynamic completion helpers from template
    const helpers = POWERSHELL_DYNAMIC_HELPERS;

    // Assemble final script with template literal
    return `# PowerShell completion script for Xirang CLI
# Auto-generated - do not edit manually

${helpers}
$xirangCompleter = {
    param($wordToComplete, $commandAst, $cursorPosition)

    $elements = @($commandAst.CommandElements | Where-Object { $_.Extent.Text -cne "--no-color" })
    $tokens = @($elements | ForEach-Object { $_.Extent.Text })
    $commandCount = $tokens.Count

    # Top-level commands
    if ($commandCount -eq 1 -or ($commandCount -eq 2 -and $wordToComplete)) {
        $commands = @(
${topLevelCommands}
        )
        $commands | Where-Object { $_.Name -like "$wordToComplete*" } | ForEach-Object {
            [System.Management.Automation.CompletionResult]::new($_.Name, $_.Name, "ParameterValue", $_.Description)
        }
        return
    }

    $command = $tokens[1]

    switch ($command) {
${commandCases}
    }
}

Register-ArgumentCompleter -Native -CommandName xirang -ScriptBlock $xirangCompleter
`;
  }

  /**
   * Generate completion case for a command
   */
  private generateCommandCase(cmd: CommandDefinition, indent: string): string[] {
    const lines: string[] = [];

    if (cmd.subcommands && cmd.subcommands.length > 0) {
      // First, check if user is typing a flag for the parent command
      if (cmd.flags.length > 0) {
        lines.push(`${indent}if ($wordToComplete -like "-*") {`);
        lines.push(`${indent}    $flags = @(`);
        for (const flag of cmd.flags) {
          const longFlag = `--${flag.name}`;
          const shortFlag = flag.short ? `-${flag.short}` : undefined;
          if (shortFlag) {
            lines.push(`${indent}        @{Name="${longFlag}"; Description="${this.escapeDescription(flag.description)}"},`);
            lines.push(`${indent}        @{Name="${shortFlag}"; Description="${this.escapeDescription(flag.description)}"},`);
          } else {
            lines.push(`${indent}        @{Name="${longFlag}"; Description="${this.escapeDescription(flag.description)}"},`);
          }
        }
        this.stripTrailingCommaFromLastLine(lines);
        lines.push(`${indent}    )`);
        lines.push(`${indent}    $flags | Where-Object { $_.Name -like "$wordToComplete*" } | ForEach-Object {`);
        lines.push(`${indent}        [System.Management.Automation.CompletionResult]::new($_.Name, $_.Name, "ParameterName", $_.Description)`);
        lines.push(`${indent}    }`);
        lines.push(`${indent}    return`);
        lines.push(`${indent}}`);
        lines.push('');
      }

      // Handle subcommands
      lines.push(`${indent}if ($commandCount -eq 2 -or ($commandCount -eq 3 -and $wordToComplete)) {`);
      lines.push(`${indent}    $subcommands = @(`);
      for (const subcmd of cmd.subcommands) {
        lines.push(`${indent}        @{Name="${subcmd.name}"; Description="${this.escapeDescription(subcmd.description)}"},`);
      }
      this.stripTrailingCommaFromLastLine(lines);
      lines.push(`${indent}    )`);
      lines.push(`${indent}    $subcommands | Where-Object { $_.Name -like "$wordToComplete*" } | ForEach-Object {`);
      lines.push(`${indent}        [System.Management.Automation.CompletionResult]::new($_.Name, $_.Name, "ParameterValue", $_.Description)`);
      lines.push(`${indent}    }`);
      lines.push(`${indent}    return`);
      lines.push(`${indent}}`);
      lines.push('');
      lines.push(`${indent}$subcommand = if ($commandCount -gt 2) { $tokens[2] } else { "" }`);
      lines.push(`${indent}switch ($subcommand) {`);

      for (const subcmd of cmd.subcommands) {
        lines.push(`${indent}    "${subcmd.name}" {`);
        lines.push(...this.generateArgumentCompletion(subcmd, indent + '        '));
        lines.push(`${indent}    }`);
      }

      lines.push(`${indent}}`);
    } else {
      // No subcommands
      lines.push(...this.generateArgumentCompletion(cmd, indent));
    }

    return lines;
  }

  /**
   * Generate argument completion (flags and positional)
   */
  private generateArgumentCompletion(cmd: CommandDefinition, indent: string): string[] {
    const lines: string[] = [];

    const dynamicFlags = cmd.flags.filter(flag => flag.valueType);
    if (dynamicFlags.length) {
      lines.push(...this.generateDynamicOptionCompletion(cmd, indent));
    }

    // Flag completion
    if (cmd.flags.length > 0) {
      lines.push(`${indent}if (${dynamicFlags.length ? '!$afterOptions -and ' : ''}$wordToComplete -like "-*") {`);
      lines.push(`${indent}    $flags = @(`);
      for (const flag of cmd.flags) {
        const longFlag = `--${flag.name}`;
        const shortFlag = flag.short ? `-${flag.short}` : undefined;
        if (shortFlag) {
          lines.push(`${indent}        @{Name="${longFlag}"; Description="${this.escapeDescription(flag.description)}"},`);
          lines.push(`${indent}        @{Name="${shortFlag}"; Description="${this.escapeDescription(flag.description)}"},`);
        } else {
          lines.push(`${indent}        @{Name="${longFlag}"; Description="${this.escapeDescription(flag.description)}"},`);
        }
      }
      this.stripTrailingCommaFromLastLine(lines);
      lines.push(`${indent}    )`);
      lines.push(`${indent}    $flags | Where-Object { $_.Name -like "$wordToComplete*" } | ForEach-Object {`);
      lines.push(`${indent}        [System.Management.Automation.CompletionResult]::new($_.Name, $_.Name, "ParameterName", $_.Description)`);
      lines.push(`${indent}    }`);
      lines.push(`${indent}    return`);
      lines.push(`${indent}}`);
      lines.push('');
    }

    // Positional completion
    if (cmd.acceptsPositional) {
      if (cmd.secondPositionalChoices) {
        const valued = cmd.flags.filter(f => f.takesValue).map(f => `"--${f.name}"`).join(', ');
        const values = cmd.secondPositionalChoices.map(value => `"${this.escapeDescription(value)}"`).join(', ');
        lines.push(`${indent}$position = 0`);
        lines.push(`${indent}$skipValue = $false`);
        lines.push(`${indent}foreach ($arg in ($commandAst.CommandElements | Select-Object -Skip 3)) {`);
        lines.push(`${indent}    if ($arg.Extent.StartOffset -ge ($cursorPosition - $wordToComplete.Length)) { break }`);
        lines.push(`${indent}    if ($skipValue) { $skipValue = $false; continue }`);
        lines.push(`${indent}    if ($arg.Extent.Text -in @(${valued})) { $skipValue = $true; continue }`);
        lines.push(`${indent}    if ($arg.Extent.Text -notlike "-*") { $position++ }`);
        lines.push(`${indent}}`);
        lines.push(`${indent}if ($skipValue -or $position -gt 1) { return }`);
        lines.push(`${indent}if ($position -eq 1) {`);
        lines.push(`${indent}    @(${values}) | Where-Object { $_ -like "$wordToComplete*" }`);
        lines.push(`${indent}    return`);
        lines.push(`${indent}}`);
      }
      if (cmd.positionalType === 'element-id') {
        const remaining = cmd.singleElementArgument ? ' -and $position -eq 0' : '';
        lines.push(`${indent}if (!$changeSelected${remaining}) {`);
        lines.push(...this.completeModelValue('Get-XirangContracts', '$wordToComplete', '""', 'Element', indent + '    '));
        lines.push(`${indent}}`);
      } else {
        lines.push(...this.generatePositionalCompletion(cmd.positionalType, indent));
      }
    }

    return lines;
  }

  private generateDynamicOptionCompletion(cmd: CommandDefinition, indent: string): string[] {
    const valued = cmd.flags.filter(flag => flag.takesValue)
      .flatMap(flag => [`"--${flag.name}"`, ...(flag.short ? [`"-${flag.short}"`] : [])]).join(', ');
    const dynamic = cmd.flags.filter(flag => flag.valueType).map(flag => `--${flag.name}`).join('|');
    const lines = [
      '$position = 0',
      '$awaiting = $null',
      '$afterOptions = $false',
      '$changeSelected = $false',
      'foreach ($arg in ($elements | Select-Object -Skip 3)) {',
      '    if ($arg.Extent.StartOffset -ge ($cursorPosition - $wordToComplete.Length)) { break }',
      '    if ($awaiting) { $awaiting = $null; continue }',
      '    if ($afterOptions) { $position++; continue }',
      '    $token = $arg.Extent.Text',
      '    if ($token -ceq "--") { $afterOptions = $true; continue }',
      '    if ($token -ceq "--change" -or $token.StartsWith("--change=")) { $changeSelected = $true }',
      `    if ($token -cin @(${valued})) { $awaiting = $token; continue }`,
      '    if (!$token.StartsWith("-")) { $position++ }',
      '}',
      '$valuePrefix = ""',
      '$valueToComplete = $wordToComplete',
      `if (!$awaiting -and !$afterOptions -and $wordToComplete -cmatch '^(${dynamic})=(.*)$') {`,
      '    $awaiting = $Matches[1]',
      '    $valuePrefix = "$awaiting="',
      '    $valueToComplete = $Matches[2]',
      '}',
      'if ($awaiting) {',
    ].map(line => indent + line);
    for (const flag of cmd.flags) {
      if (!flag.valueType) continue;
      const element = flag.valueType === 'element-id';
      lines.push(`${indent}    if ($awaiting -ceq "--${flag.name}"${element ? ' -and !$changeSelected' : ''}) {`);
      lines.push(...this.completeModelValue(element ? 'Get-XirangContracts' : 'Get-XirangChanges', '$valueToComplete', '$valuePrefix', element ? 'Element' : 'Change', indent + '        '));
      lines.push(`${indent}    }`);
    }
    lines.push(`${indent}    return`, `${indent}}`);
    return lines;
  }

  private completeModelValue(getter: string, word: string, valuePrefix: string, label: string, indent: string): string[] {
    return [
      `${indent}${getter} | Where-Object { $_.StartsWith(${word}, [StringComparison]::OrdinalIgnoreCase) } | ForEach-Object {`,
      `${indent}    [System.Management.Automation.CompletionResult]::new((${valuePrefix} + $_), $_, "ParameterValue", "${label}: $_")`,
      `${indent}}`,
    ];
  }

  /**
   * Generate positional argument completion
   */
  private generatePositionalCompletion(positionalType: string | undefined, indent: string): string[] {
    const lines: string[] = [];

    switch (positionalType) {
      case 'change-id':
      case 'archive-change-id': {
        const getter = positionalType === 'archive-change-id' ? 'Get-XirangArchiveChanges' : 'Get-XirangChanges';
        lines.push(`${indent}${getter} | Where-Object { $_ -like "$wordToComplete*" } | ForEach-Object {`);
        lines.push(`${indent}    [System.Management.Automation.CompletionResult]::new($_, $_, "ParameterValue", "Change: $_")`);
        lines.push(`${indent}}`);
        break;
      }
      case 'contract-id':
        lines.push(`${indent}Get-XirangContracts | Where-Object { $_ -like "$wordToComplete*" } | ForEach-Object {`);
        lines.push(`${indent}    [System.Management.Automation.CompletionResult]::new($_, $_, "ParameterValue", "Contract: $_")`);
        lines.push(`${indent}}`);
        break;
      case 'change-or-contract-id':
        lines.push(`${indent}$items = @(Get-XirangChanges) + @(Get-XirangContracts)`);
        lines.push(`${indent}$items | Where-Object { $_ -like "$wordToComplete*" } | ForEach-Object {`);
        lines.push(`${indent}    [System.Management.Automation.CompletionResult]::new($_, $_, "ParameterValue", $_)`);
        lines.push(`${indent}}`);
        break;
      case 'shell':
        lines.push(`${indent}$shells = @("zsh", "bash", "fish", "powershell")`);
        lines.push(`${indent}$shells | Where-Object { $_ -like "$wordToComplete*" } | ForEach-Object {`);
        lines.push(`${indent}    [System.Management.Automation.CompletionResult]::new($_, $_, "ParameterValue", "Shell: $_")`);
        lines.push(`${indent}}`);
        break;
      case 'path':
        // PowerShell handles file path completion automatically
        break;
    }

    return lines;
  }

  /**
   * Escape description text for PowerShell
   */
  private escapeDescription(description: string): string {
    return description
      .replace(/`/g, '``')     // Backticks (escape sequences)
      .replace(/\$/g, '`$')    // Dollar signs (prevents $())
      .replace(/"/g, '""');    // Double quotes
  }
}
