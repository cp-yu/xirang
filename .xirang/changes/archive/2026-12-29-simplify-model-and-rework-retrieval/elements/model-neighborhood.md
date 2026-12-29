---
identity: model-neighborhood
operation: ADDED
parent: model-reading
definition: 模型邻域是从一个或多个 Element 沿指定的 Relationship 或正文引用，在有限跳数内可达的 Element 及其完整诱导子图。它为追查语义联系提供距离和连接依据，实际影响取决于具体改动。
---

## ADDED Sections

### Section: 选择参与遍历的连接

`xirang model show-neighborhood <identities...>` 在[所选模型](element:model-reading)中按稳定标识选取一个或多个起点，去重并按标识排序。父子层级不参与遍历。

`--edges` 选择连接类别：`relationships`（默认）只沿 Relationship，`references` 只沿正文引用，`both` 允许在同一条链上交替使用两种连接。关系由 `source` 指向 `target`，引用由引用方指向被引用方。

`--relationship-kind <identity>` 限定允许参与的 Relationship，未指定时不限，重复指定时每一步可用其中任意一种，不要求依次或全部出现。未知 Kind 报错。限制在计算前生效，作用于可达范围、最短距离和完整子图。混合遍历时不排除引用；只选引用时不接受该选项。

### Section: 确定可达范围与距离

`--traversal-direction out` 每一步只沿声明方向，`in` 每一步只逆声明方向，`both`（默认）每一步可选任一方向。`--max-hops` 接受非负整数，默认 1。多个起点共同展开，每个起点距离为 0，其他可达 Element 的距离取从任一起点按上述规则到达它的最短跳数。遇环也终止，每个标识只列一次。0 跳不引入新邻居。

按实际范围给出起点、可达 Element 的标识和最短距离。没有邻居仍成功并保留起点。不提供指定两端、到每个邻居或其他专门的路径查询。

### Section: 返回完整诱导子图

直接返回所选连接类别和 Kind 中两端都在范围内的全部连接，包括起点之间和邻居之间的连接，不只列发现节点时经过的连接。遍历方向只决定范围与距离，不按它删去范围内的连接。按[直接连接](element:direct-connections)保留真实方向、关系三元组或引用位置和去重规则。关系总数和按 Kind 的计数以完整子图为准。

结果注明采用的范围和遍历条件，集合按稳定标识排序，不截断，不附 Definition 或 Contract，文本开头说明邻接不表示必须修改或验证。

### Section: Key Examples

#### 遍历方向和返回方向不同

只有 A → B、A → C、B → C 三条关系。从 A 出发一跳给 B、C 和全部三条关系。若 `apply` 出向连接 5 个邻居，起点和这 5 个邻居之间共有 9 条关系，`xirang model show-neighborhood apply --traversal-direction out` 返回这 9 条，包括 `semantic-delta` 以 `constrains` 指向 `apply` 的关系。

#### 混合遍历与逐步选择方向

从 `apply` 沿 `consumes` 到 `semantic-delta`，再由它在「操作类型与写出的内容」中的引用到 `element-declaration`。在两种连接各自都没有两跳内通路时，`--edges both --max-hops 2` 仍能找到它。

`model-diff` 与 `element-removal-plan` 都在正文引用 `results-and-diagnostics`。只沿正文引用从前者经 `results-and-diagnostics` 到后者，要先正向再反向。`--traversal-direction both` 可以走这两步，分别只查正向和反向再合并做不到。

#### 关系限制会改变最短距离

`review` 以 `precedes` 一跳到 `optimization`，两者又都以 `consumes` 指向 `agent-exchange`。只允许 `consumes` 时，双向展开两跳才到 `optimization`，不返回 `precedes`。再允许 `produces` 时，还可从 `agent-exchange` 逆 `produces` 到 `workspace`。只允许其中一种均不能走完后者这两步。

#### 多个起点与零跳

`xirang model show-neighborhood explore propose apply archive --max-hops 0` 只给这四个起点和它们之间已有的关系。`xirang model show-neighborhood apply --max-hops 2` 给出两跳范围及其完整子图。若从两个起点分别要两跳和一跳才能到 D，则展开两跳时 D 只列一次，距离为 1。
