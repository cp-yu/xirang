---
entity: element-declaration
identity: workspace-commands
kind: capability-specification
parent: deterministic-operations
title: Workspace Commands
definition: Workspace Commands 是以 Change 实施基线和实际 Git 检出为依据的委派与改动查询能力。它在 Exchange 建立和复核 Review 与 OPT 委派，为受托者指明工作位置，并提供改动路径导航。基线记录与正式意见导入由 Quality 命令承担。
---

## MODIFIED Sections

### Section: Edge Cases and Exception Handling

非 Git、活动 Change 或必要基线缺失、根或分支不符、基线提交无法解析、Git 调用失败时，CLI SHALL 报告对应原因。缺少基线时提示先记录基线。脏检出列出相关路径。非法选集、任务格式或缺失的引用定位到具体参数、任务或资料。上下文缺损、属于另一 Change 或角色、检出或 HEAD 不符合所选操作时拒绝复核。`--resume` 与创建委派或 Review 不能同时使用。OPT 已有交付文件、已导入或无法确认起点与当前 HEAD 的祖先关系时，均拒绝续做，保留现场。失败不得签发可用委派、改写原上下文或产生正式意见。失败原因以可区分的诊断 code 给出，至少区分 `CHECKOUT_HEAD_CHANGED`、`CHECKOUT_DIRTY`、`BASELINE_MISSING`、`EXCHANGE_MISSING`、`ASSIGNMENT_UNKNOWN` 与 `TASKS_CONTRACT_UNRESOLVED`（任务引用的 Contract 无法解析，须回到 Propose 调和），不以单一泛化 code 概括。

### Section: Key Examples

以下场景 SHALL 核对委派、证据及改动的实际来源。

#### 原始根与实施检出不同

原始根为 `/repo`，基线记录 `feat-x` 分支和 `/repo/.worktrees/feat-x`。在该实施检出仅有本 Change 的 `.quality.json` 未提交时，以 `/repo` 创建整体委派成功。受托者从原始根读取，获得实施检出和它的 HEAD。直接在 `/repo` 创建同一整体委派被拒绝。Windows 对 `C:\repo` 和 `C:\repo\.worktrees\feat-x` 做相同判断。

#### 提前审查与整体送审

G1、G2 已完成，G3 与 R1 等待外部证据，G4 合法跳过。独立 detached 检出可提前审查 G1、G2，选 G3、G4 或不存在的 G5 被拒绝。实施检出可带着证据缺口请求整体 Review。两次委派均保持 G3 与 R1 待办。若独立检出有未提交的 `.quality.json`，提前审查检查失败。

#### 任务与外部证据

已关闭的 G1 含未处置子项时，创建委派失败并定位任务。任务合法后，引用不存在的运行日志或不可解析的证据提交仍失败。补齐文件与有效提交后，上下文保留路径、提交、说明与其余缺口。

#### 无实施目标的审查

受审提交中的 `demo` 只有 `## Goals: none`。整体评价及按提案“统一判定”分组均可委派，空白组名或早审 G1 失败。追加合法 R1、R2 后仍能整体审查及复审修正，不得以 R1 冒充 G1。任务文件删除或只留修正时，旧形成标记也不能使委派成功。

#### OPT 起点

实施基线为 A，当前 HEAD 为 B，暂无 Review 意见。创建 OPT 上下文得到实施基线 A 和起点 B。受托者开始前切到 C，复核原委派失败。

#### 换人接续与普通启动

委派 7 从 C0 开始，已在实施分支提交 C1，暂存区有 B，工作区有未暂存的 C 和未跟踪的 D。普通启动失败；明示恢复时返回原编号、原起点 C0、当前 C1 和 B、C、D，原上下文不变。Windows 实施根 `C:\work\impl` 和 POSIX 的 `/work/impl` 结果一致。若 HEAD 仍为 C0 但有 B，同样只能按恢复方式读取这次改进委派。

#### 不能接续的委派

与 C0 分叉的 HEAD、同仓库另一检出、错误分支、已交付的 7、已导入但交付文件丢失的 7 均不能接续。只读委派从 C0 移至 C1 也不能借恢复继续。恢复失败时不新建委派或改变任何交付。

#### OPT 历史与 changed-files

Change 的 `.quality.json` 同时保存 Review 和 OPT 历史，并出现在 changed-files 路径列表中。Optimizer 只从 Opt Context 的 `related` 读取既有 OPT 交付；首次 Opt 时该列表为空，后续仅含 OPT 结果，不包含 Review opinions。

#### 改动路径

基线之后提交了 `src/a.ts` 的修改，工作区另有未提交的 `src/b.ts`，并删除了已提交的 `src/c.ts`：`changed-files` 返回 `M src/a.ts`（committed）、`M src/b.ts`（uncommitted）与 `D src/c.ts`，不含基线之前已存在且未改动的文件。本 Change 的 `.quality.json` 出现时类别为 `change`。

#### 转移来的实现计入累计审查

源目录有用户确认纳入 Change 的 `carried.ts`。在新 worktree 记录分支、根目录和转移提交前的 HEAD，提交 `carried.ts`，再提交 `later.ts`；工作区干净时，`changed-files` 和 Reviewer 以 `review-check` 返回的基线到 HEAD 的 diff 均包含这两个文件。重跑 baseline 不移动起点，只列出 `later.ts` 不合格。

#### 路径集合是单个查询结果

已提交与未提交的变动含同一相对路径，另有一条含空格的路径。在 Windows 与 POSIX 上 `changed-files --json` 均一次返回含两个不同路径的 `data.files`，路径为仓库相对的 POSIX 表示，无改动时 `data.files` 为 []。

#### 创建副作用可见

主 Agent 以 `--assign -` 连续两次创建 OPT 委派，两次结果分别为 `operation: created`、`assignmentId` 1 与 2。Optimizer 以 `--assignment 2` 读取时为 `operation: opened`，结构与创建时相同；接续时为 `resumed` 并在 `checks.checkout` 中列出未提交路径。HEAD 已变时读取 Review 委派失败，诊断为 `CHECKOUT_HEAD_CHANGED`。

#### 复审委派的类型与内容

在符合委派条件的实施检出中，`reviewKind: follow-up` 指定非空 `subject` 与 `basis`，按复审创建委派。旧值 `reassessment`、把交付字段 `followUp` 当作类型或未指定依据时拒绝创建，不发布无效上下文。
