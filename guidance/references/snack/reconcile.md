---
{}
---
# Snack: Reconcile

Reconcile the Change artifacts in dependency order:

1. `proposal.md`
2. `design.md`
3. Semantic Delta
4. `tasks.md`

{{artifact-write-entry}}

Distinguish implementation facts from inferences about the user's intent or the reasons behind a design decision. Explain the basis for material inferences in the Change Plan.

Resolve material uncertainties through common's Decisions before writing content that depends on them.

Preserve existing tasks and their dispositions. Leave planning any remaining work to Propose.

When the work is complete and no implementation goals have been recorded, write `## Goals: none` in `tasks.md`.

## Self-check

Run `xirang check "<name>"` to validate the complete Change. Assess warnings against implementation evidence and user decisions. Refer any missing implementation goals to Propose. For issues requiring correction within Snack's scope, repair the source artifacts once using their guidance, then rerun the command. Refer issues outside Snack's scope to their owner. Errors or unresolved decisions affecting the target block completion.

When the check passes, run `xirang expected "<name>"`. Review the Change Plan, changed objects and counts against the user's intent and the implementation evidence. Check the actual improvements even when the Semantic Delta is empty. Do NOT generate a presentation artifact or run a separate Diff command.

## Output Hints

Report any discrepancies and the check result. Summarize the actual Contract and structural changes, material inferences and unresolved issues. Once the Change is complete and confirmed, ask the user how to proceed:

1. **Archive without Review:** hand the user's explicit decision to skip independent Review and the actual progress to `xirang-archive-change`.
2. **Review first:** when the implementation is already committed, identify the commit before it. Hand that commit to `xirang-apply-change` for the first baseline in the selected implementation checkout, before any transfer commit: `xirang quality baseline "<change-name>" --base <commit>`; when the checkout is a linked worktree without its isolation record, also pass `--exchange-root <sourceRoot>`. Obtain a full Review through that skill on a commit containing the complete Change and implementation.
3. **Continue development:** the user can return to `xirang-snack` after further work.

For Review, establish the true implementation range from the user's scope and Git. Clarify any uncertainty about its start. For uncommitted implementation only, use the original HEAD. With both committed and pending work, keep the original `--base` when adding `--include-dirty` on user approval. Pass the starting point into the first baseline command, whichever isolation method is used. Verify an existing baseline in place.
