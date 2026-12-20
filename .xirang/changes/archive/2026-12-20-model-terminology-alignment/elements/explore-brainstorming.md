---
operation: MODIFIED
entity: element-declaration
identity: explore-brainstorming
kind: element
parent: design-exploration
title: Explore Brainstorming
definition: Explore Brainstorming 通过项目证据、一次一问、方案比较和分段确认判断改变的价值与范围，完善中间设计，按需委派可行性实验并维护决策记录。独立入口包含完整流程和 Design Summary，返回入口聚焦当前问题。
---

## ADDED Sections

### Section: Agent 在 Explore 中维护设计与实验边界

执行 Explore 的 Agent SHALL 可检查证据、运行查询、提问、比较方案、通过 CLI 维护 Decision Record，并委派 Experimenter 设计与执行必要可行性实验。记录遵守 pending 自主维护及用户独占确认权；实验不形成正式项目实现。Agent 不直接编写完整 Change，不修改 current Semantic Model 或生成的 Agent 工作台。不得保留阻止实验的统一只读能力限制。

获取影响面时 SHALL 先用 arch search 选择 focus identities，再用 identity-only arch impact 获取 refinement、Relationships 与 canonical paths，最后 batch arch query 读取判断所需的完整 Definitions 与 Contracts。实现证据由代码工具获取，不能从 Relationship adjacency 自动推断必须修改，也不能从 identity、title 或残余上下文猜测未读语义。

生成的 Explore skill SHALL 明确记录维护、实验委派和正式实现之间的权限边界；需要完整 Change 时交 Propose。

可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委派 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委派，Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

- **局部实验成功**：仅某接口能力得到验证时，使用该事实判断相关部分，不宣称整套方案已通过验证。

## MODIFIED Sections

### Section: 设计确认不是写入授权

用户选择方案或确认设计段落 SHALL 授权记录相应决定，并据此继续 Explore。该确认不自动授权落实正式项目、修改 current Semantic Model 或编写完整 Change。pending 信息可按共享协议主动保存；实验委派与执行遵循实验角色职责，不因用户尚未采纳方案而禁止实践求证。

### Section: Explore 使用 todo 跟踪流程

`xirang-explore` 的 skill 正文 SHALL 在独立进入且 todo 工具可用时要求：读取项目 context 前创建唯一的 brainstorming checklist，覆盖 context、适用的 visual decision、一次一问、方案比较、分段确认、自查、Summary 审查与交接，并在每个适用阶段完成时更新。该 checklist 只表示对话流程进度，不授权 执行 Explore 的 Agent 创建、编辑或删除项目文件。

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
  - 执行 Explore 的 Agent 忽略冲突指令，不直接编写 current Semantic Model 或完整 Change
  - 设计状态通过 Decision Record 机制的协议管理，结构目标仍只纳入用户确认字段

### Section: Explore 设计循环与总结关口的指导分配

`xirang-explore` SHALL 在 skill 正文中承载设计循环（Design loop：理解问题、主动澄清缺口、分段确认适用机制或设计部分、评估方案能否满足需要及是否可行、确认验收标准）以及已有 Change 的捕获规则，进入 Explore 即可使用，不另读设计指南。总结关口与交接由项目根 `.xirang/references/explore/summary.md` 承载，Agent 准备输出 Design Summary 时读取；讨论中途或中途切换阶段时不读取。

Explore 指导 SHALL NOT 暗示 Explore 可直接编写完整 Change 或落实正式项目；需要完整 Change 时以 `xirang-propose` 逻辑名称路由，记录维护与委派实验按各自角色协议执行。

- **讨论中途不读取总结关口**
  - Explore 正在逐段确认设计，尚未准备输出 Design Summary
  - Agent 仅依据 skill 正文推进，不读取 `explore/summary.md`

- **准备总结时读取总结关口**
  - 适用设计已逐段确认，Agent 准备输出 Design Summary
  - Agent 读取 `explore/summary.md` 并按其总结关口检查后再呈现 Summary

提示词 SHALL 在组合后的上下文中保持精简；在适用位置表达关键判断与边界，复用已有规则，不将同一原则在各阶段重复展开，也不把每个例子或推论都变成独立指令。

Propose 和 Apply 返回探索时 SHALL 从发起位置直接使用 `explore/return.md`。仅针对待解问题履行适用的判断、确认、记录和证据要求，无需独立入口的清单、全套制品重读和总结流程。独立 Explore 不加载返回指导。

## REMOVED Sections

### Section: Explore 主代理维护设计与实验边界
