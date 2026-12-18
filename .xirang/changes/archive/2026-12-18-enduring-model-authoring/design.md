## Context

被否决的 `8d5245ae6` 草稿让一次版本提醒在多个入口占据过大篇幅，把逐段 `lstat` 与应当长期保证的证据可读性、安全和诊断混在一起。症结不在句式：当任务只能交付 Delta，方案又被视为辅助材料时，作者有动力把一次性要求塞进模型。反过来，读者必须从反复出现的细节重建主要职责，还可能漏掉没有写进差量的要求。

## Goals / Non-Goals

**Goals:** 分开判断什么必须长期成立、这一次必须做成什么、以什么证据判断。使提案中的每项改进都能经解决方案、实际任务、模型及实施证据追溯，保留没有模型变化或没有待实施工作的合法组合。减少用户重复判断和 Agent 重复搜索。

**Non-Goals:** 不建立另一份映射表、覆盖账本或派生索引文件；不把自然语言是否忠实交给格式校验。示例中的具体业务不在本次实现范围。既有合格标题、项目自定义方法和历史文件不作批量迁移。保留现有阶段授权、角色写入边界、协议身份及独立整体评价制度。

## Decisions

### Solution

#### 让模型按自身职责吸收变化

从 `semantic-model`、`hierarchical-elements` 出发，只有在改变现状将违反持久意图时，才把某项选型当作规范。再问只读模型能否看懂每项职责的归属和主次。`element-declaration` 定义可复用的概念，`element-contract` 在这一层给足判断条件；利用 `section` 组织机制而非用标题兼作设计问卷。`authoring-conventions` 负责通用方法；`business-specification-standard` 指导实际功能行为的情境推演。`acceptance-case` 可以比增加一大段通则更准确地澄清边界。原本固定四区、强制案例是为了不漏内容和提供测试依据，不能检出两条规则相遇时的歧义。改由作者推演并在 `semantic-model-build` 独立检查，保留通用结构检查。Build 的制品层依赖不等于遍历兄弟的顺序。

`element-kind` 保留契约策略；本项目 `capability-specification` 仍要求完整能力契约。退役格式字段及专属检查，连同 `arch-query` 的派生格式标注；保留案例的真实归属、无标题和同区重名诊断、Section 自身正文与关键词检查。`project-config-loading` 的通用语言规则保留结构标记、验收区约定标题和修改时的原标题。只调整本项目 `.pi/skills/xirang-project-decomposition/SKILL.md` 中陈旧的方法前提，保留两组 Perspective。本项目 `.xirang/config.yaml` 仅去掉 `proposal.before` 两条：通用方法承担组织与局部维护，不另因平铺或去重发起一轮重构审批。只在本来就须变动的 Element 中修订相关内容。

#### 让概念能被引用，也能找到使用处

在现有 Markdown 解析边界提取真实链接，以 `element:` 后的稳定身份查模型索引。Definition 与每个 Section 分开归属，案例并回所属 Section。只在允许的正文识别，不把代码、注释中的示范写法或普通 URL 当成链接。引用不是关系；`relationships` 仍只表达有依据的类型化联系。`semantic-validation` 对完整 Formal、Candidate 和 Delta 联合应用的目标检查存在性；与 `arch-validate` 及交付共用。不能在逐条读 Delta 时过早拒绝前向引用，也不能因宿主没改而漏掉悬空引用。无需读浏览器布局或追踪文件名。

`arch-impact` 默认随每个 focus 返回直接来源，文本和 JSON 同源，按引用方和 Definition 或 Section 去重、稳定排列。`--paths` 与深度只管原有图查询，不把反向引用混入关系最短路径。`arch-plan-remove` 用同一识别规则比较删除前后存续来源；未修复引用即使在目标被标为删除后仍要可定位。复用 `arch-query` 取原文，不增加命令或额外开关。

#### 让框架语义与存储各守边界

`semantic-delta-entry` 的完整目标规则只支配框架认识的属性。正式、候选及新增/修改输入共用字段边界；保留已识别的非法字段诊断（如已明令拒绝的 `summary`）、类型检查与 REMOVED 的严格记法。未知字段不是补丁。`deterministic-operations` 保持语义比较、序列化与路径安全；`change-sync` 写已有单元时按实体类型和 identity 从本次正式基准带回未知键值，不能从 Delta 混入。只有自定义值变化不构成有效 MODIFIED。只改 Section 时也不能重建出缺元数据的宿主。语义相等不代表文件字节未变，写入前的实际基准复核、失败撤回与 Build 的精确字节确认不放宽。Candidate 仍是独立的完整替换来源。历史快照不改写。

`design-record-operations` 仅对旧结构中 Kind 的 `contractFormat` 做窄兼容，更新别处时原样带回；不把其他未知结构字段放行。读取历史基准时用相同的有效字段集比较，不直接改原快照，也不跳过整个 Kind。对照 `confirmed-design-record`、`candidate` 和 `validation-commands`，区分内容保真、上下文变化及已确认结构三种判断。

#### 把决策变成可交付的计划

`change` 只分 `change-plan` 和 `semantic-delta`。制品边界在 `change` 的 Change Artifacts 中说明，创建能力归 `artifact-workflow-commands`；原 `change-artifacts` 的定义检查、作者入口和构建来源分别由 `instruction-loader`、`references-home` 及 `candidate` 承担。`change-creation` 的目录、名称校验和验收边界与实例和 Exchange 所有者一起保留。使用现有 `invokes` 表达 Explore、Propose 与 Build 对 Decision Recording 的共同使用，保留既有产出和消费关系；补齐 Plan 指向 Apply 的约束及 Apply 读取 Plan 的关系，不把正文链接复制为边。

`explore` 与 `explore-brainstorming` 先比较维持现状、复用和较小范围的价值，再评估方案；价值判断和重要取舍随决定保留。`design-record` 移至 `collaboration-structure`，Decision Record 是独立依据，不是实施者必须从中找回漏项的第三份规格。`content` 已能表达同一决定中两种适用范围，无须新字段或记录拆分。`proposal-document` 让用户单独判断改进，`design-document` 围绕方案给出做法、取舍、风险与依据；相关 Element 随方案出现，包括不变但依赖的承诺。用派生查询找实际改动，不在以后每次提案手抄对象清单。

`artifact-graph` 的内置定义与依赖校验一起调整为 proposal → design → semantic-delta → tasks，保留 `.delta-noop` 表达已确认空差量。只有方案明确后才能判断哪些是持久要求。`propose-workflow` 和 `snack-workflow` 共用影响分析的后三段、制品入口和目标记法；前者先校验完整目标再写任务，后者先核实已有实现且不规划未完成工作。`expected-command` 已可在没有任务时投影指定对象（包括未改动项）；只迁移使用协议，不新建模型快照。`post-propose-validation` 从确认来源复核 Plan 和 Expected，顺序变化、部分成功与中断按实际约束范围表达。普通修订只扩到因之不再准确的内容；确定性校验不缩小。

#### 统一目标声明并分离三种判断

`tasks-document` 用普通 Markdown 列表描述可交付的工作，提案与方案按名称定位，Contract 保留身份及标题。`validation-commands` 复用一套结构解析和覆盖比对；不引入自然语言索引或从任务编号反推改进。`## Goals: none` 是显式互斥分支，可后接非空修正。空目标组、缺失声明或只有修正都不是它。旧形成标记只为避免向已完成实现追补假任务而存在，不能区分仍有独立验证工作与确实没有目标，故不再读写。Change 的 UUID 与隔离、质量记录无关，不随之退役。

`status-command`、`list-command` 和 `quality-aware-instructions` 共享清单判断，分开报告制品是否存在、输入是否可用、进度及独立意见。`arch validate` 不依赖 Tasks，顶层校验在文件存在时检查它；`status` 对缺失文件阻塞，`Goals: none` 不制造覆盖警告，仍查修正。`archive-role` 披露缺口，`change-archive` 保留授权后的交付及放弃；不把 status 变成新的归档否决权。旧活动项由获授权的形成工作按实际情况补齐，不自动重写。

#### 从实施到独立判断

`apply-workflow` 在准备时先读 Plan，再结合改动索引和 Design 的引用选读实际目标；`apply` 按本次约束与全部适用规范落实改进。`apply-quality-integration` 分开判断值得早审、可以整体送审和可以完成，缺证说明不能替代补证。`agent-prompt-guidance` 统一判断条件、组合结果和取证投入，`tdd-checkpoints` 保留一般测试纪律。具体外部系统的观察、夹具、运行环境由适用要求决定，不用统一操作清单代替证据判断；授权和证据的适用边界不变。

`workspace-commands` 与 `quality-cli-gate` 保持委派和原始意见形状，按判别字段分流：`full/group` 的 `goals` 用非空改进名，`early-partial` 仍为已完成的 G 编号。校验始终基于受审提交中的清单；主 Agent 依 `quality-orchestration` 用提案中的名称分组，Reviewer 按 `reviewer-protocol` 核对名称歧义。`review` 的评价对象由目的决定，不因无 G 缺席；组间集成问题交另一次独立整体评价。`optimization` 限制在保持成果、行为和约束的工作；复审分别按修正整轮与实际保留优化的累计影响判断。

#### 工作面与交付

沿 `agent-workbench-projection` → `references-home`、`skill-generation` 和既有内部角色投影交付。保留 FileDefinition 结构、生成入口及工具原生安装能力；修改指导源而非手工维护副本。`model/expected.md` 仅由使用方触发，随配置工具的阶段工作面交付。删除 `implementation/external-systems.md` 整份及 common 交付、加载、专用验收；旧项目更新按明确文件名和托管依据清理，保留用户文件。完整清单一进一出，无工具公共清单仅去一项。主 Agent 系统每条规则由一处维护，独立角色各自可取得完整规则。同步 CLI 文案、模板、协议例、清单、受管输出和受措辞影响的 Hook 锚点，特别是 `apply.after` 在完成条件全部成立后、总结前，`snack.after` 在收尾总结前。

沿用 TypeScript、ESM、Node.js 和现有清单、解析器及常量。安装包与项目路径用 Node path 解析，显式查名，不以路径片段猜测 identity、生成归属或文件类型。Windows 盘符、空格目录、反斜杠与 POSIX 路径都应能定位同一登记文件；正文中的路径保持协议写法。Git 路径和模型身份不由宿主路径分隔符重写。

### Verification

本次的关键路径是把用户意图经计划与模型交给实施者，最终能凭证据独立判断结果。逐项验证下列保证，并通过一次完整交接检查它们能否共同成立。

| 改进 | 能暴露失败的结果 |
| --- | --- |
| 按长期职责组织模型 | 在原始案例和未见案例中，父层能独立判定本层结果，归档读者不必读比较算法。改变共享规则时无须改写各入口；原确认的方向、非阻断、入口特例、安全和诊断仍可判断。业务案例可消歧，通用正文错误仍被拒绝。 |
| 让语义复用可追查 | 比较直接与间接、重复案例、无 Contract 目标、同批新增、残留引用、文件移动和名称相同但类型不同的对象；核对查询、删除规划、完整编译与写回。分别改变用户键、已知字段和正式文件字节，排除丢值、假差异和覆盖外部修改。 |
| 把本次改进讲清并落实到计划 | 只读 Proposal 能判断价值与边界；按 Design 能定位未改承诺。交换一次性禁用新依赖与长期禁令，归属随范围变化。给出互相冲突的 Plan 与 Delta，应在实施前发现；先有 Proposal 不应放行差量。 |
| 统一两条形成路径和任务依据 | 覆盖纯重构有目标、仅模型整理无目标、Snack 已完成与四缺一、仅待验证、目标和修正独立处置、旧标记、缺文件、错误字段、历史引用及被移除宿主。对照同一输入在状态、清单、校验、微调、受审提交与归档的预期差异。 |
| 按成果实施与独立评价 | 即使全部勾选，组合失效仍不能完成；没有 G 仍能分组并汇总。证据仅暂缺可先审不能完成；涉及共享机制的保留优化即使局部通过仍应复审。以无项目要求与明确要求真实运行两种情况区分证据决策。 |

**组合与一次性行为对照。** 使用被否决草稿 `8d5245ae6` 对应的 `delegation-handoff-hardening.md` 原始输入和相同正式模型（与起草时 `4bffe0002` 同树），重新形成 Change，对比语义归属、承诺遗漏、重复、阅读负担与方案定位。它不是已归档的成功基准，旧环境的 frontmatter 校验问题须与行为结果分开。缺少可比轨迹时补齐所需基准，不把旧产物冒充新运行。实际从 Propose 与 Apply 入口分别观察旧、新工作面，另选一个未参与本次讨论的迁移案例。执行前请用户指定评测模型，固定版本、设置、输入、可用工具和评价口径；使用隔离副本避免回放污染项目。先约定须保留的条件与例外、可观察结果和裁决点，再比较任务产物、工具轨迹、重复检索范围、读取量、上下文及总 Token、调用、耗时、返工、用户注意力与遗漏；保留原始证据，区分复用与新运行。仅在波动影响判断时重复。质量退化不能用节省 Token 抵消；条件不可比或没有行为证据则如实说明未验证，不以投影文本或 CLI 成功代替。

**证据维护。** 比较安装与更新后的实际入口、无工具工作区和不同角色；跟踪原规则直至最终被读取或执行之处。原先为四区格式、推导性、形成标记、固定外部取证和关键路径分类服务的断言已失去对象；保留能揭露通用解析、历史保真、权限、交接或行为退化的覆盖。按失败机制判断长期保护价值。生成提示词仅对协议标记、失败关闭门禁、禁止操作及明确退役的标记保留精确文本测试，不固化说明文、标题顺序或示例措辞。

## Risks / Trade-offs

- 形式不再兜底，Plan 也能约束实施，容易漏掉长期规则或反过来固化方案 → 用同一意图跨阶段对照，检查父级、引用方、案例、未修改对象及跳过项，专门推演冲突和中断。
- 只更新一处解析会让可写回、可审查和可交付的判断互相矛盾 → 复用清单语法和完整模型检查；区分操作的授权门槛，提交快照与当前检出分开取证。
- 用户键若被丢弃或混入语义，可能静默丢数据或掩盖并发改写 → 已知字段编译，原键按身份保留；写前核基准，正式移动失败按原协议撤回，历史快照原样留存。
- 旧规则残留在入口、默认参考或已安装副本，可能令不同 Agent 执行相反指令 → 对照真实装配及更新结果，显式登记、核实归属，核对各 Hook 可达且时点不变。

## Migration Plan

将解析规则、内置制品图、任务消费者、指导与投影作为同一次交付。已有模型无需删除旧键；旧活动 Change 按实际工作补齐目标声明后再判断就绪。旧质量意见按原始范围与提交保留，不把历史 G 编号追认为提案目标。更新只清理能确认归属的退役指导，用户内容和旧归档不动。若交付前发现不兼容，保留来源，在相同输入下修正后复核，不自动改写用户项目或用旧 CLI 盲写新格式。

## 实施用指导正文

下列正文是本次方案中确定的产品提示词，不是额外的长期模型规则。按职责合并到对应源，保留未受影响的规则和协议；位置以语义为准，配套衔接与排版可调整。默认路径相对于 `guidance/`。

### `references/model/authoring.md`：整体、精化与动态维护

```markdown
Write the Semantic Model as a coherent description of the project as a whole. When authoring a Semantic Delta, the Change determines what needs to evolve; the role of each Element in the resulting model determines how its content is organized, the level of detail it requires, and the emphasis it deserves.

Work top down within the affected scope. At each level of abstraction, establish what the whole is responsible for and how its parts contribute. Use the hierarchy to express refinement and Relationships to express collaboration and constraints. Reconsider the structure itself where it no longer reflects this division of responsibility.

Build the Semantic Model through abstraction and composition. Identify the concepts, rules, and behaviors that the model already expresses and reuse them by reference. When relying on another Element's semantics, reference it using a Markdown link of the form `[label](element:<identity>)`. Choose a label that reads naturally in context and make clear how the referenced semantics apply. Where the same underlying knowledge is independently expressed in multiple places, factor it into an appropriate abstraction.

Express each Element's semantics in terms of these abstractions, so that readers can understand its complete commitments at its own level and follow references to explore the underlying details.

Identify the collaborations, dependencies, and constraints between Elements that the hierarchy alone does not express. Maintain the corresponding typed Relationships as these connections evolve.

For hierarchy formation, every sibling set SHALL use one decomposition dimension.

Refine an Element where a distinct part of it warrants independent understanding or evolution. Make each child's boundary and its contribution to the parent clear in relation to its siblings.

Project methods select concrete dimensions and refinement depth within these constraints.

When revising an Element, trace the impact of the revision within the Element and across the Semantic Model, using the Element hierarchy, Relationships, References, and available search tools. Review all affected content, including rules and Acceptance Cases, against the intended model. Update whatever is no longer accurate, complete, or consistent.

First identify which Elements must change to deliver the intended improvements. Then bring their existing semantics and organization up to date. Explain any additional revisions during review.

Limit revisions to the affected content. Reuse existing wording, including the user's own, where it remains clear, accurate, and appropriate at the intended level of abstraction.

Preserve all commitments that still apply, including their conditions, numbers, exceptions, timing, and confirmed acceptance scenarios.

Review each affected Element's Declaration and Contract together, in the context of the resulting Semantic Model, as a reader with no knowledge of the Change. What would that reader understand to be the Element's primary responsibilities, its contribution to the whole, and the relative importance of its commitments? Make sure that understanding matches the intended model.
```

### 同文件：Definition、Contract 与案例

```markdown
A Definition SHALL express the essential characteristics of the concept an Element represents, why it stands as a concept in its own right, and where its boundaries lie at its level of abstraction. Distinguish it from its parent, children, and siblings where needed.

Include a detail only when it is essential to understanding the concept itself or distinguishing it from other concepts.

Define the concept independently of its current implementation and Change history. A reader should be able to understand what a reference to this Element means elsewhere in the model from its Definition alone.

The Definition establishes what the concept means. The Element Contract specifies what must hold for it.

An Element Contract SHALL express completely the responsibilities, guarantees, constraints, and behavior the host Element carries at its own abstraction level.

Judge completeness at that level: can a reader who understands the concepts used in the Contract determine when its commitments apply, what they require, and whether they are fulfilled, without reading its children's Contracts?

Children may refine or jointly fulfill these commitments.

Scope states this Element's responsibilities and necessary exclusions.

Distinguish enduring project requirements from decisions made for this Change. Ask: once the Change is complete, could a future maintainer choose a different approach without violating the user's intent for the project?

Express the guarantees that must hold regardless of the approach. Include a particular approach in the Contract only when that choice itself is an enduring requirement.

Record the solution, implementation decisions, constraints specific to this Change, and their rationale in `design.md`.

When choosing between a child Element and a Section, ask what a separate Definition would establish.

If it would introduce a distinct concept with its own meaning and boundaries, model it as a child Element. If it would describe what must hold for the current Element, express it in the current Element's Contract.

Organize the Contract into Sections by independently evolvable mechanisms or bodies of rules. Keep each mechanism's conditions, behavior, and guarantees together.

Where the title is not prescribed, name the Section for the mechanism or body of rules it defines. Choose a title that remains accurate as the details evolve.

Use examples in discussion to clarify intent.

Rules and Acceptance Cases together define the Contract's commitments. Use rules to express general behavior. When a concrete scenario and its expected outcome can resolve an ambiguity more effectively than elaborating the rule, express them as an Acceptance Case.

Preserve confirmed examples and select additional cases for the information they contribute to the Contract.

Group Acceptance Cases under `### Section: Key Acceptance Cases`. Omit this Section if there are none.

Start each case with `#### Acceptance Case: <descriptive name>` and specify the relevant conditions, inputs, actions, and expected observable outcomes.
```

删除原单列精简要求及来源版本示例、具体项目实现排除示例、重复的父层完整性说明、复述不构成 Section 的补丁句。不把按需精化写成 MECE 或强制广度优先。保留通用自由载体、关键词及规范强度要求。

### `references/model/business-specification.md`：替换格式标准

```markdown
# Modeling Business Behavior

The Semantic Model should enable users and Agents to understand how business rules interact and to judge which behaviors and outcomes satisfy the user's intent in a given business situation.

State what this Element is responsible for in fulfilling the business purpose described in its Definition. Include only the exclusions needed to clarify that boundary.

Explain how this Element fulfills its responsibilities. Present related business rules together and show how they interact to determine behavior and outcomes under the applicable conditions. Use subheadings and diagrams where they help readers follow the logic.

Reason through concrete business scenarios from the initial state to the outcome. Trace how the applicable rules interact as events unfold.

Where relevant, vary the initial conditions, timing, and order of events. Consider concurrent events and external failures. Look for conflicting rules and unresolved business decisions.

Make clear which behaviors and observable outcomes are required, permitted, or prohibited. When multiple outcomes are possible, distinguish the flexibility allowed by the user's intent from business decisions that remain unresolved.

## Self-check

1. Could the Contract as a whole permit behavior the user intends to prohibit, or prohibit behavior the user intends to allow?
2. Are the expected outcomes clear for relevant edge cases and failures? Consider invalid inputs, extreme values, missing or exhausted resources, and security risks.
3. What information does each Acceptance Case contribute to the Contract? Are its expected outcomes observable, grounded in the user's intent, and consistent with the rest of the Contract?
```

异常随机制表达，值得独立维护时才单列。取消无案例时的诊断、固定标题、无额外异常声明和任务写作段。

### `fragments.md`：业务加载条件；Philosophy 第 2 条；公共基础

```markdown
Before exploring or authoring an Element Contract that specifies the target project's functional behavior, read project-root file `.xirang/references/model/business-specification.md`.

The Change Plan sets out the intended improvements and how to deliver them. Its agreed scope, decisions, and constraints are binding for this Change. A Change's Semantic Delta, applied to the current Semantic Model, determines the Expected Semantic Model. Both must reflect the user's confirmed intent. A material conflict means the Change is not ready for implementation.

## Change goals

`proposal.md` defines one or more improvement goals: the outcomes the Change must achieve. When needed, `tasks.md` defines implementation goals: the work required to deliver and verify those outcomes.

## Process guidance

Agents may adapt the recommended process if they state a concrete reason.

They must honor confirmed intent, stay within the user's authorization and their role's write permissions, satisfy all applicable gates, and follow the prescribed protocol formats.
```

Philosophy 用陈述式，不用第二人称，只留四条。去掉 Key path。过程裁量放在 Change goals 之后。

### `skills/explore.md`：理解问题后、评价方案前

```markdown
Assess whether a change is worth making and, if so, to what extent. Weigh the expected benefits against implementation costs, long-term maintenance costs, and risks. Consider the consequences of leaving things as they are and whether existing capabilities or a smaller change would suffice.

Explain the reasoning behind the recommendation, even when it is to make no change. Revisit the assessment as the design or evidence evolves.
```

### `references/records/write.md`：条目性质与交接标准

```markdown
Nature and decision are independent.

Use `normative` for requirements that would bind the project or a specific Change if accepted. Use `informative` for context, rationale, and evidence.

Pending entries preserve the question, assumption, or recommendation.

The Record must enable a reader unfamiliar with the conversation to understand the user's intent, what was decided, why, and where each decision applies.
```

### `references/records/use.md`：约束范围

```markdown
For a Change, make each requirement's scope clear in `content`:

- The Change Plan captures requirements specific to this Change.
- The Expected Semantic Model reflects requirements that must continue to hold afterward.
```

### `references/artifacts/proposal.md`：指导与模板

```markdown
Write `proposal.md` so the user can judge from it alone whether the proposed Change matches their intent.

- Why: State the problem or opportunity and explain why the Change is worth making at the proposed scope.
- What Changes: Give each improvement goal a clear name and describe its intended outcome. Make the scope and important exclusions explicit. Mark breaking changes with **BREAKING**.
- Impact: Explain who or what is affected and how.
```

### `references/artifacts/design.md`：方案和验证

```markdown
Organize `design.md` around the solution. A reader unfamiliar with the discussion should be able to understand from `proposal.md` and `design.md` how the solution works, why it was chosen, and how to verify each improvement.

Explain key decisions and the trade-offs behind them in the context of the solution.

Reference the Elements the solution changes or relies on by identity and explain their role in the solution.

## Solution

Explain how the solution delivers the intended improvements. Describe significant risks and how they are addressed.

## Verification

Explain how to verify that each improvement goal is met and that the improvements work together as intended.
```

### `references/artifacts/tasks.md`：布局、引用、覆盖、修正与处置

```markdown
Start with the improvement goals in `proposal.md`. Use `design.md` and the applicable commitments of the Expected Semantic Model to identify the work needed to achieve and verify them.

Organize this work into implementation goals, each with a clear, verifiable outcome.

Every Change requires `tasks.md`.

Start with `## Goals` and one or more `- [ ] G<n>: <goal>` entries, or use `## Goals: none` when there are no implementation goals.

Each goal MUST include one or more nested references to what it delivers. Use any combination of:

- `Proposal: <improvement goal>`
- `Design: <solution, decision, or constraint>`
- ``Contract: `<identity>` / Section "<title>"``

Make each reference specific enough to locate the relevant content.

Include exactly one `Verify:` line stating what to check to establish the goal's completion. Refer to existing criteria rather than repeating them.

Every ADDED, MODIFIED or REMOVED Delta Section that needs implementation MUST be referenced by a non-skipped goal. When removing an Element requires implementation work, a non-skipped goal MUST reference at least one of its Formal Sections if it has a Contract.

When the Change removes behavior, state in `Verify:` how to confirm that the behavior no longer occurs.

If no reference fits, check whether the work is necessary. Address any omission in the relevant artifact before adding or changing a goal.

For corrections, references and a single `Verify:` line are independently optional. Use the same field formats as for implementation goals. Verify the applicable behavior even when these fields are absent.

Keep the original references and `Verify:` fields on skipped items as history. Check their format; only non-skipped tasks must resolve their `Contract:` references in the formal or expected model. Skipping a subtask leaves the parent’s obligations intact.

If skipping work would leave an improvement goal or a binding requirement unmet, resolve the conflict with the user and revise the Change through Propose as needed.

Preserve existing corrections, refinements and skip decisions when revising `tasks.md`.
```

移除 Proposal 的 Source Impact 与 Why 句数，Design 默认仅 Solution、Verification；Tasks 不重复定义三类文件职责。三份 Template 与各自指导同步。

### `skills/propose.md`：承接 Summary、传播决定；Flow 前按需读目标

```markdown
Reuse a confirmed, still-current `Design Summary` when the conversation contains one, and state that it is being reused.

For each confirmed decision or permitted elaboration:

- Revise the Change Plan if it changes the intended improvements, solution, implementation work, or verification strategy.
- Revise the Semantic Delta if the Expected Semantic Model would otherwise fail to express the project's enduring requirements accurately.

When the available context is insufficient to determine what the Expected Semantic Model requires, follow `.xirang/references/model/expected.md` to read the relevant target content.
```

### `references/model/expected.md`：从 `model/context.md` 完整移出，不在通用入口另列角色

```markdown
Use `xirang expected <change>` to list the objects it changes.

Use `xirang expected <change> <identity...>` to read the target content the current question needs; add `--all` only when the whole changed target is needed.
```

### `references/propose/drafting.md`：中断风险、影响分析、制品顺序及验证

```markdown
When a guarantee spans several steps, consider what happens if the operation is interrupted or only some steps succeed. Which states are allowed, what outcomes are required, and which states must be rejected?

Analyze the impact of the whole Change as you develop the proposal and design. Before drafting the Semantic Delta, check the analysis against the complete solution.

From the confirmed intent, determine what must hold for the project after the Change and which Elements are responsible at each level of abstraction.

Read the relevant Declarations and Contracts. For each affected Element, including parents, compare its own commitments with what the confirmed intent requires at that level.

Assess whether the model's structure adequately expresses these responsibilities and their relationships. Determine which parts of the Semantic Model need to change.

Compile each applicable Decision Record through the shared Writing rules, including confirmed structure and concrete examples.

Generate ready artifacts in dependency order, using the drafting and review units above.

Once `proposal.md` and `design.md` are complete, use the impact analysis to write the Semantic Delta. The Delta may be empty.

Validate the Expected Semantic Model with `xirang arch validate --change "<name>"` and fix all errors before continuing.

Preserve the verification strategy in `design.md`, including one-time checks and the reasons for retiring obsolete tests. Reflect the relevant verification directions in each implementation goal's `Verify:` field.

Check each Change Plan artifact against its Definition and Template.
```

删除按 Source 清单分派、后置结构调和和不拆 Change 的重复提醒。保留制品写作加载规则，不在此安排 Apply 的测试动作。

### `fragments.md` 的 propose-plan-check；`references/propose/closing.md` 的范围；`revision.md` 的普通修订

```markdown
Start from the user's confirmed intent. Check the Change Plan and the Expected Semantic Model for omissions, contradictions, and unintended constraints.

Can the solution in `design.md` achieve each improvement goal? Would the planned verification reveal failures in the individual or combined results?

Use `.xirang/references/artifacts/tasks.md` to check for missing implementation goals, including when `## Goals: none` is declared. Check that each non-skipped goal's references and `Verify:` match what it delivers. Check skipped work separately against the recorded decisions.

Review the entire Change against all applicable sources of confirmed intent: the latest Decision Records in full, the confirmed Design Summary, and the user's decisions during Propose.

For commitments in the Expected Semantic Model, check the actual wording at each responsible level of abstraction, including relevant unchanged content.

For a straightforward revision, update the Change directly.

Limit the consistency review to the edits and any other content they could make inaccurate or incomplete.
```

### `skills/snack.md`：描述、入口、既有制品、差距与影响分析

```markdown
Create or update a Change from an existing implementation.

Reconcile the Change Plan and Semantic Delta with the user's intent, the current Semantic Model, and the implementation evidence.

Before updating an existing Change, read its complete Change Plan and Semantic Delta. Create missing artifacts and revise only what is outdated or inconsistent. Preserve unrelated content.

Compare the existing implementation with the confirmed improvement goals. If the implementation falls short, preserve the original goals and explain what remains to be done.

The user can continue development and return to Snack, or switch to Propose to plan the remaining work.

Use implementation evidence to identify the relevant Elements and understand how the improvements were achieved.

Distinguish what the implementation does from what the user intends the project to guarantee.
```

紧接复用 Propose 影响分析从 “From the confirmed intent” 至 “Determine which parts of the Semantic Model need to change.” 三段，提取成一个共享片段。

### `references/snack/reconcile.md`：调和与交接

```markdown
Reconcile the Change artifacts in dependency order:

1. `proposal.md`
2. `design.md`
3. Semantic Delta
4. `tasks.md`

{{artifact-write-entry}}

Distinguish implementation facts from inferences about the user's intent or the reasons behind a design decision. Explain the basis for material inferences in the Change Plan.

Resolve material uncertainties through common's Decisions before writing content that depends on them.

Preserve existing tasks and their dispositions.

When the work is complete and no implementation goals have been recorded, write `## Goals: none` in `tasks.md`.

Review the Change Plan and the final preview against the user's intent and the implementation evidence. Report any discrepancies and the validation result.
```

删除 `[INFERRED FROM CODE]`、`[REVIEW NEEDED]` 的要求及事后查标记提示，删除形成标记和按路径省略任务的指导。

### `skills/apply-change.md`：描述、正文、准备与流程

```markdown
Implementing an Xirang Change.

Implement the agreed solution and verify that it achieves the improvement goals in `proposal.md`.

After reading the Plan, follow `.xirang/references/model/expected.md` to read the target semantics. Use the change index and the Element references in `design.md` to identify the commitments the solution changes or relies on.

Check that the Change Plan and the Expected Semantic Model are consistent with each other and with the confirmed design.

Start or resume implementation only when the whole Change is free of unresolved conflicts or decisions that could alter its goals, scope, or agreed approach.

3. Implementation — read .xirang/references/apply/implementation.md; when working from tasks.md, read .xirang/references/artifacts/tasks.md.

Review — request the full Review when all improvements have been implemented. Every implementation goal and Required Correction must be complete, skipped by the user or pending only for evidence you cannot obtain yet; record those gaps in the Review Context.
```

阶段清单 `src/core/templates/manifest/registry.ts` 同步 description。Implementation 包括验证，不以实际要编辑为加载前提。

### `references/implementation/coding.md`：Guarantee check

```markdown
Use the Change Plan and the Expected Semantic Model to determine what the implementation must deliver and which constraints it must satisfy.

Follow applicable project verification requirements. Prioritize evidence that shows whether the improvements in scope achieve their intended outcomes, individually and together. Choose evidence suited to the behavior or constraint being assessed.

For workflows, check representative uses from their actual entry points through to the required outcomes. Probe deeper where a realistic risk has a serious consequence or important existing behavior could regress, even if unlikely. Gather evidence for the other guarantees in proportion to their risk.
```

### `references/apply/implementation.md`：当前工作、次序、修改准备与提前审查

```markdown
- Reuse semantic context read in Preparation; read further target content only for the identities the current work needs.
- Use the Guarantee check to determine what the current work must achieve and preserve, including commitments not referenced in `tasks.md`.

Resolve actionable Required Corrections first. Follow the user's order for implementation goals, otherwise choose by dependencies and current code and test evidence. Use the references and `Verify:` directions provided in `tasks.md`.

- Before editing, compare the current implementation and available evidence with the applicable commitments. Trace how the implementation fulfills or violates those commitments. Identify affected dependencies and existing behavior to preserve. Decide what evidence would reveal a violation.
- Open only the references whose conditions are met.

You may request an early partial Review of completed, committed implementation goals that can be verified independently.

Weigh the cost of the extra Review against the potential to avoid rework, reduce risk, or inform decisions about the remaining work.
```

### `references/apply/output.md`：完成条件

```markdown
The implementation is complete only when all of the following hold:

- Credible evidence shows that each improvement goal has been met and that the improvements work together as intended.
- The implementation satisfies the binding requirements of the Change Plan and the applicable commitments of the Expected Semantic Model.
- All required checks have passed. All necessary evidence, including any previously deferred evidence, is available and still applies.
- Every implementation goal and Required Correction is complete or explicitly skipped by the user.
- A full Review has been obtained unless the user explicitly asked to skip it, and every requested Review has returned with its findings resolved.
```

### `references/quality/review.md`：分组

```markdown
One Reviewer gives a full Review by default. When a large Change can be divided into relatively independent groups of improvement goals, you may assign each group to a separate Reviewer in parallel. Identify the goals by their names in `proposal.md`.
```

### `agents/reviewer.md`：受托对象、依据、工作检查、评价和引用

```markdown
A full Review assesses the assigned improvement goals from `proposal.md`, the overall result, or both, as specified in your Review Context.

An early partial Review assesses the completed implementation goals selected during Apply.

Read the Change Plan, then follow `.xirang/references/model/expected.md` to read the target semantics; only an index with no entries means the Change has no Semantic Delta.

Use the Guarantee check to independently identify what the current commit must deliver within the assigned scope.

For each commitment in scope, follow Locate -> Read -> Analyze -> Cite -> Judge -> Explain.

Check the completion of non-skipped implementation goals and Required Corrections.

For each goal under review, comment in prose on:

- Completeness (what has been achieved and what is missing)
- Correctness (whether the implementation produces the required outcomes under the applicable conditions)
- Coherence (consistency with user intent, the Change Plan and the Expected Semantic Model, including semantics that may be outdated)
- Risk (effect on existing behavior, its triggers and consequences)
- Evidence (what credible evidence establishes, and notable gaps)

Report behavior changes outside the agreed scope and any violations of applicable commitments.

For each finding, cite the relevant requirement or scope boundary.

- For the Change Plan, identify the artifact and the relevant item.
- For the Expected Semantic Model, give the object's identity and the Section title where applicable.

When wording that affects the result allows more than one reading, quote it and explain how each reading affects your assessment.
```

Reviewer 不从跳过项历史引用倒查兑现情况；保留按实际路径和行范围引用实现证据、按需说明观察和逐目标建议。

### `references/quality/review-findings.md`：缺证、偏差及复发

```markdown
Obtain any missing evidence required by the Guarantee check; report other gaps as unverified.

Resolve any mismatch between the implementation and the agreed scope or requirements under common's Decisions: correct the implementation or have Propose revise the Change.

Combine related choices for the user by decision, explain how each option affects the intended improvements and continue independent corrections.

When a guarantee fails again after a correction, compare the current requirement with what the previous correction addressed and what its evidence actually established.
```

### `references/quality/reassessment.md`：整轮修正

```markdown
Judge a round's corrections together by their actual effect, risk and your verification evidence. Check which conclusions from the previous Review still apply.

Request an independent reassessment when the corrections carry a serious risk or leave real uncertainty about their effect.

When their effect is clear, the risk is low and your verification establishes the result, rely on that verification.
```

### `references/quality/opt-reassessment.md`：累计保留的优化

```markdown
Judge the retained Opt changes together by their actual effect, risk and verification evidence. Check which conclusions from the previous Review still apply.

Request an independent reassessment when the changes change a mechanism that several entries or stored data rely on, carry a serious risk or leave real uncertainty about whether behavior is preserved.

Otherwise, when their effect is clear, the risk is low and the verification establishes that behavior is preserved, rely on it.
```

### 优化、审查、退役和收束入口

95. guidance/agents/optimizer.md 第 22 行：Preserve the intended improvements, binding constraints, target semantics and behavior.
96. 同文件第 28 行：Follow `.xirang/references/model/expected.md` to read the target semantics.
97. 同文件第 42 行，选择改动的条件：the intended improvements, binding constraints, target semantics and behavior are preserved
98. guidance/agents/reviewer.md 第 47 行：Report proposed revisions to the Change separately from findings about the implementation's compliance with its current requirements.
99. guidance/references/implementation/code-retirement.md 第 10 行开头：Use the Change Plan and the Expected Semantic Model to determine the target
100. guidance/skills/apply-change.md 第 62 行删去 tasks.md 后的 when present：establish where the work stands from tasks.md, Git, the Quality status and this Change's Exchange
101. guidance/skills/archive-change.md 第 31 行：the implementation goals and Required Corrections in tasks.md

### 格式与案例（相对于 `guidance/references/`）

102. build/authoring.md 第 11 行、artifacts/semantic-delta.md 第 23 行、records/write.md 第 14 行的 Element Kind 字段列表中均去掉 contractFormat，保留 contract、root、parents、children 等适用字段。
103. configuration/use.md 第 6 行：Keep `Key Acceptance Cases` in English。保留原 MODIFIED Section 须使用既有准确标题和其余语言规则。
104. 删除 artifacts/semantic-delta.md 第 34 行，标题语言与 MODIFIED 标题要求由 configuration/use.md 统一维护。
105. 删除 model/authoring.md 第 26 行末尾 “For business-specification Contracts, follow project-root file `.xirang/references/model/business-specification.md`.”，由 `fragments.md` 的共享入口按语义加载。
106. artifacts/semantic-delta.md 第 44、105–107 行去掉两处业务规格专用指导，只保留一次通用规则：A Delta includes only changed Sections; CLI checks the complete Expected Contract.
107. build/review.md 第 16 行修订为：Acceptance Cases contribute information and are consistent with the rest of the Contract

### 记录命名、编译与形成

108. references/records/use.md 第 4、6 行：Decision Recording Protocol / Decision Recording is the shared method for preserving user intent, decisions, their rationale and scope.
109. references/records/compile.md 第 4 行及各处制品名称：Decision Record。区分机制（Decision Recording）与记录制品（Decision Record），相关入口及 CLI 文案同步对齐。
110. references/records/compile.md 第 8 行：Compile confirmed normative scenarios that express enduring project requirements as Acceptance Cases in `Key Acceptance Cases`
111. 同行：Preserve confirmed numbers, timing, and exceptions wherever the corresponding requirements are expressed.
112. skills/explore.md 第 69 行，替代从 Carry future capture targets 起的制品路由清单：Identify which parts of the existing Change need revision in the Design Summary.
113. 删除 skills/propose.md 第 99 行整段，不再按形成路径选择 Plan 制品或另设相关任务指导提醒。
114. references/propose/closing.md 第 12 行，以 Check that the solution addresses the identified risks 替代 Reconcile the Risks and Contracts，保留其余适用指导。
115. fragments.md 第 73 行：Errors from deterministic validation or the Change Plan checks block ready-for-apply.

### FileDefinition（相对于 `guidance/references/artifacts/`）

116. proposal.md 第 2–10 行：
purpose: Explain why the Change is worth making and what it should achieve.
compilationRole: Define the improvement goals, scope and expected impact of the Change.
content.includes 移除 Behavior Source、Architecture Source，改为动机、价值、改进目标、范围及影响。

117. design.md 第 2–13 行：
purpose: Explain how the solution achieves the intended improvements and why it was chosen.
compilationRole: Specify the solution, binding implementation constraints and verification strategy.
content.includes 纳入验证方案，content.excludes 不再笼统排除可观察行为要求。

118. tasks.md 第 2–11 行：
purpose: Organize and track the work needed to deliver the intended improvements.
compilationRole: Define implementation goals, their completion criteria and verification directions, and track Required Corrections.
content.includes 的引用扩展至 Proposal、Design 和 Contract。

### 项目常驻指导

仅将本仓库 `AGENTS.md` 的 Change 条目对齐为：

**Change** 是经用户授权、以一项或多项改进为目标的项目演进单元。这些改进共同构成一个交付整体。Change 由 Change Plan 与 Semantic Delta 组成。Change Plan 表达本次演进的意图、解决方案与落实安排；Semantic Delta 表达本次演进引起的 Semantic Model 变化。
