---
entity: element-declaration
identity: arch-impact
operation: MODIFIED
kind: capability-specification
parent: deterministic-operations
title: "Arch Impact"
definition: "Arch Impact 定义 `xirang arch impact` 的影响 identity 发现行为：它接受一个或多个稳定 focus Element identities，返回 depth-bounded Relationship subgraph、canonical shortest paths 及独立 refinement context，并且只以稳定 identities 和结构记录表达相关范围；它不返回 Element Definition、Element Contract、Section、Acceptance Case 或实现证据，也不维护增量调用状态。"
---

## ADDED Sections

### Section: Scope and Non-goals

`arch impact` SHALL 无状态地在 Formal 模型上发现有界关系影响与独立精化上下文，不写报告、缓存或项目文件，不读取 Change、Delta、实现或 Git，不提供 `--change`、`--code` 或代替 Agent 判断。

### Section: Business Logic

`xirang arch impact <elementIds...>` SHALL 接受一个或多个稳定 identity 作为 focus Elements，去重后分析 Formal Semantic Model。Canonical user-facing term SHALL 为 `focus Elements`，JSON field `focusElements` SHALL 为稳定 identity array；命令 MUST NOT 使用 `seed` 或 `seeds` 表达该输入。

命令 SHALL 从全部 focus Elements 对 incoming 与 outgoing Relationships 双向展开，默认 depth SHALL 为 `2`，并 SHALL 使用 Metamodel 当前声明的全部 Relationship kinds。分析 SHALL 遍历 depth 范围内所有相关 Relationship；默认投影 SHALL 返回 focus identities、related Element identities、独立 refinement context 与必要关系摘要，不返回 directed Relationship records。仅当调用方显式使用 `--paths` 时，输出 SHALL 包含完整 depth-bounded canonical Relationship subgraph 与 shortest paths。邻接不自动表示必须修改或必须验证。

命令 SHALL 始终返回每个 focus Element 到唯一 Project Root 的完整 ancestor chain，并 SHALL 按 `--depth` 返回 focus descendants。每个 `refinementContext` record SHALL 使用 `focusElementId`、`elementId`、`direction` 与 `depth` 表达 containment context；MUST NOT 嵌套完整 Element。Containment SHALL NOT 消耗 Relationship hop，也 MUST NOT 出现在 `relationPaths`。

指定 `--paths` 时 SHALL 为每个 focus Element 到每个 related Element 返回一条 canonical shortest path。Path SHALL 使用 `focusElementId` 与 `relatedElementId`，每个 step SHALL 包含 canonical `source`、`kind`、`target` 与相对 `traversal` direction。多个等长 shortest paths SHALL 按各 step 的 `source`、`kind`、`target` 字典序选择一条，并保留范围内全部关系的原方向。

默认与 JSON 从相同结果投影，集合按稳定身份确定性排序。JSON 的 `data` 提供 identity-only 的 `focusElements` 与 `elements`、关系摘要、`refinementContext` 与范围统计；`relations` 和 `relationPaths` 只在显式请求时提供，执行诊断进入顶层 `diagnostics`。任何投影均不含完整 Element、Definition、Contract、Section、Acceptance Case、contracts、contractCount 或 contractBytes。

### Section: Edge Cases and Exception Handling

任一 focus 未知时 SHALL 指明该项并非零退出，不猜测 FQN 或自然语言，提示先用 `arch search`。深度 0 不展开关系，遇环须在深度内终止并去重。无相关关系时成功，保留 focus 和精化上下文并给出空关系摘要。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 多个 focus Elements 合并分析

- 用户传入多个存在的稳定 identity
- 命令 SHALL 在一个结果中分析全部 focus Elements
- `focusElements` SHALL 对重复 identity 去重并稳定排序

#### Acceptance Case: unknown focus Element 失败

- 任一输入 identity 不存在于 Formal Semantic Model
- 命令 SHALL 非零退出
- SHALL 明确报告不存在的稳定 identity

#### Acceptance Case: 不接受 FQN 或 free-form concept

- 输入不是已存在的稳定 identity
- 命令 SHALL NOT 将其作为 FQN 或自然语言 query 猜测解析
- SHALL 指示调用方先使用 `xirang arch search`

#### Acceptance Case: 默认不返回 directed Relationship records

- 用户未指定 `--paths`
- 输出 SHALL 提供稳定排序的 related identities 与关系摘要
- 输出 SHALL NOT 包含 `relations` 或 `relationPaths`
- 始终保留 focus identities 和独立 refinement context，不含完整路径。

#### Acceptance Case: 显式展开完整子图

- 用户指定 `--paths`
- 返回 depth-bounded Relationship records 与 canonical shortest paths
- 每条 Relationship SHALL 保持 Formal Model 中的 source-to-target 方向
- 不在所选最短路径上的范围内关系仍保留在完整子图中。

#### Acceptance Case: depth traversal 保留完整分析

- 用户省略 `--depth`
- 内部分析 SHALL 使用两跳 Relationship traversal
- `--depth 0` SHALL 不展开 related Elements
- 新 Relationship kind SHALL 无需硬编码更新即可参与分析

#### Acceptance Case: related Elements 只返回 identity

- Relationship traversal 发现相关 Element
- `elements` SHALL 包含其稳定 identity
- SHALL NOT 包含其 title、kind、parent、children、definition、contract policy 或 Contract

#### Acceptance Case: 等长路径选择稳定

- focus Element 到 related Element 存在多个等长 shortest paths
- `relationPaths` 只包含字典序最小的 canonical path
- repeated execution 返回同一路径

#### Acceptance Case: cycles 不导致无限遍历

- Relationship graph 包含 cycle
- 命令在 requested depth 内终止并返回去重、稳定排序的结果

#### Acceptance Case: ancestor chain 完整返回

- focus Element 位于多层 refinement hierarchy
- `refinementContext` SHALL 以 Element identities 包含从其 parent 到 Project Root 的完整 chain

#### Acceptance Case: nesting 不成为 Relationship impact

- 一个 Element 仅因 containment 与 focus Element 相邻
- 它 MAY 出现在 `refinementContext`
- SHALL NOT 仅因此出现在 `relationPaths`

#### Acceptance Case: descendants 按 depth 展开

- focus Element 具有多层 children 且用户指定 `--depth 1`
- `refinementContext` SHALL 包含 direct child identities
- SHALL NOT 包含更深 descendants

#### Acceptance Case: refinement 不携带完整语义

- ancestor 或 descendant 被加入 refinement context
- record SHALL 只包含 focus identity、context Element identity、direction 与 depth
- SHALL NOT 包含 Definition、Contract 或嵌套 Element object

#### Acceptance Case: active Change 不改变结果

- 项目存在 active Change 且调用方未修改 Formal Semantic Model
- `arch impact` 结果 SHALL 与没有该 Change 时相同
- SHALL NOT 加载 Change 目录

#### Acceptance Case: 命令保持只读且无状态

- `arch impact` 成功或失败
- 命令 SHALL NOT 创建 report、cache、session state 或其他项目文件
- repeated execution SHALL NOT 依赖此前返回过的 identities

#### Acceptance Case: 命令不分析代码

- Formal Element 与实现 symbol 名称不同
- 命令 SHALL NOT 搜索或猜测实现文件
- 输出 SHALL 不包含 files、symbols、imports 或 calls

#### Acceptance Case: 无相关 Relationships 正常返回

- focus Element 在 requested depth 内没有 semantic Relationships
- 命令 exit code 为 `0`，返回空关系摘要并继续返回 focus identity 与 refinement context identities

#### Acceptance Case: projection 不包含完整语义

- 用户检查任一 impact projection
- 输出不含 Definition、Section、Acceptance Case 或 nested complete Element
- 调用方使用 `arch query` 读取所需 identities 的完整语义

## REMOVED Sections

### Section: arch impact SHALL 接受 focus Elements

### Section: arch impact SHALL 返回 bounded Relationship subgraph

### Section: arch impact SHALL 投影 canonical shortest paths

### Section: arch impact SHALL 分离 refinement context

### Section: arch impact SHALL 只处理 Formal Semantic Model

### Section: arch impact SHALL 共享统一输出投影
