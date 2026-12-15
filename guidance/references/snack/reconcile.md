---
{}
---
# Snack: Reconcile

8. Reconcile `proposal.md`.
   - Read `.xirang/references/artifacts/proposal.md` (Definition, Guidance, Template).
   - Reconcile `## Source Impact` from the Contract and structural scopes of one Semantic Delta. Keep the compatible Behavior Source and Architecture Source headings and reference Elements by `identity`.
   - Reuse the confirmed Contract scope as the Element Contract delta input; preserve `## Why`, `## What Changes`, `## Source Impact`, and `## Impact`.
   - If the proposal already matches evidence and source impact, leave it unchanged.
9. Reconcile Element Contract deltas in `elements/<identity>.md`.
   - Read `.xirang/references/artifacts/semantic-delta.md` (Definition, Guidance, Template).
   - Create or update only the identities declared by the Contract scope. The default unit name is `<identity>.md`; a file name expresses nothing, so deviating from the default changes no model semantics.
   - Follow returned `## ADDED Sections`, `## MODIFIED Sections`, and `## REMOVED Sections` rules with exact title matching. Express a rename as REMOVED old Section plus ADDED new complete Section. Preserve unrelated current delta content.
10. Reconcile simplified `design.md`.
   - Read `.xirang/references/artifacts/design.md` (Definition, Guidance, Template).
   - Preserve Context, Goals / Non-Goals, Decisions, and Risks / Trade-offs. Mark inferred content `[INFERRED FROM CODE]` and unresolved decisions `[REVIEW NEEDED]`.
11. Reconcile the structural Delta units only after structural impact is resolved. Leave those partitions empty when the structure is confirmed unchanged; author validated Entries otherwise.
   Before writing Semantic Delta units, read project-root file `.xirang/references/artifacts/semantic-delta.md` (Definition, Guidance, Template).
   - Distinguish Section Entries in an Element unit body from the Declaration Entry in its frontmatter.
12. For a Change formed through Snack, set `formation: implementation-first` in its `.xirang.yaml`. Preserve other fields, including `schema` and `created`. Leave a matching file unchanged; resolve conflicts or unreadable metadata before writing. Reconciliation of an existing intent-first Change preserves its formation path. Do NOT generate `tasks.md`.
13. Run `xirang validate --change "<name>" --preview`. Assess warnings against implementation evidence and user decisions. For issues requiring correction within Snack's scope, repair once from artifact guidance, then rerun the command. Preserve existing tasks and their dispositions. Review the final preview against the implementation and report the result, including any unresolved issues. Refer issues outside Snack's scope to their owner. Errors or unresolved decisions affecting the target block completion.

14. Finish with the output hints. Do NOT generate a presentation artifact or run a separate Diff command.

## Output Hints

⚠️ Generated specs are based on code inference. Review items marked [REVIEW NEEDED]

1. **Archive without Review:** ask the user whether to skip the independent Review and archive directly with the `xirang-archive-change` skill.
2. **Review first:** when the implementation is already committed, identify the commit before it. Hand that commit to `xirang-apply-change` for the first baseline in the selected implementation checkout, before any transfer commit: `xirang quality baseline "<change-name>" --base <commit>`; when the checkout is a linked worktree without its isolation record, also pass `--exchange-root <sourceRoot>`. Obtain a full Review through that skill.
3. **Continue development:** review change → modify code → invoke the `xirang-snack` skill again through your Agent tool → continue iterating.

For Review, establish the true implementation range from the user's scope and Git. Clarify any uncertainty about its start. For uncommitted implementation only, use the original HEAD. With both committed and pending work, keep the original `--base` when adding `--include-dirty` on user approval. Pass the starting point into the first baseline command, whichever isolation method is used. Verify an existing baseline in place.
