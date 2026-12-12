---
{}
---
# Quality Recovery

After interruption, confirm the previous writer has stopped. Read `xirang quality status "<name>" --history --json`. Reconcile each assignment, outstanding return, reviewed scope, findings and Opt basis against Git and the current implementation. Never infer coverage or resolution from write order. Complete the QUESTION gate in `.xirang/references/quality/review-findings.md` before resuming corrections, Opt or Seal. Preserve unrelated changes and all legacy Quality files; the new protocol never imports their contents.

For explicitly requested fresh re-verification, first confirm prior Review/Opt writers and pending results have stopped, then re-read status and reconcile current code and commits. If the prior flow, isolation baseline or current HEAD cannot be established, stop and report the evidence gap. Otherwise obtain a new full-change Review through Step 3 even when an earlier opinion exists. Start at Step 3's pre-delegation guarantee check and complete it for the commit being sent before delegating. Existing opinions remain history; do not rewrite or reset prior state.

When a ruling confirms the reviewed reading and requires no changes, verify the unchanged state and resume the ordinary flow without a clarification. For actual wording or bound Record edits, use the wording decision in `.xirang/references/quality/wording-clarification.md` to reconcile the effective clarification with the revision actually about to be inspected or delivered. Stop for verification or Review if pending edits or later unverified work affect that state, even if B exists and its earlier evidence remains valid for B itself. Do not rewrite a valid record or dispatch work already completed.

Continue through the existing stage protocols: project-root files `.xirang/references/quality/review.md`, `.xirang/references/quality/optimization.md` and `.xirang/references/quality/seal.md`. Obtain references only for the step being resumed. Read `.xirang/references/quality/cli.md` for payloads and write failures. If ownership, recovery or evidence applicability is unclear, stop dependent actions and report the concrete gap.
