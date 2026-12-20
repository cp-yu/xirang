---
entity: element-declaration
identity: change-sync
kind: capability-specification
parent: change-closure
title: Change Sync
definition: Change Sync 是交付归档内部将三分区 Semantic Delta 应用于 current Semantic Model 的能力。它编译完整目标、验证并只写实际变化的模型单元，在本次调用内与封存共同回滚；它不提供独立 CLI 入口，也不管理 Quality 记录。
---

## Contract

### Section: Target compiler 清空 Contract 时保留 Element Declaration

当一个 当前 Semantic Model 中的 Element 的全部 Sections 均通过 change-local `REMOVED Sections` 被显式删除，且 target 中没有剩余、ADDED 或 MODIFIED Section 时，Target Semantic Model compiler SHALL 只清除该 Element 单元正文中的 Contract，保留同一单元中的 Element Declaration（identity、kind、parent、title、definition 不变）。

对于 contract policy 为 `optional` 的 Element Kind，序列化后 Element 单元 SHALL 只含 Declaration（declaration-only 单元）；对于 contract policy 为 `required` 的 Element Kind，Target Semantic Model validation SHALL 因 `ELEMENT_CONTRACT_MISSING` 失败。

只有 change-local 显式声明 `REMOVED` Element Declaration Entry，且删除后 containment 与 relationships 等依赖校验通过时（Element 的 Contract 随宿主单元一并删除），atomic writer SHALL 才允许删除整个 Element 单元。

- **全部 Sections 被删除（optional kind）**

  - 当前 Semantic Model 中的 Element 的 Kind contract policy 为 `optional`
  - change 对其全部 Sections 声明精确 REMOVED operation
  - target 没有新增或修改 Section
  - compiler SHALL 保留该 Element 的 Declaration 与稳定 identity
  - SHALL 序列化为只含 frontmatter Declaration 的 declaration-only 单元（正文不含 `## Contract`）

- **全部 Sections 被删除（required kind）**

  - 当前 Semantic Model 中的 Element 的 Kind contract policy 为 `required`
  - target 中该 Element 没有任何 Section
  - Target Semantic Model validation SHALL 返回 `ELEMENT_CONTRACT_MISSING` error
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

  - 当前 Semantic Model 中的 Element 仍有剩余 Section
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

### Section: Scope and Non-goals

同步 SHALL 仅作为交付归档的内部操作，不单独选择 Change，不提供独立命令；不执行测试、不改绑测试或 Review、不改写 Quality 记录。

### Section: Business Logic

同步 SHALL 从同一基准快照解析三分区 operation，物化完整目标、构建 identity 索引与差异、联合校验 syntax、identity、contract policy、引用及目标完整性，写入前复核 current Semantic Model 指纹。只写有差异的单元；不同实体类型的同名 identity 分开路由。未提及的分区不变，无 operation 不写。合法且目标已完全体现在 current Semantic Model（包括 REMOVED 已不存在）时无需重写；不能用 identity 相同掩盖内容冲突。

按完整 Section target 与 normalized identity 查找应用 ADDED/MODIFIED/REMOVED，不把冲突 ADDED 当修改；MODIFIED 不保留目标未包含的内容（包括示例）。拒绝 RENAMED，引导移除旧项并新增。按方向和 kind 识别 Relationship，仅允许新增或移除并检查端点。创建 Contract 时保留投影的语言策略、规范标题、identity 与代码记号，不向无关 Section 注入内容。

交付 SHALL 与预览按同一 Markdown 边界识别操作、正文和示例。映射后仅按 current Semantic Model 规则检查新增或修改 Section 的完整目标正文；保留原始 Markdown 而非校验提取的文字。交付后回读的 Section 与案例同预览一致。

已初始化且 current Semantic Model 没有语义内容时，交付 SHALL 以空实体集为基准，对整个 Delta 的应用结果执行完整模型校验。写入前复查基准内容与受管路径安全；只新增安全的空分区目录不使基准过期。通过门禁后按实际目标单元写入，不为保留目录生成 `.gitkeep`；预览和失败的准备不创建 Semantic Model 目录。

重写已有 Element Declaration 或 Element Kind 所在单元时，SHALL 按实体类型与 identity 从当前 Semantic Model 带回已有未知顶层键及值，包含只改 Section 的宿主。Delta 的未知字段不覆盖、删除或添加用户元数据，也不随新增对象写入。语义比较排除这些键，但写前复核仍保护并发修改的原文件。

### Section: Edge Cases and Exception Handling

同步 SHALL 在当前 Semantic Model 基线变化、目标路径冲突、存在悬空引用、已有 current Semantic Model 不完整或不可读、空 operation block、非法记法或联合校验失败时阻止交付，指出语义单元与路径，不部分写入。没有声明操作和 Section 操作的 Element 单元仅可作为与 current Semantic Model 声明相同的导航占位，不得借此声明变更；只读变更校验与交付使用同一检查。Delta 的 Section 标题必须非空，不得附加与标题以空格分隔的 Markdown 闭合井号，以免将排版误作 identity。Section 操作正文必须归属于有效 Section，不得将非空的游离正文静默丢弃。不同平台均基于原路径组件准备与恢复模型单元。在同一次调用内，写入及其后的封存若失败，撤销已写部分，恢复原模型文件及其权限，保留预先存在的模型目录；首个模型交付失败只撤销本次写入及本次创建的目录，保留其他进程创建的目录；成功时可由目标重建索引。仅输出真实警告和错误，JSON 模式输出结构化诊断。

### Section: Key Examples

目标一致性与写入边界 SHALL 可从 current Semantic Model 及活动目录检查。

#### 旧版已同步

旧版已应用 ADDED 单元、目标内容相同而 Change 仍活动：通过其他交付门禁后只归档，不重写 Semantic Model 文件。若同一新增 identity 内容不同则报告冲突，不封存。

#### 基线被改写

准备后 current Semantic Model 指纹变化：拒绝所有写入，保留当前模型及活动 Change，提示重新校验。

#### 路径碰撞

同名 Element 与 Kind 目标路径不同时分别保留；若两个实体实际映射到同一路径则写入前报出两者及路径。

#### 首个 Change 交付完整模型

setup 后尚无 current Semantic Model：同一 Delta 声明项目自己的根 Kind 和唯一根，预览通过但不写模型，通过交付门禁后可从实际写入的语义单元重读完整目标，不要求物化空分区。若非空目标无根、有两个根或引用缺失的 Kind，则拒绝交付，Change 仍活动，current Semantic Model 目录仍不存在。

#### 空基准写入前复核

首个 Change 从空基准准备后，另一进程只建了空的 `relationships/`：写入前复查内容未变且路径安全，继续交付，保留该目录；后续封存失败回滚也不删除它。若复查发现已加入实际语义内容，或目标路径已变得不安全，则停止，不覆盖。

#### 保留原元数据

`inventory` 有 `owner: supply-chain-team`、`priority: high`、`tags: [inventory, transaction]`。修改 Definition 未列这些键或只改一个 Section，交付后原值全部保留。另一对象原为 `owner: team-a`，MODIFIED 附 `owner: team-b` 仍保留 team-a；仅在 ADDED 中给出的键不落入 current Semantic Model。
