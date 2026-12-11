# Git Worktree Isolation
1. Record the current branch as `originalBranch` and create a clean worktree from `HEAD`, normally with `git worktree add .worktrees/<change-name> -b <change-name> HEAD`.
2. Transfer this Change's files under `.xirang/changes/<name>/`, every Record that `xirang status --change "<name>" --json` lists as bound, and the uncommitted paths the user confirms. If a file mixes this Change with unrelated edits, ask the user to include the entire file, split it manually and retry, or abandon worktree isolation. Copy each path's final state into the worktree, reproducing deletions.
3. In the new worktree, record the Change baseline before committing any transferred paths. Commit the transferred paths and confirm that `xirang status --change "<name>" --json` reports the same bound Records. Stop on any mismatch before touching the source.
4. In the source checkout, restore the transferred tracked paths with `git restore --source=HEAD --staged --worktree -- <paths>` and remove transferred untracked files. Touch no other path.
5. Persist worktree `changeDir/.git-isolation.json` with `method: "worktree"`, `originalBranch` and absolute `sourceRoot`.
