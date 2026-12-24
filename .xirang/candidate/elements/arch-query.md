---
entity: element-declaration
identity: arch-query
kind: capability
parent: model-reading
definition: "arch query 是按稳定 identity 读取 current Semantic Model 中指定 Element 完整语义的能力。它提供完整的 Element Declaration 和 Contract 状态，也可提供 Element 自己的完整 Contract。发现相邻的 Element 属于影响分析。"
---

## Contract

### Section: 只读取指定的 Element

`xirang arch query <element-ids...>` 接受一个或多个稳定 identity。命令只读 current Semantic Model，去重后按稳定 identity 确定性排序，返回所有显式请求的 Element。不按文件路径猜测 identity。

只要一个 identity 不存在，整个请求就失败，不返回其他 Element 的部分结果。诊断 `ELEMENT_UNKNOWN` 指明未知的 identity，给出已存在的相近 identity，建议先用 [arch search](element:arch-search) 检索。

### Section: 完整声明与按需返回的契约

[文本与 JSON](element:results-and-diagnostics) 都标明所查的是 Element，并按请求的稳定 identity 给出完整 Declaration：identity、Kind、Definition 和 `parent`。父级标识是声明的一部分，不因此展开父级。只呈现框架语义，不把用户元数据当作契约属性。

结果分别说明 Kind 是否要求 Contract、Element 实际是否有 Contract、Section 数，以及本次是否包含正文。

- 省略 `--contract` 时，标明未包含，不返回 Section。文本提示加 `--contract` 取得正文。
- 指定 `--contract` 时，标明已包含。只从各请求的 Element 自身读取全部已有 Section 的标题和完整正文，包括示例。文本沿用 Contract 原文的 Section 标题写法。不从元数据、路径或其他 Element 推测正文。

两种方式都注明没有展开层级、关系与引用。文本指向 [arch impact](element:arch-impact) 取得这些信息。不附带子级、其他后代、关联的 Element 或任何未请求的 Element 的语义。

### Section: Key Examples

#### 要求、存在与本次返回是三件事

某 Kind 要求 Contract，另有用户元数据 `contractFormat: business-specification`。一个 Element 已写 4 个 Section。省略 `--contract` 时，文本与 JSON 都表明要求且已有 Contract、共 4 个 Section、本次未返回正文，不显示这个元数据字段。同一 Kind 的另一个 Element 尚未编写 Contract，查询时仍标明要求 Contract，但 `present: false`、`sectionCount: 0`。

#### 批量查询不向相邻的 Element 扩展

批量请求 `element-b`、`element-a`、`element-b`，其中 `element-a` 还有未请求的父级和子级。加 `--contract --json` 也只取得两个 Element 的声明与各自的全部 Section，按稳定 identity 排序，每个只列一次。`element-a` 的声明包含父级标识，但既不附父级的 Definition，也不列子级。

如果在同一请求中再加一个不存在的 `missing.element`，命令以非零退出，`ELEMENT_UNKNOWN` 指出 `missing.element` 并建议使用 `xirang arch search`。已找到的 Element 也不输出。
