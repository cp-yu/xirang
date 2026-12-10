/** Shown once, after the actual diagnostics. Never apply a guessed repair. */
export function configRepairHint(configPath: string) {
  return {
    tip: 'You can ask an Agent to repair or migrate the configuration.',
    agentPrompt: 'Read the diagnostics above and the active configuration at ' + JSON.stringify(configPath) +
      '. Use xirang config to check the format supported by this CLI. Fix only the reported problems, preserving project rules, comments and unrelated settings. If settings express conflicting intentions, ask me before choosing. Run xirang config check afterwards and report the changes and result.',
  };
}

export function formatConfigRepairHint(hint: ReturnType<typeof configRepairHint>) {
  return 'Tip: ' + hint.tip + '\nAgent prompt: ' + hint.agentPrompt;
}
