/**
 * Static template strings for Bash completion scripts.
 * These are Bash-specific helper functions that never change.
 */

export const BASH_DYNAMIC_HELPERS = `# Dynamic completion helpers

# Track model options and operands before the cursor; values cannot be positional arguments.
_xirang_scan_model_arguments() {
  local i word option
  for ((i=3; i<cword; i++)); do
    word="\${words[i]}"
    if [[ -n $awaiting ]]; then awaiting=; continue; fi
    if [[ -n $after_options ]]; then ((++n)); continue; fi
    case "$word" in
      --) after_options=1 ;;
      --change=*) change_selected=1 ;;
      -*)
        for option in "$@"; do
          if [[ $word == "$option" ]]; then
            awaiting="$option"
            if [[ $option == --change ]]; then change_selected=1; fi
            break
          fi
        done ;;
      *) ((++n)) ;;
    esac
  done
}

_xirang_complete_changes() {
  local changes
  changes=$(xirang __complete changes 2>/dev/null | cut -f1)
  COMPREPLY=($(compgen -W "$changes" -- "$cur"))
}

_xirang_complete_archive_changes() {
  local changes
  changes=$(xirang __complete archive-changes 2>/dev/null | cut -f1)
  COMPREPLY=($(compgen -W "$changes" -- "$cur"))
}

_xirang_complete_contracts() {
  local contracts
  contracts=$(xirang __complete contracts 2>/dev/null | cut -f1)
  COMPREPLY=($(compgen -W "$contracts" -- "$cur"))
}

_xirang_complete_items() {
  local items
  items=$(xirang __complete changes 2>/dev/null | cut -f1; xirang __complete contracts 2>/dev/null | cut -f1)
  COMPREPLY=($(compgen -W "$items" -- "$cur"))
}`;
