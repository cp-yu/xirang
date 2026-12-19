---
entity: element-declaration
identity: change-sync
kind: capability-specification
parent: change-closure
title: Change Sync
definition: Change Sync 是交付归档内部将四分区 Semantic Delta 应用于正式模型的能力。它编译完整目标、验证并只写实际变化的模型单元，在本次调用内与封存共同回滚；它不提供独立 CLI 入口，也不管理 Quality 记录。
---

## MODIFIED Sections

### Section: Target compiler 清空 Contract 时保留 Element Declaration

当一个 Formal Element 的全部 Sections 均通过 change-local `REMOVED Sections` 被显式删除，且 target 中没有剩余、ADDED 或 MODIFIED Section 时，Target Semantic Model compiler SHALL 只清除该 Element 单元正文中的 Contract，保留同一单元中的 Element Declaration（identity、kind、parent、title、definition 不变）。

对于 contract policy 为 `optional` 的 Element Kind，序列化后 Element 单元 SHALL 只含 Declaration（declaration-only 单元）；对于 contract policy 为 `required` 的 Element Kind，Target Semantic Model validation SHALL 因 `MISSING_REQUIRED_CONTRACT` 失败。

只有 change-local 显式声明 `REMOVED` Element Declaration Entry，且删除后 containment 与 relationships 等依赖校验通过时（Element 的 Contract 随宿主单元一并删除），atomic writer SHALL 才允许删除整个 Element 单元。

- **全部 Sections 被删除（optional kind）**

  - formal Element 的 Kind contract policy 为 `optional`
  - change 对其全部 Sections 声明精确 REMOVED operation
  - target 没有新增或修改 Section
  - compiler SHALL 保留该 Element 的 Declaration 与稳定 identity
  - SHALL 序列化为只含 frontmatter Declaration 的 declaration-only 单元（正文不含 `## Contract`）

- **全部 Sections 被删除（required kind）**

  - formal Element 的 Kind contract policy 为 `required`
  - target 中该 Element 没有任何 Section
  - Target Semantic Model validation SHALL 返回 `MISSING_REQUIRED_CONTRACT` ERROR
  - sync SHALL 失败且不写入该清空后的 target 状态

- **显式删除 Element Declaration 且依赖校验通过**

  - change-local 对某 Element 声明显式 `REMOVED` Element Declaration Entry
  - 删除后无 surviving descendants、relationships 引用该 identity（Contract 随单元一并删除）
  - atomic writer SHALL 删除整个 Element 单元（Declaration 与 Contract 一并移除）

- **显式删除 Element Declaration 但存在未处理依赖**

  - change-local 声明 `REMOVED` Element Declaration Entry 但该 Element 仍有 surviving children 或 relationships
  - validation SHALL 返回全部 unresolved dependencies
  - MUST NOT 级联删除该 Element 单元

- **删除不完整**

  - formal Element 仍有剩余 Section
  - compiler SHALL 保留该 Contract 正文
  - SHALL NOT 因 Section 数量减少而推断 whole-Contract 或 whole-Element removal

- **删除存在未处理依赖**

  - removed element 仍有 surviving descendants、relationships 或其他 references
  - SHALL 返回所有 unresolved dependencies
  - MUST NOT cascade delete

- **严格 removal**

  - removed element 仍有 surviving descendants 或 relationships
  - SHALL 阻止 sync
  - MUST NOT cascade delete

### Section: Business Logic

同步 SHALL 从同一基准快照解析四分区 operation，物化完整目标、构建 identity 索引与差异、联合校验 syntax、identity、contract policy、引用及目标完整性，写入前复核正式模型指纹。只写有差异的单元；不同实体类型的同名 identity 分开路由。未提及的分区不变，无 operation 不写。合法且目标已完全体现在正式模型（包括 REMOVED 已不存在）时无需重写；不能用 identity 相同掩盖内容冲突。

按完整 Section target 与 normalized identity 查找应用 ADDED/MODIFIED/REMOVED，不把冲突 ADDED 当修改；MODIFIED 不保留目标未包含的内容（包括示例）。拒绝 RENAMED，引导移除旧项并新增。按方向和 kind 识别 Relationship，仅允许新增或移除并检查端点。创建 Contract 时保留投影的语言策略、规范标题、identity 与代码记号，不向无关 Section 注入内容。

交付 SHALL 与预览按同一 Markdown 边界识别操作、正文和示例。映射后仅按 Formal 规则检查新增或修改 Section 的完整目标正文；保留原始 Markdown 而非校验提取的文字。交付后回读的 Section 与案例同预览一致。

已初始化且正式模型没有语义内容时，交付 SHALL 以空实体集为基准，对整个 Delta 的应用结果执行完整模型校验。写入前复查基准内容与受管路径安全；只新增安全的空分区目录不使基准过期。通过门禁后按实际目标单元写入，不为保留目录生成 `.gitkeep`；预览和失败的准备不创建正式目录。

重写已有 Element Declaration 或 Element Kind 所在单元时，SHALL 按实体类型与 identity 从正式基准带回已有未知顶层键及值，包含只改 Section 的宿主。Delta 的未知字段不覆盖、删除或添加用户元数据，也不随新增对象写入。语义比较排除这些键，但写前复核仍保护并发修改的原文件。
