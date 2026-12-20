---
operation: ADDED
entity: element-declaration
identity: decision-record
kind: element
parent: decision-record-mechanism
title: Decision Record
definition: Decision Record 是由 [Decision Record 机制](element:decision-record-mechanism) 维护的独立决策依据。它以条目、已确认结构及相关模型基准表达当前意图、决定、依据与范围，支持脱离会话形成和核对 Change 或 Candidate。它不替代实施计划或 Semantic Delta。
---

## ADDED Sections

### Section: 以条目与结构两部分表达确认内容

Decision Record 文件通过 frontmatter 中的 `entity: decision-record` 声明类型。文件头保留语义基准指纹及适用的 Change 绑定，正文用 `schemaVersion: 4` 标明结构版本。条目的决定状态相互独立，同一记录可以同时包含待定、采纳和排除的条目。

记录 SHALL 包含条目与结构两部分。每个条目具有稳定标识 `identity`、nature（normative 或 informative）、decision（pending、accepted 或 excluded）及自由文本 content，可用多行文本保留条件、例外、具体例子和必要依据，不设 examples、counterexamples、timing 等固定细节子字段。nature 表达内容性质，decision 表达决策状态，不等同于用户亲自确认：可推导默认值已附依据呈现、用户回复时未反对的，允许标为 accepted，content 必须标明“Agent 推导、用户未反对”。尚未呈现或用户尚未回复的推导不因此成为 accepted。除这一例外，采纳或排除由用户决定。nature 与 decision 相互独立；有条目不等于已确认，更不等于实现义务。

结构部分按 Semantic Model 的形状，以语义标识 表达 Element Declarations、Relationships、Element Kinds、Relationship Kinds；Relationship 使用 source、kind、target。纳入结构部分即表示用户已确认该对象及出现的字段，只保存已确认结构目标。未确认方案留在 pending 自由文本中，不要求先结构化，不引入第二套 identity，也不要求完整目标模型。Build 与 Change 形成共享格式，使用独立实例。

- 只确认一个行为条件即可保存 accepted 条目，不要求先补全 hierarchy。
- 待确认 Element parent 记入 pending 自由文本；用户确认后才纳入结构部分。
- informative 实验依据不因实验成功成为 accepted normative 设计。

采纳后约束项目或某次 Change 的要求 SHALL 用 `normative`，背景、理由及证据用 `informative`。在 `content` 中写清适用范围，同一条目可同时含本次演进与长期要求。

### Section: 结构部分表达目标状态

结构部分的每个对象 SHALL 表达用户确认后的目标状态；删除 SHALL 以 `removed: true` 显式标出。未出现在结构部分的对象只表示尚未确认，SHALL NOT 解释为删除。记录 SHALL NOT 保存 ADDED / MODIFIED / REMOVED 操作；新增或修改由 CLI 对照当前模型推导并报告，编译时再生成带 operation 的 Delta。Element Declaration MAY 只含已确认的字段；后续字段确定时若需修改已确认字段，SHALL 经用户裁决。

- **未提及不等于删除**

  - 记录结构部分只含 Element A，而当前模型还有 Element B
  - B 视为尚未确认，不生成删除。

- **显式删除**

  - 用户确认删除 Element C
  - 结构部分以 identity C 加 `removed: true` 表达，编译为 REMOVED Delta 条目。

- **部分确认的 Declaration**

  - 用户只确认 Element D 的 parent 与 kind，definition 未定
  - 记录只含这两个字段；之后 definition 确定时发现 parent 需调整，经用户裁决后修改，并标为修改已确认字段。

- **模型变化后重新推导**

  - 记录对象时当前模型不含该对象，之后另一 Change 已加入同一对象
  - CLI 按新模型重新推导为修改或一致，不保留过时的操作标签。

### Section: 保持标识稳定和内容最新

Record SHALL 以文件名称作为唯一标识符，条目与结构对象保留各自的稳定语义标识。格式修复 SHALL 保留原有绑定、用户确认、决策状态与相关模型基准，不是重新确认或刷新基准；不可核实的内容由用户裁定。记录 SHALL 表达最新设计与决策状态，局部更新保留无关内容，不累积相互冲突的对话版本，不要求 revision history 或整体 readiness，不引入记录或条目修订号。

重命名后使用新文件名，未变条目标识不变。获用户允许修订已采纳条目时保存最新内容，不并列保留冲突版本，也不通过降为 pending 绕过确认。

### Section: 保存相关 Semantic Model 基准快照

记录 SHALL 保存相关 Semantic Model 的内容基准，以区分捕获时没有语义内容、已有语义内容及之后的相关变化。相关语义标识包括结构部分的对象及显式关联的 identity，SHALL NOT 以自然语言猜测完整依赖范围；CLI 比较能确定的上下文变化，其结果不是语义覆盖证明。

- **首次 Build 或 Change 无 current Semantic Model**

  - 已初始化工作区内，首个 Change 或 Build 尚无 current Semantic Model
  - 基准记录为空，允许保存已确认设计；安全空目录的增减不构成语义变化。

- **模型损坏不等于缺失**

  - current Semantic Model 存在但解析或校验失败
  - 返回错误，不以不存在的基准继续写入。

- **上下文变化可见**

  - 记录捕获后关联的模型上下文发生变化
  - 报告变化与可用差异，消费者重查相关结论，不宣称自动判断语义冲突。

### Section: 仅作为形成来源与历史记录

记录 SHALL 为 Build 或 Propose 提供形成、修订与核对依据，不属于 Change Artifacts，也不替代遗漏的计划或规范。Change 的绑定记录可用于核对已确认结构，目标语义仅由 Semantic Model 与 Semantic Delta 决定。归档后的记录只作形成历史。Build 来源快照按原名和原始字节绑定审阅版本并进入 Build history，不进入 current Semantic Model。

### Section: 按 Change 绑定并归档

Change-context Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定由 Propose 在开始处理目标 Change 时建立；Snack 不绑定 Record。绑定只确定归属，不表示接受或归档；绑定后 Record 仍是活动记录，Explore、Propose 可按确认规则继续更新，阶段切换不改变绑定或活动状态。除非用户明确授权通过 `record discard` 丢弃，绑定的 Record SHALL 保持活动直至其 Change 归档。丢弃会从活动集合移除该 Record，使其不再属于任何 Change，不形成归档副本。交付和放弃均随 Change 原样归档当时仍绑定且活动的 Record，不解绑或放回活动记录。Build Record 不绑定 Change；Build 将其原样复制为 Candidate 来源快照，活动 Record 仅在 Candidate 成功提升且其字节与已审快照完全一致时清理，提升失败或活动 Record 在复制后发生变化时保留。

- **一个 Change 绑定两份记录**

  - Change C 先后绑定 r1 与 r2
  - 两份均属于 C；之后用户回到 Explore 修改 r1，r1 仍绑定 C 且保持活动。

- **放弃时直接归档**

  - 绑定 r1 的 Change C 以 `--abandon` 归档
  - r1 随 C 原样归档，不再出现在活动记录中；之后重做需新建 Record。

- **显式丢弃已绑定记录**

  - 用户明确授权丢弃已绑定的 r1，`record discard` 成功
  - r1 不再是活动记录或 C 的绑定记录；之后归档 C 不创建 r1 的归档副本。

- **Build 复制后又修改**

  - Build 已复制 Record b 为 Candidate 来源快照，用户随后又修订 b
  - 提升成功后 b 与快照字节不同，b 保留为活动记录。
