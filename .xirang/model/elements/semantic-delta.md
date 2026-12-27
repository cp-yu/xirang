---
entity: element-declaration
identity: semantic-delta
kind: element
parent: change
definition: Semantic Delta 是一个 Change 相对 current Semantic Model 声明的一组 Semantic Delta Entry。它表达模型内容或组织的变化，与 current Semantic Model 共同确定唯一的 Expected Semantic Model。本次演进的理由、方案和落实安排属于 Change Plan。
---

## Contract

### Section: 怎样确定演进后的模型

把同一个活动 Change 的全部 Entry 一起应用到同一份 current Semantic Model，得到完整的 [Expected Semantic Model](element:expected-semantic-model)。不从 [Change Plan](element:change-plan) 推断缺失的语义，也不把 Delta 源文件作为附加模块复制进模型。操作类型与变更历史只属于 Change，不进入 Expected Semantic Model 或交付后的模型。

按 [Change 写作](element:change-authoring)确定哪些改动写入 Delta。即使项目持续遵守的要求不变，模型的组织也可以改变。Entry 集合为空时，Expected Semantic Model 就是 current Semantic Model。反过来，即使两者相同，Delta 也可能包含 Entry，例如 `MODIFIED` Section 的正文与原文相同。

按[模型结构](element:model-structure)区分合法的空模型与损坏的模型。合法空模型以空集为基准；基准的记法、结构或引用有误，或来源不安全、不可读时，不能改用空集，也不能靠本次 Entry 补成合法基准。即使从空集开始，全部 Entry 合成的结果也要符合完整模型的规则。

### Section: 三个分区怎样承载 Entry

Change 制品定义、状态、依赖和 Hook 都以 `semantic-delta` 标识这份制品。用 `xirang hooks --read semantic-delta.before` 读取对应的[挂接点](element:extensions)，不修改模型、Change 或配置。

每个 Semantic Delta Entry 以实体类别和 identity 定位一个对象，并声明操作类型。`.xirang/changes/<change>/` 沿用模型的分区和单元记法，按实际改动使用：

| 分区 | Entry 作用于 | 操作类型写在哪里 |
|---|---|---|
| `metamodel/` | Element Kind 或 Relationship Kind | 各自单元 frontmatter 的 `operation` |
| `elements/` | Element Declaration，包括层级位置 | 单元 frontmatter 的 `operation` |
| `elements/` | Element Contract 中的 Section | 同一单元正文中所属的操作分节 |
| `relationships/` | 一条有向 Relationship | 每条 Relationship 自己的 `operation` |

一个 Element 的 Declaration 和任意多个 Section 可以在同一单元中一起改变，也可分别改变。只改 Declaration 时正文为空。Declaration 不变时，frontmatter 只写 `entity: element-declaration` 与 `identity` 来定位宿主，不写 `operation` 或其他字段。只改 Relationship 时不写 Element 的 Entry。

三个分区都没有 Delta 源单元时，以 `.delta-noop` 声明没有改动。它是完成标记，不是 Entry。缺少这个标记时，`xirang check` 报错，指出没有 Delta 并说明允许的 Section 操作；`xirang expected` 和[交付](element:archive)不因缺少标记而失败。只定位已有 Element 而不声明任何操作的单元可以通过校验，不产生 Entry，也无需这个标记。

### Section: 操作类型与写出的内容

先对照 current Semantic Model 核对每个 Entry 的标识和操作类型。只接受以下三种：

| 操作类型 | 前提 | 内容 |
|---|---|---|
| `ADDED` | 对象不存在 | 新增完整的对象。省略的可选字段在结果中不存在。新增 Project Root 时，`parent` 的默认值遵循 [Element Declaration](element:element-declaration) 的规定。 |
| `MODIFIED` | 对象存在 | Section 写出完整正文；其他对象只写要改变的字段，未写出的字段和说明正文保持原值。 |
| `REMOVED` | 对象存在 | 移除整个对象。除操作类型外只声明实体类别和 identity。 |

`xirang check` 和 `xirang expected` 对不满足表中前提的 Entry 一律报错。只有[交付时](element:semantic-delta-application)才对已生效的新增和移除作例外处理。

修改字段时，`null` 表示删除该字段，必填字段不能删除或留空。Element 的 `parent: null` 表示它是 Project Root。改变 Element 的 Kind、Definition 或父级时，用 `MODIFIED` 修改 Declaration，保留 identity。改变 identity 则移除原对象，新增完整的新对象。

按 [Relationship 的有向三元组](element:relationships)确定 identity，只允许 `ADDED` 和 `REMOVED`。Delta 中重复列出同一三元组也会被拒绝。

同一类别、同一 identity 在一份 Delta 中只能声明一次操作类型。重复声明时，校验报告冲突，不按来源顺序选取其一。只允许该类别和操作类型定义的字段；一个字段非法就拒绝整个 Entry，不单独应用其中合法的部分。

### Section: 按宿主与标题修改 Section

Delta 以 [Section](element:section) 为单位改变 Contract。按宿主 Element 的 identity 和 `### Section: <标题>` 定位。标题不能附加以空格分隔的 Markdown 闭合井号。去掉首尾空白后，标题不能为空，匹配时区分大小写并要求完全相同。同一 Contract 在 Expected Semantic Model 中出现重名的 Section 时，校验报错。

- `## ADDED Sections` 下写新增 Section 的标题和全部正文。新 Element 也可以新增 Section。
- `## MODIFIED Sections` 下保留原来的准确标题，以修改后的全部正文替换原文。仍然成立的内容和示例都要写出，未写入的部分不保留。
- `## REMOVED Sections` 下只列被移除的标题。移除理由与迁移安排写进 Change Plan。改标题时，在这里列旧标题，在 `## ADDED Sections` 下写新标题和完整正文。

正文直接陈述演进后成立的规范，不叙述前后变化。[示例](element:example)随整个 `Key Examples` Section 一起修改，不单独声明操作类型。只取消部分示例时，从完整的新正文中省去它们。被移除的 Section 和删除叙述都不进入 Expected Semantic Model。

非空正文必须属于操作分节中的有效 Section，游离的正文报错，不能丢弃。没有条目的操作分节要省略。写出空分节时，校验报告结构错误并提示省略该分节；`.delta-noop` 不是空分节。

### Section: 移除 Section 与移除 Element 的区别

不移除 Declaration 时，移除部分 Section 就保留其余 Contract 正文。显式移除全部 Section，且没有剩余、新增或修改的 Section 时，只清除 Contract，保留 Declaration 和稳定的 identity。结果取决于 [Element Kind](element:metamodel) 的契约策略：

- `optional`：Element 单元只含 frontmatter 中的 Declaration，正文没有 `## Contract`。
- `required`：完整模型校验报 `ELEMENT_CONTRACT_MISSING`，不能写入清空后的结果。

只有显式移除 Declaration 才移除整个 Element，Contract 随它一起移除。移除后仍有后代、Relationship 或其他引用依赖该 Element 时，[完整模型校验](element:model-structure)报告失效的父级、关系端点或正文引用并阻止交付，不级联删除。要逐项列出包括间接后代在内的全部未解决依赖，用[删除计划](element:arch-plan-remove)。

### Section: 联合校验的范围

[Change 校验](element:change)先检查三个分区中的记法、操作类型与 identity 前提，再合成完整的 Expected Semantic Model。结构和 Contract 的来源分别诊断，合并判定。按[模型结构](element:model-structure)联合检查完整模型，并按其中规定的范围检查 Section 正文。Kind 改动时，按[新约束](element:metamodel)重新核对全部相关实例。记录不参与合成模型。

Section 映射到宿主后，检查的是改动后的完整正文，不是只检查修改行。移除没有要检查的新正文。

### Section: Markdown 中的结构与正文

current Semantic Model、Delta、改动投影、校验与[交付](element:semantic-delta-application)按相同的 Markdown 边界识别操作分节、Section 和字面示例。结构标记只在 Markdown 允许该结构的位置生效。LF、CRLF 与 CR 不改变判断。

Markdown 识别出的 HTML 块整体保留。不解释标签含义，也不把 `script`、`template` 或注释的状态延续到其他 Markdown 节点。校验不改变模型或归档中的 Markdown 原文。

按 [Section 的正文规则](element:section)判空。遇到 `SECTION_EMPTY` 时，说明需要正文并给出合规示例。

### Section: 定位和修正无效的 Entry

任一来源失败，整体校验失败；其余可解析的内容仍可用于查明问题。Change 校验的错误、警告和提示（`info`）都指向来源文件和能可靠确定的结构化位置，无法确定的位置按[结果与诊断](element:results-and-diagnostics)处理。错误还给出适用的修正指引，包括期望结构、示例标题和命令。缺少必需的 Section 时给出最小骨架并指向共享的写作指导。

- 操作前提不满足时，指出操作类型、identity 和来源位置。重复新增 Section 时建议改用 `MODIFIED`；修改不存在的 Section 时指出标题并建议 `ADDED`；宿主不存在时说明无法修改；删除不存在的 Section 也报错。
- 遇到 `## RENAMED Sections`，报 `DELTA_OPERATION_UNSUPPORTED`，提示先移除原标题再新增。[工作指导](element:guidance)按 identity 说明上述单元记法。
- 引用未知 Element 时，指出语义错误和引用方的实际来源路径。引用所在的 Declaration、Section 或 Relationship 来自 Delta 时指出 Delta 路径，沿用 current Semantic Model 时指出 current Semantic Model 的路径。不修改 current Semantic Model。
- 字段不合法时指出对象的 identity、字段和位置。没有 `operation` 却写了 Declaration 字段时，说明要修改则加 `operation: MODIFIED`，否则删掉该字段。其他情况下列出可用字段。Element 单元的修复示例在新增时展示完整内容，其余情形展示怎样修改已有 Element。

### Section: Key Examples

#### 修改字段与修改 Section 可以合在一起

单元只用 `entity: element-declaration` 和 `identity: console` 定位，再在 `## MODIFIED Sections` 下写出一个已有 Section 的完整新正文，只有该 Section 改变。再写 `definition` 时，因缺少 `operation` 被拒绝。加上 `operation: MODIFIED` 后，Definition 和 Section 一起改变，原有的 `kind: capability` 和 `parent: tools` 保留。

如果只改 Declaration 并且只写 `definition`，只有 Definition 改变。把它拼成 `defintion` 时，整个 Entry 被拒绝，即使同时正确修改了 `parent` 也不应用。只改 `parent` 时，identity、Kind 和 Definition 不变，重新检查层级和 Metamodel 约束。新父级存在且其他约束满足时，校验通过。

#### 省略、删除和空列表

Element Kind `service` 的 `parents` 为 `[system]`。修改时不写该字段，仍只允许 `system`；写 `parents: null`，父级 Kind 不受限制；写 `parents: []`，不允许任何父级 Kind。对 Element 写 `definition: null` 则因删除必填字段被拒绝。

#### 新增时的父级与字段错误

新增 Element 使用 current Semantic Model 中不存在的 identity，完整声明包含 identity、Kind、父级和 Definition。新增 Project Root 时，省略 `parent` 与写 `parent: null` 等效。新增非根 Element 时缺少父级，或新增第二个 Project Root，校验失败。把 `parent` 错拼为 `parnt` 时，诊断指出非法字段，不能只报告出现多个 Project Root。新增时缺少 `definition` 或修改时把它留空，诊断都指出 identity、字段和来源位置。

#### 注释中的标题和块后的操作

新增 `Real rule`，正文有普通段落和一段 HTML 注释。注释内另起一行的 `### Section: Commented example` 不产生 Section，也不算正文。预览和交付后回读都只有 `Real rule`；模型和归档中的 Delta 都保留注释原文。

`<div>` 块内单独一行的三个反引号不打开 Markdown 围栏，放在 HTML 注释里也一样。块结束后真正的 `## RENAMED Sections` 仍触发 `DELTA_OPERATION_UNSUPPORTED`。预览和交付都失败，不写模型、不移动活动目录。

#### 注释与包含注释记号的属性

Section 只含 `<!-- 待补充 -->` 时报告 `SECTION_EMPTY`。只含 `<span title="<!--">保留记录。</span>` 时通过，属性里的 `<!--` 不开启注释。

#### 既有正文为空

已有 Section B 为空。只修改 A 且新正文有效时，不因 B 失败。同时修改 B 而仍将它留空时，拒绝整个 Change。移除 B 时只检查移除是否合法，不检查被移除的正文。
