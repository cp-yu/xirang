---
entity: element-declaration
identity: change-sync
kind: capability-specification
parent: change-closure
title: Change Sync
definition: |-
  Change Sync 是交付归档内部将四分区 Semantic Delta 应用于正式模型的能力。它编译完整目标、验证并只写实际变化的模型单元，在本次调用内与封存共同回滚；它不提供独立 CLI 入口，也不管理 Quality 记录。
---

## MODIFIED Sections

### Section: Business Logic

同步 SHALL 从同一基准快照解析四分区 operation，物化完整目标、构建 identity 索引与差异、联合校验 syntax、identity、contract policy、引用及目标完整性，写入前复核正式模型指纹。只写有差异的单元；不同实体类型的同名 identity 分开路由。未提及的分区不变，无 operation 不写。合法且目标已完全体现在正式模型（包括 REMOVED 已不存在）时无需重写；不能用 identity 相同掩盖内容冲突。

按完整 Section target 与 normalized identity 查找应用 ADDED/MODIFIED/REMOVED，不把冲突 ADDED 当修改；MODIFIED 不保留目标未包含的 Acceptance Case。拒绝 RENAMED，引导移除旧项并新增。按方向和 kind 识别 Relationship，仅允许新增或移除并检查端点。创建 Contract 时保留投影的语言策略、规范标题、关键词、identity 与代码记号，不向无关 Section 注入内容。

交付 SHALL 与预览按同一 Markdown 边界识别操作、正文和示例。映射后仅按 Formal 规则检查新增或修改 Section 的完整目标正文；保留原始 Markdown 而非校验提取的文字。交付后回读的 Section 与案例同预览一致。

已初始化且正式模型没有语义内容时，交付 SHALL 以空实体集为基准，对整个 Delta 的应用结果执行完整模型校验。写入前复查基准内容与受管路径安全；只新增安全的空分区目录不使基准过期。通过门禁后按实际目标单元写入，不为保留目录生成 `.gitkeep`；预览和失败的准备不创建正式目录。

重写已有 Element Declaration 或 Element Kind 所在单元时，SHALL 按实体类型与 identity 从正式基准带回已有未知顶层键及值，包含只改 Section 的宿主。Delta 的未知字段不覆盖、删除或添加用户元数据，也不随新增对象写入。语义比较排除这些键，但写前复核仍保护并发修改的原文件。

### Section: Key Acceptance Cases

目标一致性与写入边界 SHALL 可从正式模型及活动目录检查。
#### Acceptance Case: 旧版已同步
旧版已应用 ADDED 单元、目标内容相同而 Change 仍活动：通过其他交付门禁后只归档，不重写正式文件。若同一新增 identity 内容不同则报告冲突，不封存。
#### Acceptance Case: 基线被改写
准备后正式模型指纹变化：拒绝所有写入，保留当前模型及活动 Change，提示重新校验。
#### Acceptance Case: 路径碰撞
同名 Element 与 Kind 目标路径不同时分别保留；若两个实体实际映射到同一路径则写入前报出两者及路径。
#### Acceptance Case: 首个 Change 交付完整模型
setup 后尚无正式模型：同一 Delta 声明项目自己的根 Kind 和唯一根，预览通过但不写模型，通过交付门禁后可从实际写入的语义单元重读完整目标，不要求物化空分区。若非空目标无根、有两个根或引用缺失的 Kind，则拒绝交付，Change 仍活动，正式模型目录仍不存在。
#### Acceptance Case: 空基准写入前复核
首个 Change 从空基准准备后，另一进程只建了空的 `views/`：写入前复查内容未变且路径安全，继续交付，保留该目录；后续封存失败回滚也不删除它。若复查发现已加入实际语义内容，或目标路径已变得不安全，则停止，不覆盖。

#### Acceptance Case: 保留原元数据

`inventory` 有 `owner: supply-chain-team`、`priority: high`、`tags: [inventory, transaction]`。修改 Definition 未列这些键或只改一个 Section，交付后原值全部保留。另一对象原为 `owner: team-a`，MODIFIED 附 `owner: team-b` 仍保留 team-a；仅在 ADDED 中给出的键不落入正式模型。
