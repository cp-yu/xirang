import { CompletionGenerator, CommandDefinition } from '../types.js';
import { BASH_DYNAMIC_HELPERS } from '../templates/bash-templates.js';

/**
 * Generates Bash completion scripts for the Xirang CLI.
 * Follows Bash completion conventions using complete builtin and COMPREPLY array.
 */
export class BashGenerator implements CompletionGenerator {
  readonly shell = 'bash' as const;

  /**
   * Generate a Bash completion script
   *
   * @param commands - Command definitions to generate completions for
   * @returns Bash completion script as a string
   */
  generate(commands: CommandDefinition[]): string {
    // Build command list for top-level completions
    const commandList = commands.map(c => this.escapeCommandName(c.name)).join(' ');

    // Build command cases using push() for loop clarity
    const caseLines: string[] = [];
    for (const cmd of commands) {
      caseLines.push(`    ${cmd.name})`);
      caseLines.push(...this.generateCommandCase(cmd, '      '));
      caseLines.push('      ;;');
    }
    const commandCases = caseLines.join('\n');

    // Dynamic completion helpers from template
    const helpers = BASH_DYNAMIC_HELPERS;

    // Assemble final script with template literal
    return `# Bash completion script for Xirang CLI
# Auto-generated - do not edit manually

_xirang_completion() {
  local cur prev words cword

  # Use _init_completion if available (from bash-completion package)
  # The -n : option prevents colons from being treated as word separators
  # (important for contract/change IDs that may contain colons)
  # Otherwise, fall back to manual initialization
  if declare -F _init_completion >/dev/null 2>&1; then
    _init_completion -n : || return
  else
    # Manual fallback when bash-completion is not installed
    COMPREPLY=()
    cur="\${COMP_WORDS[COMP_CWORD]}"
    prev="\${COMP_WORDS[COMP_CWORD-1]}"
    words=("\${COMP_WORDS[@]}")
    cword=$COMP_CWORD
  fi

  # Readline splits paths on word-break characters, including runs such as
  # ==. Join adjacent fragments using the actual gaps in the command line.
  local -a args=()
  local j word line="\${COMP_LINE-}"
  for ((j=0; j<=cword; j++)); do
    word="\${words[j]}"
    if ((j > 0)) && [[ -n $word && $line == "$word"* ]]; then
      # Readline can split an inline model option value at the equals sign.
      if ((j == cword)); then
        if [[ "\${args[1]}" == model && ( "\${args[\${#args[@]}-1]}" == --change= || "\${args[\${#args[@]}-1]}" == --element= ) ]]; then
          args[\${#args[@]}-1]="\${args[\${#args[@]}-1]%=}"
          break
        fi
        return 0
      fi
      args[\${#args[@]}-1]+="$word"
    elif ((j < cword)) && [[ $word != --no-color ]]; then
      args+=("$word")
    fi
    line=\${line#*"$word"}
  done
  words=("\${args[@]}" "$cur")
  cword=\${#args[@]}

  local cmd="\${words[1]}"
  local subcmd="\${words[2]}"

  # Top-level commands
  if [[ $cword -eq 1 ]]; then
    local commands="${commandList}"
    COMPREPLY=($(compgen -W "$commands" -- "$cur"))
    return 0
  fi

  # Command-specific completion
  case "$cmd" in
${commandCases}
  esac

  return 0
}

${helpers}
complete -F _xirang_completion xirang
`;
  }

  /**
   * Generate completion case logic for a command
   */
  private generateCommandCase(cmd: CommandDefinition, indent: string): string[] {
    const lines: string[] = [];

    // Handle subcommands
    if (cmd.subcommands && cmd.subcommands.length > 0) {
      // First, check if user is typing a flag for the parent command
      if (cmd.flags.length > 0) {
        lines.push(`${indent}if [[ "$cur" == -* ]]; then`);
        const flags = cmd.flags.map(f => {
          const parts: string[] = [];
          if (f.short) parts.push(`-${f.short}`);
          parts.push(`--${f.name}`);
          return parts.join(' ');
        }).join(' ');
        lines.push(`${indent}  local flags="${flags}"`);
        lines.push(`${indent}  COMPREPLY=($(compgen -W "$flags" -- "$cur"))`);
        lines.push(`${indent}  return 0`);
        lines.push(`${indent}fi`);
        lines.push('');
      }

      lines.push(`${indent}if [[ $cword -eq 2 ]]; then`);
      lines.push(`${indent}  local subcommands="` + cmd.subcommands.map(s => this.escapeCommandName(s.name)).join(' ') + '"');
      lines.push(`${indent}  COMPREPLY=($(compgen -W "$subcommands" -- "$cur"))`);
      lines.push(`${indent}  return 0`);
      lines.push(`${indent}fi`);
      lines.push('');
      lines.push(`${indent}case "$subcmd" in`);

      for (const subcmd of cmd.subcommands) {
        lines.push(`${indent}  ${subcmd.name})`);
        lines.push(...this.generateArgumentCompletion(subcmd, indent + '    '));
        lines.push(`${indent}    ;;`);
      }

      lines.push(`${indent}esac`);
    } else {
      // No subcommands, just complete arguments
      lines.push(...this.generateArgumentCompletion(cmd, indent));
    }

    return lines;
  }

  /**
   * Generate argument completion (flags and positional arguments)
   */
  private generateArgumentCompletion(cmd: CommandDefinition, indent: string): string[] {
    const lines: string[] = [];

    const dynamicFlags = cmd.flags.filter(flag => flag.valueType);
    if (dynamicFlags.length) {
      const valuedFlags = cmd.flags.filter(flag => flag.takesValue)
        .flatMap(flag => [`--${flag.name}`, ...(flag.short ? [`-${flag.short}`] : [])]);
      lines.push(`${indent}local awaiting= after_options= change_selected= n=0`);
      lines.push(`${indent}_xirang_scan_model_arguments ${valuedFlags.join(' ')}`);
      // Bash 3.2, the macOS system version, cannot parse `@(a|b)` unless extglob is enabled.
      const inlineFlags = dynamicFlags.map(flag => `$cur == --${flag.name}=*`).join(' || ');
      lines.push(`${indent}local value_prefix=`);
      lines.push(`${indent}if [[ -z $awaiting && -z $after_options && ( ${inlineFlags} ) ]]; then`);
      lines.push(`${indent}  awaiting="\${cur%%=*}"; value_prefix="$awaiting="; cur="\${cur#*=}"`);
      lines.push(`${indent}fi`);
      lines.push(`${indent}if [[ -n $awaiting ]]; then`);
      for (const flag of dynamicFlags) {
        const guard = flag.valueType === 'element-id' ? ' && -z $change_selected' : '';
        const helper = flag.valueType === 'element-id' ? '_xirang_complete_contracts' : '_xirang_complete_changes';
        lines.push(`${indent}  if [[ $awaiting == --${flag.name}${guard} ]]; then ${helper}; fi`);
      }
      lines.push(`${indent}  if [[ -n $value_prefix && \${#COMPREPLY[@]} -gt 0 ]]; then COMPREPLY=("\${COMPREPLY[@]/#/$value_prefix}"); fi`);
      lines.push(`${indent}  return 0`);
      lines.push(`${indent}fi`);
    }

    // Check for flag completion
    if (cmd.flags.length > 0) {
      lines.push(`${indent}if [[ "$cur" == -*${dynamicFlags.length ? ' && -z $after_options' : ''} ]]; then`);
      const flags = cmd.flags.map(f => {
        const parts: string[] = [];
        if (f.short) parts.push(`-${f.short}`);
        parts.push(`--${f.name}`);
        return parts.join(' ');
      }).join(' ');
      lines.push(`${indent}  local flags="${flags}"`);
      lines.push(`${indent}  COMPREPLY=($(compgen -W "$flags" -- "$cur"))`);
      lines.push(`${indent}  return 0`);
      lines.push(`${indent}fi`);
      lines.push('');
    }

    // Handle positional completions
    if (cmd.acceptsPositional) {
      if (cmd.secondPositionalChoices) {
        const valued = cmd.flags.filter(f => f.takesValue).map(f => `--${f.name}`).join('|');
        lines.push(`${indent}local i n=0`);
        lines.push(`${indent}for ((i=3; i<cword; i++)); do`);
        lines.push(`${indent}  case "\${words[i]}" in`);
        if (valued) lines.push(`${indent}    ${valued}) ((++i)) ;;`);
        lines.push(`${indent}    -*) ;;`);
        lines.push(`${indent}    *) ((++n)) ;;`);
        lines.push(`${indent}  esac`);
        lines.push(`${indent}done`);
        lines.push(`${indent}if ((i > cword || n > 1)); then return 0; fi`);
        lines.push(`${indent}if ((n == 1)); then`);
        lines.push(`${indent}  COMPREPLY=($(compgen -W "${cmd.secondPositionalChoices.join(' ')}" -- "$cur"))`);
        lines.push(`${indent}  return 0`);
        lines.push(`${indent}fi`);
      }
      if (cmd.positionalType === 'element-id') {
        const remaining = cmd.singleElementArgument ? ' && $n -eq 0' : '';
        lines.push(`${indent}if [[ -z $change_selected${remaining} ]]; then _xirang_complete_contracts; fi`);
      } else {
        lines.push(...this.generatePositionalCompletion(cmd.positionalType, indent));
      }
    }

    return lines;
  }

  /**
   * Generate positional argument completion based on type
   */
  private generatePositionalCompletion(positionalType: string | undefined, indent: string): string[] {
    const lines: string[] = [];

    switch (positionalType) {
      case 'change-id':
        lines.push(`${indent}_xirang_complete_changes`);
        break;
      case 'archive-change-id':
        lines.push(`${indent}_xirang_complete_archive_changes`);
        break;
      case 'contract-id':
        lines.push(`${indent}_xirang_complete_contracts`);
        break;
      case 'change-or-contract-id':
        lines.push(`${indent}_xirang_complete_items`);
        break;
      case 'shell':
        lines.push(`${indent}local shells="zsh bash fish powershell"`);
        lines.push(`${indent}COMPREPLY=($(compgen -W "$shells" -- "$cur"))`);
        break;
      case 'path':
        lines.push(`${indent}COMPREPLY=($(compgen -f -- "$cur"))`);
        break;
    }

    return lines;
  }


  /**
   * Escape command/subcommand names for safe use in Bash scripts
   */
  private escapeCommandName(name: string): string {
    // Escape shell metacharacters to prevent command injection
    return name.replace(/["\$`\\]/g, '\\$&');
  }
}
