## Solution

### 1. 概念来源与现行用词

`project.root`、`semantic-model`、`element-declaration` 与 `element-contract` 所在的层级表达项目概念、边界及承诺。用 `docs/glossary.md` 规定规范名、中文名、简称与退役写法，删除其对旧定义层级的权威性声明，复核“与现有文本的差异”并只保留真实未决差异。用现行模型与工作指导核对两份历史文档独有的内容，不把旧语法、阶段或行为当作待恢复的需求。删除根目录的 `xirang-definition.md` 和 `xirang-contract.md`，清理 `README.md`、`docs/xirang-integration.md`、命令引用审计等现行依赖，不另建平行规范。`section`、`example` 的语义沿用现行约定。`section`、`mechanism-expression-authoring` 和 `authoring-conventions` 中指 Section 的“大点”改用规范名；正文中指 Example 的 Acceptance Case 改称示例，保持 Key Examples 写法和规范效力。历史材料保留原始语境。

按含义同步标题、Definition、Contract、链接、工作指导、CLI 文案、实现标识及项目文档。除了下面的结构调整，还包括：

| 概念与负责对象 | 统一后的用法 |
|---|---|
| `semantic-delta`、`semantic-delta-entry` | Entry 的应用方式称 operation（操作类型），取值仍为 `ADDED`、`MODIFIED`、`REMOVED`。“修改语言”等普通句子不是术语。 |
| `semantic-model`、`arch-impact`、`deterministic-operations` | identity 的中文名用“标识”。区分对象引用与“产品身份”等不同含义，不因文字调整改变标识的组成和比较规则。 |
| `realization`、`agent`、`responsible-for` 及各阶段角色 | 承担阶段职责时称 Agent role；区分阶段、执行者与角色。 |
| `intent-first-path` | Explore 澄清 Change 草案，通过 Design Summary 交接；依据已足够时仍可直接由 Propose 形成 Change。 |
| `agent-workbench-projection`、`project-tooling-configuration` | 生成并同步给所选工具的制品称 Agent workbench（Agent 工作台），工具原生调用语法按实际语境描述。 |
| `decision-record-mechanism`、`decision-record` | 用 Decision Record 机制称维护行为，用 Decision Record 指它维护的记录。避免把“确认”这个动作改成制品名称。 |

### 2. 保留语义边界，更新结构

下表左列是当前模型中的标识，右列是目标。不以双份对象或别名维持旧入口。标识改变以移除旧对象、新增完整目标对象表达，更新直接子节点、关系两端和正文引用。仅改名的 Section 保留承诺及示例。以完整目标校验引用闭包，不能只检查修改的单元。

| 原标识 | 目标标识 | 边界与联动 |
|---|---|---|
| `change-closure` | `archive` | Archive 在 `change-realization` 下结束活动 Change。`change-archive`、`change-sync` 仍是子能力；`archive-role` 仍是 Agent 的角色。交付应用 Delta，放弃不应用。更新 7 条关系。 |
| `capability-specification` | `capability` | 用概念而非文档形式命名 Kind。保留 `contract: required` 和能力共有的边界、处理与结果承诺，不并入 Contract 可选的 `element`。去掉这个 Kind 上的 `contractFormat: business-specification`。 |
| `internal-agents` | `subagents` | 在 `agents` 下与 `agent` 并列。`reviewer`、`optimizer`、`experimenter` 和共同约束 `subagent-self-read` 随父标识调整，后者不是第四个角色。 |
| `internal-subagent-generation` | `subagent-generation` | 仍在 `agent-workbench-projection` 下，为三个角色生成工具原生制品，不执行委派任务。 |
| `design-record` | `decision-record-mechanism` | 仍在 `collaboration-structure` 下，负责维持意图、决定、理由和适用范围。 |
| `confirmed-design-record` | `decision-record` | 由上述机制维护的决策依据，允许同一份记录同时含 pending、accepted 和 excluded 条目，名称不暗示全部确认。 |
| `design-record-operations` | `decision-record-operations` | `deterministic-operations` 下的记录管理能力。三项记录相关改名共更新 10 条关系，包括两端同时改名的产生关系。 |

现有 40 个能力实例都采用新 Kind，其中两项能力另按表中决定改名。仅调整 Kind 不改变实例标识、职责或层级。不将本项目的选型写成框架限制；既有记录、历史基准中保存的原值不因清理 Kind 而被重写。

### 3. 委派与工作指导

Agents 统称参与 Realization 的 Agent 和 Subagents。Agent 与用户交互、负责整体推进及委派，取消 `main Agent` 专门术语。Subagent 接受 Agent 委派，在独立上下文中完成特定工作并返回结果。名称表达委派关系，不为工具增加角色或权限。Agent 在 Apply 委派 Reviewer 时，Reviewer 独立完成审查并向 Agent 返回结果；处置仍由 Agent 负责。

`guidance/fragments.md:7` 的 `delegated-responsibility` 原文：

> Judge by the overall objective and investigate whatever the assignment needs, but act only within the assigned role and scope. Report a worthwhile finding outside them to the main Agent and continue the work it does not affect.

Reviewer、Optimizer 和 Experimenter 所在的独立上下文不一定有项目术语表。由共享片段说明一次委派关系，保留调查、行动、反馈和继续工作的边界；三个角色后文直接用 Agent 指代委派方。目标主体措辞：

> You are a Subagent working on a task delegated by the Agent. Judge by the overall objective and investigate whatever the assignment needs, but act only within the assigned role and scope. Report a worthwhile finding outside them to the Agent and continue the work it does not affect.

同步各角色、阶段、参考、CLI 诊断、项目 hook 和项目分解指导的相关用词。`participants` 在分配职责时按权限区分用户、Agent 与 Subagent；`agents` 下六个阶段角色仍归 `agent`。交接委派的接手者是 Subagent；跨上下文重用指导时，以实际执行者是否已取得完整当前内容为准。Build 的通用独立审查不要求预装三个具名角色的制品。`src/core/shared/subagent-generation.ts` 中 `getInternalSubagentTemplates()` 改为 `getSubagentTemplates()` 并更新消费者。沿用按名称登记的模板、角色与工具能力清单，更新受管副本，不以目录扫描、模式匹配或手改生成物替代源文件和登记。旧文件所有权核对所需的历史字面量不作为现行概念或别名。

`tool-paths` 和 `workspace-update` 中承载 Agent 的工具称 Agent 工具，与 `agent-tool-integration` 一致。工具原生目录和配置字段按原协议使用。`delivery-validation` 中的本地测试分组标识 `agent-work-surface` 相应改为 `agent-workbench`，保持原有成员、选择和去重规则，调整登记和使用示例。

### 4. 当前记录格式与出错路径

`decision-record-operations` 统一记录的创建、渲染、读取、绑定路由和格式诊断。将 `DesignRecord` 等实现命名统一为 Decision Record 对应形式。创建记录、元数据类型、完整文档与仅读取文件头的路径、模板生成共用当前 `entity: decision-record` 定义；保留文件名标识、`schemaVersion: 4`、既有命令、绑定和基准语义。`cli` 的通用诊断规则也适用于 `validation-commands`、`candidate-commands` 等实际解析记录的入口。

按实际出错对象选择模板，不按顶层子命令猜测。完整文档的错误指向 `record.md`，包括更新时旧文件错误或 Candidate 来源记录错误；创建输入、更新补丁的格式错误分别指向 `record-create.yaml`、`record-update.yaml`。经现有模板登记与构建流程生成同源文件。文本诊断给出模板路径，JSON 保留 `repair.templatePath`。错误可定位时保留来源、字段和位置；读到不合格式的文件不改写原件。不把权限、缺文件、历史差异或其他非格式问题伪装成模板错误。

格式诊断不改变命令的失败边界。`validation-commands` 无法读取绑定信息时校验失败；`change-archive` 仍只解析路由头，不能确认归属时按现有规则警告，给出 `record.md` 的路径并让该记录原样留在活动目录，不因格式改名而改为阻断归档或解析记录正文。`candidate-commands` 解析来源记录失败时，不提供可提升的审阅摘要。

路径随安装位置解析，使用 Node.js 的路径与文件 URL API，沿用既有项目相对路径输出约定。Windows 驱动器路径包含空格时，模板路径仍指向本次安装的实际文件；macOS、Linux 同样不依赖启动目录或固定分隔符。产品不识别旧值为有效类型，不做兼容读取、自动转换、专用迁移或对外迁移指导。既有受控格式修复、文件保护与 Candidate 审阅规则保持不变。

### 5. 本仓库自举与中断边界

运行中的内容以实施时实际读取的活动集合为准。`record list` 与 Change 绑定发现都会读取 `.xirang/records/` 下未绑定记录的文件头，不能只处理本次绑定文件。设计时的 7 份活动记录中 5 份已有相关差异，另 1 份仅有非直接相关变化，无活动 Candidate。实施前重新核对，不依赖固定数量或把其他记录的决定并入本 Change。

切换前以原 CLI 保留活动清单、原始字节及差异依据；新实现、构建产物和模板就绪后，通过同一检出中现有的 `xirang record repair` 逐份提交经核实的完整候选和原件摘要。该操作只用于本仓库这次调整，不为旧类型引入识别分支。仅替换实际 frontmatter 的 `entity` 值，保留文件名、换行、正文、绑定、决定与历史基准，包括正文或基准中的旧名。写前核对来源未变；并发修改、不可核实或中断时保留现状，重新盘点，只继续尚未完成且可核实的项目。混合格式期间不能宣告完成或继续依赖全体记录的流程。以同一模型基线比较格式切换前后的差异，区分未来模型归档导致的真实变化。不能为消除差异而刷新基准。

不处理历史档案。若实施时发现运行中的 Candidate 依赖来源记录，遵守 `semantic-model-build` 的精确字节与用户授权约束；来源不一致时停止相关操作，不能覆盖快照或沿用失效的确认。无需为此新增产品迁移流程。完整调整后使用与本次格式一致的项目 CLI 完成校验、质量交接及后续获授权的归档，不与仍采用旧格式的全局 CLI 混用。

## Acceptance Criteria

1. 两份历史文档已删除，现行文档、使用入口与工具不再要求读取它们，仍可找到项目定义与用词依据。
2. 完整目标模型通过校验；六个 Element 标识、能力 Kind、40 个实例、7 个父标识及 17 条关系按方案对应，链接可解析，原有职责与约束不丢失。
3. 按概念核对完整模型、实现、CLI、工作指导与现行文档，表中的用词和结构一致，没有旧名兼容入口；区分普通语义、退役词说明和历史证据。
4. 本仓库运行中的记录在同一模型基线上除文件头 `entity` 值外字节不变。格式与结构仍有效；决定、绑定、基准和已有差异不被掩盖或自动接受。
5. 已归档 Change 与记录、Build history、历史调研资料未被改写。
6. 不增加迁移支持。旧格式及错误输入被拒绝，原件保留；按第 4 节经文本与 JSON 诊断找到相应的现行可读模板，模板符合对应输入格式，完整文档使用 `decision-record`。非格式问题不误导至修复模板。Candidate 的来源字节、独立审查和用户确认保护不变；无效来源不能取得可提升的审阅摘要。
7. Agent 与 Subagent 的职责、权限、委派与反馈行为不变。三个角色各自获得共同约定，受管制品与源指导一致，角色制品及工具登记范围不变。
8. 构建、Lint、全量回归及生成幂等性验证通过；术语表的差异清单反映实际剩余工作。
