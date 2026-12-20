---
operation: MODIFIED
entity: element-declaration
identity: change-sync
kind: capability
parent: archive
title: Change Sync
definition: Change Sync 是交付时将三分区 Semantic Delta 应用于 current Semantic Model 的能力。它编译完整目标、验证并只写实际变化的模型单元，在本次调用内与制品归档共同回滚；它不提供独立 CLI 入口，也不管理 Quality 记录。
---

## MODIFIED Sections

### Section: Edge Cases and Exception Handling

同步 SHALL 在当前 Semantic Model 基线变化、目标路径冲突、存在悬空引用、已有 current Semantic Model 不完整或不可读、空 operation block、非法记法或联合校验失败时阻止交付，指出语义单元与路径，不部分写入。没有声明操作和 Section 操作的 Element 单元仅可作为与 current Semantic Model 声明相同的导航占位，不得借此声明变更；只读变更校验与交付使用同一检查。Delta 的 Section 标题必须非空，不得附加与标题以空格分隔的 Markdown 闭合井号，以免将排版误作 identity。Section 操作正文必须归属于有效 Section，不得将非空的游离正文静默丢弃。不同平台均基于原路径组件准备与恢复模型单元。在同一次调用内，写入及其后的归档若失败，撤销已写部分，恢复原模型文件及其权限，保留预先存在的模型目录；首个模型交付失败只撤销本次写入及本次创建的目录，保留其他进程创建的目录；成功时可由目标重建索引。仅输出真实警告和错误，JSON 模式输出结构化诊断。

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

#### 保留原元数据

`inventory` 有 `owner: supply-chain-team`、`priority: high`、`tags: [inventory, transaction]`。修改 Definition 未列这些键或只改一个 Section，交付后原值全部保留。另一对象原为 `owner: team-a`，MODIFIED 附 `owner: team-b` 仍保留 team-a；仅在 ADDED 中给出的键不落入 current Semantic Model。
