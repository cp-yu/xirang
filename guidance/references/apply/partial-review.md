---
{}
---
# Early partial Review

Early partial Review is optional. During the implementation loop, request it after committing a group of completed goals only when all of these hold: the group establishes or affects a key-path guarantee (use design.md Decisions when named, otherwise the common Key path definition); its behavior can be verified without the remaining goals; and substantial goals remain, especially goals that will reuse the same mechanism. For the last remaining work, proceed directly to full-change Review instead.

1. Run the group's guarantee check on its commit. It may be an unmerged descendant of the Change baseline. Use its tasks and corrections, not another branch's progress.
2. Create the review checkout with `git worktree add --detach <path> <commit>`. Nothing else may change it.
3. Delegate an incremental Review following `.xirang/references/quality/review.md`, naming the selected goals as early partial Review, and continue the remaining goals in your checkout.
4. Include recorded Quality updates in the next reviewed commit. Remove the review checkout once all its opinions have been recorded and no Reviewer uses it. For a QUESTION finding or FAIL, read `.xirang/references/quality/review-findings.md`.
