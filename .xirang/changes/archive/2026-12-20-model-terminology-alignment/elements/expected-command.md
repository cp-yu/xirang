---
operation: MODIFIED
entity: element-declaration
identity: expected-command
kind: capability
parent: deterministic-operations
title: Expected Command
definition: Expected Command 定义 `xirang expected` 对活动 Change 的 Expected Semantic Model 的只读投影：默认只输出改动索引，按显式 identity 或显式 `--all` 输出期望状态内容，并以相对当前模型的 diff 呈现改动部分；它不写入项目文件、不修改模型或 Change、不持久化投影，也不替代 `check` 的校验。
---

## MODIFIED Sections

### Section: Business Logic

`xirang expected <change> [identities...] [--all] [--json]` SHALL 使用与 `check` 相同的编译器，对照 current Semantic Model 编译完整目标后投影。已初始化且无语义内容时使用有效空基准。

**改动索引。** 未给 identity 且未带 `--all` 时，命令 SHALL 只输出改动索引，不输出任何 Declaration、Contract 或 Kind 正文。文本首行写明 `Expected changes — <change>` 及图例（`+` added、`~` modified、`-` removed，不含正文），随后每个被改动对象一块：

- 首行为操作标记、entity 与 identity
- Element 另起一行写 `declaration:` 及被改动的 Declaration 字段名，声明未变时写 `unchanged`；再逐行列出被改动 Section 的标记与标题
- Relationship 写作 `source --kind--> target` 及操作标记；Relationship 的标识即其全部内容，索引中已完整

JSON 的 `data` 为 `{change, counts, objects}`。每个对象含 `entity`、`identity`、`operation`，Element 另含 `change: {declaration: [字段名], sections: [{title, operation}]}`，Element Kind 另含 `change: {fields: [字段名]}`；Relationship 对象为 `{entity: "relationship", operation, source, kind, target}`。Element 只改 Section 时 `operation` 为 `MODIFIED` 且 `change.declaration` 为空列表；`MODIFIED` 对象的 `change` SHALL 不为空。索引 SHALL 给出对象级计数：JSON 的 `counts` 为 `{objects, ADDED, MODIFIED, REMOVED}`，文本在图例后一行写 `counts: objects=<n> ADDED=<n> MODIFIED=<n> REMOVED=<n>`；有无改动以对象列表是否为空判断。Delta 为空（包括只有 `.delta-noop` 标记）时，文本输出全零计数与 `No change entries.`，JSON 的 `data.objects` 为空数组且计数均为 0，均以零退出。

**详情。** 给出一个或多个 identity 时，命令 SHALL 只输出这些对象，按参数顺序呈现；`--all` SHALL 依次输出索引中的全部对象。参数可以是 Element、Element Kind 或 Relationship Kind 的 identity；Relationship 不作为参数，其完整内容已在索引中，`--all` 中仍以三元组与操作呈现。所选对象未被 Delta 改动时 `operation` 为 `UNCHANGED`，输出其期望状态的完整内容。详情 SHALL 保留索引中的全部字段且含义不变，另加三部分：

- `target`：期望状态。Element 为 Declaration（kind、parent、title、definition）与按期望顺序的全部 Section；Element Kind 为其期望声明。每段正文只出现一次。按 identity 读取时每个 Section 给出全文；`--all` 时未改动 Section 写作 `{title, operation: "UNCHANGED", included: false}`，不输出正文。
- `change` 中的 `before`：只为 MODIFIED 与 REMOVED 的 Section、字段给出当前原文；ADDED 与未改动部分不带 `before`。
- `hierarchy`：`{basis: "expected", parent, children: [{identity, membership}]}`，表示期望模型中的位置，不表示变化。`membership` 取 `added`（期望中新归入该父节点）、`removed`（当前在该父节点下、期望中已不在）或 `unchanged`，与子元素自身的对象级 `operation` 无关。

文本详情以 `## <标记> <entity> <identity>` 开头，Element 首行注明声明是否改动；随后一行 `hierarchy (expected model; not changes): parent=<parent>; children=<列表>`，子项以 `(+)`、`(-)` 标出归属变化。MODIFIED 的字段与 Section 以带完整上下文的 unified diff 呈现，未变行只出现一次，`-` 行为当前内容、`+` 行为期望内容；ADDED 给出全文；未改动 Section 给出全文或在 `--all` 下只列标题；REMOVED Section 列在期望 Section 之后，以 `-` 行给出当前原文。每个 Section 只有一行标题。REMOVED Element SHALL 以 `-` 行给出其当前 Declaration 与 Contract；Element Kind 的 MODIFIED 部分以 diff 呈现，REMOVED 以 `-` 行给出当前内容。

JSON 以当前原文与期望全文表达改动，不内嵌 diff 文本。文本输出中的差异 SHALL 按字段与 Section 的原值比较，不在比较前裁剪或规范化空白：当前值与期望值不同（包括仅末尾空白不同）时出现对应的 `-`/`+` 行，期望值保留其末尾空白。命令帮助只说明调用方式与参数：`<change>`、`[identities...]`、`--all` 与 `--json`；shell 补全 SHALL 对 `<change>` 位置参数补全活动 Change。
