---
entity: element-declaration
identity: workspace-commands
operation: MODIFIED
kind: capability-specification
parent: deterministic-operations
title: "Workspace Commands"
definition: "Workspace Commands 是基于 Change 实施基线与当前 Git 状态的只读查询。review-check 与 opt-check 分别生成和核对审查与优化上下文，changed-files 提供改动导航；不记录基线或意见，不评价实施结果。"
---

## MODIFIED Sections

### Section: Scope and Non-goals

workspace SHALL 以本 Change 的 Quality 基线提供只读的 review-check、opt-check 与 changed-files，不改项目、Quality 或 Git，不运行测试，不判断审查范围、授权或证据充分性。

### Section: Business Logic

**审查。** 委派前在实际检出执行 `xirang workspace review-check "<change>" --kind <full-change|incremental> --project-root "<root>"`。仅提前部分审查使用 `--kind incremental --early-partial --goals <goalIds...>`，必须显式提供非空选集。CLI SHALL 校验活动 Change、目录、审查类型和参数组合；从启动目录取得 checkout 根，与传入的绝对根路径按平台规范化后相等，不接受子目录冒充根。Quality 基线须属于该 Change，baseCommit 可解析；git status --porcelain --untracked-files=all 必须为空，仅实施检出可有本 Change 的 .quality.json 未提交。普通检出的分支与根须等于基线 branchName、checkoutRoot；提前部分审查须独立、干净、detached 且 HEAD 从该基线派生，不要求合入实施分支。

任务以受审 HEAD 的 tasks.md 为准，校验整个文件的结构、父子状态和 Skip 自有或继承原因。全部修正及子项均须处置，不按目标关联过滤、不跨分支汇总。完整、常规修正增量和优化后审查要求全部普通目标均 [x] 或合法 [-]；提前部分仅要求选中目标存在且均 [x]，其余可待办。按形成协议无需任务文件的 implementation-first Change 不虚构任务，不能凭空选择目标；需要清单却缺失时失败。不勾选、不代替授权判断。

成功返回 baseCommit、head 和唯一可传递的 Review Context（change、baseCommit、commit 即 head、实际绝对 projectRoot、reviewKind、earlyPartial 与适用 goals）。不接受调用方指定首次目标提交，不使用 token。凭上下文复查时重新求取并逐项核对，含同一 HEAD。quality review 在指定受审根内部复用该检查，并与写入目标的 Change、仓库和实施基线相核。追加原始意见还要求写入工作树的实际根目录与当前分支匹配基线记录的实施根目录与分支，不要求不同检出具备逐字相同的意见历史。

**优化。** workspace opt-check 接受主 Agent 选择的 reviewedCommit，在基线实施 checkout 校验活动 Change、绝对根、分支、基线、同样的干净要求、指定提交的完整审查 PASS 及 HEAD 的优化起点关联；返回 Opt Context（change、projectRoot、baseCommit 为实施前基线、reviewedCommit 为所选完整审查提交、commit 为实际起点）。受托方在该检出持此上下文独立复核同一组条件。首次为所选通过提交或其有效措辞澄清，后续按已交付状态承接；不预填 resultCommit。

**改动路径。** `xirang workspace changed-files "<change>"` SHALL 返回基线 commit 到 HEAD 的已提交改动路径与当前未提交改动路径的并集（仓库相对路径、去重），只返回路径，不返回 diff 内容；Change 缺少基线时失败并提示先记录基线。

上述命令均支持 `--json`；Git 调用失败按命令错误报告，不伪造结果。

### Section: Edge Cases and Exception Handling

下列情况 SHALL 按所列结果处理；三个命令均只读。

| 情况 | 结果 |
|---|---|
| 在 worktree 方式的源目录对 full-change 运行 review-check | 根目录与基线 `checkoutRoot` 不同，委派错误 |
| 实现 checkout 中除 `.quality.json` 外有未提交文件 | 委派错误，列出这些路径 |
| 提前部分审查的独立检出中 `.quality.json` 有改动 | 委派错误（例外只适用于实现 checkout） |
| `--early-partial` 但 HEAD 不是 detached，或 HEAD 未从基线派生 | 委派错误 |
| Change 不存在、已归档或缺少基线 | 命令失败并说明原因 |
| 任务、选集、上下文不符或复查时 HEAD 改变 | 定位字段或具体任务，检查失败，不签发有效委派结果 |
| 非 Git 仓库 | 命令失败，说明本命令需要 Git |
| 基线 commit 因历史改写不可解析 | 委派错误，不以其他 commit 替代 |

### Section: Key Acceptance Cases

以下案例 SHALL 验证错误 checkout、脏工作区与提前部分审查的判定，以及改动路径的范围。

#### Acceptance Case: 实现 checkout 通过

基线 `branchName` 为 `feat-x`、`checkoutRoot` 为 `/repo/.worktrees/feat-x`；在该 worktree 中只有 `.quality.json` 未提交时运行 `review-check feat-x --kind full-change --project-root /repo/.worktrees/feat-x`：通过，返回基线 commit 与当前 HEAD。

#### Acceptance Case: 错误的 projectRoot

同一 Change，从 `/repo` 启动但传入 `--project-root /repo/.worktrees/feat-x`：委派错误，不返回 `head`。

#### Acceptance Case: 提前审查选集

G1、G2 [x]，G3 [ ]，G4 合法 [-]，全部修正已处置。独立 detached 检出通过 --kind incremental --early-partial --goals G1 G2，选 G3、G4 或不存在的目标失败；只要 G3 待办，普通送审也不通过。

#### Acceptance Case: 改动路径

基线之后提交了 `src/a.ts` 的修改，工作区另有未提交的 `src/b.ts`：`changed-files` 返回 `src/a.ts` 与 `src/b.ts`，不含基线之前已存在且未改动的文件。

#### Acceptance Case: 转移来的实现计入累计审查

源目录有用户确认纳入 Change 的 `carried.ts`。在新 worktree 记录分支、根目录和转移提交前的 HEAD，提交 `carried.ts`，再提交 `later.ts`；工作区干净时，`changed-files` 和 Reviewer 以 `review-check` 返回的基线到 HEAD 的 diff 均包含这两个文件。重跑 baseline 不移动起点，只列出 `later.ts` 不合格。

#### Acceptance Case: 修正不可遗漏

3/3 Goals 完成且修复已通过针对复审，R1“修复直接送审时遗漏的检查”或其子项仍待办时，完整送审和只选 G1、G2 均失败并定位缺口；核实、更新、提交并重新检查才可委派。

#### Acceptance Case: 分支隔离

A 派生 B1、B2，均未合入。B1 的 G1 已完成且无待办修正。B2 失败使集成分支在委派前或审查中出现 R1 [ ]，不影响 B1 的委派、复核或写入；含该 R1 的提交不能送审。

#### Acceptance Case: 平台与优化

Windows 盘符路径与 POSIX 原生绝对路径均按实际根比较，错误 worktree 失败。实施基线 A，完整通过 B，合法澄清 C，opt-check 分别返回 A、B、C；换到 D 后用原上下文检查失败。
