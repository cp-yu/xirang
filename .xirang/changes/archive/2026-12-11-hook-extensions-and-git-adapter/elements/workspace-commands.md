---
operation: ADDED
entity: element-declaration
identity: workspace-commands
kind: capability-specification
parent: deterministic-operations
title: Workspace Commands
definition: Workspace Commands 是 `xirang workspace` 命令组，独立建模以把「当前 checkout 相对本 Change 的状态」这类确定性查询从 Agent 指导收进 CLI。它包含检查当前 checkout 能否作为某次 Review 的审查对象的 `review-check`，以及列出本 Change 改动文件的 `changed-files`。它不写入 Quality、不修改项目或 Git 历史，也不判断审查范围、优化价值或实现是否正确；基线的记录属于 Quality CLI。
---

## ADDED Sections

### Section: Scope and Non-goals

`xirang workspace` SHALL 提供两个只读命令：`review-check` 判定当前 checkout 能否作为指定 Review 的审查对象并返回待审 commit，`changed-files` 返回本 Change 的改动路径。两者都以 Quality JSON 中记录的本 Change 基线为依据。

命令不修改工作区、Quality JSON 或 Git 历史，不运行测试，不决定 Review 的对象与范围。

### Section: Business Logic

**review-check。** `xirang workspace review-check "<change>" --kind <full-change|incremental> [--early-partial] --project-root "<root>"` SHALL 在启动目录执行以下检查，任一不满足即以委派错误失败并说明原因：

1. `<change>` 是活动 Change，`--kind` 为 `full-change` 或 `incremental`，`--early-partial` 只与 `incremental` 同用，`--project-root` 为绝对路径。
2. 启动目录所在 Git checkout 的根目录与 `--project-root` 按规范化路径相同（Windows 上先做路径规范化），且 projectRoot 不是子目录。
3. 由 projectRoot 与 change 推出的 Change 目录存在，Quality JSON 中有本 Change 的基线，且基线 commit 可解析。
4. `git status --porcelain --untracked-files=all` 为空；唯一例外是在基线记录的实现 checkout 中，本 Change 的 `.quality.json` 可以有未提交改动。
5. 检出资格：不带 `--early-partial` 时，当前分支等于基线 `branchName`，checkout 根目录等于基线 `checkoutRoot`；带 `--early-partial` 时，HEAD 为 detached，基线 commit 是 HEAD 的祖先，且 HEAD 是本地分支 `branchName` 最新 commit 的祖先。

全部通过时 SHALL 返回 `baseCommit` 与 `head`（当前 HEAD commit）。Reviewer 在开始审查与返回意见前各运行一次，两次 `head` 必须相同；意见绑定返回的 `head`，不接受调用方指定的目标 commit。

**changed-files。** `xirang workspace changed-files "<change>"` SHALL 返回基线 commit 到 HEAD 的已提交改动路径与当前未提交改动路径的并集（仓库相对路径、去重），只返回路径，不返回 diff 内容；Change 缺少基线时失败并提示先记录基线。

两条命令均支持 `--json`；Git 调用失败按命令错误报告，不伪造结果。

### Section: Edge Cases and Exception Handling

下列情况 SHALL 按所列结果处理；两个命令均只读。

| 情况 | 结果 |
|---|---|
| 在 worktree 方式的源目录对 full-change 运行 review-check | 根目录与基线 `checkoutRoot` 不同，委派错误 |
| 实现 checkout 中除 `.quality.json` 外有未提交文件 | 委派错误，列出这些路径 |
| 提前部分审查的独立检出中 `.quality.json` 有改动 | 委派错误（例外只适用于实现 checkout） |
| `--early-partial` 但 HEAD 不是 detached，或 HEAD 不在实现分支历史上 | 委派错误 |
| Change 不存在、已归档或缺少基线 | 命令失败并说明原因 |
| 非 Git 仓库 | 命令失败，说明本命令需要 Git |
| 基线 commit 因历史改写不可解析 | 委派错误，不以其他 commit 替代 |

### Section: Key Acceptance Cases

以下案例 SHALL 验证错误 checkout、脏工作区与提前部分审查的判定，以及改动路径的范围。

#### Acceptance Case: 实现 checkout 通过

基线 `branchName` 为 `feat-x`、`checkoutRoot` 为 `/repo/.worktrees/feat-x`；在该 worktree 中只有 `.quality.json` 未提交时运行 `review-check feat-x --kind full-change --project-root /repo/.worktrees/feat-x`：通过，返回基线 commit 与当前 HEAD。

#### Acceptance Case: 错误的 projectRoot

同一 Change，从 `/repo` 启动但传入 `--project-root /repo/.worktrees/feat-x`：委派错误，不返回 `head`。

#### Acceptance Case: 提前部分审查的独立检出

实现分支在 C3，主 Agent 在 C1 上以 `git worktree add --detach` 建立检出：`--kind incremental --early-partial` 通过；同一检出不带 `--early-partial` 时因分支不符而失败。

#### Acceptance Case: 改动路径

基线之后提交了 `src/a.ts` 的修改，工作区另有未提交的 `src/b.ts`：`changed-files` 返回 `src/a.ts` 与 `src/b.ts`，不含基线之前已存在且未改动的文件。

#### Acceptance Case: 转移来的实现计入累计审查

源目录有用户确认纳入 Change 的 `carried.ts`。在新 worktree 记录分支、根目录和转移提交前的 HEAD，提交 `carried.ts`，再提交 `later.ts`；工作区干净时，`changed-files` 和 Reviewer 以 `review-check` 返回的基线到 HEAD 的 diff 均包含这两个文件。重跑 baseline 不移动起点，只列出 `later.ts` 不合格。
