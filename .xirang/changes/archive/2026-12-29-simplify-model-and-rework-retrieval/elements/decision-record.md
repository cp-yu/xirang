---
identity: decision-record
---

## MODIFIED Sections

### Section: 记录的标识与格式

在 Build、Explore 和 Propose 中，Agent 用 Decision Record 传递意图、决定、理由与适用范围。[Semantic Model Build](element:semantic-model-build) 和 Change 的记录格式相同，分别维护。

文件名是记录的唯一标识。改名后用新文件名，条目和结构对象保留各自的稳定标识。用户可以直接编写或编辑合法记录。CLI 按实际内容校验文件头和正文：

- 文件头必填 `entity: decision-record` 和 `semanticModelFingerprint`。可选字段只有 `baseCommit` 和适用的 Change 绑定 `change`。
- YAML 正文写明 `schemaVersion: 6` 和 `context`（`build` 或 `change`），包含条目 `entries` 和已确认的结构 `structure` 两部分。两者不能同时为空。

记录表达最新的设计与决策状态，不累积相互冲突的对话版本，不要求修订历史或整份记录的就绪判断。记录和条目都没有修订号，调用方也无须提供修订号。

### Section: 只记录已确认的结构

`structure` 按 [Semantic Model](element:semantic-model) 的结构和 identity 表达用户确认的 Element Declaration、Relationship Kind 和 Relationship。`elements` 按标识记录 `parent`、`definition`、`tags`、`note` 中确认的字段。`relationshipKinds` 按标识记录已确认的 `definition`。`relationships` 按 `source`、`kind`、`target` 的有向三元组独立记录。

写入一个对象就表示用户确认了该对象及写出的字段。只确认了部分 Declaration 字段时，只写这些字段。每个写出的字段必须是已确认的完整目标值。只确认职责或关系含义时写入 `entries`；只有定义本身得到确认才把原文写入 `definition`。只要求增加一个标签不等于确认整个集合。

尚未确认的结构方案用 `pending` 条目的自由文本表达，无须预先结构化或补全整个模型，也不为结构对象另设一套标识。只确认了一个行为条件，也能把它记为 `accepted`，无须先补全层级。

记录表达最终应当有什么。未提及的对象表示尚未确认，不表示删除。用户确认删除时，写出标识和 `removed: true`。记录不保存操作类型。CLI 对照 current Semantic Model 推导并报告新增、修改、删除或一致，编译为 [Semantic Delta](element:semantic-delta) 时才生成带 `operation` 的条目。

### Section: 校验绑定记录的结构

单项和批量 [Change 校验](element:change)都对照该 Change 成功编译的同一份完整 Expected Semantic Model，逐份核对绑定记录的 `structure`。没有绑定记录时跳过。不能用局部编译的结果证明一致。记录不参与合成模型，校验 current Semantic Model 不读取 Change 的记录。

- 按 identity 定位 Element、Relationship Kind 或有向 Relationship。确认存在的对象必须存在，`removed: true` 的对象必须不存在。
- 只比较明确写出且仍有语义的字段，包括显式的 `parent: null`。标签按[完整集合](element:element-declaration)忽略顺序和大小写比较，空集合不同于未提供字段；备注和定义按具体文本核对。确认辅助信息只约束成文内容，不赋予它规范效力。未提及的对象和未指定的字段不受约束。
- 任一绑定记录不能安全读取、格式非法或结构不一致，该 Change 都校验失败。诊断指明来源；结构冲突还指出对象的 identity、字段、预期与实际差异。

核对只读，不写回记录或结果，不生成证明文件。[Candidate 的校验](element:candidate)使用 Build 的来源快照。

### Section: Key Examples

#### 只确认边界与确认具体修改

用户只确认某个 Element 负责生成与交付，记录保留职责边界，不补写一段已确认的 Definition。用户确认新增该 Element 及其 `parent` 和 `note` 后，在结构部分按标识只写这两个字段。后来确认具体 Definition 和一段提示词时，完整保留该字段和提示词的准确措辞。若确定 Definition 时发现需要调整 `parent`，先请用户裁决，改后单独标出对已确认字段的修改。

#### 确认意图与确认字段值

只要求给订单服务增加「交易」标签时，把要求写进条目，不锁定其他标签。完整集合确定为「交易」「订单」时才能写入 `structure.elements` 的 `tags`。备注需解释历史背景也是条目，只有确认具体文字后才写 `note`。只确认某种关系含义，不把自行起草的文字当成已确认定义。

#### 用户回答了同一回复中的另一个问题

Agent 附依据说明推导出的默认值“同时只开一个验证窗口”。用户答复另一个问题而未反对这一项，Agent 可以记为 `accepted`，注明“Agent 推导、用户未反对”。用户随后推翻该默认值时，按新意见修订。

#### 模型变化后重新推导

记录确认新增 A、删除 C，没有提及 current Semantic Model 中的 B。C 以标识和 `removed: true` 表示，编入 Delta 时为 `REMOVED`，不生成删除 B 的条目。若另一 Change 已先加入 A，CLI 按新的模型将 A 判为修改或一致。

#### 多份记录与部分确认

记录确认 `payment` 的 `parent` 为 `order`，完整模型中却是 `account`。即使两种层级各自合法，`xirang check <change>` 和批量校验中该 Change 都失败，指出记录、`payment`、`parent`、`order` 和 `account`，不比较未确认的 `definition`。修正后，若第二份绑定记录确认删除的 Relationship Kind 仍存在，校验仍失败。移除该 Kind 且完整模型合法时通过。未绑定和其他 Change 的记录不参与核对。

#### 返回探索后放弃 Change

C 先后绑定两份记录。回到 Explore 修改第一份时，两份仍活动且绑定 C。用户明确授权丢弃第一份并成功丢弃后，以 `--abandon` 归档 C，只有第二份原样随 C 归档。两份都不在活动记录中。以后重做需新建记录。

#### 没有规范性确认

本次讨论只留下说明性材料、备选比较和未被选用的建议。交接时明确声明本次没有规范性确认，不要求为此建立记录。

#### 具体值不能泛化

确认“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行”，验收标准就要保留 A、C、ABC、ACD、AB 和各自结果。只说“一个事件覆盖全部当前标签，另一个只覆盖部分标签”不够。确认每路候选上限 K 可配置、默认 32 时，写出的机制也要保留默认值 32。

#### 同一限制的两种适用范围

“本次改造不得引入新的第三方依赖”和“项目不得引入新的第三方依赖”都可以是已采纳的规范要求。前者落实到本次方案，后者须在 Expected Semantic Model 中成立。current Semantic Model 已完整表达后者时，无须为它另写 Delta。
