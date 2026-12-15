---
entity: element-declaration
identity: skill-generation
kind: capability-specification
parent: agent-workbench-projection
title: 公共与阶段 Skill 交付
definition: 公共与阶段 Skill 交付是息壤工作指导面向用户 Agent 的投影契约。它独立承载 common 与六个阶段的入口、内容分工、配置和语义读取、按需指导、阶段行为及合法 frontmatter；共享生成与同步由工作面整体负责，内部角色和专项 reference 的完整内容由各自交付能力承担。
---

## Specification

### Section: Scope and Non-goals

公共与阶段 Skill 交付 SHALL 提供 common 及六个用户阶段的合法 skill 制品、入口和工作指导，组织公共依赖、阶段行为及按需协议。内部角色完整定义和专项 reference 内容由对应交付能力承担；共享同步与工具适配由工作面整体负责。

### Section: Business Logic

Propose、Snack 及共享差量写作入口 SHALL 以 `semantic-delta` 标识完整 Semantic Delta，读取项目根 `.xirang/references/artifacts/semantic-delta.md`；该文件固定交付 `semantic-delta.before` 读取指令。制品依赖及完成状态使用同一身份。

Skill 交付 SHALL 联合组织公共入口、阶段动作和按需指导，使独立入口获得所需依据并保留适用工作边界。

#### 入口、公共内容与复用

common SHALL 由两部分组成：公共基础承载 Philosophy、Semantic foundation、Key path、Load and reuse（含缺少必需 skill 或 reference 即为具体阻碍）、Large output、配置使用核心（context 读取与 hook 作用范围）及外部系统按需入口；主 Agent 部分承载阶段路由、用户权限与回合推进、阶段切换时的规则选择与按受托角色的 description 提供委派信息和适用的项目约束、写制品前读取 `.xirang/references/configuration/use.md` 的触发，以及配置修改与分解方法编写入口。主 Agent 的 common 交付两部分；Reviewer、Optimizer 制品在生成时内联公共基础，不含主 Agent 部分，也不加载 common。common 只保留进入即需要的内容：按步骤或条件才需要的内容由 reference 承载并在阶段或步骤的触发处读取；已由阶段、共享片段或 reference 触发的入口不在 common 重复登记。

common SHALL 交付英文 Philosophy，依次表达：Xirang 是结构化的人类意图，其根本出发点是让用户以更少的注意力理解和决策项目，并让 Agent 将其编译为与意图一致的产品；Change 的 Semantic Delta 应用于当前 Semantic Model 确定 Expected Semantic Model，`proposal.md`、`design.md` 与 `tasks.md` 解释原因与做法、不定义目标语义，冲突时以 Delta 为准；Agent 无需猜测任何影响层级、Contract 或 Relationship 的决定时模型才完整；Agent 忠实将已授权意图落实到项目，现有代码是实现证据，不得悄悄覆盖已确认意图或 Semantic Model；流程指导给出默认值，能陈述具体理由时可以偏离并写明理由，已确认意图、用户授权、门禁、协议格式、角色写入边界与关键路径保证的可信证据不是默认值。该定义片段不承载存储分区、真实编译器管线、语法细则或阶段执行步骤，不受制品 proseLanguage 覆盖。

用户只加载 common 并表达阶段意图时，Agent SHALL 读取相应阶段 skill；直接加载阶段时补齐缺失 common，保留已选阶段。用户调用阶段 skill 即进入该阶段；Agent 自行加载阶段 skill（按描述匹配自动加载或只为查看规则）不改变当前阶段。阶段正文保留职责、动作、输入权威、停止/确认条件及输出交接，完整规则仅在负责的 common/reference 维护，入口保留触发和必要提醒。common 的阶段路由只给出阶段到 skill 的对应表、各阶段用途与定位规则，不以示例句列举意图说法；意图不能确定有后果的阶段选择时先澄清。

skill 与 reference 中读取或加载 reference 的指令，含义为具备其完整当前内容，而不是重读；各入口不重复复用限定。同 Agent、同项目且指导仍有效可用时跨阶段复用；新 Agent、必要正文丢失或指导变化时取得所需内容。Reviewer、Optimizer 的公共依据来自其制品内联的公共基础，按同一复用规则判断所需 reference 是否可用，保留受托角色及权限，不选择用户阶段。主 Agent 已读不等于子 Agent 已读。缺少必需的 skill 或 reference 时报告为具体阻碍，不在缺少其指导时继续。

#### 关键路径与大输出

common SHALL 定义 Key path：Change 作出一项或多项改进，其关键路径保证是承载这些改进、构成该 Change 主要交付内容的保证；任一关键路径保证失守，Change 即未达成目的；每项改进均由关键路径保证承载。common 只给出该定义，不列举各阶段义务；各阶段引用该定义；设计说明关键路径与验证方式，实施、审查和优化按同一 Guarantee check 取证，不在会话或制品中另行建立、维护或恢复逐项保证清单。

common 主 Agent 部分的 Decisions 小节 SHALL 定义 Decision tiers，所有阶段在让用户参与前先对每个待决事项分级；各阶段引用该分级，不另行维护判定标准或问法：

1. 用户裁决：会改变用户已确认的意图（无论在 Semantic Model、Record 还是本次对话中），或第 2、3 类都无法确定。Agent 以用户熟悉的说法依次说明它涉及什么、为何出现、所涉现有约束为何被引入、当前状态（有助时举例）、各选项及后果与推荐，其中包含经工具、子代理或 Review 获知而用户尚未看到的信息、省略已说过的内容，一次只问一个聚焦问题；同一决定影响多项发现时一并说明；用户回答前不把该选择当作已定。
2. 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在推导出后的下一次回复中连同推导依据呈现；可多条一并呈现，存在下一个用户裁决问题时与其一起呈现，不为此单独停下等待，也不留到 Design Summary 统一说明。用户回复时未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。用户已表达的偏好与要求不再重复询问；已确认意图能确定答案时，不请用户修正 Agent 自身的错误。呈现不替代第 1 类所需的确认。
3. 事实：项目证据或实验能得出，包括现有内容是什么，以及在决定依赖它时，它为何被引入、该理由是否仍成立。引入理由说明当时有什么需要，以及引入这项内容如何满足该需要。建议去留时须能指出支持当时需要及满足方式的证据；证据不足时说明缺哪项事实，不据此推荐。先查证或实验，仍无法确定时才询问用户，并指出缺少的事实。

common SHALL 规定：预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），先写入文件，再只读取所需部分（如失败项、汇总统计或相关片段）。该规则在公共基础中，适用于所有阶段及内联公共基础的 Reviewer、Optimizer；Experimenter 不加载 common，由其角色内容直接规定同一规则。

common 公共基础的按需入口 SHALL 登记：设计、实现或验证依赖外部系统的行为时，读取项目根 `.xirang/references/implementation/external-systems.md`。该入口只在公共基础登记，各阶段与内联公共基础的 Reviewer、Optimizer 经此取得；阶段 skill 与 Apply 实施指导不另设触发句。

#### 配置与模型读取

common 公共基础 SHALL 包含配置使用核心和 `xirang config project --select context` 入口：加载后读取项目背景并原样遵循其含义、Markdown 与多行内容，同项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读；不重解 raw YAML；hook 内容只在其点生效，每个点的位置给出自身读取指令，CLI 结果携带 hooks 内容时按该点的指导遵循，作为内置指导的附加要求。写制品才需要的 proseLanguage 与 canonical tokens、配置与指导不写入制品由 `.xirang/references/configuration/use.md` 承载；主 Agent 在编写或修订 Change 制品、Record、Candidate 单元或其他受工作流管理的文档前读取它，Propose、Snack、Build 在写作入口保留读取提醒。Apply、受托改进的 Optimizer 与 Archive 在撰写提交说明前以 `config project --read git.commitGuide` 取得指导；隔离与合并配置由 Git 扩展内容自行读取。生成指导中的 `xirang config project --select` 查询一律不带 `--json`；`--read reach`、`--read decomposition`、`--read reassessment`、`--read optReassessment` 与 `--read git.commitGuide` 分别读取指向文件。

用户请求修改配置时 SHALL 按需加载项目根 `.xirang/references/configuration/edit.md`，取得授权范围、长期/本次、字段选择、内容保留、重读校验与简短报告规则；此入口不授予只读角色写权限。

模型导航 SHALL 按有限 search 候选、outline 整体层级、impact 局部影响和显式 identities 的 query/query --contract 展开。读取仅涵盖当前决策需要的对象，完整 Declaration/Contract 不摘要、不截断、不从名字或代码猜测。不批量 query 全部 impact 结果；snapshot 保留给必要全局诊断，默认 onboarding 不使用它。整体理解丢失时先恢复 outline，具体语义缺失时查询其 identity。各阶段与内联公共基础的角色在导航或解读 Semantic Model 前读取 `model/context.md`，由各自入口给出触发；Build 在概括已有模型与选择基线前同样读取。以 `xirang expected` 读取 Change 目标语义时，先取得改动索引，再读取当前问题所需对象，只在需要全部改动目标时使用 `--all`；该用法只在 `model/context.md` 维护，且不以“存在活动 Change”为选用条件。选用它的只有 Apply、Reviewer、Optimizer，由各自触发句决定，不分别读取 Delta 文件与当前 Contract 再自行合并；Explore、Propose、Snack 保持各自读取 Change 制品的方式。

公共基础 SHALL 提供 `.xirang/references/cli/use.md` 的按需入口。面向 Agent 直接阅读的日常 CLI 示例省略 `--json`，保留 `--preview`、`--details`、`--history` 及其他决定范围的参数；需要程序处理时可选支持的 JSON 模式，不假定两种呈现逐字段相同。扩大读取前说明具体问题，代码/测试先定位拥有行为的符号或用例，再读必要范围。并发只用于独立小查询，不输出过量原始嵌套 JSON。

#### 分解与阶段工作

Build/Explore/Propose/Snack 仅在形成或重组 hierarchy 时，按 `config project --read decomposition` 的输出取得有效方法；普通 Contract-only 工作不加载它。框架父子精化、同级 MECE、广度优先和用户授权纪律由 semantic-authoring 承载，项目方法决定具体分解维度；不要求每层机械等待确认。

创建或修改项目方法时，common SHALL 路由到 decomposition-authoring 指导；方法是项目维护的独立 Markdown，通过 decomposition 选择。日常使用方法不预加载编写指南，不修改受管默认文件替代自定义方法。

Build SHALL 确定探索范围与权威依据，编写 build.md 和四分区 Candidate，使用 candidate validate 并经用户确认提升；不依赖内部 Agent 可用性。Propose 对照当前意图审视已有承诺和实现，查清可能妨碍目标的约束及后果。Apply 按目标模型、适用的任务与当前代码实施；有普通目标时以 Goals、Contract、Verify 对齐，跳过项保留历史处置，修正按实际跟踪需要写入，具体测试工作由 Apply 决定。适用工作身份按需读取测试质量和语义写作指导，复用有效内容。

实验路由 SHALL 由 `.xirang/references/experiments/routing.md` 承载：主 Agent 亲自执行需要用户实时参与的实验，输出无论大小都写入文件，只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 在运行或委派实验前读取它，Apply 在可行性问题需要实验解决时读取它；common 不包含实验路由。

Snack SHALL 明确适用于已发生代码变化，可接收显式 Change 名或检测活动 Change。证据包括 conversation context、working-tree、staged、HEAD 及用户指定 commit/range；对照模型识别影响和 Contract 覆盖，按缺失、陈旧、不一致或已一致状态有条件地调和 proposal、design、Semantic Delta，形成时不生成 tasks.md，已一致内容不重写。描述与正文均须表达此边界。调和指导交付形成方式、预览校验以及直接归档、先审查或继续开发的选择；用户选择先审查时一并交接已有实现之前的基线起点。

#### 用户权限与回合推进

common 主 Agent 部分 SHALL 以 `User authority and turn flow` 一节统一承载用户授权与行动规则，分为 Decisions、Authorization 与 Continuing and stopping 三个小节，各回答一个问题，不编号为顺序流程。阶段 skill 与 reference 删除被其覆盖的授权句，只保留本阶段特有的门禁与动作处的必要提醒（如 Build 的替换询问与 digest 确认）；Reviewer 也读取的 reference 中的授权句（代码退役的数据处置、外部系统的真实操作）保留在原处。

Authorization SHALL 以原则判断，不逐条登记动作：超出用户授权范围的动作及独立授权动作——任何模式的归档、提升 Candidate——以及在当前工作内无法撤回或影响超出当前工作的动作——替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent——须先取得用户的明确同意。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有确认保留（Build 提升前的 digest 确认、交付缺口须获知情批准、放弃须用户明确选择）。Agent 自行加载阶段 skill 不改变当前阶段。只为动作做准备、使其可行或提出它的情形不构成授权：确认设计、完成上一步、呈现选项。

用户 SHALL 可随时以自然语言切换阶段，不要求当前阶段完成或产出被接受。遵循当前阶段的规则与职责。common 的 Stage entry SHALL 指导主 Agent 依据整体目标调查履职所需情况，按当前阶段职责和权限行动，将有价值的职责外发现交相应阶段或按 Decisions 提请用户处理，继续不受影响的工作。common 的 Continuing and stopping 统一指导主 Agent 在恢复工作或情况变化时，根据整体目标和当前证据决定复用、修订或重做哪些工作；请另一位 Agent 接续委派时，说明进展和下一步。各阶段保留适用的触发、准备、确认、校验与授权门禁。Authorization 只规定授权范围与边界，设计修改的决定权由 Decisions 与相应阶段的确认规则规定。对于同一个 Change，按 Explore → Propose → Apply → Archive 的顺序授权至用户指定阶段。范围内按需自由往返，超出范围先取得明确授权。多阶段计划按用户指定顺序执行，满足中间审阅与开始实施的阶段授权。限制和撤回优先，不延伸到其他 Change、Build 或 Snack。阶段转变和 Apply 内转入实验随下一项工作告知，不为告知单独停顿。

common 不设受托子代理默认等待预算；没有明确提醒约定时，经过时间或一次等待读取超时不触发用户询问；明确约定时按约提醒。Continuing and stopping SHALL 适用于所有阶段：已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度随下一项动作报告，不单独发出只报进度的回复，没有工具调用的回复即结束回合；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent，或已授权范围的输出完成时结束回合。

#### 生成与验证

skill 的 name、description、license、compatibility、metadata SHALL 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

上下文优化 SHALL 先取消无必要调用和读取，再删无用回执与重复内容，再缩小范围，最后选择紧凑表示。相同任务目的和场景比较 stdout/stderr、文件读取及累计开销，未运行 tokenizer 不报告 token 节省；不把同量内容从 CLI 搬到文件当收益。行为比较控制模型和设置，覆盖重复及不同场景，检查产物、加载、暂停、返工、耗时与可得 token；必要语义或确认缺失属于回归。

#### hook 读取指令

生成工作面 SHALL 在 hook 表登记的每个显式读取位置写入一行 `Follow the output of \`xirang hooks --read <point>\`.`；空点也保留指令，读取结果为空。阶段 `.before` 与角色 `.before` 位于各 skill 与角色说明的入口位置；自查、Opt、主动读取的阶段 `.after` 与制品 `.before` 位于 hook 表登记的位置。仅因补齐 common 不重新选阶段，也不预读其他点的内容；同一点在同项目且内容仍可用未变时复用，读取失败报告，不伪称已加载。

公共配置指导 SHALL 表述为：“Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes a `hooks` section, follow it as that point's guidance. Hook guidance adds to built-in guidance rather than replacing it.”

### Section: Edge Cases and Exception Handling

指导 SHALL 对实际缺口采用下列边界：缺少 context 不制造要求，查询失败报告且不伪称成功，不引入监听；无法读取配置选中的分解方法时停止结构工作，不替换方法。阶段按 CLI 在当前入口报告的状态与可用来源行动。常驻指导不分阶段铺陈首建流程，不要求为判别首建额外运行检查或加载专项说明；已有对象按需读其 Formal 原文，新增对象的目标取自已确认设计和 Change，不向 Formal 索取不存在的原文。已有模型损坏时，只读探索可声明限制并使用部分证据，编译或写入语义的工作不得视为空基准。

来源或目标变化、相关 drift、状态未知及上下文丢失 SHALL 触发所需当前依据重读；普通阶段复用不取消 Record、模型、配置、Git 或 Quality 检查。读取输出被截断时缩小或分批取得缺失内容，不能当作完整证据。缺少实质用户决策时停在适用确认点，已进入阶段不代表获得决定授权。生成 frontmatter 含特殊字符时必须仍可解析，不能以表面无引号文本假定正确。

### Section: Key Acceptance Cases

以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

#### Acceptance Case: 受托任务的提醒由用户约定

用户明确要求「十分钟后告诉我」时，主 Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。

#### Acceptance Case: 双向入口不循环

只加载 common 后说“进入 Explore”：加载 Explore。直接加载 Explore 且 common 缺失：补读 common 后继续 Explore，不重新路由或要求用户手动补调。

#### Acceptance Case: 阶段复用与新 Agent

同项目从 Explore 到 Propose，公共指导仍有效则只补新增需求；新委派的 Reviewer 从其制品内联的公共基础取得公共依据，不加载 common，保持只读角色。

#### Acceptance Case: 配置按需消费

进入 Explore 后读取 context，不无条件加载 Git 扩展内容、提交说明指导或 `configuration/use.md`；首次编写受工作流管理的文档前读取 `configuration/use.md`；用户请求修改配置才加载 edit reference。

#### Acceptance Case: 分解方法与缺口

Contract-only 修改不读分解方法；结构工作取得配置路径后文件不可读，则停止该工作；用户创建方法时加载编写指南并保存独立项目文件。

#### Acceptance Case: 渐进模型读取

impact 返回多个身份时，只 query 当前判断需要的完整语义；整体上下文丢失时恢复 outline，输出截断时取得缺失内容，不用旧摘要补猜。

#### Acceptance Case: Snack 证据和条件调和

仅有 staged 变更时也能定位影响；制品与实现、模型一致时不重写，缺失语义时形成 Delta；任一情形都不生成 tasks.md。

#### Acceptance Case: 合法 Frontmatter

description 含 sync:、双引号或换行，在 setup/update 交付的 YAML 中可解析，字段值与原模板语义一致。

#### Acceptance Case: 直接入口与跨阶段隔离

`propose.before` 与 `apply.before` 有内容时，直接进入 Propose 读取 `propose.before`；从 Explore 切换 Apply 时读取 `apply.before`，不沿用 Explore 执行规则。common 的 context 可以复用，已确认的设计决定继续交接。内部 Reviewer/Optimizer 保持受托角色，不读取 `apply.before`。

#### Acceptance Case: 随时切换阶段

Propose 展示草稿后用户要求“开始实现”，进入 Apply 并执行入口核对。Apply 中用户明确批准取消优先于重试的修改后，转 Propose 更新记录和相关目标，随后恢复 Apply。用户对已呈现的读法作出裁决即已批准该修改。仅在 Explore 中确认“取消优先”不授权实施。

#### Acceptance Case: 实施请求覆盖必要前序阶段

Explore 中用户明确说“实施”，Agent 可先经 Propose 形成就绪的 Change，再进入 Apply，不再要求同意阶段计划。仍须披露默认超时的依据、位置和非阻塞警告，涉及扩大范围的决定仍要询问用户。

#### Acceptance Case: 阶段转变告知随工作发出

用户已点名“propose 然后 apply”，Propose 完成：Agent 告知进入 Apply，并在同一回复中发出 Apply 入口核对的工具调用；只有文字告知、没有后续工作而结束回合，不通过。

Apply 中无头登录失败：Agent 告知转入方案实验并在同一回复中开始实验，不停下征求同意。实验表明需要重新设计、Agent 判断应回到 Explore 时，随探索工作告知转入 Explore，不另行征求切换许可。

#### Acceptance Case: 决策分级

一批待决事项中，“是否扩大到另一个子系统”属第 1 类，一次只问这一个问题并附推荐；“同时只开一个验证窗口”可从已确认约束推出，属第 2 类，Agent 自定并在该问题所在回复中附依据一并呈现，不单独停下；“某接口是否返回所需字段”可由查询或实验得出，属第 3 类，先查证而不询问。用户回答第 1 类问题而未对推导提出异议：该推导记录为 Agent 推导，不标为用户确认；用户之后推翻时按新意见修正。

#### Acceptance Case: 关键路径定义

一个 Change 包含两组改进：承载每组改进的保证都是关键路径保证，其中任一失守即判定 Change 未达成目的。common 只给出该定义；阶段义务从各阶段指导读取，common 不列举。

#### Acceptance Case: 大输出写入文件

运行完整测试套件时，主 Agent 将输出写入文件，只读取失败项与汇总统计；Reviewer 运行测试、Experimenter 保存页面 dump 时同样先写入文件，只读取相关片段，不把完整输出读入上下文。

#### Acceptance Case: 外部系统按需入口

设计依赖第三方网站登录流程时，Agent 经 common 公共基础的按需入口读取 `.xirang/references/implementation/external-systems.md`；只涉及本地逻辑的工作不读取。Explore skill 与 `apply/implementation.md` 中没有该 reference 的另设触发句。

#### Acceptance Case: 读取指令不等于重读

同一 Agent 在 Explore 已读取 `records/use.md`，切换到 Build 时遇到“MUST read”该文件的指令：内容仍完整可用则直接复用；上下文丢失或文件已更新则重新读取。

#### Acceptance Case: Propose 渐进读取

进入 Propose 时只读取 skill 与所需公共指导；准备阶段发现影响目标的决策缺口而停止时，未读取 `propose/drafting.md` 或 `propose/closing.md`。准备通过后读取起草 reference 写制品，制品全部完成后才读取收尾 reference 执行完整一致性检查与校验。

#### Acceptance Case: Build 续做只读当前阶段

新会话续做一个已写完 Candidate、尚未校验的 Build：Agent 先判断处于校验与审阅阶段，只读取 `build/review.md`，不读取 `build/authoring.md` 或 `build/promotion.md`；审阅发现问题回到编写时才读取 `build/authoring.md`。

#### Acceptance Case: Apply 从完成判断续做

恢复时已取得整体 Review，所有发现和优化均已处置。按实际检出、基线、目标、两组进度、Git、Quality、Exchange 及已有证据核实后，直接从 `apply/output.md` 判断是否完成。无需重读实施、委派或优化指导。必要证据失效时补证，不能提前执行完成指导。

#### Acceptance Case: Apply 实施前读取实施指导

完成准备后、首次编辑或修正前取得 `apply/implementation.md`，可判断是否值得提前审查，不预读委派、评价处置和复审策略。自查发现修正后同一保证再次失守时，在再次编辑前取得 `quality/review-findings.md` 的复发指导；委派时才读 `quality/review.md`。

#### Acceptance Case: 首建指引不进入日常流程

在一个刚完成 setup 的项目，Agent 从正常模型查询取得继续探索的依据，在用户确认后记录设计；Propose 相对空基准形成完整 Change。新会话中用户加载 Apply 恢复时，经 `xirang expected` 取得经校验的目标后继续实现，不要求先 Build 或额外查阅首建文档。在另一个已有有效非空模型的项目执行相同阶段，Agent 不为识别首建多跑检查，日常输出和必读工作面不增加首建教程。

#### Acceptance Case: 内部角色只取公共基础

setup 后的 Reviewer 与 Optimizer 制品包含 Philosophy、Key path、Large output、context 读取与外部系统按需入口，不含阶段路由与 `User authority and turn flow`，也不含加载 xirang-common 的指令；主 Agent 的 common 同时包含两部分。

#### Acceptance Case: 迁出内容按需读取

主 Agent 在 Explore 中只做讨论时不读取 `experiments/routing.md`、`configuration/use.md` 或 `implementation/coding.md`；需要委派可行性实验时先读取 `experiments/routing.md`；Apply 中可行性问题需要实验时同样读取该文件。同一会话中 Propose 与 Apply 先后需要开放式保证边界判据时，只读取一次 `quality/open-ended-reach.md` 并复用。

#### Acceptance Case: 授权按原则判断

- 在 Explore 或 Propose 中，用户只说“设计没问题”，未请求进入 Apply，也没有已同意的 Apply 阶段计划：确认设计，不开始实现；Agent 自行加载 Apply skill 不改变阶段。
- 整个 Change 已就绪，用户调用 Apply skill，或说“进入 Apply，设计没问题”：完成入口检查后直接实现并推进到实施完成总结，不再索要开工确认。
- 用户调用 Apply skill，同时说“先看看状态”：本次只做只读检查，不改项目。
- Apply 内发生设计变更，先取得用户确认；完成获准的调整后继续到实施完成总结。实施完成但用户未请求归档：提示 `xirang-archive-change` 与 Change 名，不开始归档。Snack 中 Agent 提出跳过独立审查直接交付的选项，用户选择前不执行归档。

#### Acceptance Case: 配置查询不带 --json

common 读取 context 使用不带 `--json` 的 `config project --select`；`--read reach`、`--read decomposition`、`--read reassessment`、`--read optReassessment` 与 `--read git.commitGuide` 入口读取指向文件。

#### Acceptance Case: 固定生成读取指令

仅启用 Git 扩展且项目只配置 `apply.after` 时，update 后 Apply 入口有 `apply.before`，输出指导在判断完成后、总结前有一条 `apply.after` 读取指令。Explore 入口、`explore/summary.md`、Reviewer 说明与 `artifacts/design.md` 中各有本处指令，合法空点返回空。

#### Acceptance Case: 判断旧约束去留前查清引入理由

Reviewer 指出验收案例“超过设定的等待预算就询问用户”与工作面不一致，是否保留它取决于它为何存在。Agent 先查到该规则由旧 Verify 提交 186485199 改写而来，来源是外部工具 `TaskOutput` 单次最多阻塞 10 分钟的读取上限，超时后任务仍可能正常运行，来源规则只要求终止任务须询问用户；然后才提出选择。第一次提问即区分并说明后果：单次等待读取超时不代表任务失败；终止受托任务须用户同意。未约定提醒时，首次提问可以省略另约提醒的选项。已有明确约定时按约提醒。用户无须追问“为什么要设置这个等待时间”。来历不影响去留判断的约束不追溯历史。

#### Acceptance Case: 建议精简委派前核对原字段的引入场景

审视历史协议时发现主 Agent 两次漏传 Optimizer 的 `changeDir`。提出精简建议前，先查清工作树隔离为何需要这个字段，再核实仅有原始 `projectRoot`、Change 名和编号时，是否能从委派上下文定位实际实施目录。判断是否保留“测试须足够快”的门禁时同样先查清来历。

#### Acceptance Case: 履职所需的调查与行动

Apply 在处理导出缺陷时发现目标中两条承诺冲突。查实影响后，需裁决的取舍交用户，设计修订交 Propose。独立的导入修正仍可继续。Propose 返回时复核整个 Change，就绪后再恢复相关实施。

#### Acceptance Case: 无任务文件的审查

Snack 形成的 Change 没有任务文件，用户选择先审查。经交接核实累计范围和实际改进后进入委派，不为审查起草 Goals。若直接从委派步骤恢复，仍能取得共享 Guarantee check。

### Section: 阶段指导渐进开放

阶段指导 SHALL 按“何时需要”渐进开放，而不只看“终将读取”：只有进入该阶段即需要、且仅该阶段使用的内容并入阶段 skill 正文，避免先读 skill 再为必读正文另读一次；同一阶段内后续步骤（包括每次必经的固定线性步骤）或特定条件才需要的内容拆为 reference，进入阶段时不读入当前步骤用不到的规则，skill 在该步骤或条件的触发处说明读取哪份 reference，处于前一步骤时不读取后续步骤的 reference；多个阶段共用的内容保留为 reference，不并入任何一个 skill。规则长短或是否详细本身不决定拆分，同一完整规则不在 skill 与 reference 两处维护。执行者所需的规则放在执行者实际读取的位置，不要求其翻阅其他阶段的写作指导推断自身职责；执行侧已有的规则不再复制。

| 阶段 | skill 正文 | 按步骤或条件读取的 reference |
|---|---|---|
| Explore | 入口与边界、设计循环（Design loop）、已有 Change 的捕获 | 准备输出 Design Summary 时读 `explore/summary.md`（总结关口与交接）；运行或委派实验前读 `experiments/routing.md` |
| Propose | 读写权限、决策分流、准备和 Change 身份 | 已有 Change 读取 `propose/revision.md`。新建或复杂修订在准备通过后读 `propose/drafting.md`，完整草稿完成后读 `propose/closing.md`。需要返回探索时读 `explore/return.md` |
| Build | 准备：开头说明、设计输入、Guardrails，以及第 1–6 步（查找记录、检查已有 Candidate、选择探索范围、选择子 Agent 模型、初始化、写 build.md） | 编写读 `build/authoring.md`（第 7–10 步，含模型记法）；校验与审阅读 `build/review.md`（第 11–13 步，含复制记录到 Candidate）；用户确认后读 `build/promotion.md`（第 14–15 步） |
| Snack | 分析：开头说明、输入与第 1–7 步（确定 Change 与模式、收集代码证据、对应到模型、判断 Contract 与结构影响） | 确定影响范围后读 `snack/reconcile.md`（第 8–14 步与 Output Hints） |
| Apply | 准备与恢复、基线、实施和整体 Review 的进入条件、受托角色定位及流程交接 | 需返回探索时读 `explore/return.md`。首次编辑或修正前读 `apply/implementation.md`，由此取得提前局部审查的条件；使用任务文件时读 `artifacts/tasks.md`。实施、修正与委派前自查按需读 `implementation/coding.md`，实验前读 `experiments/routing.md`。实际委派读 `quality/review.md`，处理评价或自查发现同一保证再次失守时读 `quality/review-findings.md`。优化读 `quality/optimization.md`。处理评价和优化的步骤分别在判断修正或优化后复审时读取 `reassessment` 或 `optReassessment`。委派输入与导入操作按需读 `quality/cli.md`。判断完成、总结与交接读 `apply/output.md`。 |
| Archive | 选择 Change 与模式、核对交付缺口和审查情况、取得知情授权、运行归档、按实际成功结果处理提交及报告 | 用户明确要求放弃时读 `archive/abandon.md` |

Propose 准备阶段因决策缺口停止时 SHALL NOT 读取起草或收尾 reference。Build 常跨会话续做：续做时 skill SHALL 先判断当前所处阶段，只读取该阶段的 reference；审阅发现问题回到编写，等待用户确认前不读取提升 reference。Apply 续做从首个尚未完成的适用步骤开始，可直接进入审查、处置、优化或完成判断，Review and Opt subagents 因 Review 与 Opt 共用而留在 skill 正文，授权后推进至输出步骤由 common 的回合推进规则提供，使任一入口都具备这些规则；实施纪律只在实施循环中需要，不留在 skill 正文。common 只保留进入即需要的公共内容，其余按步骤或条件迁出为 reference；Reviewer、Optimizer、Experimenter 内部 Agent 制品各保持整份，其中 Reviewer、Optimizer 内联公共基础，并按工作条件读取共享 reference。

Apply 在核对现有行为与目标 Contract 后、选择实现方案前，在同一决策点分别判定诊断与代码退役的触发条件。只读取当前证据满足条件的指引；两项都不满足时不读，出现改变当前任务判断的新证据时重新判定。

已有缺陷报告、观察到需调查的缺陷或出现意外操作失败才读取 `debugging/diagnosis.md`。为尚未实现的目标写出的预期红灯不触发诊断，包括验证 v1 应被拒绝的测试。若退役开始时没有诊断触发条件，则不读取诊断指引；途中出现意外故障时再读取。

现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么时，在选择实现前读取 `implementation/code-retirement.md`。委派前按共享 Guarantee check 自查实际受审工作。Reviewer 有独立的退役指导入口。

阶段转换处 SHALL 有明确的读取指引；skill、内部 Agent 制品与 reference 中出现的每个 `.xirang/references/` 路径都指向交付集合中存在的文件，且每份交付 reference 至少被一处引用。可达性按每个阶段与内部角色入口分别判断：入口所需的 reference 须能从该入口自身的指导及其读取的 reference 到达，不以其他阶段的引用代替。
