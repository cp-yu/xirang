---
operation: MODIFIED
entity: element-declaration
identity: explore-brainstorming
kind: element
parent: design-exploration
title: "Explore Brainstorming"
definition: "Explore Brainstorming 通过项目证据、一次一问、方案比较和分段确认完善中间设计，按需委托可行性实验并维护设计记录。独立入口包含完整流程和 Design Summary，返回入口聚焦当前问题。"
---

## MODIFIED Sections

### Section: Explore 必须执行 brainstorming checklist

独立进入 Explore 时 SHALL 按当前问题和有效上下文组织 brainstorming checklist，覆盖适用的设计职责：探索项目上下文（evidence-first）、提供 visual companion（如果需要）、一次一问澄清需求、提出 2-3 个方案并对比权衡、分段呈现设计并逐段确认、生成 Design Summary。

- **完整 brainstorming 流程**

  - 用户调用 explore workflow
  - 系统按当前缺口推进适用设计工作，复用已有理解和确认，不重复执行固定问卷
  - 关于现有代码、架构或技术决策的所有声明必须基于项目证据，不得用通用知识替代项目事实

- **跳过 visual companion**

  - 用户的需求不涉及视觉内容
  - 系统跳过 visual companion 步骤，直接进入一次一问

### Section: Design Summary 生成

独立 Explore SHALL 在设计确认和机制自查后生成 conversation-only Design Summary。自查 SHALL 用适用的边界或竞争事件序列检验不变量、时序与失败行为；能依据已确认设计修正的表达或推导错误由 Agent 修正，需要新决策时按共享决策分级处理，属于用户裁决的询问用户。Summary SHALL 保留决策的条件、数值、例外、时序与关键验收结果，区分确认、推荐、未决与用户明确排除的范围；当前目标依赖的未决决策不得以 Agent 自行延期方式放行。复杂语义模型变更 SHALL 明确记录适用的 decisions；窄修改 SHALL 至少汇总 problem、impact scope、approach 与 verification method；natural-language prose SHALL 跟随用户语言，canonical tokens、paths 与 commands SHALL 保持 canonical。 存在已确认设计记录时，输出前 SHALL 完整重载并完成冲突裁决、受影响结论重查；未决冲突与过期检查不能放行 Summary。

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

### Section: Explore 捕获边界保持 Contract 为可观察行为

独立 Explore 在已有 change 上发现 insight 时 SHALL 以 Semantic Model 分类 future capture target：Element Contract 变化进入宿主 Element 的 Contract，graph facts 进入 Semantic Delta，implementation decisions 进入 scaffolding；Explore 不直接编写这些最终制品。当前设计经 CLI 进入中间设计记录，显式区分 pending、accepted、excluded；这只是中间依据，不改变最终 capture target，也不授权直接写 Contract 或 Change。

- **Contract decision 进入宿主 Contract**

  - Explore 发现 element 的可验证 intent、guarantee、constraint、Section 或 Acceptance Case 变化
  - SHALL 将 future capture target 分类为该 element 对应的 Contract
  - SHALL 在 Design Summary 中记录稳定 identity 与 contract scope

- **Graph decision 进入 Semantic Delta**

  - Explore 发现 Metamodel、element identity、containment、relationship 或 view 变化
  - SHALL 分类到 Semantic Delta
  - SHALL 使用 abstraction/refinement 与 semantic relationship terminology

- **Scaffolding decision 保持分离**

  - insight 是 motivation、scope、lowering decision、task 或 verification work
  - SHALL 分别路由到 proposal、design 或 tasks
  - MUST NOT 将其写成 Element Contract

- **重构和实现决策进入 design**

  - Explore 形成 refactor rationale、rejected path 或 implementation strategy
  - SHALL 路由到 `design.md`
  - MUST NOT 写入 Element Contract

- **Explore 不写入模型**

  - future capture target 已确定
  - 不直接写入目标模型或 Change；在对话 Summary 中标明目标，并经 CLI 记录用户已确认的内容
  - 后续规范制品仍由 Propose 或其他获授权 workflow 生成

- **Contract decision 进入 owner Contract**

  - Explore 发现 element 的可验证 intent、guarantee、constraint、Section 或 Acceptance Case 变化
  - SHALL 将 future capture target 记录为该 element 的 Contract scope（全局寻址 `<element identity>#<Section name>`，由 propose 写入 change `elements/` delta 单元）
  - SHALL 在 Design Summary 中记录 stable `identity` 与 contract scope

- **其他 insight 路由到对应制品**

  - Explore 发现 scope、work、verification 或 graph intent change
  - SHALL 分别路由到 proposal、tasks 或 `Semantic Delta`
  - Explore SHALL 不直接写入这些最终制品

- **可观察行为进入 Contract**

  - Explore 发现 observable behavior contract 变化
  - SHALL 路由到 owner element 的 Contract（宿主 Element 单元）
  - SHALL 记录 stable identity

- **过时测试的 future capture target**

  - architecture 或 contract change 使 existing tests 过时
  - concrete updates/removals SHALL 路由到 tasks
  - rationale SHALL 路由到 design

### Section: Explore 使用 todo 跟踪流程

`xirang-explore` 的 skill 正文 SHALL 在独立进入且 todo 工具可用时要求：读取项目 context 前创建唯一的 brainstorming checklist，覆盖 context、适用的 visual decision、一次一问、方案比较、分段确认、自查、Summary 审查与交接，并在每个适用阶段完成时更新。该 checklist 只表示对话流程进度，不授权 main explore agent 创建、编辑或删除项目文件。

### Section: Explore 设计循环与总结关口的指导分配

`xirang-explore` SHALL 在 skill 正文中承载设计循环（Design loop：理解问题、主动澄清缺口、分段确认适用机制或设计部分、评估可行性、按测试质量指导设计验证）以及已有 Change 的捕获规则，进入 Explore 即可使用，不另读设计指南。总结关口与交接由项目根 `.xirang/references/explore/summary.md` 承载，Agent 准备输出 Design Summary 时读取；讨论中途或中途切换阶段时不读取。

Explore 指导 SHALL NOT 暗示 Explore 可直接编写完整 Change 或落实正式项目；需要完整 Change 时以 `xirang-propose` 逻辑名称路由，记录维护与委托实验按各自角色协议执行。

- **讨论中途不读取总结关口**
  - Explore 正在逐段确认设计，尚未准备输出 Design Summary
  - Agent 仅依据 skill 正文推进，不读取 `explore/summary.md`

- **准备总结时读取总结关口**
  - 适用设计已逐段确认，Agent 准备输出 Design Summary
  - Agent 读取 `explore/summary.md` 并按其总结关口检查后再呈现 Summary

提示词 SHALL 在组合后的上下文中保持精简；在适用位置表达关键判断与边界，复用已有规则，不将同一原则在各阶段重复展开，也不把每个例子或推论都变成独立指令。

Propose 和 Apply 返回探索时 SHALL 从发起位置直接使用 `explore/return.md`。仅针对待解问题履行适用的判断、确认、记录和证据要求，无需独立入口的清单、全套制品重读和总结流程。独立 Explore 不加载返回指导。
