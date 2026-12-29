---
identity: guidance
---

## MODIFIED Sections

### Section: 公共基础

公共基础以英文陈述四项理念，不用第二人称，不写存储或阶段步骤，也不受 `proseLanguage` 影响：

1. 结构化表达[用户意图](element:project.root)：Semantic Model 表达项目意图，Change 表达演进意图，让用户用更少的注意力理解和决策，让 Agent 据此编译产品。
2. [Change Plan](element:change-plan) 约束本次约定，Semantic Delta 与 current Semantic Model 共同确定 [Expected Semantic Model](element:expected-semantic-model)。Change 的两部分共同忠实表达已确认的意图，实质冲突阻塞实施。
3. 完整的模型在各个抽象层级表达关联和适用条件下的保证。
4. Agent 协助用户澄清意图，在 Semantic Model 和每个 Change 中忠实表达意图，在授权范围内落实，区分项目现状与用户期望。

公共基础还说明怎样使用这些依据：

- 以 identity 引用语义对象。每个 Element 的 Declaration 说明其标识、Definition 和层级位置，Contract 说明这一层必须满足什么。实现是现状的证据，不能据此覆盖已确认意图或模型。评判已有实现和历史决定时，看它们是否符合当前意图和预期结果。仍然适用的已确认决定与约束继续有效。说明 [Agent](element:agent) 在已确认的表达和详略上可以自行决定什么。
- Change Plan 引用 Decision Record 时，用 `xirang record show <name>.md` 读取，按需用 `--entry <identity>` 选择条目。
- 说明 [Validation](element:project.root) 的判断依据。对模型和 Change，在各自范围内核实表达是否准确、完整，找出遗漏、矛盾和非预期约束。对方案和实际成果，选择适合对象和判断的证据，评价能否或是否已在预期使用场景下满足用户的实际需要。
- 区分 Proposal 的改进目标与 Tasks 中按需安排的实施目标。说明具体理由后可以调整推荐的工作流程，但已确认意图、用户授权、角色写入权限、适用的前提条件和协议格式不能因此改变。
- 说明如何复用指导、按 [Agent 的要求](element:agent)处理大输出，以及如何使用命令结果、共同背景和 Hook。

### Section: 写作、配置与记录的读取入口

- 编写或修订 Change 制品、Decision Record、Candidate 内容或其他受管文档前，读取 `.xirang/references/configuration/use.md`，取得[写作语言、标记、原题和成稿边界](element:writing)的要求。Propose 和 Build 在写作入口提醒。
- 设计或编写 Semantic Model 的任何部分前，读取 `.xirang/references/model/authoring.md`，取得[模型写作](element:model-authoring)的共同要求。仅修改 Relationship 或 Relationship Kind 时也适用；单纯查阅模型不触发。
- 形成或重组层级前取得分解指导。判断具体 Change 对已有模型的改动范围前，按[动态维护](element:model-maintenance)的要求，一并取得分解指导和维护指导。两个入口分开，独立 Build 只适用前者。
- 用户要求修改配置时才从 common 转到项目根目录下的 `.xirang/references/configuration/edit.md`。它说明授权范围、长期或仅本次生效、字段选择、内容保留、重读校验和简短报告。该入口不授予只读角色写权限。
- Apply、受委派实施改进的 Optimizer 和 Archive 在撰写提交说明前，用 `xirang config project --read git.commitGuide` 取得项目指导。隔离与合并配置由 Agent 按 [Git 扩展](element:git-extension)的指导读取。

[Decision Record](element:decision-record) 的指导按动作分为三份：

1. 为形成或修订设计开始使用记录时，以及进入 Propose 或 Build 时，取得共用的记录使用指导。它说明读取、向用户呈现、记录决定与呈现 Design Summary 的前提。
2. 写入或修订前取得写入指导。它说明确认即记录、条目写入标准和写入协议。
3. 选择、绑定记录，或把记录编入 Change 或 Candidate 时取得编译指导。Explore 不读这份指导。把记录按原名复制到 Candidate 的规则只写在 Build 的审查指导中。

### Section: 命令引用与核对

现行用户文档、生成工作指导的模板、Agent 指令、skill、提示词和现行 Element Contract 引用供用户或 Agent 调用的息壤入口时，只使用 `xirang --help` 及各级子命令帮助列出的命令和实际受管的 skill 名称。[补全脚本](element:completion-command)使用的内部协议不属于公开调用入口。

- 项目设置用 `xirang setup`。构建模型用 `xirang-build`，Candidate 的操作用 `xirang candidate` 的 `init`、`status`、`check` 和 `promote`。区分独立的实现评价与提升条件。提升后用 `xirang model check` 核对 current Semantic Model；报告警告，不因警告单独判定提升后的要求未满足。
- 说明质量验证与优化时，使用 `xirang quality` 的 `baseline`、`assign`、`open`、`import`、`skip-opt`、`changed-files` 和 `status`。
- 命令树、帮助、补全、诊断中的后续操作、文档与工作指导按对象使用 `xirang check`、`xirang model check`、`xirang candidate check`、`xirang record check`、`xirang config check` 或 `xirang extensions check`。校验通过只说明本次覆盖的确定性规则成立。

发现过时引用时，追查生成它的来源。有来源就从那里修正，使重新生成不会带回同一问题；只在保持仓库一致所需时更新生成的副本。

用可重复的核对分别报告现行文档、源模板、生成的 skill、帮助与补全、现行 Element Contract 和历史证据中剩余的过时引用。前五类中不能留有已退役的命令或 skill 入口。`.xirang/changes/archive/**` 和 `.xirang/history/**` 中的历史证据单独列出，保留原样，不从中生成现行指导。归档文件默认按历史证据处理，实际用作当前用户指导的部分按现行指导核对。

### Section: 表达与用户注意力

息壤编写的工作指导使用英文和项目术语表中的规范名，用普通大小写或祈使句直接面向当前执行者，不用大写强调词。按当前行动和所需依据组织入口，在判断发生处说清边界。

充分发挥执行者已有的专业能力。主动用准确、通用的专业术语引导执行者运用有助于当前判断的专业方法，点明其用途，不展开讲解执行者已经掌握的知识。具体方法的选择与运用由执行者在适用约束内自主决定。

只有省略示例容易误解时才举例，不把每个示例或推论都写成指令，也不在各阶段重复展开同一原则。

提问、报告、总结和审阅说明只呈现用户当前判断所需、且尚未知道或已有变化的信息。除非用户要求，不重复未变的信息。这不允许省略独立 Subagent 尚未取得的依据。

### Section: Key Examples

#### 从任一入口开始

只加载 common 后，用户说“进入 Explore”或“探索一下这个需求”，Agent 都加载 Explore。直接加载 Explore 而尚未读取 common 时，Agent 补读 common 后继续 Explore，不让用户手动补调。只做讨论时按 common 读取 `context`，不预读 Git 扩展、提交说明、写作配置、实验或实施与证据判断的指导。

#### 阶段转换不转移权限

`propose.before` 和 `apply.before` 均有内容。直接进入 Propose 读取前者；从 Explore 切换到 Apply 读取后者，不沿用 Explore 的执行规则。已有的共同背景可以复用，已确认的设计决定仍然交接。新委派的 Reviewer 和 Optimizer 各从自己的制品取得公共基础，不读取 `apply.before`，Reviewer 仍只读。

#### 两项改进对应三个实施目标

三个实施目标已全部勾选，但一项改进尚未达成。Agent 不能据此判定完成。

#### 恢复时只缺完成判断

完整审查、发现处置与优化均已完成。Agent 核实实际检出、基线、当前的 Change Plan 和 Expected Semantic Model、实施目标与必要修正的进度，并核对 Git、Quality 状态与正式历史、Agent Exchange 和已有证据。核实后可直接用完成指导判断，不必重读实施、委派和优化指导。必要证据失效时先补证，不能提前执行完成指导。

#### 从空模型开始并换会话继续

项目刚完成设置。Agent 用普通模型查询取得探索依据，随用户确认记录设计。Propose 相对空基准形成完整 Change。新会话恢复 Apply 时，核实 Change Plan，用 `xirang model show-outline --change <name>` 和按需检索取得经校验的 Expected Semantic Model 后继续，无须先 Build。已有有效非空模型的项目也不多做检查或增加日常输出。

#### 从实际入口找出矛盾指导

common 已统一说明决策分级，Propose 入口也引用它，但起草 `design.md` 时经 `propose/drafting.md` 读到的 `artifacts/design.md` 仍要求“重大架构权衡先询问用户”。Agent 在 Apply 中从 Propose 入口追查，在首次送审前对齐两处。此后，用户已确认“持久化后才回报成功”、项目证据表明异步确认不满足约束时，Propose 直接记录同步确认的选择与依据，只把真正未决的取舍交用户决定。
