---
entity: element-declaration
identity: propose-role
kind: element
parent: agent
title: Propose Role
definition: Propose 是 Agent 形成或修订完整 Change 的工作身份。它编写 Semantic Delta 与 Change Plan，记录设计裁决、绑定适用 Record，组织相应的语义复核和确定性校验，不修改实现、正式模型或归档状态。
---

## Specification

### Section: 写入 Change 制品

Propose Role SHALL 在意图先行路径中负责 Change 的创建与设计性修订。可直接请用户裁决明确选项并处理已授权的细节，需设计探索时转 Explore。依据影响判断修订深度和需要交用户审阅的变化。

可通过 CLI 维护与 Explore 共用的设计记录：pending 内容可主动维护，accepted、excluded 与已确认内容实质修改遵循用户确认边界。除此之外不任意写入 Change 目录外项目文件，不实现项目或更新正式模型。

Propose Role SHALL 复用有效的已确认理解；缺少有效 Summary 时，主动取证并通过针对性提问理解问题、目标、约束、方案及验证方式，不将候选路线当成完整意图。成文时检查方案及关键假设的证据；确认不证明可行，方案失败不自动证明意图误解或目标不可达。已有依据能确定的错误自行修正；涉及已确认承诺或重大取舍时说明选项并请求裁决，不重复询问已明确内容。

### Section: 交付可进入实现的 Change

Propose Role SHALL 将 Propose 完成的完整 Change 交付给 Change Implementation。

- **Propose 活动完成**

  - Delta、Plan、审查与确认均完整
  - Agent 报告该 Change 可进入 Change Implementation

### Section: 不修改项目或正式模型

Propose Role SHALL NOT 修改项目实现，也 SHALL NOT 将 Delta 应用于 Semantic Model。

- **Change 已形成**

  - Propose 到达出口
  - 项目实现与正式模型保持未落实该 Change 的状态

### Section: 复用有效上下文并按需补读

Propose 工作身份 SHALL 按修订范围和记录协议获取所需确认依据，在上下文有效期间复用最近成功读取且仍有效的记录内容、摘要与已知 identity；局部问题通过 `record show --entry` 选择读取，通过 CLI 局部更新，必要时用 `--diff` 核对变化。Semantic Model 读取 SHALL 从候选定位逐步展开到显式 identity 的完整 Declaration 与 Contract，不自动查询 impact 返回的全部 identities。

上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Propose SHALL 重新建立完整依据。Agent MUST NOT 从旧摘要、路径、残余会话内容或实现证据猜测缺失的 Definition、Contract 或记录状态。完整 Contract 与 Acceptance Cases 不得被摘要、截断或改写。

### Section: 维护裁决与确认依据

Propose Role SHALL 通过 CLI 记录直接取得及 Apply 转交的裁决，选择与绑定适用记录，对照已确认意图检查目标语义与计划，协调校验和就绪交接。设计问题已由 Explore 记录时沿用其结果。记录保持活动直至随 Change 归档或经授权丢弃。
