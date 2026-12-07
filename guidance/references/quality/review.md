---
{}
---
# Apply Step 3: Independent Review

## Reviewer delegation (all Review kinds)

Before each Review, run the required tests: those covering the changes under review and what they could affect, or the full suite when you cannot bound that effect.

For every reviewKind, give the Reviewer changeName, the actual checkout's absolute projectRoot, reviewKind and any selected non-conflicting quality dimensions. Full-change covers the whole Change. For incremental, identify the subject: selected goals for an early partial Review during Apply, cumulative Opt work, baseline defect repair or failed-Review corrections. Use an existing identifier or a brief behavior description that distinguishes the assignment from other work at the same HEAD. Let the Reviewer independently trace its effects. Never send the guarantee list to the Reviewer. For evidence the Reviewer cannot reproduce, provide its file path and commit, not your conclusions. Do not pass reviewId, scope, changeDir or a target commit. The Reviewer derives changeDir and commit from its checkout, reads baseCommit from .apply-isolation.json, and independently reviews committed HEAD. Each delegated full-change dimension covers the whole cumulative Change; dimensions may be reviewed in parallel when assignments do not conflict. Pi Reviewers run in the background so environment extensions are available.

Commit the work under review and files authorized for the Apply baseline first. If unrelated uncommitted files remain, stop and ask the user how to handle them; do not substitute another checkout. For early partial Review while implementation continues, use the detached checkout prepared by the partial Review protocol. Otherwise review the actual implementation checkout and do not modify it until the whole round returns.

For every reviewKind, launch the Reviewer with its execution working directory set to the actual checkout, independently of the projectRoot in the assignment. Do not use projectRoot to redirect a Reviewer already launched in a different checkout. For each Review, the main Agent captures the intended commit from the actual checkout's HEAD before delegating. At dispatch and again before recording, require `git status --porcelain --untracked-files=all` there to be empty, except for this Change’s `.quality.json` in the actual implementation checkout. If the checkout is no longer clean, discard the opinion and repeat the Review on a clean checkout. Before recording an opinion, recheck HEAD in that checkout and require every opinion to match the intended commit. A mismatched opinion is invalid even if all opinions agree with each other. If the intended HEAD moved, run the required tests and obtain all required opinions for the newly intended commit.

Treat all required dimensions of one assignment as one round. Wait for a valid opinion from each dimension at the same delegated kind and intended commit; a missing or invalid opinion is neither PASS nor FAIL. Do not record individual returns. When the round is complete, consolidate its findings and summary into one opinion of that kind on that commit: PASS only if every dimension passed, otherwise FAIL. Record it once using the schema in `.xirang/references/quality/cli.md`, subject to the assignment's recording gate (including the cutoff for late early Reviews).

## Change-level Review

Before any Opt work, complete ordinary goals and Required Corrections, run the required tests, then commit the implementation to be reviewed.

If a required opinion is missing or invalid, do not count it as PASS or FAIL. Follow the reported error: for a wrong checkout, resend the assignment with the correct projectRoot; if HEAD changed during review, wait until the intended changes are committed and request fresh opinions for that commit. Do not combine opinions from different commits.

Before delegating, use the guarantee check in `.xirang/references/implementation/coding.md`. Reconcile or rebuild the guarantee list from the target Contracts and Acceptance Cases for the work under review. In the conversation, identify the commit, mark its key paths, and show each included condition, entry point, expected observable outcome and actual evidence. Fix broken cases and close evidence gaps before dispatch; keep the list out of the assignment.

Read `.xirang/references/quality/review-findings.md` when handling QUESTION or FAIL findings. Start a new Reviewer for each assignment except the incremental correction Review following a failed full-change Review. After a failed full-change Review, follow `.xirang/references/quality/correction-review.md`.

After Opt, obtain independent full-change or incremental Review of all retained changes not yet reviewed before Seal. Choose scope from cumulative changes and affected behavior; risk does not waive Review. You may review early or after several batches, and further changes require renewed Review. A confirmed pre-existing Change defect missed by full-change Review must be repaired and receive an incremental Review of the repair and impact. Record each consolidated opinion against the commit actually reviewed. A no-change delivery does not waive earlier Review obligations; do not represent your own judgment as Reviewer PASS. Reviewer tests are evidence to judge, not a requirement to rerun them.
