---
entity: element-declaration
identity: design-record
operation: MODIFIED
kind: element
parent: collaboration-structure
title: Decision Recording
definition: |-
  Decision Recording 是在模型构建和项目演进中共同维护意图、决定、理由与适用范围的协作机制。它以独立的 Decision Record 传递确认依据，区别于作出设计选择、划分模型层级及编写最终制品。
---

## MODIFIED Sections

### Section: 条目写入标准

[Decision Record](element:confirmed-design-record) SHALL 让未参加对话的读者理解用户意图、决定、依据和每项决定的适用范围。待确认条目保留问题、假设或建议；重要的价值判断、方案取舍和实施约束随决定传递，保留条件、数值、例外、时序及原样正反例。用户明确要求保留的材料优先保存，不以 Agent 的重要性判断省略。理由与实验事实以 informative 保存，不升格为规范义务；已排除方案仅保留必要内容与理由。

已确认的组件结构 SHALL 写入结构部分，未确认结构方案先以 pending 条目的自由文本表达，不提前结构化，不混入未确认字段。

- 用户以“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行（缺少 C）”对齐规则：同时保留规则与例子原文，不能只记概括。
- 用户确认新增 Element、parent 与 kind：写入结构部分；尚未确认的候选 parent 只记 pending。
- 实验测得某方案可行：记录实验依据，方案是否采纳仍由用户决定。

### Section: 保持依赖设计一致

Decision Record 变化时，使用方 SHALL 标识受影响的设计、Summary 与语义判断，要求消费者重载并重新检查；未受影响内容保持不变，不得复用已经失效的确认。

- **记录修订使结论失效**

  - 一个已确认条件或结构位置被修订
  - 依赖旧条目的设计、Summary 与语义判断不再视为有效，重新核对后才能继续交接。

### Section: 在交接前落定记录决策

Decision Recording SHALL 在形成过程交接前落定恰好一个记录决策：已持久化记录、用户明确授予的豁免、或本次确认不含 normative 内容的声明。交接前 SHALL 对照确认对话检查各规范性确认均已记录或明确豁免；已有部分记录不覆盖后续遗漏的确认，缺失时先补录。存在 normative 确认而三者皆缺时 SHALL 停止交接。豁免 SHALL 由用户授予并将其理由记录于 Design Summary（Explore）或 `build.md`（Build）与 provenance。SHALL NOT 以静默跳过代替任何一态，SHALL NOT 为满足决策而创建空记录，并在后续新增 normative 确认时重新开启已豁免的决策。

- **有规范确认却未落定决策**

  - 已确认设计含至少一条 normative 确认，且既无记录也无豁免
  - 停止交接并先补录；用户拒绝记录时记录其豁免与理由
  - 不创建空记录，也不以无记录继续

- **用户授予豁免**

  - 用户明确表示本次不建立记录
  - 记录该豁免及其理由，进入 Design Summary 或 `build.md` 与 provenance 并可被下游验证
  - 后续新增 normative 确认时重新开启记录决策

- **本次无规范内容**

  - 已确认设计仅含说明性材料、备选讨论或未被选用的建议
  - 显式声明本次无 normative 内容，不要求建立记录

### Section: 按写作规则编译细节

消费者 SHALL 只把适用且已采纳的规范要求编成承诺。针对本次演进的目标、方案、实施和验证要求在 Change Plan 中完整表达；持续要求直接核对 Expected Semantic Model。Build 对照完整 Candidate。每项要求在所属位置保留确认的条件、数值、时序与例外。用于讨论的例子和确认的验收场景分开；持续有效的规范场景原样或等价具体地写成 `Key Acceptance Cases` 中的案例。结构对象按身份编入相应目标，已有语义一致时无需差量。

Propose 与 Build SHALL 直接对照适用的完整确认依据与实际成文结果。影响目标的 pending 问题先解决，不适用或无影响项说明理由；结构通过不代替语义核对，无需逐细节提交位置或摘录。

### Section: Key Acceptance Cases

编译后的目标 SHALL 保留已确认场景、数值与结果。
#### Acceptance Case: 具体标签不泛化
记录确认“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行”，则验收区保留 A、C、ABC、ACD、AB 及各自结果，只写“一个事件覆盖全部当前标签，另一个只覆盖部分标签”不足以覆盖该场景。
#### Acceptance Case: 默认上限不泛化
记录确认每路候选上限 K 可配置、默认 32，则目标机制写明默认值 32，而不是“存在一个可配置上限”。

#### Acceptance Case: 适用范围不同

“本次改造不得引入新的第三方依赖”和“项目不得引入新的第三方依赖”都可为 accepted normative。前者落实到本次方案，后者须在目标模型中成立；后者已由当前模型完整表达时无需另写差量。
