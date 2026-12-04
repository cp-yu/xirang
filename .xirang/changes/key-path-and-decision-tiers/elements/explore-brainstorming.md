---
entity: element-declaration
identity: explore-brainstorming
kind: element
parent: design-exploration
title: Explore Brainstorming
definition: Explore Brainstorming 定义 Explore 的设计澄清流程：通过项目证据、一次一问、方案比较和分段确认完善中间设计，委托必要的可行性实验并维护设计记录，交付 Design Summary。它不承担完整 Change 成文或正式项目实现。
---

## MODIFIED Sections

### Section: 一次一问的提问纪律

系统 SHALL 主动发现用户尚未考虑的决策点，包括适用的失败结果、事件竞争和时间起点或容差，不留给 Propose 编造，并按共享决策分级分流，不一律询问用户：

- 需要用户裁决的，SHALL 解释备选方案的可观察后果并给出有理由的推荐，每次只问一个问题，等待用户回答后再继续。
- 可推导默认值由系统自定，SHALL 在推导出后的下一次回复中附推导依据呈现；多条可一并呈现，并与下一个需用户裁决的问题一起发出，不单独停下等待，也不留到 Design Summary 统一说明。用户回复未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。
- 项目证据或实验能得出的事实先查证或实验，查不清才问。

推荐本身不构成确认。

- **单个问题等待**

  - 系统需要澄清多个方面
  - 系统先问第一个问题，等待用户回答后再问第二个问题

- **优先多选题**

  - 问题有明确的几个选项
  - 系统以多选题形式提问，而非开放式问题

- **已表达偏好不重复询问**

  - 用户最初说“当需要手机验证的时候，我再手动配置”，后又说“弹出让我处理就可以了”
  - 设计验证页处理时，系统不再询问是否由用户人工处理，而在下一次回复中说明“我根据前面‘弹出让我处理就可以了’推出：遇到验证页时弹出窗口交由你处理，你看一下是否 OK”

- **推导默认值批量呈现**

  - “同时只开一个验证窗口”“不共享验证会话”可从已确认意图与约束推出
  - 系统自定并附依据，与下一个需用户裁决的问题在同一回复中呈现，不逐条提问
  - 用户回答该问题而未反对这些推导时，按 Agent 推导记录，不标为用户确认

Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按上述决策分级澄清；询问时说明当前理解和疑点。用户已表达的偏好和要求（含最初请求）不重复询问，不采用固定问卷。

- **只表达意图**：用户说“我想更快地找到问题。”时，理解当前困难、使用情境与希望改善的结果，帮助探索路径，不猜定用户已选择方案。
- **只提出路线**：用户说“加一个缓存。”时，理解要解决的问题及为何想到缓存，辨别它是候选建议还是明确约束。
- **混合表达**：用户同时表达目标与路线时，辨别需保留的目标和可调整的路径。
- **信息已充分**：已有背景、目标与证据足以继续时，复用它们推进，不重复询问或强制实验。

### Section: Design Summary 生成

Explore SHALL 在设计确认和机制自查后生成 conversation-only Design Summary。自查 SHALL 用适用的边界或竞争事件序列检验不变量、时序与失败行为；能依据已确认设计修正的表达或推导错误由 Agent 修正，需要新决策时按共享决策分级处理，属于用户裁决的询问用户。Summary SHALL 保留决策的条件、数值、例外、时序与关键验收结果，区分确认、推荐、未决与用户明确排除的范围；当前目标依赖的未决决策不得以 Agent 自行延期方式放行。复杂语义模型变更 SHALL 明确记录适用的 decisions；窄修改 SHALL 至少汇总 problem、impact scope、approach 与 verification method；natural-language prose SHALL 跟随用户语言，canonical tokens、paths 与 commands SHALL 保持 canonical。 存在已确认设计记录时，输出前 SHALL 完整重载并完成冲突裁决、受影响结论重查；未决冲突与过期检查不能放行 Summary。

- **Semantic Model Design Summary**

  - 讨论涉及 Semantic Model structure
  - summary SHALL 使用 stable canonical terminology
  - SHALL 区分 authored semantic content、derived views 与 implementation evidence
  - MUST NOT 发明独立持久化 IR

- **Design Summary 存储**

  - summary 完成
  - SHALL 保留在 conversation
  - 用户未同意越过 Explore 的阶段计划时，呈现后停止，SHALL 由用户显式触发 propose
  - 用户已同意越过 Explore 的阶段计划时，告知阶段转变并按计划继续进入 Propose

- **复杂变更的 Design Summary 格式**

  - complex change 的适用设计段落已确认
  - summary SHALL 包含 architecture、components、data flow、technology、testing 与 risks 中适用部分

- **Design Summary 输出语言**

  - 用户主要使用非 English language
  - natural-language prose SHALL 跟随用户语言
  - canonical tokens、paths 与 commands SHALL 保持 canonical

- **窄修改的 Design Summary 格式**

  - narrow change 不需要独立 components、data flow 或 technology decisions
  - SHALL 至少汇总 problem、impact scope、approach 与 verification method

### Section: Explore 主代理维护设计与实验边界

Explore main agent SHALL 可检查证据、运行查询、提问、比较方案、通过 CLI 维护中间设计记录，并委托 Experimenter 设计与执行必要可行性实验。记录遵守 pending 自主维护及用户独占确认权；实验不形成正式项目实现。主 Agent 不直接编写完整 Change，不修改正式模型或普通生成工作面。不得保留阻止实验的统一只读能力限制。

获取影响面时 SHALL 先用 arch search 选择 focus identities，再用 identity-only arch impact 获取 refinement、Relationships 与 canonical paths，最后 batch arch query 读取判断所需的完整 Definitions 与 Contracts。实现证据由代码工具获取，不能从 Relationship adjacency 自动推断必须修改，也不能从 identity、title 或残余上下文猜测未读语义。

生成的 Explore skill SHALL 明确记录维护、实验委托和正式实现之间的权限边界；需要完整 Change 时交 Propose。

可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委托，主 Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

- **局部实验成功**：仅某接口能力得到验证时，使用该事实判断相关部分，不宣称整套方案已通过验证。
