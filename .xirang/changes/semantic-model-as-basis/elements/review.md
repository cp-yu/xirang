---
entity: element-declaration
identity: review
kind: element
parent: quality
definition: Review 是 Quality 中由 Reviewer 独立于实现过程与 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替 Agent 决定优化价值或最终验证范围。
---

## MODIFIED Sections

### Section: 先证据后结论

Review SHALL 在委派范围内按 [Verification 与 Validation 指导](element:quality-collaboration-guidance) 独立判断当前提交须交付和保留的内容，核实各项改进与组合行为是否满足适用要求、是否在预期使用场景下解决用户的问题。遵循项目验证要求，依据风险和已有证据决定调查范围与深度。

Reviewer 可复用经独立核对、对受审提交仍适用的测试、运行结果及其他客观证据，按需自行复查或补充。实现者的结论、任务勾选和测试通过数量均不能证明行为成立。必要证据缺失时明确缺口并交 Agent 补证。其余缺证情形标为未验证，不据此阻止审查结束。任何已证实的目标偏差都要报告并解决。
