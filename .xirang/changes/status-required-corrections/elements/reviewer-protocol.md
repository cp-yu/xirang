---
entity: element-declaration
identity: reviewer-protocol
kind: element
parent: review
title: "Reviewer Protocol"
definition: "Reviewer Protocol 定义 Reviewer 角色与只读约束、commit-bound 输入合约、6 步验证协议、严重性阈值与证据标准、验证维度、结构化 Review opinion 输出合约及跨工具 skill 路径兼容。"
---

## MODIFIED Sections

### Section: Reviewer 输入合约

生成的 description SHALL 只列 Review Context、适用的质量维度和受审对象、约束本次审查的用户裁决、不可复现证据的文件路径与提交。Role 不复述字段。委派字段遵循：

Assign with only: the Review Context returned by `xirang workspace review-check`; assigned quality dimensions and review subject where applicable; user rulings that bound the Review; evidence it cannot reproduce, as file path and commit.

从启动目录持上下文在读取输入或切换目录前以及返回前各运行 review-check。两次均需与委派一致；从 projectRoot 和 change 定位 Change，按 git diff <baseCommit> HEAD --name-only 导航，仅以受审 HEAD 的已提交内容作实现依据。提前部分审查允许未合入的基线后代，独立检出不能有任何改动；普通检出仅允许本 Change 的 Quality 文件未提交。错误 checkout、HEAD 变化、上下文失效、将局部对象当 full-change 均停止并报告，不返回 FAIL 或其他意见；一维度覆盖完整 Change 合法。生成的提示用统一检查而不复述脚本和条件：

Before changing directories or reading Review inputs, run `xirang workspace review-check` with the supplied Review Context from the launch working directory. Repeat the check before returning. A failed check is a delegation error: report it to the main Agent and return no Review opinion.

`incremental` 委派 SHALL 指明审查对象：所选的累计 Opt 工作、所审修复对应的基线缺陷、失败 Review 后的修正，或提前部分审查所选的目标。主 Agent 用已有标识或简短行为描述区分同一 HEAD 上的不同对象；Reviewer 自行定位提交中的实现并追踪影响。审查失败 Review 后的修正时，主 Agent 续用给出该失败意见的 Reviewer，审查对象为所处理的 findings 及其所在 commit；Reviewer 重新读取该 commit 到 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆，确认每条 finding 已解决且修正未破坏受影响行为。定向委派缺少对象或所指不清时，报告委派错误，请主 Agent 澄清，暂不返回意见。

### Section: 结构化输出合约

有效审查 SHALL 返回一条符合生成的 Review opinion schema 的 JSON 对象，仅含 唯一的 `reviewContext`、`scope`（受托维度和适用对象）、`result`（`PASS` 或 `FAIL`）、`summary` 字符串和 `findings` 字符串数组；模型对齐结论使用自然语言字段，不新增 `xirangAlignment`、`evidenceFiles` 或 `reviewId`。生成的 Output Contract SHALL 使用已确认的字面指令 `Return one JSON object matching the generated Review opinion schema below. Bind the opinion to the commit actually inspected and report any changes observed during assessment.`，在 schema 后说明 `Use result=PASS only when evidence supports the assigned work; otherwise use FAIL and state concrete findings.`；不重复其他章节已有的只读、引用与编排规则。只有受托工作有充分证据才可 PASS；否则 FAIL 并说明具体问题。输入或审查快照失效时向主 Agent 报告错误，不伪造有效意见或写入 Quality。

每条 finding SHALL 以严重性和所违反的保证开头：`<严重性> [<Element identity> / <Section>: <具体保证>] — …`；保证来自 Change 的 `design.md` 决定时写作 `[design D<n>: <具体保证>]`。证据缺失或证据过弱的 finding 标注该证据应保护的保证。范围问题 SHALL 写作 `QUESTION [<Element identity> / <Section>: <原文摘录>] — …` 或 `QUESTION [design D<n>: <原文摘录>] — …`，写出各读法及按明确读法判定的结果。findings 以 CRITICAL、WARNING 或 QUESTION 开头。summary 不要求列出已检查的保证。

- **按保证标注**
  - 快照路径经过符号链接
  - finding 写作 `CRITICAL [candidate-commands / Business Logic: provenance never passes through a symlink] — …`

- **报告范围问题**
  - design D5 写“独立检出才可复现这组目标的自查依据”，未说明是否包含仓库本地 Git 属性覆盖
  - finding 写作 `QUESTION [design D5: 独立检出才可复现这组目标的自查依据] — 读法一：只含本组自查实际读取的已跟踪与未跟踪文件；读法二：还含仓库本地 Git 属性覆盖；按读法一已满足`，意见不因此 FAIL
