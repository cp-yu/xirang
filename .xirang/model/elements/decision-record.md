---
identity: decision-record
parent: change
definition: Decision Record 是跨会话、跨阶段传递意图、决定、理由和适用范围的决策依据。它用条目、已确认的结构和模型基准表达当前设计，供形成、修订和核对 Change 或 Candidate 时使用。它独立于 Change 制品和 Semantic Model，不替代计划或规范。
---

## Contract

### Section: 记录的标识与格式

在 Build、Explore 和 Propose 中，Agent 用 Decision Record 传递意图、决定、理由与适用范围。[Semantic Model Build](element:semantic-model-build) 和 Change 的记录格式相同，分别维护。

文件名是记录的唯一标识。改名后用新文件名，条目和结构对象保留各自的稳定标识。用户可以直接编写或编辑合法记录。CLI 按实际内容校验文件头和正文：

- 文件头必填 `entity: decision-record` 和 `semanticModelFingerprint`。可选字段只有 `baseCommit` 和适用的 Change 绑定 `change`。
- YAML 正文写明 `schemaVersion: 6` 和 `context`（`build` 或 `change`），包含条目 `entries` 和已确认的结构 `structure` 两部分。两者不能同时为空。

记录表达最新的设计与决策状态，不累积相互冲突的对话版本，不要求修订历史或整份记录的就绪判断。记录和条目都没有修订号，调用方也无须提供修订号。

### Section: 条目的性质与决定状态

每个条目都须显式写明稳定的 `identity`、内容性质 `nature`、决定状态 `decision` 和正文 `content`。缺少决定状态时不能默认已确认。正文写清适用范围，同一条目可以同时包含本次演进与长期要求。

性质与状态相互独立，不能由条目存在就推定用户已确认或需要实施。

- 采纳后约束项目或某次 Change 的要求用 `normative`。
- 背景、理由和证据用 `informative`，包括实验事实。

各条目的决定状态相互独立。同一份记录可以同时有待定（`pending`）、已采纳（`accepted`）和已排除（`excluded`）的条目。在 Build、Explore 和 Propose 中，Agent 可以主动把待确认的问题、假设和建议记为待定并随讨论维护。方案尚未选定时，即使实验已经证实可行，也不能据此标为已采纳。

采纳或排除由用户决定。唯一的例外是可推导的默认值：只有按 [Agent 的决策分级](element:agent)已视为接受时，才可以记为 `accepted`。正文写明“Agent 推导、用户未反对”，不能写成用户确认。

### Section: 条目保留哪些内容

按[共同的写作要求](element:writing)简明记录关键设计，优先保存用户明确要求记录的材料。`content` 用自由文本，可以写多行，不把示例、反例或时序分成固定字段。

- 保留决定中的条件、数值、例外、时序、重要的价值判断、方案取舍和实施约束。正反例和用户确认的措辞按原文完整保存，包括对模型和提示词的具体修改。
- 分析和证据只保留理解决定所需的部分。需要保留的 Agent 解释和理由另写为 `informative` 条目，不混入确认原文。
- 已排除的方案保留必要内容与排除理由。

### Section: 只记录已确认的结构

`structure` 按 [Semantic Model](element:semantic-model) 的结构和 identity 表达用户确认的 Element Declaration、Relationship Kind 和 Relationship。`elements` 按标识记录 `parent`、`definition`、`tags`、`note` 中确认的字段。`relationshipKinds` 按标识记录已确认的 `definition`。`relationships` 按 `source`、`kind`、`target` 的有向三元组独立记录。

写入一个对象就表示用户确认了该对象及写出的字段。只确认了部分 Declaration 字段时，只写这些字段。每个写出的字段必须是已确认的完整目标值。只确认职责或关系含义时写入 `entries`；只有定义本身得到确认才把原文写入 `definition`。只要求增加一个标签不等于确认整个集合。

尚未确认的结构方案用 `pending` 条目的自由文本表达，无须预先结构化或补全整个模型，也不为结构对象另设一套标识。只确认了一个行为条件，也能把它记为 `accepted`，无须先补全层级。

记录表达最终应当有什么。未提及的对象表示尚未确认，不表示删除。用户确认删除时，写出标识和 `removed: true`。记录不保存操作类型。CLI 对照 current Semantic Model 推导并报告新增、修改、删除或一致，编译为 [Semantic Delta](element:semantic-delta) 时才生成带 `operation` 的条目。

### Section: 随决定局部更新

在 Build、[Explore](element:explore) 和 [Propose](element:propose) 中，Agent 通过 [Decision Record 的命令](element:decision-record-operations)操作记录，不直接改写受管文件。维护记录的授权不包括实施、修改 current Semantic Model 或写入其他项目文件。

用户确认即授权记录相应内容。除用户明确豁免外，随确认局部写入，保留无关内容。第一次有内容需要保存时即可创建非空记录，列表为空不是免记的理由。

[Apply](element:apply) 中取得的裁决由 Agent 在 Propose 中记录，同一轮审查的裁决一起处理。写入前不展示整份拟保存内容，也不另请用户授权保存。

新陈述与已有确认矛盾时，先说明影响，请用户裁决，不默认以最新陈述为准。实质修改、删除已采纳或已排除的内容，改变其状态，或修改已确认的结构字段，都要事先取得用户允许。不能先降为 `pending` 再自行改写。获准后保存修订的结果。[格式修复](element:decision-record-operations)不代替修订设计、重新确认或刷新基准。

更新成功且没有返回内容时，按退出码判断结果；需要核对时显式请求差异。只向用户报告本次写入的要点和决策状态变化，单独指出对已确认内容的修改。不重贴未变化的内容，不要求 CLI 返回计数，也不向用户播报计数。

### Section: 模型基准

`semanticModelFingerprint` 标识创建记录或最近一次显式刷新时工作区的整个 Semantic Model。它取决于有效语义，包括未提交的修改，不受非语义的存储差异、无关代码提交或安全空目录的增减影响。已初始化且没有语义内容是有效的空状态，有别于非空模型。损坏的模型不是空状态。

`baseCommit` 是取得基准时项目所在 Git 检出的完整提交标识，无法取得时省略。它只供追溯，不能证明该提交与工作区的模型一致。

基准大小与模型对象数量、正文长度无关，不保存模型快照、对象清单或字段摘要。`structure` 不限定变化检测范围。修复格式时保留原基准，不能把文件内容的指纹当成已经复核的语义指纹。

### Section: 恢复设计与复核决定

首次接手、上下文丢失和交接前，Agent 都要掌握适用记录完整的当前内容。可以复用已掌握且仍有效的内容，局部补读按条目选择。按需查询模型变化或校验结构，无须每次连用全部读取命令。

新对话首次完整读取，或先前没有向用户展示过仍有效的依据概述时，用自然语言概述全部已确认内容和待决问题。不播报文件名、摘要值、成功状态或计数。同一对话中的普通读取不重复全量展示。

Agent 核对记录的自然语言内容是否完整、有无冲突。发现无效内容或实际矛盾时，说明问题、影响和必要的调和，未决意图由用户裁决。按变化的内容复核决定和依赖它的结论：

- CLI 提示模型变化时，在依赖已有决定或交接之前，对照 current Semantic Model 与记录判断影响。
- 只有核实没有影响或解决全部影响后，才显式刷新基准，可单独刷新或与相应修订一起提交。刷新不代替复核或用户授权。仅追加其他决定不算完成复核。复核依据的模型或决定又有变化时，重新检查受影响的结论。
- 决定改变时，依赖原条件、结构位置或其他旧决定的设计、Design Summary 和语义判断立即失效，无关结论仍有效。使用方找出受影响的结论，按最新记录重新核实后才能再用。即使期间不用，也要在相关交接前完成复核。

### Section: 交接前核对记录

在 Build、Explore 和 Propose 中，每次交接前都对照确认时的对话，逐项核实规范性确认。已有部分记录不能证明后来的确认也已保存。遗漏的先补录，直至本次记录的处理符合以下恰好一种情形：

1. 已完整保存应记录的内容。
2. 用户明确豁免记录。写明豁免和理由，供后续核对。独立 Explore 写入 Design Summary，Build 按[构建依据的要求](element:semantic-model-build)记录。之后新增规范性确认时，重新决定是否记录，不沿用先前的豁免。
3. 本次确认不含规范性内容，明确声明这一点。

不能用沉默或创建空记录代替上述处理。仍有规范性确认既未记录也未获豁免时，停止交接。

### Section: 核对成文结果

Agent 在 Propose 和 Build 中，直接比对适用的完整确认依据和实际写成的内容。先解决影响结果的待定问题，不适用或没有影响的事项说明理由。只有适用且已采纳的规范性要求才写成承诺。

- 按 [Change 写作](element:change-authoring)规定的归属，核对 [Change Plan](element:change-plan) 是否完整表达本次演进的改进目标、方案、实施与验证要求。持续要求直接对照 [Expected Semantic Model](element:expected-semantic-model) 核实。Build 则核对完整的 [Candidate](element:candidate)。
- 在要求所属的位置保留已确认的条件、数值、时序、例外和具体结果。区别仅供讨论的例子与已确认的规范场景，持续适用的规范场景原样或同等具体地写进 `Key Examples`。
- 按 identity 将已确认的结构编入相应模型。已有语义一致的部分无须另写 Delta。

结构校验通过不能代替 Agent 对语义的核对。无须逐项提交每个细节的位置或摘录，CLI 也不生成或核验语义覆盖文件、覆盖指纹或覆盖状态。

### Section: 绑定与归档

一份 `change` 记录至多绑定一个 Change，一个 Change 可以绑定多份记录。Agent 在 Propose 开始处理相应活动 Change 时，通过[绑定命令](element:decision-record-operations)建立绑定。`build` 记录不绑定 Change，其来源快照与活动记录的处置见 [Semantic Model Build](element:semantic-model-build)。

绑定只确定归属，不表示采纳或归档。切换阶段不改变绑定或活动状态，Agent 在 Explore 和 Propose 中仍可按确认规则更新。Change Plan 可以引用绑定记录，但记录不属于 Change 制品，不能补足计划或规范中遗漏的要求。Expected Semantic Model 只由 current Semantic Model 与 Semantic Delta 决定。

除非用户明确授权并通过 `record discard` 丢弃，绑定记录一直保持活动，直至其 Change [归档](element:archive)。丢弃后从活动记录中移除，不属于任何 Change，也不产生归档副本。交付与放弃都随 Change 原样归档当时仍绑定且活动的记录，不解绑、不放回活动记录。归档记录只作形成历史。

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
