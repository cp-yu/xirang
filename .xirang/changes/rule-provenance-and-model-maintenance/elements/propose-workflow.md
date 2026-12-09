---
entity: element-declaration
identity: propose-workflow
kind: element
parent: propose
title: Propose Workflow
definition: Propose Workflow 定义 propose workflow 创建 change、分离 behavior/architecture source impact、生成完整制品并执行轻量验证的行为：semantic readiness 门禁、Design Summary 复用、制品定义先行写作、架构范围 reconcile、post-propose validation 一致性验证门禁与状态输出收敛。
---

## MODIFIED Sections

### Section: Propose 在架构 delta 前 reconcile architecture scope

Contracts 与 `design.md` 完成后，propose SHALL 重新读取 proposal graph scope、design decisions、formal Semantic Model 与 implementation evidence，再生成结构目标。Workflow SHALL 在完整 Target Semantic Model 上联合检查 Element Declarations、Relationships 与 Element Contracts。

- **Design 改变 graph scope**

  - 已确认决定或允许自主完成的局部模型组织使结构影响及相关 Contract 归属与 proposal 初稿不同；写入 design 本身不构成确认
  - SHALL 更新 proposal 中受影响的源范围，并同步调和 Delta 与 Plan
  - exact target graph SHALL 写入 Semantic Delta

- **Contract 建立或取消联系**

  - 新增或修改的 Contract 建立或取消与另一 Element 的联系
  - SHALL 在 Architecture Source 声明相关 identity，并在 `relationships/` 写入对应 ADDED 或 REMOVED Relationship
  - 推出的 Relationship 作为 Propose 自行补充的内容在审阅时披露

- **无 graph change**

  - Declaration、Relationship、Kind 与 View 均无变化，包括新增或修改的 Contract 没有建立或取消联系
  - Architecture Source 为 `None`
  - SHALL 省略结构目标

- **指导生成 Semantic Delta**

  - change 影响 Architecture semantics
  - skill SHALL 指导在对应分区创建顶层 ADDED、MODIFIED、REMOVED sections
  - SHALL 要求 MODIFIED entity 使用完整 target payload

- **Binding 指向同一 delta 新 element**

  - Contract 的宿主 Element 只存在于同一 delta 中新增
  - propose SHALL 在 Target Semantic Model 上联合验证
  - MUST NOT 将其误报为 formal model missing element

- **Graph no-op**

  - Architecture Source 为 None
  - SHALL 省略 `metamodel/`、`relationships/` 与 `views/` delta 单元
  - SHALL NOT 创建空 model 单元
