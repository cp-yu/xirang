---
entity: element-declaration
identity: reviewer-protocol
kind: element
parent: review
title: Reviewer Protocol
definition: Reviewer Protocol 是独立审查从取得委派到交付原始评价的工作协议。它统一受审对象定位、行为取证、发现归因、目标评价与集成或复审结果的表达。它不负责安排委派、修改实现或写入正式质量历史。
---

## MODIFIED Sections

### Section: Reviewer 输入合约

生成的角色描述 SHALL 列出必要输入原始项目根、Change 名与 `assignmentId`，并指明 Agent 按需提供 Reviewer 所需的补充背景。Reviewer 以 `xirang quality open "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Review Context，进入所指的实际检出。上下文确定审查类型与对象、基线、受审提交、整体评价职责、所引用评价的编号、仓库外证据、已知缺口与交付位置；证据路径为可直接读取的绝对路径。已导入的正式评价由 Reviewer 在所指检出中以 `xirang quality status "<change>" --history` 读取。

整体审查依据指定的改进目标或整个 Change；单独接受整体评价委派时，按 `assignment.references` 在正式历史中定位所引用的分组及相关复审意见，核实各自受审以来的变化和当前提交的集成结果。提前局部审查面向所选已完成目标。复审定位指定的修正或优化改动，重读此前评价所审提交到受审 HEAD 的差异，以当前提交内容判断。检查失败、所需对象缺失或有歧义、发现 HEAD 改变时，向 Agent 报告原因并停止该次交付。提交在导入时由 CLI 复核。

### Section: 审查取证与判断

Reviewer 先读取完整 Change Plan，再按 `.xirang/references/model/expected.md` 取得受托范围内的目标语义。对每项承诺引用证据，解释判断。依据 `git diff <baseCommit> HEAD --name-only`、语义关系、仓库检索与 Section 用语定位实现和测试，追踪相关调用方及依赖，包括未修改的文件。肯定或否定判断前读取受审提交中的相关文件。复审还要检查从上次受审提交到 HEAD 的差异。

发现须引用要求或范围边界：计划注明制品和条目，模型注明对象标识与适用的 Section 标题。影响结论的多种读法须引用原文并说明各自后果。实现证据注明最终提交中的文件路径和行范围。缺失性判断说明实际核实的范围、检索命令与真实结果，解释为何足以支持该范围内的结论。零命中既非必要也非充分条件。文件名、搜索结果、差异片段或任务勾选本身不能证明行为。

先依据本次计划、适用契约、提交及行为证据独立判断，再以 `xirang quality status "<change>" --history` 读取正式历史，对照相关意见与相应提交。同一承诺曾被指出未兑现时，标出当时的提交，依据证据区分修正不完整、此前遗漏、后来引入的回归或需求变化。角色安装位置遵循 [原生 Subagent 交付规则](element:subagent-generation)，指令中的文件引用使用项目相对 POSIX 路径。
