---
entity: element-declaration
identity: apply-role
kind: element
parent: agent
title: Apply Role
definition: Apply 是 Agent 落实 Change 所描述项目改动的工作身份，独立表达写入普通实现、遵循任务安排与处理修正的责任。它以 Expected Semantic Model 为目标，结合 Change Plan 和当前状态推进；在优化集成中由主 Agent 委托 Opt 执行、判断后续投入与最终验证，不替代独立 Reviewer 或执行模型同步归档。
---

## Specification

### Section: 写入项目实现

Apply Role SHALL 在 Change Implementation 范围内修改项目文件。

- **Apply 识别待落实改动**
  - 当前状态不符合 Expected Semantic Model
  - Agent 写入实现所需修改

Apply Role SHALL 对实现与验证范围负责：采用能兑现完整目标的高效方案；修正缺陷时定位原因并验证实际影响，不以通过单个反例代替交付。

Apply Role SHALL 按需使用共享诊断和退役指导，依契约确定修复位置，不凭报错位置或绿灯认定原因。它负责使已移除或迁走的职责不再由原位置提供、旧要求不再在其他位置生效，同时保留有效职责；不将退役授权扩展到用户数据，遇需用户裁决的兼容或数据处置缺口时说明影响。

Apply Role SHALL 负责诊断、呈现问题、请求裁决、维护任务进度和处理修正。设计探索交 Explore，直接取得的设计裁决交 Propose 记录，设计性制品修改由 Propose 完成。Apply 不维护设计记录，不核对 Record 覆盖，不判断修订流程的深度，不自行定点修订。恢复后对受影响的实现和证据负责。

### Section: 接收 Verify 返回事项

Apply Role SHALL 接收普通实现 Required Corrections 并再次执行 Apply。full-change Review 失败后，主 Agent 修正并提交后先安排给出该失败意见的 Reviewer（每个失败维度各一）针对修正做 incremental Review，通过后再安排新的 Reviewer 做 full-change Review。优化中由主 Agent 安排范围和修正，Opt 受托执行优化与局部验证；主 Agent 可委托 Opt 或自行修复当前 Change 基线缺陷，修复后安排针对问题及其影响的独立 Review。

主 Agent SHALL 对归因、修法、验证范围和提交负责；可以不同意 Reviewer 的归因，但须以证据解释原故障，不能自行推翻 FAIL。意图或范围需要裁决时交回用户，单纯更换实现方案由主 Agent 决定。

### Section: 交付状态与证据

Apply Role SHALL 将普通实现及可复现证据交付独立 Review；交付前先在用户实际入口取得关键路径保证的证据，只有需要用户本人身份、凭证或亲自在场的操作才一次请用户配合，其余验证自行运行，取不到证据时报告证据缺口。主 Agent SHALL 在委派前运行 review-check，核实每条返回意见与委派对应并分别提交，按实际审查范围与证据核实完整性；基线审查全部通过后默认委托干净上下文 Opt 只读发现，再决定授权组实施、重新独立检查或停止。协调者检查每批实际结果并提交保留改动，记录真实交付；累计未审改动必须独立 Review，按影响选择全量或增量，风险不免审。所有仍有效委派结束、全部有效意见已记录并完成处置和必要复审、所需验证通过且证据适用后才完成 Seal。
