---
entity: element-declaration
identity: git-extension
---

## MODIFIED Sections

### Section: 将本次工作转入独立工作树

Agent 先将当前分支记为 `originalBranch`，用 `git worktree add` 从当前 HEAD 创建干净的工作树，通常用 `git worktree add .worktrees/<change-name> -b <change-name> HEAD`。原始项目根下未提交的文件不会自动带入。同名分支已存在时，Git 拒绝创建，Agent 停止并报告，不改用已有分支。

按以下顺序转移工作：

1. **确定路径。** 转移本 Change 的 `.xirang/changes/<name>/` 下的文件、在原始项目根运行 `xirang status "<name>"` 列出的每份绑定 Record，以及用户确认的未提交路径。[Agent Exchange](element:agent-exchange) 留在原始项目根，实施与审查检出共用同一份资料。
2. **复制最终状态。** 把每个路径的最终状态复制到新工作树，包括重现删除。二进制文件按整文件处理。疑似混有无关修改时，Agent 不猜测归属、不自行拆分文件中的改动。由用户选择纳入整个文件、手动拆分后重试，或放弃这种隔离方式。已删除或改名的 Record 由移动或删除它的人处理，转移时不推断其归属。
3. **在新工作树中记录基线。** 提交转移内容之前运行 `xirang quality baseline "<name>" --exchange-root <sourceRoot>`，绑定实际分支和根目录。已有提交包含本次实现时，用 `--base` 保留 [Apply](element:apply) 准备期间核实的起点；否则以转移提交前的 HEAD 为起点。关联工作树还没有隔离记录时，`--exchange-root` 必填，取值须为同一 Git 仓库中某个检出根目录的绝对路径，这里用原始项目根。命令列出其他未提交路径时，只有经用户同意才能保留原起点并加 `--include-dirty` 重跑。基线记录未成功，不提交，也不清理原件。
4. **提交并核对绑定。** 按提交指导提交转移的路径，再在新工作树运行 `xirang status "<name>"`。报告的绑定 Record 与转移前不一致时，立即停止，不改动原始检出。不另做逐字节比对或临时检出核对。
5. **清理原件并记录隔离。** 核对通过后，在原始检出中对已转移的跟踪路径执行 `git restore --source=HEAD --staged --worktree -- <paths>`，删除已转移的未跟踪文件，其他路径不动。最后在新工作树写入隔离记录，包含 `method: "worktree"`、`originalBranch` 与绝对路径 `sourceRoot`。路径遵循[平台规则](element:results-and-diagnostics)。
