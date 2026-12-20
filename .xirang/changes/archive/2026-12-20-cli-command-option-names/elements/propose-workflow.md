---
entity: element-declaration
identity: propose-workflow
kind: element
parent: propose
title: Propose Workflow
definition: Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
---

## MODIFIED Sections

### Section: Propose 使用制品定义先行写作

每个 artifact 写入前，workflow SHALL 读取 resolved definition，按 content boundaries 路由语义，再执行 artifact instruction 与 template。Delta Contracts SHALL 只包含 target-state 的 Sections；示例 SHALL 描述特定条件下的可观察行为，SHALL NOT 规定实现结构、文档排版、说明性措辞、标题顺序或测试拆分，除非该精确表示本身就是可观察契约；完成 artifacts 后 SHALL 使用统一 change compiler 审阅 effective changes。

- **Section operations 通过 diff 审阅**

  - Agent 已完成 delta Contracts、design、结构目标与联合校验
  - SHALL 通过 `expected <name>` 审阅改动索引与计数
  - 非预期 operation SHALL 阻塞 ready-for-apply 并要求修正 source

- **Sections 按影响分析生成**

  - propose 创建 change-local Contracts
  - SHALL 结合已确认意图与完整方案确定实际需要修改的 Element identities
  - SHALL 读取 当前 Semantic Model 中的 Contract 的 exact Section titles 后 author delta

- **Specs boundary 不重复定义**

  - workflow 生成 Contracts
  - SHALL 按需读取共享制品 reference 中的 resolved definition 与 Element-owned Contract delta authoring 指导
  - SHALL NOT 在 workflow template 维护竞争的 behavior boundary

- **示例写行为而非排版**

  - Propose 编写或修改示例
  - 示例 SHALL 描述条件与可观察结果
  - SHALL NOT 把生成文档标题、段落顺序或完整例句当作行为，除非该精确 token 本身是对外协议

### Section: 按复杂度组织交互审阅

创建或复杂修订时，工作流 SHALL 在影响目标的决定已明确后完成适用的完整起草、一致性检查和校验，再集中审阅。用户要求交互时按机制或相关组呈现实际草稿、目标及验证方向，收取反馈后继续，分段讨论仍须完成整单收尾。需要裁决时不猜测。已授权继续实施时披露补充、依据、警告与影响后即交回 Apply，不要求另行接受整单。记录在此期间保持活动。

已有 Change 从 Flow 入口读取 `.xirang/references/propose/revision.md`。目标及后果明确时直接修订，并复核受影响的 Contract、验收、决定、目标与验证方向。普通修订执行 `xirang check "<name>"`。发现关联影响或未解依赖时扩大复核。复杂修订走完整适用流程，不按文件、Element 或 Section 数量分流。

起草指导 SHALL 在征求反馈前检查跨机制风险。审阅中指出保证失守对用户的实际后果，包括已知各组的交互；新发现或实质变化的风险在后续反馈或就绪前提出。设计保留改进与组合验证、实际风险及其应对。中断和部分成功的处置按要求的适用范围表达。

### Section: 影响分析与目标编译

Propose SHALL 随提案和设计分析完整意图，在形成差量前对照方案复核。从各层应承担的持续要求出发，读相关声明、契约与协作关系，包括父级自身承诺；检查现有结构是否足以表达职责，区分受到影响和自身须改的对象。按 [决策记录机制](element:design-record) 编译已确认结构及具体场景。

按 [制品依赖](element:artifact-graph) 写出提案和设计，再统一形成结构与 Contract 的差量。执行 `xirang check "<name>"` 并修正 delta 与 target 两项的全部错误后，根据提案、设计与目标承诺编写 [Tasks](element:tasks-document)，逐份对照 Plan 的定义与模板核实。Design 说明验收标准与必要证据，实施目标保留相应验证方向。

新建和修订期间，已有上下文不足以确定实际目标时 SHALL 通过 `model/expected.md` 按需读取。无需等待任务文件即可理解已形成的目标模型。
