---
identity: project.root
---

## MODIFIED Sections

### Section: 以用户意图驱动项目演进

用户意图包括项目意图和演进意图。项目意图说明项目应该是什么，由 [Semantic Model](element:semantic-model) 表达；演进意图说明项目应该如何变化，由 [Change](element:change) 承载。息壤据此构建项目并落实变更。

[用户](element:user)决定项目意图与授权范围。[Agent](element:agent) 依据用户决定、模型和项目证据组织工作，按需委派 Subagent。[Agent 工作台](element:agent-workbench)按职责提供工作指导，CLI 负责可复现的查询、校验与写入。[工作区](element:workspace)保存模型、Change 及其决策和审查依据。Agent 可以通过 [Build](element:semantic-model-build) 建立或重建模型，也可以通过 [Change Lifecycle](element:change-lifecycle) 澄清和落实一项演进，交付时把模型变化应用到当前模型。

用户通过模型表达项目行为、架构意图、所有权、边界与语义协作。Agent 帮助用户澄清意图，把它忠实、完整地表达在模型和每个 Change 中，合理补全其成立所需的细节，使承诺的范围与强度都有依据。Agent 区分项目现状与用户期望：代码只作为现状的证据，不代替用户意图。从探索到归档，都以同一个 Semantic Model 为依据，模型的各个分区与 Element Contract 都是它的组成部分。

息壤充分发挥 Agent 的理解、判断与创造能力，为它提供履行职责所需的充分依据、明确边界与可靠的确定性操作。

### Section: Key Examples

#### 只有旧工作区的项目

项目中没有 `.xirang`，只有另一名称的旧工作区。运行需要项目的命令时，报告没有找到 `.xirang` 项目，不读取旧工作区，也不迁移它。

#### 不同平台定位同一工作区

项目根目录的路径含空格时，CLI 在 Windows、macOS 和 Linux 上都定位到其中的 `.xirang`。在区分大小写的文件系统上，`.Xirang` 不是 `.xirang`。

#### 首次在交互终端运行

用户没有全局配置，首次在交互终端对有效的活动 Change `demo` 执行 `xirang model show-outline --change demo`，得到正常结果。没有采集提示，不生成匿名标识，不创建全局配置，也不发出上报请求。
