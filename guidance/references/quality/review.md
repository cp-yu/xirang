---
{}
---
# Delegating a Review

Before delegating, conduct a self-review of the work in scope using the Verification and Validation guidance and fix confirmed failures. Use `xirang quality changed-files "<name>"` to locate cumulative changes. For failures found during self-review, follow .xirang/references/quality/review-findings.md for analysis and correction.

Commit the implementation, Change artifacts, bound Records and isolation record in scope before delegation. Treat uncertainty about the impact as a risk when selecting tests. On that commit, run the tests selected during Verification, including all applicable mandatory tests. Confirm they pass. Only this Change's Quality file may remain pending for the next implementation commit. Keep detached review checkouts clean. Ask the user how to handle unrelated changes that block delegation.

For a full Review with temporarily unavailable required evidence, proceed only with the user's explicit authorization, even when no work is pending. This changes only the timing of Review; do not treat unimplemented work as an evidence gap. Leave any goal or correction waiting for that evidence pending. After obtaining the evidence, reassess whether the opinions still apply.

An early partial Review runs in a detached checkout of its commit (git worktree add --detach <path> <commit>) so implementation can continue; remove it once the opinion is imported and the checkout is no longer in use. An early partial Review does not replace the overall evaluation. Other Reviews run in the implementation checkout, which stays at the reviewed commit until the opinion is imported. For parallel Reviews, this includes every assignment using that checkout.

Save evidence the Reviewer cannot obtain or reproduce from the repository, such as real-environment runs or steps that needed the user, in this Change's Exchange. Create the Review Context with the CLI as described in .xirang/references/quality/cli.md, registering that evidence and any evidence gaps you know of, and delegate to xirang-reviewer with the fields its description lists. Supply the requested scope in the actual review checkout. Run imports in the implementation checkout after matching each delivery to its assignment and scope.

One Reviewer gives a full Review by default. When a large Change can be divided into relatively independent groups of improvement goals, you may assign each group to a separate Reviewer in parallel. Identify the goals by their names in `proposal.md`. If the user explicitly asks to restart verification, retain the history and obtain a new independent full Review of the current commit.

Import each returned opinion with the CLI as it arrives. Preserve the original if import fails. Retry under the same assignment after resolving the cause, or obtain a new Review if the assignment is invalid. Handle each round’s findings together as described in .xirang/references/quality/review-findings.md.

The parallel group Reviews form one round. After corrections and any necessary Follow-up Reviews, create a separate Review Context for the Overall Review of the current commit, referencing the relevant opinions. Assign it to one of the group Reviewers by default, or another Reviewer if needed.
