---
entity: element-declaration
identity: arch-impact
kind: capability-specification
parent: deterministic-operations
title: Arch Impact
definition: Arch Impact 是在正式模型上发现指定 Element 影响范围的只读查询。它分别呈现层级上下文、有界的类型化关系和直接引用位置，供后续按身份读取与判断；不展开正文或实施证据。
---

## Specification

### Section: Scope and Non-goals

`arch impact` SHALL 无状态地在 Formal 模型上发现有界关系影响、独立精化上下文与直接反向引用，不写报告、缓存或项目文件，不读取 Change、Delta、实现或 Git，不提供 `--change`、`--code` 或代替 Agent 判断。

### Section: Business Logic

`xirang arch impact <elementIds...>` SHALL 接受一个或多个稳定 identity 作为 focus Elements，去重后分析 Formal Semantic Model。Canonical user-facing term SHALL 为 `focus Elements`，JSON field `focus` SHALL 为稳定 identity array；命令 MUST NOT 使用 `seed` 或 `seeds` 表达该输入。

命令 SHALL 从全部 focus Elements 对 incoming 与 outgoing Relationships 双向展开，默认 depth SHALL 为 `2`，并 SHALL 使用 Metamodel 当前声明的全部 Relationship kinds。`--depth` 同时决定关系跳数与后代层数，祖先链始终完整返回；输出 SHALL 以 `scope: {relationHops, descendantLevels, ancestors: "all"}` 回显实际生效的范围。邻接不自动表示必须修改或必须验证：文本第二行 SHALL 写明这是邻接发现而非 must-change 或 must-verify 结论。

结果分为三块，互不混合，每块自述口径：

- **containment**：每个 focus 一项 `{focus, ancestors, descendants}`。`ancestors` 为从 parent 到唯一 Project Root 的完整 identity 链；`descendants` 为 `--depth` 层内的后代，每项 `{identity, level}`。Containment SHALL NOT 消耗 Relationship hop，也 MUST NOT 出现在关系路径中。
- **relationships**：`counts`（范围内边数与按 Relationship kind 的分布）与 `related`（关系邻居，每项 `{identity, hops}`）。边数的口径是 focus 与 related Elements 之间、depth 范围内的 Relationships，不含祖先与后代自身的关系，文本与 JSON 均写明该口径。仅当调用方显式使用 `--paths` 时另含 `edges`（完整 depth-bounded canonical Relationship subgraph，每条 `{source, kind, target}` 保持原方向）与 `paths`。
- **referencedBy**：每个 focus 的直接引用方，依据 [Element 引用](element:semantic-model) 从正式模型查出，按引用方 identity 归组，每项 `{target, source, at}`，`at` 为 `{in: "definition"}` 或 `{in: "section", title}`。案例归入所在 Section，同一目标、引用方、位置只列一次。不计逐次出现，不展开间接引用。引用独立于 `--depth` 和 `--paths`，不加入关系路径或持久化反向索引。

指定 `--paths` 时 SHALL 为每个 focus Element 到每个 related Element 返回一条 canonical shortest path，每项 `{focus, related, steps}`，每个 step 包含 canonical `source`、`kind`、`target` 与相对 `traversal` direction。多个等长 shortest paths SHALL 按各 step 的 `source`、`kind`、`target` 字典序选择一条，并保留范围内全部关系的原方向。文本中的边与路径 SHALL 按真实方向书写：顺向为 `source --kind--> target`，沿 incoming 遍历时写作 `target <--kind-- source`，不得把遍历方向画成关系方向。

默认与 JSON 从相同结果投影，集合按稳定身份确定性排序；文本以 `containment`、`relationships`、`referenced by` 三个标题分块，每块标题注明口径。执行诊断进入顶层 `diagnostics`。任何投影均不含完整 Element 或 Definition、Contract、Section、Acceptance Case 的正文，也不含 contracts、contractCount 或 contractBytes。

### Section: Edge Cases and Exception Handling

任一 focus 未知时 SHALL 指明该项并非零退出，不猜测 FQN 或自然语言，提示先用 `arch search`。深度 0 不展开关系，遇环须在深度内终止并去重。无相关关系时成功，保留 focus 和精化上下文并给出空关系摘要。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 多个 focus Elements 合并分析

- 用户传入多个存在的稳定 identity
- 命令 SHALL 在一个结果中分析全部 focus Elements
- `focus` SHALL 对重复 identity 去重并稳定排序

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
- 输出 SHALL 提供稳定排序的 related identities 与关系计数
- 输出 SHALL NOT 包含 `edges` 或 `paths`
- 始终保留 focus identities 与独立的 containment 块，不含完整路径。

#### Acceptance Case: 显式展开完整子图

- 用户指定 `--paths`
- 返回 depth-bounded Relationship records 与 canonical shortest paths
- 每条 Relationship SHALL 保持 Formal Model 中的 source-to-target 方向，文本中 incoming 遍历写作 `target <--kind-- source`
- 不在所选最短路径上的范围内关系仍保留在完整子图中。

#### Acceptance Case: depth traversal 保留完整分析

- 用户省略 `--depth`
- 内部分析 SHALL 使用两跳 Relationship traversal
- `--depth 0` SHALL 不展开 related Elements
- 新 Relationship kind SHALL 无需硬编码更新即可参与分析

#### Acceptance Case: related Elements 只返回 identity

- Relationship traversal 发现相关 Element
- `relationships.related` SHALL 包含其稳定 identity 与跳数
- SHALL NOT 包含其 title、kind、parent、children、definition、contract policy 或 Contract

#### Acceptance Case: 等长路径选择稳定

- focus Element 到 related Element 存在多个等长 shortest paths
- `paths` 只包含字典序最小的 canonical path
- repeated execution 返回同一路径

#### Acceptance Case: cycles 不导致无限遍历

- Relationship graph 包含 cycle
- 命令在 requested depth 内终止并返回去重、稳定排序的结果

#### Acceptance Case: ancestor chain 完整返回

- focus Element 位于多层 refinement hierarchy
- `containment` 的 `ancestors` SHALL 以 Element identities 包含从其 parent 到 Project Root 的完整 chain

#### Acceptance Case: nesting 不成为 Relationship impact

- 一个 Element 仅因 containment 与 focus Element 相邻
- 它 MAY 出现在 `containment`
- SHALL NOT 仅因此出现在 `relationships` 或 `paths`

#### Acceptance Case: descendants 按 depth 展开

- focus Element 具有多层 children 且用户指定 `--depth 1`
- `containment` 的 `descendants` SHALL 包含 direct child identities，`level` 为 1
- SHALL NOT 包含更深 descendants；`scope` 回显 `relationHops: 1`、`descendantLevels: 1`

#### Acceptance Case: refinement 不携带完整语义

- ancestor 或 descendant 被加入 containment
- 该块 SHALL 只包含 focus identity、ancestor identities 与带 level 的 descendant identities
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
- 命令 exit code 为 `0`，返回空的 related 与零边数，并继续返回 focus identity 与 containment

#### Acceptance Case: projection 不包含完整语义

- 用户检查任一 impact projection
- 输出不含 Definition、Section 或 Acceptance Case 正文，也不含 nested complete Element
- 调用方使用 `arch query` 读取所需 identities 的完整语义

#### Acceptance Case: 按直接引用位置归组

A 的 Definition 与 Business Logic、B 的多个验收案例、C 的 Exception Handling 都引用 D，E 只引用 B。`arch impact D` 列出 A 的 Definition 和 Section: Business Logic、B 的 Section: Key Acceptance Cases 一次、C 的 Section: Exception Handling，不把 E 列为 D 的引用方。即使深度为 0 也能找到这些位置。

#### Acceptance Case: 三类邻接分开呈现

`deterministic-operations` 有 5 个祖先、20 个直接子元素和 28 个关系邻居，`agent --invokes--> deterministic-operations` 是其中一条入向关系。默认输出中祖先与后代同属 `containment`，关系邻居列在 `relationships.related`，只有显式引用方及其位置列在 `referencedBy`，不合并为一个列表；文本第二行写明仅为邻接发现。`--paths` 时这条关系在文本中写作 `deterministic-operations <--invokes-- agent`，不写作 `deterministic-operations --invokes--> agent`。
