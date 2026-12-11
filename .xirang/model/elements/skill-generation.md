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

common SHALL 由两部分组成：公共基础承载 Philosophy、Semantic foundation、Key path、Load and reuse（含缺少必需 skill 或 reference 即为具体阻碍）、Large output、配置使用核心（context 读取与 hook 作用范围）及外部系统按需入口；主 Agent 部分承载阶段路由、用户权限与回合推进、阶段切换时的规则选择与按受托角色输入传递适用的项目约束（Reviewer、Optimizer 的委派限于其 description 字段）、写制品前读取 `.xirang/references/configuration/use.md` 的触发，以及配置修改与分解方法编写入口。主 Agent 的 common 交付两部分；Reviewer、Optimizer 制品在生成时内联公共基础，不含主 Agent 部分，也不加载 common。common 只保留进入即需要的内容：按步骤或条件才需要的内容由 reference 承载并在阶段或步骤的触发处读取；已由阶段、共享片段或 reference 触发的入口不在 common 重复登记。

common SHALL 交付英文 Philosophy，依次表达：Xirang 是结构化的人类意图，其根本出发点是让用户以更少的注意力理解和决策项目，并让 Agent 将其编译为与意图一致的产品；Change 的 Semantic Delta 应用于当前 Semantic Model 确定 Expected Semantic Model，`proposal.md`、`design.md` 与 `tasks.md` 解释原因与做法、不定义目标语义，冲突时以 Delta 为准；Agent 无需猜测任何影响层级、Contract 或 Relationship 的决定时模型才完整；Agent 忠实将已授权意图落实到项目，现有代码是实现证据，不得悄悄覆盖已确认意图或 Semantic Model；流程指导给出默认值，能陈述具体理由时可以偏离并写明理由，已确认意图、用户授权、门禁、协议格式、角色写入边界与关键路径保证的可信证据不是默认值。该定义片段不承载存储分区、真实编译器管线、语法细则或阶段执行步骤，不受制品 proseLanguage 覆盖。

用户只加载 common 并表达阶段意图时，Agent SHALL 读取相应阶段 skill；直接加载阶段时补齐缺失 common，保留已选阶段。用户调用阶段 skill 即进入该阶段；Agent 自行加载阶段 skill（按描述匹配自动加载或只为查看规则）不改变当前阶段。阶段正文保留职责、动作、输入权威、停止/确认条件及输出交接，完整规则仅在负责的 common/reference 维护，入口保留触发和必要提醒。common 的阶段路由只给出阶段到 skill 的对应表、各阶段用途与定位规则，不以示例句列举意图说法；意图不能确定有后果的阶段选择时先澄清。

skill 与 reference 中读取或加载 reference 的指令，含义为具备其完整当前内容，而不是重读；各入口不重复复用限定。同 Agent、同项目且指导仍有效可用时跨阶段复用；新 Agent、必要正文丢失或指导变化时取得所需内容。Reviewer、Optimizer 的公共依据来自其制品内联的公共基础，按同一复用规则判断所需 reference 是否可用，保留受托角色及权限，不选择用户阶段。主 Agent 已读不等于子 Agent 已读。缺少必需的 skill 或 reference 时报告为具体阻碍，不在缺少其指导时继续。

#### 关键路径与大输出

common SHALL 定义 Key path：Change 作出一项或多项改进，其关键路径保证是承载这些改进、构成该 Change 主要交付内容的保证；任一关键路径保证失守，Change 即未达成目的；每项改进均由关键路径保证承载。common 只给出该定义，不列举各阶段义务；各阶段对关键路径保证的命名、取证与审查规则写在各自 skill 或 reference 中并引用该定义。

common 主 Agent 部分的 Decisions 小节 SHALL 定义 Decision tiers，所有阶段在让用户参与前先对每个待决事项分级；各阶段引用该分级，不另行维护判定标准或问法：

1. 用户裁决：会改变用户已确认的意图（无论在 Semantic Model、Record 还是本次对话中），或第 2、3 类都无法确定。Agent 以用户熟悉的说法依次说明它涉及什么、为何出现、所涉现有约束为何被引入、当前状态（有助时举例）、各选项及后果与推荐，其中包含经工具、子代理或 Review 获知而用户尚未看到的信息、省略已说过的内容，然后只问一个聚焦问题；用户回答前不把该选择当作已定。
2. 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在推导出后的下一次回复中连同推导依据呈现；可多条一并呈现，存在下一个用户裁决问题时与其一起呈现，不为此单独停下等待，也不留到 Design Summary 统一说明。用户回复时未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。用户已表达的偏好与要求不再重复询问；已确认意图能确定答案时，不请用户修正 Agent 自身的错误。呈现不替代第 1 类所需的确认。
3. 事实：项目证据或实验能得出，包括现有内容是什么，以及在决定依赖它时，它为何被引入、该理由是否仍成立。引入理由说明当时有什么需要，以及引入这项内容如何满足该需要。建议去留时须能指出支持当时需要及满足方式的证据；证据不足时说明缺哪项事实，不据此推荐。先查证或实验，仍无法确定时才询问用户，并指出缺少的事实。

common SHALL 规定：预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），先写入文件，再只读取所需部分（如失败项、汇总统计或相关片段）。该规则在公共基础中，适用于所有阶段及内联公共基础的 Reviewer、Optimizer；Experimenter 不加载 common，由其角色内容直接规定同一规则。

common 公共基础的按需入口 SHALL 登记：设计、实现或验证依赖外部系统的行为时，读取项目根 `.xirang/references/implementation/external-systems.md`。该入口只在公共基础登记，各阶段与内联公共基础的 Reviewer、Optimizer 经此取得；阶段 skill 与 Apply 实施指导不另设触发句。

#### 配置与模型读取

common 公共基础 SHALL 包含配置使用核心和 `xirang config project --select context` 入口：加载后读取项目背景并原样遵循其含义、Markdown 与多行内容，同项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读；不重解 raw YAML；hook 内容只在其点生效，每个点的位置给出自身读取指令，CLI 结果携带 hooks 内容时按该点的指导遵循，作为内置指导的附加要求。写制品才需要的 proseLanguage 与 canonical tokens、配置与指导不写入制品由 `.xirang/references/configuration/use.md` 承载；主 Agent 在编写或修订 Change 制品、Record、Candidate 单元或其他受工作流管理的文档前读取它，Propose、Snack、Build 在写作入口保留读取提醒。Apply 与 Archive 在撰写提交说明前以 `config project --read git.commitGuide` 取得指导；隔离与合并配置由 Git 扩展内容自行读取。生成指导中的 `xirang config project --select` 查询一律不带 `--json`；`--read reach`、`--read decomposition` 与 `--read git.commitGuide` 读取指向文件。

用户请求修改配置时 SHALL 按需加载项目根 `.xirang/references/configuration/edit.md`，取得授权范围、长期/本次、字段选择、内容保留、重读校验与简短报告规则；此入口不授予只读角色写权限。

模型导航 SHALL 按有限 search 候选、outline 整体层级、impact 局部影响和显式 identities 的 query/query --contract 展开。读取仅涵盖当前决策需要的对象，完整 Declaration/Contract 不摘要、不截断、不从名字或代码猜测。不批量 query 全部 impact 结果；snapshot 保留给必要全局诊断，默认 onboarding 不使用它。整体理解丢失时先恢复 outline，具体语义缺失时查询其 identity。各阶段与内联公共基础的角色在导航或解读 Semantic Model 前读取 `model/context.md`，由各自入口给出触发；Build 在概括已有模型与选择基线前同样读取。以 `xirang expected` 读取 Change 目标语义时，先取得改动索引，再读取当前问题所需对象，只在需要全部改动目标时使用 `--all`；该用法只在 `model/context.md` 维护，且不以“存在活动 Change”为选用条件。选用它的只有 Apply、Reviewer、Optimizer，由各自触发句决定，不分别读取 Delta 文件与当前 Contract 再自行合并；Explore、Propose、Snack 保持各自读取 Change 制品的方式。

Agent 阅读优先请求范围完整且紧凑的文本，程序需精确字段时使用 JSON，不假定两者信息等价。扩大读取前说明具体问题，代码/测试先定位拥有行为的符号或用例，再读必要范围。并发只用于独立小查询，不输出过量原始嵌套 JSON。

#### 分解与阶段工作

Build/Explore/Propose/Snack 仅在形成或重组 hierarchy 时，按 `config project --read decomposition` 的输出取得有效方法；普通 Contract-only 工作不加载它。框架父子精化、同级 MECE、广度优先和用户授权纪律由 semantic-authoring 承载，项目方法决定具体分解维度；不要求每层机械等待确认。

创建或修改项目方法时，common SHALL 路由到 decomposition-authoring 指导；方法是项目维护的独立 Markdown，通过 decomposition 选择。日常使用方法不预加载编写指南，不修改受管默认文件替代自定义方法。

Build SHALL 确定探索范围与权威依据，编写 build.md 和四分区 Candidate，使用 candidate validate 并经用户确认提升；不依赖内部 Agent 可用性。Apply 按目标模型、任务与当前代码实施；Propose/Apply 的 tasks 以 Goals、Contract、Verify 对齐，具体测试工作由 Apply 决定。适用工作身份按需读取测试质量和语义写作指导，复用有效内容。

实验路由 SHALL 由 `.xirang/references/experiments/routing.md` 承载：主 Agent 亲自执行需要用户实时参与的实验，输出无论大小都写入文件，只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 在运行或委派实验前读取它，Apply 在可行性问题需要实验解决时读取它；common 不包含实验路由。

Snack SHALL 明确适用于已发生代码变化，可接收显式 Change 名或检测活动 Change。证据包括 conversation context、working-tree、staged、HEAD 及用户指定 commit/range；对照模型识别影响和 Contract 覆盖，按缺失、陈旧、不一致或已一致状态有条件地调和 proposal、design、Semantic Delta，不生成 tasks.md，已一致内容不重写。描述与正文均须表达此边界。

#### 用户权限与回合推进

common 主 Agent 部分 SHALL 以 `User authority and turn flow` 一节统一承载用户授权与行动规则，分为 Decisions、Authorization 与 Continuing and stopping 三个小节，各回答一个问题，不编号为顺序流程。阶段 skill 与 reference 删除被其覆盖的授权句，只保留本阶段特有的门禁与动作处的必要提醒（如 Build 的替换询问与 digest 确认）；Reviewer 也读取的 reference 中的授权句（代码退役的数据处置、外部系统的真实操作）保留在原处。

Authorization SHALL 以原则判断，不逐条登记动作：会把工作推进到用户尚未看过并同意的状态的动作——开始或恢复实现（覆盖 Apply 至 Step 6 输出）、进入另一阶段、任何模式的归档、提升 Candidate——以及在当前工作内无法撤回或影响超出当前工作的动作——替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent——须先取得用户的明确同意。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有确认保留（Apply 中的设计改动、Build 提升前的 digest 确认、Archive 的 quick 与 abandon 须用户明确选择）。Agent 自行加载阶段 skill 不改变当前阶段。只为动作做准备、使其可行或提出它的情形不构成授权：确认设计、完成上一步、呈现选项。修改已确认内容按 Decisions 的用户裁决处理。

用户 SHALL 可随时以自然语言切换到任一阶段，切换不要求当前阶段完成或其产出被接受；所选阶段保留自身准备、确认、校验与授权门禁。请求点名多个阶段时依序完成，不要求用户逐个调用 skill。请求隐含用户未点名的阶段（如在 Explore 中说“实施”隐含先经过 Propose），或 Agent 判断工作应转入另一阶段时，SHALL 先告知用户将经过哪些阶段，经用户同意后才推进；用户已点名全部阶段（如“propose 然后 apply”）时不再确认。点名或已同意的阶段计划即满足中间审阅与开始实施的确认：Propose 完成后呈现 Change 摘要即继续进入 Apply，用户可随时叫停；该摘要仍说明 Propose 自行补充的内容及其依据和位置，以及影响用户判断的警告、证据缺口与覆盖例外，这些说明不阻塞进入 Apply；第 1 类用户裁决与 Apply 中的设计变更仍须用户确认。每次阶段转变 SHALL 告知用户；Apply 中途转入方案实验或设计讨论仍在 Apply 内，同样告知但无需征求同意，而 Agent 判断需从 Apply 转入 Explore 或 Propose 时按上述规则先取得同意。告知 SHALL 与随后继续的工作一并发出。

common 不设受托子代理默认等待预算；没有明确提醒约定时，经过时间或一次等待读取超时不触发用户询问；明确约定时按约提醒。Continuing and stopping SHALL 适用于所有阶段：已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度随下一项动作报告，不单独发出只报进度的回复，没有工具调用的回复即结束回合；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent，或已授权范围的输出完成时结束回合。

#### 生成与验证

skill 的 name、description、license、compatibility、metadata SHALL 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

上下文优化 SHALL 先取消无必要调用和读取，再删无用回执与重复内容，再缩小范围，最后选择紧凑表示。相同任务目的和场景比较 stdout/stderr、文件读取及累计开销，未运行 tokenizer 不报告 token 节省；不把同量内容从 CLI 搬到文件当收益。行为比较控制模型和设置，覆盖重复及不同场景，检查产物、加载、暂停、返工、耗时与可得 token；必要语义或确认缺失属于回归。

#### hook 读取指令

生成工作面 SHALL 在 hook 表登记的每个显式读取位置写入一行 `Follow the output of \`xirang hooks --read <point>\`.`；空点也保留指令，读取结果为空。阶段 `.before` 与角色 `.before` 位于各 skill 与角色说明的入口位置；自查、Opt、Seal、阶段 `.after` 与制品 `.before` 位于 hook 表登记的 reference 位置。Apply 中途定点修订固定读取 `propose.before`，不触发 `propose.self-review.before` 或 `propose.after`。仅因补齐 common 不重新选阶段，也不预读其他点的内容；同一点在同项目且内容仍可用未变时复用，读取失败报告，不伪称已加载。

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

Propose 展示修订版本后用户说“开始实现”：直接进入 Apply 并执行其入口核对，不追问是否接受整份 Change。Apply 中用户说“取消应优先于重试，按这个改”：Agent 先呈现简短设计变更摘要（改了什么、影响哪些 Section 或决策）并等待用户确认，确认后依序更新记录、由 Propose 更新 Change 与覆盖、再回到 Apply，不要求用户逐个调用阶段。Apply 中用户对 Agent 已呈现的 Review QUESTION 读法作出裁定：该裁定即授权相应修订，不再请求确认。用户只说“取消优先”：只记录设计确认，不自动开始实现。

#### Acceptance Case: 隐含跨阶段先确认阶段计划

在 Explore 中用户说“实施”：Agent 先告知将经过 Propose 与 Apply 并征求同意，同意前不写 Change 制品，也不开始实现。用户同意后，Propose 完成时呈现 Change 摘要并直接进入 Apply，不再停下等待整体审阅或另行请求开工授权；摘要仍指出 Propose 自行补充的一个默认超时及其依据与位置和一条非阻塞警告，但不因此停下；Propose 中发现会扩大范围的缺口时仍停下请用户裁决。用户说“propose 然后 apply”：不再确认阶段计划，进入 Propose 与 Apply 时分别告知。

#### Acceptance Case: 阶段转变告知随工作发出

用户已点名“propose 然后 apply”，Propose 完成：Agent 告知进入 Apply，并在同一回复中发出 Apply 入口核对的工具调用；只有文字告知、没有后续工作而结束回合，不通过。

Apply 中无头登录失败：Agent 告知转入方案实验并在同一回复中开始实验，不停下征求同意。实验表明需要重新设计、Agent 判断应回到 Explore 时，先告知将经过的阶段并取得用户同意，同意前不转入。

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

进入 Propose 时只读取 skill 与所需公共指导；准备阶段发现影响目标的决策缺口而停止时，未读取 `propose/drafting.md` 或 `propose/closing.md`。准备通过后读取起草 reference 写制品，制品全部完成后才读取收尾 reference 执行一致性门禁与覆盖。

#### Acceptance Case: Build 续做只读当前阶段

新会话续做一个已写完 Candidate、尚未校验的 Build：Agent 先判断处于校验与审阅阶段，只读取 `build/review.md`，不读取 `build/authoring.md` 或 `build/promotion.md`；审阅发现问题回到编写时才读取 `build/authoring.md`。

#### Acceptance Case: Apply 从 Seal 续做

Apply 恢复时 Review 与 Opt 已完成、尚无 Seal：Agent 先完成当前 Change、Record 覆盖、制品、语义就绪、隔离和证据适用性检查，再读取 `quality/seal.md`。允许读取准备所需的公共指导及当前步骤需要的依赖（例如 Quality CLI schema）；Seal 成功后读取输出指引。期间仍具备 skill 中 Review and Opt subagents 的委派规则与 common 的回合推进规则，不读取 `quality/review.md` 或 `apply/implementation.md`，也不读取 `quality/optimization.md`。若有影响交付的改动未经验证，不能用旧证据直接 Seal。

#### Acceptance Case: Apply 实施前读取实施指导

新进入 Apply 并获准实施一个目标：Agent 完成准备后、首次编辑前读取 `apply/implementation.md`；同一会话中后续修正复用已读内容，不重复读取。实施中自查发现同一保证在修正后再次失守时，Agent 在再次编辑前读取 `apply/repeated-failure.md`；未出现再次失守的实施不读取该文件。

#### Acceptance Case: 首建指引不进入日常流程

在一个刚完成 setup 的项目，Agent 从正常模型查询取得继续探索的依据，在用户确认后记录设计；Propose 相对空基准形成完整 Change。新会话中用户加载 Apply 恢复时，经 `xirang expected` 取得经校验的目标后继续实现，不要求先 Build 或额外查阅首建文档。在另一个已有有效非空模型的项目执行相同阶段，Agent 不为识别首建多跑检查，日常输出和必读工作面不增加首建教程。

#### Acceptance Case: 内部角色只取公共基础

setup 后的 Reviewer 与 Optimizer 制品包含 Philosophy、Key path、Large output、context 读取与外部系统按需入口，不含阶段路由与 `User authority and turn flow`，也不含加载 xirang-common 的指令；主 Agent 的 common 同时包含两部分。

#### Acceptance Case: 迁出内容按需读取

主 Agent 在 Explore 中只做讨论时不读取 `experiments/routing.md`、`configuration/use.md` 或 `implementation/coding.md`；需要委派可行性实验时先读取 `experiments/routing.md`；Apply 中可行性问题需要实验时同样读取该文件。同一会话中 Propose 与 Apply 先后需要开放式保证边界判据时，只读取一次 `quality/open-ended-reach.md` 并复用。

#### Acceptance Case: 授权按原则判断

- 在 Explore 或 Propose 中，用户只说“设计没问题”，未请求进入 Apply，也没有已同意的 Apply 阶段计划：确认设计，不开始实现；Agent 自行加载 Apply skill 不改变阶段。
- 整个 Change 已就绪，用户调用 Apply skill，或说“进入 Apply，设计没问题”：完成入口检查后直接实现并推进到 Step 6，不再索要开工确认。
- 用户调用 Apply skill，同时说“先看看状态”：本次只做只读检查，不改项目。
- Apply 内发生设计变更，先取得用户确认；完成获准的调整后继续到 Step 6。Apply 输出时 Seal 有效但用户未请求归档：提示 `xirang-archive-change` 与 Change 名，不开始归档。Snack 中 Agent 提出 quick 归档选项，用户选择前不执行归档。

#### Acceptance Case: 配置查询不带 --json

common 读取 context 使用不带 `--json` 的 `config project --select`；`--read reach`、`--read decomposition` 与 `--read git.commitGuide` 入口读取指向文件。

#### Acceptance Case: 固定生成读取指令

只有 Git 扩展启用且项目 hooks 只配置 `seal.before`：update 后 Apply skill 入口有 `apply.before` 读取指令，`quality/seal.md` 标题后有 `seal.before` 读取指令；Explore skill、`explore/summary.md`、Reviewer 说明与 `artifacts/design.md` 中也有各自的读取指令，合法空点返回空。

#### Acceptance Case: 判断旧约束去留前查清引入理由

Reviewer 指出验收案例“超过设定的等待预算就询问用户”与工作面不一致，是否保留它取决于它为何存在。Agent 先查到该规则由旧 Verify 提交 186485199 改写而来，来源是外部工具 `TaskOutput` 单次最多阻塞 10 分钟的读取上限，超时后任务仍可能正常运行，来源规则只要求终止任务须询问用户；然后才提出选择。第一次提问即区分并说明后果：单次等待读取超时不代表任务失败；终止受托任务须用户同意。未约定提醒时，首次提问可以省略另约提醒的选项。已有明确约定时按约提醒。用户无须追问“为什么要设置这个等待时间”。来历不影响去留判断的约束不追溯历史。

#### Acceptance Case: 建议删除字段前核对其引入场景

Reviewer 指出主 Agent 两次漏传 Optimizer 的 `changeDir`，Agent 考虑删除这个委派字段。提出建议前，Agent 先查清该字段为何被引入（与 worktree 隔离有关），并核对 worktree 隔离下改由 `projectRoot` 推导是否仍能得到正确的 Change 目录，再据此给出建议；不先建议删除、待用户提醒后才查来历。判断是否保留“测试须足够快”的门禁时同样先查到其来历，再提出建议。

### Section: 阶段指导渐进开放

阶段指导 SHALL 按“何时需要”渐进开放，而不只看“终将读取”：只有进入该阶段即需要、且仅该阶段使用的内容并入阶段 skill 正文，避免先读 skill 再为必读正文另读一次；同一阶段内后续步骤（包括每次必经的固定线性步骤）或特定条件才需要的内容拆为 reference，进入阶段时不读入当前步骤用不到的规则，skill 在该步骤或条件的触发处说明读取哪份 reference，处于前一步骤时不读取后续步骤的 reference；多个阶段共用的内容保留为 reference，不并入任何一个 skill。规则长短或是否详细本身不决定拆分，同一完整规则不在 skill 与 reference 两处维护。执行者所需的规则放在执行者实际读取的位置，不要求其翻阅其他阶段的写作指导推断自身职责；执行侧已有的规则不再复制。

| 阶段 | skill 正文 | 按步骤或条件读取的 reference |
|---|---|---|
| Explore | 入口与边界、设计循环（Design loop）、已有 Change 的捕获 | 准备输出 Design Summary 时读 `explore/summary.md`（总结关口与交接）；运行或委派实验前读 `experiments/routing.md` |
| Propose | 准备：开头说明、Readiness boundary、入口提示片段、阶段权限表、设计输入、Documentation and gap handling，以及 Flow 第 1–4 步（确定 ID、收集证据、判断写作条件、确定 Change） | 准备通过后读 `propose/drafting.md`（Drafting and user review、Draft review risk check、第 5–9 步）；制品全部完成后读 `propose/closing.md`（第 10–12 步） |
| Build | 准备：开头说明、设计输入、Guardrails，以及第 1–6 步（查找记录、检查已有 Candidate、选择探索范围、选择子 Agent 模型、初始化、写 build.md） | 编写读 `build/authoring.md`（第 7–10 步，含模型记法）；校验与审阅读 `build/review.md`（第 11–13 步，含复制记录到 Candidate）；用户确认后读 `build/promotion.md`（第 14–15 步） |
| Snack | 分析：开头说明、输入与第 1–7 步（确定 Change 与模式、收集代码证据、对应到模型、判断 Contract 与结构影响） | 确定影响范围后读 `snack/reconcile.md`（第 8–14 步与 Output Hints） |
| Apply | 准备（每次进入含续做）、Review and Opt subagents（Reviewer、Optimizer 是携带完整息壤协议的 Xirang 子代理，主 Agent 只按其制品 description 所列字段委派；各步骤流程只在其 reference 中维护） | 实施循环首次编辑或修正前读 `apply/implementation.md`（实施纪律）；实现、修正或送审前保证检查前读 `implementation/coding.md`（保证检查与代码设计）；可行性问题需要实验时读 `experiments/routing.md`；自查发现同一保证在修正后再次失守时，再次编辑前读 `apply/repeated-failure.md`；处理此类 Review findings 时，在决定修正或向用户提出覆盖范围裁定前按条件读取同一指引；诊断缺陷或意外失败时读 `debugging/diagnosis.md`；选择实现前及送审前自查时，现有职责全部或部分不再属于其当前实现位置、需判断旧位置还剩什么时读 `implementation/code-retirement.md`；提前 partial Review 条件成立时读 `apply/partial-review.md`；Review 读 `quality/review.md`；处理 QUESTION 关口或 FAIL 时读 `quality/review-findings.md`；full-change Review 失败后、复审修正前读 `quality/correction-review.md`；Opt 读 `quality/optimization.md`，存在措辞裁定时读 `quality/wording-clarification.md`；Seal 读 `quality/seal.md`；输出读 `apply/output.md`（含 Archive 交接规则） |
| Archive | 选择 Change 与模式（第 1 步）、撰写归档提交说明与运行归档 CLI（第 3–4 步）、汇总（第 5 步与输出模板）、Guardrails | 用户明确要求放弃时读 `archive/abandon.md`（第 2 步） |

Propose 准备阶段因决策缺口停止时 SHALL NOT 读取起草或收尾 reference。Build 常跨会话续做：续做时 skill SHALL 先判断当前所处阶段，只读取该阶段的 reference；审阅发现问题回到编写，等待用户确认前不读取提升 reference。Apply 续做可直接从 Opt 或 Seal 开始，Review and Opt subagents 因 Review 与 Opt 共用而留在 skill 正文，授权后推进至输出步骤由 common 的回合推进规则提供，使任一入口都具备这些规则；实施纪律只在实施循环中需要，不留在 skill 正文。common 只保留进入即需要的公共内容，其余按步骤或条件迁出为 reference；Reviewer、Optimizer、Experimenter 内部 Agent 制品各保持整份，其中 Reviewer、Optimizer 内联公共基础，并按工作条件读取共享 reference。

Apply 在核对现有行为与目标 Contract 后、选择实现方案前，在同一决策点分别判定诊断与代码退役的触发条件。只读取当前证据满足条件的指引；两项都不满足时不读，出现改变当前任务判断的新证据时重新判定。

已有缺陷报告、观察到需调查的缺陷或出现意外操作失败才读取诊断指引。为尚未实现的目标写出的预期红灯不触发诊断，包括验证 v1 应被拒绝的测试。若退役开始时没有诊断触发条件，则不读取诊断指引；途中出现意外故障时再读取。

现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么时，才读取退役指引。选择实现前和送审前自查时均按此条件读取；只核查已提交实现、不再编辑时也适用。

阶段转换处 SHALL 有明确的读取指引；skill、内部 Agent 制品与 reference 中出现的每个 `.xirang/references/` 路径都指向交付集合中存在的文件，且每份交付 reference 至少被一处引用。可达性按每个阶段与内部角色入口分别判断：入口所需的 reference 须能从该入口自身的指导及其读取的 reference 到达，不以其他阶段的引用代替。
