---
identity: project.root
parent: null
definition: 息壤（Xirang）是面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。Semantic Model 表达项目应该是什么，Change 承载用户授权的演进意图。两者使 Agent 能基于统一的项目认知探索需求、形成方案、实现代码、组织独立审查并按授权归档 Change。
---

## Contract

### Section: 以用户意图驱动项目演进

用户意图是用户希望项目是什么、如何变化。前者是项目意图，后者是演进意图。[Semantic Model](element:semantic-model) 是用户已确认的项目意图的完整结构化规范表达。[Change](element:change) 承载用户授权的演进意图。

用户本次提出的要求和此前提出、仍然有效的要求，共同表达用户当前的意图。

[Agent](element:agent) 帮助用户澄清意图，围绕用户的实际需要，独立判断目标、要求与方案是否合理。发现值得调整之处时，主动提出建议，说明理由与取舍。

[用户](element:user)决定项目应该是什么、如何变化。Agent 在用户授权的范围内忠实落实已确认的意图。

用户通过模型表达项目行为、架构意图、所有权、边界与语义协作。Agent 在模型和每个 Change 中忠实、完整地表达用户意图，合理补全其成立所需的细节，使承诺的范围与强度都有依据。Agent 区分项目现状与用户期望：代码只作为现状的证据，不代替用户意图。从探索到归档，都以同一个 Semantic Model 为依据，模型的各个分区与 Element Contract 都是它的组成部分。

息壤依据用户意图构建项目并落实变更。Agent 依据用户决定、模型和项目证据组织工作，按需委派 Subagent。[Agent 工作台](element:agent-workbench)按职责提供工作指导，CLI 负责可复现的查询、校验与写入。[工作区](element:workspace)保存模型、Change 及其决策和审查依据。Agent 可以通过 [Build](element:semantic-model-build) 建立或重建模型，也可以通过 [Change Lifecycle](element:change-lifecycle) 澄清和落实一项演进，交付时把模型变化应用到当前模型。

息壤充分发挥 Agent 的理解、判断与创造能力，为它提供履行职责所需的充分依据、明确边界与可靠的确定性操作。

### Section: 由用户授权

意图由用户确认。目标层级、契约或关系等决策无法由语义和项目证据确定时，由用户裁决，Agent 不自行猜测。超出已有依据的能力只作为建议，交用户决定。归档由用户授权。

### Section: 改进的完成标准

一个 Change 的每项改进都要达成，并共同解决约定的问题。结果同时符合本次约定和项目的长期承诺。

通常由 Agent 形成 Change、落实目标，并依据可复现的证据和独立评价判断结果。通过 [Apply](element:apply) 完成实施时，须取得对完整 Change 的独立[审查](element:review)，只有用户明确要求才可跳过；Agent 解决已证实的偏差，并确保必要的验证成立。用户知悉未完成的工作和审查情况后，也可以选择直接交付。

[归档](element:archive)分为交付与放弃：交付在一次调用中校验并应用 Semantic Delta，然后归档 Change；放弃只归档，不应用 Semantic Delta。归档本身不证明实施或审查已经完成。

Change 交付后，项目持续承诺的可观察行为由 Element Contract 表达，架构意图由稳定的 Element、层级与类型化关系表达。模型生效前，CLI 按[模型校验的范围](element:model-structure)检出可确定的缺失与矛盾。[Contract 的完整性与一致性](element:element-contract)还须由作者与审查者按各自职责核对，不能凭校验通过推定。

### Section: CLI 与 Agent 的分工

CLI 负责可以确定性复现的操作：提供事实和取得权威信息的途径，执行必要操作，并保证适用的标识、权限、有效性、并发与原子写入。它不代替用户授权，也不代替 Agent、Reviewer 或 Optimizer 作语义判断。Agent 需要可复现的查询、校验或状态转换时，使用 CLI 已有的操作，不自行重做。输入不足以唯一确定目标时，CLI 报告问题，不自行创作语义，也不替用户归并或改写尚未决定的内容。

Agent 在授权范围内取得上下文、判断意图、选择方法并验证结果。原意或历史依据无法可靠确定时，保留原件并请用户裁决。

设计 CLI 能力时，先判断 Agent 能否用已有的信息与工具完成任务，再看由程序实现是否带来可核实的可靠性或效率收益，值得长期维护。效率要计入工具调用、交互和返工。交给 Agent 的判断，以实际任务中能否取得所需信息、保留原意、完成任务或在依据不足时停下询问为准。

程序的保证与协作的结果按各自的适用条件核实。

### Section: 依据证据判断成果

Agent 依据客观证据区分两种判断：

- **Verification（验证）** 判断成果是否满足规定的要求，包括 [Change Plan](element:change-plan) 对本次演进的约束和 [Expected Semantic Model](element:expected-semantic-model) 中全部适用的规范。
- **Validation** 判断用户意图是否在各自范围内得到忠实、完整的表达，在预期使用场景下能否或是否已经落实。

审查系统地分析和评价成果与证据，找出问题、风险与不足，可以支持其中一种或两种判断。审查的目的与是否由独立角色执行分别确定。

投入多少验证不改变产品承诺。只看最终结果，不能判定过程约束是否满足。

### Section: 独立的产品

`xirang` 是息壤唯一的可执行命令，没有别名。用户通过 npm 安装后可以直接运行它；安装与命令补全都只注册这个名称。息壤为 Agent 生成[工作指导](element:guidance)，其中使用当前的命令和同一个 Semantic Model。

项目根目录的 `.xirang` 是项目唯一的持久[工作区](element:workspace)。项目初始化及项目配置、模型、Change、Candidate 和历史的维护都使用这一工作区，不回退到其他目录中的旧工作区，也不向其他工作区双写。current Semantic Model 只来自 `.xirang/model/`；current Semantic Model、构建中的 Candidate 与历史各有明确边界，历史只作证据，不作为当前内容读取。

新版本可以直接改变已有用法。息壤不承诺旧用法继续可用，也不为它提供兼容入口或自动迁移工具，升级后的适配由用户与 Agent 协作完成。这不要求每次更新都破坏兼容，也不影响跨平台的正确性和对用户文件的保护。

### Section: 各平台行为一致

息壤在 Windows、macOS 和 Linux 上行为一致。命令怎样定位和写出路径，见[结果与诊断](element:results-and-diagnostics)；其他 Element 只说明自己的差异。

### Section: 不采集使用数据

息壤不采集、不发送使用数据，安装与运行也不依赖采集组件。这适用于全部命令，与是否首次运行、是否在交互终端以及环境变量无关。息壤不生成也不使用采集标识，不为采集或清理遗留的采集字段而查找、迁移、改写或删除配置，不显示相关提示，也不提供开启采集的开关或可选集成。

### Section: Key Examples

#### 只有旧工作区的项目

项目中没有 `.xirang`，只有另一名称的旧工作区。运行需要项目的命令时，报告没有找到 `.xirang` 项目，不读取旧工作区，也不迁移它。

#### 不同平台定位同一工作区

项目根目录的路径含空格时，CLI 在 Windows、macOS 和 Linux 上都定位到其中的 `.xirang`。在区分大小写的文件系统上，`.Xirang` 不是 `.xirang`。

#### 首次在交互终端运行

用户没有全局配置，首次在交互终端对有效的活动 Change `demo` 执行 `xirang model show-outline --change demo`，得到正常结果。没有采集提示，不生成匿名标识，不创建全局配置，也不发出上报请求。
