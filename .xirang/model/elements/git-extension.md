---
entity: element-declaration
identity: git-extension
kind: capability
parent: extensions
definition: Git 扩展是为 Apply 提供代码隔离策略、为 Archive 后的合并与清理提供指导的内置扩展。隔离记录把实施所用的方式和原始分支传给归档后的工作。实施基线、提交和审查由核心规则规定。
---

## Contract

### Section: 选择隔离方式

Git 扩展通过[挂接点](element:extensions) `apply.before` 与 `archive.after` 追加指导，由 Agent 执行。不启用 `git` 时，[Apply](element:apply) 在当前分支工作，归档后不合并、不清理。无论是否启用，核心门禁、基线、提交与审查规则都不变。

Agent 在 `apply.before` 检查本 Change 目录中的 `.git-isolation.json`。已有记录时，不重新选择或建立隔离。没有记录时，按用户的明确选择或项目配置 `git.isolation` 决定：

- `branch`：切换到独立分支。
- `worktree`：在独立工作树中实施。
- `none`：使用当前分支，无须额外操作，也不写隔离记录。
- `ask` 或未配置：用户尚未选择时询问用户。

本 Change 目录和绑定的 Decision Record 之外还有未提交的路径时，向用户提供 `worktree` 选项。只有 Apply 的准备检查通过后，才切换到实际的实施分支或建立工作树；未通过时不留下分支或工作树。

两种隔离方式的实施分支都叫 `<change-name>`。隔离记录写在实际实施检出的本 Change 目录，随 Change 归档。实施分支、检出根目录和基线提交由[核心基线](element:quality-record)记录，不写进隔离记录。

### Section: 切换到独立分支

Agent 先将当前分支记为 `originalBranch`，用原生 Git 检查 `refs/heads/<change-name>`：

- 不存在时，用 `git switch -c <change-name>` 创建并切换。
- 已存在时，先取得用户明确同意，再用 `git switch <change-name>` 切换。

切换后核对当前分支，若不是 `<change-name>` 就停止。核对通过后写入隔离记录，包含 `method: "branch"` 与 `originalBranch`，随后才记录基线。这种方式不创建工作树。

### Section: 将本次工作转入独立工作树

Agent 先将当前分支记为 `originalBranch`，用 `git worktree add` 从当前 HEAD 创建干净的工作树，通常用 `git worktree add .worktrees/<change-name> -b <change-name> HEAD`。原始项目根下未提交的文件不会自动带入。同名分支已存在时，Git 拒绝创建，Agent 停止并报告，不改用已有分支。

按以下顺序转移工作：

1. **确定路径。** 转移本 Change 的 `.xirang/changes/<name>/` 下的文件、在原始项目根运行 `xirang status "<name>"` 列出的每份绑定 Record，以及用户确认的未提交路径。[Agent Exchange](element:agent-exchange) 留在原始项目根，实施与审查检出共用同一份资料。
2. **复制最终状态。** 把每个路径的最终状态复制到新工作树，包括重现删除。二进制文件按整文件处理。疑似混有无关修改时，Agent 不猜测归属、不自行拆分文件中的改动。由用户选择纳入整个文件、手动拆分后重试，或放弃这种隔离方式。已删除或改名的 Record 由移动或删除它的人处理，转移时不推断其归属。
3. **在新工作树中记录基线。** 提交转移内容之前运行 `xirang quality baseline "<name>" --exchange-root <sourceRoot>`，绑定实际分支和根目录。已有提交包含本次实现时，用 `--base` 保留 [Apply](element:apply) 准备期间核实的起点；否则以转移提交前的 HEAD 为起点。关联工作树还没有隔离记录时，`--exchange-root` 必填，取值须为同一 Git 仓库中某个检出根目录的绝对路径，这里用原始项目根。命令列出其他未提交路径时，只有经用户同意才能保留原起点并加 `--include-dirty` 重跑。基线记录未成功，不提交，也不清理原件。
4. **提交并核对绑定。** 按提交指导提交转移的路径，再在新工作树运行 `xirang status "<name>"`。报告的绑定 Record 与转移前不一致时，立即停止，不改动原始检出。不另做逐字节比对或临时检出核对。
5. **清理原件并记录隔离。** 核对通过后，在原始检出中对已转移的跟踪路径执行 `git restore --source=HEAD --staged --worktree -- <paths>`，删除已转移的未跟踪文件，其他路径不动。最后在新工作树写入隔离记录，包含 `method: "worktree"`、`originalBranch` 与绝对路径 `sourceRoot`。路径遵循[平台规则](element:results-and-diagnostics)。

### Section: 归档后何时合并

[Archive](element:archive) 中新交付的独立归档提交由 Agent 按归档规则完成。放弃归档、归档目录中没有隔离记录，或交付时归档提交未成功，Git 扩展都不执行合并、清理或分支操作。进行中的 Change 只有其他名称的隔离文件时，按没有 `.git-isolation.json` 处理，归档后如需合并由用户手动处理。

满足交付条件后，Agent 读取 `git.merge.strategy`、`git.branch.deleteAfterArchive` 和 `git.commitGuide`。前两项与 `git.isolation` 归 Git 扩展，`git.commitGuide` 是扩展只读取的核心配置。

使用工作树时，先核实 `sourceRoot` 当前在 `originalBranch`。分支不符时，报告实际分支并停止，不合并、不清理。不得对那里的无关修改执行 reset、clean、stash 或提交。

### Section: 按配置合并与清理

Agent 用一次 `&&` 串联的调用，依次执行适用的动作：

1. 按 `git.merge.strategy` 把 `<change-name>` 合并入 `originalBranch`，不自行改选策略。
2. 使用工作树时，用 `git worktree remove` 删除实施工作树，不加 `--force`。
3. `git.branch.deleteAfterArchive` 为 `true` 且策略不是 `squash` 时，以 `git branch -d` 删除实施分支，其他情形保留。`squash` 下 Git 会拒绝按已合并分支删除，须说明保留的原因，不用 `git branch -D`。

| 策略 | 合并说明 |
|---|---|
| `no-ff` | 一行标题，引用归档提交哈希，不套用 `git.commitGuide`。 |
| `squash` | 按 `git.commitGuide` 描述实际合入的内容，归档目录与模型同步各列一项。指导要求逐文件列举时，还要列全合入的实现文件。没有可读的指导时，用 `git commit -C <归档提交>` 复用归档提交说明。 |
| `ff-only` | 没有合并说明。 |

合并冲突、覆盖本地修改、工作树不干净以及分支未合并等情况由 Git 拒绝，扩展不另做预检或事后核对，也不绕过 Git 的保护。任一步失败即停止，不继续删除仍存在的工作树或分支。再次运行 `xirang archive` 只返回既有归档位置，不恢复中断的合并或清理。

无论成功或中断，都报告合并策略、已完成与待完成的部分及原因，说明工作树和分支各自删除还是保留。

### Section: Key Examples

#### 被忽略的绑定记录与无关的未提交文件

原始检出中的 `.gitignore` 忽略了绑定 Record `r.md`，另有一个用户未确认转移的无关未提交文件。Agent 按 `status` 列出的绑定转移 `r.md`，直到新工作树中的绑定核对通过才清理原件。无关文件留在原始检出，新工作树中没有它。

#### 在原始检出恢复 Apply

已经使用工作树隔离，从原始检出恢复 Apply 时看不到新工作树中的隔离记录。再次选择 `worktree`，Git 因同名分支已存在而拒绝创建，Agent 在记录基线前停止并报告。

#### 同一合并策略下是否删除分支

从 `main` 选择 `branch`，准备检查通过后创建分支，写入 `method: "branch"` 与 `originalBranch: main`，再记录基线。交付后在 `main` 上做 `no-ff` 合并，标题用一行引用归档提交哈希。`git.branch.deleteAfterArchive` 为 `false` 时保留分支并报告。

改用 `worktree` 且开启删除分支时，交付后先核实 `sourceRoot` 在 `originalBranch`，再串联合并、移除工作树与删除分支。全部成功时，报告工作树与分支均已删除。

#### 合并说明与分支删除分别受限

采用 `squash`，`git.commitGuide` 指向不存在的文件，`git.branch.deleteAfterArchive` 为 `true`。合并后用 `git commit -C <归档提交>` 提交，仍保留分支并说明原因。
