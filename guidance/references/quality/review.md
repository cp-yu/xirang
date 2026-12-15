---
{}
---
# Delegating a Review

{{coding-entry}}

Delegate a Review on a committed state whose required tests pass: those covering the work under review and what it could affect, or the full suite when you cannot bound that. Before delegating, check the work under review with the Guarantee check and fix what you find. Use `xirang workspace changed-files "<name>"` to locate cumulative changes. For a recurring failure follow .xirang/references/quality/review-findings.md.

Commit the implementation, Change artifacts, bound Records and isolation record in scope before delegation. Only this Change's Quality file may remain pending for the next implementation commit. Keep detached review checkouts clean. Ask the user how to handle unrelated changes that block delegation.

An early partial Review runs in a detached checkout of its commit (git worktree add --detach <path> <commit>) so implementation can continue; remove it once the opinion is imported. Other Reviews run in the implementation checkout, which stays at the reviewed commit until the opinion is imported. For parallel Reviews, this includes every assignment using that checkout.

Save evidence the Reviewer cannot obtain from the repository, such as real-environment runs or steps that needed the user, in this Change's Exchange. Create the Review Context with the CLI as described in .xirang/references/quality/cli.md, registering that evidence and any evidence gaps you know of, and delegate to xirang-reviewer with the fields its description lists. Supply the requested scope in the actual review checkout. Run imports in the implementation checkout after matching each delivery to its assignment and scope.

One Reviewer gives a full Review by default. When a large Change divides along relatively independent business boundaries, you may assign groups of goals to parallel Reviewers.

Import each returned opinion with the CLI as it arrives. Handle each round’s findings together as described in .xirang/references/quality/review-findings.md.

The parallel group Reviews form one round. After corrections and any necessary reassessments, create a separate Review Context for the overall assessment of the current commit, referencing the relevant opinions. Assign it to one of the group Reviewers by default, or another Reviewer if needed.
