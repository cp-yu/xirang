---
{}
---
# Apply Step 4: Opt and Verification

Complete the QUESTION gate in `.xirang/references/quality/review-findings.md` before choosing an Opt path, including on resumed or direct entry.

For a ruling with actual wording or bound Record edits, read `.xirang/references/quality/wording-clarification.md`.

## Ordinary Opt

Start optimization from a commit whose implementation has passed the required full-change Review, or from its authorized wording clarification. Otherwise, obtain full-change Review through Step 3.

Before each delegation run `xirang workspace opt-check "<change>" --project-root "<root>" --reviewed-commit <selected-full-change-commit>` in the implementation checkout. Delegate only on success with its Opt Context. Start by delegating a read-only inspection to a clean-context Optimizer. Assess its findings against the project goals, constraints, expected benefits, costs and risks. Authorize a group of worthwhile improvements or stop with reasons; you need not identify specific edits before requesting inspection.

After each implementation delivery, inspect the actual changes and verification evidence. Decide whether to continue with the current Optimizer, request a fresh-context inspection to reconsider potential opportunities, or stop. Keep further work within an explicit scope and use actual progress and expected value to guide continuation.

Before Seal, obtain independent Review for all retained changes not yet reviewed. Choose full-change or incremental Review according to the cumulative changes and their impact; risk determines the scope, not whether Review occurs. You may review earlier when useful. Further changes require renewed Review of those changes and their impact.

Record actual Opt deliveries, including inspections that produce no changes. Use `not_performed` only when Opt did not run. Skipping inspection needs a reason that does not depend on what inspection would find, because inspection is how opportunities are found. Preserve findings and reasons when you decline an identified opportunity. The Optimizer’s verification does not replace independent Review.

Check and commit retained changes after each implementation delivery, then record the selected reviewedCommit and actual baseCommit/resultCommit. Use the Opt Context commit as the delivery base, not its pre-implementation baseCommit. You own result commits; the Optimizer does not create Git history. If no changes are retained, reuse the original commit; do not create an empty commit. Equal commits describe unchanged delivery state, not proof of a read-only process; report attempts and complete reversals honestly. Different commits create a Review obligation even if an edit reverted earlier work. A no-change delivery does not erase earlier unreviewed changes.

Run the required tests and inspect actual results before Review; assess cumulative changes, dependencies and evidence when choosing the test and Review scope. Full tests are not automatic, but retained unreviewed changes cannot skip independent Review. Repair confirmed pre-existing Change defects and require incremental Review of the repair and impact; it does not automatically replace full-change/incremental Review of all retained optimization changes. Never treat a confirmed defect as optional abandonment.

Repair or reverse optional regressions locally, verify recovery and retain reliable work. Follow .xirang/references/quality/recovery.md after interruption; .xirang/references/quality/optimization-failure.md is optional diagnostic guidance. Preserve history, unresolved findings and honest test evidence.

Read .xirang/references/quality/cli.md for schemas and diagnostics. When implementation and required verification are complete, continue to Step 5. Do not invoke retired delegation, verification, conclusion or checkpoint commands.
