## Why

息壤的阶段衔接点（stageRules、rules）只能在阶段入口追加规则，没有完成后与阶段内的注入点；Git 工作流策略（隔离方式、归档后的提交、合并与清理）直接写在核心指导里，项目无法替换或关闭，Reviewer、Optimizer 与归档还要由 Agent 手工完成大量确定性 Git 检查。本 Change 以 `before` / `after` hook 机制重构这些衔接点，把 Git 工作流策略重构为内置默认扩展，并把确定性检查收进 CLI，同时落实 `archive-token-efficiency` 已确认的归档简化。

## What Changes

- 新增 hook 机制：中心 hook 表登记各点的契约与送达方式；`extensions:` 显式启用扩展（setup 默认启用 `git`），项目 `hooks:` 内联追加；hook 只追加。提供独立只读的 `xirang extensions check [内置扩展名或项目扩展目录]`；update 不验证扩展，在每个显式读取点固定生成「Follow the output of `xirang hooks --read <point>`.」；`apply.after`、`build.after`、`archive.after` 随 `quality seal`、`candidate promote`、`archive` 的成功输出送达；生成 `.xirang/hooks.md` 说明各点时机、位置与先后关系。
- Git 改为框架前置条件；Git 工作流策略迁入内置 Git 扩展：`apply.before` 注入隔离方式选择（branch、worktree、当前分支），`archive.after` 注入合并、worktree 清理与分支删除；隔离记录改为 `.git-isolation.json`。
- 新增 `xirang quality baseline`：在实际工作的 checkout 记录本 Change 的基线（commit、分支、checkout 根目录），再次调用时核对分支与目录。
- 新增 `xirang workspace review-check` 与 `xirang workspace changed-files`：接管 Reviewer 的确定性检查与 Reviewer、Optimizer 的改动文件导航。
- `xirang archive` 在移动前检查归档路径以外的未提交改动，CLI 完成归档后，由 Agent 单独用 Git 提交。
- 新增 `git.commitGuide`：Apply 期间的提交与归档提交按用户指定的提交说明指导编写。
- 核心指导按 hook 重构逐处调整：Apply 准备改为记录基线，Reviewer、Optimizer、Archive 删除已由 CLI 或 Git 扩展承担的步骤，Seal 后的反思移到本仓库 `apply.after`。
- **BREAKING**：`stageRules`、`rules` 迁为 `hooks:`，`apply.defaultIsolation` 迁为 `git.isolation`（`xirang update` 自动迁移）；`git.commitMessage.boundary|archive|merge` 退役，不迁移；`config project --artifact` 移除；`.apply-isolation.json` 停用，进行中的旧 Change 不迁移；删除 semantic boundary commit、归档 Record 正文核对与 worktree 字节核验。

## Source Impact

### Behavior Source

#### New Specs

- `extensions`: 扩展在协作结构中的位置与范围。
- `extension-mechanism`: hook 表、扩展声明与启用、追加顺序、读取指令生成、`xirang hooks` 与 `.xirang/hooks.md`。
- `git-adapter`: 内置默认 Git 扩展的 `apply.before` 隔离选择、`.git-isolation.json` 与 `archive.after` 合并清理。
- `workspace-commands`: `xirang workspace review-check` 与 `changed-files`。

#### Modified Specs

- `collaboration-structure`、`realization`: 协作结构增加 Extensions。
- `branch-isolation`: 改为 Git 扩展的 branch / worktree 隔离方法，按 ATE 原则简化 worktree 转移，基线交由核心。
- `apply-workflow`: 准备阶段记录基线，Apply 期间提交按 commitGuide；移除 Worktree 隔离保留绑定记录。
- `task-decomposition`: 不再路由隔离 reference。
- `agent`: 配置修改示例改用 `git.isolation`。
- `change-closure`、`change-archive`、`archive-role`、`archive-quality-gate`: 归档前未提交改动检查、Agent 归档提交、Agent 撰写提交说明；Git 交接移出。
- `quality-cli-gate`: `xirang quality baseline` 与 Quality JSON 基线。
- `review`、`reviewer`、`reviewer-protocol`: 确定性检查改由 `workspace review-check`，基线来自 Quality。
- `optimizer-protocol`: 改动导航改由 `workspace changed-files`。
- `internal-agents`: 内部角色读取自身 `.before` hook。
- `project-config-loading`、`project-config-management`、`project-tooling-configuration`、`config-command`、`workspace-init`、`workspace-update`: `extensions`、`hooks`、`git.isolation`、`git.commitGuide` 与迁移。
- `skill-generation`、`agent-workbench-projection`、`references-home`: 生成 hook 读取指令、Git 扩展文件与 reference 清单。
- `agent-prompt-guidance`、`propose`: stageRules 引用改为 hook。
- `cli`、`change-artifacts`、`instruction-loader`: 制品附加要求改由 `semantic-delta.before` 等制品点取得，`--artifact` 查询移除。

### Architecture Source

#### Added Elements

- `extensions`: 协作结构中与 Participants、Interaction Surfaces 并列的第三个维度，承载注入阶段知识的扩展。
- `extension-mechanism`: 扩展的注入机制。
- `git-adapter`: 内置默认 Git 扩展。
- `workspace-commands`: 当前 checkout 相对本 Change 状态的确定性查询。

#### Modified Elements

- `branch-isolation`: parent 由 `apply` 改为 `git-adapter`，定义收窄为 Git 扩展的隔离方法。
- `collaboration-structure`: 定义由两类结构扩为 Participants、Interaction Surfaces 与 Extensions。
- `realization`、`change-archive`: 定义纳入 Extensions 与 Agent 归档提交。

#### Removed Elements

None

#### Architecture Relations

- 新增 Relationship Kind `extends`：扩展在目标阶段的 hook 点追加知识，不改变目标的门禁。
- `git-adapter` extends `apply` 与 `change-closure`。

## Impact

- CLI：`hooks`、`workspace` 命令组；`quality baseline`；归档 CLI 与 Agent 的 Git 提交分离；`config project --read git.commitGuide`；`--artifact` 移除；配置解析、check、setup、update 迁移（configVersion 3）。
- 生成：hook 读取指令、`.xirang/extensions/git/`、`.xirang/hooks.md`；删除 `apply/isolation-*.md`、`archive/git-handoff.md`、`archive/commit-*.md`。
- 指导：Apply、Archive、Reviewer、Optimizer、Propose、Explore、Snack、Quality references 与 fragments。
- 本仓库 `.xirang/config.yaml`：迁移 stageRules，反思规则移到 `apply.after`，配置 `git.commitGuide`。
- 文档：`AGENTS.md` 的 Project Definition 协作结构。

扩展作者通过 `extension.yaml` 的 `name` 确定配置顶层键。项目作者通过扩展名分别读取同名字段。
