---
identity: semantic-delta
parent: change
definition: Semantic Delta 是一个 Change 相对 current Semantic Model 声明的一组 Semantic Delta Entry。它表达模型内容或组织的变化，与 current Semantic Model 共同确定唯一的 Expected Semantic Model。本次演进的理由、方案和落实安排属于 Change Plan。
---

## Contract

### Section: 怎样确定演进后的模型

把同一个活动 Change 的全部 Entry 一起应用到同一份 current Semantic Model，得到完整的 [Expected Semantic Model](element:expected-semantic-model)。不从 [Change Plan](element:change-plan) 推断缺失的语义，也不把 Delta 源文件作为附加模块复制进模型。操作类型与变更历史只属于 Change，不进入 Expected Semantic Model 或交付后的模型。

按 [Change 写作](element:change-authoring)确定哪些改动写入 Delta。即使项目持续遵守的要求不变，模型的组织也可以改变。Entry 集合为空时，Expected Semantic Model 就是 current Semantic Model。反过来，即使两者相同，Delta 也可能包含 Entry，例如 `MODIFIED` Section 的正文与原文相同。

按[模型结构](element:model-structure)区分合法的空模型与损坏的模型。合法空模型以空集为基准；基准的记法、结构或引用有误，或来源不安全、不可读时，不能改用空集，也不能靠本次 Entry 补成合法基准。即使从空集开始，全部 Entry 合成的结果也要符合完整模型的规则。

### Section: 操作类型与写出的内容

先对照 current Semantic Model 核对每个 Entry 的标识和操作类型。只接受以下三种：

| 操作类型 | 前提 | 内容 |
|---|---|---|
| `ADDED` | 对象不存在 | 新增完整的对象。新增 Element 时按层级规则确定父级，给出非空 Definition 和自己的 Contract。省略的可选字段在结果中不存在。新增 Project Root 时，`parent` 的默认值遵循 [Element Declaration](element:element-declaration) 的规定。 |
| `MODIFIED` | 对象存在 | Section 写出完整正文；其他对象只写要改变的字段，未写出的字段保持原值。 |
| `REMOVED` | 对象存在 | 移除整个对象。除操作类型外只给出识别该对象所需的信息。 |

`xirang check` 和读取预期语义的命令对不满足表中前提的 Entry 一律报错。只有[交付时](element:semantic-delta-application)才对已生效的新增和移除作例外处理。

修改字段时，`null` 删除可选字段，必填字段不能删除。`tags` 整体替换，不逐项操作；`tags: []` 保留字段。`parent: null` 表示 Project Root。改变 Definition、父级、标签或备注时，用 `MODIFIED` 修改 Declaration，保留 identity。改变 identity 则移除原对象，新增完整的新对象。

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

不移除 Declaration 时，移除部分 Section 就保留其余 Contract 正文。如果全部移除且没有新增，Element 仍存在，因缺少 [Contract](element:element-contract) 报 `ELEMENT_CONTRACT_MISSING`，不能写入该结果。

只有显式移除 Declaration 才移除整个 Element，Contract 随它一起移除。移除后仍有后代、Relationship 或其他引用依赖该 Element 时，[完整模型校验](element:model-structure)报告失效的父级、关系端点或正文引用并阻止交付，不级联删除。要逐项列出包括间接后代在内的全部未解决依赖，用[删除计划](element:element-removal-plan)。

### Section: 联合校验的范围

[Change 校验](element:change)先检查两个分区的记法、操作类型与标识前提，再合成完整的 Expected Semantic Model。声明、Section 和关系操作按实际来源分别诊断，合并判定。按[模型结构](element:model-structure)联合校验全部声明、层级、关系、Contract 和正文引用。每个保留或新增的 Section 都检查结果全文，未修改的也一样；移除的 Section 没有要检查的新正文。记录不参与合成模型。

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

frontmatter 只用 `identity: console` 定位，在 `## MODIFIED Sections` 下写出已有 Section 的完整新正文，只有该 Section 改变。再写 `definition` 时因缺少 `operation` 被拒绝。加上 `operation: MODIFIED` 后，Definition 和 Section 一起改变，原 `parent: tools` 保留。

只改 Definition 时，若拼成 `defintion`，整个 Entry 被拒绝，即使同时正确修改了 `parent` 也不应用。只改父级时保留标识和 Definition，重新检查层级。

#### 省略、删除和空列表

原有 `tags: [CLI, 查询]`，修改时省略字段保持原值；写 `[查询, CLI]` 不构成变化；写 `[CLI]` 则替换集合，增加「检索」时写 `tags: [CLI, 查询, 检索]`；写 `tags: []` 置空但保留字段，写 `tags: null` 则删除字段。可同时用 `note: null` 删除备注。`definition: null` 被拒绝。

#### 移除关系不等于移除声明

只改 `extends` 的定义时，顶层写 `identity: extends`、`operation: MODIFIED` 和完整新定义，不列实例。

仅修改实例时，在 `identity: extends` 下只给 `git-extension` 指向 `apply` 的实例写 `operation: REMOVED`，不删除声明。若移除 `depends-on`，`order-service` 指向 `pricing-service` 和 `inventory-service` 的两条实例都要明确移除。此后另一 Change 又增加了实例，未处理就不能交付删除声明的 Change。

#### 新增时的父级与字段错误

新增 Element 使用 current Semantic Model 中不存在的 identity，完整声明包含 identity、父级和 Definition。新增 Project Root 时，省略 `parent` 与写 `parent: null` 等效。新增非根 Element 时缺少父级，或新增第二个 Project Root，校验失败。把 `parent` 错拼为 `parnt` 时，诊断指出非法字段，不能只报告出现多个 Project Root。新增时缺少 `definition` 或修改时把它留空，诊断都指出 identity、字段和来源位置。

#### 注释中的标题和块后的操作

新增 `Real rule`，正文有普通段落和一段 HTML 注释。注释内另起一行的 `### Section: Commented example` 不产生 Section，也不算正文。预览和交付后回读都只有 `Real rule`；模型和归档中的 Delta 都保留注释原文。

`<div>` 块内单独一行的三个反引号不打开 Markdown 围栏，放在 HTML 注释里也一样。块结束后真正的 `## RENAMED Sections` 仍触发 `DELTA_OPERATION_UNSUPPORTED`。预览和交付都失败，不写模型、不移动活动目录。

#### 注释与包含注释记号的属性

Section 只含 `<!-- 待补充 -->` 时报告 `SECTION_EMPTY`。只含 `<span title="<!--">保留记录。</span>` 时通过，属性里的 `<!--` 不开启注释。

#### 既有正文为空

「下单」的正文是「订单金额必须大于零。」，「退款」只含 `<!-- 待补充 -->`。只修改或移除「下单」都因保留空的「退款」而失败。补齐「退款」或只移除「退款」可通过该项；移除全部 Section 却保留 Element 则失败。

### Section: 分区与操作的归属

Change 的制品定义、状态、依赖和 Hook 都以 `semantic-delta` 标识这份制品。用 `xirang hooks --read semantic-delta.before` 读取对应的[挂接点](element:extensions)，不修改模型、Change 或配置。

`.xirang/changes/<change>/` 沿用[模型的分区和记法](element:model-structure)，只写实际涉及的内容。按分区、类别和标识定位，分别声明操作，合成后联合校验。

| 分区 | Entry 作用于 | 操作类型写在哪里 |
|---|---|---|
| `elements/` | Element Declaration，包括层级位置 | Markdown 文件的 frontmatter `operation` |
| `elements/` | Element Contract 中的 Section | 同一文件正文中的操作分节 |
| `relationships/` | Relationship Kind 声明 | YAML 顶层的 `operation` |
| `relationships/` | 一条有向 Relationship | `relationships` 中这一项的 `operation` |

一个 Element 的声明和 Section 可在同一文件中一起或分别改变。只改声明时正文为空。只改 Section 时 frontmatter 只写 `identity`，不写 `operation` 或其他声明字段。

两个分区都没有 Delta 源文件时，以 `.delta-noop` 声明没有改动。它是完成标记，不是 Entry。缺少这个标记时，`xirang check` 报错，指出没有 Delta 并说明允许的 Section 操作；读取预期模型和[交付](element:archive)不因缺少标记而失败。只定位已有 Element 而不声明任何操作的文件可以通过校验，不产生 Entry，也无需这个标记。

### Section: 关系声明与实例分别演进

在 `relationships/` 中，每个涉及的 Kind 一份 YAML，顶层 `identity` 定位 [Relationship Kind](element:relationships)。

- 只在修改声明时写顶层 `operation`。`ADDED` 和 `MODIFIED` 给出完整非空的 `definition`，`REMOVED` 不写定义。只改定义不重列实例。
- 只增删实例时，顶层只写 `identity` 和 `relationships`。列表每一项只写 `source`、`target` 和 `operation`（`ADDED` 或 `REMOVED`）。同一文件可同时有声明与实例操作。没有声明操作却写声明字段时报错。
- 移除 Kind 时须显式移除全部实例。合成后还有实例指向该 Kind，完整模型校验失败，不级联删除。移除最后一个实例而未声明移除 Kind 时，保留声明和空列表。

### Section: 外部工具的读取与微调

外部工具可按活动 Change 的 Delta 来源取得改动前后的完整模型文件，不限于差异行。一个关系文件同时呈现声明和相应状态下的全部实例。

工具提交选定来源对应的完整预期文件时，CLI 将 Element 的 `definition`、Section、`tags` 和 `note` 的编辑转换成相对基准的 Delta。其他修改（包括标识、父级、关系声明和实例）忽略并明确说明。未编辑的变动保留。按[字段相等规则](element:model-structure)判断实际变化，撤销仅由本 Change 新增的可选字段时去掉该项新增；删除基准原有字段时写 `null`。

重新编译并校验包含拟写回内容的完整 Change，包括[任务引用](element:tasks-document)与[绑定结构](element:decision-record)。通过后才原子替换选定的 Delta 源文件，不改其他来源或 current Semantic Model；失败保留原文件。最后一次成功写入生效，先前打开的文件可能覆盖后来的编辑。
