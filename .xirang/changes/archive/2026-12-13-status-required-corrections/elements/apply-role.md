---
entity: element-declaration
identity: apply-role
kind: element
parent: agent
title: "Apply Role"
definition: "Apply 是 Agent 落实 Change 所描述项目改动的工作身份，独立表达写入普通实现、遵循任务安排与处理修正的责任。它以 Expected Semantic Model 为目标，结合 Change Plan 和当前状态推进；在优化集成中由主 Agent 委托 Opt 执行、判断后续投入与最终验证，不替代独立 Reviewer 或执行模型同步归档。"
---

## MODIFIED Sections

### Section: 交付状态与证据

Apply Role SHALL 将普通实现及可复现证据交付独立 Review；交付前先在用户实际入口取得关键路径保证的证据，只有需要用户本人身份、凭证或亲自在场的操作才一次请用户配合，其余验证自行运行，取不到证据时报告证据缺口。主 Agent SHALL 在委派前运行 review-check，核实每条返回意见与委派对应并分别提交，按实际审查范围与证据核实完整性；基线审查全部通过后默认委托干净上下文 Opt 只读发现，再决定授权组实施、重新独立检查或停止。协调者检查每批实际结果并提交保留改动，记录真实交付；累计未审改动必须独立 Review，按影响选择全量或增量，风险不免审。所有仍有效委派结束、全部有效意见已记录并完成处置和必要复审、所需验证通过且证据适用后才完成 Seal。
