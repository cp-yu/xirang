---
entity: element-declaration
identity: change-sync
---

## MODIFIED Sections

### Section: Business Logic

同步 SHALL 从同一基准快照解析三分区 operation，物化完整目标、构建 identity 索引与差异、联合校验 syntax、identity、contract policy、引用及目标完整性，写入前复核 current Semantic Model 指纹。只写有差异的单元；不同实体类型的同名 identity 分开路由。未提及的分区不变，无 operation 不写。合法且目标已完全体现在 current Semantic Model（包括 REMOVED 已不存在）时无需重写；不能用 identity 相同掩盖内容冲突。

按完整 Section target 与 normalized identity 查找应用 ADDED/MODIFIED/REMOVED，不把冲突 ADDED 当修改；MODIFIED 不保留目标未包含的内容（包括示例）。拒绝 RENAMED，引导移除旧项并新增。按方向和 kind 识别 Relationship，仅允许新增或移除并检查端点。创建 Contract 时保留投影的语言策略、规范标题、identity 与代码记号，不向无关 Section 注入内容。

交付 SHALL 与预览按同一 Markdown 边界识别操作、正文和示例。映射后仅按 current Semantic Model 规则检查新增或修改 Section 的完整目标正文；保留原始 Markdown 而非校验提取的文字。交付后回读的 Section 与案例同预览一致。

已初始化且 current Semantic Model 没有语义内容时，交付 SHALL 以空实体集为基准，对整个 Delta 的应用结果执行完整模型校验。写入前复查基准内容与受管路径安全；只新增安全的空分区目录不使基准过期。通过门禁后按实际目标单元写入，不为保留目录生成 `.gitkeep`；预览和失败的准备不创建 Semantic Model 目录。

重写单元时只写出框架定义的内容，不保留其中的[用户元数据](element:semantic-model)。写前复核仍保护并发修改的原文件。

### Section: Edge Cases and Exception Handling

同步 SHALL 在当前 Semantic Model 基线变化、目标路径冲突、存在悬空引用、已有 current Semantic Model 不完整或不可读、空 operation block、非法记法或联合校验失败时阻止交付，指出语义单元与路径，不部分写入。只读变更校验与交付使用同一检查。Delta 的 Section 标题必须非空，不得附加与标题以空格分隔的 Markdown 闭合井号，以免将排版误作 identity。Section 操作正文必须归属于有效 Section，不得将非空的游离正文静默丢弃。不同平台均基于原路径组件准备与恢复模型单元。在同一次调用内，写入及其后的归档若失败，撤销已写部分，恢复原模型文件及其权限，保留预先存在的模型目录；首个模型交付失败只撤销本次写入及本次创建的目录，保留其他进程创建的目录；成功时可由目标重建索引。仅输出真实警告和错误，JSON 模式输出结构化诊断。

### Section: Key Examples

目标一致性与写入边界 SHALL 可从 current Semantic Model 及活动目录检查。

#### 旧版已同步

旧版已应用 ADDED 单元、目标内容相同而 Change 仍活动：通过其他交付门禁后只归档，不重写 Semantic Model 文件。若同一新增 identity 内容不同则报告冲突，不归档。

#### 基线被改写

准备后 current Semantic Model 指纹变化：拒绝所有写入，保留当前模型及活动 Change，提示重新校验。

#### 路径碰撞

同名 Element 与 Kind 目标路径不同时分别保留；若两个实体实际映射到同一路径则写入前报出两者及路径。

#### 首个 Change 交付完整模型

setup 后尚无 current Semantic Model：同一 Delta 声明项目自己的根 Kind 和唯一根，预览通过但不写模型，通过交付门禁后可从实际写入的语义单元重读完整目标，不要求物化空分区。若非空目标无根、有两个根或引用缺失的 Kind，则拒绝交付，Change 仍活动，current Semantic Model 目录仍不存在。

#### 空基准写入前复核

首个 Change 从空基准准备后，另一进程只建了空的 `relationships/`：写入前复查内容未变且路径安全，继续交付，保留该目录；后续归档失败回滚也不删除它。若复查发现已加入实际语义内容，或目标路径已变得不安全，则停止，不覆盖。

#### 重写单元不保留用户元数据

`inventory` 与 `billing` 的单元都含有 `owner: supply-chain-team`。Change 只修改 `inventory` 的一个 Section，交付后 `inventory` 的框架字段与各 Section 符合目标，单元中不再有 `owner`；`billing` 的文件不变。
