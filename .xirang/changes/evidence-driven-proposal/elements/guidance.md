---
entity: element-declaration
identity: guidance
---

## MODIFIED Sections

### Section: 阶段入口与后续读取

| 入口 | skill 正文 | 按步骤或条件取得的指导 |
|---|---|---|
| [Explore](element:explore) | 入口与权限边界、以模型为依据的设计循环，以及探索已有 Change 时怎样查明需修订的部分、保留仍适用的约束并交接 | 准备输出 Design Summary 时，读取呈现前的检查与交接指导。 |
| [Propose](element:propose) | 读写权限、决策分流、准备和 Change 标识 | 进入时只读 skill 和所需的公共指导。信息不足时取得如何读取 Expected Semantic Model 的指导。已有 Change 读取修订指导。新建或复杂修订时，准备通过后才读起草指导，完整草稿写成后才读一致性检查与校验指导。准备时因决策缺口停止，两份都不读。 |
| [Snack](element:snack)（实现先行形成 Change） | 确定 Change、核对实现与已确认的改进目标、结合模型判断影响 | 确定影响范围后，读取调和制品、自查与交接的指导。 |
| [Apply](element:apply) | 准备与恢复、基线、进入实施和[完整审查](element:review)的条件及步骤间的交接 | 在实施、修正、自查、委派、处理发现、优化和判断完成时分别读取，见下节。 |
| [Archive](element:archive) | 选择 Change 和模式，按交付需要核对已知缺口和审查情况，取得知情授权，执行归档，按实际成功结果处理提交和报告 | 只取所需的查询结果和归档结果。仅在用户明确要求放弃时读取放弃指导。 |
| [Semantic Model Build](element:semantic-model-build) | 开头说明、设计输入、约束、查找记录、检查已有 Candidate、选择探索范围和 Subagent 的 LLM、初始化及编写 `build.md` | 编写时读取含模型记法的编写指导。校验、独立审查和请用户审阅时，读取同一份审查指导。用户确认后才读提升指导。续做先判断当前步骤，只读该步所需指导；如需修改 Candidate 的语义，回到编写时才读编写指导。 |

独立进入 Explore 使用完整入口。只有 Propose 或 Apply 需要探索设计问题时，才在发起处读取同一份返回探索指导。选项与影响已清楚时，直接请用户裁决。Explore 和 Apply 在运行或委派实验前，读取说明实验方法和 [Agent 的实验分工与输出处理](element:agent)的专项指导，不从 common 预读。

各入口依据 CLI 报告的状态和可用来源行动。常驻指导不铺陈从空模型开始的分阶段教程，也不要求为判断模型是否为空额外运行检查或加载说明。
