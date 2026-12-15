---
entity: element-declaration
identity: branch-isolation
kind: element
parent: git-adapter
title: Branch Isolation
definition: Branch Isolation 定义 Git 扩展在 Apply 前执行 branch 与 worktree 两种隔离方法的行为：创建或切换实现分支、把本 Change 的文件转移到干净 worktree，并写入供归档后交付使用的隔离记录。当前分支方式不需要隔离步骤，不属于本 Element。它不包含隔离方式的选择时机与归档后的合并清理（属于 Git 扩展），也不包含 Change 基线的记录（属于核心 Apply）。
---

## Specification

### Section: Branch 方法

Branch 方法 SHALL 先记录当前分支为 `originalBranch`，再以原生 Git 检测 `refs/heads/<change-name>`：不存在时以 `git switch -c <change-name>` 创建并切换；已存在时须经用户明确确认后 `git switch <change-name>`。切换后 SHALL 核对当前分支等于 `<change-name>`，不一致即停止。随后在本 Change 目录写入 `.git-isolation.json`，包含 `method: "branch"` 与 `originalBranch`。该方法不创建 worktree。

### Section: Worktree 方法

Worktree 方法 SHALL 先记录当前分支为 `originalBranch`，以原生 `git worktree add`（通常为 `git worktree add .worktrees/<change-name> -b <change-name> HEAD`）从当前 HEAD 创建干净 worktree，不隐式携带源工作区的未提交文件。

转移集合 SHALL 为本 Change 的 `.xirang/changes/<name>/` 文件、源工作区 `xirang status --change "<name>" --json` 列出的每份绑定 Record，以及用户确认的未提交路径。Exchange 资料留在原始工作区，实施与审查检出使用同一份。同一文件疑似混合本 Change 与无关修改时，不推测或拆分 hunks，由用户选择整文件纳入、手动拆分后重试，或放弃 worktree 方法；二进制文件按整文件处理。Agent 把每个路径的最终状态复制到 worktree，并重现删除。

在新 worktree 中 SHALL 在转移提交前运行 `xirang quality baseline "<name>" --exchange-root <sourceRoot>`，绑定工作树的实际分支和根目录。该调用保留转移前的 HEAD；交接了已有实现的起点时使用 `--base`。linked worktree 尚无 `.git-isolation.json` 时 `--exchange-root` 必需，路径必须为绝对路径且指向同一 repository 的 checkout 根。基线命令列出其他未提交路径时，只经用户同意保留原起点并加 `--include-dirty` 重跑；未成功记录则不提交、不清理源文件。随后按提交指导提交转移的路径，并核对 `xirang status --change "<name>" --json` 报告的绑定 Record 与源工作区相同；不一致即停止，此时不触碰源工作区。核对通过后，源工作区中被转移的已跟踪路径以 `git restore --source=HEAD --staged --worktree -- <paths>` 恢复，被转移的未跟踪文件删除，其他路径不动。最后在 worktree 的本 Change 目录写入 `.git-isolation.json`，包含 `method: "worktree"`、`originalBranch` 与绝对 `sourceRoot`。worktree 路径与 `sourceRoot` 按所在平台的路径规则构造，不硬编码分隔符。

不对转移做字节或临时检出核验，不识别已删除或改名 Record 的归属：谁移动或删除了 Record，谁自行处理。

- 源工作区有一份与本 Change 无关的未提交文件，用户未确认转移：该文件留在源工作区，worktree 中没有它。
- 绑定 Record `r.md` 已被源 `.gitignore` 忽略：仍按 status 的绑定清单转移，worktree 中的 status 核对通过后才清理源中的 `r.md`。
