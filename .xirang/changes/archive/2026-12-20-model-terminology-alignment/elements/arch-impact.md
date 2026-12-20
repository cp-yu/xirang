---
operation: MODIFIED
entity: element-declaration
identity: arch-impact
kind: capability
parent: deterministic-operations
title: Arch Impact
definition: Arch Impact 是在 current Semantic Model 上发现指定 Element 影响范围的只读查询。它分别呈现层级上下文、有界的类型化关系和直接引用位置，供后续按标识读取与判断；不展开正文或实施证据。
---

## MODIFIED Sections

### Section: Business Logic

`xirang arch impact <elementIds...>` SHALL 接受一个或多个稳定 identity 作为 focus Elements，去重后分析 current Semantic Model。Canonical user-facing term SHALL 为 `focus Elements`，JSON field `focus` SHALL 为稳定 identity array；命令 MUST NOT 使用 `seed` 或 `seeds` 表达该输入。

命令 SHALL 从全部 focus Elements 对 incoming 与 outgoing Relationships 双向展开，默认 depth SHALL 为 `2`，并 SHALL 使用 Metamodel 当前声明的全部 Relationship kinds。`--depth` 同时决定关系跳数与后代层数，祖先链始终完整返回；输出 SHALL 以 `scope: {relationHops, descendantLevels, ancestors: "all"}` 回显实际生效的范围。邻接不自动表示必须修改或必须验证：文本第二行 SHALL 写明这是邻接发现而非 must-change 或 must-verify 结论。

结果分为三块，互不混合，每块自述口径：

- **containment**：每个 focus 一项 `{focus, ancestors, descendants}`。`ancestors` 为从 parent 到唯一 Project Root 的完整 identity 链；`descendants` 为 `--depth` 层内的后代，每项 `{identity, level}`。Containment SHALL NOT 消耗 Relationship hop，也 MUST NOT 出现在关系路径中。
- **relationships**：`counts`（范围内边数与按 Relationship kind 的分布）与 `related`（关系邻居，每项 `{identity, hops}`）。边数的口径是 focus 与 related Elements 之间、depth 范围内的 Relationships，不含祖先与后代自身的关系，文本与 JSON 均写明该口径。仅当调用方显式使用 `--paths` 时另含 `edges`（完整 depth-bounded canonical Relationship subgraph，每条 `{source, kind, target}` 保持原方向）与 `paths`。
- **referencedBy**：每个 focus 的直接引用方，依据 [Element 引用](element:semantic-model) 从 current Semantic Model 查出，按引用方 identity 归组，每项 `{target, source, at}`，`at` 为 `{in: "definition"}` 或 `{in: "section", title}`。案例归入所在 Section，同一目标、引用方、位置只列一次。不计逐次出现，不展开间接引用。引用独立于 `--depth` 和 `--paths`，不加入关系路径或持久化反向索引。

指定 `--paths` 时 SHALL 为每个 focus Element 到每个 related Element 返回一条 canonical shortest path，每项 `{focus, related, steps}`，每个 step 包含 canonical `source`、`kind`、`target` 与相对 `traversal` direction。多个等长 shortest paths SHALL 按各 step 的 `source`、`kind`、`target` 字典序选择一条，并保留范围内全部关系的原方向。文本中的边与路径 SHALL 按真实方向书写：顺向为 `source --kind--> target`，沿 incoming 遍历时写作 `target <--kind-- source`，不得把遍历方向画成关系方向。

默认与 JSON 从相同结果投影，集合按稳定标识确定性排序；文本以 `containment`、`relationships`、`referenced by` 三个标题分块，每块标题注明口径。执行诊断进入顶层 `diagnostics`。任何投影均不含完整 Element 或 Definition、Contract、Section 的正文，也不含 contracts、contractCount 或 contractBytes。
