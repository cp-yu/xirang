---
entity: element-declaration
identity: explore-brainstorming
kind: element
parent: design-exploration
definition: Explore Brainstorming 通过项目证据、一次一问、方案比较和分段确认判断改变的价值与范围，完善中间设计，按需委派可行性实验并维护决策记录。独立入口包含完整流程和 Design Summary，返回入口聚焦当前问题。
---

## ADDED Sections

### Section: Key Examples

#### 讨论中途不读取总结关口

- Explore 正在逐段确认设计，尚未准备输出 Design Summary
- Agent 仅依据 skill 正文推进，不读取 `explore/summary.md`

#### 准备总结时读取总结关口

- 适用设计已逐段确认，Agent 准备输出 Design Summary
- Agent 读取 `explore/summary.md` 并按其总结关口检查后再呈现 Summary

#### 局部实验成功

仅某接口能力得到验证时，使用该事实判断相关部分，不宣称整套方案已通过验证。

## MODIFIED Sections

### Section: Explore 设计循环与总结关口的指导分配

`xirang-explore` SHALL 在 skill 正文中承载设计循环（Design loop：理解问题、主动澄清缺口、分段确认适用机制或设计部分、评估方案能否满足需要及是否可行、确认验收标准）以及已有 Change 的捕获规则，进入 Explore 即可使用，不另读设计指南。总结关口与交接由项目根 `.xirang/references/explore/summary.md` 承载，Agent 准备输出 Design Summary 时读取；讨论中途或中途切换阶段时不读取。

Explore 指导 SHALL NOT 暗示 Explore 可直接编写完整 Change 或落实正式项目；需要完整 Change 时以 `xirang-propose` 逻辑名称路由，记录维护与委派实验按各自角色协议执行。

Propose 和 Apply 返回探索时 SHALL 从发起位置直接使用 `explore/return.md`。仅针对待解问题履行适用的判断、确认、记录和证据要求，无需独立入口的清单、全套制品重读和总结流程。独立 Explore 不加载返回指导。

### Section: Agent 在 Explore 中维护设计与实验边界

执行 Explore 的 Agent SHALL 可检查证据、运行查询、提问、比较方案、通过 CLI 维护 Decision Record，并委派 Experimenter 设计与执行必要可行性实验。记录遵守 pending 自主维护及用户独占确认权；实验不形成正式项目实现。Agent 不直接编写完整 Change，不修改 current Semantic Model 或生成的 Agent 工作台。不得保留阻止实验的统一只读能力限制。

获取影响面时 SHALL 先按 [Semantic Model 读取指导](element:model-reading-guidance) 找到相关 Element 作为 focus identities，再用 identity-only arch impact 获取 refinement、Relationships 与 canonical paths，最后 batch arch query 读取判断所需的完整 Definitions 与 Contracts。实现证据由代码工具获取，不能从 Relationship adjacency 自动推断必须修改，也不能从 identity 或残余上下文猜测未读语义。

生成的 Explore skill SHALL 明确记录维护、实验委派和正式实现之间的权限边界；需要完整 Change 时交 Propose。

可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委派 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委派，Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。
