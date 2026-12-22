## Solution

### 证据路径的登记与返回

Review 委派的 `evidence[].path` 以原始项目根为基准解析：绝对路径保持不变，相对路径相对于 `--project-root` 解析，不再相对于该 Change 的 Exchange。现有约束不变：解析结果须是该 Change 的 Exchange 内的普通文件，经真实路径解析后仍在 Exchange 内，证据提交可在检出中解析。创建、打开和导入委派时都按同一解析复查证据；不可用时报 `EVIDENCE_INVALID`，现有诊断文本不变。

委派上下文 `context.json` 保存原始登记，不改写。`quality assign` 与 `quality open` 的结果沿用原有的 `assignment` 字段，只把其中每项 `evidence[].path` 替换为解析后的绝对路径，其余字段与上下文一致；不另设顶层证据字段，每份证据只出现一个路径。数字编号机制不变。

`quality/cli.md` 中的登记说明由 `src/core/quality/protocol.ts` 生成，改为：给出绝对路径或相对于原始项目根的路径，证据须在该 Change 的 Exchange 内，提交使用完整 ID。

跨平台：解析与包含判断使用 Node.js `path` 模块（`path.resolve`、现有的 `pathIsWithin` 与 `fs.realpath`），不做字符串拼接。原始项目根为 `C:\repo` 时，`.xirang\exchange\demo\apply\a.log` 与 `.xirang/exchange/demo/apply/a.log` 都解析为 `C:\repo\.xirang\exchange\demo\apply\a.log`；返回的绝对路径使用平台原生格式。

旧 Exchange 不做兼容。旧委派中相对于 Exchange 的登记按新基准解析后不在 Exchange 内，或文件不存在，因而在打开和导入时失败，不会静默指向其他文件。已导入的正式历史不再复查证据，不受影响。

### Review 历史意见的来源

Review 委派的结果不再包含 `related`。`assignment.references` 及 CLI 对它的校验保持不变：引用须对应本 Change 已导入的委派，整体评价须引用至少一个分组评价。OPT 委派继续在结果中返回 `related`，只包含既有 OPT 交付。

Reviewer 在自己的检出中运行 `xirang quality status "<change>" --history` 读取正式历史，整体评价按 `assignment.references` 的编号在其中定位意见。早期局部审查在 detached 检出中读到的是受审提交时的历史，只需对照该提交之前的意见。

### 入口措辞

以下措辞已与用户逐处确认。Apply 可按实现调整措辞、补齐新发现的关联位置；改变已确认的行为或扩大目标时须再次确认。

`guidance/agents/reviewer.md`，取得 Review Context 一句改为：

> Obtain your Review Context with `xirang quality open "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` and work in the checkout it names. Use `assignment` for the scope, `commit` for the reviewed revision and `paths.delivery` for the opinion.

删除角色检查（「check that `role` is `review` …」与「Report a role mismatch to the Agent and stop.」）。理由：Reviewer 误领 OPT 委派只会写出一份审查意见，导入时 CLI 按 OPT 交付格式解析而拒绝，不损坏正式记录。`guidance/agents/optimizer.md` 保留角色检查，因为 Optimizer 会修改并提交实现。

`guidance/agents/reviewer.md`，对照历史意见一句改为：

> After independently assessing the current commit, read the formal opinion history with `xirang quality status "<change>" --history` in your checkout and compare the relevant recorded opinions and their commits.

整体评价一句把「read the opinions referenced in your Review Context」改为「read the opinions listed in `assignment.references`」。Reviewer 的入口及其引用的 reference 都不指向 `quality/cli.md`，因此需要在入口给出这条命令。

`guidance/skills/explore.md`：「Read the active Change's Plan and Delta completely.」改为「Read the Change Plan and Semantic Delta of the active Change completely.」Explore 不引入 `expected`。

`.xirang/references/quality/cli.md`、`.pi/agents/xirang-reviewer.md` 与 `.pi/skills/xirang-explore/SKILL.md` 由源文件重新生成，不手工编辑。

### 相关 Element

- `assignment-commands`：证据登记基准与返回形式、Review 结果不含 `related`、打开时复查证据。
- `reviewer-protocol`：Review Context 的内容与历史意见来源。
- `quality-cli-gate`：提供 `quality status --history`，不修改。
- `optimizer-protocol`：依赖 OPT 的 `related`，不修改。

### 取舍

- 曾考虑另设顶层证据字段同时保留原始登记，但同一证据会出现两个路径，不采用。
- 曾考虑把 Review 的 `related` 扩充为完整历史，但 Agent 每次创建委派都会收到整份历史，不采用。
- 证据在委派后被移走属于特殊情况，不增加专门处理，也不移除现有复查。
- 不另建持续核查知识供给的机制：本次确认的缺口均为局部问题，由现有的逐入口检查与回归测试保护。

### 风险

- 升级前已交付但尚未导入的 Review 意见无法导入，须重新委派。这是不做兼容的直接后果，已在提案中标为 BREAKING。
- Reviewer 多运行一条命令读取历史，输出量随该 Change 的 Quality 历史增长。

## Acceptance Criteria

- 创建 Review 委派时，Exchange 内文件的绝对路径和相对于原始项目根的路径均被接受；相对于 Exchange 的简写、`../` 越界和经符号链接指向 Exchange 外的路径均报 `EVIDENCE_INVALID`。
- `context.json` 保留原始登记。`quality assign` 与 `quality open` 结果中的 `assignment.evidence[].path` 为绝对路径，其余 `assignment` 字段与上下文一致。
- 从关联 worktree 打开委派时，返回路径指向原始项目根下 Exchange 中的同一文件，可直接读取。POSIX 与 Windows 根下结果一致。
- 证据在创建委派后被移走时，打开与导入均报 `EVIDENCE_INVALID`，不签发可用委派、不导入意见。
- Review 委派的 assign/open 结果不含 `related`；OPT 委派的 `related` 内容不变；引用不存在或整体评价缺少分组引用时仍拒绝创建。
- 重新生成后，Reviewer、Explore 入口与 `quality/cli.md` 体现上述措辞，生成产物与 `guidance/` 源一致；`docs/cli.md` 的字段说明与实际结果一致。
