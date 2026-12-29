---
identity: direct-connections
operation: ADDED
parent: model-reading
definition: 直接连接查询分别回答哪些 Element 以什么关系相连、项目怎样定义这些关系，以及某个 Element 的语义在哪里被直接引用。它保留方向与引用位置，不扩展间接连接。
---

## ADDED Sections

### Section: 直接参与和方向

`xirang model list-relationships` 和 `xirang model list-references` 默认分别查询[所选模型](element:model-reading)中的全部 Relationship 和全部正文引用。给出 `--element <identity>` 只取该 Element 直接参与的项，不包含仅在邻居之间的连接。指定 `--direction` 必须同时指定 `--element`：

- `out`：它为关系起点或引用方。
- `in`：它为关系终点或被引用方。
- `both`（默认）：两者的并集，不重复计入同一项。

连接按稳定标识确定性排序，保留实际方向，不附 Element 正文。没有符合条件的项时成功返回空集合。

### Section: 关系及其定义

按[关系的有向三元组](element:relationships)返回 `source`、`kind`、`target`。可单独用 `--relationship-kind <identity>` 筛选，也可与参与方及方向组合。未指定时不限 Kind，重复指定时匹配其中任意一种。已声明但无实例时返回空集合，未声明时报错。

`xirang model list-relationship-kinds` 一次给出全部 Relationship Kind 的 identity 和完整 `definition`，包括没有实例的声明，不附实例。需要组合时由调用方处理。

### Section: 正文引用的位置

按[正文引用](element:model-structure)列出引用方、被引用方及引用所在的 Definition 或具体 Section 标题。示例归入所在 Section。同一引用方、同一目标、同一位置只列一次，不计出现次数。不同位置分别列出，不追踪间接引用，不将引用当作 Relationship。

### Section: Key Examples

#### 直接参与和邻域不同

`apply` 发出 5 条关系、收到 4 条，邻居之间另有 4 条。`xirang model list-relationships --element apply --direction out` 给 5 条，选 `in` 给 4 条，省略方向给 9 条，不是[一跳子图](element:model-neighborhood)中的 13 条。若发出和收到的正文引用位置分别为 24 和 28 处且不重叠，直接双向查询给 52 处。

#### 同一引用可以有不同位置

A 在 Definition 和 `Business Logic` 中引用 D，B 在多个示例中引用 D，C 在 `Exception Handling` 中引用 D，E 只引用 B。`xirang model list-references --element D --direction in` 列出 A 的两个位置、B 的 `Key Examples` 一次、C 的一个位置，不列 E。`git-extension` 在「选择隔离方式」和「将本次工作转入独立工作树」都引用 `apply` 时，两个位置都列出。
