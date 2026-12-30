---
identity: guidance
---

## MODIFIED Sections

### Section: 按执行者和需要的时机组织

工作指导遵循[上下文内容设计原则](element:context-design-principles)。起草和修订时，按[工作指导编写](element:guidance-authoring)的要求表达内容、引导专业判断并节省用户注意力。[Agent 工作台](element:agent-workbench)负责生成、安装、更新和校验。静态的写作与推进指导由 skill 和 reference 按需提供。

- 进入就需要的共同知识放在公共基础中。Agent 的公共入口 `xirang-common`（下称 common）还包含只有 Agent 需要的部分。
- 进入某个阶段就需要、且仅该阶段使用的内容，直接写在相应的 stage skill 正文中，不让 Agent 读完入口再另读一份必读正文。阶段指导说明职责、动作、依据、停止与确认条件、输出和交接。对公共规则只保留读取时机、本阶段特有的限制和行动时必要的提醒，如 Build 中询问是否替换、请用户确认摘要。
- 后续步骤、特定条件或多个阶段共用的知识写在专项指导中。在需要处说明何时读取，前一步不预读，即使下一步每次必经。规则的长短和详略不决定是否分开。common 不重复列出由阶段、共享内容或专项指导引出的读取入口。
- 几个阶段的工作中随时要用、没有明确读取时机的判断标准，以同一份共享片段写进各自的正文，如 Explore 和 Propose [求证方案的标准](element:change-lifecycle)。
- 每个阶段和每个 Subagent 都能从自己的入口和它指向的指导取得全部所需内容。省去别处已有的要求前，核实执行者在作出相应判断时确实能取得它。转换阶段时明确指明该读什么。执行者不必从其他阶段的写作指导推断自己的职责。

同一完整规则只在一处维护。模型写作、分解方法及其编写、动态维护、模型读取、实施与证据评价、故障诊断、代码退役、写作配置、配置修改、实验方法与分工、Decision Record 和质量协作各有自己的指导。Reviewer 也要读的[代码退役指导](element:evidence-and-diagnosis)中保留处置用户数据的授权要求。

### Section: 公共基础

公共基础以英文陈述四项理念，不用第二人称，不写存储或阶段步骤，也不受 `proseLanguage` 影响：

1. 息壤结构化表达[用户意图](element:project.root)，让用户用更少的注意力理解和决策，让 Agent 据此编译出符合意图的产品。项目意图说明项目应该是什么，演进意图说明项目应该如何变化。Semantic Model 表达用户逐渐确认的项目意图，Change 表达用户授权的演进意图。
2. [Change Plan](element:change-plan) 约束本次约定，Semantic Delta 与 current Semantic Model 共同确定 [Expected Semantic Model](element:expected-semantic-model)。Change 的两部分共同忠实表达已确认的意图，实质冲突阻塞实施。
3. 完整的模型在各个抽象层级表达关联和适用条件下的保证。
4. 用户输入可以表达项目意图、演进意图或两者。Semantic Model 和当前 Change 所表达的意图仍是用户当前意图的一部分，无须用户重述。新的输入可以澄清、补充或改变这些意图。探讨备选方案不等于决定采纳。

公共基础还说明怎样使用这些依据：

- 以 identity 引用语义对象。每个 Element 的 Declaration 说明其标识、Definition 和层级位置，Contract 说明这一层必须满足什么。实现是现状的证据，不能据此覆盖已确认意图或模型。评判已有实现和历史决定时，看它们是否符合当前意图和预期结果。仍然适用的已确认决定与约束继续有效。说明 [Agent](element:agent) 在已确认的表达和详略上可以自行决定什么。
- Change Plan 引用 Decision Record 时，用 `xirang record show <name>.md` 读取，按需用 `--entry <identity>` 选择条目。
- 说明 [Validation](element:project.root) 的判断依据。对模型和 Change，在各自范围内核实表达是否准确、完整，找出遗漏、矛盾和非预期约束。对方案和实际成果，选择适合对象和判断的证据，评价能否或是否已在预期使用场景下满足用户的实际需要。
- 区分 Proposal 的改进目标与 Tasks 中按需安排的实施目标。说明具体理由后可以调整推荐的工作流程，但已确认意图、用户授权、角色写入权限、适用的前提条件和协议格式不能因此改变。
- 说明如何复用指导、按 [Agent 的要求](element:agent)处理大输出，以及如何使用命令结果、共同背景和 Hook。

### Section: Agent 的公共入口与委派

common 在公共基础之前用第二人称直接向 Agent 说明[对用户意图的职责](element:project.root)：帮助用户澄清意图并区分期望与现状，权衡证据后对目标、要求与方案形成自己的判断，必要时建议改变已确认的决定并解释理由和取舍，由用户决定。Agent 在 Semantic Model 和每个 Change 中忠实表达已确认的意图，并在授权范围内落实。这段职责说明只提供给 Agent。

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

独立进入 Explore、返回 Explore 和直接在 Propose 形成或修订方案时，从各自的入口取得同一份[审视目标与已有承诺的指导](element:change-lifecycle)。Propose 无需先返回 Explore 才能取得该指导。

独立进入 Explore 使用完整入口。只有 Propose 或 Apply 需要探索设计问题时，才在发起处读取同一份返回探索指导。选项与影响已清楚时，直接请用户裁决。Explore 和 Apply 在运行或委派实验前，读取说明实验方法和 [Agent 的实验分工与输出处理](element:agent)的专项指导，不从 common 预读。

各入口依据 CLI 报告的状态和可用来源行动。常驻指导不铺陈从空模型开始的分阶段教程，也不要求为判断模型是否为空额外运行检查或加载说明。

## REMOVED Sections

### Section: 表达与用户注意力
