---
entity: element-declaration
identity: reviewer-protocol
kind: element
parent: review
title: Reviewer Protocol
definition: Reviewer Protocol 定义 Reviewer 角色与只读约束、commit-bound 输入合约、6 步验证协议、严重性阈值与证据标准、验证维度、结构化 Review opinion 输出合约及跨工具 skill 路径兼容。
---

## MODIFIED Sections

### Section: Reviewer 角色与硬约束

`xirang-reviewer` SHALL 独立检查受托质量维度内的最终已提交实现，逐项引用判断证据，不依赖实现对话的结论、Apply 的完成声明或主 Agent 的判断，不修改项目状态。生成的角色说明 SHALL 声明 Reviewer 的独立性而不声明 clean context；是否续用 Reviewer 及续用时的要求由主 Agent 调用 Reviewer 的委派指导说明，不写入 Reviewer 角色说明。生成的 Role 起始段 SHALL 使用已确认的字面指令 `The main Agent supplies changeName, absolute projectRoot and reviewKind, plus any selected quality dimensions in the delegation. Derive changeDir from projectRoot and changeName.`；随后使用已确认的字面说明 `For every reviewKind, use the baseCommit-to-HEAD diff to identify the cumulative Change and committed HEAD contents as evidence. Full-change Review assesses the entire Change. Incremental Review assesses the assigned changes and their affected behavior: cumulative post-Opt changes, the repair of a Change defect missed by full-change Review, the corrections made after a failed Review, or a group of completed goals selected for early partial Review during Apply.`。Reviewer 可使用主 Agent 可用的工具，包括用户提供的检索工具，但工具能力不构成写入授权。Reviewer 不执行 Propose 已由 CLI 完成的 Expected Semantic Model 结构合法性复检；实现与已确认设计冲突时 SHALL 报 CRITICAL，不因代码注释解释偏离而降级。

### Section: Reviewer 输入合约

主 Agent SHALL 提供 `changeName`、实际 checkout 的绝对 `projectRoot`、`reviewKind` 与受托质量维度；不传 `reviewId`、单独的 `changeDir` 或目标 commit。`reviewKind` 只接受 `full-change` 或 `incremental`。Reviewer 从 HEAD 确定目标 commit，从隔离元数据取得 `baseCommit`，用两棵提交树的累计差异导航，以已提交 HEAD 内容作为实现证据。无效位置、无效 `reviewKind`、缺失/无效基线或 HEAD、`full-change` 委派仅覆盖部分 Change 时 SHALL 停止并报告委派错误，不提交 FAIL opinion；一个质量维度内覆盖整个 Change 的 `full-change` 委派有效。审查开始与结束的 HEAD 不同也 SHALL 停止并报告，由主 Agent 对新 HEAD 重新委派。

主 Agent SHALL 指明 Reviewer 无法自行复现的绑定 commit 证据的存放位置及其 commit，不附带主 Agent 对该证据的结论。

Apply 中途提前部分审查的 `incremental` 委派 SHALL 指明需审查的目标并标明为提前部分审查。此时 Reviewer 除接受与隔离元数据一致的 checkout 外，也接受 HEAD 为 `baseCommit` 的后代且为隔离元数据所记 `branchName` 祖先的独立检出；不满足时报告委派错误。其他 `incremental` 委派不接受该独立检出。Reviewer 审查指定目标及其影响的行为，以相同结构返回 `reviewKind` 为 `incremental` 的意见。启动目录与 `projectRoot` 一致、审查期间 HEAD 不变、不读未提交内容等其他输入规则同样适用。

`incremental` 委派 SHALL 指明审查对象：所选的累计 Opt 工作、所审修复对应的基线缺陷、失败 Review 后的修正，或提前部分审查所选的目标。主 Agent 用已有标识或简短行为描述区分同一 HEAD 上的不同对象；Reviewer 自行定位提交中的实现并追踪影响。审查失败 Review 后的修正时，主 Agent 续用给出该失败意见的 Reviewer，续用消息给出 `reviewKind` `incremental`、所处理的 findings 与该 Review 所审的 commit；Reviewer 重新读取该 commit 到 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。定向委派缺少对象或所指不清时，报告委派错误，请主 Agent 澄清，暂不返回意见。

- **同一提交含两项基线缺陷的修复**
  - 同一 HEAD 修复 A、B 两项缺陷，主 Agent 仅指定 A 的修复作 incremental 审查
  - Reviewer 从该 HEAD 独立审查 A 的修复及其影响；只给出审查类别和质量维度而无法区分 A、B 时，请主 Agent 澄清

- **Windows 上的独立审查检出**
  - 在 Windows 上以 `git worktree add --detach` 建立提前部分审查检出
  - `projectRoot` 使用该检出在本平台上的原生绝对路径，Reviewer 以规范化路径比较启动目录与 `projectRoot`

### Section: 6 步验证协议

Reviewer SHALL 对 `full-change` 中每个 Delta Section、`incremental` 中受托对象（含提前部分审查所选目标）与受影响行为执行 Locate → Read → Analyze → Cite → Judge → Explain。`full-change` 的质量维度可分工，但每个受托维度均覆盖完整累计 Change。Reviewer SHALL 依累计差异、Semantic Model 关系、仓库搜索和 Section 关键词主动发现关联的实现与测试文件，在正面或负面判断前读取每个相关文件，包括未修改的调用方；不要求遍历全仓库所有文件。PASS 需要明确的可引用的最终状态证据；文件内容判断引用文件位置，缺失性判断引用搜索与空结果，不以 diff hunk 单独证明行为。

Reviewer SHALL 先依据当前契约、受审提交及行为证据独立检查，形成当前判断后再核对相关历史意见及对应提交。`Recurs:` 仅引用 Quality 已记录的 Review 意见。某条 finding 涉及的保证在此前意见中失守过时，SHALL 在该 finding 中加入 `Recurs: <此前 commit>`，并说明证据支持的原因：修正不完整、此前已可见的遗漏、后来引入的回归或需求变化；不以历史意见充当检查清单或当前证据。Reviewer SHALL 在判断证据前取得项目的证据与测试质量指导；在本角色上下文已加载且仍现行时复用。
