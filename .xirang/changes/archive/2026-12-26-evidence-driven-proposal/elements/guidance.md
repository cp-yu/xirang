---
entity: element-declaration
identity: guidance
---

## MODIFIED Sections

### Section: 按执行者和需要的时机组织

工作指导遵循[上下文内容设计原则](element:context-design-principles)。[Agent 工作台](element:agent-workbench)负责生成、安装、更新和校验。静态的写作与推进指导由 skill 和 reference 按需提供。

- 进入就需要的共同知识放在公共基础中。Agent 的公共入口 `xirang-common`（下称 common）还包含只有 Agent 需要的部分。
- 进入某个阶段就需要、且仅该阶段使用的内容，直接写在相应的 stage skill 正文中，不让 Agent 读完入口再另读一份必读正文。阶段指导说明职责、动作、依据、停止与确认条件、输出和交接。对公共规则只保留读取时机、本阶段特有的限制和行动时必要的提醒，如 Build 中询问是否替换、请用户确认摘要。
- 后续步骤、特定条件或多个阶段共用的知识写在专项指导中。在需要处说明何时读取，前一步不预读，即使下一步每次必经。规则的长短和详略不决定是否分开。common 不重复列出由阶段、共享内容或专项指导引出的读取入口。
- 几个阶段的工作中随时要用、没有明确读取时机的判断标准，以同一份共享片段写进各自的正文，如 Explore 和 Propose [求证方案的标准](element:change-lifecycle)。
- 每个阶段和每个 Subagent 都能从自己的入口和它指向的指导取得全部所需内容。转换阶段时明确指明该读什么。执行者不必从其他阶段的写作指导推断自己的职责。

同一完整规则只在一处维护。模型写作、分解方法及其编写、模型读取、实施与证据评价、故障诊断、代码退役、写作配置、配置修改、实验方法与分工、Decision Record 和质量协作各有自己的指导。Reviewer 也要读的[代码退役指导](element:evidence-and-diagnosis)中保留处置用户数据的授权要求。

### Section: 阶段入口与后续读取

| 入口 | skill 正文 | 按步骤或条件取得的指导 |
|---|---|---|
| [Explore](element:explore) | 入口与权限边界、以模型为依据的设计循环、求证方案的标准，以及探索已有 Change 时怎样查明需修订的部分、保留仍适用的约束并交接 | 准备输出 Design Summary 时，读取呈现前的检查与交接指导。 |
| [Propose](element:propose) | 读写权限、决策分流、求证方案的标准、准备和 Change 标识 | 进入时只读 skill 和所需的公共指导。信息不足时取得如何读取 Expected Semantic Model 的指导。已有 Change 读取修订指导。新建或复杂修订时，准备通过后才读起草指导，完整草稿写成后才读一致性检查与校验指导。准备时因决策缺口停止，两份都不读。 |
| [Snack](element:snack)（实现先行形成 Change） | 确定 Change、核对实现与已确认的改进目标、结合模型判断影响 | 确定影响范围后，读取调和制品、自查与交接的指导。 |
| [Apply](element:apply) | 准备与恢复、基线、进入实施和[完整审查](element:review)的条件及步骤间的交接 | 在实施、修正、自查、委派、处理发现、优化和判断完成时分别读取，见下节。 |
| [Archive](element:archive) | 选择 Change 和模式，按交付需要核对已知缺口和审查情况，取得知情授权，执行归档，按实际成功结果处理提交和报告 | 只取所需的查询结果和归档结果。仅在用户明确要求放弃时读取放弃指导。 |
| [Semantic Model Build](element:semantic-model-build) | 开头说明、设计输入、约束、查找记录、检查已有 Candidate、选择探索范围和 Subagent 的 LLM、初始化及编写 `build.md` | 编写时读取含模型记法的编写指导。校验、独立审查和请用户审阅时，读取同一份审查指导。用户确认后才读提升指导。续做先判断当前步骤，只读该步所需指导；如需修改 Candidate 的语义，回到编写时才读编写指导。 |

独立进入 Explore 使用完整入口。只有 Propose 或 Apply 需要探索设计问题时，才在发起处读取同一份返回探索指导。选项与影响已清楚时，直接请用户裁决。Explore 和 Apply 在运行或委派实验前，读取说明实验方法和 [Agent 的实验分工与输出处理](element:agent)的专项指导，不从 common 预读。

各入口依据 CLI 报告的状态和可用来源行动。常驻指导不铺陈从空模型开始的分阶段教程，也不要求为判断模型是否为空额外运行检查或加载说明。
