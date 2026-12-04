---
{}
---
# Early partial Review

Early partial Review is optional. During the implementation loop, request it after committing a group of completed goals only when all of these hold: the group establishes or affects a key-path guarantee (use design.md Decisions when named, otherwise the common Key path definition); its behavior can be verified without the remaining goals; and substantial goals remain, especially goals that will reuse the same mechanism. For the last remaining work, proceed directly to full-change Review instead.

For the group self-check, capture the inputs actually used, including untracked files and everything under selected directories. Include the Quality record in the snapshots even when it is absent: matching working histories alone do not prove the selected commit contains the opinions. The isolation record, proposal, design and applicable tasks must be regular files in the fixed commit and detached checkout; matching absence does not qualify. Use repository-relative Git paths and preserve path names losslessly when enumerating inputs; if any selected path cannot be represented, defer rather than omit it. For each path retain its content and Git mode, including the executable bit, link target for a symbolic link, or commit ID for a gitlink. When resolving links, record every intermediate link and its target, not just the entry link and final destination. Include the files or directory entries actually consumed, their modes and enclosing gitlink revisions. Compare values as they would be materialized for the reviewed entry point. If an input or an execution condition cannot be faithfully represented or verified, defer partial Review. Keep the snapshot transient. Use it only for a successful self-check against those inputs; if inputs change during the check, repeat it or defer. Both readers throw on an incomplete or failed read.

```js partial-input-snapshot
(function (changeDir, tasksApplicable, modelPaths, evidencePaths, readGroupInputs) {
  const required = ['.apply-isolation.json', 'proposal.md', 'design.md',
    ...(tasksApplicable ? ['tasks.md'] : [])].map(name => changeDir + '/' + name);
  const deltaPaths = ['metamodel', 'elements', 'relationships', 'views'].map(name => changeDir + '/' + name);
  const paths = [...required, changeDir + '/.quality.json', ...deltaPaths, ...modelPaths, ...evidencePaths];
  return { paths, required, inputs: readGroupInputs(paths, { includeUntracked: true }) };
})
```

Create the review checkout once, using `git worktree add --detach <path> <commit>` with the selected group commit's full object ID (reviewCommit). Record its canonical absolute path as detachedRoot and the implementation checkout's as implementationRoot. Finish any authorized setup needed to reproduce the group's check there. Use the snapshot from that successful check as groupCheck. Read the ordered formal histories via the CLI in each checkout, capturing the invocation's actual canonical cwd, exit code and parsed output (null on a failed parse). Git reads run at their specified root, return trimmed stdout and throw on failure.

Derive the committed input map independently from the immutable reviewCommit tree. Resolve each enclosing gitlink at the object ID recorded by its parent, including when a selected path is inside a submodule. Use committed Git modes and checkout-visible content under the selected commit's attributes. A pristine materialization may supply those bytes. Use independent Git metadata and attribute resolution, including isolation from repository-local info/attributes, user and system overrides, hooks and local setup. Release the materialization after reading. Defer if a required object, link dependency, mode or transformation cannot be verified. Immediately before launch, verify HEAD and read all selected inputs in the actual detached checkout. Compare snapshots and histories by value with Node.js `isDeepStrictEqual`.

```js partial-review-dispatch
(function (implementationRoot, detachedRoot, reviewCommit, groupCheck, changeName,
           runXirang, gitAt, readCommittedInputs, readCheckoutInputs, isDeepStrictEqual) {
  const defer = { action: 'defer', removeCheckout: detachedRoot !== implementationRoot ? detachedRoot : null };
  if (detachedRoot === implementationRoot) return defer;
  try {
    const args = ['quality', 'status', changeName, '--history', '--json'];
    const source = runXirang(implementationRoot, args);
    const target = runXirang(detachedRoot, args);
    const historiesMatch = source.cwd === implementationRoot && target.cwd === detachedRoot &&
      source.exitCode === 0 && target.exitCode === 0 &&
      Array.isArray(source.output?.record?.reviews) && Array.isArray(target.output?.record?.reviews) &&
      isDeepStrictEqual(source.output.record.reviews, target.output.record.reviews);
    const stillPinned = () => gitAt(detachedRoot, 'rev-parse', '--abbrev-ref', 'HEAD') === 'HEAD' &&
      gitAt(detachedRoot, 'rev-parse', '--verify', 'HEAD') === reviewCommit;
    if (!historiesMatch || !stillPinned()) return defer;
    const committed = readCommittedInputs(reviewCommit, groupCheck.paths);
    const inputs = readCheckoutInputs(detachedRoot, groupCheck.paths, { includeUntracked: true });
    const isFile = entry => entry?.mode === '100644' || entry?.mode === '100755';
    if (groupCheck.required.some(path => !isFile(committed.get(path)) || !isFile(inputs.get(path)))) return defer;
    const changes = gitAt(detachedRoot, '--literal-pathspecs', 'status', '--porcelain', '--ignored',
      '--untracked-files=all', '--ignore-submodules=none', '--', ...groupCheck.paths);
    if (changes || !isDeepStrictEqual(committed, groupCheck.inputs) || !isDeepStrictEqual(committed, inputs)) {
      return { ...defer, action: 'recheck-or-defer' };
    }
    if (!stillPinned()) return { ...defer, action: 'recheck-or-defer' };
    return { action: 'launch', cwd: detachedRoot, projectRoot: detachedRoot };
  } catch {
    return defer;
  }
})
```

On input mismatch remove the temporary checkout, commit only authorized inputs and recheck the group against the resulting commit, or defer partial Review. If the snapshot is missing, rerun the group check or defer. Keep the review checkout reserved for this review; no other task may change it. Use the returned launch directory directly. If the checkout is replaced or its state changes before launch, repeat the checks or defer.

On defer, use removeCheckout to remove only the temporary checkout created for this review. A null target requires checking the worktree registration before cleanup. Retry when both histories can be verified in their intended checkouts. On launch, read and follow **Reviewer delegation (all Review kinds)** in `.xirang/references/quality/review.md` throughout the round, starting a fresh Reviewer for each assigned dimension. Use the returned cwd and projectRoot, set reviewKind=incremental, and identify the assignment as early partial Review during Apply with the selected goals. Stay in the implementation loop; do not start Change-level Review.

Continue the remaining goals in your own checkout while the shared delegation rules collect and consolidate the round. Keep the detached checkout reserved until every Reviewer using it has finished. If a required return is missing or invalid, do not write an opinion for the round; retry or defer. If the checkout is no longer detached at reviewCommit, discard the round and repeat the checks or defer.

Record the consolidated incremental opinion against reviewCommit via `xirang quality review` in the implementation checkout only if the round is complete and full-change Review has not already been dispatched. Otherwise skip the write. Include a recorded update to the Quality JSON in the next group's reviewed commit so the two histories match. Keep the guarantee list for the reviewed commit when assessing findings. Another partial Review is optional. Remove the detached checkout when no Reviewer is still using it and it is no longer needed for a retry, including when the round was late or yielded no valid opinion.

For any valid early partial Review with a QUESTION finding (including PASS), or for FAIL, read `.xirang/references/quality/review-findings.md`.
