---
{}
---
2. **Abandon without delivery**
   Run `xirang archive "<change-name>" --abandon --json` for a user-authorized abandonment. When the name is unknown, use `xirang archive --abandon --json` for interactive selection, or ask for the exact name if there is no interactive terminal; do not run `xirang list --json` as it reads Quality. Present any checked-goal progress without inferring implementation state. Let the CLI ask for confirmation, or pass `--yes` only when the user already confirmed proceeding without a prompt. Leave the model and implementation unchanged; skip post-delivery Git operations. Report the actual result, including any Exchange notices, and stop.
