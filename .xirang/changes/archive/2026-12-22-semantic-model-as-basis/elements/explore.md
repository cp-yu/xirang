---
entity: element-declaration
identity: explore
kind: element
parent: intent-first-path
definition: Explore 是 Intent-first Path 中基于 Semantic Model 与项目证据澄清意图、范围、影响和设计的活动。它随用户确认维护中间设计，独立探索交付 Design Summary，受已有设计问题触发时交付该问题及相关决定的解决结果，不编写完整 Change 或实现项目。
---

## ADDED Sections

### Section: 以 Semantic Model 为设计依据

Explore SHALL 以 Semantic Model 中已确认的项目意图为依据：理解项目有哪些概念、职责与关系，从已有概念、能力和规则出发形成方案，判断哪些问题已有答案、方案符合或会改变哪些承诺。

进入 Explore 时，Agent 先以单独一步取得[模型总览](element:arch-outline)的默认输出并直接完整读取，不筛选或截断。从 Propose 或 Apply 返回 Explore 时，复用已完整读取且仍有效的总览和相关依据，只补读解决当前问题所缺的内容。随后按 [Semantic Model 读取指导](element:model-reading-guidance) 沿相关分支和主题找到负责的承诺。提出方案、判断既有规则有问题或向用户提问之前，先查阅该主题的已有承诺。能说清哪些承诺已回答问题、方案依赖或改变哪些承诺时，停止展开。

用户的新意图可以改变既有承诺。Agent 指明会改变哪一条及其后果，由用户决定。实现代码只说明现状，不能代替或覆盖模型中的承诺。

使用中发现模型缺失、过时或不清楚时，Agent SHALL 说明问题。相应 Element 本来就要修改的，在同一 Change 中一并改善，并在 Design Summary 中说明；否则由用户决定是否纳入。Explore 只确定模型如何演进，由 Propose 写入 Semantic Delta。

### Section: Key Examples

#### 逐步确定语义范围

- 用户意图涉及尚未定位的模型概念
- Explore 从模型总览选择相关分支并逐层展开，结合主题检索找到负责的 Element，再以 `arch impact` 发现邻接范围，以 `arch query --contract` 取得所需的完整语义
- 每次扩大读取都回答一个明确的设计问题

#### 保留完整语义读取

- 选定 Element 的 Definition 或 Contract 影响判断
- Explore 查询该 stable identity 的完整语义
- 检索片段、impact identity、旧摘要或实现证据不得代替该读取

#### 全局恢复有明确触发条件

- 整体模型理解已丢失、上下文压缩或需要全局结构诊断
- Explore 重新读取模型总览并展开所需分支；仍不足时才显式展开全部层级、Relationships 与 Metamodel
- 全部展开不是普通探索的默认入口

#### 已有承诺回答了问题

- 讨论改变证据路径的格式，[Framework Identity](element:framework-identity) 已规定不得仅因旧用法存在就要求兼容层
- Agent 在提出建议前读到该承诺，默认建议不为旧格式提供兼容，并指明依据
- 尚未完成的旧委派如何处置仍有实质取舍时，请用户裁决该取舍，而不是询问是否需要兼容

#### 方案会改变既有承诺

- 用户希望某命令默认省略一部分内容，而该命令的 Contract 要求完整返回
- Agent 指出会改变的承诺、它的作用和改变后的影响，由用户决定

#### 只作为依据读取的 Element 表述不清

- 本次 Change 不需要修改该 Element
- Agent 说明不清楚之处，由用户决定是否纳入，不自行扩大范围

## MODIFIED Sections

### Section: 识别语义影响面

Explore SHALL 结合 Semantic Model 的 Elements、Relationships、Element Contracts 与授权项目证据识别影响面。先确定与设计相关的 Element，再用影响 projection 发现邻接范围，只查询判断所需的完整语义。Explore 不得自动读取影响分析返回的全部 Element Contracts。

在已初始化但没有语义内容的工作区，首次 Explore SHALL 接受普通模型查询返回的有效空结果，基于用户意图与授权项目证据识别拟建范围，按确认即记录，不要求先 Build。current Semantic Model 存在但无效时不得以空基准记录确认。

### Section: 一次一问并比较方案

Explore 结合本次意图与适用项目要求完善设计，即使用户未重述既有要求。把抽象质量目标展开为相称的保障方案与可观察结果，主动识别影响行为的失败、边界、竞争事件与实现取舍，按 [Agent](element:agent) 的决策分级处理。需要用户裁决的决策通过一次一问与方案比较推进，并由用户确认选择；Agent 给出推荐与可观察后果，不将推荐当作确认。适用的关键验收结果随设计确认，完整制品留给 Propose。

- **存在多个合理方案**

  - 不同方案具有不同权衡
  - Explore 比较方案并一次请求一个用户决策

Agent 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口按上述决策分级澄清，先解决后续选择所依赖的术语分歧；询问时说明当前理解和疑点。不采用固定问卷。

Agent 在推荐或采纳方案前，独立判断方案的可行性及能否在约束下达成预期结果，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。决定改变时，按 [Decision Record 机制](element:decision-record-mechanism) 复核受影响的结论，最迟在再次使用或交接前完成。

### Section: 随确认维护决策依据

发现相关记录、需保存影响设计的 pending 问题/假设、产生未豁免的设计确认、用户要求记录或修订、Summary 前发现记录缺口时，Explore SHALL 加载共享 Decision Record 机制的指导。按协议主动维护 pending 内容，用户确认后立即通过 `xirang record` 局部更新；不等待用户要求记录，不另行索要持久化授权。推导默认值的接受条件和记录性质遵循 [Agent](element:agent) 的决策分级。修改已确认内容须用户允许，写入后只报告变化与概况。

Explore SHALL 在入口运行 `xirang record list` 发现当前记录。首次接手、恢复或输出 Summary 前取得必要的完整当前记录；无法确认状态或发生相关 drift 时重新获取依据。普通讨论按需读取条目，复用当前内容，不在每次局部更新前机械重读；需要核对更新时检查 CLI 返回的差异。

发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时，SHALL 重新读取完整记录与状态，并重建受影响的模型或项目证据。记录变化使受影响设计与 Summary 需重查。输出 Summary 前仍须核对已确认意图完整写入记录或明确豁免，不核对记录条目在目标 Delta 中的编译覆盖，并落定已持久化记录、用户明确豁免或无 normative 内容声明之一；不创建空记录，不默认豁免。
