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

Propose 和 Apply 返回探索时 SHALL 从发起位置直接使用 `explore/return.md`。两个入口共用 [Explore](element:explore) 以模型为设计依据的指导。返回时仅针对待解问题履行适用的判断、确认、记录和证据要求，无需独立入口的清单、全套制品重读和总结流程。独立 Explore 不加载返回指导。

### Section: Agent 在 Explore 中维护设计与实验边界

执行 Explore 的 Agent SHALL 可检查证据、运行查询、提问、比较方案、通过 CLI 维护 Decision Record，并委派 Experimenter 设计与执行必要可行性实验。记录遵守 pending 自主维护及用户独占确认权；实验不形成正式项目实现。Agent 不直接编写完整 Change，不修改 current Semantic Model 或生成的 Agent 工作台。不得保留阻止实验的统一只读能力限制。

获取影响面时 SHALL 先按 [Semantic Model 读取指导](element:model-reading-guidance) 找到相关 Element 作为 focus identities，再用 identity-only arch impact 获取 refinement、Relationships 与 canonical paths，最后 batch arch query 读取判断所需的完整 Definitions 与 Contracts。实现证据由代码工具获取，不能从 Relationship adjacency 自动推断必须修改，也不能从 identity 或残余上下文猜测未读语义。

生成的 Explore skill SHALL 明确记录维护、实验委派和正式实现之间的权限边界；需要完整 Change 时交 Propose。

可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委派 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委派，Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

### Section: 一次一问的提问纪律

系统 SHALL 主动发现用户尚未考虑的决策点，包括适用的失败结果、事件竞争和时间起点或容差，不留给 Propose 编造，并按 [Agent](element:agent) 的决策分级分流。对需要用户裁决的设计问题，逐项比较方案，说明可观察后果并给出有理由的推荐，一次只问一个问题，等待回答后再问下一个。推荐本身不构成确认。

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

Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按上述决策分级澄清；询问时说明当前理解和疑点。不采用固定问卷。

- **只表达意图**：用户说“我想更快地找到问题。”时，理解当前困难、使用情境与希望改善的结果，帮助探索路径，不猜定用户已选择方案。
- **只提出路线**：用户说“加一个缓存。”时，理解要解决的问题及为何想到缓存，辨别它是候选建议还是明确约束。
- **混合表达**：用户同时表达目标与路线时，辨别需保留的目标和可调整的路径。
- **信息已充分**：已有背景、目标与证据足以继续时，复用它们推进，不重复询问或强制实验。
