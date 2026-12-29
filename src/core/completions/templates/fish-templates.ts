/**
 * Static template strings for Fish completion scripts.
 * These are Fish-specific helper functions that never change.
 */

export const FISH_STATIC_HELPERS = `# Global switches do not occupy command or argument positions.
function __fish_xirang_tokens
    string match -v -- --no-color (commandline -opc)
end

# Match only the command path, not identically named arguments or nested commands.
function __fish_xirang_using_subcommand
    set -l cmd (__fish_xirang_tokens)
    test "$cmd[2]" = "$argv[1]"; or return 1
    test (count $argv) -eq 1; or test "$cmd[3]" = "$argv[2]"
end

function __fish_xirang_positional_count
    set -l expected $argv[-1]
    set -l tokens (__fish_xirang_tokens)
    argparse -i $argv[1..-2] -- $tokens[4..-1] 2>/dev/null; or return 1
    test (count $argv) -eq $expected
end

function __fish_xirang_no_subcommand
    set -l cmd (__fish_xirang_tokens)
    test (count $cmd) -eq 1
end`;

export const FISH_DYNAMIC_HELPERS = `# Dynamic completion helpers

function __fish_xirang_changes
    xirang __complete changes 2>/dev/null | while read -l id desc
        printf '%s\\t%s\\n' "$id" "$desc"
    end
end

function __fish_xirang_archive_changes
    xirang __complete archive-changes 2>/dev/null | while read -l id desc
        printf '%s\\t%s\\n' "$id" "$desc"
    end
end

function __fish_xirang_contracts
    xirang __complete contracts 2>/dev/null | while read -l id desc
        printf '%s\\t%s\\n' "$id" "$desc"
    end
end

function __fish_xirang_current_elements
    set -l mode $argv[1]
    set -e argv[1]
    set -l tokens (__fish_xirang_tokens)
    if test "$mode" = option; and test "$tokens[-1]" = --element
        set -e tokens[-1]
    end
    argparse -i $argv -- $tokens[4..-1] 2>/dev/null; or return 1
    set -q _flag_change; and return 1
    if test "$mode" = first; and test (count $argv) -ne 0
        return 1
    end
    __fish_xirang_contracts
end

function __fish_xirang_items
    __fish_xirang_changes
    __fish_xirang_contracts
end`;
