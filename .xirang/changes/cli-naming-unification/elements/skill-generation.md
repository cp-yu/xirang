---
entity: element-declaration
identity: skill-generation
kind: capability-specification
parent: agent-workbench-projection
title: 公共与阶段 Skill 交付
definition: 公共与阶段 Skill 交付是息壤工作指导面向用户 Agent 的投影契约。它独立承载 common 与六个阶段的入口、内容分工、配置和语义读取、按需指导、阶段行为及合法 frontmatter；共享生成与同步由工作面整体负责，内部角色和专项 reference 的完整内容由各自交付能力承担。
---

## MODIFIED Sections

### Section: Business Logic

Propose、Snack 及共享差量写作入口 SHALL 以 `semantic-delta` 标识完整 Semantic Delta，读取项目根 `.xirang/references/artifacts/semantic-delta.md`；该文件固定交付 `semantic-delta.before` 读取指令。制品依赖及完成状态使用同一身份。

Skill 交付 SHALL 联合组织公共入口、阶段动作和按需指导，使独立入口获得所需依据并保留适用工作边界。

#### 入口、公共内容与复用

common SHALL 由两部分组成：公共基础承载 Philosophy、Semantic foundation、Validation、Change goals、Process guidance、Load and reuse（含缺少必需 skill 或 reference 即为具体阻碍）、Large output、配置使用核心（context 读取与 hook 作用范围）；主 Agent 部分承载阶段路由、用户权限与回合推进、阶段切换时的规则选择与按受托角色的 description 提供委派信息和适用的项目约束、写制品前读取 `.xirang/references/configuration/use.md` 的触发，以及配置修改与分解方法编写入口。主 Agent 的 common 交付两部分；Reviewer、Optimizer 制品在生成时内联公共基础，不含主 Agent 部分，也不加载 common。common 只保留进入即需要的内容：按步骤或条件才需要的内容由 reference 承载并在阶段或步骤的触发处读取；已由阶段、共享片段或 reference 触发的入口不在 common 重复登记。

common SHALL 以英文陈述四项 Philosophy：结构化表达人类意图，使用户用更少注意力理解和决策，Agent 能据此编译产品；[Change](element:change) 的 Plan 约束本次约定、Delta 和当前模型确定目标，两者共同忠实表达确认意图，实质冲突阻塞实施；完整模型在各抽象层级表达关联与适用条件下的保证；Agent 协助用户澄清意图，在 Semantic Model 和每个 Change 中忠实表达意图，在授权范围内落实，并区分项目现状与用户期望。此处不使用第二人称，不承载存储或阶段步骤，不受 proseLanguage 覆盖。

Semantic foundation SHALL 明确现有实现是项目如何运作的证据，不能授权 Agent 覆盖已确认意图或 Semantic Model。评估既有实现和历史决定时，以当前意图和目标状态判断适用性。仍然适用的确认决定和约束继续有效。

公共基础 SHALL 提供 Validation 的判断依据。对模型或 Change，按各自范围核实表达的准确性与完整性，识别遗漏、矛盾和非预期约束；对拟议方案或实际成果，依据适合该对象和判断的证据，评价能否或是否已经在预期使用场景下满足用户的实际需要。

用户只加载 common 并表达阶段意图时，Agent SHALL 读取相应阶段 skill；直接加载阶段时补齐缺失 common，保留已选阶段。用户调用阶段 skill 即进入该阶段；Agent 自行加载阶段 skill（按描述匹配自动加载或只为查看规则）不改变当前阶段。阶段正文保留职责、动作、输入权威、停止/确认条件及输出交接，完整规则仅在负责的 common/reference 维护，入口保留触发和必要提醒。common 的阶段路由只给出阶段到 skill 的对应表、各阶段用途与定位规则，不以示例句列举意图说法；意图不能确定有后果的阶段选择时先澄清。

skill 与 reference 中读取或加载 reference 的指令，含义为具备其完整当前内容，而不是重读；各入口不重复复用限定。同 Agent、同项目且指导仍有效可用时跨阶段复用；新 Agent、必要正文丢失或指导变化时取得所需内容。Reviewer、Optimizer 的公共依据来自其制品内联的公共基础，按同一复用规则判断所需 reference 是否可用，保留受托角色及权限，不选择用户阶段。主 Agent 已读不等于子 Agent 已读。缺少必需的 skill 或 reference 时报告为具体阻碍，不在缺少其指导时继续。

#### 目标、流程与大输出

公共基础 SHALL 用 Change goals 区分 Proposal 的改进成果和 Tasks 中按需安排的实施工作。其后的 Process guidance 允许说明具体理由后调整推荐流程，但必须遵循确认意图、用户授权、角色写入权限、适用门禁与协议格式。

common 主 Agent 部分的 Decisions 小节 SHALL 定义 Decision tiers，所有阶段在让用户参与前先对每个待决事项分级；各阶段引用该分级，不另行维护判定标准或问法：

1. 用户裁决：会改变用户已确认的意图（无论在 Semantic Model、Record 还是本次对话中），或第 2、3 类都无法确定。Agent 以用户熟悉的说法依次说明它涉及什么、为何出现、所涉现有约束为何被引入、当前状态（有助时举例）、各选项及后果与推荐，其中包含经工具、子代理或 Review 获知而用户尚未看到的信息、省略已说过的内容，一次只问一个聚焦问题；同一决定影响多项发现时一并说明；用户回答前不把该选择当作已定。
2. 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在推导出后的下一次回复中连同推导依据呈现；可多条一并呈现，存在下一个用户裁决问题时与其一起呈现，不为此单独停下等待，也不留到 Design Summary 统一说明。用户回复时未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。用户已表达的偏好与要求不再重复询问；已确认意图能确定答案时，不请用户修正 Agent 自身的错误。呈现不替代第 1 类所需的确认。
3. 事实：项目证据或实验能得出，包括现有内容是什么，以及在决定依赖它时，它为何被引入、该理由是否仍成立。引入理由说明当时有什么需要，以及引入这项内容如何满足该需要。建议去留时须能指出支持当时需要及满足方式的证据；证据不足时说明缺哪项事实，不据此推荐。先查证或实验，仍无法确定时才询问用户，并指出缺少的事实。

common SHALL 规定：预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），先写入文件，再只读取所需部分（如失败项、汇总统计或相关片段）。该规则在公共基础中，适用于所有阶段及内联公共基础的 Reviewer、Optimizer；Experimenter 不加载 common，由其角色内容直接规定同一规则。


#### 配置与模型读取

common 公共基础 SHALL 包含配置使用核心和 `xirang config project --select context` 入口：加载后读取项目背景并原样遵循其含义、Markdown 与多行内容，同项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读；不重解 raw YAML；hook 内容只在其点生效，每个点的位置给出自身读取指令，CLI 结果携带 hooks 内容时按该点的指导遵循，作为内置指导的附加要求。写制品才需要的 proseLanguage 与 canonical tokens、配置与指导不写入制品由 `.xirang/references/configuration/use.md` 承载；主 Agent 在编写或修订 Change 制品、Record、Candidate 单元或其他受工作流管理的文档前读取它，Propose、Snack、Build 在写作入口保留读取提醒。Apply、受托改进的 Optimizer 与 Archive 在撰写提交说明前以 `config project --read git.commitGuide` 取得指导；隔离与合并配置由 Git 扩展内容自行读取。生成指导中的 `xirang config project --select` 查询一律不带 `--json`；`--read decomposition`、`--read correctionReview`、`--read optimizationReview` 与 `--read git.commitGuide` 分别读取指向文件。

用户请求修改配置时 SHALL 按需加载项目根 `.xirang/references/configuration/edit.md`，取得授权范围、长期/本次、字段选择、内容保留、重读校验与简短报告规则；此入口不授予只读角色写权限。

模型导航 SHALL 按有限 search 候选、outline 整体层级、impact 局部影响和显式 identities 的 query/query --contract 展开。读取仅涵盖当前决策需要的对象，完整 Declaration/Contract 不摘要、不截断、不从名字或代码猜测。不批量 query 全部 impact 结果；snapshot 保留给必要全局诊断，默认 onboarding 不使用它。整体理解丢失时先恢复 outline，具体语义缺失时查询其 identity。各阶段与内联公共基础的角色在导航或解读 Semantic Model 前读取 `model/context.md`，由各自入口给出触发；Build 在概括已有模型与选择基线前同样读取。目标语义读取用 `model/expected.md` 的独立协议。Propose 在已有信息不足时按需取得，包括普通修订；Apply 实施准备、Reviewer 独立审查和 Optimizer 获取目标语义时固定触发。按需选读目标，不自行合并原文与差量。

公共基础 SHALL 提供 `.xirang/references/cli/use.md` 的按需入口。面向 Agent 直接阅读的日常 CLI 示例省略 `--json`，保留 `--preview`、`--details`、`--history` 及其他决定范围的参数；需要程序处理时可选支持的 JSON 模式，不假定两种呈现逐字段相同。扩大读取前说明具体问题。并发只用于独立小查询，不输出过量原始嵌套 JSON。

#### 分解与阶段工作

Build/Explore/Propose/Snack 仅在形成或重组 hierarchy 时，按 `config project --read decomposition` 的输出取得有效方法；普通 Contract-only 工作不加载它。框架父子精化、同层单一维度、按需精化和用户授权纪律由 semantic-authoring 承载，项目方法决定具体分解维度；不要求每层机械等待确认。

创建或修改项目方法时，common SHALL 路由到 decomposition-authoring 指导；方法是项目维护的独立 Markdown，通过 decomposition 选择。日常使用方法不预加载编写指南，不修改受管默认文件替代自定义方法。

Build SHALL 确定探索范围与权威依据，编写 build.md 和三分区 Candidate，使用 candidate check 并经用户确认提升；不依赖内部 Agent 可用性。Propose 对照当前意图审视已有承诺和实现，查清可能妨碍目标的约束及后果。Apply 按约定方案、目标模型及实际工作落实改进；有实施目标时依据其交付引用和 Verify 对齐，跳过项保留历史处置，修正按实际跟踪需要写入，具体测试工作由 Apply 决定。按需读取语义写作指导并复用有效内容。实施与证据评价的共享读取条件交付给 Apply、Reviewer 和 Optimizer；Explore、Propose、Build 和 Snack 不以形成、建模或核实意图为由加载实施方法。

实验路由 SHALL 由 `.xirang/references/experiments/routing.md` 承载：主 Agent 亲自执行需要用户实时参与的实验，输出无论大小都写入文件，只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 在运行或委派实验前读取它，Apply 在可行性问题需要实验解决时读取它；common 不包含实验路由。

Snack SHALL 明确从既有实现创建或更新 Change。证据涵盖对话、工作树、暂存、HEAD 与指定提交或范围。对照完整意图与模型按需调和 Plan 与 Delta，保留准确内容和既有任务处置。说明未完成工作；完成且无目标时明确无目标。形成后校验并审阅，交接继续开发、先审查或直接归档的选择，先审查时一并交接覆盖已有实现的基线起点。

#### 用户权限与回合推进

common 主 Agent 部分 SHALL 以 `User authority and turn flow` 一节统一承载用户授权与行动规则，分为 Decisions、Authorization 与 Continuing and stopping 三个小节，各回答一个问题，不编号为顺序流程。阶段 skill 与 reference 删除被其覆盖的授权句，只保留本阶段特有的门禁与动作处的必要提醒（如 Build 的替换询问与 digest 确认）；Reviewer 也读取的 reference 中的授权句（代码退役的数据处置）保留在原处。

Authorization SHALL 以原则判断，不逐条登记动作：超出用户授权范围的动作及独立授权动作——任何模式的归档、提升 Candidate——以及在当前工作内无法撤回或影响超出当前工作的动作——替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent——须先取得用户的明确同意。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有确认保留（Build 提升前的 digest 确认、交付缺口须获知情批准、放弃须用户明确选择）。Agent 自行加载阶段 skill 不改变当前阶段。只为动作做准备、使其可行或提出它的情形不构成授权：确认设计、完成上一步、呈现选项。

用户 SHALL 可随时以自然语言切换阶段，不要求当前阶段完成或产出被接受。遵循当前阶段的规则与职责。common 的 Stage entry SHALL 指导主 Agent 依据整体目标调查履职所需情况，按当前阶段职责和权限行动，将有价值的职责外发现交相应阶段或按 Decisions 提请用户处理，继续不受影响的工作。common 的 Continuing and stopping 统一指导主 Agent 在恢复工作或情况变化时，根据整体目标和当前证据决定复用、修订或重做哪些工作；请另一位 Agent 接续委派时，说明进展和下一步。各阶段保留适用的触发、准备、确认、校验与授权门禁。Authorization 只规定授权范围与边界，设计修改的决定权由 Decisions 与相应阶段的确认规则规定。对于同一个 Change，按 Explore → Propose → Apply → Archive 的顺序授权至用户指定阶段。范围内按需自由往返，超出范围先取得明确授权。多阶段计划按用户指定顺序执行，满足中间审阅与开始实施的阶段授权。限制和撤回优先，不延伸到其他 Change、Build 或 Snack。阶段转变和 Apply 内转入实验随下一项工作告知，不为告知单独停顿。

common 不设受托子代理默认等待预算；没有明确提醒约定时，经过时间或一次等待读取超时不触发用户询问；明确约定时按约提醒。Continuing and stopping SHALL 适用于所有阶段：已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度随下一项动作报告，不单独发出只报进度的回复，没有工具调用的回复即结束回合；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent，或已授权范围的输出完成时结束回合。

#### 生成与验证

skill 的 name、description、license、compatibility、metadata SHALL 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

上下文优化 SHALL 先取消无必要调用和读取，再删无用回执与重复内容，再缩小范围，最后选择紧凑表示。相同任务目的和场景比较 stdout/stderr、文件读取及累计开销，未运行 tokenizer 不报告 token 节省；不把同量内容从 CLI 搬到文件当收益。行为比较控制模型和设置，覆盖重复及不同场景，检查产物、加载、暂停、返工、耗时与可得 token；必要语义或确认缺失属于回归。

#### hook 读取指令

生成工作面 SHALL 在 hook 表登记的每个显式读取位置写入一行 `Follow the output of \`xirang hooks --read <point>\`.`；空点也保留指令，读取结果为空。阶段 `.before` 与角色 `.before` 位于各 skill 与角色说明的入口位置；自查、Opt、主动读取的阶段 `.after` 与制品 `.before` 位于 hook 表登记的位置。仅因补齐 common 不重新选阶段，也不预读其他点的内容；同一点在同项目且内容仍可用未变时复用，读取失败报告，不伪称已加载。

公共配置指导 SHALL 表述为：“Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes `guidance`, follow each entry as its point's guidance. Hook guidance adds to built-in guidance rather than replacing it.”

### Section: Edge Cases and Exception Handling

指导 SHALL 对实际缺口采用下列边界：缺少 context 不制造要求，查询失败报告且不伪称成功，不引入监听；无法读取配置选中的分解方法时停止结构工作，不替换方法。阶段按 CLI 在当前入口报告的状态与可用来源行动。常驻指导不分阶段铺陈首建流程，不要求为判别首建额外运行检查或加载专项说明；已有对象按需读其 current Semantic Model 原文，新增对象的目标取自已确认设计和 Change，不向 current Semantic Model 索取不存在的原文。已有模型损坏时，只读探索可声明限制并使用部分证据，编译或写入语义的工作不得视为空基准。

来源或目标变化、相关 drift、状态未知及上下文丢失 SHALL 触发所需当前依据重读；普通阶段复用不取消 Record、模型、配置、Git 或 Quality 检查。读取输出被截断时缩小或分批取得缺失内容，不能当作完整证据。缺少实质用户决策时停在适用确认点，已进入阶段不代表获得决定授权。生成 frontmatter 含特殊字符时必须仍可解析，不能以表面无引号文本假定正确。
