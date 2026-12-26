---
{}
---
# Handling Review Opinions

Use the summary to locate the original evidence and read enough of each opinion to decide. Investigate as opinions arrive; reconcile the whole round before correcting or delegating again. Check early findings against current work. If a Review still uses the implementation checkout, investigate now and edit once its opinions are imported.

Distinguish what was reported, what you confirmed and what remains open. Compare the reviewed commit and current behavior.

Resolve any mismatch between the implementation and the agreed scope or requirements under common's Decisions: correct the implementation or have Propose revise the Change.

Finish independent corrections first. Then combine related choices for the user by decision and explain how each option affects the intended improvements. Have Propose capture confirmed scope and interpretation decisions. For a mistaken finding preserve the opinion and explain your contrary evidence. Route implementation-quality opportunities to Optimization.

Correct confirmed failures as described in `.xirang/references/apply/correction.md`, then commit. Obtain any missing evidence required by the Verification and Validation guidance; report other gaps as unverified.

## Review after Corrections

After handling the round, follow `xirang config project --read correctionReview`. When a Follow-up Review is needed, delegate as described in .xirang/references/quality/review.md. Identify the correction and affected behavior; prefer the original Reviewer unless recurring problems, a possible blind spot or a serious risk warrant a second perspective. Expand to reassess affected groups or the whole Change only where earlier work is broadly invalidated.
