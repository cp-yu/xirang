---
entity: element-declaration
identity: decision-record
kind: element
parent: decision-record-mechanism
definition: Decision Record 是由 [Decision Record 机制](element:decision-record-mechanism) 维护的独立决策依据。它以条目、已确认结构及相关模型基准表达当前意图、决定、依据与范围，支持脱离会话形成和核对 Change 或 Candidate。它不替代实施计划或 Semantic Delta。
---

## MODIFIED Sections

### Section: 以条目与结构两部分表达确认内容

文件头必填 `entity: decision-record` 和 `semanticModelFingerprint`，可选 `baseCommit` 和适用的 Change 绑定 `change`，不接受其他字段。YAML 正文用 `schemaVersion: 5` 标明版本，包含 `context`（`build` 或 `change`）、`entries` 和 `structure`。条目的决定状态相互独立，同一记录可以同时包含待定、采纳和排除的条目。

记录 SHALL 包含条目与结构两部分。每个条目具有稳定标识 `identity`、nature（normative 或 informative）、decision（pending、accepted 或 excluded）及自由文本 content，可用多行文本保留条件、例外、具体例子和必要依据，不设 examples、counterexamples、timing 等固定细节子字段。nature 表达内容性质，decision 表达决策状态，不等同于用户亲自确认：可推导默认值已附依据呈现、用户回复时未反对的，允许标为 accepted，content 必须标明“Agent 推导、用户未反对”。尚未呈现或用户尚未回复的推导不因此成为 accepted。除这一例外，采纳或排除由用户决定。nature 与 decision 相互独立；有条目不等于已确认，更不等于实现义务。

结构部分按 Semantic Model 的形状，以语义标识表达 Element Declaration、Relationship、Element Kind、Relationship Kind；Relationship 使用 source、kind、target。纳入结构部分即表示用户已确认该对象及出现的字段，只保存已确认结构目标。未确认方案留在 pending 自由文本中，不要求先结构化，不引入第二套 identity，也不要求完整目标模型。Build 与 Change 形成共享格式，使用独立实例。

- 只确认一个行为条件即可保存 accepted 条目，不要求先补全层级。
- 待确认 Element parent 记入 pending 自由文本；用户确认后才纳入结构部分。
- informative 实验依据不因实验成功成为 accepted normative 设计。

采纳后约束项目或某次 Change 的要求 SHALL 用 `normative`，背景、理由及证据用 `informative`。在 `content` 中写清适用范围，同一条目可同时含本次演进与长期要求。

## ADDED Sections

### Section: 标识已复核的模型状态

每份记录用一个 `semanticModelFingerprint` 标识创建或最近一次显式刷新时工作区的 Semantic Model。创建和显式刷新使用有效语义计算指纹，包括尚未提交的修改，不随非语义存储差异、无关代码提交或安全空目录的增减而变化。已初始化且没有语义内容是有效的空状态，与非空模型可区分；模型损坏不是空状态。格式迁移保留原指纹，不将文件内容指纹视作已经复核的语义指纹。

`baseCommit` 是取得基准时项目所在 Git 检出的完整提交标识，仅供追溯，不证明该提交与工作区模型一致。不能取得提交时省略。基准大小与模型对象数量和正文长度无关，不保存模型快照、对象清单、字段摘要或 `relatedIdentities`。`structure` 只表达已确认的目标结构，不用作变化检测范围。

## REMOVED Sections

### Section: 保存相关 Semantic Model 基准快照
