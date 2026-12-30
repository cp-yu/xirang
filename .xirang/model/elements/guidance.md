---
identity: guidance
parent: project.root
definition: 工作指导是息壤为 Agent 和 Subagent 履行各自职责提供的知识与行动指引。它按执行者和当前工作组织，使执行者从自己的入口就能取得作判断和采取行动所需的依据。各阶段与 Subagent 的职责决定指导的内容，Agent 工作台把这些内容提供给不同的 Agent 工具。
---

## Contract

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

### Section: 使用命令结果与项目配置

公共基础给出按需读取[命令使用指导](element:shared-references)的入口。其他指导只列当前任务所需的调用。日常示例省略 `--json`，保留 `--history` 等决定信息范围的参数；需要程序处理时可选命令支持的 [JSON 模式](element:results-and-diagnostics)。生成的指导中，`xirang config project --select` 一律不带 `--json`。

普通查询项目配置时，直接遵循 common 的公共基础：用 `xirang config project` 选取当前所需字段的有效值，不重新解析原始 YAML。用 `xirang config project --read <字段>` 分别读取[配置命令支持的指导文件](element:config-command)。Change 的制品状态和 Quality 状态分别用 `xirang status` 和 `xirang quality status` 查询。

公共基础指引 Agent、Reviewer 和 Optimizer 用 `xirang config project --select context` 读取[共同背景](element:project-config)，按原意遵循，包括 Markdown 和多行内容。背景的缺失、读取失败、复用与重读按该字段的规则处理。

公共基础对 [Hook](element:extensions) 使用以下表述：

> Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes `guidance`, follow each entry as its point's guidance. Hook guidance adds to built-in guidance rather than replacing it.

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

### Section: Apply 在各个判断点取得的指导

委派、取得和导入独立结果、核实、失败处置与恢复，分别遵循[审查](element:review)或[优化](element:optimization)的要求。恢复 [Apply](element:apply) 时，先核实当前的 Change Plan 和 Expected Semantic Model，再从首个尚未完成的适用步骤继续，可以直接进入审查、处置、优化或完成判断。实施或评价实施成果及其证据前，按需取得[实施与证据判断指导](element:evidence-and-diagnosis)，从后续步骤直接恢复也适用。

- **实施。** 进入实施步骤即读实施指导，即使无需改代码。其中说明实施、验证、只在实施循环中适用的纪律，何时读取修正、诊断等专项指导，以及何时值得提前做局部审查。使用任务文件时读取任务写作指导。
- **修正。** 已完成的工作不符合要求，或既有行为有缺陷时，读取修正指导。它连续说明如何分析原因和影响、一并修正同因问题、复核、留下过程记录，以及处理复发。实施、自查和处理发现都指向这一份，不各自重复。
- **自查。** 每次委派审查前读取自查指导。Apply 的流程和审查委派指导各有入口，使提前局部审查和复审也能取得。
- **委派。** 实际委派时才读审查委派指导，取得各类审查的委派方法。这里不重复各类审查的进入条件和自查要求。
- **处理发现。** 处理意见时读取发现处置指导，了解如何收齐、核实和裁决整轮发现，以及安排复审。已证实的问题按修正指导处理。
- **优化与复审。** 优化时读取优化委派、结果处置和后续判断指导。处理审查意见后按 `correctionReview` 取得修正后复审指导。优化后按 `optimizationReview` 取得优化后复审指导。
- **使用 Quality 命令。** 准备委派输入和导入交付时，Agent 按需读取 `quality/cli.md`，取得命令用法、只读模式、审查和优化的委派输入格式。Reviewer 和 Optimizer 分别从自己的制品取得交付格式。命令帮助与 Agent 工作台共用 CLI 实际采用的命令和字段定义。执行时机与结果处置由阶段和角色指导说明。
- **判断完成。** 判断实施是否完成、总结与交接时取得完成指导。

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

### Section: 每份制品的静态写作指导

按制品提供一致的静态指导，依次为 Definition、Guidance、Template。定义写明用途、在形成 Change 时的作用、内容边界、写入策略及只读校验。缺少必需的边界或写入策略时，加载失败并指出制品与字段。按各制品指定的路径，相对安装包的 `guidance/` 目录取得源文件。找不到时，指出制品和路径，不提供残缺指导。

配置和 `.before` 追加的指导从相应入口取得，不改变定义。能读到指导不表示前置制品已齐备。校验只给出诊断和按需请求的预览，状态只由显式操作写入。

### Section: 复用与读取失败

指令中的“读取”或“加载”指具备完整的当前内容。同一执行者在同一项目中可跨阶段复用仍有效且完整可用的指导，包括同一挂接点的内容。各入口不重复这项限定。补齐公共内容后继续原阶段，不重新选择或重复加载该阶段，也不预读其他挂接点。

换执行者、指导变化或所需正文不再完整可用时，重新取得所需内容。仅有“已读”记录不能代替正文。Agent 已读不等于 Subagent 已读。复用不取消对模型、Record、配置、Git 或 Quality 的适用状态检查。来源或目标变化、有相关偏移、状态未知或丢失上下文时，重新取得当前依据。

读取失败如实报告。输出截断时缩小范围或分批取回缺失部分，不能当作完整证据。缺少必需的 skill 或专项指导，报告具体阻碍，不继续依赖它的工作。项目选定的分解、动态维护或复审指导无效或不可读时，同样停止相关工作，不拿其他指导替代。

### Section: 命令引用与核对

现行用户文档、生成工作指导的模板、Agent 指令、skill、提示词和现行 Element Contract 引用供用户或 Agent 调用的息壤入口时，只使用 `xirang --help` 及各级子命令帮助列出的命令和实际受管的 skill 名称。[补全脚本](element:completion-command)使用的内部协议不属于公开调用入口。

- 项目设置用 `xirang setup`。构建模型用 `xirang-build`，Candidate 的操作用 `xirang candidate` 的 `init`、`status`、`check` 和 `promote`。区分独立的实现评价与提升条件。提升后用 `xirang model check` 核对 current Semantic Model；报告警告，不因警告单独判定提升后的要求未满足。
- 说明质量验证与优化时，使用 `xirang quality` 的 `baseline`、`assign`、`open`、`import`、`skip-opt`、`changed-files` 和 `status`。
- 命令树、帮助、补全、诊断中的后续操作、文档与工作指导按对象使用 `xirang check`、`xirang model check`、`xirang candidate check`、`xirang record check`、`xirang config check` 或 `xirang extensions check`。校验通过只说明本次覆盖的确定性规则成立。

发现过时引用时，追查生成它的来源。有来源就从那里修正，使重新生成不会带回同一问题；只在保持仓库一致所需时更新生成的副本。

用可重复的核对分别报告现行文档、源模板、生成的 skill、帮助与补全、现行 Element Contract 和历史证据中剩余的过时引用。前五类中不能留有已退役的命令或 skill 入口。`.xirang/changes/archive/**` 和 `.xirang/history/**` 中的历史证据单独列出，保留原样，不从中生成现行指导。归档文件默认按历史证据处理，实际用作当前用户指导的部分按现行指导核对。

### Section: 评价指导的效果

减少上下文开销时，依次取消无必要的调用和读取，删去无用回执与重复内容，缩小范围，最后才用更紧凑的表示。

在同一任务目的和场景下比较 stdout、stderr、文件读取与累计开销。把同量内容从 CLI 移到文件不算收益；没有运行分词器，不报告节省了多少 token。

比较行为时保持 LLM 和设置一致，既重复同一场景，也比较不同场景。检查工作成果、加载情况、暂停、返工、耗时与能取得的 token 用量。缺少必要语义或用户确认就是退步。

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
