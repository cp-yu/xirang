---
{}
---
# Early partial Review

Early partial Review is optional. During the implementation loop, request it after committing a group of completed goals only when all of these hold: the group establishes or affects a key-path guarantee (use design.md Decisions when named, otherwise the common Key path definition); its behavior can be verified without the remaining goals; and substantial goals remain, especially goals that will reuse the same mechanism. For the last remaining work, proceed directly to full-change Review instead.

1. Run the group's guarantee check on its commit, and commit any recorded Quality update so your checkout is clean and both checkouts share one Review history. Otherwise defer.
2. Create the review checkout with `git worktree add --detach <path> <commit>`. Nothing else may change it.
3. Delegate an incremental Review following `.xirang/references/quality/review.md`, naming the selected goals as early partial Review, and continue the remaining goals in your checkout.
4. When the round completes, record the consolidated opinion on the reviewed commit via `xirang quality review` in your checkout, unless full-change Review has already been dispatched. Include that Quality update in the next reviewed commit. Remove the review checkout once no Reviewer uses it. For a QUESTION finding or FAIL, read `.xirang/references/quality/review-findings.md`.
