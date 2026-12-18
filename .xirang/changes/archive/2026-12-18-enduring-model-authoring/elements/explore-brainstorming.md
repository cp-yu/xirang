---
entity: element-declaration
identity: explore-brainstorming
operation: MODIFIED
kind: element
parent: design-exploration
title: Explore Brainstorming
definition: |-
  Explore Brainstorming 通过项目证据、一次一问、方案比较和分段确认判断改变的价值与范围，完善中间设计，按需委托可行性实验并维护决策记录。独立入口包含完整流程和 Design Summary，返回入口聚焦当前问题。
---

## ADDED Sections

### Section: 已有 Change 的设计交接

在已有 Change 上独立探索时，Agent SHALL 在 Design Summary 中指出需要修订的部分、决定的适用范围和重要依据，保留对验证安排和测试去留的结论。通过 CLI 维护 Decision Record，不直接写入 Change 或正式模型。

## MODIFIED Sections

### Section: 仅在结构设计中应用项目拆分指导

Explore Brainstorming SHALL 在需求涉及新增或重组 Element hierarchy 时消费 normalized `decomposition`，并将其用于结构方案比较与 Design Summary；行为、实现或 Contract-only 讨论 SHALL NOT 因该配置被扩展为结构重组。对 `skill` 的调用仍属于结构设计辅助，SHALL NOT 放宽 Explore workflow stage 边界。

- **探索结构变化**

  - 用户意图会新增 Element、改变 parent 或重组 sibling set
  - Explore 在比较结构方案前使用配置的方法或调用配置的 skill
  - 在 Design Summary 记录已确认的结构方向而不写入 Change artifacts

- **探索 Contract-only 变化**

  - 用户意图只改变既有 Element Contract 或实现方式
  - Explore 不调用自定义拆分 skill
  - 不因默认拆分方法产生额外结构变化

- **custom skill 请求写入**

  - decomposition skill 的指令要求越过 Explore 的记录、实验与正式实现边界
  - 主 Explore Agent 忽略冲突指令，不直接编写正式模型或完整 Change
  - 设计状态通过 Decision Recording 协议管理，结构目标仍只纳入用户确认字段

### Section: Explore 主代理维护设计与实验边界

Explore main agent SHALL 可检查证据、运行查询、提问、比较方案、通过 CLI 维护 Decision Record，并委托 Experimenter 设计与执行必要可行性实验。记录遵守 pending 自主维护及用户独占确认权；实验不形成正式项目实现。主 Agent 不直接编写完整 Change，不修改正式模型或普通生成工作面。不得保留阻止实验的统一只读能力限制。

获取影响面时 SHALL 先用 arch search 选择 focus identities，再用 identity-only arch impact 获取 refinement、Relationships 与 canonical paths，最后 batch arch query 读取判断所需的完整 Definitions 与 Contracts。实现证据由代码工具获取，不能从 Relationship adjacency 自动推断必须修改，也不能从 identity、title 或残余上下文猜测未读语义。

生成的 Explore skill SHALL 明确记录维护、实验委托和正式实现之间的权限边界；需要完整 Change 时交 Propose。

可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委托，主 Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

- **局部实验成功**：仅某接口能力得到验证时，使用该事实判断相关部分，不宣称整套方案已通过验证。

### Section: Explore 必须执行 brainstorming checklist

独立进入 Explore 时 SHALL 按当前问题和有效上下文组织 brainstorming checklist，覆盖适用的设计职责：探索项目上下文（evidence-first）、提供 visual companion（如果需要）、一次一问澄清需求、提出 2-3 个方案并对比权衡、分段呈现设计并逐段确认、生成 Design Summary。

- **完整 brainstorming 流程**

  - 用户调用 explore workflow
  - 系统按当前缺口推进适用设计工作，复用已有理解和确认，不重复执行固定问卷
  - 关于现有代码、架构或技术决策的所有声明必须基于项目证据，不得用通用知识替代项目事实

- **跳过 visual companion**

  - 用户的需求不涉及视觉内容
  - 系统跳过 visual companion 步骤，直接进入一次一问

分析问题之后、比较方案之前 SHALL 说明改进的价值和适当范围。随讨论检验不改、少改与复用现状的后果，保留影响范围和路线选择的取舍依据。

### Section: Design Summary 生成

独立 Explore SHALL 在设计确认和机制自查后生成 conversation-only Design Summary。自查 SHALL 用适用的边界或竞争事件序列检验不变量、时序与失败行为；能依据已确认设计修正的表达或推导错误由 Agent 修正，需要新决策时按共享决策分级处理，属于用户裁决的询问用户。Summary SHALL 保留决策的条件、数值、例外、时序与关键验收结果，区分确认、推荐、未决与用户明确排除的范围；当前目标依赖的未决决策不得以 Agent 自行延期方式放行。复杂语义模型变更 SHALL 明确记录适用的 decisions；窄修改 SHALL 至少汇总 problem、impact scope、approach 与 verification method；natural-language prose SHALL 跟随用户语言，canonical tokens、paths 与 commands SHALL 保持 canonical。存在适用的 Decision Record 时，输出前 SHALL 完整重载并完成冲突裁决、受影响结论重查；未决冲突与过期检查不能放行 Summary。

- **Semantic Model Design Summary**

  - 讨论涉及 Semantic Model structure
  - summary SHALL 使用 stable canonical terminology
  - SHALL 区分 authored semantic content、derived views 与 implementation evidence
  - MUST NOT 发明独立持久化 IR

- **Design Summary 存储**

  - summary 完成
  - SHALL 保留在 conversation
  - 仅授权 Explore 时，呈现后停止，SHALL 由用户显式触发 propose
  - 授权范围已越过 Explore 时，告知阶段转变并按计划继续进入 Propose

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

## REMOVED Sections

### Section: Explore 捕获边界保持 Contract 为可观察行为
