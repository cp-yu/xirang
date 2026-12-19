---
entity: element-declaration
identity: explore-brainstorming
kind: element
parent: design-exploration
title: Explore Brainstorming
definition: Explore Brainstorming 通过项目证据、一次一问、方案比较和分段确认判断改变的价值与范围，完善中间设计，按需委托可行性实验并维护决策记录。独立入口包含完整流程和 Design Summary，返回入口聚焦当前问题。
---

## MODIFIED Sections

### Section: 2-3 方案对比

存在需要选择的关键方案时，系统 SHALL 提出 2-3 个可行方案并对比权衡；每个方案包含方案描述、优势、劣势、适用场景，并推荐其中一个方案且说明理由。

- **方案对比呈现**

  - 系统理解了需求且存在尚未确定的关键方案选择
  - 系统提出 2-3 个方案并对比权衡
  - 系统推荐其中一个方案并说明理由

- **用户选择方案**

  - 用户选择了某个方案或提出修改
  - 系统基于选定方案继续设计

- **方案对比时加入 ponytail 视角**

  - 系统呈现 2-3 个技术方案，且 ponytail ladder 判断某方案存在不必要的抽象、新依赖或已有平台能力可覆盖的实现
  - 系统 SHALL 用一行指出 ponytailladder 建议（如：「ponytail 说：这个抽象现在不需要，直接调 stdlib 够用。要换成这个吗？」）
  - 系统 SHALL 等待用户确认后才调整方案
  - 若无 ponytailladder 可简化项，系统 SHALL 自然跳过

已确定的选择 SHALL 复用，不为满足数量制造替代方案。

Agent SHALL 在推荐或采纳方案前，依据相关证据分别判断方案在预期使用场景下能否满足用户实际需要（Validation）、在适用约束下是否可行，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

- **用户路线遇到反证**：依据问题重新比较可行路径，不因某条路线失败直接否定用户目标。
- **Agent 路线失败**：先检查自身方案和技术假设，不无依据重开意图确认。
- **明确约束冲突**：用户明确要求的路线无法同时满足目标时，呈现冲突及可调整选项，等待用户选择。

### Section: 分段设计呈现

Explore SHALL 分段确认行为、职责边界和验收标准（Acceptance Criteria）。明确在哪些条件下应观察到什么结果、如何判定成功，以及影响设计的风险与必要证据。复杂变更还应涵盖适用的架构、核心组件、数据流、技术和取舍。窄变更可省去不适用的维度，仍须确认问题、影响范围、方案和验收标准。

验收标准约束成果。Propose 负责完整 Contract、Acceptance Case 和任务；Apply 根据实际实现与覆盖负责测试分析、设计和维护。Explore 保留明确的用户或项目要求及必要的方案可行性实验，不预排权威套件、测试增删改清单、持久与一次性测试分类，也不按案例数确定测试数量。

- **用户要求修改**

  - 用户在某一段提出修改意见
  - 系统修改该段内容并复核依赖它的设计结论
  - 重新呈现受影响内容，等待确认
  - 确认后继续下一段

- **单方案中发现过度规格化**

  - 系统在讨论单个设计决策（如数据模型、API 设计、组件层次），且 ponytailladder 发现该设计引入了不必要的抽象、新依赖或已有平台能力可覆盖的实现
  - 系统 SHALL 用一行指出简化方式
  - 系统在 ponytailladder 无特别发现时自然跳过，不强制输出

### Section: Design Summary 生成

独立 Explore SHALL 在设计确认和机制自查后生成 conversation-only Design Summary。自查 SHALL 用适用的边界或竞争事件序列检验不变量、时序与失败行为，核对必要实验证据、验收标准、风险和语义影响覆盖；能依据已确认设计修正的表达或推导错误由 Agent 修正，需要新决策时按共享决策分级处理，属于用户裁决的询问用户。Summary SHALL 保留决策的条件、数值、例外、时序与关键验收结果，区分确认、推荐、未决与用户明确排除的范围；当前目标依赖的未决决策不得以 Agent 自行延期方式放行。复杂语义模型变更 SHALL 明确记录适用的 decisions；窄修改 SHALL 至少汇总问题、影响范围、方案与验收标准及其判定方式；natural-language prose SHALL 跟随用户语言，canonical tokens、paths 与 commands SHALL 保持 canonical。存在适用的 Decision Record 时，输出前 SHALL 完整重载并完成冲突裁决、受影响结论重查；未决冲突与过期检查不能放行 Summary。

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
  - summary SHALL 包含 architecture、components、data flow、technology、验收标准与风险 中适用部分

- **Design Summary 输出语言**

  - 用户主要使用非 English language
  - natural-language prose SHALL 跟随用户语言
  - canonical tokens、paths 与 commands SHALL 保持 canonical

- **窄修改的 Design Summary 格式**

  - narrow change 不需要独立 components、data flow 或 technology decisions
  - SHALL 至少汇总问题、影响范围、方案与验收标准及其判定方式

### Section: Explore 设计循环与总结关口的指导分配

`xirang-explore` SHALL 在 skill 正文中承载设计循环（Design loop：理解问题、主动澄清缺口、分段确认适用机制或设计部分、评估方案能否满足需要及是否可行、确认验收标准）以及已有 Change 的捕获规则，进入 Explore 即可使用，不另读设计指南。总结关口与交接由项目根 `.xirang/references/explore/summary.md` 承载，Agent 准备输出 Design Summary 时读取；讨论中途或中途切换阶段时不读取。

Explore 指导 SHALL NOT 暗示 Explore 可直接编写完整 Change 或落实正式项目；需要完整 Change 时以 `xirang-propose` 逻辑名称路由，记录维护与委托实验按各自角色协议执行。

- **讨论中途不读取总结关口**
  - Explore 正在逐段确认设计，尚未准备输出 Design Summary
  - Agent 仅依据 skill 正文推进，不读取 `explore/summary.md`

- **准备总结时读取总结关口**
  - 适用设计已逐段确认，Agent 准备输出 Design Summary
  - Agent 读取 `explore/summary.md` 并按其总结关口检查后再呈现 Summary

提示词 SHALL 在组合后的上下文中保持精简；在适用位置表达关键判断与边界，复用已有规则，不将同一原则在各阶段重复展开，也不把每个例子或推论都变成独立指令。

Propose 和 Apply 返回探索时 SHALL 从发起位置直接使用 `explore/return.md`。仅针对待解问题履行适用的判断、确认、记录和证据要求，无需独立入口的清单、全套制品重读和总结流程。独立 Explore 不加载返回指导。

### Section: 已有 Change 的设计交接

在已有 Change 上独立探索时，Agent SHALL 在 Design Summary 中指出需要修订的部分、决定的适用范围和重要依据，保留当前适用的验收标准、验证要求和用户明确的约束。通过 CLI 维护 Decision Record，不直接写入 Change 或正式模型。
