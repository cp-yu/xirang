---
entity: element-declaration
identity: guidance
---

## MODIFIED Sections

### Section: Agent 的公共入口与委派

common 的 Agent 部分列出各阶段和 Build 的用途、[对应的 skill 与定位方法](element:agent-workbench)，不列举用户可能怎样表达意图。选择表明确 [Propose](element:propose) 适用于实现之前、期间和之后的新建与修订。[决策、授权和推进规则](element:agent)集中在一节，分为决策、授权、继续与停止三个部分，各回答一个问题，不排成操作步骤。另给出编写受管文档、修改项目配置和[编写分解方法](element:model-authoring)时的读取入口。

common 说明 CLI 在原始项目根下按 Change 名初始化 [Agent Exchange](element:agent-exchange)，给出目录位置，提醒 Agent 只在确认归属本 Change 时用它交接。

common 指引 Agent 按角色描述提供委派信息和适用的项目约束。每份角色指导都让接受委派的 Subagent 在独立上下文中分清自己与委派方 Agent，知道自己的职责、权限、判断标准、委派输入和交付要求。

- [Reviewer](element:reviewer) 与 [Optimizer](element:optimizer) 从[各自的角色文件](element:subagent-generation)取得公共基础，不读取 common，也不通过其他入口取得阶段选择等仅供 Agent 使用的规则。[Experimenter](element:experimenter) 从自己的指导直接取得实验设计、执行、证据和范围边界等所需规则。
- 角色描述告诉 Agent：新委派 Reviewer 或 Optimizer 时提供原始项目根、Change 名和委派编号。可按需另向 Reviewer 提供背景；新委派 Optimizer 只传这三项，接续中断的原委派则明确说明是恢复。
- 调用方式随 Agent 工具提供。通用指导和 Pi 专属制品都不提示或规定 Pi Reviewer 的后台模式；Pi Optimizer 的指导使用前台调用。

### Section: 阶段入口与后续读取

| 入口 | skill 正文 | 按步骤或条件取得的指导 |
|---|---|---|
| [Explore](element:explore) | 入口与权限边界、以模型为依据的设计循环、求证方案的标准，以及探索已有 Change 时怎样查明需修订的部分、保留仍适用的约束并交接 | 准备输出 Design Summary 时，读取呈现前的检查与交接指导。 |
| [Propose](element:propose) | 读写权限、决策分流、求证方案的标准、准备和 Change 标识，以及怎样结合实现证据判断剩余工作、按需交接 Git 证据 | 进入时只读 skill 和所需的公共指导。信息不足时取得如何读取 Expected Semantic Model 的指导。已有 Change 读取修订指导。新建或复杂修订时，准备通过后才读起草指导，完整草稿写成后才读一致性检查与校验指导。准备时因决策缺口停止，两份都不读。 |
| [Apply](element:apply) | 准备时核实实施起点、记录或核对基线、恢复工作、进入实施和[完整审查](element:review)的条件及步骤间的交接 | 在实施、修正、自查、委派、处理发现、优化和判断完成时分别读取，见下节。 |
| [Archive](element:archive) | 选择 Change 和模式，按交付需要核对已知缺口和审查情况，取得知情授权，执行归档，按实际成功结果处理提交和报告 | 只取所需的查询结果和归档结果。仅在用户明确要求放弃时读取放弃指导。 |
| [Semantic Model Build](element:semantic-model-build) | 开头说明、设计输入、约束、查找记录、检查已有 Candidate、选择探索范围和 Subagent 的 LLM、初始化及编写 `build.md` | 编写时读取含模型记法的编写指导。校验、独立审查和请用户审阅时，读取同一份审查指导。用户确认后才读提升指导。续做先判断当前步骤，只读该步所需指导；如需修改 Candidate 的语义，回到编写时才读编写指导。 |

独立进入 Explore 使用完整入口。只有 Propose 或 Apply 需要探索设计问题时，才在发起处读取同一份返回探索指导。选项与影响已清楚时，直接请用户裁决。Explore 和 Apply 在运行或委派实验前，读取说明实验方法和 [Agent 的实验分工与输出处理](element:agent)的专项指导，不从 common 预读。

各入口依据 CLI 报告的状态和可用来源行动。常驻指导不铺陈从空模型开始的分阶段教程，也不要求为判断模型是否为空额外运行检查或加载说明。

### Section: 写作、配置与记录的读取入口

- 编写或修订 Change 制品、Decision Record、Candidate 内容或其他受管文档前，读取 `.xirang/references/configuration/use.md`，取得[写作语言、标记、原题和成稿边界](element:writing)的要求。Propose 和 Build 在写作入口提醒。
- 设计或编写 Semantic Model 的任何部分前，读取 `.xirang/references/model/authoring.md`，取得[模型写作](element:model-authoring)的共同要求。仅修改 Relationship 或 Metamodel 时也适用；单纯查阅模型不触发。
- 形成或重组层级前取得分解指导。判断具体 Change 对已有模型的改动范围前，按[动态维护](element:model-maintenance)的要求，一并取得分解指导和维护指导。两个入口分开，独立 Build 只适用前者。
- 用户要求修改配置时才从 common 转到项目根目录下的 `.xirang/references/configuration/edit.md`。它说明授权范围、长期或仅本次生效、字段选择、内容保留、重读校验和简短报告。该入口不授予只读角色写权限。
- Apply、受委派实施改进的 Optimizer 和 Archive 在撰写提交说明前，用 `xirang config project --read git.commitGuide` 取得项目指导。隔离与合并配置由 Agent 按 [Git 扩展](element:git-extension)的指导读取。

[Decision Record](element:decision-record) 的指导按动作分为三份：

1. 为形成或修订设计开始使用记录时，以及进入 Propose 或 Build 时，取得共用的记录使用指导。它说明读取、向用户呈现、记录决定与呈现 Design Summary 的前提。
2. 写入或修订前取得写入指导。它说明确认即记录、条目写入标准和写入协议。
3. 选择、绑定记录，或把记录编入 Change 或 Candidate 时取得编译指导。Explore 不读这份指导。把记录按原名复制到 Candidate 的规则只写在 Build 的审查指导中。
