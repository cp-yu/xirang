---
entity: element-declaration
identity: arch-impact
kind: capability
parent: deterministic-operations
definition: Arch Impact 是在 current Semantic Model 上发现指定 Element 影响范围的只读查询。它分别呈现层级上下文、有界的类型化关系和直接引用位置，供后续按标识读取与判断；不展开正文或实施证据。
---

## MODIFIED Sections

### Section: Key Examples

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### 多个 focus Elements 合并分析

- 用户传入多个存在的稳定 identity
- 命令 SHALL 在一个结果中分析全部 focus Elements
- `focus` SHALL 对重复 identity 去重并稳定排序

#### unknown focus Element 失败

- 任一输入 identity 不存在于 current Semantic Model
- 命令 SHALL 非零退出
- SHALL 明确报告不存在的稳定 identity

#### 不接受 FQN 或 free-form concept

- 输入不是已存在的稳定 identity
- 命令 SHALL NOT 将其作为 FQN 或自然语言 query 猜测解析
- SHALL 指示调用方先使用 `xirang arch search`

#### 默认不返回 directed Relationship records

- 用户未指定 `--paths`
- 输出 SHALL 提供稳定排序的 related identities 与关系计数
- 输出 SHALL NOT 包含 `edges` 或 `paths`
- 始终保留 focus identities 与独立的 containment 块，不含完整路径。

#### 显式展开完整子图

- 用户指定 `--paths`
- 返回 depth-bounded Relationship records 与 canonical shortest paths
- 每条 Relationship SHALL 保持 current Semantic Model 中的 source-to-target 方向，文本中 incoming 遍历写作 `target <--kind-- source`
- 不在所选最短路径上的范围内关系仍保留在完整子图中。

#### depth traversal 保留完整分析

- 用户省略 `--depth`
- 内部分析 SHALL 使用两跳 Relationship traversal
- `--depth 0` SHALL 不展开 related Elements
- 新 Relationship kind SHALL 无需硬编码更新即可参与分析

#### related Elements 只返回 identity

- Relationship traversal 发现相关 Element
- `relationships.related` SHALL 包含其稳定 identity 与跳数
- SHALL NOT 包含其 kind、parent、children、definition、contract policy 或 Contract

#### 等长路径选择稳定

- focus Element 到 related Element 存在多个等长 shortest paths
- `paths` 只包含字典序最小的 canonical path
- repeated execution 返回同一路径

#### cycles 不导致无限遍历

- Relationship graph 包含 cycle
- 命令在 requested depth 内终止并返回去重、稳定排序的结果

#### ancestor chain 完整返回

- focus Element 位于多层 refinement hierarchy
- `containment` 的 `ancestors` SHALL 以 Element identities 包含从其 parent 到 Project Root 的完整 chain

#### nesting 不成为 Relationship impact

- 一个 Element 仅因 containment 与 focus Element 相邻
- 它 MAY 出现在 `containment`
- SHALL NOT 仅因此出现在 `relationships` 或 `paths`

#### descendants 按 depth 展开

- focus Element 具有多层 children 且用户指定 `--depth 1`
- `containment` 的 `descendants` SHALL 包含 direct child identities，`level` 为 1
- SHALL NOT 包含更深 descendants；`scope` 回显 `relationHops: 1`、`descendantLevels: 1`

#### refinement 不携带完整语义

- ancestor 或 descendant 被加入 containment
- 该块 SHALL 只包含 focus identity、ancestor identities 与带 level 的 descendant identities
- SHALL NOT 包含 Definition、Contract 或嵌套 Element object

#### active Change 不改变结果

- 项目存在 active Change 且调用方未修改 current Semantic Model
- `arch impact` 结果 SHALL 与没有该 Change 时相同
- SHALL NOT 加载 Change 目录

#### 命令保持只读且无状态

- `arch impact` 成功或失败
- 命令 SHALL NOT 创建 report、cache、session state 或其他项目文件
- repeated execution SHALL NOT 依赖此前返回过的 identities

#### 命令不分析代码

- 当前 Semantic Model 中的 Element 与实现 symbol 名称不同
- 命令 SHALL NOT 搜索或猜测实现文件
- 输出 SHALL 不包含 files、symbols、imports 或 calls

#### 无相关 Relationships 正常返回

- focus Element 在 requested depth 内没有 semantic Relationships
- 命令 exit code 为 `0`，返回空的 related 与零边数，并继续返回 focus identity 与 containment

#### projection 不包含完整语义

- 用户检查任一 impact projection
- 输出不含 Definition 或 Section 正文，也不含 nested complete Element
- 调用方使用 `arch query` 读取所需 identities 的完整语义

#### 按直接引用位置归组

A 的 Definition 与 Business Logic、B 的多个示例、C 的 Exception Handling 都引用 D，E 只引用 B。`arch impact D` 列出 A 的 Definition 和 Section: Business Logic、B 的 Section: Key Examples 一次、C 的 Section: Exception Handling，不把 E 列为 D 的引用方。即使深度为 0 也能找到这些位置。

#### 三类邻接分开呈现

`deterministic-operations` 有 5 个祖先、20 个直接子元素和 28 个关系邻居，`agent --invokes--> deterministic-operations` 是其中一条入向关系。默认输出中祖先与后代同属 `containment`，关系邻居列在 `relationships.related`，只有显式引用方及其位置列在 `referencedBy`，不合并为一个列表；文本第二行写明仅为邻接发现。`--paths` 时这条关系在文本中写作 `deterministic-operations <--invokes-- agent`，不写作 `deterministic-operations --invokes--> agent`。
