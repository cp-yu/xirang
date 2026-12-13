---
{}
---
# Apply Step 3: Independent Review

## Reviewer delegation (all Review kinds)

Before delegating any Review, use the pre-delegation guarantee check in `.xirang/references/apply/implementation.md` for the scope being sent, including when resuming directly at Step 3 with committed work.

Before each Review, run the required tests: those covering the changes under review and what they could affect, or the full suite when you cannot bound that effect.

You may delegate non-conflicting dimensions in parallel. Each full-change dimension covers the entire cumulative Change.

Commit the work under review and files authorized for the Apply baseline first. If unrelated uncommitted files remain, stop and ask the user how to handle them; do not substitute another checkout. For early partial Review while implementation continues, use the detached checkout prepared by the partial Review protocol. Otherwise review the implementation checkout and keep it unchanged while in use.

Before delegating any Review, run `xirang workspace review-check "<changeName>" --kind <reviewKind> --project-root "<projectRoot>"` in the actual review checkout. For early partial Review, add `--early-partial --goals <goalIds...>`. Do not delegate until the check passes.

Use `--implementation-first` only for a confirmed implementation-first Change without tasks. Launch the Reviewer in that checkout with the returned Review Context. Match each return to its original context, assigned dimensions and subject. Do not merge opinions, rewrite them or send a separate copy of the assignment to Quality.

Record each valid Reviewer opinion independently as it returns, using `.xirang/references/quality/cli.md`. Before proceeding to Opt or Seal, assess whether the required reviews are complete and whether their findings have been resolved.

## Change-level Review

Submit the integrated Change for full-change Review once all goals and Required Corrections are resolved. Before Opt require a full-change PASS in every required dimension on the selected implementation. Missing, failed or unresolved required work blocks Opt; an unrelated PASS, arrival order or Git ancestry alone does not resolve a finding.

If a required opinion is missing or invalid, do not count it as PASS or FAIL. Follow the reported error: for a wrong checkout, resend the assignment with the correct projectRoot; if HEAD changed during review, wait until the intended changes are committed and request fresh opinions for that commit. Do not combine opinions from different commits.

Before delegating, use the guarantee check in `.xirang/references/implementation/coding.md`. Reconcile or rebuild the guarantee list from the target Contracts and Acceptance Cases for the work under review. In the conversation, identify the commit, mark its key paths, and show each included condition, entry point, expected observable outcome and actual evidence. Fix broken cases and close evidence gaps before dispatch.

Read `.xirang/references/quality/review-findings.md` when handling QUESTION or FAIL findings. Start a new Reviewer for each assignment except the incremental correction Review following a failed full-change Review. After a failed full-change Review, follow `.xirang/references/quality/correction-review.md`.

After Opt, obtain independent full-change or incremental Review of all retained changes not yet reviewed before Seal. Choose scope from cumulative changes and affected behavior; risk does not waive Review. You may review early or after several batches, and further changes require renewed Review. A confirmed pre-existing Change defect missed by full-change Review must be repaired and receive an incremental Review of the repair and impact. A no-change delivery does not waive earlier Review obligations; do not represent your own judgment as Reviewer PASS. Reviewer tests are evidence to judge, not a requirement to rerun them.
