---
{}
---
# Correcting Failures

**Analyze before editing.** Reproduce the failure where possible. Use root cause analysis to find the mechanism that departs from the requirement, and impact analysis to find what else relies on it: other entry points, conditions and their interactions, and existing behavior. Set the scope and depth by risk and available evidence. If the cause remains unclear, read `.xirang/references/debugging/diagnosis.md`.

**Correct the cause** where it originates. Fix confirmed failures with a common cause together.

**Verify the correction**, selecting cases by risk:

- Original failure: it no longer occurs.
- Same mechanism: other conditions and interactions that exercise it produce the required outcomes.
- Existing behavior: whatever relies on the changed code still works as required.
- New behavior: whatever the correction introduces or changes, including in combination with other conditions, meets the applicable requirements. If a requirement allows more than one reading, resolve it under common's Decisions first.

**Keep its history.** Unless fixing the failure is itself an implementation goal, list the correction under Required Corrections in `tasks.md` when it needs ongoing attention, spans steps or may carry over to another session. Unless it was a simple problem fixed and verified on the spot, record the correction in `apply-notes.md` in this Change's Exchange, under the related `G<n>` or `R<n>`: the original failure and how to reproduce it, the mechanism at fault, the cases verified with their results, evidence files and commit, and what remains unverified.

## When the same requirement is unmet again

Before editing again, use `apply-notes.md`, Git and earlier opinions to compare the current requirement with what the previous correction addressed and what its evidence established. Determine whether the repair was incomplete, the case was missed, a regression occurred, the requirement changed or a new variant surfaced. Reassess the mechanism and the approach, and repair or reverse any change that introduced a regression.

If further investment appears disproportionate to the intended outcome, explain the trade-offs and recommend whether to revise the target, change the approach or continue.
