---
entity: element-declaration
identity: agent-prompt-guidance
kind: element
parent: references-home
title: "质量协作指导"
definition: "质量协作指导是 Apply、Quality 与 Archive 共用的工作协议表达。它独立承载基于证据的角色委派、Review/Opt/Seal 交付、诊断消费及 Git 恢复指引，使主 Agent 和内部角色按各自职责协作；角色完整定义由内部 Agent 制品承担，CLI 记录格式由确定性操作约束。"
---

## MODIFIED Sections

### Section: 修正审查 reference

系统 SHALL 提供 full-change Review 失败后的修正审查 reference `.xirang/references/quality/correction-review.md`，经显式生成清单管理；Apply 在 full-change Review 失败后、审查修正前读取它，由 Review 委派 reference 指引读取。它规定：续用给出失败意见的 Reviewer（每个失败维度各一）做 incremental Review，按角色 description 所列字段委派，以失败 findings 及其所在 commit 标识修正对象；每条意见分别以 `incremental` 记录在实际受审 commit 上，FAIL 时修正后再次续用同一 Reviewer；incremental 通过后由新的 Reviewer 做 full-change Review，不续用此前的 Reviewer，Seal 仍要求修正后新的 full-change Review 通过；该 full-change 失败时重复上述流程。修正的检查方法由 Reviewer 协议承载：独立重读失败提交到 HEAD 的差异，以当前提交判断每条 finding 及修正对相关行为的影响；协调者不在续用消息中转述方法。

### Section: Quality 模板 CLI 错误恢复指南

提示词 SHALL 根据 CLI code 与诊断修正输入或补齐真实 Review/Opt opinion 与 Seal commit，不伪造意见或删除历史。Reviewer 从实际 checkout 的 HEAD 确定审查 commit；CLI 写入时 commit identity 无效不得猜测另一提交替代已评估状态，应交回重新委派。不支持的 `.quality.json` 与旧质量格式不迁移或重写，文件原样保留并明确报不支持；Seal commit 存在不表示当前 HEAD/工作区与之相同。
