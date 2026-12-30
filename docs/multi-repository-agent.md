# Multiple Repositories: Agent Guide

Follow this guide when a Change edits a Git submodule of the project repository, or when its checkout needs submodule contents. For setup, see [Multiple Repositories](https://github.com/cp-yu/xirang/blob/main/docs/multi-repository.md).

The project repository records which commit of each submodule belongs to a version of the product. Create checkouts from outer to inner, and commit, land and remove from inner to outer.

## Start

Before recording the baseline, initialize any submodule missing from the source checkout with `git submodule update --init -- <path>`. Then:

- Worktree isolation: the submodule directories in the new worktree are empty. Fill each one from the source checkout at `git -C <worktree> rev-parse HEAD:<path>`, using absolute worktree paths: `git -C <path> worktree add -b <change-name> <worktree>/<path> <commit>` for a submodule this Change edits, `git -C <path> worktree add --detach <worktree>/<path> <commit>` for the rest. Do not run `git submodule update --init` there: it creates separate clones whose commits are lost with the worktree.
- Otherwise: run `git -C <path> switch -c <change-name>` in each submodule this Change edits.

If the branch already exists, get the user's confirmation before reusing it. Create the branch the same way when a further submodule needs edits later. Fill a detached Review checkout with `--detach` in the same way.

## Work

Commit in the submodule first, then commit its path in the project repository. Switching the project branch leaves submodules where they are: commit their edits, switch, then run `git submodule update`. On returning to the Change, also switch each edited submodule back to `<change-name>`. Do not enable `submodule.recurse`; it discards uncommitted submodule edits.

`xirang quality changed-files` and `git diff --name-only` list a changed submodule as a single path. Run `git diff --submodule=diff <baseCommit>` to see the changes inside it, including nested submodules.

## Land

After the archive commit and before merging the project branch, handle each edited submodule in the implementation checkout. This also applies without an isolation record.

1. Identify its target branch from `.gitmodules` or the remote default; ask the user if the Change targets another version. Fetch, merge the target into `<change-name>`, and run the submodule's tests.
2. Publishing affects a shared repository: get the user's go-ahead, then push `HEAD` to the target branch. If the push is rejected, repeat step 1. Where the repository requires a pull request, push `<change-name>` instead and wait for the merge, then fetch and run `git switch --detach origin/<target>`. After a squash or rebase merge, keep the remote `<change-name>` branch, because project history refers to its commits.
3. Commit the submodule path in the project repository.

Then merge the project repository. If `originalBranch` has advanced since `<change-name>` diverged, first merge it into `<change-name>`, then run `xirang model check` and the project's tests; resolve conflicts and failures on `<change-name>` before merging it back. Two Changes can each pass on their own and still break the model together without a Git conflict.

Run `git submodule update` after every merge in the project repository, before any check. Push the project repository with `--recurse-submodules=check`.

## Clean Up

Before removing a project worktree, run `git -C <path> worktree remove <worktree>/<path>` from the source checkout for each submodule, without `--force`, and recreate the empty directory. Apply `git.branch.deleteAfterArchive` to submodule branches as well, with `git branch -d`.
