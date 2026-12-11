Unless `changeDir/.git-isolation.json` exists, select branch, worktree or current-branch isolation from explicit user input or `git.isolation`; only `ask` prompts when no method was selected. When the workspace has uncommitted paths besides this Change and its bound Records, also offer worktree isolation. For branch or worktree, read the one matching reference and follow it after Preparation; record the baseline on the selected checkout before any transfer commit:
- branch: `.xirang/extensions/git/isolation-branch.md`
- worktree: `.xirang/extensions/git/isolation-worktree.md`
Current-branch isolation needs no further step.
