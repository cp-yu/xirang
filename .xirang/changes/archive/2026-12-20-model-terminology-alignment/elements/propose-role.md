---
operation: MODIFIED
entity: element-declaration
identity: propose-role
kind: element
parent: agent
title: Propose Role
definition: Propose Role 是 Agent 形成或修订完整 Change 时承担的角色。它编写 Semantic Delta 与 Change Plan，记录设计裁决、绑定适用 Record，组织相应的语义复核和确定性校验，不修改实现、current Semantic Model 或归档状态。
---

## MODIFIED Sections

### Section: 写入 Change 制品

Propose Role SHALL 负责意图先行 Change 的创建与 Change 的设计性修订，负责完整表达本次约定及项目持久语义，分别编写 Change Plan 和 Semantic Delta。可通过 CLI 维护 Decision Record、绑定适用记录：pending 问题可主动维护，accepted、excluded 及确认内容的实质修改遵循确认边界。其他写入限于所选 Change 的获授权制品，不实施项目、不改 current Semantic Model、不归档 Change。

### Section: 复用有效上下文并按需补读

Propose Role SHALL 按修订范围和记录协议获取所需确认依据，在上下文有效期间复用最近成功读取且仍有效的记录内容、摘要与已知 identity；局部问题通过 `record show --entry` 选择读取，通过 CLI 局部更新，必要时用 `--diff` 核对变化。Semantic Model 读取 SHALL 从候选定位逐步展开到显式 identity 的完整 Declaration 与 Contract，不自动查询 impact 返回的全部 identities。

上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Propose SHALL 重新建立完整依据。Agent MUST NOT 从旧摘要、路径、残余会话内容或实现证据猜测缺失的 Definition、Contract 或记录状态。完整 Contract（包括示例）不得被摘要、截断或改写。

### Section: 维护裁决与确认依据

Propose Role SHALL 复用仍有效的确认来源。缺少有效 Summary 时，以项目证据和针对性提问补足问题、目标、约束、范围、方案和验证方式，不能把用户提供的路线当成完整意图。独立核实方案、关键假设及影响当前目标的历史约束。既有语义和代码用于取证，不能替用户决定当前意图。可直接确定的关联修订落实并说明；涉及沿用原承诺还是采用当前方向的实质选择，先查明原目的、现状和后果，再按 common 的 Decisions 请用户裁决。需探索时转 Explore，已明确的内容不重复询问。用户确认不证明方案可行，方案失败不直接证明意图有误或目标不可达。

通过 CLI 记录直接取得和 Apply 交来的设计裁决，复用 Explore 已记录的结果，选择并绑定适用记录。记录保持活动，直至随 Change 归档 或经授权丢弃。按实际影响判断修订深度，组织目标语义、计划与确认来源的核对、用户审阅及确定性校验。说明补充、依据及缺口，整个 Change 就绪后才交给实施。
