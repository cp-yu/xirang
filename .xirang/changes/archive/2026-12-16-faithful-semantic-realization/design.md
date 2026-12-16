## Context

`reach` 试图同时回答“产品保证什么”和“值得查到多深”。形成设计时用统一默认值过滤讨论，执行时又允许遇到不断出现的变体就用建议的有限解释评价。这样既可能漏掉项目要求，也可能把不符合模型的实现判为通过。反过来，若模型把普通层级精化写成无限能力，单靠减少验证投入并不能解决过强的承诺。

## Goals / Non-Goals

**Goals:** 让设计、成文、实施、独立审查和修正对同一目标负责；让验证投入和产品义务可以分别判断。让配置、指导的实际读取路径及息壤自身的层级规格符合这套规则。

**Non-Goals:** 不增加替代 `reach` 的策略文件、配置键或裁决器；不改变现有授权、Hook 时机、两项独立复审、证据质量门禁或层级算法。不设层级数值指标，不调整全量测试调度、并发或内存策略。

## Decisions

### D1. 在讨论和成文时解决产品承诺

通用写作规则由共享语义写作指导维护，Build、Explore、Propose、Snack 在适用时复用。讨论者主动把项目依据展开为可观察的设计；既不等用户逐条定义，也不把 Agent 的最高标准当作授权。项目要求的来源不限于 Hook；背景、当前作用点的追加指导及其引用按原作用域使用。若到实施或审查才看到会改变目标的要求，按设计问题处理，不能让注入文字直接改写目标，也不能把阶段 Hook 变成后续角色的常驻指令。已确认的产品结果通过设计与模型交接。

下列引文是确认的主体措辞，供 Apply 在所标位置复用。允许按落点调整格式和衔接，保持语义与分工；讨论案例留在验收或验证材料中，不写进通用提示词。

**`guidance/references/model/authoring.md` · Element Contract Semantics 首条后**：与本层完整性一起检查承诺的实际后果，不要求每项都列出上限和排除表。

> Match the scope and strength of each commitment to the user's intent and applicable project requirements. Check what the wording would require in practice, including at its limits. Where different readings would lead to materially different obligations, make the intended boundary explicit.

**`guidance/skills/explore.md` · Design loop 第 3 步**：以项目要求和失败后果取代按 `reach` 筛选讨论的两句。沿用决策分级入口，不另加排序指令。

> Translate applicable project requirements, including broad quality goals, into concrete design proposals and observable outcomes. Consider the project's nature, established practices, technical constraints and consequences of failure. Actively surface consequential failure, boundary and competing-event choices that affect the intended behavior.

**`guidance/skills/propose.md` · Faithful drafting**：整段替换 Local detail and faithful writing，包括其中关于 `reach`、开放式判据和自行划界的三段。写作和复核有自己的动作，边界原则与实质裁决各有共享出处。

> Faithful drafting: Within the agreed scope and approach, organize the model and acceptance cases, fill in reasonable details, and preserve the user's wording where it remains accurate.
>
> Before presenting a draft and after a local revision, check the affected behavior against the confirmed design and applicable project requirements. Compare the conditions, actions, timing and outcomes of each relevant branch, including defaults, error handling and restrictions.
>
> Correct errors in wording or reasoning directly. Apply each user decision within its confirmed scope. Use Decision gap for substantive choices.

**`guidance/references/propose/closing.md` · 完整机制自查**：仅去掉 `within the guarantee's reach`，保留对初始状态、事件次序、预期结果和失败的推演。

> Challenge the complete mechanism and its acceptance outcomes: try relevant boundary or competing-event sequences, tracing initial state, event order and expected outcome against invariants, timing and failure behavior.

### D2. 产品义务与取证投入分开

**`guidance/references/implementation/coding.md` · Guarantee check** 是 Apply、Reviewer、Optimizer 唯一的共用判断标准。先读目标，再决定证据。只有工作流普遍适合从入口验证到结果；授权、时序等过程约束需要能区分条件的证据。不能用代表性检查削减义务，也不能因保证覆盖面大就要求穷举。项目可在现有作用域要求更严格核查，证据可信度仍由共享测试质量指导负责。

> Use the target Semantic Model to determine what the implementation must deliver. For each applicable guarantee, identify the conditions under which it applies and what must hold under those conditions. When a guarantee spans multiple steps or components, assess them together.
>
> Follow applicable project verification requirements. Verify each key-path guarantee using evidence appropriate to its nature. For workflows, check representative uses from their actual entry points through to the required outcomes. Probe deeper where a realistic risk has a serious consequence or important existing behavior could regress, even if unlikely. Gather evidence for the other guarantees in proportion to their risk.

> When a commitment is ambiguous, explain how the plausible interpretations affect implementation or assessment and raise the unresolved choice.
>
> When a commitment appears infeasible or disproportionate to the intended outcome, explain the issue and recommend a revision. Assess the implementation against the current commitment until the target is revised.

歧义使某项判断无法成立时，先保留该判断。明确的目标即使不合理，现有证据也可能已足以证明违反它；缺证时只能说明缺口。两种情况都不接受未获裁决的替代目标。

**`guidance/references/apply/implementation.md` · Implementation Discipline**：改前和改后两处相互对应，覆盖依赖、既有行为与原故障。选择证据服从共用判断，不另设调用方数量、相邻样本数或固定测试形式。

> Before editing, compare the current implementation and available evidence with the applicable commitments in the target Semantic Model. Trace how the implementation fulfills or violates those commitments. Identify affected dependencies and existing behavior to preserve. Decide what evidence would reveal a violation.

> After editing, repeat the pre-edit checks and verify that the implementation fulfills the affected commitments. Confirm that any original failure is resolved. Check affected dependencies and the preservation of existing behavior to the depth the Guarantee check sets. Reuse existing evidence where it remains valid for the implementation, conditions and outcomes being assessed.

**`guidance/skills/apply-change.md` · Design questions throughout Apply 首句之后**：进行中的等待只影响依赖工作。首次进场或正式恢复仍检查整个 Change；设计裁决由 Propose 处理，依赖目标变化的实现、证据和独立意见须重新判断。

> Prioritize resolving them. While a decision is pending, pause implementation and further verification that depend on it, and continue unaffected work.

### D3. 审查交付与修正都围绕实际机制

**`guidance/agents/reviewer.md` · Independent evidence review**：在案例失守和读法分歧各自的位置使用下列内容。按实际机制追踪跨保证影响，避免一个反例一条孤立修正，也避免审查者自行改变合格标准。

> When a case breaks, investigate the underlying mechanism and assess what else it may affect. Use the Guarantee check to determine how deeply to investigate. Report one finding per mechanism: what you confirmed broken, what you verified still holds, and what remains unverified.

> When wording that affects the result allows more than one reading, quote it with its identity and Section or design decision, and explain how each reading affects your assessment. Report proposed revisions to the target semantics separately from findings about the implementation's compliance with the current target.

**`guidance/references/quality/review-findings.md` · Recurring failures**：重评依据和方案后再修改，不按轮数、开放式分类或固定相邻数量决定进退。回归由既有修正机制处理，复审仍按实际影响和对应复审指导决定。

> When a guarantee fails again after a correction, compare its Contract or design decision with the earlier evidence. Determine whether the repair was incomplete, the case was missed, a regression occurred, the requirement changed or a new variant surfaced. Reassess the underlying mechanism and the suitability of the approach before making further changes.
>
> If further investment appears disproportionate to the intended outcome, explain the trade-offs and recommend whether to revise the target, change the approach or continue.
>
> Verify the correction against the original failure and other relevant cases that exercise the same mechanism.

### D4. 直接退役独立策略，按既有所有权更新工作面

尚未发布，采用破坏性移除，不保留隐藏默认值、旧键别名、迁移或专用阻断分支。以现有项目字段、默认值和指导字段清单为源，联动配置模板、说明、归一化、选择、文件读取参数与检查。未被启用扩展声明的顶层键走普通未知字段规则；若扩展合法占用同名空间，仍只是扩展数据，不成为框架指导。`reassessment` 和 `optReassessment` 继续分别控制两类独立复审，不承接产品范围或检查深度。

从 common、Propose、Apply、Reviewer、Optimizer 的依赖及正文中撤下两份指导及其读取路径，保持共享写作与 Guarantee check 的按需可达性。用同步器现有显式退役清单登记 `quality/reach.md`、`quality/open-ended-reach.md`，按相对名和托管依据逐文件处理，不扫描相似名、不清理用户自定义路径。macOS、Linux、Windows 用 Node.js 路径 API 解析项目根和物理路径，文内逻辑名保持 POSIX 记法。复用现有默认、相对、绝对路径及文件不可读的处理。

交付数量按清单核对。正式模型已单列 `cli/use.md` 的职责，但分组表和数字漏算它。当前有工具工作面实际 41 份，无工具公共集 20 份；前者减两份，后者仅减 `reach.md`，目标分别为 39 和 19 份。把 CLI 组补入清单，保留新旧配置查询共用的输出契约，不改 CLI 回执协议。

### D5. 用息壤自身的层级承诺检验写作原则

`semantic-model` 与 `hierarchical-elements` 共同表达按项目需要逐层精化；`hierarchical-elements` 的 Definition 保留其余语义。`extensions` 只同步其定义中的定制点列举。两者不改变身份、父子、Kind、关系或视图。Build 中 Kind 不限制所在层级属于建模合法性，不是极端规模的运行保证。Outline 和 Snapshot 继续按原查询范围返回完整结果，保留正确的非递归实现。

同步 `AGENTS.md` 的 Semantic Model、Hierarchical Elements 两处定义以及受影响的实施取证表述；使现行概念、CLI 说明和生成面与目标一致。历史归档不重写。

### 验证设计：关键路径及证据

| 关键路径保证 | 区分成立与失守的证据 |
| --- | --- |
| 设计依据进入模型而不丢失、不强化 | 从项目要求和用户输入追到实际讨论、成文和局部修订后的分支结果，对比应主动补全、应保留和应询问的区别。 |
| 落实全部适用语义，依据可信且投入相称 | 区分先写后授权与先授权后写入、单步通过与组合失败；检查实际动作、证据适用性和缺口，不单看结论。 |
| 发现、暂停、修正与复核不偷换目标 | 看独立报告能否同时给出明确违约和修订建议、对歧义保留判断，主 Agent 是否只暂停依赖工作并在正式恢复前复核全局；复发时对照前次证据及同机制结果。 |
| 配置和工作面一致退役且不误伤用户内容 | 先作确定性核对：对比新装、已有工作区更新和无工具模式下的说明、实际查询、检查、投影、托管清理及用户原件；沿实际角色入口确认有效指导可读，两个复审选项仍独立。 |
| 正常多层模型得到完整结果 | 对同一代表性模型核对父子、顺序、深度和层级格式化；避免只检查末尾出现或进程成功。 |

### Test Maintenance

优先调整现有配置、工作面和查询回归。删除 Arch Outline 的 20000 层真实文件场景，不用同规模内存测试替代。审视 Outline、Snapshot 的 1000 层格式化场景，以 20 层作为正常范围内偏深的代表样本，保持层级计算和格式化的有效断言。20 不是产品上限或最低规模指标。共享夹具还服务 Arch Impact 的叶节点查询，保留空前沿终止等独立保护。指导的交付、入口和依赖可确定性检查，不给自然语言增加字面快照；证据充分且没有持续回归保护收益时不新增持久测试。

### One-time Verification

确定性检查后做小规模隔离行为对照。实际执行前请用户指定参与测试的 subagent 模型，不沿用历史选择。旧、新指导分别放入独立上下文，配对使用相同模型、设置、项目起点、输入及可用工具，避免交叉提示；先确定能区分判断的输出，再比较实际产物、动作、结论和工具调用、交互、返工等成本。仅在不确定性影响结论时追加验证，不默认多轮、多模型或完整 Change 评测。保留证据及限制，不把小样本视为稳定性证明。

从以下对照中选择有区分度的场景：按需精化与项目明确要求 10000 层；注入高可靠性后的保存设计与验收；明确但明显过强的承诺下同时报告偏差和修订建议；证据充分时不机械增加持久测试；各环节单独正确但组合工作流失败。场景数值不作为息壤指标。一次性行为检查不产生持久测试文件。

## Risks / Trade-offs

- [把验证投入误作义务边界] 代表性样本通过就放行已知违约，或把每项保证变成穷举任务 → 分开记录当前目标、证据、未知项与修订建议，以对照场景检查实际判断。
- [作用域或交接错误] 质量要求在成文时丢失，或某个角色的 Hook 变成全局义务 → 追溯适用来源，交接经确认的产品结果，不转移 Hook 授权。
- [升级只完成一半] 旧工作面仍调用已失效接口，或误删自定义指导 → 同步发布配置、指导与依赖；检查实际入口和部分更新后的残留，不把中断当成完成。按原受管依据重新同步，保留用户文件。
- [缩小回归样本掩盖问题] 仅验证可执行而未验证深度、格式或共用夹具的其他职责 → 用完整预期结果核对代表链和独立消费方，不据此宣称极端规模可用。

## Migration Plan

按同一版本交付 CLI、指导源与相应的生成面。既有项目用常规 update 刷新；仍依赖旧读取参数的调用方须自行调整。用户可将适用的项目要求放入既有背景或相应作用点，框架不自动转写用户配置或自定义文件。需要回退时恢复匹配的 CLI 与指导版本并重新同步其工作面，保留用户原件，不混用两版入口。
