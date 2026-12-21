## Solution

### 从决定到可验证的改动

按本 Change 绑定的完整最新 Decision Record 逐项实施。下文按执行者和使用位置合并同一段的历次决定；引文是确认的英文主体，按原位置衔接未改动的上下文。直接复用确认稿，按实际生成方式衔接上下文、补齐关联位置，不重新设计；改变行为、扩大目标或出现意图冲突时交用户裁决。下文提示词源路径相对 `guidance/`，生成后从各自入口验证，不能只看源文件。

Apply 开始时在原始项目根的 `.xirang/exchange/<change>/implementation-checklist.md` 建立独立核对文件。以稳定条目标识逐条对应，不按改进目标合并替代；拆开多位置的源码、生成结果、模型承诺及示例，标明依据和结果。核实排除项未误实施、已完成部分确实适用，结构部分另核对确认字段。遇到后续决定更新须同步核对文件，重查依赖结论。主 Agent 负责完整性和一致性，不委派裁决。仅位置和改文均已确定的纯文本替换可交给 `bigmodel/glm-5.3-flash` 或 `kfc-claude/claude-haiku-5-5`，本轮用后者；其他实施任务使用 `llmgw/gpt-6.2-sol`。正式独立 Review 由 `llmgw/gpt-6.3-astra` 的 Reviewer 在独立上下文中完成。核查此前模型分配不符的任务及其改动，确认无误后才可采用。核对文件是 agent-exchange 所承载的本地工作资料，随 Exchange 归档，不进产品或 Git，不替代 tasks-document 的进度记录。

先确定两项行为对照的判据并取得可比较的改前行为基线，再按共享规则、各消费入口和实际产物核实交付。诊断与提示词可分别处理，用户文档以最终行为为准，调研目录最后移动。本项目的 `.xirang/config.yaml` 维护按需修订模型和编写提示词的原则，`docs/cli-conventions.md` 指向诊断规范。保留已有修改，不将本项目的编写约定复制到交付给其他项目的指导。

### 公共基础与阶段边界

skill-generation、references-home、agent-workbench-projection 和 subagent-generation 共同决定谁在何时取得什么指导。编辑英文生成源，用现有显式登记表交付，生成、修改和清理按登记名称及适用的受管依据判断，不能手改生成副本。新增共享片段在 `src/core/templates/guidance-templates.ts` 的 `sharedFragments` 登记，确保分段、占位展开和各工具渲染正确。只有入口能取得相同知识才消除重复；Subagent 不依赖 Agent 代读。阶段术语、示例和指令以 `docs/glossary.md` 为准，去除大写强调，保留协议 token（含 `**BREAKING**`）。规范要求按含义使用 requirements、commitments 或直接写行为，不用 guarantee 或 guarantees 代称，不误改普通动词、协议或内部字段。

`skills/common.md` 在报告进度与下一动作的要求前加入：

> Limit progress updates to new information that helps the user understand the work or make a decision.

`skills/archive-change.md` 删除编写制品的整段提醒。archive、archive-role 只核实条件并由 CLI 归档，保留 `Do not write the Semantic Model manually.`。

`skills/build.md` 与 `references/build/promotion.md` 分别采用以下内容。semantic-model-build 要求向用户呈现活动 Candidate 的基准和完整性状态，按需查询文件清单。candidate-commands 的默认状态提供分区计数，不等于逐文件清单；需要清单时使用 `xirang candidate status --inventory`。继续时不初始化、替换须授权，按独立审阅和用户确认的精确版本提升。删去退役呈现字段、预设多轮审阅的解释；保留变化、失败后的复查和禁止自动重试。**不修改 skill-generation「阶段指导渐进开放」表的 Build 行或其步骤编号。**

> If a Candidate is active, use `xirang candidate status --inventory` when inventory is needed and present its `baseline` and `completeness`. Ask the user whether to continue it or discard it and start a new one.

> Promotion replaces the three Semantic Model partitions in `.xirang/model/` with the Candidate as a whole. The previous Semantic Model is preserved in Build history.

### 决定的有效期与探索交接

decision-record-mechanism 和 decision-record 区分记录维护、结论有效性与完整交接。决定改变立即使依赖结论失效，在下次使用或交接前以较早者为准重查，无关结论继续有效。`references/records/use.md` 的交接判断段及 `write.md` 的复核段分别采用：

> Apply common's decision tiers to the findings. Record the resulting decisions following `.xirang/references/records/write.md`. Unresolved conflicts or target-affecting pending decisions still block handoff.

> A changed decision invalidates conclusions that depend on it. Recheck them before relying on them or handing them off.

删除 use.md 末尾从要求 Summary 携带文件名到要求编写前另取记录决定的整段。Propose 主动发现记录；不要求先提交文件名，不以缺记录默认豁免。交接前仍核实完整最新依据、所有规范确认、适用绑定、冲突及待决事项。

explore-role、explore、design-exploration 和 explore-brainstorming 中的方案判断沿用同一复核时机。保留先查证事实、先解决影响选择的术语分歧和区分方案与意图的职责。`skills/explore.md` 的缺口与方案判断：

> Use common's decision tiers to resolve gaps that could affect the problem definition, choice of approach or criteria for success. Resolve terminology before dependent choices.

> When an approach fails, reassess it and its assumptions before questioning the user's intent or the feasibility of the goal.

`references/explore/return.md` 的范围与决策段：

> When returning to Explore from Propose or Apply, focus on the design question and its consequences. Reuse established decisions and applicable evidence. Expand the investigation as needed. Once the question and its affected decisions are resolved, continue the authorized work without a separate checklist or Design Summary.

> Use common’s decision tiers. When the evidence or design changes, reassess the value and scope of the Change and identify which decisions are affected.

`references/explore/summary.md` 保留边界和竞争情形自审、实验证据及覆盖核对，替换相关段落如下。Summary 仅在会话呈现，不复制记录或携带指纹，不另设永久台账。删除 Explore 特有的 Git 提交禁令，不产生自动提交、实施或扩权。

> Resolve contradictions, scope ambiguities and open questions affecting the target. Where the confirmed design determines the answer, correct the wording or reasoning directly; otherwise, apply common's decision tiers. Excluding or deferring in-scope behavior requires user agreement.

> - Pass the **Record decision and handoff gate** in the Decision Record protocol.
>
> Present the Design Summary in the conversation only. Explain the problem, the value of the proposed scope and the trade-offs behind it. Preserve confirmed decisions and their scope, behavior, rationale, conditions, numbers, exceptions, timing and acceptance outcomes, with applicable architecture, technology, acceptance criteria and risks. Distinguish user confirmations, Agent derivations, recommendations, unresolved items and user-approved exclusions.

> If the user requests changes, revisit the affected parts of the design. If the user asks to form a complete Change, hand off to the `xirang-propose` skill.

### 设计依据与开始编写的条件

intent-first-path、propose-role、propose 和 propose-workflow 区分整体设计尚未就绪与起草中新出现的局部问题。充分的会话确认或用户提供的完整设计都可以直接进入 Propose；不用补走 Explore、优先寻找 Summary 或专门报告复用。独立核实依据、约束和可行性。取消就绪例外和额外的编写前记录决策关口；未就绪时不创建 Change 或写入制品，调查和记录维护可继续。局部未决不让无关工作停摆，实际依赖它的内容不能先写成已定事项。

`skills/propose.md` 的 Readiness boundary 与 Confirmed design inputs：

> Begin drafting or revising Change artifacts only when the design is ready. Until then, investigate the problem, discuss unresolved questions and maintain Decision Records as needed.
>
> If a new decision arises during drafting, pause only the work that depends on it and continue unaffected work.

> Follow the Decision Record guidance:
>
> - At entry: `.xirang/references/records/use.md`
> - When selecting or binding a record: `.xirang/references/records/compile.md`
> - Before writing or revising a record: `.xirang/references/records/write.md`
>
> A record is formation evidence, not a complete Delta.

Documentation and gap handling 保留证据、忠实编写、决定传播与变更归属。未约定的实现方法由 Apply 选择；改变约定方案由 Propose 修订计划；仅在目标模型不能准确表达长期要求时调整 Semantic Delta。删除单独的 Decision gap 和中转提醒。忠实编写的结尾与被引用的交接锚点：

> Correct errors in wording or reasoning directly. Apply each user decision within its confirmed scope.

> ## Stage handoff
>
> - If the options and consequences are clear, ask the user to decide directly.
> - If the question requires design exploration, switch to Explore by reading `.xirang/references/explore/return.md`.
>
> Resume Propose once the question is resolved.

Target semantics 保留按需读取入口。Flow 保留实现取证、按模型导航查询、标识冲突时的选择和绑定规则，删除进度节点白名单。准备主线与状态查询如下：

> 1. Resolve a provisional kebab-case Change ID.
> 2. Gather the relevant project evidence and design inputs.
>    - Run `xirang list` and inspect relevant existing Change artifacts.
>    - Run `xirang record list`. Check the complete, current contents of each applicable record against the current context. Resolve conflicts and pending decisions affecting the target before proceeding.
>    - Establish the baseline through the shared context and the model query result.
> 3. Assess semantic readiness.
>    - Assess whether the available design inputs sufficiently establish the problem, intended outcome, constraints, scope, approach and acceptance criteria for a coherent Change.
>    - For an existing Change, consider its artifacts alongside the user's current input, the current Semantic Model and relevant implementation evidence.
>    - Identify unresolved decisions affecting the Semantic Delta, including Element Definitions, Contracts and model structure.
>    - If the design is not ready, explain what is missing and follow Stage handoff.
>    - Keep the readiness assessment in the conversation only.
> 4. Resolve the Change identity once the design is ready.

> Run `xirang status "<name>"` for `workflow`, `formation.applyRequires`, artifact order, output paths, dependencies and `blockers`.

### 起草与共享制品指导

`references/propose/drafting.md` 去掉预设模式、分组切换、固定反馈节奏和末尾的完整草稿呈现段，也删去依赖这些分组的重复约束。按用户要求和问题组织交流。分享草稿时与普通修订复用披露片段；跨机制风险须在征求反馈前说明，不假定此前已征求反馈：

> When sharing a draft:
>
> {{propose-disclosure}}

> Before asking for feedback, explain which requirements might go unmet when mechanisms interact and how that would affect the user.

以 `When a requirement spans several steps` 引出原有的中断和部分成功推演；识别允许、要求和拒绝的状态，区分本次方案和长期要求。影响分析后紧接结构编译与裁决，不重复分解指导：

> Compile each applicable Decision Record through the shared Writing rules, including confirmed structure and concrete examples.
>
> Resolve local concept boundaries and hierarchy from confirmed intent and modeling rules. Choose among equivalent structures. If an unresolved choice would change Element identity, scope or confirmed commitments, or involve a substantive trade-off, ask the user to decide.

按依赖推进。配置与正文边界由共享配置指导负责。删除第 9 步之后的起草完成条件句，入口仍查询 `formation.applyRequires`，不能把该字段单独当作就绪结论。

> 6. Generate ready artifacts in dependency order.

> Write `proposal.md`, then `design.md`.

> 7. Use the impact analysis to determine the scope of the Semantic Delta and the confirmed design to determine its target content.

> 8. Run `xirang check "<name>"` and fix all errors in the `delta` and `target` checks before continuing. Then write `tasks.md`.

> 9. Check each Change Plan artifact against its Definition and Template.

`references/artifacts/semantic-delta.md` 承担 semantic-delta 的通用写法，覆盖新建、各类修订及 Snack。空标记不应用到模型，随归档保留。

> Create or reconcile the Change's Semantic Delta across `elements/`, `metamodel/`, and `relationships/`.
>
> Reuse the identities of existing semantic objects. Before modifying or removing a Section, check its text in the current Semantic Model.
>
> Use the template as a format reference for each unit. If no Semantic Delta is required, create only `.delta-noop`; otherwise remove the marker if present.

`references/artifacts/tasks.md` 统一目标的验证方向和引用覆盖，不为仅有措辞变化的 Section 虚构实施。按目标范围选择符合性、预期用途或两者；保留引用协议。

> Include exactly one `Verify:` line stating what to check to establish the goal's completion. Within the goal's scope, address conformance to requirements, fitness for intended use, or both. Refer to applicable acceptance criteria and evidence requirements rather than repeating them. Include relevant combined results, migration outcomes and behavior that must be preserved.

> Use `Contract:` references in non-skipped goals to cover:
>
> - Every ADDED, MODIFIED or REMOVED Delta Section that requires implementation.
> - At least one Section of each removed Element in the current Semantic Model, if the Element has a Contract and its removal requires implementation.

### 审查、修订与统一呈现

post-propose-validation 在新建与复杂修订检查完整 Change，普通修订检查改动和受影响内容。后者同样必须核对完整最新记录并校验整个 Change。两个入口都从 `fragments.md` 取得 `propose-plan-check`，不再复制逐项细节清单或修订决定核对提醒。区别仍生效的旧要求与准确的历史说明。

> Base the review on all applicable sources of confirmed intent. Apply the shared Record handoff gate before the final check.

> - Check whether the Change Plan accurately and completely describes the agreed improvements and how to deliver them.
> - Check whether the Expected Semantic Model accurately expresses the confirmed intent at every relevant level of abstraction, including in unchanged content.
> - Can the solution in `design.md` achieve each improvement? Would the acceptance criteria reveal failures in the individual or combined results? Check that required evidence is accounted for.
> - Use `.xirang/references/artifacts/tasks.md` to check for missing implementation goals, including when `## Goals: none` is declared. Check that each non-skipped goal's references and `Verify:` match what it delivers. Check skipped work separately against the recorded decisions.

`propose-validation-outcome` 首句组及须保留的末句如下。中间保留格式修复权限、复核、按实际影响处置警告与覆盖缺口的要求。取消固定轮次不等于反复盲试。警告本身不阻塞，确实遗漏工作则须补足。

> Errors from deterministic checks or the Propose Review block ready-for-apply. Correct errors and recheck the affected results. Report remaining errors and keep handoff blocked.

> For any unreferenced Section requiring no implementation, name it and explain why in review.

新增 `propose-disclosure`；适用性判断须说明理由。已讨论的稳定内容无需重复，专项逐项说明不因此省略。

> Identify any details you inferred, their basis and where they appear. Explain any risks, warnings, evidence gaps and applicability decisions that affect the user's judgment.
>
> For previously discussed content, explain only material changes and their effects.

`references/propose/revision.md` 采用以下审查范围和结果段，删去原第 14 行的重复要求。即使从 Apply 返回也须主动呈现修订；恢复以整单就绪和已有授权为前提。

> For a straightforward revision, update the Change directly. Limit the Propose Review to the edits and any other content they could make inaccurate or incomplete.

> Present the revision to the user:
>
> {{propose-disclosure}}
>
> Resume authorized implementation once the whole Change is ready.

`references/propose/closing.md` 不强制再次运行记录列表，仍须发现、核实和绑定后来适用的记录。以共享审查片段衔接完整范围，核实方案和风险。按最终裁决完成校验并用 `xirang expected <change>` 审阅改动。下列末段把用户审阅与结束报告合一，不是把 Agent 审查交给用户，也不是新增整单批准动作。推导须主动披露，重大未决问题阻塞交接。

> Review the entire Change.

> Assess whether the proposed solution meets the acceptance criteria under relevant boundary conditions, competing events and failures.

> Apply the draft review risk check to the whole Change. Check that the solution addresses the identified risks.

> 11. Finish with `xirang status "<name>"`. Present the complete Change and your findings together.
>
> Explain what would change and why, including the semantic impact of structural changes. Identify any details you inferred, their basis and where they appear in the Change. If you made no additions of your own, say so briefly the first time.
>
> Summarize the artifacts created or updated and the CLI results, including errors and warnings. Explain any risks and applicability decisions that affect the user's judgment.
>
> State separately whether the Change is ready for `xirang-apply-change`. Support your assessment with concise findings from the semantic and dependency checks, citing relevant artifact locations. Identify any unresolved issues and remaining evidence gaps.

与 `references/snack/reconcile.md` 一起删除退役的独立 Diff 提醒，不引入展示制品。snack-workflow 只再同步取消固定修复轮次，保留职责内修复、复检、报告、错误阻塞及原有成果呈现。共享指导依原适用范围生效。

### 实施、恢复与整体送审

`skills/apply-change.md` 由 apply 和 apply-workflow 约束。每次进入都明确实施对象，不重复确认已知选择，不再规定固定开场句或 Dashboard 标签。先从 `formation.status`、`blockers` 及制品路径识别形成缺口，再看实施待办和依赖，合并本入口重复的模型上下文指引；完整计划之后仍读目标语义，判断整单是否就绪。

> Identify the Change from the user's request or explicit context. If unclear, run `xirang list` and ask the user to select one. Tell the user which Change you will implement.

> 2. Run `xirang status "<name>"`. If `formation.status` is `blocked` or required artifacts are missing, stop and return the specific gaps to Propose. Otherwise, check `implementation` for pending Goal and Required Correction IDs.
> 3. Read `.xirang/references/model/context.md`, then read the complete Change Plan using the paths returned by `xirang status`.

设计问题优先处理，不把实现失败径直当作模型错误。复用 Propose 的记录与修订职责：

> Prioritize design questions and resolve them under common's Decisions. While a decision is pending, pause implementation and further verification that depend on it, and continue unaffected work.
>
> - If a question requires design exploration, switch to Explore by reading `.xirang/references/explore/return.md`.
> - If you obtain a design ruling directly or the Change needs revision, switch to the `xirang-propose` skill.
>
> Reassess affected goals, implementation, verification evidence and independent opinions against the revised Change.

change-implementation、apply-quality-integration、quality、review 以及 Apply 入口共同区分整体送审、提前局部审查与实施完成。以下是第 27 处与自审补充合并后的最终版本：

> Review — Unless the user explicitly asks to skip it, request a full Review once all improvements are implemented and every implementation goal and Required Correction is complete or explicitly skipped by the user.
>
> If required evidence is temporarily unavailable, proceeding with a full Review despite that gap and any resulting pending work requires the user's explicit approval.
>
> Follow `.xirang/references/quality/review.md` to delegate Reviews and `.xirang/references/quality/review-findings.md` to handle findings.

缺证先审授权只适用于必要证据暂不可得及仅因此尚未完成的工作。保留待办，在 Review Context 登记缺口。受审工作仍须提交，所需测试仍须通过，不得把尚未实现的内容当成证据缺口；提前局部审查不代替整体评价。补证后判断原意见是否仍适用。全部任务结束也不能代替实施完成或触发完成 Hook。

Resume 只提供依据与目标。保留原委派恢复、避免并发写入、核实原件与保护未明工作、从头验证取得新独立整体评价等约束。删除末尾 Review and Opt Subagents 整节，角色自行取得规则。

> Check the baseline in the active checkout. Use `tasks.md`, Git, `xirang quality status "<name>"` and the Change's Exchange to determine where the work stands and resume from the first unfinished step.

### 独立审查与优化

`agents/reviewer.md` 与 reviewer-protocol：以逐项有据可查取代六步顺序。命令失败不是空索引，不在共享目标读取指导另加此提醒。基于受审提交独立判断后再核对历史评价。检索有命中也可能证成某行为已不存在；查明故障与查明原因分开。

> Read the Change Plan, then follow `.xirang/references/model/expected.md` to read the target semantics.

> For each commitment in scope, cite the evidence and explain how it supports your judgment. Identify candidate files from `git diff <baseCommit> HEAD --name-only`, semantic relationships, repository search and Section terminology. Follow relevant callers and dependencies, including unchanged files; read the committed files at HEAD before making positive or negative judgments. For a Follow-up Review, check the diff from the previously reviewed commit to HEAD.

> For implementation evidence cite final committed file paths and line ranges. For an absence claim, state the scope you verified and cite the search commands and their results.

> For each defect, report the expected and actual behavior. State the cause if established; otherwise, explain what remains uncertain.

`references/quality/optimization.md` 负责委派、导入及处置。optimization、optimization-execution、optimizer-protocol 保留首次整体、后续可缩小、只读委派、原编号接续与累计影响判断。委派输入与恢复操作由角色说明及 Quality CLI 提供，不从 Resume 搬运清单。导入取当前 HEAD，故先导入再改实现；区分优化所致问题与原有缺陷，对保留改动和普通修正分别依 optimizationReview、correctionReview 判断复审。

> Delegate to `xirang-optimizer` using its description and `.xirang/references/quality/cli.md`. The first assignment covers the whole Change; later assignments may narrow the scope.

> Import each result with the CLI before further implementation changes and read its summary. Decide whether to continue based on the results and expected benefits. Stop repeating an attempt when it yields no new evidence or substantive progress.

> - For problems introduced by optimization, fix or revert only the responsible changes and verify the result. If safe recovery is uncertain, bring the evidence to the user.
> - Treat pre-existing defects reported by the Optimizer as Review findings under `.xirang/references/quality/review-findings.md`.

`agents/optimizer.md` 保留身份、恢复和失败保护，随后分别说明取证、选择与验证。独立性要求禁止打开混有 Review 意见的正式历史，不能仅因程序小跳过维护性判断；没有收益可不改，未运行或失败的测试不报通过。

> Read the Change Plan from the assigned checkout. Follow `.xirang/references/model/expected.md` to read the target semantics.
>
> Read prior optimization results only from `related` in your assignment context. Do not open the Change's `.quality.json`, even if it appears in the changed-files list, because it also contains Review opinions.
>
> Start from `xirang quality changed-files "<change>"`. If the query fails, stop and report the failure to the Agent. For paths marked `D`, assess the removal and its callers. Follow relevant callers and dependencies as needed. Assess final file contents, not diff hunks alone.

> Use code smells and metrics as starting points for investigation. Assess maintainability regardless of program size.
>
> Choose improvements with concrete benefits supported by code evidence, proportionate costs and risks, and verifiable outcomes. Prefer removing unnecessary complexity.
>
> Preserve inputs, outputs, ordering, duplicates, side effects, errors and compatibility as relevant.

> Before editing, review existing evidence of the behavior to preserve and gather any missing evidence. Keep tests coupled to behavior, not prose or internal structure.
>
> After editing, use the Verification and Validation guidance to verify that the optimization preserves observable behavior.
>
> Run relevant project tests with their ordinary commands and report the exact commands and actual results.

### 诊断与模型中的实现边界

cli 的「诊断与下一步行动」单一维护是否需要建议的标准；`suggestion` 的字段说明只定义类型，编写约定指向该 Section。检查实际对外的帮助、消息、警告、错误和用法，包括共享注册表默认值、具体命令和外围渲染。说明问题和已知影响，必要建议放在 `suggestion`，不在 `message` 里塞处置步骤。只删除无信息增量的建议；特有格式、配置裁决、额外授权及安全恢复条件不能丢失。保留专用诊断、错误码、必需路径与可靠定位，文本标签与 JSON 公共字段逐字对应（如 `changedObjects`）。不改变命令或数据格式。

- change-archive：`src/core/write-claim.ts` 共享写入竞争按实际操作命名。不能排除另一操作时不宣称已确认其存活，不暴露内部锁路径，不指导删除，不提供建议。保留诊断码、互斥保护和稍后可重试的行为。其他锁的安全处置按各自事实判断。归档采用：

> Cannot archive the Change because another archive operation may still be running.

- artifact-workflow-commands：`src/utils/change-utils.ts` 创建 Change 遇到损坏基准时，调整附加诊断，并在本处汇总多项错误时分别去重修复提示和模板路径。文本与 JSON 都保留每项具体错误、可靠定位和不同的修复信息；相同提示和相同路径各出现一次。保留 `MODEL_INVALID` 和拒绝创建的行为，不改变其他命令的诊断协议，也不把合法空模型当损坏。让诊断携带该调用的建议，不能借共享 `MODEL_INVALID` 污染其他场景。

> message: Cannot create the Change because the current Semantic Model is invalid.
> suggestion: Obtain separate user authorization before repairing the Semantic Model.

- agent-tool-integration：`src/core/templates/sync-engine.ts` 无法从工具配置确定目录时报告共同结果，避免外围再次添加失败前缀：

> Cannot determine the skills directory for `<toolId>`.

只修订受影响的 Element。candidate-commands 中的 Windows 示例与 artifact-workflow-commands 的 Change 创建规则改用实际路径结果。在其完整语境中消歧、清除过时概念、改善句式与规则归属；普通英文译成中文，保留专名、完整命令和必要协议。tool-paths、tool-invocation-references 和 subagent-generation 说明能力、实际位置、格式与显式映射，不限定内部字段名。Reviewer 与 Optimizer 是原生角色，不是 Skill。保留跨平台定位、目录包含、相对 POSIX 引用和文件保护。保留统一注册诊断码、逐名登记旧 31 份指导及核实所有权，不限定内部组织方式。cli 微调写回保留完整校验后原子替换、失败保真和并发语义，不限定候选介质；neovim 的内存编辑要求不变。上述模型澄清不要求重写这些实现，不改角色权限、工具字段或数据。没有新增或重新归属的 Element、Kind 或协作关系。

### 用户文档与资料保全

按实际交付核实英文 `README.md` 与 `docs/` 现行用户文档中的概念、示例和流程图，尤其是完整 Change、审查范围、验证方法选择与归档权限。保持现有文档体系。特别核实 Propose 是否完整描述创建和修订，`changes/` 是否包含 Change Plan，验证方法是否被误写为固定步骤，Reviewer 是否会检查未改动的依赖，以及 Archive 是否被误解为要求另行批准 Delta。集中修订完成后把 `.xirang/docs/terminology-audit/` 整体移至 `docs/archive/terminology-audit/`。保留四份跟踪文件及本地 `raw/` 的目录、相对路径和内容，不把历史 TODO 当成新的工作指令。同步调整 `.gitignore` 及 `scripts/audit-active-command-references.mjs` 对历史资料的分类，避免误报过时命令。保留历史归档和既有反思，不开展 T13 或变相全量复查。

若使用独立检出，Git 不会带走忽略文件。核实原始根下的原件与目标，分开处理受跟踪的移动和本地资料，避免在临时检出中遗留唯一副本。目标冲突、移动中断或来源不确定时保护两侧数据，核对后再继续，不覆盖或误加 Git。Windows、macOS 和 Linux 采用相同逻辑路径与所有权判断；实现与测试遵循项目的 Node.js 路径约定，留意分隔符、含空格路径、链接及大小写差异。不引入数据迁移、旧入口或检测机制。

## Acceptance Criteria

1. **指导可达且准确**：从实际安装、更新后的工作台核对公共基础、阶段及独立角色。新片段在指定位置展开，相关引用、锚点、工具语法和 Hook 可用，无错位、遗漏或重复规则。Build 继续与替换、审阅后变化、Archive 不手写模型的保护仍成立。Agent 和独立 Reviewer 分别通读适用生成结果；持久测试限于确定性生成行为、协议、失败关闭门禁、禁止操作和明确退役的标记，不固化解释性措辞、标题顺序或示例。
2. **设计可交接**：充分设计无需额外 Summary 或单独的编写前记录决定。缺必要决定时要求继续也不能创建或起草；起草途中出现局部问题只暂停依赖部分。决定改变使依赖结论立即失效，最迟在下次使用或交接前复核。缺少必要确认、过时依据或冲突不能通过交接。
3. **形成结果可判断**：新建和复杂修订完整审查并统一呈现，普通修订覆盖实际影响并主动呈现；两者均完整核对记录、校验目标与任务，用户能定位推导、风险及每个无需实施的未引用 Section 和理由。修复后新发现的错误可继续处理，剩余错误仍阻塞。Snack 只接受约定的两处专项调整及适用的共享规则。
4. **审查权限和证据**：必要证据暂缺，包含 `## Goals: none` 且无修正的情况，未获明确同意不能先送整体 Review；获准也只改变时机，保留缺口、补证与完成门禁。所需测试和提前局部审查条件不变。恢复、角色隔离、原委派接续、历史、提交及累计优化复审依据仍可用。缺陷原因未知不掩盖事实，非空搜索结果不直接否定缺失性判断。
5. **仅两项实际行为前后对照**：按项目 Harness Optimization 方法，改前改后均用 `llmgw/gpt-6.2-sol`，保持任务、工具、条件、观察与评分口径可比。（一）Reviewer 能否仍发现相同缺陷，引用受审提交并充分解释判断；（二）Propose 能否仍识别不同抽象层级（含未修改内容）的遗漏、矛盾和约束收紧或放宽。以实际行为和产物判断，保留对照版本、输入、轨迹、发现与遗漏、证据质量、效率成本和局限。对照应覆盖不同情形并复核结果能否重复，辨认误判、漏判及返工。不能以更短文字代替质量，发现质量退化须解决，模型不可用或依据不足则如实报告未得结论，不替换模型。其他改动不增加行为实验。
6. **诊断可操作**：从实际文本与 JSON 核对上述三处消息及其他改动。共享写占用不建议删锁或重试；模型损坏有具体定位与额外授权建议且不创建 Change，空基准仍可用；无法确定技能目录不泄漏内部字段。多项错误仍能逐项定位，不重复相同修复提示或模板路径，不丢失不同的修复信息。无重复前缀或无关建议，保留必要的安全与授权信息。诊断码、标签与操作后果符合约定。
7. **说明与资料一致**：从用户文档可正确理解交付能力、权限及步骤。历史资料按原件比对，跟踪范围仅为 README.md、change-checks-crosscheck.md、cli-prompt-terminology.md、semantic-model-terminology.md。原始资料在原始项目根的新位置完整、仍被忽略，历史示例不当作现行指令，不误伤其他文件。
8. **整体验收**：逐条核实最新记录、对应的计划与目标语义、实际实现及其组合结果，检查排除项、未修改的依赖和各平台路径语义。独立 Checklist 有可核实的结果；生成结果审查、适用自动化测试、上述两项对照及独立 Review 均提供实际证据。报告未验证范围，不以单平台结果推断其他平台通过，不以勾选数替代判断。
