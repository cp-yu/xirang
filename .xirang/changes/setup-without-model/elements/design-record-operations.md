---
entity: element-declaration
identity: design-record-operations
kind: element
parent: deterministic-operations
title: Design Record Operations
definition: Design Record Operations 是管理中间设计记录的 CLI 确定性操作集合。它按文件名管理记录，包含完整与选择读取、局部更新、结构与上下文校验、Record 与 Change 的绑定、内部指纹绑定的覆盖记录及覆盖状态判定；不承担用户意图裁决、自然语言语义判断、Record 归档移动或正式模型提升。
---

## MODIFIED Sections

### Section: 校验记录结构与上下文

create、update 与 validate SHALL 对结构部分做确定性校验：Element Kind 与 Relationship Kind SHALL 存在于当前 Metamodel 或记录中未删除的 Kind；Element parent SHALL 解析到当前模型或记录中未删除的 Element，或按 Kind 规则为 Project Root；Relationship 两端 SHALL 解析到当前模型或记录中未删除的 Element；字段 SHALL 限于对应实体已声明的字段。已初始化工作区的正式模型目录不存在时，首次 Explore 可为首个 Change 创建、读取和更新确认记录，无须先 Build；与初始 Build 一样，结构引用只从记录自身解析。缺失基准可用于绑定、覆盖和 Apply 入口核对；此后出现正式模型须重新判断 drift，不能沿用“缺失”等同当前。Validation SHALL 同时报告格式、文件身份、显式上下文关联与模型变化，不推断自然语言冲突或完备性；相关上下文变化 SHALL 阻止复用旧检查结论。存在而损坏的模型 SHALL 报错。

- **结构引用无法解析**

  - 结构对象使用不存在的 kind，或 parent、Relationship 端点既不在当前模型也不在记录中
  - 返回带对象 identity、字段与原因的稳定诊断，拒绝写入。

- **合法缺失与损坏分离**

  - 首次 Explore 在没有正式模型的工作区为 Change 记录已确认设计，或初始 Build 保存记录；另一情形为模型目录已存在但缺分区、缺根或无法解析
  - 前者可按记录自身解析并保存，后者失败并保持记录不变；不能将无法读取的模型当作合法缺失。

- **格式合法不等于意图完整**

  - 记录通过格式与结构校验但仍可能遗漏某个行为例外
  - CLI 只报告确定性有效性，不输出已完成语义覆盖的结论。
