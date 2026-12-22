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

进入 Explore 时，Agent 先以单独一步取得[模型总览](element:arch-outline)的默认输出并直接完整读取，不筛选或截断。随后按 [Semantic Model 读取指导](element:model-reading-guidance) 沿相关分支和主题找到负责的承诺。提出方案、判断既有规则有问题或向用户提问之前，先查阅该主题的已有承诺。能说清哪些承诺已回答问题、方案依赖或改变哪些承诺时，停止展开。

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
