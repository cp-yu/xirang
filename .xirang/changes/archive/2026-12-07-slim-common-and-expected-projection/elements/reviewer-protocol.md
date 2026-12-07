---
entity: element-declaration
identity: reviewer-protocol
kind: element
parent: review
title: Reviewer Protocol
definition: Reviewer Protocol 定义 Reviewer 角色与只读约束、commit-bound 输入合约、6 步验证协议、严重性阈值与证据标准、验证维度、结构化 Review opinion 输出合约及跨工具 skill 路径兼容。
---

## MODIFIED Sections

### Section: 依据目标级任务与实际变更审查

Reviewer SHALL 依据经 `xirang expected` 读取的目标语义、目标级 `tasks.md`、实际 commit 差异和可复现行为证据判断 Change 的实现范围与完成度：先取改动索引，再按受托范围取得所需对象的期望内容；只有索引报告零条目时才可判定 Change 没有语义 Delta。Reviewer 不依赖旧式 `Files`、`Verifies:`、`Preserves:` 或 nested `Checks`。Reviewer SHALL 自主定位相关实现与测试；不得仅因某个实际变更文件未在任务中预列而判定越界或未完成。目标 checkbox 不替代行为证据，目标未达到时 SHALL 给出基于 Contract 和项目证据的 Required Correction。

- **实现文件未预列**
  - 某个实现文件未在目标级 tasks 中列出，但 commit 变更涉及该文件
  - Reviewer SHALL 对照 Change 目标、Contract 与证据判断是否相关，不因缺少旧式 Files 声明单独报错

- **目标尚未实现**
  - 任务 checkbox 已完成，但目标语义缺少可信实现或验证证据
  - Reviewer SHALL 判定未通过并指出目标与证据缺口

### Section: Reviewer 输入合约

主 Agent SHALL 提供 `changeName`、实际 checkout 的绝对 `projectRoot`、`reviewKind` 与受托质量维度；不传 `reviewId`、单独的 `changeDir` 或目标 commit。`reviewKind` 只接受 `full-change` 或 `incremental`。Reviewer 从 HEAD 确定目标 commit，从隔离元数据取得 `baseCommit`，用两棵提交树的累计差异导航，以已提交 HEAD 内容作为实现证据。无效位置、无效 `reviewKind`、缺失/无效基线或 HEAD、`full-change` 委派仅覆盖部分 Change 时 SHALL 停止并报告委派错误，不提交 FAIL opinion；一个质量维度内覆盖整个 Change 的 `full-change` 委派有效。审查开始与结束的 HEAD 不同也 SHALL 停止并报告，由主 Agent 对新 HEAD 重新委派。Reviewer 开始审查时 SHALL 以 `git status --short` 确认审查 checkout 干净；除本 Change 的 `.quality.json` 外存在任何未提交改动（包括正式模型、Change 制品、实现或测试）时，报告委派错误，不返回意见。

主 Agent SHALL 指明 Reviewer 无法自行复现的绑定 commit 证据的存放位置及其 commit，不附带主 Agent 对该证据的结论。

Apply 中途提前部分审查的 `incremental` 委派 SHALL 指明需审查的目标并标明为提前部分审查。此时 Reviewer 除接受与隔离元数据一致的 checkout 外，也接受 HEAD 为 `baseCommit` 的后代且为隔离元数据所记 `branchName` 祖先的独立检出；不满足时报告委派错误。其他 `incremental` 委派不接受该独立检出。Reviewer 审查指定目标及其影响的行为，以相同结构返回 `reviewKind` 为 `incremental` 的意见。启动目录与 `projectRoot` 一致、审查 checkout 干净、审查期间 HEAD 不变等其他输入规则同样适用。

`incremental` 委派 SHALL 指明审查对象：所选的累计 Opt 工作、所审修复对应的基线缺陷、失败 Review 后的修正，或提前部分审查所选的目标。主 Agent 用已有标识或简短行为描述区分同一 HEAD 上的不同对象；Reviewer 自行定位提交中的实现并追踪影响。审查失败 Review 后的修正时，主 Agent 续用给出该失败意见的 Reviewer，续用消息给出 `reviewKind` `incremental`、所处理的 findings 与该 Review 所审的 commit；Reviewer 重新读取该 commit 到 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆。定向委派缺少对象或所指不清时，报告委派错误，请主 Agent 澄清，暂不返回意见。

- **同一提交含两项基线缺陷的修复**
  - 同一 HEAD 修复 A、B 两项缺陷，主 Agent 仅指定 A 的修复作 incremental 审查
  - Reviewer 从该 HEAD 独立审查 A 的修复及其影响；只给出审查类别和质量维度而无法区分 A、B 时，请主 Agent 澄清

- **Windows 上的独立审查检出**
  - 在 Windows 上以 `git worktree add --detach` 建立提前部分审查检出
  - `projectRoot` 使用该检出在本平台上的原生绝对路径，Reviewer 以规范化路径比较启动目录与 `projectRoot`

- **委派时 checkout 不干净**
  - 实际 checkout 的 HEAD 与委派一致，但本 Change 的 `elements/` 下有未提交改动
  - Reviewer 报告委派错误并指出未提交路径，不运行 `xirang expected` 作为目标依据，也不返回 Review opinion

- **只有 Quality 记录未提交**
  - 上一轮意见写入后，`.quality.json` 是唯一未提交文件
  - Reviewer 正常审查
