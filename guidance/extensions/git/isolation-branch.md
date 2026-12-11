# Git Branch Isolation
1. Record the current branch as `originalBranch` before switching.
2. Check `git show-ref --verify --quiet refs/heads/<change-name>`. If the branch exists, require explicit confirmation before `git switch <change-name>`; otherwise create it with `git switch -c <change-name>`.
3. After switching, verify `git branch --show-current` equals `<change-name>`. Stop on mismatch.
4. Persist `path.join(changeDir, '.git-isolation.json')` with `method: "branch"` and `originalBranch`.
