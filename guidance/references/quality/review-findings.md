---
{}
---
# Handling Review Opinions

{{coding-entry}}

Use the summary to locate the original evidence and read enough of each opinion to decide. Investigate as opinions arrive; reconcile the whole round before correcting or delegating again. Check early findings against current work. If a Review still uses the implementation checkout, investigate now and edit once its opinions are imported.

Distinguish what was reported, what you confirmed and what remains open. Compare the reviewed commit and current behavior. Trace a failure to its cause and check other entries, goals and existing behavior that rely on the same mechanism, to the depth of the Guarantee check. Fix confirmed failures with a common cause together. Obtain any missing evidence required by the Guarantee check; report other gaps as unverified.

Resolve any mismatch between the implementation and the agreed scope or requirements under common's Decisions: correct the implementation or have Propose revise the Change.

Combine related choices for the user by decision, explain how each option affects the intended improvements and continue independent corrections. Have Propose capture confirmed scope and interpretation decisions. For a mistaken finding preserve the opinion and explain your contrary evidence. Route implementation-quality opportunities to Opt.

Correct, verify and commit as described in .xirang/references/apply/implementation.md. Track Required Corrections in tasks.md when they need ongoing attention, span steps or may carry over to another session.

## Recurring failures

When a guarantee fails again after a correction, compare the current requirement with what the previous correction addressed and what its evidence actually established. Determine whether the repair was incomplete, the case was missed, a regression occurred, the requirement changed or a new variant surfaced. Reassess the underlying mechanism and the suitability of the approach before making further changes.

If further investment appears disproportionate to the intended outcome, explain the trade-offs and recommend whether to revise the target, change the approach or continue.

Repair or reverse any change that introduced a regression. Verify the correction against the original failure and other relevant cases that exercise the same mechanism.

## Reassessment

After handling the round, follow `xirang config project --read reassessment`. When reassessment is needed, delegate as described in .xirang/references/quality/review.md. Identify the correction and affected behavior; prefer the original Reviewer unless recurring problems, a possible blind spot or a serious risk warrant a second perspective. Expand to reassess affected groups or the whole Change only where earlier work is broadly invalidated.
