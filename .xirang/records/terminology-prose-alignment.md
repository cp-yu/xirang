---
entity: decision-record
change: terminology-prose-alignment
semanticModelFingerprint: d55540541447a6742cbefb95d562eb2b20544b41c9f3918439563a905766c1a3
---
schemaVersion: 4
context: change
relatedIdentities:
  - project.root
  - authoring-conventions
  - archive-role
  - archive
  - semantic-model-build
  - candidate-commands
  - tasks-document
  - decision-record-mechanism
  - decision-record
  - explore-role
  - explore
  - design-exploration
  - propose
  - intent-first-path
  - propose-role
  - propose-workflow
  - skill-generation
  - apply-workflow
  - apply
  - review
  - references-home
  - apply-quality-integration
  - optimization-execution
  - optimization
  - reviewer-protocol
  - optimizer-protocol
  - optimizer-smells
  - snack-workflow
  - post-propose-validation
  - cli
  - change-archive
  - artifact-workflow-commands
  - agent-tool-integration
  - subagent-generation
  - tool-paths
  - tool-invocation-references
  - change-implementation
  - quality
entries:
  - identity: combined-prose-revision
    nature: normative
    decision: accepted
    content: |
      用户选择 A：Semantic Model 正文的 T7 至 T11 全部随 Change 动态修订，不单独发起全模型正文修订 Change，也不先批量替换基础用词或格式。每次 Change 涉及某个 Element 时，对该 Element 整体按既定标准核对并按需修订：区分一词多义（T7）、处理 OpenSpec 遗留概念的剩余表述（T8）、与用户讨论具体实现描述（T9）、统一术语与格式（T10）、改善表达和内容组织（T11）。T10 包括 SHALL、MUST、固定套话、中英混排及命令写法；结合原意改写，保留约束强度。T8 已交付的功能、命名及制品管理调整不属于正文存量。
  - identity: revisit-implementation-details-on-change
    nature: normative
    decision: accepted
    content: |
      用户明确：“Change 涉及相应Element，如果涉及到描述了具体的实现，先与用户讨论相关描述应当保留、改写还是移除，再按确认结果更新。”以 Change 涉及的 Element 为检查范围，不要求 Change 本身修改该实现。已有的具体实现描述不集中清理，也不借润色或结构调整擅自删减其约束。此项持续协作指导写入息壤项目 `.xirang/config.yaml` 的 context。
  - identity: incremental-element-revision
    nature: normative
    decision: accepted
    content: |
      用户选择 B+C 的修订深度，要求“动态更新，不批量完成”。后续 Change 涉及某个 Element 时，按需要同时改善表达质量和内容组织：可以改写句子、调整语序、拆分长句、合并重复表述、消除歧义，也可以重新划分 Section、合并或拆分规则、调整内容归属、重新组织示例。保留仍适用的语义承诺，具体实现描述按用户裁决处理。表达和结构整理不作为全模型批量任务。
  - identity: targeted-non-model-revision
    nature: normative
    decision: accepted
    content: |
      用户选择集中修订，并确认“合并成为一个即可”。将现行的 Agent 与 Subagent 提示词（guidance/）、CLI 对外文本、用户文档（docs/ 及根目录 README.md）的修订和最后的 T14 调研资料归档作为同一个 Change 交付，不按文本类型分成三个 Change。核对并处理已有术语治理后仍遗留的用词、格式及表达质量问题，包括提示词中的大写强调词、CLI 对外文本中不恰当的内部实现细节、用户文档中与现行概念不一致的表述。集中修订的范围不扩展到 Semantic Model 正文；模型仍按涉及的 Element 随 Change 动态更新。
  - identity: repeat-terminology-audit
    nature: normative
    decision: excluded
    content: |
      用户明确：“不用复查了。”取消 T13 专项复查，不在正文修订后重新分片审计或对比发现数量，也不把面向提示词、CLI 和用户文档的全量复查转为集中修订的额外验收任务。各 Change 正常的验证与独立 Review 不受影响。T14 不再以完成 T13 为前提。
  - identity: retain-terminology-audit
    nature: normative
    decision: accepted
    content: |
      T14 采用保留归档。用户提出：“我感觉可以保留， 放到 docs/archive/ 中。”在提示词、CLI 对外文本和用户文档集中修订完成后，将整个术语调研目录归档至仓库根目录下的 `docs/archive/terminology-audit/`，作为历史资料，不参与现行正文修订。用户选择 B：完整保留目录结构与资料，维持既有 Git 跟踪范围。README.md、change-checks-crosscheck.md、cli-prompt-terminology.md、semantic-model-terminology.md 继续由 Git 跟踪；raw/ 下的原始报告及中间结果随目录一起移动，仅在本地保留，新位置继续由 .gitignore 排除，不删除或加入 Git。
  - identity: remove-archive-authoring-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认删除 guidance/skills/archive-change.md 中整段：“For workflow-managed writes, read the resolved file definition before its instruction and template, and MUST NOT copy definitions, config projections, or reasoning into artifacts.” Archive 核实交付条件、调用 CLI 原样归档已有制品并按回执处理后续操作，不负责编写这些制品，因此无需在此入口引入制品编写步骤。此决定仅针对 Archive 入口，不改变实际编写制品的阶段所需的指导。
  - identity: reuse-common-for-build-decision
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/skills/build.md 的活动 Candidate 选择步骤精简为：
      If a Candidate is active, use `xirang candidate status --inventory` when inventory is needed and present its `baseline` and `completeness`. Ask the user whether to continue it or discard it and start a new one.
      保留状态呈现与用户选择，不重复等待或禁止擅自处理的通用要求。Common 负责授权规则，Build 第 5 步负责初始化条件。继续已有 Candidate 时保留原件并跳过初始化；替换仍需用户明确授权。
  - identity: stage-specific-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认本次提示词修订原则：Common 已经明确的通用要求，阶段指导只补充该阶段特有的要求。精简时核对该入口确实能取得 Common 的适用规则，并保留阶段特有的判断、条件和动作。
  - identity: concise-build-promotion
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/build/promotion.md 第 14 步中说明提升效果的段落精简为：
      Promotion replaces the three Semantic Model partitions in `.xirang/model/` with the Candidate as a whole. The previous Semantic Model is preserved in Build history.
      整体替换已涵盖未纳入 Candidate 的内容，不再重复解释缺失单元及已退役的 Kind 字段。用户进一步要求删除末句 “Treat multiple review rounds and repeated checks as the expected flow.”。保留前文针对变动和校验失败的具体复审及重新确认条件。
  - identity: concise-semantic-delta-marker
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/artifacts/semantic-delta.md 中关于模板和空变更标记的段落改为：
      Use the template as a format reference for each unit. If no Semantic Delta is required, create only `.delta-noop`; otherwise remove the marker if present.
      直接说明模板用途和标记的创建、清理条件。模型应用和归档保留标记的行为由 CLI 与 Archive 负责，不在编写指导中重复，实际行为保持不变。
  - identity: tasks-contract-coverage
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/artifacts/tasks.md 的 Contract 引用覆盖要求改为：
      Use `Contract:` references in non-skipped goals to cover:

      - Every ADDED, MODIFIED or REMOVED Delta Section that requires implementation.
      - At least one Section of each removed Element in the current Semantic Model, if the Element has a Contract and its removal requires implementation.

      将引用类型与未跳过目标这一共同条件前置，分列两种覆盖要求。保持原有适用条件、覆盖范围与引用协议。
  - identity: reuse-record-decision-guidance
    nature: normative
    decision: accepted
    content: |
      用户认可精简 guidance/references/records/use.md 的交接决策指导。复用 Common 的决策分层与共享写入规则，不在此重复通用决策、默认值记录条件或要求每次写入后复核。该段采用：
      Apply common's decision tiers to the findings. Record the resulting decisions following `.xirang/references/records/write.md`. Unresolved conflicts or target-affecting pending decisions still block handoff.
  - identity: recheck-affected-conclusions
    nature: normative
    decision: accepted
    content: |
      用户选择 B，按需复核，确认 guidance/references/records/write.md 中相关规则采用：
      A changed decision invalidates conclusions that depend on it. Recheck them before relying on them or handing them off.
      决定发生变化时，依赖旧决定而受影响的设计、Summary 和其他判断立即失效。下一次依据这些结论作判断前须按最新决定重新核实；在交接前须完成对影响本次交接的结论的复核。以两者中较早者为准，不因每次写入记录就立即重复检查，无关结论继续沿用。删除 guidance/references/records/use.md 交接决策段重复的 “recheck affected conclusions”，统一相关指导的复核时机。记录写入、处理冲突及交接前核对记录完整性的要求不变。
  - identity: explore-reassess-failed-approach
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/skills/explore.md 设计讨论第 5 步的方案失败处理改为：
      When an approach fails, reassess it and its assumptions before questioning the user's intent or the feasibility of the goal.
      先审视方案及其假设，不把方案失败直接归因于误解意图或目标不可行。删除每次修订后立即复核依赖决定的要求，沿用按需复核原则。
  - identity: remove-record-handoff-paragraph
    nature: normative
    decision: accepted
    content: |
      用户决定删除 guidance/references/records/use.md 第 41 行整段（从 “When record-backed, the Summary MUST carry” 到 “returning to Explore.”），不采用精简替换版。用户依据实践指出：“Propose 严重依赖于 Explore 的上下文。那么既然知道 Explore 的上下文，这里的内容就不需要了”。本次决定针对共享记录指导中的该段。
  - identity: summary-without-record-filename
    nature: normative
    decision: accepted
    content: |
      用户确认取消 Design Summary 必须携带 Decision Record 文件名的要求。同步调整 explore-role、explore、design-exploration 中相应承诺和示例；这是已确认的局部语义变化，不扩展为模型正文批量修订。Propose 继续主动发现、选择和核对适用记录，不依赖 Summary 提供文件名。Summary 仍仅在会话中呈现，不复制记录全文、不携带内容指纹、不另建永久决策台账。删除重复的提示不改变这些约束。
      guidance/references/explore/summary.md 中第 9 行和第 11 行采用：
      - Pass the **Record decision and handoff gate** in the Decision Record protocol.

      Present the Design Summary in the conversation only. Explain the problem, the value of the proposed scope and the trade-offs behind it. Preserve confirmed decisions and their scope, behavior, rationale, conditions, numbers, exceptions, timing and acceptance outcomes, with applicable architecture, technology, acceptance criteria and risks. Distinguish user confirmations, Agent derivations, recommendations, unresolved items and user-approved exclusions.
  - identity: consolidate-summary-self-review
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/explore/summary.md 第 7 行的自审指导合并为：
      Resolve contradictions, scope ambiguities and open questions affecting the target. Where the confirmed design determines the answer, correct the wording or reasoning directly; otherwise, apply common's decision tiers. Excluding or deferring in-scope behavior requires user agreement.
      在呈现 Design Summary 前，按已确认设计能否确定答案区分直接修正和按 Common 决策分层处理。保留排除或延期范围内行为须经用户同意的要求，不再重复解释决策分层或逐项重述就绪条件。
  - identity: explore-summary-handoff
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/explore/summary.md 的末段精简为：
      If the user requests changes, revisit the affected parts of the design. If the user asks to form a complete Change, hand off to the `xirang-propose` skill.
      依赖结论按需复核，Explore 的职责边界由入口指导说明，Decision Record 与实验写入由相应协议规定，不在交接时重复。用户明确：“禁止git提交不需要存在了。”取消 Explore 特有的 Git 提交禁令，不将其移入 Explore 入口或其他指导。此决定本身不要求自动提交，不改变通用授权和其他阶段职责。
  - identity: explore-clarify-material-gaps
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/skills/explore.md 中设计讨论第 2 步的澄清指导精简为：
      Use common's decision tiers to resolve gaps that could affect the problem definition, choice of approach or criteria for success. Resolve terminology before dependent choices.
      按问题、方案和成功标准的实际信息缺口推进澄清，先解决相关术语分歧。提问和等待裁决的通用要求由 Common 统一提供，不再重复解释或反向说明固定问卷。
  - identity: explore-return-decisions
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/explore/return.md 中从 Propose 或 Apply 返回 Explore 的决策指导改为：
      Use common’s decision tiers. When the evidence or design changes, reassess the value and scope of the Change and identify which decisions are affected.
      两个入口都加载 Common，不重复方案比较、推荐理由与逐个提问的通用要求。证据或设计发生变化时评估 Change 的价值和范围、识别受影响的决定，依赖结论按需复核。
  - identity: explore-return-scope
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/explore/return.md 开头的范围说明精简为：
      When returning to Explore from Propose or Apply, focus on the design question and its consequences. Reuse established decisions and applicable evidence. Expand the investigation as needed. Once the question and its affected decisions are resolved, continue the authorized work without a separate checklist or Design Summary.
      聚焦实际问题与影响，复用适用依据并按需扩大调查范围。保留返回探索区别于独立 Explore 的交接条件与无需另建清单或 Design Summary 的安排，不重复描述遵循下方规则或重新启动完整流程。
  - identity: propose-record-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/skills/propose.md 的 Confirmed design inputs 正文改为：
      Follow the Decision Record guidance:

      - At entry: `.xirang/references/records/use.md`
      - When selecting or binding a record: `.xirang/references/records/compile.md`
      - Before writing or revising a record: `.xirang/references/records/write.md`

      A record is formation evidence, not a complete Delta.

      按执行时机列出适用的参考指导，不重复概括或单独强调 use.md 的章节。保留 Decision Record 与 Semantic Delta 的职责区别。
  - identity: propose-stage-handoff
    nature: normative
    decision: accepted
    content: |
      用户确认合并 guidance/skills/propose.md 中 Decision gap 与 Stage handoff 的决策处理指导。Faithful drafting 末段保留：
      Correct errors in wording or reasoning directly. Apply each user decision within its confirmed scope.

      删除单独的 Decision gap 条目及指向它的中转句。用户在整体审阅时确认将“未决时不编写依赖内容”的要求集中到 Readiness boundary，从 Stage handoff 删除重复句。保留其他指导引用的章节锚点，改为：
      ## Stage handoff

      - If the options and consequences are clear, ask the user to decide directly.
      - If the question requires design exploration, switch to Explore by reading `.xirang/references/explore/return.md`.

      Resume Propose once the question is resolved.
  - identity: propose-discover-and-check-records
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/skills/propose.md 第 84 行最终采用：
      Run `xirang record list`. Check the complete, current contents of each applicable record against the current context. Resolve conflicts and pending decisions affecting the target before proceeding.
      用户在此前确认的措辞上明确删除 “and any Design Summary”。保留主动发现记录和核对适用依据的职责。已有 Design Summary 可作为当前上下文的一部分，不单列为额外输入或前置条件。
  - identity: propose-undeclared-record-decision
    nature: normative
    decision: excluded
    content: |
      用户同意删除 “If the record decision is missing, establish it before compiling.”，并同步取消 Semantic Model 中要求 Propose 在编写前单独取得记录决策的规定。Propose 判断的是设计依据是否充分，Decision Record 是保存设计依据的机制之一。保留共享协议规定的记录创建、维护、豁免和交接前完整性检查；不把缺少记录当作自动豁免。
  - identity: propose-requires-design-basis
    nature: normative
    decision: accepted
    content: |
      用户选择 B：Propose 依赖充分的设计依据，不以先执行 Explore 为前提。保留独立入口；已有对话中的确认、用户提供的完整设计文档等都可成为设计依据，不要求为了进入 Propose 重走 Explore 或补一份 Design Summary。Propose 核对适用的设计依据，将明确的设计形成或修订为完整的 Change；选项及后果清楚的局部裁决可直接询问用户。只有初步想法、需求或方案仍需深入探索时，由 Explore 解决相应设计问题，不在 Propose 内重复一套完整的设计探索流程。
  - identity: propose-design-readiness
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/skills/propose.md 的整体组织。Readiness boundary 规定何时开始和暂停，Confirmed design inputs 指向记录指导，Documentation and gap handling 说明忠实编写与缺口处理，Stage handoff 说明直接裁决与返回探索，Target semantics 指向目标语义查询，Flow 组织推进顺序。Flow 先确定暂用标识，再取得项目证据与设计依据；保留模型查询、实现取证、记录发现与核对，以及创建、选择、更新和绑定的规则。相关主体措辞：
      1. Resolve a provisional kebab-case Change ID.
      2. Gather the relevant project evidence and design inputs.
         - Run `xirang list` and inspect relevant existing Change artifacts.
         - Run `xirang record list`. Check the complete, current contents of each applicable record against the current context. Resolve conflicts and pending decisions affecting the target before proceeding.
         - Establish the baseline through the shared context and the model query result.
      3. Assess semantic readiness.
         - Assess whether the available design inputs sufficiently establish the problem, intended outcome, constraints, scope, approach and acceptance criteria for a coherent Change.
         - For an existing Change, consider its artifacts alongside the user's current input, the current Semantic Model and relevant implementation evidence.
         - Identify unresolved decisions affecting the Semantic Delta, including Element Definitions, Contracts and model structure.
         - If the design is not ready, explain what is missing and follow Stage handoff.
         - Keep the readiness assessment in the conversation only.
      4. Resolve the Change identity once the design is ready.

      根据设计依据是否充分、是否构成一个完整 Change 作判断。同步调整 Semantic Model 中要求优先复用 Design Summary 和专门报告正在复用的规则，保留对仍适用的确认和证据的复用。就绪判断及缺口只留在对话中，不再有 override 路径。
  - identity: propose-readiness-override
    nature: normative
    decision: excluded
    content: |
      用户同意取消 Propose 独立的就绪判断 override 机制。用户明确要求继续不再构成绕过设计就绪判断的特殊路径。按已确认的 Stage handoff 处理未决事项，不以授权继续代替缺失的设计决定。需同步梳理新建 Change 和修订既有 Change 的条件，避免仅删去 override 字样而保留同等的隐式例外。
  - identity: propose-readiness-and-drafting-boundary
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/skills/propose.md 的 Readiness boundary 集中规定开始编写与局部暂停的条件，其他章节不再重复该限制。主体措辞：
      Begin drafting or revising Change artifacts only when the design is ready. Until then, investigate the problem, discuss unresolved questions and maintain Decision Records as needed.

      If a new decision arises during drafting, pause only the work that depends on it and continue unaffected work.

      开始编写前，设计依据尚不充分时，Propose 可以继续调查、讨论、按共享协议维护 Decision Record，但不创建新 Change，也不开始编写或修订 Change 制品。设计就绪后方可创建或开始编写。已经进入编写阶段才发现新的局部决策缺口时，只暂停依赖该决策的内容，其他工作可继续；按 Stage handoff 处理缺口，再继续受影响的部分。不以局部未决事项为由把未确定的内容写成已确定的方案。
  - identity: retire-propose-progress-whitelist
    nature: normative
    decision: accepted
    content: |
      用户同意取消 Propose 固定的进度报告节点限制。删除 guidance/skills/propose.md 第 1 步的 “Report status only at readiness, blocker, and final-summary points; do not emit per-artifact progress updates.”，不另设四节点白名单。同步调整 propose-workflow 中按固定节点限制流程状态输出的承诺。保留各处依职责向用户说明设计缺口、阻塞、草稿审阅所需信息及最终结果的要求。原限制是为消除首次预告和逐制品播报带来的噪声；若需通用的进度信息筛选指导，放在 Common 统一表达，不散布到各阶段。
  - identity: common-progress-value
    nature: normative
    decision: accepted
    content: |
      用户确认在 guidance/skills/common.md 的 Continuing and stopping 中，在 “Report progress alongside your next action” 前加入：
      Limit progress updates to new information that helps the user understand the work or make a decision.
      各阶段根据新增信息对用户理解工作或作出决定的价值筛选进度，不限定报告节点或频率。保留与下一步行动同时报告、何时结束回合的现有规则及各阶段必要的信息披露要求。
  - identity: apply-announce-selected-change
    nature: normative
    decision: accepted
    content: |
      用户确认保留每次进入 Apply 时告知实际实施对象的要求，即使用户已经指定 Change 或从同一 Change 的 Propose 进入 Apply，也要说明当前实施哪个 Change。此项用于核对实施对象，不是可省略的普通进度播报，也不要求对已经明确的选择重复请示。guidance/skills/apply-change.md 的 Preparation 第 1 步采用：
      Identify the Change from the user's request or explicit context. If unclear, run `xirang list` and ask the user to select one. Tell the user which Change you will implement.
  - identity: retire-apply-dashboard-label
    nature: normative
    decision: accepted
    content: |
      用户确认删除 guidance/skills/apply-change.md 的 Preparation 第 2 步中已退役的 Dashboard 标签要求。保留：
      Run `xirang status "<name>"`. Check `formation.status` and `blockers`, then `implementation` for pending Goal and Required Correction IDs.
      同步删除 apply-workflow 的“准备与恢复”和“Key Examples”中关于 Dashboard 的 “Tasks Done” 与 “Completed Changes” 标签要求。Dashboard 已退役，但任务进度不等于实施完成；保留所有任务已完成而整体审查尚未返回时不能宣告实施完成的约束及示例，完成判断继续遵循 apply/output.md。
  - identity: apply-preparation-order
    nature: normative
    decision: accepted
    content: |
      用户确认调整 guidance/skills/apply-change.md 中 Preparation 的顺序，接续已删除的 Dashboard 标签要求，原第 2 至 4 步合并为：
      2. Run `xirang status "<name>"`. If `formation.status` is `blocked` or required artifacts are missing, stop and return the specific gaps to Propose. Otherwise, check `implementation` for pending Goal and Required Correction IDs.
      3. Read `.xirang/references/model/context.md`, then read the complete Change Plan using the paths returned by `xirang status`.
      先判断形成状态和必要制品，再读取实施进度和共享模型指导；合并本入口重复的模型上下文读取要求，按状态返回的路径读取完整 Change Plan。后续读取 Expected Semantic Model 并判断整个 Change 是否就绪的要求保持不变。
  - identity: apply-design-questions
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/skills/apply-change.md 中 Design questions throughout Apply 的精简版，并明确删去 “Propose records the ruling and determines what to revise.” 和 “Resume Apply once the whole Change is ready for implementation.” 两句。最终段落：
      Prioritize design questions and resolve them under common's Decisions. While a decision is pending, pause implementation and further verification that depend on it, and continue unaffected work.

      - If a question requires design exploration, switch to Explore by reading `.xirang/references/explore/return.md`.
      - If you obtain a design ruling directly or the Change needs revision, switch to the `xirang-propose` skill.

      Reassess affected goals, implementation, verification evidence and independent opinions against the revised Change.

      此处聚焦 Apply 对设计问题的分流和修订后的影响判断。Propose 的记录和修订职责、Apply 开始或恢复前的整体就绪判断分别由对应指导承担，不在此重复。
  - identity: apply-full-review-entry
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/skills/apply-change.md 的 Flow Outline 第 4 步采用：
      Review — Unless the user explicitly asks to skip it, request a full Review once all improvements are implemented and every implementation goal and Required Correction is complete or explicitly skipped by the user.

      Follow `.xirang/references/quality/review.md` to delegate Reviews and `.xirang/references/quality/review-findings.md` to handle findings.

      证据缺口的登记由 quality/review.md 统一规定，删除本段重复的登记说明。用户明确要求先审后补时的处理见用户裁决，不在此另设固定提问步骤。
  - identity: apply-review-unavailable-evidence
    nature: normative
    decision: excluded
    content: |
      用户取消把“仅因暂时缺少必要验证证据而待办”列为 Agent 可自行发起整体 Review 的条件。用户原话：“这个应该删除因为实际上这个地方应该是询问用户的。 agent会知道什么时候询问用户。”由 Agent 根据情境判断何时请用户裁决，不在此另设固定提问步骤。同步处理模型中允许 Agent 据此自行先审的规定与示例。缺证本身不等于用户同意跳过、验证通过或实施完成。
  - identity: user-authorized-review-before-evidence
    nature: normative
    decision: accepted
    content: |
      用户确认：必要验证证据暂不可得时，只有用户明确同意“先审查，证据后面再补”，Agent 才可在相关工作仍因缺证待办时发起整体 Review。用户决定改变的是审查时机，不表示跳过该项工作或免除取证。保留待办，在 Review Context 登记缺口；补齐必要证据前仍不能认定实施完成。同步调整 apply、apply-workflow 和 review 的相关约束及示例，区分用户授权先审与 Agent 自行送审。其他送审条件和不受影响的独立检查不变。
  - identity: apply-resume-from-evidence
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/skills/apply-change.md 的 Resume 全段采用：
      Check the baseline in the active checkout. Use `tasks.md`, Git, `xirang quality status "<name>"` and the Change's Exchange to determine where the work stands and resume from the first unfinished step.
      入口提供核对基线的前提、恢复所需的依据和目标。如何核对历史、复用已有工作、处理未导入结果或资料缺失，由运行时 Agent 结合现场判断。保留息壤特有的委派协议与安全边界，例如接续原优化委派沿用同一编号、避免并发写入。按职责由对应的 Quality 指导提供必要约束，不在 Resume 枚举各种情形的操作。精简入口不取消用户明确要求从头验证时保留历史并重新取得独立整体 Review 的语义。
  - identity: runtime-execution-strategy
    nature: normative
    decision: accepted
    content: |
      用户确认本次及后续 Change 的提示词编写原则：向执行者提供作出判断所需的知识与约束，把具体执行策略留给运行时的 Agent 或 Subagent。只规定为满足约束所必需的步骤与顺序，保留无法仅靠常识推导的项目协议和安全边界。用户要求将这一长期原则写入项目配置；在本项目 `.xirang/config.yaml` 的 `context` 现有提示词编写指导中扩充“自主选择工程方法”的范围，适用于各阶段，不在生成给其他项目的提示词中重复本项目的编写约定。
  - identity: repeat-optimization-recovery-rules
    nature: normative
    decision: excluded
    content: |
      针对 guidance/references/quality/optimization.md 的拟稿，用户指出：“这两个实际上不能提供信息增量。”不在优化委派段再说明新委派创建上下文、恢复时沿用原委派，也不从 Apply 的 Resume 搬入尚未交付、原写入者已停止、现场可安全接续的条件清单。执行者从角色描述及 Quality CLI 取得协议，结合现场判断能否接续。排除的是重复指导，不是取消原委派协议或允许并发写入。
  - identity: optimization-delegation-scope
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/quality/optimization.md 中的优化委派段精简，并在讨论下一段时同意将后续委派的范围并入此处。最终段落：
      Delegate to `xirang-optimizer` using its description and `.xirang/references/quality/cli.md`. The first assignment covers the whole Change; later assignments may narrow the scope.
      保留委派入口，集中说明首次委派覆盖整个 Change、后续委派可缩小范围。Agent 从角色描述获得委派输入与恢复要求，从 Quality CLI 指导获得命令、输入格式和只读模式，Optimizer 的具体工作由其自身指导规定。不把 Apply 的 Resume 删去的细节搬来。Apply 仍负责判断从哪里继续，相关模型对指导位置的描述应与本项和精简后的 Resume 一致。
  - identity: optimization-results-and-continuation
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/quality/optimization.md 的结果处置段采用：
      Import each result with the CLI before further implementation changes and read its summary. Decide whether to continue based on the results and expected benefits. Stop repeating an attempt when it yields no new evidence or substantive progress.
      CLI 导入时取当前 HEAD 记录优化结果，因此保留继续修改实施内容前导入每次结果的要求。Agent 依据实际结果和预期收益判断后续投入，保留没有新证据或实质进展时停止重复尝试的约束。是否续用同一位 Optimizer 由运行时 Agent 判断，不列举人选。
  - identity: optimization-defect-routing
    nature: normative
    decision: accepted
    content: |
      用户确认按问题来源精简 guidance/references/quality/optimization.md 中的问题处理段：
      - For problems introduced by optimization, fix or revert only the responsible changes and verify the result. If safe recovery is uncertain, bring the evidence to the user.
      - Treat pre-existing defects reported by the Optimizer as Review findings under `.xirang/references/quality/review-findings.md`.

      优化引入的问题只修复或撤销造成问题的改动，保留其他可靠工作并验证恢复结果；不能确认安全恢复时向用户说明证据。优化前已有的缺陷按普通 Review 发现处理。保留优化后复审与普通修正复审分别适用 optimizationReview 和 correctionReview 的区别。具体如何定位故障、调查原因由运行时 Agent 判断。
  - identity: remove-apply-subagent-section
    nature: normative
    decision: accepted
    content: |
      用户确认删除 guidance/skills/apply-change.md 末尾的 “## Review and Opt Subagents” 标题和整段 “`xirang-reviewer` and `xirang-optimizer` each carry their own protocol and obtain the Change, target semantics, evidence and rules they need.”，不另写替代说明。Apply 入口以已确认的 Resume 结束。Common 已说明 Subagent 自取规则，委派时所需的角色和输入由 Review 与 Optimization 专项指导和角色描述提供；Reviewer 和 Optimizer 仍独立取得 Change、目标语义、证据和各自规则。同步调整 skill-generation 中要求在 Apply 入口正文保留委派角色定位的表格和说明，不改变独立工作的职责。
  - identity: reviewer-evidence-over-fixed-sequence
    nature: normative
    decision: accepted
    content: |
      用户确认取消每项承诺都必须按 Locate → Read → Analyze → Cite → Judge → Explain 固定顺序审查的规定。guidance/agents/reviewer.md 的对应段落采用：
      For each commitment in scope, cite the evidence and explain how it supports your judgment. Identify candidate files from `git diff <baseCommit> HEAD --name-only`, semantic relationships, repository search and Section terminology. Follow relevant callers and dependencies, including unchanged files; read the committed files at HEAD before making positive or negative judgments. For a Follow-up Review, check the diff from the previously reviewed commit to HEAD.

      将 reviewer-protocol 的“6 步验证协议”调整为“审查取证与判断”。保留原协议防止仅凭文件名、搜索命中或差异片段作出判断的目的。每项承诺仍需依据实际受审提交取证、引用依据并解释判断，保留相关依赖和未修改入口的核查、复审差异及对照历史评价的时机等要求。具体调查分析方法由 Reviewer 根据现场决定，不再固定六步顺序。
  - identity: reviewer-absence-evidence
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 中关于缺失性判断的段落采用：
      For implementation evidence cite final committed file paths and line ranges. For an absence claim, state the scope you verified and cite the search commands and their results.

      同步调整 reviewer-protocol 中“缺失性判断给出检索命令与空结果”的要求。Reviewer 须说明实际核实的范围，引用检索命令及实际结果，解释证据如何支持该范围内的判断，不再将零命中作为必要条件或充分证据。例如上次退役后安装代码使用 `XirangCompletion.ps1`，保护其他工具文件的测试仍有意使用 `OPSXCompletion.ps1`；这项命中并不说明旧安装行为仍存在。保留对最终提交中文件路径及行范围的引用要求。
  - identity: reviewer-defect-cause
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 中缺陷原因的报告要求采用：
      For each defect, report the expected and actual behavior. State the cause if established; otherwise, explain what remains uncertain.

      区分故障是否成立与原因是否查明。即使原因尚未查明，也要报告已证实的故障及其预期和实际行为；原因已经证实则说明原因，否则说明仍不确定之处。保留根因与影响分析要求，诊断时如何区分已证实的原因与假设由 debugging/diagnosis.md 指导。
  - identity: reviewer-expected-entry
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/reviewer.md 的 Independent evidence review 首段只保留：
      Read the Change Plan, then follow `.xirang/references/model/expected.md` to read the target semantics.

      删除 “only an index with no entries means the Change has no Semantic Delta.”，不将这句话或解释命令成功与空索引的替代句移入 guidance/references/model/expected.md；该共享指导保持原样。Reviewer 仍先读完整 Change Plan，再按共享指导读取改动索引和受托范围内的目标语义。CLI 已区分没有改动条目与命令失败；能从工具输出和已有知识直接推导的判断不再重复写成提示词。保留原判定含义，提示词使用英文。
  - identity: optimizer-history-and-changed-files
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/optimizer.md 中 Authority and evidence 的后半部分采用：
      Read the Change Plan from the assigned checkout. Follow `.xirang/references/model/expected.md` to read the target semantics.

      Read prior optimization results only from `related` in your assignment context. Do not open the Change's `.quality.json`, even if it appears in the changed-files list, because it also contains Review opinions.

      Start from `xirang quality changed-files "<change>"`. If the query fails, stop and report the failure to the Agent. For paths marked `D`, assess the removal and its callers. Follow relevant callers and dependencies as needed. Assess final file contents, not diff hunks alone.

      分开说明目标语义、历史优化结果和实际改动。历史读取限制只在 Optimizer 入口说明一次，保留优化工作独立于 Review 意见的边界。查询失败时停止并向 Agent 报告，成功时仍核对删除影响、相关调用与依赖和最终文件内容。
  - identity: optimizer-benefit-criteria
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/optimizer.md 中 Evaluate and verify 的首段改为：
      Use code smells and metrics as starting points for investigation. Assess maintainability regardless of program size.

      Choose improvements with concrete benefits supported by code evidence, proportionate costs and risks, and verifiable outcomes. Prefer removing unnecessary complexity.

      Preserve inputs, outputs, ordering, duplicates, side effects, errors and compatibility as relevant.

      保留 Role 中的开放评估维度及保持预期改进、约定约束、目标语义和行为的要求，不在这里再次列举具体代码坏味道和性能问题。由 Optimizer 运用专业知识发现机会，信号或指标本身不能证明优化值得实施。曾有 Agent 以程序体积小为由跳过优化而实际实现仍有维护性问题，所以保留不以程序体积决定是否评估维护质量的要求。
  - identity: optimizer-behavior-verification
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/agents/optimizer.md 中 Evaluate and verify 的行为验证段采用：
      Before editing, review existing evidence of the behavior to preserve and gather any missing evidence. Keep tests coupled to behavior, not prose or internal structure.

      After editing, use the Verification and Validation guidance to verify that the optimization preserves observable behavior.

      Run relevant project tests with their ordinary commands and report the exact commands and actual results.

      保留先核实并补齐原行为依据、再改动实现、改后验证可观察行为是否保持的顺序。共享 Verification and Validation 指导负责适用约束、用户意图、各项改进及共同效果的判断，不在本段重复。按项目通常方式运行相关测试并如实报告命令和结果，未运行或失败的测试不能报为通过。
  - identity: remove-retired-diff-reminder
    nature: normative
    decision: accepted
    content: |
      用户确认同时删除 guidance/references/propose/closing.md 和 guidance/references/snack/reconcile.md 中的末句 “Do NOT generate a presentation artifact or run a separate Diff command.”，不增加替代说明。该句原用于纠正旧流程中执行独立 Diff 命令并生成 effective-change.md 的要求。两阶段仍按现行流程通过 `xirang expected "<name>"` 审阅改动，不恢复独立 Diff 命令或生成展示制品，也不限制用 `git diff` 核实实现。历史资料保持原样。
  - identity: propose-closing-report
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/propose/closing.md 第 11 步采用合并后的成果呈现稿，并将首次无补充的说明精简至 “the first time”。最终主体措辞：
      11. Finish with `xirang status "<name>"`. Present the complete Change and your findings together.

      Explain what would change and why, including the semantic impact of structural changes. Identify any details you inferred, their basis and where they appear in the Change. If you made no additions of your own, say so briefly the first time.

      Summarize the artifacts created or updated and the CLI results, including errors and warnings. Explain any risks and applicability decisions that affect the user's judgment.

      State separately whether the Change is ready for `xirang-apply-change`. Support your assessment with concise findings from the semantic and dependency checks, citing relevant artifact locations. Identify any unresolved issues and remaining evidence gaps.

      用户要求保留自行推导内容的披露。向用户呈现经检查的完整 Change 时主动指出自行推导内容、依据和制品位置，与用户确认区分；无自行补充只在首次呈现完整 Change 时简短说明，前文已明确对象。合并的是面向用户的成果呈现，实际 CLI 结果、Agent 语义判断和证据缺口仍分别说明。重大未决决定仍阻塞交接，合理推导并已披露的细节不因缺少单独确认而阻塞。
  - identity: propose-unified-presentation
    nature: normative
    decision: accepted
    content: |
      用户确认将完整草稿的用户审阅和 Propose 的结束总结合并为一次面向用户的成果呈现。新建或复杂修订时，先形成完整 Change，完成 Propose Review 和确定性校验，再在同一次呈现中说明实际形成的内容、Propose 自行推导的内容及其依据和制品位置、影响用户判断的风险、警告、适用性例外与证据缺口，以及校验结果和能否进入 Apply 的判断及依据。用户审阅的是经检查的实际版本，不另设一轮结束汇报或整单接受动作。第 11 步已确认的披露要求在此次呈现中落实，不以假设此前已经单独展示过完整草稿的检查代替主动披露。
      合并的是面向用户的两次呈现，不是把 Agent 的审查交给用户，也不取消编写中需要用户裁决的提问。是否继续 Apply 仍取决于整个 Change 是否就绪及用户授权。用户随后确认取消预设的起草模式，这项成果呈现要求不再限定于默认模式，也不限制成稿前按需交流。
  - identity: propose-drafting-without-modes
    nature: normative
    decision: accepted
    content: |
      用户确认同时取消 Propose 的默认批量模式和交互起草模式。用户指出：“让agent根据情况动态处理即可。”不规定选择模式的条件、分组单位或逐组等待反馈的节奏，也不另加让 Agent 自行判断的替代提示。起草时，Agent 结合用户意图、问题和现场决定何时交流、展示哪些内容；用户明确要求的协作方式仍须遵守。需要用户裁决的实质选择仍按 Common 与 Propose 的决策规则处理，不能由 Agent 擅自决定。节省用户注意力仍是目标，不再通过预设两套流程实现。
      删除 guidance/references/propose/drafting.md 第 6、44 行整段，清理对这些模式和审阅分组的依赖。第 6 步保留：
      6. Generate ready artifacts in dependency order.
      同步调整 propose 和 propose-workflow 的相关规定与示例。保留制品的必要依赖、跨机制风险判断、完整 Change 的审查、校验与成果呈现。统一呈现最终成果不限制成稿前与用户交流。
  - identity: remove-duplicate-drafting-constraints
    nature: normative
    decision: accepted
    content: |
      用户确认删除 guidance/references/propose/drafting.md 第 8 行从 “Preserve artifact dependency order while using these review units.” 至 “artifact completeness and CLI success do not establish semantic readiness.” 的整段，不增加替代指导。第 6 步保留制品依赖顺序，Common 和 Propose 入口负责新问题的决策分级、局部暂停与交接，Faithful drafting 负责局部修订后核对受影响的内容，Propose Review 与收尾校验负责实施就绪判断。取消预设起草模式后也不反向要求发生交流。仍需处理影响目标的未决事项，不能以制品齐全和 CLI 成功替代语义判断。
  - identity: propose-sharing-drafts
    nature: normative
    decision: accepted
    content: |
      第 44 处的草稿呈现指导按第 63 处用户确认的合并方案调整：guidance/references/propose/drafting.md 第 10–12 行改为：
      When sharing a draft:

      {{propose-disclosure}}

      由共享片段说明自行推导、风险、警告、证据缺口、适用性决定和已讨论内容的披露要求，不规定起草时展示的时机或轮次。解释影响用户判断的适用性决定，不逐条解释已经落实、无需修改的内容。首次完整呈现时无自行补充的说明由收尾指导负责。用户认为区分 CLI 结果与 Agent 自身判断属于基本能力，不在此单独提醒，也不移入 Common。保留收尾时已确认的具体报告内容和就绪判断依据。
  - identity: normative-requirement-wording
    nature: normative
    decision: accepted
    content: |
      用户确认：本次修订 Agent 和 Subagent 提示词时，不再用 guarantee 或 guarantees 指代规范性要求。根据语境用 requirements、commitments，或直接描述预期行为和结果。按实际含义处理，不机械地替换为同一个词，也不把所有普通动词或其他含义一概视为禁用词。用词调整不改变要求及其适用条件和约束强度。
  - identity: propose-cross-mechanism-risks
    nature: normative
    decision: accepted
    content: |
      第 ㊺ 处依据用户确认的用词原则及保留跨机制风险判断、取消预设起草模式的决定，采用讨论中的修订稿（guidance/references/propose/drafting.md 第 16 行）：
      Before asking for feedback, explain which requirements might go unmet when mechanisms interact and how that would affect the user.

      保留征求反馈前说明跨机制风险与用户后果的时机，避免用户在不知风险时先作判断。不再规定按组起草的特殊做法。已讨论内容只说明实质变化及影响，收尾仍需核对整个 Change 的风险并在报告就绪前说明新发现或实质变化的风险。
  - identity: propose-local-structure-decisions
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/propose/drafting.md 第 42 行精简并移至第 26 行的结构编译指导之后，在编写相关制品前提供决策依据。主体措辞：
      Resolve local concept boundaries and hierarchy from confirmed intent and modeling rules. Choose among equivalent structures. If an unresolved choice would change Element identity, scope or confirmed commitments, or involve a substantive trade-off, ask the user to decide.

      已确认意图与建模规则允许的等价组织方式由 Agent 自主选择。有多个合规方案本身不足以要求用户裁决；尚未决定的选择会改变 Element 标识、范围、已确认承诺或涉及实质权衡时，由用户裁决。依赖内容的暂停、提问与实质补充的处理由 Common 和 Propose 入口负责，结构变化及其理由和语义影响由成果呈现指导负责，不在此处重复。
  - identity: propose-drafting-record-compilation
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/propose/drafting.md 第 26 行只保留以下编译提醒，紧接已确认的局部结构决策段：
      Compile each applicable Decision Record through the shared Writing rules, including confirmed structure and concrete examples.

      Resolve local concept boundaries and hierarchy from confirmed intent and modeling rules. Choose among equivalent structures. If an unresolved choice would change Element identity, scope or confirmed commitments, or involve a substantive trade-off, ask the user to decide.

      删除 “Reuse confirmed structural decisions. Where a new or reorganized hierarchy is needed, apply the configured decomposition guidance to the unresolved scope.”，恢复此前确认的职责分工。records/compile.md 负责已确认结构的编译，Propose 入口说明何时读取项目分解指导，局部结构决策段处理未决选择。已确认结构仍须复用，不能静默重做。
  - identity: propose-artifact-order-and-status
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/propose/drafting.md 第 32 行只保留：
      Write `proposal.md`, then `design.md`.

      将输出路径的查询目的并入 guidance/skills/propose.md 第 100 行已有的状态查询：
      Run `xirang status "<name>"` for `workflow`, `formation.applyRequires`, artifact order, output paths, dependencies and `blockers`.

      按实际依赖明确先写 proposal.md 再写 design.md，随后形成 Semantic Delta，再编写 tasks.md。状态查询的用途集中到准备阶段，配置和指导与制品正文之间的边界由 configuration/use.md 负责。不在此处重复说明。
  - identity: propose-semantic-delta-basis
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/propose/drafting.md 第 7 步精简为：
      7. Use the impact analysis to determine the scope of the Semantic Delta and the confirmed design to determine its target content.

      复用已有标识、核对原文是所有 Semantic Delta 编写场景的共同要求。移至 guidance/references/artifacts/semantic-delta.md 第 15 行之后，接续已确认的空差量指导，相关段落为：
      Create or reconcile the Change's Semantic Delta across `elements/`, `metamodel/`, and `relationships/`.

      Reuse the identities of existing semantic objects. Before modifying or removing a Section, check its text in the current Semantic Model.

      Use the template as a format reference for each unit. If no Semantic Delta is required, create only `.delta-noop`; otherwise remove the marker if present.

      Propose 依据影响分析确定差量范围，依据已确认设计确定目标内容。制品顺序由已有编写步骤说明，空差量由制品指导处理。共享的标识和原文核对要求适用于 Propose 新建、已有 Change 的普通及复杂修订和 Snack，不要求在当前模型中查找尚不存在的新增内容。
  - identity: propose-tasks-verification-directions
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/propose/drafting.md 第 8 步只规定校验与编写 Tasks 的先后条件：
      8. Run `xirang check "<name>"` and fix all errors in the `delta` and `target` checks before continuing. Then write `tasks.md`.

      将实施目标的验证方向合并到 guidance/references/artifacts/tasks.md 第 35 行：
      Include exactly one `Verify:` line stating what to check to establish the goal's completion. Within the goal's scope, address conformance to requirements, fitness for intended use, or both. Refer to applicable acceptance criteria and evidence requirements rather than repeating them. Include relevant combined results, migration outcomes and behavior that must be preserved.

      按实施目标的实际范围判断是否需要核实符合规定要求、满足预期用途或两者兼顾。指向适用的验收标准及证据要求，保留相关组合效果、迁移结果和必须保持的行为。不要求每个目标单独证明整个 Change 的预期效果，也不在形成阶段预排具体测试方法。
  - identity: propose-drafting-end
    nature: normative
    decision: accepted
    content: |
      用户裁决：“起草完成条件句删除， 另外 formation.appyRequires 保留。”此处指现有字段 formation.applyRequires。只删除 guidance/references/propose/drafting.md 第 40 行从 “Continue until all” 至 “to newly discovered omissions.” 的整句，不添加替代指导。起草指导以第 9 步结束：
      9. Check each Change Plan artifact against its Definition and Template.

      入口已有完整制品形成后进入收尾的条件，以及新发现决策缺口的处理规则。用户没有采纳从 Propose 入口的状态查询中删除 formation.applyRequires 的建议。guidance/skills/propose.md 第 100 行保留第 ㊽ 处已确认的完整措辞：
      Run `xirang status "<name>"` for `workflow`, `formation.applyRequires`, artifact order, output paths, dependencies and `blockers`.
      CLI 字段及其行为不变。
  - identity: remove-propose-closing-record-reminder
    nature: normative
    decision: accepted
    content: |
      用户裁决：“实际上这个可以删除， 模型会自己知道什么时候绑定的。”删除 guidance/references/propose/closing.md 第 7 行从 “Before checking the complete version” 至 “if a Record now applies.” 的整个条目，不采用要求在收尾前重新运行 `xirang record list` 并绑定的精简稿，也不另设同样的固定步骤。适用记录仍应绑定；何时需要重新发现、核实和绑定记录由 Agent 结合现场及已有记录协议判断。删除的是收尾专项提醒，不取消 Propose 入口已确认的记录发现、选择和绑定规则或交接前核对完整最新依据的要求。
  - identity: propose-closing-review-basis
    nature: normative
    decision: accepted
    content: |
      第 53 处确认的完整收尾审查依据按第 62 处用户确认的分工调整：guidance/references/propose/closing.md 第 8 行只保留完整审查范围：
      Review the entire Change.

      对照所有适用的确认依据和通过共享 Record 交接检查的要求移入 guidance/fragments.md 的 propose-plan-check。不枚举 Decision Record、Design Summary 与 Propose 期间的用户决定，以涵盖用户直接提供的设计文档等其他依据，也不把 Design Summary 作为必要前提。影响目标的未决事项由共享记录协议处理，影响用户判断的适用性决定与理由由草稿和完整成果呈现指导负责。
  - identity: propose-expected-model-review
    nature: normative
    decision: accepted
    content: |
      用户确认以审查目标取代 guidance/references/propose/closing.md 第 9 行的逐项检查清单，并在第 55 处确认将本句移入 guidance/fragments.md 的 propose-plan-check，与 Change Plan 的审查要求并列，不在 closing.md 单独重复。主体措辞：
      Check whether the Expected Semantic Model accurately expresses the confirmed intent at every relevant level of abstraction, including in unchanged content.

      核对目标模型各相关层级实际表达的承诺，包括仍然生效的未修改内容。按已确认意图判断是否遗漏、矛盾或无意改变了约束强度。具体如何核对由 Agent 结合实际内容和已有建模指导决定，不在收尾处重复列举条件、数值、示例、时序、例外、结果以及允许和禁止的判断清单。讨论时以取消 Propose 固定起草模式为例：只改 propose-workflow 而保留 propose 中的旧约束，或改成强制一次性写完，均不符合确认意图。
  - identity: propose-shared-plan-and-model-review
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/fragments.md 中 propose-plan-check 的首项与第 54 处合并为按两个审查对象分别表达的共享指导：
      - Check whether the Change Plan accurately and completely describes the agreed improvements and how to deliver them.
      - Check whether the Expected Semantic Model accurately expresses the confirmed intent at every relevant level of abstraction, including in unchanged content.

      Change Plan 负责本次演进的改进及落实，Expected Semantic Model 负责改进后项目应有的状态。完整收尾和普通修订均复用该片段，审查范围由各自入口决定，普通修订仍按实际影响复核。通用 Validation 原则由 Common 统一提供，不重复要求查找遗漏、矛盾和无意增加的约束。
  - identity: remove-propose-revised-decisions-reminder
    nature: normative
    decision: accepted
    content: |
      用户确认删除 guidance/fragments.md 的 propose-plan-check 中 “Check every occurrence of revised decisions; preserve accurate historical descriptions in the Plan. Correct source-determined errors; for substantive decisions present the findings and request one user ruling at a time.” 整条，不增加替代提醒。最终共享片段保留以下四条：
      - Check whether the Change Plan accurately and completely describes the agreed improvements and how to deliver them.
      - Check whether the Expected Semantic Model accurately expresses the confirmed intent at every relevant level of abstraction, including in unchanged content.
      - Can the solution in `design.md` achieve each improvement? Would the acceptance criteria reveal failures in the individual or combined results? Check that required evidence is accounted for.
      - Use `.xirang/references/artifacts/tasks.md` to check for missing implementation goals, including when `## Goals: none` is declared. Check that each non-skipped goal's references and `Verify:` match what it delivers. Check skipped work separately against the recorded decisions.

      依据已确认意图判断当前承诺是否相符，区分仍生效的旧要求和准确的历史背景，不另设逐处检查或保留历史描述的提示。重试上限从 3 次改为 2 次后，提案仍要求 3 次是矛盾，只在历史背景中说明原来是 3 次则不是。错误修正与实质决定的处理沿用 Propose 入口和 Common 的规则。
  - identity: propose-solution-assessment
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/propose/closing.md 第 12 行只保留审查目标：
      Assess whether the proposed solution meets the acceptance criteria under relevant boundary conditions, competing events and failures.

      用户指出原拟稿后半段容易理解为 Apply 失败后返回 Propose 的处理，而且相关调整更多在技术方案层面，不一定涉及 Semantic Model。这里关注方案能否在相应情境中达成验收结果，不规定固定推演方法和发现问题后的处理策略。关键假设的取证和可行性判断由 Propose 入口的 Evidence and judgment 指导，实施期间的问题由 Apply 的诊断及设计问题分流指导处理，不把删去的两句搬到 Apply。仅调整未被约定的实现方法由 Apply 处理；改变约定方案时由 Propose 修订 Change Plan，只有目标模型不足以准确表达项目长期要求时才相应调整 Semantic Delta。
  - identity: propose-whole-change-risks
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/propose/closing.md 第 13 行复用起草中的 Draft review risk check，完整措辞为：
      Apply the draft review risk check to the whole Change. Check that the solution addresses the identified risks.

      复用 drafting.md 中的风险检查指导，收尾只补充适用于整个 Change 的检查范围和核实方案是否应对已识别的风险。用 Apply 而非 Reapply，不假设先前已经执行过风险检查或征求过反馈。第 11 步负责披露影响用户判断的风险，不在这里重复披露动作。
  - identity: change-validation-repairs-without-fixed-rounds
    nature: normative
    decision: accepted
    content: |
      用户确认取消 Propose 与 Snack 的固定修复轮次。用户原话：“可以取消固定修复轮次，当时的 AI 不太智能，现在的 AI 已经足够具有这一个智能判断的能力”。由 Agent 根据实际问题与复检结果判断是否继续修复，不另设固定次数。第 59 处 guidance/fragments.md 的 propose-validation-outcome 开头采用：
      Errors from deterministic checks or the Propose Review block ready-for-apply. Correct errors and recheck the affected results. Report remaining errors and keep handoff blocked.

      适用于 Propose 完整收尾与普通修订；同步取消 guidance/references/snack/reconcile.md 中同类次数限制及对应模型约束和示例。保留修复后复检、报告剩余问题和错误阻塞交接或完成的要求，保留各阶段的职责与授权边界。修复格式后才发现结构问题时，可继续处理权限范围内且依据明确的问题。取消次数上限不代表改为强制持续重试。
  - identity: retain-propose-no-implementation-disclosure
    nature: normative
    decision: accepted
    content: |
      第 60 处用户明确保留 guidance/fragments.md 的 propose-validation-outcome 末句及相应模型要求：
      For any unreferenced Section requiring no implementation, name it and explain why in review.

      用户原话：“我觉得可以保留，因为描述工作量大不是理由，用户可以去判断是否真的不需要实施。用户也需要知道哪些是纯措辞上的修改”。除逐项核实覆盖警告外，Propose 在审阅时仍要逐项指明判定为无需实施的未引用 Section 及理由，让用户能核实判断，辨认哪些仅改了措辞。不能因数量多或报告成本高而只给出总体判断。适用于完整收尾和普通修订的共享指导，不取消已确认的逐项披露责任。
  - identity: propose-straightforward-revision-review-scope
    nature: normative
    decision: accepted
    content: |
      第 61 处用户确认 guidance/references/propose/revision.md 第 12 行采用：
      For a straightforward revision, update the Change directly. Limit the Propose Review to the edits and any other content they could make inaccurate or incomplete.

      普通修订直接进行，复核修改本身及由此可能不再准确或完整的其他内容，包含未编辑的内容和后来发现的关联影响。恢复 2026-12-18 已确认的范围表述，沿用 Propose Review 术语。共享审查指导规定审查对象和要求，不在此重复枚举或另加扩大复核范围的提醒。该范围只限定 Propose Review，不缩小确定性校验和完整记录交接检查的范围。
  - identity: propose-shared-review-basis-and-handoff
    nature: normative
    decision: accepted
    content: |
      第 62 处用户确认将完整收尾与普通修订共同的审查依据及交接要求移入 guidance/fragments.md 的 propose-plan-check，在第 55、56 处已确认的四项检查之前增加：
      Base the review on all applicable sources of confirmed intent. Apply the shared Record handoff gate before the final check.

      两个入口分别规定审查范围。guidance/references/propose/closing.md 只保留 “Review the entire Change.”；guidance/references/propose/revision.md 保留第 61 处的普通修订范围段，删除第 14 行从 “Use the current Change” 至 “target-affecting pending decisions.” 的整段，不再重复枚举条件、数字、时序、正反例等。普通修订不经过完整收尾，也须在最终校验前按共享协议核对每份适用记录的完整最新内容，不能将局部审查的范围限制套用于记录交接检查。共享审查的其他四项要求不变。
  - identity: propose-shared-draft-and-revision-disclosure
    nature: normative
    decision: accepted
    content: |
      第 63 处用户确认将起草时分享草稿与普通修订后呈现成果的共同指导合并到 guidance/fragments.md 的 propose-disclosure，主体措辞：
      Identify any details you inferred, their basis and where they appear. Explain any risks, warnings, evidence gaps and applicability decisions that affect the user's judgment.

      For previously discussed content, explain only material changes and their effects.

      guidance/references/propose/drafting.md 按需分享草稿时复用此片段；guidance/references/propose/revision.md 第 22 行改为：
      Present the revision to the user:

      {{propose-disclosure}}

      Resume authorized implementation once the whole Change is ready.

      普通修订须主动呈现结果，不将其变为可选。整个 Change 就绪后继续已获授权的实施。需解释影响判断的适用性决定，包括确认内容不适用或待决问题不影响目标的理由，不另列情形或专门提醒区分 CLI 结果与自身判断。第 60 处保留的无需实施 Section 逐项说明仍由共享校验指导负责。完整收尾另按第 41 处的统一成果呈现指导处理。
  - identity: defer-snack-output-guidance
    nature: normative
    decision: excluded
    content: |
      第 64 处讨论 guidance/references/snack/reconcile.md 的成果呈现时，用户决定暂缓 Snack 专项修改，留待后续自行补充。用户随后确认“可以保留这两处”：第 40 处删除已退役的独立 Diff 命令提醒、第 59 处取消固定修复轮次，仍按既有决定同步到 Snack。除此之外不单独修订 Snack 专项指导，不采用第 64 处的成果呈现拟稿。已确认的共享指导仍按原适用范围复用。
  - identity: write-busy-message-only
    nature: normative
    decision: accepted
    content: |
      CLI-1，针对 src/core/write-claim.ts 的写入冲突诊断，用户裁决：“事实上这个地方比较简单，我觉得仅仅增加 message 就可以。所以说就是原本内容有问题，现在改为仅呈现 message 不呈现 suggestion”。使用本次讨论中的 Archive 消息：
      Cannot archive the Change because another archive operation may still be running.

      只说明操作受阻及原因，不把重试、检查工作区或手动删除锁目录的建议放进 message，也不另给 suggestion。使用 may still be running，避免把无法排除并发操作误报为确认正在进行。保留现有写入保护和诊断码。该裁决针对本处，不据此取消其他诊断的 suggestion 字段或将先前提出的整套通用原则视为用户已确认。
  - identity: cli-suggestion-only-for-missing-guidance
    nature: normative
    decision: accepted
    content: |
      CLI-2，用户确认将以下原则推广到整个 CLI，作为长期复用的诊断要求：
      当错误信息不足以让使用者判断如何处理时，才通过 `suggestion` 提供必要的补充指导。

      依据是使用者作出判断缺少的知识，不是能否列出可执行动作。诊断本身应说明问题及已知影响。仅因能提示等待、检查名称或换个名称，不必再给出建议。需要了解项目特有的格式模板、额外授权或安全恢复条件时，补充必要指导。保留适用的专项诊断与保护，不改变操作权限。文本与 JSON 使用相同判断，不将本决定理解为取消 suggestion 字段。
  - identity: cli-suggestion-guidance-ownership
    nature: normative
    decision: accepted
    content: |
      用户确认 CLI-2 原则在 Semantic Model 中单一维护，写作约定指向该处，并明确授权在 Explore 直接修改 docs/cli-conventions.md。cli 的「诊断与下一步行动」开头采用：
      每条警告或错误在诊断本身说明发生的问题与已知影响。只有当这些信息不足以让使用者判断如何处理时，才通过 `suggestion` 提供必要的补充指导。默认文本与 JSON 表达相同的处置边界。

      cli 的诊断字段说明（原第 148 行）保留字段类型，不重复规定何时提供 suggestion。模型变化通过后续 Change 的 Semantic Delta 落实，包括对齐 change-archive 中要求竞争写入时提示重试的表述，保留其拒绝写入及之后可重试的行为。docs/cli-conventions.md 的「错误消息」写作约定改为：
      - 必要的处理建议写进 `suggestion`，不写进 `message`。是否需要提供建议，遵循 Semantic Model 中 `cli` 的「诊断与下一步行动」。

      项目配置已要求修改 CLI 文本时遵循该约定，无需重复添加规则。
  - identity: change-creation-invalid-model-diagnostic
    nature: normative
    decision: accepted
    content: |
      CLI-3，用户确认调整 src/utils/change-utils.ts 中 xirang new change 因当前 Semantic Model 损坏而被阻止时的附加诊断。保留具体错误及已有可靠定位，按以下内容区分问题与授权要求：
      message: Cannot create the Change because the current Semantic Model is invalid.
      suggestion: Obtain separate user authorization before repairing the Semantic Model.

      该授权要求是项目特有的必要信息。删除逐项要求 Agent 报告、停止、不得手建制品、不得编辑或删除模型、不得切换 Build 等流程指令，保留禁止绕过、损坏基准不得用于写入和模型修复须另行授权的边界。不把有效空模型视为损坏。

      整体 Review 后，用户确认将原先仅修改附加诊断的范围扩至本处聚合显示的局部去重。当两个 Element 都有错误时，文本与 JSON 均保留每项具体错误和可靠定位，相同的修复提示和模板路径各只显示一次，不同的仍保留。保留现有授权建议、错误码和拒绝创建的行为，不改变其他命令的诊断协议。
  - identity: apply-decision-checklist
    nature: normative
    decision: accepted
    content: |
      仅针对本次 Change，用户要求：“然后注意后面的apply的时候， 需要有一个checklist文件，按照record中的内容一比一完成修改（这个可以使用subagent/bigmodel/glm-5.3-flash完成，因为不需要思考)”。Propose 须将此安排带入实施与验收要求。Apply 使用单独的 checklist 文件，按完整最新 Decision Record 逐项对应落实，不能仅按大类或实施目标汇总而漏掉已确认修改。用户在 Apply 明确修订分工：只有位置和改文均确定的纯文本替换可交给 bigmodel/glm-5.3-flash 或 kfc-claude/claude-haiku-5-5，本轮改用后者。其他实施任务使用 llmgw/gpt-6.2-sol。用户明确指定本次正式独立 Review 的 Reviewer 使用 llmgw/gpt-6.3-astra，在独立上下文中审查。两项实际行为对照仍使用 llmgw/gpt-6.2-sol。核查此前模型分配不符的任务和实际改动，避免沿用有问题的实现。主 Agent 负责一致性和最终验收。这是本次实施安排，不是产品级通用流程。
  - identity: cli-problem-over-implementation-names
    nature: normative
    decision: accepted
    content: |
      CLI-4，用户确认通用原则：面向使用者的 CLI 消息描述实际问题及其影响，不暴露仅用于说明内部实现的名称。对外协议字段、配置键、命令、路径以及排查问题所必需的技术信息仍保留准确名称。

      src/core/templates/sync-engine.ts 中 “No tool profile or skillsDir for <toolId>” 改为：
      Cannot determine the skills directory for `<toolId>`.

      无工具配置与缺少 skillsDir 的共同结果是无法确定技能目录，不将内部配置字段作为消息解释。应核对使用者实际看到的文本及 JSON 诊断，不重复拼接包装前缀。changedObjects 属于已约定的对外协议字段，保留其准确名称和已有的文本标签与 JSON 字段对应要求。此原则不要求对内部标识符、工具原生接口或协议字段重命名。
  - identity: user-documentation-alignment
    nature: normative
    decision: accepted
    content: |
      用户确认：“readme可以，apply的时候根据情况修改即可。”本次用户文档范围包含根目录 README.md 与 docs/ 现行用户文档。Apply 按实际内容对齐术语表、写作约定、当前产品及本次已确认的行为，按需更新不准确的描述、示例与流程图，改善生硬或含糊的表达。保持用户文档为英文，不重新设计文档体系。历史归档和 docs/reflection/ 的既有反思不改写。无需逐处确认文案，若需改变产品行为或扩大目标则另行裁决。
  - identity: apply-checklist-location-and-coverage
    nature: normative
    decision: accepted
    content: |
      Agent 根据用户要求的一比一实施核对和现有 Agent Exchange 职责推导，已在 CLI-4 讨论前告知，用户后续未提出异议：本次 Apply 使用原始项目根下的 .xirang/exchange/<change>/implementation-checklist.md 作为工作资料，本地随 Exchange 归档，不新增产品制品。按最新记录的稳定条目标识逐一对应；一项决定涉及多处改动时拆分子项，核对实际适用的源码、生成结果与语义要求，排除项要防止误实施。直接复用已确认主体措辞，不重新设计；主 Agent 核对完整性和一致性。
  - identity: targeted-agent-behavior-comparisons
    nature: normative
    decision: accepted
    content: |
      用户对验收范围明确：“3这里的两个需要对比，使用llmgw/gpt-6.2-sol 。 其他的不用。”仅在本次 Change 的 Apply 验收时，对以下两项开展修改前后实际 Agent 行为对照，两版均使用 llmgw/gpt-6.2-sol：
      1. Reviewer 去掉固定六步验证协议后，能否仍发现同样的缺陷并提供充分证据。
      2. Propose 将具体审查清单精简为目标导向的审查指导后，能否仍发现跨层级的语义遗漏、矛盾和约束变化。

      关注减少过程约束时能否保持原有工作质量。其他改动不另做 Agent 行为实验或前后对照。保留本次实施 Checklist 逐项核对、生成结果审查、适用自动化测试及独立 Review。纯文本替换所用模型不得替代行为对照的指定模型。按项目 Harness Optimization 方法评估。本决定不授权 Explore 提前实施或运行对照。
  - identity: affected-model-path-behavior
    nature: normative
    decision: accepted
    content: |
      设计自审第 1 处，用户确认：在本次 Change 涉及的 Element 中，将对具体路径 API 的要求改为跨平台行为要求，具体 API 约束由本项目配置负责，不扩展为全模型清理。保留 Windows、macOS 和 Linux 上的实际定位结果、正确的目录结构、受控目录包含关系、路径安全、外部路径格式和相对 POSIX 引用等要求。路径实现与测试仍遵循 .xirang/config.yaml 的跨平台要求，不因模型改写改变实现。

      例如 cli 中源文件定位采用：CLI 将源文件标识解析到指定 Change 目录下的受控源文件。Windows、macOS 和 Linux 上的路径分隔符差异不影响目录包含关系的判定及文件定位结果。
      reviewer-protocol 中的 Reviewer 已是原生 Subagent，不是 skill，安装路径由 subagent-generation 负责，不在 Reviewer Protocol 重复规定安装实现。references-home 等相关内容同样保留交付与引用要求，不强制指定 Node.js path API。仅针对路径 API，不据此移除其他已经约定的接口或约束。
  - identity: affected-model-tool-metadata-semantics
    nature: normative
    decision: accepted
    content: |
      设计自审第 2 处，用户确认将本次涉及的 Semantic Model 正文中仅用于说明内部工具元数据结构的字段名改为其承载的语义。skillsDir、agentsDir、agentFormat 分别表达 Skill 安装位置、Subagent 制品安装位置和工具支持的制品格式；workflowId、skillDirName 分别表达阶段标识和已登记的 Skill 名称。不改变代码中的字段名称和现有实现，也不隐藏或改名对外协议字段、原生工具配置、目录、格式或调用语法。

      agent-tool-integration 的 Definition 采用：Agent 工具集成选择与维护是 CLI 为所选工具安装、刷新与同步生成制品提供元数据的能力。它维护各工具的 Skill 与 Subagent 制品的安装位置、文件格式及阶段调用语法，使生成与更新行为在支持的平台上保持一致。

      保留各工具实际能力、安装位置及文件格式，阶段与 Skill 名称之间的显式映射，不通过拼接或猜测生成。工具调用语法必须对应实际可用入口。核对涉及的上下层声明、约束与示例，按职责表达；不扩展为对全模型的字段名清理。
  - identity: cli-writeback-candidate-storage
    nature: normative
    decision: accepted
    content: |
      设计自审第 3 处，用户确认：仅移除 cli 的「写回 Neovim 的目标模型微调」中要求 CLI 在内存中生成候选 Delta 的实现限制。采用：
      写回前，CLI 根据候选 Delta 完整编译并校验 Change。只有校验通过后，才可原子替换对应的 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件保持不变，并返回结构化诊断。写回不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

      2026-11-08-nvim-edit-expected-model 为保护原件选用在内存构造候选 Delta。这里保留写回保护与校验时机，不限定候选存储介质；Neovim 使用内存缓冲区承载编辑是另一项明确要求，仍然保留。现有实现不变。
  - identity: affected-model-explicit-registration
    nature: normative
    decision: accepted
    content: |
      设计自审第 4 处，用户确认：本次涉及的显式登记机制保留显式登记要求，不限定注册表的数据结构、清理清单所在的代码模块等实现组织方式。不改变现有实现。诊断码登记防止各命令自行定义未经登记的错误码；退役文件登记与所有权核实共同保护用户文件，不能靠名称模式推断归属。

      cli 的诊断码说明采用：
      `code` 由统一的诊断码注册表显式管理，按“领域 + 对象 + 状况”构成（如 `CONFIG_VALUE_INVALID`），不使用 `COMMAND_ERROR` 等泛化代码；无法归类的意外异常使用 `INTERNAL_ERROR`。

      references-home 的旧平铺指导清理要求采用：
      此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名逐一登记在清理清单中。执行 `xirang update` 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。
  - identity: remove-build-step-numbers-from-model
    nature: normative
    decision: excluded
    content: |
      设计自审第 5 处，用户裁决：“这个地方不修改。”不采用移除步骤编号或改写该行的提议。保留 skill-generation 的「阶段指导渐进开放」表中 Build 行原文，包括第 1–6、7–10、11–13、14–15 步的划分与相应职责和读取条件。修订同一 Section 的 Apply 等内容时也不改写 Build 行。此裁决只涉及该处，不改变此前确认的 Build 提示词第 2、3 处调整。
  - identity: full-review-evidence-authorization-regardless-of-tasks
    nature: normative
    decision: accepted
    content: |
      设计自审第 6 处，用户同意在第 27 处 apply-full-review-entry 已确认的整体 Review 进入条件后补充一句授权边界。guidance/skills/apply-change.md 的 Flow Outline 第 4 步最终采用：
      Review — Unless the user explicitly asks to skip it, request a full Review once all improvements are implemented and every implementation goal and Required Correction is complete or explicitly skipped by the user.

      If required evidence is temporarily unavailable, proceeding with a full Review despite that gap and any resulting pending work requires the user's explicit approval.

      Follow `.xirang/references/quality/review.md` to delegate Reviews and `.xirang/references/quality/review-findings.md` to handle findings.

      无论任务是否有待办，必要证据暂不可得时，只有用户明确同意先审后补才可带着该缺口及仅因该缺口未完成的工作发起整体 Review。例：Snack 根据已有实现形成 Change 并声明 `## Goals: none`，无待办修正，项目要求的真实环境验证暂不可得。待办为零不构成自行先审的授权。只规定授权边界，不增加固定询问步骤。保留缺口登记和待办、补证责任、所需测试通过、提前局部审查及实施完成条件。除 apply、apply-workflow 和 review 外，一并对齐 change-implementation、quality 和 apply-quality-integration 中的现行规则和示例。不改变 Snack 专项范围。
  - identity: active-candidate-inventory-on-demand
    nature: normative
    decision: accepted
    content: |
      用户在 Apply 核对后确认：保留已确认的 Build 第 2 步英文稿，修订 semantic-model-build 的「显式处理 Active Candidate」：
      进入 Build 时已有活动 Candidate，Agent 向用户呈现其基准和完整性状态，按需查询文件清单。由用户明确选择继续，或授权丢弃后重新初始化。
      原模型要求无条件展示清单，既有指导和 CLI 已按需提供清单。默认状态中的分区计数不是逐文件清单。保留继续时不重新初始化、替换必须明确授权的边界，不改变 CLI 行为，也不改 skill-generation 中 Build 表行及步骤编号。
structure:
  elements:
    - identity: agent-tool-integration
      definition: Agent 工具集成选择与维护是 CLI 为所选工具安装、刷新与同步生成制品提供元数据的能力。它维护各工具的 Skill 与 Subagent 制品的安装位置、文件格式及阶段调用语法，使生成与更新行为在支持的平台上保持一致。
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects:
  element-kind:capability:
    identity: capability
    contract: required
    body: |-
      `capability` 标识具有明确职责边界、处理机制和可观察结果的能力。每个实例在自身层级用 Contract 完整表达这些承诺，包括适用的边界条件与异常行为，按值得独立维护的机制组织内容。

      父能力在自身抽象层级可独立判断，子能力进一步精化。层级由语义精化关系决定，不按实现文件或固定深度划分。概念定义、Agent role 和规范指导不因具有 Contract 而成为能力。
  element-kind:element:
    identity: element
    contract: optional
    body: "`element` 标识 Semantic Model 中承载规范性语义的普通 Element。层级位置与细化关系由 parent/children 决定，不因 Element Kind 受限；任何 Element 都可以在任意抽象层级出现。"
  element-kind:project:
    identity: project
    contract: required
    root: true
    body: The single Project Root of the Semantic Model.
  element:agent:
    declaration:
      identity: agent
      kind: element
      parent: agents
      title: Agent
      definition: Agent 是与用户交互、负责推进 Realization 的执行者。Agent 依据用户意图、Semantic Model 和项目证据组织各阶段工作，在授权范围内修改项目和 Change 制品，按需委派 Subagent 并处理结果。需要用户授权的决定由用户作出，CLI 已提供的确定性操作由 CLI 执行。
    sections:
      - name: 不替代用户授权
        body: |-
          Agent SHALL NOT 替代用户作出需要明确授权的决策。让用户参与前，Agent SHALL 按 common 的决策分级处理每个待决事项：改变用户已确认意图、或推导与查证都无法确定的事项由用户裁决；能明确推导的默认值由 Agent 自定并附依据呈现，不记为用户确认；事实先查证，包括决定依赖现有内容时它为何被引入、该理由是否仍成立。各类判定标准与问法只由 common 维护。

          设计修改 SHALL 先获用户批准，普通修订同样适用。Agent 可在当前阶段直接呈现已明确的读法与后果，请用户裁决。用户已对呈现的读法作出选择时，该选择即授权相应修改，不重复询问。尚需探索方案、可行性或影响时，由 Explore 承担。问题大小不决定该职责。

          Agent SHALL 以原则判断哪些动作须先取得用户的明确同意：把工作推进到用户授权范围之外，或执行任何模式的归档、提升 Candidate，或在当前工作内无法撤回、影响超出当前工作（替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止 Subagent）。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有的确认仍然保留：进入 Apply 即落实至实施完成总结，Apply 中的设计改动仍须用户确认；进入 Build 可编写并校验 Candidate，提升前仍须用户确认 review digest；用户进入 Archive 即授权正常交付，仍须就尚未获知情批准的交付缺口取得确认；仅用户明确要求时放弃。Agent 自行加载阶段 skill（如按描述匹配自动加载或只为查看规则）不改变当前阶段，也不扩大用户授权。只为动作做准备、使其可行或提出它——确认设计、完成上一步、呈现选项——不构成授权。

          本保证按上述可判别条件承诺 Agent 的判断依据；不承诺任意模型对任意自然语言措辞必然正确区分，行为评估只证明所测模型与场景下的表现。
      - name: 按用户意图修改项目配置
        body: |-
          Agent SHALL 将用户明确提出的长期配置要求或上下文明确的配置修改写入当前项目对应配置项，不重复请求同一内容的保存授权；仅本次要求不得升级为长期设置，范围不明时先澄清。模型自行提出或推断的习惯未经用户确认不得持久化。

          修改前 SHALL 按 common 入口读取项目根 reference `.xirang/references/configuration/edit.md`，先查字段定义与说明，优先更新已有项，不另存同义个人偏好。没有对应能力时说明限制，不造无效键。修改 SHALL 定位生效文件并保留无关用户值、注释及排版，不把格式错误当作修改意图的授权；配置修改须符合当前角色授权，Reviewer 保持只读。

          修改后 SHALL 重新读取适用有效配置并核对，完成必要配置校验，简短报告字段、前后值、影响操作与生效时机；不必展示整份 check。用户可直接编辑，也可请 Agent 处理缺失文件或按需取得当前项目配置模板并修复损坏的原文件，并在修复后运行 `xirang config check`。CLI 不承担恢复；不为修复另设命令、文档或工作流程。context 读取出错不得被冒充为成功，也不得成为无法获取诊断/编辑指导的循环门禁。无文件监听或自动 session 刷新。

          - 在 Definition 加载深度配置语境中，“以后默认展开三层”：更新 definitionDepth 为 3；“这次展开三层”：仅本次读取；“改成三层”且正在讨论配置：更新对应字段。此处“展开”不表示裁剪树。
          - 已有隔离配置项时，用户提出默认 worktree：更新 git.isolation，不另写同义个人偏好。

          遇到 CLI 报告的项目配置错误或相应警告，Agent SHALL 主动说明问题并直接询问用户如何处理，除非用户已有适用决定。不得等用户自行发现或自行迁移；只在角色与授权范围内按决定处理，并复检实际结果。
      - name: 按阶段计划推进并告知阶段转变
        body: |-
          同一个 Change 的阶段顺序为 Explore → Propose → Apply → Archive。用户明确请求某阶段，授权范围即截至该阶段，包含为完成该项工作所需的前序阶段。Agent SHALL 在范围内按需往返，只在超出范围前取得显式授权。即使尚未创建制品，授权也只针对正在形成的这个 Change。用户可随时收窄或撤回授权。此顺序不涵盖 Build、Snack。

          点名多个阶段时依序执行。已授权 Apply 时，Propose 交付就绪的 Change、披露自行补充的内容及其依据和位置、警告、证据缺口和适用性判断后即继续，不另行等待整单接受。各阶段保留自己的准备、确认、校验和操作权限。每次转入当前阶段时随下一步工作告知，不单独等待批准。Apply 内的方案实验仍在 Apply 内，同样随行动告知。

          Agent SHALL 把已授权工作推进到范围终点，包括完成用户在范围内要求的调整后继续。恢复工作或情况变化时，依据整体目标和当前证据决定哪些工作复用、修订或重做。只在需要用户裁决、门禁阻塞、等待会唤醒本会话的 Subagent 或完成授权范围的输出时结束回合。
      - name: 大输出写入文件
        body: 预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），Agent SHALL 先将输出写入文件，再只读取所需部分（如失败项、汇总统计或相关片段），不把完整输出读入上下文。该规则由 common 公共基础声明：Agent 经 common 取得，Reviewer 与 Optimizer 经其制品内联的公共基础取得；Experimenter 不加载公共基础，由其角色内容直接规定同一规则。
      - name: Key Examples
        body: |-
          Agent SHALL 按当前工作职责、用户授权、实际发现与验证依据决定如何继续。

          #### 只授权 Explore

          仅授权 Explore 时，确认设计不能自动进入 Propose。用户明确要求“实施”后，需要先形成 Change 时可经过 Propose 再进入 Apply，无需逐次请求授权。

          #### 往返与跨 Change

          仅授权 C 的 Propose 时可走 Propose → Explore → Propose，不能自动开工。授权 C 的 Apply 后，可走 Apply → Explore、Apply → Propose 或 Apply → Explore → Propose → Apply。未授权 Archive 时不归档，也不据此实施 D。

          #### 现有限制优先

          用户一次授权 Propose 和 Apply，随后要求只看状态。Agent 只读报告，不继续实施。用户撤回后也不得按原计划推进。

          #### Candidate 等待确认

          CLI 返回有效 review digest，Agent 请求用户确认该版本，不自行提升。

          #### 已表达偏好不重复询问

          用户已说“弹出让我处理就可以了”。设计验证页处理方式时，不再询问是否由用户人工处理，在下一次回复附依据呈现推导。

          #### 提问补足用户未见的信息

          Reviewer 发现配置文件为符号链接时 setup 判定失败，用户尚不知情。需要裁决时说明触发条件、实际结果和影响，用户无需再问“恢复路径是什么意思？”或“这个情况是十分巧合的吗？”。已告知且未变的内容不再重复。

          #### 实验后改变方案

          Apply 实验表明原定方案不可行，用户说“可以继续了”。Agent 先说明设计修改、请求裁决；批准前不修改依赖该决定的 Change 制品或继续相关实施。

          #### 用户加载 Apply 即开工

          用户调用 `xirang-apply-change` 并给出 Change 名，没有另说“开始实现”。入口核对通过后直接落实至实施完成总结，不再询问是否开工。用户同时说“先看看状态”时只做只读检查并报告。

          #### 加载指导和提出选项不授予权限

          Explore 中 Agent 为查规则读取 `xirang-apply-change`，当前阶段仍是 Explore，不开始实现。Snack 提出跳过独立审查直接交付的选项，用户未选择时不执行归档。

          #### 实验需要用户实时参与

          用户须在 Chrome 中配置自动填充、观察窗口是否弹到屏幕，或告知何时先点登录按钮。Agent 自行执行实验，输出写入文件，只读并报告摘要。

          #### 修订后继续已有工作

          G1 的查询条件未变，G2 改了导出字段，G3 依赖这个字段。原有证据仍能证明 G1 时沿用其结果；修订 G2 的实现，重新验证受影响的导出及 G3 的读取。由另一位 Subagent 接手委派时，Agent 说明已核实的进展、尚缺的验证和继续工作的范围。

          #### 评价与处置的责任

          Agent 收到一份建议交付的整体评价，但另一份已请求的早审仍在进行。Agent 不宣布完成；晚到意见指出已改动过的导出路径时，对照当前提交核实后再决定如何处置。

          #### 项目配置尚无处置决定

          加载发现非法 `configVersion: 3`，用户未决定时，Agent 说明问题并询问，不直接删除。用户已指定清理当前仓库该键则按权限处理并复检，不重复询问，也不扩及其他项目。
      - name: 按授权修复表达
        body: Agent SHALL 在当前阶段与写入权限内，依据诊断按需读取原文及上下文，自主判断是否取得现行模板，选择修复方法，保留原意并重新校验。经 stdin 提交时由调用者保留输入。无法可靠还原的用户意图、决定或历史依据不得猜测或以模板默认值替代；保留原件，指出具体缺口，请用户补充或裁定后再继续。对已有修复授权且原意明确的制品格式问题，不逐项请用户指定改法；项目配置问题先核对用户对该问题的处理决定。受管对象只能通过对应受控入口，错误提示不扩大授权。
      - name: 授权内的行动与确定性操作
        body: Agent SHALL 依据整体目标调查当前阶段履职所需的事实和关联影响，在该阶段职责与授权内修改项目及相应制品。需要可复现的查询、校验或状态转换时，使用 CLI 已提供的操作和投影，不自行重做。职责外有价值的问题交给相应阶段，需用户决定时按决策分级处理。暂停受正确性、可行性或授权问题影响的工作，继续不受影响的工作。
      - name: 质量编排与完成判断
        body: |-
          Agent SHALL 确定受审范围，在委派前核实受审工作已提交并运行所需测试，确认通过。通过 CLI 创建委派，收齐并核实请求的独立意见，按原委派分别导入；不能以自评或优化者的验证代替必要的独立评价。按改进目标分组时，先处置各组发现，完成修正和必要复审，再委派对当前提交的独立整体评价。委派失效或没有取得必要评价时核实原因、安排补救，不据此认定实现有误。根据当前目标、实际代码及证据调查整轮发现，按实际影响解决偏差并决定复审；提交先后、祖先关系或意见写入次序均不证明问题已解决。

          Agent 在整体评价处理后按收益、成本、风险及进展决定是否优化、委派范围与后续投入。Optimizer 自行提交保留的独立改进。Agent 负责导入实际交付或记录确未执行的原因，安排已有缺陷与优化回归的处理，按累计影响和相应项目指导分别决定修正与优化后的独立复审。中断后更换写入者须先确认原写入者停止，无法确认归属和可靠接续时保护现场。

          Agent 负责最终验证范围及证据适用性，代码变化后重新判断受影响的验证。各项改进及共同效果有可信依据、约定的实施要求和适用模型承诺已满足、实施目标与修正均完成或经用户明确跳过、取得独立整体评价或用户明确要求跳过、已请求的评价全部返回且发现得到解决、必要验证通过且证据仍适用时，方可判断实施完成。遵循完成指导并按实际结果报告，交付归档还须用户授权。
      - name: 按需委派 Subagent
        body: Agent SHALL 按角色和任务委派，在约束范围内提供所需背景，接收反馈并判断归属和后续行动。请另一位 Subagent 接续委派时，主动说明已做到哪里、接下来如何推进。独立评价交给 Reviewer，可选的只读检查或行为保持改进交给 Optimizer。需要反复尝试或将产生大量输出的实验交给 Experimenter，只取回结论及证据路径；需要用户实时参与时由 Agent 自行执行，输出无论大小均写入文件，只读取和报告所需摘要。
  element:agent-tool-integration:
    declaration:
      identity: agent-tool-integration
      kind: element
      parent: project-tooling-configuration
      title: Agent 工具集成选择与维护
      definition: Agent 工具集成选择与维护是 CLI 为所选工具安装、刷新与同步生成制品提供元数据的能力。它维护各工具的 `skillsDir`、`agentsDir`、`agentFormat` 等路径与格式元数据以及工作流程引用的显式调用语法，使生成与更新行为在支持的平台上保持一致。
    sections:
      - name: 声明工具路径元数据
        body: |-
          Agent 工具集成 SHALL 为每个受支持工具声明 skills 生成路径、Subagent 制品路径与格式等元数据。

          - **查询工具元数据**

            - 系统按 tool ID 查找工具条目
            - 支持 skills 的工具暴露 `skillsDir`，支持原生 Subagent 制品的工具暴露 `agentsDir` 与 `agentFormat`

          - **不支持的工具**

            - 工具未声明所需元数据
            - 对应生成行为明确失败或跳过，不使用回退猜测
      - name: 跨平台路径处理
        body: |-
          Agent 工具集成生成的路径 SHALL 使用 Node.js path APIs 构造，不硬编码路径分隔符。

          - **Windows 路径**

            - 在 Windows 上构造 skills 或 agents 路径
            - 使用 `path.join()` 且结果与 Unix 平台逻辑一致
      - name: 使用显式的工具调用语法
        body: |-
          工作流调用提示 SHALL 只介绍全新安装后实际提供的 skill 入口。按 `workflowId` 识别已登记的阶段，从同一条目显式读取 `skillDirName`；不从阶段名拼接或猜测 skill 名称。

          Codex 使用 `$<skillDirName>`、Claude Code 使用 `/<skillDirName>`、Pi 使用 `/skill:<skillDirName>`。这些是工具调用 skill 的原生写法，不代表 Xirang 安装独立命令文件。没有已确认原生快捷语法时（包括 OpenCode），提示使用具名 skill，不依赖旧安装留下的 command 文件。

          通用工作流文档 SHALL 使用实际 skill 名称或自然语言请求；工具安装说明列出交付路径，不将旧命令目录列作安装目标。
  element:agent-workbench-projection:
    declaration:
      identity: agent-workbench-projection
      kind: capability
      parent: project-tooling-configuration
      title: Agent 工作台投影与同步
      definition: Agent 工作台投影与同步是息壤按所选 Agent 工具的能力生成和维护工作指导的能力。Agent 工作台包括公共与阶段 skill、Subagent 制品和共享 reference。该能力负责统一登记、工具适配、确定性生成、受管同步与一致性验证；具体角色执行和用户意图判断由相应参与者承担。
    sections:
      - name: Scope and Non-goals
        body: Agent 工作台投影与同步 SHALL 按 tools 能力交付公共/阶段 skills、Subagent 制品和共享 references，并承担跨制品的登记、确定性生成、受管同步及一致性验证。用户负责需要其裁决的设计决定。Agent 负责整体推进，Agent 与 Subagent 按各自职责和授权执行具体工作；工作台只提供指导，不代替参与者判断或执行。
      - name: Business Logic
        body: |-
          Agent 工作台 SHALL 从统一登记按工具能力生成各类指导，并在同步中保持内容一致性、用户边界及文件长度约束。

          #### 统一登记与交付

          setup/update SHALL 使用同一清单和共享生成流程交付 common、六个阶段 skills、适用 Subagent 制品及 references。阶段 ID 与 skill 名称/目录对应为 propose→xirang-propose、explore→xirang-explore、apply→xirang-apply-change、archive→xirang-archive-change、build→xirang-build、snack→xirang-snack，每个阶段登记一次。common 是公共入口，Reviewer/Optimizer/Experimenter 是 Subagent，不形成额外阶段；成员不由 profile 选子集，不另生成与其并列的命令入口。

          完整批次 SHALL 按项目从公共、阶段及适用角色的登记取得所需 references，写入前统一校验名称、来源和工具中立性，一次同步实际内容。无工具只交付公共集合。各工具按显式元数据使用其调用语法与角色格式。工具阶段只处理自身 skills、适用角色和受管清理。产物只落在项目登记位置，不向外部工具主目录发布。各入口应能独立取得依赖，完整的 Agent 工作台不交付孤立的共享指导。单工具独立同步或局部工作流须自行保证其所需引用齐备，不依赖其他工具先安装。每次调用重新核对当前来源和目标，不沿用上次成功状态。

          受管新增、覆盖、替换和删除 SHALL 按显式登记名称及受管依据定位，保留用户文件，不按前缀、glob 或名称模式猜所有权。工具能力、安装路径和格式由显式元数据提供；跨平台通过路径 API 定位逻辑等价的文件。

          工具特有改写 SHALL 在共享管线按制品类型、适用条件、阶段和优先级确定性执行。支持 skills 的工具直接生成 skills，skill 变换不调用 command adapter；生成入口不独立实现隐式改写。

          #### 内容分工与一致性

          common SHALL 由公共基础与 Agent 部分组成：公共基础提供 Philosophy、统一语义依据、identity 基本约束、改进与实施目标的区分、流程裁量边界、加载复用、大输出处理、配置使用核心、context 查询；Agent 部分提供阶段选择、当前阶段的行动与反馈边界、用户权限与回合推进（决策分级、授权原则、阶段计划确认、已有工作的复用、修订或重做、委派接续、推进与停止）、写制品前的配置规则入口及配置修改入口。Agent 读取完整 common；Reviewer、Optimizer 制品在生成时内联公共基础，不加载 common。用户可从 common 选择阶段，也可直接进入阶段并补齐 common；保留已选阶段，不循环加载。阶段 skills 承担各自入口和推进，Subagent 制品承担完整角色定义，references 承担完整专项指导。

          内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`，各工具目录不复制内容。为所选工具生成的 Agent 工作台使 Apply 与适用的 Reviewer 制品按工作条件指向同一项目根的诊断和代码退役 reference；Propose、Apply、Reviewer 与 Optimizer 可从各自的使用处取得统一的期望模型读取指导。受管交付不表示在阶段或角色入口预读。语义写作、默认分解方法、方法编写、实施与证据评价的共享指导（含测试质量和代码设计）、制品写作配置规则、配置修改、实验路由、Decision Record 机制和 Quality 指导各有唯一来源。动态数据分别通过 config project、status、quality status 查询；Agent 工作台按决策点通过 `config project --read` 取得普通修正复审与优化后复审指导；同一字段的默认文件虽由公共清单交付，不在 common 预读。静态复用不取消模型、Record、配置、Git 或 Quality 的适用状态检查。

          同一执行者在同一项目中可复用仍然有效且可用的指导。更换执行者、上下文丢失或指导变化时，重新取得所需内容，不无条件预加载全部指导。配置修改 reference 为 `.xirang/references/configuration/edit.md`，common 在用户修改请求时引导加载。更新保留项目方法、用户文件及显式 decomposition、correctionReview 与 optimizationReview 值。

          同一规范内容的工具投影 SHALL 行为等价，源模板与生成面同步。验证检查工作流登记、目录、导出、入口、公共依赖、读取路由、停止条件、权限和交接；普通散文或标题顺序不替代行为依据。

          #### 文件长度

          生成的每个 workflow SKILL.md SHALL 不超过 20,000 个字符，每个 reference 不超过 12,500 个字符。字符按 Unicode 码点计数，逐文件计算、覆盖所有已定义工具变体。超限诊断按文件与变体报告实际字符数、限值和超出量，按字符数降序；同文件同长度变体合并，不同长度分别列出。拆分/精简保持协议及可达入口，长度通过不证明行为改善。

          公共、阶段和 Subagent 制品 SHALL 从 hook 表交付各点的读取指令：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，阶段只读取本阶段的点，Reviewer、Optimizer、Experimenter 制品只读取自身角色点，不把内容复制进 Agent 工作台或模型。受管生成继续按显式名称登记替换，在 Windows、macOS、Linux 上保持相同语义。

          公共入口 SHALL 使使用 CLI 的 Agent 能按需取得同一份命令使用指导。日常操作采用可直接阅读的调用，显式保留决定信息范围的选项；需要程序消费时可选 JSON。安装与更新按相同登记交付。
      - name: Edge Cases and Exception Handling
        body: |-
          生成与同步 SHALL 对工具配置和能力定义不匹配给出可操作错误。不支持 Subagent 制品的工具不生成该类型，但仍交付支持的 skills/references，Project Build 不因缺少 Subagent 制品受阻。未登记或缺少受管依据的用户文件不得删除或覆盖；同名不构成所有权。不可用或失效指导不能凭已加载的历史记录替代，应重新取得所需内容。超限文件须明确报告，不能以目录总字符数掩盖单文件问题。

          登记冲突 SHALL 在写入前指出来源。共享目录不得经链接写入；共享交付受阻时不发布依赖它的 Agent 工作台。批次允许保留已成功的写入，工具级失败分别报告；所需替代内容未就绪时保留仍有用的旧指导。重跑以实际状态补齐。
      - name: Key Examples
        body: |-
          #### 统一 Agent 工作台的固定成员

          对同一工具配置执行 setup/update，得到 common 和六个精确 skill 名称，包括 xirang-apply-change、xirang-archive-change；支持 Subagent 制品的工具另有三个角色，入口均可解析。

          #### 工具变换与用户文件

          同输入及工具定义生成同内容；匹配变换不影响其他工具。目录中同名非受管用户文件保持原样，自定义 decomposition 值不变。

          #### Reference 唯一与按需加载

          普通读取配置直接使用 common；用户要求修改时加载项目根 edit reference。各工具均定位同一个可读 reference，不产生目录内副本。

          #### 独立文件限值

          skill 为 20,000 个字符，reference 为一行 12,500 个字符时均通过；在该 reference 末尾再加一个字符，只报告 reference 超限 1 个字符，不把两文件相加。

          #### 变体分组

          Explore 的 default/claude/codex 均为 20,341 个字符时合并报告，超限 341 个字符；Propose 的 claude/codex 为 20,404、default 为 20,380 个字符时分别报告超限 404 与 380 个字符。

          #### 不支持 Subagent 制品的工具

          工具只支持 skills：仍交付公共和阶段指导，Build 可通过 Candidate 编写、校验、确认与提升推进。

          #### 跨平台 hook 读取指令

          Windows 与 POSIX 的工具目录分隔符不同，但六个阶段的 `.before` 均有内容时，生成的六个阶段入口各自读取本阶段的点；Agent 工作台按平台路径 API 定位，用户自定义未登记文件不受修改。

          #### 公共基础内联到 Reviewer 与 Optimizer 制品

          对支持 Subagent 制品的工具执行 setup/update：xirang-reviewer 与 xirang-optimizer 制品包含与 common 公共基础相同的规则内容，不含加载 xirang-common 的指令，也不含阶段路由或用户权限与回合推进；修改公共基础源后 update，common 与两个角色制品同步变化。Experimenter 制品不含公共基础。

          #### 读取命令构成可达入口

          修正指导能通过 `--read correctionReview` 取得默认文件。若优化步骤误用同一字段，虽然两份文件都已安装，优化后复审指导仍不可达，验证须报告缺口。项目单独指定两份其他文件后执行 update，路径与文件保留，各入口读到自己的内容。

          #### 刷新同一 Agent 工作台

          用户选择的工具上已有受管的 Apply、Reviewer 和 Optimizer。刷新后从实施、处置和优化分别能取得相应指导，角色交付格式与 CLI 一致，现行 Agent 工作台不依赖受管旧指导。用户设置的角色模型、同目录未登记的参考文件不变。

          #### 全工具与独立交付

          Windows 与 POSIX 上对全部支持工具依次安装、普通更新、强制更新。每次共享规划、登记校验与内容同步各一次，不随刷新工具数增长。项目内实际入口与各工具登记完全一致，无已退役入口；外部空 `CODEX_HOME` 仍为空。每个 skill 和适用角色分别可取得其依赖，完整集合无孤立指导，工具内无副本。

          在各自的空项目单独安装 Claude、Pi、Codex、OpenCode 或仅支持 skills 的 Cursor，分别得到 `/`、`/skill:`、`$`、中性和中性调用方式，前四者角色分别为 Markdown、Markdown、TOML、Markdown，最后一种不产生角色；每次都能独立取得所需指导。
      - name: 指导源文件与组装
        body: |-
          息壤交付的静态指导正文 SHALL 以随安装包发布的 Markdown + YAML frontmatter 源文件维护，代码只负责读取与组装，不内嵌正文。源文件位于安装包 `guidance/` 下：`skills/<skill>.md` 对应 common 与各阶段 SKILL.md，`agents/<agent>.md` 对应 Subagent 制品，`references/<组>/<名>.md` 一一对应交付的 `.xirang/references/<组>/<名>.md`（含 `artifacts/` 下各制品写作指导），`fragments.md` 集中多处复用的短片段并按名称区分。一份交付文件对应一份源文件；只用一次的内容直接写入使用它的源文件；frontmatter 承载名称、描述等结构化信息。

          正文 SHALL 以单独成行的命名占位（如 `{{model-context-entry}}`）引入共享片段或程序生成内容，名称经代码中的显式清单解析为 `fragments.md` 中的片段或生成函数；不使用 HTML 注释或路径 include 表示引用。必须与代码保持一致的内容（如 Quality 命令及委派输入、各角色交付形状、阶段表）SHALL 由程序生成，不另建源文件。common 公共基础作为 `fragments.md` 中的共享片段维护，由 common 源与 Reviewer、Optimizer 源以占位引入，同一内容只维护一份。Reviewer、Optimizer 和 Experimenter 通过同一个 `delegated-responsibility` 片段取得委派职责：即使上下文中没有项目术语表，每个角色也能从自己的入口辨认自己是接受委派的 Subagent，Agent 是委派方。角色行动与反馈遵循 [Subagents](element:subagents) 的职责边界。Agent 的阶段职责在 common 的 Stage entry 处交付。跨角色共用的较长规则（如编码共享规则）交付为 reference，由片段给出一行读取触发，而不是把正文内联进多个制品。源文件 SHALL 以 Node.js path API 相对安装包根定位，在 Windows、macOS、Linux 上一致。

          - 源文件引用清单中不存在的占位名：生成失败，报告源文件与占位名，不交付含未解析占位的内容。
          - 清单中某条目未被任何源文件使用：一致性验证报告该条目。
          - 交付正文引用的 `.xirang/references/` 路径不在交付集合中，或完整的 Agent 工作台的某份交付 reference 未被任何 skill、Subagent 制品或 reference 引用：一致性验证报告该路径或 reference。对通过 `config project --read` 取得的默认指导，按实际字段和其登记路径核实引用；文件存在或登记在交付清单内本身不能证明入口可达。
          - 源文件缺失或不可读：报告该源文件路径，不以空内容代替。
          - `fragments.md` 中只有显式清单登记的片段名构成片段分隔；片段正文中的其他标题（包括形如片段名的小写二级标题）原样属于该片段，不截断片段。登记的片段缺失或同名片段重复时生成失败并报告片段名。

          - **片段内部标题不截断内容**
            - 公共基础片段内有一个未登记为片段名的二级标题 `## reuse`，其后还有大输出、context 查询与 Hook 作用域规则
            - common、Reviewer 与 Optimizer 制品都完整包含该标题及其后的全部规则
  element:apply:
    declaration:
      identity: apply
      kind: element
      parent: change-implementation
      title: Apply
      definition: Apply 是将获授权的 Change 落实为项目成果的活动。它结合项目现状实施约定方案，核实改进目标，组织独立评价、处理发现并判断完成。正式应用模型变化及归档属于 Archive。
    sections:
      - name: 以 Expected Semantic Model 为目标
        body: |-
          Apply SHALL 交付 [Change Plan](element:change-plan) 约定的成果，遵守本次实施约束，以 Expected Semantic Model 为项目目标状态。

          - **开始 Change Implementation**
            - 当前模型与 Delta 可推导 Expected Model
            - Apply 同时依据本次约定判断实现工作

          Apply SHALL 从首次实现和首次修正起，按计划与目标模型的全部适用承诺确定预期。对照当前实现与可用证据，追踪承诺如何兑现或失守，区分条件及其结果，识别受影响的依赖和须保持的既有行为。修改后复核这些判断、原有故障与组合结果。

          首次进入或恢复 Apply 时，Apply SHALL 先读取 Change Plan，再经 `xirang expected` 读取目标语义：先取改动索引，再结合设计中受影响及依赖的 Element 只为当前工作所需的 identity 取得期望内容，不再打开 Semantic Delta 文件或把当前 Contract 与 Delta 自行合并；current Semantic Model 有无语义内容走同一路径，不因首建增加前置检查。CLI 报告 Change 无效时不得把预览或未经校验的 Delta 当作可实施的目标。用户进入 Apply 即授权实现至 Step 6 输出；进入 Apply 的同一消息限定只读检查时，只做只读检查，不改项目。
      - name: 落实全部项目改动
        body: |-
          Apply SHALL 结合 Change Plan 与当前项目状态落实 Change 要求的全部项目改动。

          - **Change 含多个影响面**
            - 实现尚未覆盖全部目标语义
            - Apply 继续直到完整落实
      - name: 遵循现有 Tasks 安排
        body: |-
          Apply SHALL 优先处理可执行的 Required Corrections，再按 `tasks.md` 中目标的实际引用与验证方向推进，遵守用户明确要求的先后次序；对未指定顺序的目标 SHALL 根据当前代码与测试现状安排实施顺序、文件、测试动作、层级、命令和具体操作。Apply SHALL 不以这些现场判断修改已确认的目标语义或业务时序。

          Apply SHALL 按实际工作维护目标和需要跟踪的修正，可细化一层。完成以实现和适用的可信证据为准，修正未附引用 或 Verify 时也须核实适用承诺与证据。子项处置完毕不证明父项完成。用户明确跳过时保留任务、原有依据、已完成工作及跳过原因。若跳过会使改进或约束落空，请用户裁决，按需交 Propose 修订 Change。仅跳过某项验证时，按其余证据判断相应保证是否成立。

          - **Change 具有目标任务**
            - Apply 开始执行
            - 先读取 Plan 和相关目标承诺，再确定实际实施与验证方法

          - **用户指定目标顺序**
            - 任务排列及 Plan 明确目标 A 须先于 B
            - Apply SHALL 在 A 完成后推进 B
      - name: 处理 Required Corrections
        body: |-
          Apply SHALL 在修正或委派下一轮前综合调查整轮发现，核实实际证据、原因、影响、可选做法和代价。首次发现失守即分析根因及对其他入口、目标和已有行为的影响，按风险与现有证据确定调查范围和深度，一并修正已证实的同源问题。对照当前实现核实提前审查的发现，区分 Reviewer 报告、自行证实的结果与未决事项。

          按 Verification 与 Validation 的要求补齐必要证据，其余缺口标明未验证。所有已证实的越界或违约均须处理，依用户意图修正实现或由 Propose 修订 Change。沿用或改变历史承诺涉及实质取舍时，查清原约束的目的和当前影响，将确需裁决的问题集中交给用户。等候答复时继续无关且可独立确定的修正。证据不支持的评价保留原件并说明处置理由；纯实现质量机会交 OPT 评估。

          简单修正直接实施。需持续跟踪、跨步骤或可能跨会话的修正才写入 Required Corrections，同因发现可合并；声明无实施目标时保留该声明，另列修正。验证修正与实际影响后提交，按整轮累计影响、风险和证据决定复审。再次失守时先核对现行要求、上次修正的实际对象及其证据能证明的范围，查明无效或漏检原因，再决定修正、撤销或调整方案。
      - name: 产出可独立评估的项目状态
        body: Apply SHALL 交付已提交、可独立评估的项目状态及可复现证据。每个正常实施的 Change 至少取得一次独立整体 Review，只有用户明确要求时可跳过。单人评价或分组后独立综合均须覆盖改进目标和集成结果。并行各组按一轮处置，修正及必要复审后再独立评价当前提交的整体效果。改进及共同效果已有可信依据、本次要求和适用规范均已落实、实施目标和修正均已完成或按用户决定跳过、已请求的 Review 均已收回且发现已解决、必要验证通过且证据仍适用时，由 Agent 判断实施完成。完成后、总结前主动读取并遵循 `apply.after`，按实际结果与用户授权交接。
      - name: 提供可复现证据
        body: Apply SHALL 为当前项目状态提供可复现证据。Reviewer 无法从仓库取得或复现的证据存放在本 Change 的 Exchange，委派时在 Review Context 中登记文件路径、取得时的提交和简短说明。暂时不能取得的证据作为缺口说明，区分缺证与已证实的偏差。
      - name: 实现取舍与维护质量
        body: |-
          Apply SHALL 选择使职责与控制流清晰、使修改集中于相关位置的抽象与代码组织：Change 的各部分保持自身内聚，部分之间的依赖经显式、最小的共享机制，而非零散修改同一代码；避免增加对当前实现没有具体收益的结构。合理的提取、增加、合并或删除抽象均可；不以文件、函数、层数或代码行数直接判断优劣，也不为假想未来扩展增加结构。

          实现纪律 SHALL 保留对删除不必要代码、使用标准库或平台能力及直接表达的偏好。设计时考虑可测试性：相关条件能否建立、结果能否观察。难测时识别原因，因接口设计妨碍任一能力时改善接口。

          Apply SHALL 选择能完整兑现目标的高效实现，不以改动量最小为目标。缺陷修复须定位并消除原因，重跑暴露故障的检查，并验证契约要求的受影响行为；原反例转绿本身不能证明修正完整。

          Apply SHALL 在诊断缺陷或意外失败时核对契约、区分故障暴露处与应修复处；偶发失败的单次成功重跑不作为已修复的结论。现有职责全部或部分不再属于其当前实现位置时，在选择方案前区分应退役的专用实现和仍需保留的职责，并沿按旧、新要求行事的角色或组件的实际入口，对齐仍给出旧要求的位置。已移除承诺的专用实现必须在本次 Change 内退役；既有用户数据未获明确处置授权时保持不动。
      - name: 送审前按保证自查
        body: |-
          每次委派 Review 前，Apply SHALL 对本次受审工作依据共享的 Verification 与 Validation 指导进行自查（Self-review），先修正已证实的问题。按保证性质核实委派成果与现实风险，只复用对当前实现、条件和结果仍有效的证据。自查覆盖受审工作涉及的本次要求和模型承诺，不限于任务列举的内容。

          Agent 在实际受审提交上运行 Verification 选定的测试及所有适用的强制测试并确认通过。影响范围的不确定性纳入风险判断。在实际受审检出通过 CLI 创建委派，核对每份交付与委派范围后分别导入。实施目标已完成、提交且能独立验证，预期减少返工、降低风险或辅助后续决策的收益值得投入时，可在独立检出提前局部审查，继续实施其余工作。整体 Review 在各项改进已落实，实施目标与修正已完成、获准跳过或仅因暂不可得的证据而待办时发起。提前审查不替代整体判断。
      - name: 实施中的设计反馈与恢复
        body: |-
          Apply SHALL 在首次进入或恢复实施前核对整个 Change 的语义就绪状态。可能改变目标、范围或既定方案的未决决定、计划与目标模型相互冲突或不符合确认设计，以及缺失的必要制品阻塞进入实施。只开始已授权且整个 Change 就绪的工作。

          准备、实施、实验、修正和质量验证中出现的设计问题按 common 的 Decisions 判断。事实先查证；已确认意图能确定的处理直接落实并说明。需要用户选择且方案与后果已清楚时直接请求裁决，需要探索时返回 Explore。设计裁决交 Propose 记录，设计性制品的修订由 Propose 完成。进行中优先解决待决问题，在裁决前暂停依赖它的实施及追加验证，继续不受影响的工作。歧义影响判断时说明各合理解释及其后果，暂不作依赖该解释的结论。明确但明显不可行或代价失衡的承诺，依据当前目标如实评估既有证据，单独建议修订。正式返回实施时复核整个 Change 就绪性。

          恢复时在实际实施检出核对基线，结合任务、Git、Quality 与 Exchange 确认进展。按当前目标和提交重评受影响的实现、证据和独立意见，重开依据失效的工作，保留仍适用的进度，在原授权内继续。
      - name: Key Examples
        body: |-
          Apply SHALL 按以下场景核实实现、设计修订和恢复时的行为，遵守授权边界并复核实际影响。

          #### 已授权的两个候选样本

          用户已批准 G1、G3 的设计调整，要求“全程留在当前分支，不重开设计讨论、不动 G2，只跑已授权的两个候选样本。” Propose 同步裁决并完成校验，整个 Change 就绪后直接继续 Apply。不要求再回复“局部 Propose 后继续 Apply”。G1 旧证据与新目标不符时重新核实，G2 未受影响的进度保留。不能在授权内证明的结果如实报告缺口。

          #### 实验改变方案

          无头登录实验失败，需要重新设计时告知并返回 Explore。实验成功本身不允许修改设计。用户批准方案后由 Propose 修订，实施授权未变时返回 Apply。

          #### 暂停后发现矛盾

          恢复时已知用户确认的条件与现有目标不一致。暂停实施，已确定的修改交 Propose，需要探索的疑问先交 Explore。只有目标一致且整体就绪才继续。

          #### 自查发现真实偏差

          Agent 送审前发现受管祖先目录为符号链接时实现会经过该链接，违反目标。先修正原因并重新验证相关路径，再委派 Reviewer。

          #### 暂时缺证

          本次方案明确要求在真实站点验证自动登录。夹具通过，站点暂不可用。完成可独立进行的检查并标明缺口后可先审；所需证据取得前不能勾选该目标或宣布完成。

          #### 进行中的依赖与重新进场

          实施中发现一项明确承诺的代价与目标明显不相称。Agent 说明已有证据反映的偏差或缺口，优先推动修订，暂停依赖裁决的实现与追加验证，继续独立工作；若在裁决未决时正式恢复 Apply，整个 Change 未就绪，不能仅按已就绪的部分开工。

          #### 可测试性取决于实际障碍

          隐式全局状态导致无法建立目标条件或无法观察结果时，改善相关接口。现有接口已能核实公共行为、只是缺少跨步骤的证据时，补证而非强制重构。
      - name: 改进成果与证据
        body: Apply SHALL 按 [Verification 与 Validation 指导](element:agent-prompt-guidance) 组织测试、维护受影响的覆盖并取得证据，分别判断是否符合计划与目标模型，以及各项改进及共同效果是否在预期使用场景下满足用户意图。遵循项目及本次的验证要求，产生外部副作用须先获授权，必须由用户参与的操作集中提出。必要证据暂不可得时可带着明确缺口先审，继续能独立完成的工作；补齐前相应工作保持待办。
      - name: 集成委派的优化工作
        body: |-
          整体 Review 的发现处理后，Agent MAY 决定委派 OPT。Optimizer 在授权范围内独立发现、选择、实施并验证行为保持的改进，分项提交；只读委派仅交付建议和依据。Agent SHALL 导入实际交付、阅读摘要，依据实际结果和预期价值决定是否继续，确未执行时记录简短原因。

          OPT 结束时，Agent 根据优化后复审指导判断累计保留改动是否需独立复审，对最终验证负责。对优化前已经存在的缺陷按普通 Review 发现处理。优化导致的问题依 Git 证据局部修正或撤销并验证，保留其他可靠工作，无法确认恢复时交用户决定。
  element:apply-quality-integration:
    declaration:
      identity: apply-quality-integration
      kind: capability
      parent: apply
      title: Apply Quality Integration
      definition: Apply Quality Integration 是 Agent 将独立审查、发现处置、可选优化与完成判断衔接到实施工作的能力。它使每次处置对应实际受审状态和项目证据，不代替独立评价或用户对目标的裁决。
    sections:
      - name: Scope and Non-goals
        body: Agent SHALL 对受审工作、自查、委派范围、整轮意见处置、后续投入和最终验证负责。Reviewer 独立判断，Optimizer 按委派检查或改进，CLI 校验操作所需的确定性事实。Agent 自查和 Optimizer 自测均不能替代必要的独立评价。任务进度由 Agent 维护。
      - name: Business Logic
        body: |-
          **从实施进入审查。** Agent SHALL 在已提交的实施目标可单独验证、对后续返工、风险或判断的收益值得投入时选择早审，不要求先合入。各项改进已落实，实施目标和修正均完成、用户明确跳过或仅因暂不可得证据待办时请求整体 Review，缺口在委派上下文说明。只有用户明确要求才可跳过。

          **委派与收齐。** 每次委派 Review 前，按 [Apply 自查要求](element:apply) 评价本次受审工作、修正已证实的问题，并确认受审提交上选定和强制的测试均已通过。将仓库中无法取得或复现的证据存入本次 Exchange，在 Review Context 中登记路径、提交、简述及另列的已知缺口。通过 CLI 从受审检出建立委派，提供原始项目根、Change 名与编号，并按需提供 Reviewer 所需的补充背景。Windows、macOS 和 Linux 均由 CLI 按平台路径定位原始工作区与实际检出。

          提前审查在独立、干净、固定于受审提交的 detached 检出进行，实施可继续；导入相应意见且不再使用后移除该检出。其他审查保持实施检出和受审提交至意见导入完成，其间允许本 Change 的 Quality 更新。每份交付到达时核对委派与实际范围，在实施检出原样导入。默认一位 Reviewer 负责目标与整体。大型 Change 按提案中相对独立的改进目标名称分组时，并行各组构成一轮。部分意见到达后可先调查，待该轮意见收齐并导入后再修改受审工作。

          **整轮调查。** Agent SHALL 阅读摘要，按需取得原始交付；对影响决定的实质性发现直接查阅足够的原文及依据。修正或委派下一轮前，结合受审与当前提交、用户意图、目标和证据，综合核实该轮发现、原因、影响、可选方案和修正代价。提前意见对照当前工作核实。首次发现失守时分析根因和影响，依据风险和证据核查其他受影响的入口、目标与已有行为。区分所报告的情况、自行证实的情况和待决问题。每项实质发现均应能说明处置及其依据。

          | 核实结果 | 处置 |
          | --- | --- |
          | 已证实的实现缺陷 | 无需等待裁决时，在授权内消除原因，同机制的已证实问题一起处理。归因不同于评价时，用证据解释原故障。 |
          | 实现越界或违反计划或模型要求 | 依据当前意图查明哪一方有误，即使偏差很小也使两者一致。已确认意图足以确定的修订经 Propose 落实并说明。 |
          | 改进成果或重大风险缺少必要证据 | 主动补证，暂不可得时继续其他工作，缺口保持可见。默认对其他普通情况仅标明未验证，不单凭缺证阻塞。 |
          | 歧义影响判断 | 说明各合理解释对实施或评价的影响，先解决选择，再作依赖该解释的判断。 |
          | 承诺明确但似不可行或明显不相称 | 按当前目标核实已有证据和偏差，另提修订建议，优先推动裁决。 |
          | 证据不支持评价 | 保留原评价并用实际证据说明不采纳的理由。 |
          | 纯实现质量机会 | 交由 OPT 评估。 |

          **裁决与修正。** 对必须在原承诺和当前方向之间选择的事项，查明原约束的目的、是否仍适用和各选项的后果。涉及目标以外的既有行为时说明触发条件和范围区别。合并依赖同一决策的发现，集中说明需要用户判断的问题、对预期改进的影响和推荐理由。改进状态只在用户尚未知晓、状态改变或用户询问时说明。选项清楚时直接请用户裁决，需要探索时转 Explore。等待裁决期间暂停依赖裁决的实施及追加验证，继续可独立确定的工作。同轮已获裁决交 Propose 记录并按需修订，复用已有决定，返回后按当前目标重评影响。简单修正直接处理；需持续跟踪、跨步骤或可能跨会话时才维护 Required Corrections。核实修正结果及受影响行为后提交。

          **复审与收敛。** 处置完整轮后，按项目 `correctionReview` 指导判断累计修正。核对既有结论是否仍适用。默认存在重大风险或明显不确定性时独立复审；影响明确、低风险且证据充分时可依靠已有验证。确认原发现的修正优先续用原 Reviewer，反复未解决、怀疑盲区或重大风险需要第二个判断时可以换人。复审针对具体改动和实际影响，只有原结论大范围失效才相应扩大。补证、修改措辞或更换 Reviewer 本身不决定范围。项目可要求所有修正均复审，或在复审指导中约定轮次提醒。依据每轮实际进展、问题、风险和继续投入的价值判断收敛，默认不设轮次上限或提醒。

          **分组后的整体评价。** 处理分组发现时，先完成能独立确定的修正、验证和提交。按修正复审指导判断哪些分组结论仍适用、哪些修正需要针对性复审、哪些组需要重新评价。完成必要复审后，Agent 针对当前提交另建整体委派，引用相关分组及复审意见。默认续用一位组内 Reviewer，必要时另请一位。核实各项目标和集成结果均得到独立评价。

          **优化与完成。** 处理整体 Review 后可委派 OPT，首次覆盖整个 Change，后续可缩小。Agent 导入实际交付，按结果和预期价值决定是否继续。确未执行时记录简短原因。结束时单独按 `optimizationReview` 判断累计保留改动。改进及组合结果已有可信证据、计划与模型要求均已兑现、适用任务均已完成或经用户明确跳过、已有独立整体评价或用户明确要求跳过、所请求的 Review 都已返回且发现得到解决、所需验证通过、必要证据充分并仍适用时，Agent 才可认定实施完成。随后在总结前读取并遵循 `apply.after`。

          **恢复。** 核实实施基线，结合任务、Git、Quality、Exchange 和当前目标确认工作进度。按需读取已导入的原始意见及其提交，核对用户裁决和修订结果。检查已交付而未导入的资料，核实适用性并续办未竟工作。既往进展和证据仍有效时复用；用户明确要求从头验证则保留历史，在当前提交上重新整体审查。
      - name: Edge Cases and Exception Handling
        body: |-
          Agent SHALL 按以下条件处理不完整或失效的依据：

          - 无关的未提交改动影响委派时，暂停该委派，请用户决定如何处理。委派无效、受审检出或提交不符时，先核实正确位置和提交，按仍需的范围重新委派。文件送达但导入失败时保留原件，修复后按同一委派重试；不能恢复的缺失意见重新取得。已有正式评价不因 Exchange 丢失而失效。旧格式或损坏记录保留原件，向用户说明诊断。
          - 缺失结果不算已审查。等待超时不代表失败。已开始整体 Review 时仍可收到提前审查意见，逐条导入并核实其对当前实现的影响，不能凭到达先后、Git 祖先关系或其他评价认定问题已经解决。
          - 同一保证修正后再次失守时，再次修改前对照当前要求、前次修正的实际对象与证据证明的范围，查明复发原因，重评共同机制和方案的适用性。修复或撤销引入回归的改动，复核原故障和涉及同一机制的其他相关情况。投入明显不相称时说明取舍和建议，交用户决定修订目标、换方案或继续投入。
          - 仅跳过验证步骤不取消目标。跳过会使目标未被实现时须经 Propose 修订；跳过的历史引用不能证明已兑现承诺。显式声明无实施目标的 Change，仍须核实实际改进与修正。
          - OPT 报告的原有缺陷按普通发现处理。保留的优化造成问题时按实际提交局部修正或撤销，验证并保留其他可靠工作。中断不代表已交付。可接续的 OPT 由 Agent 说明恢复原委派、进展和下一步，接手者核对原起点以来的提交、现场和证据；归属不明或不能确认可靠恢复时，停止受影响的工作并向用户说明证据。
      - name: Key Examples
        body: |-
          以下场景 SHALL 对照实际委派、项目行为、原始意见和处置结果判断。

          #### Windows 与 POSIX 上的两处根目录

          原始根为 `C:\repo`，实施工作树为 `C:\repo\.worktrees\demo`。普通 Review 在原始根误建委派被拒，Agent 改在实施工作树建立委派，仍以原始根定位资料。对 `/repo` 与 `/repo/.worktrees/demo` 结果相同。委派错误不构成实现评价。

          #### 部分意见与提交变化

          提交 A 的两组独立委派只导入第一组时中断。恢复后不能用第一组替代第二组或整体判断。若第二组对应的受审 HEAD 已变为 B，该委派不能改绑，针对实际改动重评适用范围并补齐必要评价。A 的原始评价保持原样。

          #### 分组后先修正再综合

          两组并行审查 C1。先到的意见指出 Record 写入缺陷，Agent 导入并调查，另一组仍在审查时保持 C1。收齐并导入后修正原子写入、验证并提交 C2。默认策略要求独立复审修正与实际影响；若只有一组的原判断大范围失效，重评该组，保留另一组仍适用的依据；若两组都依赖被修正的写入机制且原判断均大范围失效，则重评两组。完成所需复审后，另建引用相关意见的整体委派，核实当前提交的端到端结果。其间中断，恢复时不能把分组或复审意见当作已有整体评价。

          #### 早审与晚到意见

          G1、G2 建立可独立验证的共享机制，G3、G4 会复用该机制。Agent 委派 Reviewer 在独立检出审查 C1，同时继续实施。C2 的整体评价已导入，早审才指出 C1 的缺陷。Agent 仍导入 C1 的评价，核实该问题在 C2 是否成立。若仍成立则修正、验证并判断复审；不能仅凭已取得整体意见完成。

          #### 整体审查期间收到早审缺陷

          提交 C2 正在实施检出接受整体 Review，独立检出的 C1 意见此时返回。Agent 可导入 C1 的意见并核实影响，保持 C2 受审状态，待整体评价导入后再落实仍需的修正。若 C1 与另一分支合入 C2，两边各自拿到的局部意见仍不能证明 C2 的集成结果。

          #### 早审的收益

          前两个目标建立后续八个目标会共用的机制，独立早审能避免大量返工，值得安排。若各项相互独立，或只剩最后一项且后续无法受益，不因目标重要而加审。

          #### 首次发现就核对同一机制

          一条意见只报告错误消息带出原始正文。Agent 沿同一诊断机制检查 Contract 标识、Record 补丁及别名键对应的入口，核对文本、JSON、修复信息和失败后原件。已经证实的同因问题一起修正，并核对直接书写的同名键仍可用于定位。不能假定未经核实的入口也有问题。

          #### 同一承诺再次失守

          第 14 轮发现恢复中的 Build 会经过快照路径上的符号链接，之前修正仅处理了被点名的路径。Agent 核对覆盖、复制、校验、提升共用的处理方式与祖先目录对结果的影响，查明漏检原因并整体解决已证实的问题。轮数本身既不触发用户裁决，也不能代替必要复核。

          #### 可独立修正与待裁决事项并存

          同轮两条发现依赖同一项历史约束是否继续适用，另一条是独立的明确实现缺陷。Agent 核实整轮后将前两条合并，说明取舍和对改进的影响；等待用户时修正第三条。决定落实后针对整轮累计修正判断复审。

          #### 本次范围外的现有行为

          用户已获知改进状态且没有变化。Reviewer 发现配置文件为项目内符号链接时 setup 失败，该行为不属于本次承诺。若确需用户决定是否扩大范围，Agent 说明触发条件、既有行为与本次目标的区别及取舍，不重复已知的改进状态。

          #### 误判和微小偏差

          Reviewer 称输入为空时未报错，实际受审入口已明确拒绝该输入。保留评价并说明反证。另一个入口证实违反 Contract，影响虽小仍需解决，不能因成本较高而自行接受。

          #### 恢复后核对裁决

          已导入意见中的一个范围问题尚未提交用户就中断。恢复时摘要没有原文，Agent 从历史取得该问题，核对目标和现有依据，确有取舍才请求用户决定。若已有裁决且修订已正确落实，则不重新询问。

          #### 措辞修订与实际行为变化

          意见针对 A，Propose 在 B 澄清措辞。先前判断仍适用、影响明确且已有充分证据时可继续，不另建评价。若 B 改变验收结果且存在重大风险，则按新承诺修正或补证，默认独立复审受影响的工作；原意见仍属于 A。

          #### 多轮修正与更换人选

          第一次修改只修正诊断字段名且已从实际入口核实，默认可不再委派。后续修改 Record 原子写入，默认需复审；原 Reviewer 已多次漏掉相同机制时可换人，复审仍针对该改动和实际影响。项目若明确要求每次修正复审，则字段名修正也要委派。

          #### 只读交付与累计影响

          Optimizer 实施并提交了多个入口依赖的 Delta 解析改进，随后一次只读检查没有保留新改动。两次交付都导入，仅后一次无改动。OPT 结束时按优化后策略判断累计改动，默认仍须独立复审共享解析机制。

          #### 无实施目标时的证据缺口

          `## Goals: none`，用户选择先审查，已导入整体意见，但缺少该项目明确要求的真实登录结果。两组待办均为零也不能执行完成 Hook。补齐证据并判断原意见是否仍适用。

          #### 恢复后的完成判定

          目标全部勾选，R1 的修正已提交，但本次约定验证依赖的外部环境尚不可用，整体意见已指出缺口。保持 R1 待办，继续补证。取得证据并核实适用范围后，根据风险决定是否复审，处理完所需工作再执行完成 Hook。
  element:apply-workflow:
    declaration:
      identity: apply-workflow
      kind: element
      parent: apply
      title: Apply Workflow
      definition: Apply Workflow 是 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及 Subagent 的工作协议各由相应指导承担。
    sections:
      - name: Apply 完成时输出 archive 指引
        body: |-
          Agent SHALL 在各项改进及其共同效果已有可信依据、计划的实施要求与目标模型的适用承诺已兑现、全部实施目标与 Required Corrections 完成或经用户明确跳过、已取得独立整体 Review 或用户明确要求跳过、已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时判断实施完成。随后在总结前主动读取并遵循 `xirang hooks --read apply.after`。

          总结只提供用户尚未获知或发生变化的信息：两组进度、实际审查与跳过情况、发现如何解决、优化结果或未执行原因、仍有的问题和证据缺口、最终验证依据。继续使用同一实施工作区和分支，工作树由后续授权的 Git 操作处理。已获归档授权时进入 Archive，否则在末句用实际 Change 名提示 `xirang-archive-change`，由 Archive 负责后续交付检查。
      - name: 记录 Change 基线
        body: Apply SHALL 在准备后、实施前于选定的实际实施检出运行 `xirang quality baseline "<name>"`，在任何转移提交前记录基线。首次记录默认取 HEAD；交接已指定实现起点时以 `--base` 保留该起点。在没有 Change 隔离记录的 linked worktree 中，须同时以 `--exchange-root <sourceRoot>` 指定经核验的 Exchange 所属 checkout 根。若未提交的修改仅涉及本 Change 目录和绑定 Record，可直接记录。若列出其他未提交路径，询问用户纳入或停止，只有用户选择纳入时才保留原起点并带 `--include-dirty` 重试。建立基线时保持原件。已有基线时只核对实际检出与分支，不因 HEAD 推进而改写。恢复时在当前检出核对；位置不符则暂停，在记录的实施检出与分支恢复。
      - name: 提交说明按用户指导
        body: Apply 期间 Agent 的每次提交 SHALL 按 `xirang config project --read git.commitGuide` 输出的指导编写提交说明；该配置未设置或文件不可读时按常规约定撰写简洁说明。框架不规定提交说明的格式。Optimizer 按同一项目指导为自己保留的改进分项提交。
      - name: 按问题性质转入探索或修订
        body: "`xirang-apply-change` SHALL 按 common 的 Decisions 区分证据可查明的事实、可独立推导的处理和需要用户裁决的设计问题。需要探索时读取 `.xirang/references/explore/return.md`；直接获得设计裁决或需修订 Change 时转 Propose。该规则适用于准备、实施、实验、审查、修正与恢复。进行中优先解决待决事项，暂停依赖裁决的实施和追加验证，继续无关工作。返回实施前核实整个 Change 就绪、实际检出和基线，依据修订后的目标重评实现与验证。仅继续已获授权且仍适用的工作。"
      - name: 准备与恢复
        body: |-
          `xirang-apply-change` SHALL 先确定并告知实际 Change，通过 `xirang status "<name>"` 取得制品路径和进度。`blocked` 或缺少必要制品时，指出形成制品或清单的具体缺口并交 Propose。加载共享模型上下文，先读完整 Plan，再按 `model/expected.md` 结合 `xirang expected` 索引与设计指向的对象读取改动及不变的依赖。核对全 Change 与已确认设计，不能把 `ready` 直接当作语义就绪。任务进度只描述任务本身，Dashboard 以 “Tasks Done” 标示任务全部完成的分类。

          恢复时以实施基线、`tasks.md`、Git、Quality 与本次 Exchange 判断已完成的工作。缺少判断所需的评价细节时读取正式历史，对照已确认决定及其实际落实情况。从第一个尚未完成的适用步骤继续。接续中断且未交付的 OPT 时，向原执行者或接手者明示恢复原委派，交代进展与下一步；已有交付文件时先核实并处理原件。用户明确要求从头验证时保留已有历史，针对当前已提交状态重新取得独立整体评价。
      - name: 实施与证据
        body: Apply SHALL 在进入 Implementation 时读取 `.xirang/references/apply/implementation.md`，处理任务文件时读取 `.xirang/references/artifacts/tasks.md`，按实际需要加载适用的诊断、退役或实验指导。修改前，以计划和目标模型的适用承诺对照当前实现与可用证据，追踪实现如何满足或违反承诺，识别受影响的依赖、需保持的既有行为和能揭示失守的证据。修改后按 Verification 与 Validation 评价更新后的实现，包括受影响的依赖和须保持的既有行为，确认原有故障已解决。仅复用对当前实现、适用条件及结果仍有效的证据，区分已发现的问题与已验证的修复。配置、schema、模板和指令的证据来自运行时或生成面消费者。
      - name: 审查与优化的进入时机
        body: |-
          Apply SHALL 在相应决策点提供指导。实施中可为已完成、已提交且可独立验证的实施目标安排提前审查，前提是对剩余工作的收益值得额外成本。其余实施可继续。各项改进已实现，实施目标和修正均已完成、经用户跳过或仅等待暂不可得的证据时，请求整体 Review 并在 Review Context 记录缺口；用户明确要求跳过时尊重该决定。单个目标完成不自动推进整个 Change。

          实际委派时使用 `quality/review.md`；处理意见或自查发现同一保证再次失守时使用 `quality/review-findings.md`。处理整轮发现后按 `correctionReview` 判断是否需要复审。并行各组为一轮，修正及必要复审后另行委派当前提交的整体评价。整体审查处理后可通过 `quality/optimization.md` 委派 OPT，结束时按 `optimizationReview` 判断累计保留改动是否需要复审。完成判断与交接由 `apply/output.md` 承担。
      - name: Key Examples
        body: |-
          以下场景 SHALL 核对实际恢复位置与后续动作。

          #### 初次进入与恢复位置

          仅 Change 自身制品与绑定 Record 未提交时，记录基线不询问用户。另有无关文件时，用户选择停止则不纳入。已在工作树记录基线却从原始目录恢复时，核对失败，不能用原始目录重记基线。

          #### 继续已提交的审查工作

          G1 已完成、G2 仍需实现，G1 早审正在进行，继续 G2。之后整体评价已导入、修正 R1 待办时中断。恢复后先从原始意见和实现核对 R1，继续未完成的修正，不因已经有整体评价而直接完成。

          #### 完成判断与交接

          用户只授权 Apply。目标完成、必要证据充分、各项审查及处理完成，Agent 未运行 OPT 并记录原因。此时先读取完成 Hook 再总结，末句提示实际 Change 的归档方式，工作区与分支保持不变。用户已授权 Archive 时从同一位置进入归档。

          #### 任务进度不等于实施完成

          所有任务已完成，整体评价尚未返回。只报告任务已完成，不触发完成 Hook。Dashboard 按任务分类时使用 “Tasks Done”，不把它标成 “Completed Changes”。
  element:archive:
    declaration:
      identity: archive
      kind: element
      parent: change-realization
      title: Archive
      definition: Archive 是按用户授权结束活动 Change 的阶段。交付将校验通过的 Semantic Delta 应用于当前 Semantic Model 并归档原始制品，放弃只归档。Archive 协调模型写入与制品归档的共同失败处理、独立的本地资料归档和交付后的交接，不代替实施判断或提供历史撤销。
    sections:
      - name: 原样归档 Change 制品
        body: Archive SHALL 原样归档活动 Change 和当时仍绑定的活动 Record。只核对移动所需的绑定和路径，不复核记录落实情况；未绑定记录保留活动。归档不创建、重算或覆盖其他制品，目录内已有文件随目录原样移动。
      - name: 归档模式与授权
        body: |-
          Archive SHALL 通过同一入口响应用户明确授权的交付或放弃。交付前按 [Change 制品边界](element:change) 核对完整性、两组任务及子项、整体 Review 情况。说明不完整的制品、待办与已知原因、合法跳过及其原因，以及既未取得也未经用户要求跳过的整体 Review。清单无效或不可读时说明无法可靠判断。有上述缺口时须在用户知情后取得继续交付的确认；已授权的跳过不需再次批准。未获授权不写模型或移动制品。归档本身不以独立审查或优化为条件。

          交付校验并应用 Delta，归档至 archive 的日期目录。放弃在任意进度下均可选择，只提示可核实的已勾选目标进度，确认后归档至 archive/abandoned 的日期目录，不应用 Delta、不回退实现、不触发合并或清理。需要 CLI 确认时默认不继续，`--yes` 可代替交互但保留提示。
      - name: 交付与失败边界
        body: |-
          交付 SHALL 在一次调用内核实 Delta、完整目标和写入基准，应用实际模型差异并完成正式归档。归档范围外的未提交改动阻止交付。预览和交付使用相同的 Section 解释，仅检查本次新增和修改的目标 Section 正文是否为空；保留作者的 Markdown。非法操作在写入前拒绝。尚未建模时只有完整合法的首个目标可建立模型，放弃不创建 current Semantic Model 目录。

          发生可捕获的正式移动失败时，撤回本次模型写入和移动，保留活动 Change、绑定 Record 和非本次创建的目录。不承诺跨进程恢复。交付或放弃正式归档成功后，在同一次调用内以同一日期和名称在原始工作区独立归档本次 Exchange，报告容量提醒；本地失败保留原件、给出警告，不撤回正式归档。查询已有归档时不重复执行。

          归档命令不执行 Git 提交。新交付由承担 Archive Role 的 Agent 单独提交本次模型同步、Change 与绑定 Record 的归档及活动路径删除，排除无关工作。提交成功后才按实际回执和提交继续合并与清理；失败保留归档并报告已归档、未提交。成功交付后的业务修改须另起 Change，即使恢复旧行为也保留期间其他改动与归档历史，不提供撤销归档命令。
      - name: Key Examples
        body: |-
          以下结果 SHALL 以实际制品和工作区为准。

          #### 原件随行

          C 含已有旧版呈现文件，绑定 r1，r2 未绑定。交付或放弃后原文件字节不变，不生成其他呈现文件；r1 随 C 归档，r2 仍活动。若 C 原本没有呈现文件，结果也没有。

          #### 正式归档与本地资料分离

          在实施 worktree 交付。绑定记录移动失败时，模型和本次移动一并撤回，原始工作区的 Exchange 不动。正式归档成功而原始工作区的本地目标已占用时，保留原件和既有目标，报告本地警告，仍可提交交付结果；不等合并后再处理本地资料。
  element:archive-role:
    declaration:
      identity: archive-role
      kind: element
      parent: agent
      title: Archive Role
      definition: Archive Role 是 Agent 按用户决定编排交付或放弃时承担的角色。它核实交付前应告知的事实与授权，调用 CLI 归档，按实际回执处理新交付的提交与后续工作。它不重新判定目标语义、执行独立评价或代替 CLI 转换状态。
    sections:
      - name: 不重新判定目标语义
        body: |-
          Archive Role SHALL NOT 重新判定 Change 的目标语义。

          - **Agent 编排已验证 Change**
            - Archive 消费 Semantic Delta
            - Agent 使用既有目标而不改写意图
      - name: 不替代 CLI 原子转换
        body: |-
          Archive Role SHALL NOT 手工重做 CLI 提供的原子状态转换。

          - **Archive 需要改变规范状态**
            - CLI 提供对应确定性操作
            - Agent 使用 CLI 而不直接模拟转换
      - name: 交付前的知情确认
        body: |-
          Archive Role SHALL 按需取得提交指导，通过 `xirang status "<name>" --no-records` 核实适用制品、两组进度与已导入的 Review；有任务文件时核对 Goals、Required Corrections 和子项的实际勾选及原因。已有仍适用的信息可复用。分组目标评价或提前审查不代表已有整体评价。无法核实质量事实时保留原件，说明诊断及无法确认的范围。

          交付前向用户列出未完成的制品、每项待办和已知原因，原因未知时说明未知；同时展示已跳过的工作及其理由，随父项跳过的子项可沿用父项理由。任务清单无效或不可读时，说明问题及无法可靠判断的范围。未取得整体评价且用户未要求跳过时，告知这一情况。说明影响交付的已知风险，若用户尚未针对这些情况批准交付，合并询问是否仍要交付。仅有已授权的跳过时不重复请批；跳过不计作完成或已审查。
      - name: Key Examples
        body: |-
          以下情况 SHALL 区分交付授权、实际进展和独立评价。

          #### 同时存在待办和跳过

          已有整体评价，G1 待办，子项“核实导出结果”因环境不可用待办；G2 因用户取消而跳过，R1 待办且原因未知。Agent 列出 G1、子项及已知原因，说明 G2 和跳过理由，列出 R1 并说明原因未知，只针对待办询问是否仍交付。用户拒绝时不归档。若所有待办已解决且无其他缺口，不因 G2 再问。

          #### 缺少文件与明确无目标

          提案、设计和差量齐全，用户要求跳过独立 Review 并直接交付。无论如何形成，缺任务文件均须告知缺口，取得针对缺口的授权；`## Goals: none` 且无其他缺口时不因此再询问。

          #### 仅有分组评价

          两组目标意见均已导入，尚无整体评价，也未要求跳过。即使所有任务已勾选，仍告知未取得整体评价并请用户决定。用户在知情后批准直接交付，回执只证明归档成功，不能报告已经整体审查。

          #### 已有记录无法读取

          旧版活动质量记录无法解析，用户没有要求跳过整体 Review，也无其他可靠的审查依据。Agent 说明诊断和无法确认的审查情况，询问是否仍要交付。用户明确批准原样归档且其他交付条件均满足，归档保留原始记录，不将未知状态报告为已审查。

          #### 交付后提交被拒

          正式归档成功，Git 拒绝提交。报告已归档、未提交及原因，保留原归档，未进入合并清理。再查询返回已有路径时，不重新发起归档提交或重放 Hook。
      - name: 通过 CLI 编排 Archive
        body: |-
          Archive Role SHALL 明确目标 Change 和用户授权。默认交付，名称不明时询问。用户明确要求放弃时直接进入放弃流程，目标不明可交互选择或询问。已归档时只查询既有位置。交付使用 `xirang archive "<change-name>"`，放弃加 `--abandon`。需要确认时只在用户已批准相应情况后使用 `--yes`。归档期间保持相关路径独占。交付因范围外未提交改动受阻时，只单独提交可确认属于本 Change 的实现，无关工作留给其所有者；不能区分时停止。

          取消、失败或仅返回既有位置时报告结果并停止。放弃只按实际回执报告归档位置、已知进度及 Exchange 提醒，不进入交付检查、提交、合并或清理。
      - name: 限定 Archive 制品处理范围
        body: |-
          新交付成功后，Archive Role SHALL 依据实际差异、归档位置与回执列出的本次移动记录（JSON 为 `data.movedRecords`） 单独提交模型同步、Change 与移动的 Record，包含被跟踪的活动路径删除。保留无关暂存和工作区改动，归属不明时停止。不保存 Record 正文基准或独立克隆比对，不查已删除或改名 Record 的历史绑定，其处置由移动、改名或删除者负责。

          提交说明遵循 `git.commitGuide`，取材于本次实际内容、提案和必要的设计。逐文件指导下归档目录与模型同步各列一项；指导不列文件时不额外生成清单，不复述整个基线以来的实现。没有可读指导时按常规简述。提交失败报告“已归档、未提交”，保留归档，不重跑归档或合并。提交成功后按回执中的 `archive.after` 和实际提交继续，报告执行结果。

          交付摘要说明 Change、schema、归档位置、实际整体 Review 状态、模型同步结果，转达 CLI 警告和 Exchange 提醒。区分取得整体评价、用户要求跳过和未取得。只报告有依据的审查与测试事实，不把提交、合并或分支删除归于 CLI。核心模板不设 Archive Commit、Agent Git Follow-up、Merge Strategy 或 Cleanup Responsibility 行；不另行安排归档准备、合并说明或事后 Git 核对。
  element:artifact-workflow-commands:
    declaration:
      identity: artifact-workflow-commands
      kind: capability
      parent: deterministic-operations
      title: Artifact Workflow Commands
      definition: Artifact Workflow Commands 是建立和查询活动 Change 的 CLI 能力。它管理创建边界，按统一制品依赖呈现当前状态、进度与缺口，与静态写作指导及独立评价内容分开。
    sections:
      - name: Scope and Non-goals
        body: 命令面 SHALL 负责创建 Change、报告制品依赖和实现推进概况；不生成写作指导或独立 next 命令。
      - name: Business Logic
        body: |-
          `new change` SHALL 通过程序化创建能力校验 kebab-case 名称及唯一性，在项目的 `.xirang/changes/<name>/` 按需创建父目录和活动目录，建立稳定 UUID 与 Exchange owner，按 `--description` 写 README.md。创建不加载制品定义，标识资料不计入形成制品。Windows、macOS 与 Linux 使用平台路径 API，名称不是路径。

          `status` SHALL 只读加载统一的[制品图](element:artifact-graph)，空壳和两条形成路径均要求 proposal、design、semantic-delta 和 tasks，`applyRequires` 为 `["tasks"]`。不以 `.xirang.yaml` 选择定义、任务布局或形成要求。

          JSON 的 `data` SHALL 按 [Status Command](element:status-command) 的分块交付：`change`、`workflow`（有效项目 schema，默认 semantic-model）、`formation`、`implementation`、`quality`、`records` 与 `blockers`；不提供 `isComplete`、`state` 或 `gaps`。每项制品给出 done、ready 或 blocked、缺失依赖、outputPath 与实际存在路径。semantic-delta 表达三分区范围及各分区文件数，任一分区的差量或 `.delta-noop` 可满足；逐文件路径在 `--files` 中给出。缺口作为 blockers 给出，不嵌入正文。目标语义由 `xirang expected` 投影。

          文本给出可直接判读的 schema、适用制品、依赖与 applyRequires、状态、两组进度和具体阻塞项，以 `done`、`ready`、`blocked` 字样标识制品状态。交互终端支持颜色时，文本状态标识 MAY 使用 green（done）、yellow（ready）、red（blocked）。`--no-color`、NO_COLOR、JSON 或非交互调用 SHALL 不输出 ANSI 颜色。非交互调用不显示 spinner、加载进度或成功装饰。

          静态制品定义、写作指导和模板由按需加载的 skill/reference 提供。`config project` 提供当前有效配置，`status` 提供制品与进度，`quality status` 提供当前质量详情。CLI 不注册 instructions 命令或另一聚合上下文命令。缺少必需制品、目标声明缺失或已有任务文件不合法时，Apply 根据具体缺口返回 Propose 调和输入。创建和状态命令在帮助中标明 experimental。
      - name: Edge Cases and Exception Handling
        body: 非法名称、重名或定义损坏 SHALL 定位报错。定义损坏不阻止创建；创建失败不能覆盖既有 Change。两命令拒绝 `--schema`，不新建或解释 `.xirang.yaml`，CLI 不提供 schema、schemas 或 templates 命令。
      - name: Key Examples
        body: |-
          以下场景 SHALL 以Artifact Workflow Commands 的实际输入与结果判定。

          #### 依赖发现

          new change add-feature 创建活动目录、UUID 与对应 Exchange owner，但不创建形成制品；重名或 Add Feature 失败。空壳 proposal ready，其余缺依赖，整体 blocked。已有 proposal 和 design，无差量或标记时 tasks 缺 semantic-delta；仅有关系差量即可满足此依赖并列路径，缺 tasks 仍 blocked。

          #### 单一定义

          定义损坏时可创建带描述的目录，随后 status 报错并指出定义路径；定义正常时 Change 内 schema: bootstrap 不影响结果。

          #### 同一内置定义下的两条形成路径

          a 与 b 都有提案、设计和关系差量，缺 `tasks.md`，即便 b 留有 `formation: implementation-first`，两者均 blocked。补上合法 `## Goals: none` 后均 ready。删去唯一差量且无空标记则缺 semantic-delta。

          #### 程序化创建与名称边界

          `add-user-auth`、`add-feature-2`、`refactor` 校验返回 `{ valid: true }`；`Add-Auth`、`add auth`、`add_auth`、`add-auth!`、`-add-auth`、`add-auth-`、`add--auth` 返回 `{ valid: false, error: "..." }`。在 Windows 空格项目目录和 POSIX 项目中缺父目录时合法创建补齐路径，重名和非法名调用分别抛出已存在或校验错误。
  element:authoring-conventions:
    declaration:
      identity: authoring-conventions
      kind: element
      parent: references-home
      title: 共享语义写作指导
      definition: 共享语义写作指导规定如何把项目意图组织为可独立理解、相互协调、可持续维护的模型。它面向建模与演进中的作者；业务行为的推演由专用指导细化，Agent 工作台的安装与载入由参考交付机制负责。
    sections:
      - name: Progressive Rigor
        body: |-
          息壤 conventions SHALL 默认保持轻量，只在风险或协调复杂度要求时按比例提升严谨度。

          - **Routine change specification**
            - change 是本地且低风险
            - authors 使用简洁、behavior-first Sections，最小仪式

          - **High-risk or cross-boundary change specification**
            - change 跨团队、跨仓库、破坏 API contract、迁移密集或安全/隐私敏感
            - authors 按比例增加细节与显式验证期望
      - name: Structured Format for Behavioral Contracts
        body: |-
          Element Contracts SHALL 使用一致、可解析的结构；每份 Contract 通过其宿主 Element 单元自声明绑定唯一 owner。

          - 在 Element Contract 中记录规范语义时，SHALL 使用 level-3 heading 格式 `### Section: <标题>`，正文直接陈述目标行为或保证。
          - Section 标题 SHALL 描述持久、可验证的规范承诺，并保持简洁。
          - Section 正文 SHALL 使用最能完整表达该 Section 语义的载体；规范 SHALL NOT 强制单一载体，也 SHALL NOT 要求固定的子标题结构。组内 MAY 使用自定子标题组织内容，子标题不构成 identity。
          - 需要具体情境补足规则时，SHALL 在 `### Section: Key Examples` 中以按情境命名的四级标题写出 [示例](element:example)。
          - 示例 SHALL 表达可观察的结果，仅针对本次演进的实现选择与排除、方案取舍及其理由由 `design.md` 承载，实施工作由 `tasks.md` 承载。

          编写示例代码 SHALL 使用 Markdown 代码围栏。Markdown 块外的普通段落按正文理解，不按 HTML 标签推断作者意图。
      - name: Header-Based Section Identification
        body: |-
          Section 标题 SHALL 作为 current Semantic Model 与 change-local 源之间的 unique identity。Section operation vocabulary SHALL 只有 `ADDED`、`MODIFIED`、`REMOVED`。

          - 处理 delta changes 时，SHALL 使用 normalized exact `### Section: <标题>` header 匹配；normalization SHALL 为 trim 后 case-sensitive equality。
          - Section 标题变化时，change SHALL 在 REMOVED section 声明 old title，并在 ADDED section 包含 new title 的完整目标 Section；MUST NOT 使用 `## RENAMED Sections`，因为标题即 identity。
          - 创建或修改 Sections 时，target Contract 内 SHALL 不存在 duplicate normalized headers；validation SHALL 将 duplicates 报为 error。
      - name: 变更内 Contract 表达目标稳态
        body: |-
          Change-local Section Entries SHALL 使用 ADDED、MODIFIED、REMOVED。ADDED/MODIFIED 携带目标状态下成立的完整内容；正文不承载相对其他状态的变更叙述，MODIFIED 保留该目标中仍成立的内容（包括示例）及 exact Section title。REMOVED 只声明所移除 Section 的 identity，不携带正文、理由或迁移安排；这些安排属于 Change Plan。

          示例是宿主 Section 的普通正文，不独立携带操作类型；目标中不存在的示例在完整目标 Section 中省略。

          - 删除一个 Section：REMOVED 只含其标题；Expected Model 不保留该 Section 或删除叙述。
          - 修改一个 Section 并取消其中一个示例：目标正文直接表达仍成立的承诺和示例。
          - 改名 Section：REMOVED 声明旧标识，ADDED 声明新标识及完整目标内容。
      - name: semantic-model instruction 区分结构 token 和填充 prose
        body: 写作指导 SHALL 区分结构标记与自然语言。`### Section:`、`Key Examples`、操作类型、identity、schema keys、路径、命令及代码标识保留原文；自然语言遵循有效 proseLanguage。MODIFIED Section 使用准确的原有标题。
      - name: Change Review 使用统一 Diff IR
        body: |-
          系统 SHALL 通过同一 Diff IR 支持 Agent 与用户审阅 active change 的 effective semantic changes。

          - **审阅变化**
            - 审阅一个 active change
            - Agent 与用户 MAY 使用 `xirang expected <name>` 查看改动索引与计数

          - **Review projections 一致**
            - 同一 current Semantic Model 与 change inputs 未变化
            - CLI 与 JSON SHALL 使用一致的 identities、operations、counts 与 diagnostics
      - name: Verb–Noun CLI Command Structure
        body: |-
          CLI 命名指导 SHALL 优先采用动作明确的顶层命令；具有内聚生命周期的持久资源可使用稳定名词命名空间，命名空间只聚合该资源的相关操作。

          - setup 表达工作区初始化动作。
          - candidate init/status/check/promote 聚合 Candidate 生命周期。
          - 未注册命令应报告不存在，不隐式转发到其他操作。
      - name: 模型演进中的目标表达
        body: |-
          Agent SHALL 先依据预期改进识别必须修改的 Element。沿层级、类型化关系、显式引用和搜索结果追查对象内外的影响，包括定义变化的使用方、规则与示例的相互影响。重审抽象层次和职责归属；为层级不能表达的实际协作、依赖与约束维护 [Relationships](element:relationships)，不从链接增减推断关系。

          在这些必须修改的对象内同步维护过时、不完整或不协调的语义与组织，审阅时说明额外修订。仅作为上下文阅读的对象不因此进入差量。表达准确且适合本层时沿用原文，包括用户原话。迁移、合并、拆分与移除时逐一辨别承诺是转移还是终止；保留仍适用的条件、数值、例外、时序与已确认示例。重构或文件删除不授权取消承诺。
      - name: Key Examples
        body: |-
          撰写者 SHALL 区分实现取舍与规范承诺，保留可判定的行为。

          #### 实现方案排除的归属

          用户仅在本次预览方案中排除自研 HTTP 服务。该取舍写入设计，不据此禁止项目将来采用这种服务。

          #### 迁移职责后查找仍陈述旧要求的 Contract

          失败后的增量复审改由 Reviewer 自行重读失败提交到 HEAD 的差异。起草时，Agent 除修改 `quality-orchestration` 中该流程的 Section 外，还查到 `agent-prompt-guidance` 未改动的 Section「修正审查 reference」与 `references-home` 的 Business Logic 仍要求 Agent 在续用消息里交代检查方法，一并修订为：Agent 只发送失败 findings 与所在提交，Reviewer 自行重读差异并判断修正结果。首次送审前，目标模型中不再同时存在两份相反的要求。

          #### 逐层精化与指定深度

          仅要求层级能按项目需要精化时，写明按需精化，不从中推出支持无限深度。若项目明确要求支持 10000 层，完整保留该承诺，不能因使用罕见而自行降低。

          #### 共享判定和入口职责

          多个入口使用统一版本判定。仅比较规则变化时，修改负责判定的机制；归档读者仍能判断告警方向及操作是否继续，无须阅读比较算法。若某入口的回退条件改变，则维护该入口自己的承诺。

          #### 长期要求与本次路径

          本次选择逐段 `lstat` 来保证证据可读、安全并能诊断失败，模型保留保证，方案保留选型。若用户另要求所有入口始终由统一组件判定，后者也是模型中的架构约束。
      - name: 整体与局部
        body: |-
          Agent SHALL 从模型整体自顶向下理解各层的职责与贡献。Change 决定哪些语义需要变化，目标模型中各对象的职责决定如何组织、详略和主次。以不了解本次变更的读者视角联合审阅每个受影响 Element 的声明与契约，核对读者会理解的主要职责、对整体的贡献及各项承诺的相对重要性。

          沿 [层级](element:hierarchical-elements) 按需精化。设想单独的 Definition 会定义什么：独立概念及其边界可成为子 Element；当前概念必须满足的要求按机制写成 Section。复用已有的概念、规则和行为，将多处独立表达的共同知识归到适当抽象。依赖其他 Element 的语义时使用[模型的引用记法](element:semantic-model)，以自然的标签及上下文说明借用什么、如何适用。当前层级的承诺仍须独立可判断。命令、路径、字段名等具体细节写在负责它的 Element 中；其他位置引用概念或链接该 Element，只在承诺或示例依赖确切值时重复该值。
      - name: 承诺的范围与强度
        body: |-
          Agent SHALL 按用户意图和适用项目要求，检查措辞在正常与极限条件下实际要求的结果。澄清有实质差别的读法，补足有依据的细节，未决取舍交用户判断。职责排除以界定边界所需为限。

          Contract 写明的内容都具有约束力。明确写出允许与禁止的行为和结果；承诺使用确定的表述，取决于情况时写明条件；存在多种可能结果时，区分用户意图允许的灵活空间与尚未决定的事项。

          判断某个途径能否在 Change 完成后换用而不违反项目仍然成立的意图。表达不依赖途径的保证；途径本身也是持久要求时才作为规范。一次性约束、方案与选择理由写进设计。按 [示例](element:example) 的信息贡献检查规则与示例的组合，保留已确认示例。
  element:candidate-commands:
    declaration:
      identity: candidate-commands
      kind: capability
      parent: deterministic-operations
      title: Candidate Commands
      definition: Candidate Commands 定义 `xirang candidate` 命令面的生命周期行为：`init` 创建隔离 workspace、`status` 只读报告状态、`check` 确定性只读校验并生成 reviewDigest、`promote` 在 digest 门禁与历史保留下原子替换 current Semantic Model。
    sections:
      - name: Scope and Non-goals
        body: Candidate 命令 SHALL 管理隔离的 Build 起点、状态、只读校验和经确认摘要约束的原子提升，历史和确认来源不充当 current Semantic Model。
      - name: Business Logic
        body: |-
          `xirang candidate init` SHALL 根据一个明确的起点创建唯一 active `.xirang/candidate/` workspace：current Semantic Model、clean skeleton 或用户指定路径。

          clean 只建立 `candidate.yaml`、`build.md` 和三个空分区，不预写语义对象或推断业务。current 按逻辑分区复制已有源字节和标识，允许空目录缺失；元数据只保存规范的项目相对路径。

          candidate status SHALL 只读报告 active workspace 是否存在，存在时给出 starting point、`completeness`（`complete` 或 `incomplete`，后者列出缺失的必需文件或目录，例如缺少 `candidate.yaml`）、各分区文件数 `counts` 与 `validation: "not-run"`——状态查询不代替校验，不表示 Candidate 有效或可提升。`--inventory` SHALL 另列分区文件清单、history count 与 disk usage；默认不输出逐文件清单或重复的继续、重启指导。不存在 Candidate 时 SHALL 成功返回不存在状态，不以空 stdout 代替查询结果。查询不修改 Candidate、current Semantic Model 或 history。

          `xirang candidate check` SHALL 只读校验 `candidate.yaml`、`build.md`、三分区的规范表示与完整语义闭包。Candidate 可没有来源快照，或仅有一份 `records/<原始文件名>`。来源标识只由快照原名表达，`candidate.yaml` 不含来源字段。按 Record 的文件名规则和精确大小写识别，按 UTF-8 原始字节解析，允许来源格式接受的换行。必须是合法 Build 上下文。将每个已确认结构对象和明确字段与 Candidate 比对，`removed: true` 必须不存在。对象缺失、字段不符、删除未落实均报告具体差异。

          在 Windows、macOS、Linux 上 SHALL 通过 Node.js 路径组件定位，校验受管根、祖先与包含关系，读取前拒绝符号链接（含悬空符号链接）、非常规文件、嵌套目录、不合法文件名、多份来源和未允许的根文件。提升在恢复或写入前也须拒绝符号链接形式的 `.xirang`。此处的 no-symlink 规则不承诺拒绝具有多个硬链接的普通文件。有效结果的 SHA-256 `reviewDigest` 绑定 Candidate 内所有文件的相对路径与原始字节，包括元数据、`build.md`、三分区和存在的快照，不含 current Semantic Model 比较或差异输出。无效输入不交付可提升的 digest。

          校验是检查类命令：有效时默认文本为 `valid` 与带标签的 `reviewDigest <digest>` 两行，JSON 的 `data` 为 `{valid: true, reviewDigest}`；`--comparison` 另交付确定性 inventory 和 current Semantic Model 比较及差异或明确的不可用原因。无效时非零退出，`data` 为 `{valid: false, counts: {candidate, current}}`，按来源给出错误数，不交付 digest。由同一根因引出的错误只报根因：没有活动 Candidate 时只报 `CANDIDATE_MISSING` 并建议 `xirang candidate init`，不再逐项报告缺失的元数据文件。诊断独立归入 `diagnostics`。

          `xirang candidate promote --digest <reviewDigest>` SHALL 创建 immutable Candidate snapshot、重新执行校验，并且只有 supplied digest 与新计算 digest 完全一致时才允许 promotion。

          Promotion 在替换 current Semantic Model 前 SHALL 创建不可变 `.xirang/history/builds/<build-id>/` 条目，包含 `build.md`、存在时的原名快照 `records/<原始文件名>`、提升元数据和完整 previous model。以可恢复事务仅替换 Semantic Model 的三分区。成功后，按快照的精确名称在互斥保护内比对并仅清理与已提升快照逐字节一致的活动 Build Record。缺失、不同或无法安全清理时报告实际状态，不删除其他版本。提升失败不清理来源。并发保护限 Xirang CLI 写操作，自动恢复要求事务受管目录未被外部替换为符号链接。

          完成写入后验证 current Semantic Model 与目标完整一致，不保留目标外的旧单元；通过后才删除活动 Candidate，交付 historyPath 和适用的来源清理状态。历史保留至用户删除。
      - name: Edge Cases and Exception Handling
        body: 已有活动 Candidate 时 SHALL 拒绝覆盖，状态提供继续或显式重启依据。校验不自动格式化、排序或重写；违反规范表示时报告来源、可靠位置、规则和期望表示。无效输入非零退出。提升重验失败或摘要不符均在正式写入前拒绝，同时可知的缺损和摘要不符均报告。备份失败不替换；暂存、替换或写后校验失败恢复原模型，保留活动 Candidate，清理不完整事务和历史。不使用历史替代当前 Semantic Model。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 初始化 clean Candidate

          - command 使用 clean starting point
          - 创建 candidate.yaml、build.md，以及 metamodel、elements、relationships 三个空分区。不预写任何 Kind、根 Element、占位定义、契约或其他语义对象
          - 不推断业务 Elements 或 Contracts，不修改 .xirang/model/

          #### 初始化 current Candidate

          - command 使用 current model starting point
          - SHALL 按三个逻辑分区从当前模型初始化，已有语义单元完整复制到 Candidate，不以缺少空分区目录为由拒绝
          - SHALL 保留 source bytes 和稳定 identities

          #### Active Candidate 已存在

          - `.xirang/candidate/` 已存在
          - initialization SHALL 失败且不得覆盖该 workspace
          - status SHALL 提供 resume 或显式 restart 指引

          #### Windows Candidate path

          - initialization 在 Windows 上运行
          - filesystem paths SHALL 使用 Node.js path APIs 构建
          - `candidate.yaml` SHALL 只保存 canonical project-relative path representation

          #### 从空白编写第一个根

          - 初始化不替用户决定项目语义；Candidate 可继续编写。
          - 用户选用 identity `usbipd-auto`、`parent: null`，自行声明合法根 Kind 并补齐模型。完整校验通过后可依既有确认门禁提升，不需要先删除或覆盖 `project.root`。

          #### Valid Candidate 生成 review digest

          - Candidate 具有一个 Project Root、合法 identity 与 containment、合法 kind policies、完整 required contracts、合法 Sections 与合法 semantic relations
          - Candidate 自有制品满足其 canonical encoding、newline、Unicode、ordering 与 frontmatter 规则；复制的 Record 满足其来源格式，所有文件遵守 path 与 no-symlink 规则
          - 校验默认 SHALL 返回 `valid` 与必要的 `reviewDigest`；--comparison SHALL 额外返回 deterministic inventory 与 current Semantic Model comparison/diff。警告与错误默认写入 stderr，--json 时进入 `diagnostics`；无效 Candidate 非零退出且不得交付可用于提升的 digest
          - 对未变化 bytes 重复校验 SHALL 返回相同 digest

          #### Non-canonical Candidate 被拒绝

          - Candidate 自有制品违反 canonical representation rule
          - 校验 SHALL 返回包含 file、location、violated rule 与 expected representation 的 failure diagnostic
          - SHALL NOT 自动 format、reorder、normalize 或 rewrite Candidate

          #### Check 不修改文件

          - 校验成功或失败
          - Candidate、current Semantic Model 与 history 下的 bytes SHALL 保持不变

          #### 来源绑定 review digest

          - Windows 项目中，来源 `Design.md` 使用 CRLF，快照在 `records` 的直接子文件中保留同一名称和字节。改名或将 CRLF 改为 LF 后，即使内容仍有效也得到不同 digest。macOS 和 Linux 遵循相同规则。

          #### 拒绝多份或不安全的快照

          - `records` 下同时出现 `a.md` 与 `b.md`，或 `a.md` 是指向外部的符号链接，校验失败，不读取链接目标，不允许提升。

          #### 快照结构与 Candidate 不一致

          - 快照结构确认 Element D 的 parent 为 X，Candidate 中为 Y
          - 校验逐项报告字段差异并失败。

          #### Digest 仍然有效

          - supplied digest 与 valid Candidate snapshot 匹配
          - promotion SHALL 准备完整 Semantic Model target
          - SHALL 仅通过 atomic promotion transaction 继续

          #### 用户确认后 Candidate 发生变化

          - `build.md`、已确认设计来源快照或任一 Candidate 单元字节在 user confirmation 后发生变化
          - promotion SHALL 以 digest mismatch 失败
          - current Semantic Model 与 active Candidate SHALL 保持不变

          #### Revalidation 失败

          - Candidate 在 promotion 时不再通过校验
          - promotion SHALL 在 Semantic Model writes 前失败
          - active Candidate SHALL 保留以便修复

          #### Promotion 成功

          - digest 与 revalidation gates 通过
          - history SHALL 包含完整 previous Semantic Model 与 project-relative promotion metadata
          - current Semantic Model 的语义单元 SHALL 与 Candidate target 完全一致，删除 Candidate 中不存在的 stale Semantic Model 单元。
          - 写入后的 current Semantic Model 校验 SHALL 通过
          - 只有所有前置步骤成功后才 SHALL 删除 active Candidate

          #### Backup 无法完成

          - 无法将完整 previous Semantic Model 写入 history
          - promotion SHALL 在替换 current Semantic Model 前失败
          - SHALL NOT 留下 partial successful history entry

          #### Replacement 期间 promotion 失败

          - staging、directory replacement 或写入后校验失败
          - transaction SHALL 恢复 previous Semantic Model
          - SHALL 保留 active Candidate
          - SHALL 删除 incomplete transaction/history state

          #### History 保留

          - promotion 重复成功
          - 息壤 SHALL 保留全部 build history entries，直到用户删除
          - Semantic Model readers SHALL NOT 将 history 用作 runtime fallback semantic source

          #### 来源只进入 history

          - 带 Decision Record 来源的 Candidate 成功 promotion
          - history 下的 records 保留原名和精确字节，current Semantic Model 只有三个规范分区。

          #### 提升后清理一致的活动记录

          - 活动 Build Record 与已提升快照字节完全一致
          - promotion 成功后删除该活动 Record。

          #### 活动记录在复制后变化

          - 用户在复制后修订了活动 Build Record
          - promotion 成功但保留该 Record，并报告其与快照不同。

          #### 全部已审文件被删除

          - Candidate 目录仍在，仅留下 `candidate.yaml`
          - 使用旧摘要请求提升时，同时报告 digest 不符与 Candidate 不完整，不写入 current Semantic Model 或历史。

          #### 详细比较与不可用原因

          有效 Candidate 显式请求 --comparison，默认输出和 JSON 均交付 inventory 与实际 current Semantic Model 比较及差异，若无可比较基准则说明原因，不能用计数代替差异。改变比较来源而未改变 Candidate 字节，不改变摘要。

          #### 状态不代替校验

          活动 Candidate 文件齐全时 `candidate status --json` 为 `completeness.status: complete`、`validation: not-run` 与各分区计数，不列逐个文件；删除 `candidate.yaml` 后为 `incomplete` 并列出该文件。没有活动 Candidate 时 `candidate check` 只报一条 `CANDIDATE_MISSING`。
  element:change-archive:
    declaration:
      identity: change-archive
      kind: capability
      parent: archive
      title: Change Archive
      definition: Change Archive 是 CLI 结束活动 Change 的统一能力。交付在一次调用内同步模型并归档原始制品，放弃只归档制品。正式归档后独立处理本次本地资料并报告实际结果。实施评价、用户授权判断及后续 Git 操作不属于此能力。
    sections:
      - name: Scope and Non-goals
        body: "`xirang archive <change>` SHALL 原样归档活动 Change 及其绑定 Record，结束活动状态。默认交付应用 Semantic Delta，显式 `--abandon` 只归档。两者均不以 Review、OPT 或质量记录为归档前提。已有的质量记录随 Change 原样归档，版本或内容不参与归档判定。CLI 不推断实施完成或生成验证证据、呈现制品。CLI 不暂存、不提交、不接收提交说明参数，不合并、切换或删除分支，不清理 worktree。"
      - name: Business Logic
        body: |-
          可直接指定 Change，也可在交互终端选择活动目录（排除归档）。JSON 模式即使在终端也不选择或询问。非交互调用 SHALL 显式指定 Change 名，需要确认时还须提供 `--yes`。交互确认默认不继续。缺少所需输入、拒绝或回车均不写模型或移动制品。`--yes` 只代替交互确认，保留警告和进度提示。

          **交付（`default`）。** 在实际交付检出核实 Git 仓库，校验 Delta、完整目标模型和写入前基准。首个 Change 可从合法空基准交付完整目标，损坏的已有模型不是空起点。写入前检查未提交改动，只排除本 Change 目录及其绑定 Record；存在其他未提交路径时拒绝并列出路径。通过检查后在同一次调用中应用待写模型单元并将原始制品移至 `.xirang/changes/archive/YYYY-MM-DD-<change>/`。没有模型差异时只归档。Git index 和 HEAD 保持不变。

          交付前 SHALL 按[任务文件](element:tasks-document)的实际声明与处置判断待办，明确无实施目标时仍核对修正：

          | 任务状态 | 写入或移动之前的处理 |
          | --- | --- |
          | 文件不存在，或有效清单中两组均无待办 | 不触发任务确认。合法跳过不是完成，也不属待办。 |
          | Goals 或 Required Corrections 有待办 | 分组提示实际待办数，合并询问是否继续；任一组单独有待办也须确认。 |
          | 已有清单无效或不可读 | 报告问题和完成度无法可靠判断，询问是否继续；部分解析或零待办不能免除确认。 |

          **放弃（`abandon`）。** 无需 Git，不检查制品完成度或 Delta 合法性，不应用 Delta、不回退或合并实现。任意进度均可归档。能核实普通目标已有勾选时，先提示 `tasks.md` 中已勾选目标数与目标总数，不据此推断 Apply 阶段或代码完成度。只询问一次是否放弃，不因任务状态或进度不可用追加交付确认。将活动目录原样移至 `.xirang/changes/archive/abandoned/YYYY-MM-DD-<change>/`，不补写状态文件，不进入交付后的 Git 流程。

          **归档与回执。** 两种模式均 SHALL 将当时绑定的活动 Record 原样移入该 Change 的归档目录，未绑定的 Record 不变。只核对路由头和移动路径，不验证正文或落实情况。Windows、macOS、Linux 按路径组件构造目的目录，保留文件内容和链接类型，文本 Record 不区分 LF 与 CRLF；POSIX 还保留目录项及链接目标的原始字节和目录权限。

          正式归档成功后，在同一次调用中按本次正式日期和 Change 名在原始工作区处理本次 Exchange 和独立容量提醒，先于归档后的 Git 操作。返回实际归档位置、模式、`archive.after` 内容及必要诊断，不含 Git 提交哈希。确实移动 Record 时默认回执列出本次移动的准确文件名，JSON 以 `data.movedRecords` 交付，无移动时省略。活动目录不存在且能定位已完成的归档时，只返回已有位置及已归档标识（JSON 为 `data.alreadyArchived:true`），不重复同步、处理 Exchange 或交付 Hook。
      - name: Edge Cases and Exception Handling
        body: |-
          两种模式新归档均 SHALL 在任何写入前读取 `archive.after`。读取失败时报告错误，保留 current Semantic Model、活动 Change、绑定 Record 与 HEAD，修复或禁用扩展后可重试。仅新归档成功时交付预读内容。查询既有归档既不读取也不交付。

          交付 SHALL 在写入前拒绝完全空的 Change，提示补充实际制品。完全空指 Change 目录树不存在用户创建的 Change 制品，仅有空目录或根层框架控制文件 `.change-instance-id`、`.git-isolation.json`、`.quality.json`，没有绑定 Record 且没有待写模型单元。仅缺少 Delta 或 `tasks.md` 不构成完全空；放弃可归档空目录。非 Git 仓库不能交付。独立 `xirang sync` 为未知命令；`--quick`、`--no-sync`、`--no-validate`、`--no-verify` 为未知选项，不提供兼容别名。

          缺少工作区、找不到 Change、目标目录冲突或权限错误时给出具体诊断，不覆盖其他归档。某份活动 Record 的路由头不可解码为 UTF-8 或元数据无效时，文本与 JSON 调用均给出警告，按 [Decision Record Operations](element:decision-record-operations) 提供完整文件的模板路径。该记录按非本次绑定处理，原样保留在活动目录；这只适用于归档，`xirang record status` 等入口仍报错。绑定 Record 为符号链接、逃逸受控根目录或与归档目录中已有文件冲突时，拒绝并指出该 Record，不改动 current Semantic Model 或活动制品。

          同一工作区的交付和放弃 SHALL 互斥进入写入与补偿阶段；遇到另一次归档正在提交时拒绝写入并提示重试。调用方保持本次 Change、绑定 Record、归档路径及要写入的 current Semantic Model 文件由归档命令独占。CLI 不协调不遵守约束的外部写入。拒绝目标冲突，不把可识别的半成品当作成功归档。

          同一进程内，正式写入、Change 或绑定 Record 移动失败时，撤回本次写入和已完成的移动，恢复活动原件，可重试。回滚自身失败时报告实际错误，不宣称恢复成功。进程被强杀或断电后不维护恢复日志，不承诺下次调用自动恢复、续跑或回滚；对照 Git diff、实际模型、Change 与活动记录核实现场，不整体覆盖无关改动。

          正式归档成功后，私有副本或写锁清理失败只告警。没有本次 Exchange 不影响成功；无法核实原始根、目标已存在、移动或统计失败时保护原件并独立警告，不覆盖、不撤回正式结果、不阻止后续操作。文本与 JSON 调用均可取得已确定的容量提醒及警告。
      - name: Key Examples
        body: |-
          下列场景 SHALL 验证交付和放弃的确认、原件保护及失败边界。

          #### 无质量记录的交付与模型校验

          没有 `.quality.json`，Delta 合法且没有任务待办，其他交付条件齐备。交付成功，模式为 `default`，不补写质量记录。在相同初始条件下换成不合法的 Delta，即使带 `--yes` 也不写入或移动。用 `--quick` 调用时命令报告未知选项，活动目录、模型和本地资料不变。

          #### 普通目标已处置而修正仍待办

          G1 已完成，G2 有合法跳过理由，R1 待办。交付明确提示待办修正，拒绝或回车后模型、活动 Change 和绑定 Record 均不变。带 `--yes` 时保留该警告，其他条件满足则交付。把 G1 也改为待办时同时提示两组待办，合并确认。

          #### 仅有两项修正

          未提供任务文件时 CLI 不触发任务确认，不代表制品齐全。声明 `## Goals: none`，R1 完成、R2 待办，非交互不带 `--yes` 停止。用户明确跳过 R2 并附原因后不再触发任务确认。删除原因或只留下修正组均提示无效，不因旧形成标记豁免。

          #### 未能可靠读取任务

          存在 `tasks.md` 但内容无法按 UTF-8 解码。不以零待办继续交付。非交互无 `--yes` 时不写入；用户确认后，警告仍可见，原文件字节随目录归档。

          #### 查询和本地归档

          在实施检出新交付或放弃后，原始工作区另有同日期同名的 Exchange 归档。正式回执和本地冲突警告均可取得，原件未被覆盖。查询这次正式归档只返回既有位置，不再移动、统计或触发 `archive.after`。

          #### 归档前读取失败

          已启用扩展声明的 `archive.after` 文件缺失：交付与放弃均不归档，不移动绑定 Record 或提交。恢复文件后重试成功，再删去该文件并查询既有归档，仍返回归档位置，不交付 hook。

          #### 完全空的 Change

          Change 仅含空目录、根层框架控制文件 `.change-instance-id`、`.git-isolation.json` 或 `.quality.json`，没有绑定 Record 且没有模型写入：交付被拒绝，模型、活动目录、归档目录和 Git HEAD 不变，不添加归档标记；`--abandon --yes` 可原样归档。只有一份 proposal.md、没有 Delta 或 tasks.md 的 Change 不因本规则被拒绝。

          #### 放弃 change-a

          tasks.md 中已有 2/5 个目标勾选完成时，先提示 2/5，再询问一次「放弃 change-a 并将其归档？[y/N]」。选择 N 或直接回车，Change 继续活动；--abandon --yes 仍提示 2/5，然后直接归档，不再询问。

          #### 没有任务文件也可放弃

          无 tasks.md 且 Delta 无法解析，仍可在确认后放弃。不声称实现尚未开始，不修改模型、分支或工作树。

          #### 移动失败与中断不同

          交付在模型写入后移动失败：本次调用撤回模型写入，活动目录保持原样。若写入后进程被杀且留下同名未完成标记，即使活动目录仍在，交付和放弃均须拒绝继续，提示检查工作区，不自动恢复或更改模型。确认原进程已结束并检查 Git diff、current Semantic Model、活动目录与未完成归档后，可人工处理残留。若决定保留遗留模型写入及完整活动 Change，并人工清除未完成归档及其标记，再执行 `--abandon` 只归档活动 Change，不回退保留的模型写入。

          #### 提交后的清理或回执失败

          成功归档后，私有源副本或 Record 写锁清理失败只报告警告且仍返回本次回执，不撤回已归档的 Change 或已写入的模型。若未收到成功回执，而活动目录不存在且可定位已完成的归档，重试只返回已有位置，不再次应用 Delta。若目的目录仍被标记为未完成，不返回成功回执，提示核对工作区。

          #### 同一工作区竞争交付

          一个交付调用正在写入 current Semantic Model 时，另一个归档调用（即使针对另一 Change，或对同一 Change 执行放弃）不得进入写入阶段；后者失败并可在前者完成后重试，不撤销前者的写入，也不创建第二个归档结果。

          #### Windows 上按结果归档

          从 Windows 项目路径归档同一份制品时，交付使用 archive 下的日期目录，abandon 使用 archive 下的 abandoned 子目录；两者均保留制品内容。

          #### 绑定 Record 随 Change 归档

          Change C 绑定 r1、r2，另有未绑定的 r3。以交付或放弃方式归档 C 后，r1、r2 原样位于 C 的归档目录且不再出现在 `xirang record list` 中；r3 仍为活动记录。归档不对记录内容执行目标结构比对。

          #### Record 移动失败时一并撤回

          默认交付已写入模型并移动 Change 后，移动 r1 失败：本次调用撤回模型写入与 Change 移动，C 与 r1 均保持活动，可重试。

          #### 其他未提交改动阻止交付

          默认交付 C 时，工作区除 C 的目录与绑定 Record 外还有未提交的 `src/util.ts`：CLI 拒绝并列出 `src/util.ts`，模型、C 与 Record 均不变。Agent 把它作为实现提交后重跑，交付成功。

          #### CLI 成功不代表 Git 提交

          交付成功返回归档位置与模式，确实移动记录时给出 movedRecords；调用前后的 HEAD、index 不变。CLI 不返回提交哈希，后续 Agent 提交被拒也不改变既有归档。查询该归档只返回已有位置。

          #### 放弃不提交

          `--abandon --yes` 归档 C：不创建提交，输出附带注明 abandon 的 `archive.after` 内容。

          #### 非法跳过不能免除交付确认

          `tasks.md` 只有 `- [-] G1: Windows CI`，具备 Contract 和 Verify 但缺少 Skip 理由。其余交付条件满足时，交付报告清单无效、完成度无法可靠判断。即使待办数为零，拒绝、直接回车或非交互未传 `--yes` 均不写模型、不移动 Change 或绑定记录。传入 `--yes` 时保留警告并继续。改为合法跳过后不询问。对同一无效清单执行 `--abandon` 只保留放弃确认。

          #### 终端上的非交互放弃

          在 TTY 调用 `xirang archive --abandon --json`，未给名称则不选择；给定名称而仍需确认时不询问。两者均失败，无移动或模型写入，分别指出缺项或要求询问用户、同意后用 --yes 重试。

          #### 仅凭本次回执安排提交

          Windows 或 POSIX 上交付 demo，绑定 a.md、b.md，另有未绑定 c.md。默认回执列出实际归档位置和 a.md、b.md，JSON 的 data.movedRecords 也只含这两个文件名。仅查询已有位置时 success 为 true 且 alreadyArchived 为 true，不报告新移动，不再次执行交付后的提交或合并。
  element:change-formation:
    declaration:
      identity: change-formation
      kind: element
      parent: change-realization
      title: Change Formation
      definition: Change Formation 是 Change Realization 中形成完整 Change 的阶段。它在阶段内完成必要的审查与确认，并产出完整的 Semantic Delta 与 Change Plan；它可以通过 Intent-first Path 或 Implementation-first Path 完成。
    sections:
      - name: 产出完整 Semantic Delta
        body: |-
          Change Formation SHALL 产出完整 Semantic Delta，使目标模型的承诺与已确认意图及适用项目要求相符。在既定范围和方案内合理补全必要细节，超出依据的能力须经用户决定才能写入目标。

          - **目标语义已明确**
            - Formation 完成
            - Delta 完整表达该 Change 的目标语义
      - name: 产出适用的完整 Change Plan
        body: |-
          Change Formation SHALL 在两条路径上产出同样完整的 [Change Plan](element:change-plan)，区别在于尚须安排的工作。

          - **Intent-first Formation**
            - 实现尚未发生
            - Plan 包含意图、决策、验收标准和实施安排

          - **Implementation-first Formation**
            - 实现已经发生
            - Plan 包含完整意图、方案、验收标准和剩余工作安排，任务文件保留已有处置，工作已完成且没有实施目标时明确无目标
      - name: 完成 Formation 审查与确认
        body: |-
          Change Formation SHALL 在本阶段内完成必要审查与确认。

          - **Change 存在未决目标语义**
            - 关键语义尚未确认
            - Formation 不得完成
      - name: 选择 Formation Path
        body: |-
          Change Formation SHALL 通过 Intent-first Path 或 Implementation-first Path 完成。

          - **选择形成路径**
            - Agent 判断实现是否已经发生
            - 使用与事实相符的 Formation Path
      - name: 形成可进入实现的 Change
        body: |-
          Formation 完成后，完整 Change SHALL 具备进入 Change Implementation 的语义依据，不授予实现权限。Intent-first Path SHALL 在用户明确授权实施且满足 Apply 入口门禁后落实 Change，不要求另行接受完整 Change。

          形成阶段 SHALL 核对各项改进的目标、方案、单项与整体验收标准及全部适用的模型承诺。实质冲突、依赖的未决决定或必要工作的遗漏阻止就绪。
  element:change-implementation:
    declaration:
      identity: change-implementation
      kind: element
      parent: change-realization
      title: Change Implementation
      definition: Change Implementation 是依据完整 Change 落实项目、验证结果并处理发现的阶段。Apply 与 Quality 提供实际实现、独立意见和验证依据，Agent 据此判断完成并交接。将目标语义写入 current Semantic Model 和归档 Change 属于 Archive。
    sections:
      - name: 实现并独立验证目标状态
        body: |-
          Change Implementation SHALL 结合当前实现落实约定方案、Change Plan 的本次要求和 Expected Semantic Model 的全部适用承诺。Apply 负责实施与测试，遵循适用的验证要求，按风险选择方法、范围与深度，核实各项改进及共同效果是否在预期使用场景下满足用户意图。验证投入不改变实现目标。遇到待决设计问题，优先推动解决，暂停依赖该决定的实施和追加验证，继续不受影响的工作。受审工作先提交，所需测试通过后进行独立 Review。必要证据暂不可得时可以先审，明确缺口并继续补证。已完成且可独立验证的实施目标可按收益提前独立审查，但局部评价不代替对累计结果与集成效果的判断。

          Agent SHALL 收齐并核实请求的评价，按整轮调查发现及同机制影响，解决已证实的偏差。整体 Review 处理后可委派 OPT，在保持行为的前提下独立改进、验证并分项提交。修正和累计保留的优化分别依据各自的项目指导、实际影响、风险和证据决定是否独立复审。Quality 按委派保留与提交及范围关联的原始评价、优化交付或确未执行的理由，Git 承载实际修改和恢复。

          Agent SHALL 在约定成果及组合效果已有可信依据、计划与模型要求均已满足、实施目标与 Required Corrections 均已完成或经用户明确跳过、已取得至少一次独立整体 Review 或用户明确要求跳过、所有已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时，判断实施完成。OPT 可选。完成后在总结前遵循 `apply.after`，按授权交接。
      - name: 不在本阶段更新 current Semantic Model
        body: Change Implementation SHALL NOT 将 Semantic Delta 应用于 current Semantic Model，也 SHALL NOT 归档 Change。完成实施后，Change 仍为活动状态，直至用户授权的归档成功。
  element:change-plan:
    declaration:
      identity: change-plan
      kind: element
      parent: change
      title: Change Plan
      definition: Change Plan 是 Change 中承载本次演进意图、解决方案与落实安排的组成部分。它让用户判断为什么值得改、要改成什么样，并让实施者理解如何改、为何这样改及如何确认成果。
    sections:
      - name: Proposal 说明意图与影响
        body: 完整计划 SHALL 以 [Proposal](element:proposal-document) 说明问题、改进目标、为什么值得在此范围做、预期变化及影响。
      - name: Design 记录决策与策略
        body: "[Design](element:design-document) SHALL 说明解决方案、为何值得这样做、关键约束和每项改进及共同效果的验收标准。"
      - name: Tasks 安排待执行工作
        body: "[Tasks](element:tasks-document) SHALL 按实际工作安排实施目标、完成依据和验证方向，或明确无实施目标，并单独跟踪必要修正。两条形成路径均须具备三份计划制品。用户指定的次序必须保留，否则排列不构成约束。"
      - name: 本次演进的约束
        body: 已确定的范围、决策、实施及验证要求 SHALL 约束本次落实。背景、理由、备选或建议不自动产生实施义务。计划不参与目标模型推导；须持续成立的规范由目标模型完整表达。Decision Record 可用于核对，但不代替计划中遗漏的要求。
  element:change-realization:
    declaration:
      identity: change-realization
      kind: element
      parent: realization-process
      title: Change Realization
      definition: Change Realization 是形成、落实并结束单次 Change 的过程。Change Formation 形成 Change，Change Implementation 落实改进，Archive 按用户授权交付或放弃。交付将目标语义应用于当前 Semantic Model；放弃只归档，不写入未交付的意图。
    sections:
      - name: 保持实现与模型一致
        body: 实现与验证 SHALL 以 [Change Plan](element:change-plan) 的本次要求和 Expected Semantic Model 的适用承诺为依据，核实改进及组合效果，已证实的偏差须通过修正实现或修订 Change 解决。交付只将通过模型校验的目标写入 current Semantic Model；放弃不改变 current Semantic Model，不回退已有实现。
      - name: 按形成、实施、归档推进
        body: Change Realization SHALL 按实际形成路径组织 Change，通常经实现与质量评估后由 Archive 应用 Semantic Delta 并归档制品。用户也可在知悉未完成工作与审查情况后明确要求直接交付，或在任意阶段明确选择放弃，仅归档活动 Change。实施完成不授予归档权限，归档结果不证明实施或验证完成。
  element:cli:
    declaration:
      identity: cli
      kind: element
      parent: interaction-surfaces
      title: CLI
      definition: CLI 是息壤的配置与确定性操作界面。它建立和维护息壤工作区、项目配置与所选 Agent 工具集成，提供模型与 Change 查询、状态管理、程序化校验、验证证据持久化及原子状态转换，并投影供 Agent 按需读取的工作指导、模板与 references。它负责可复现的操作和明确的结果与诊断，不替代用户授权或 Agent 的语义判断。
    sections:
      - name: 提供一致可复现的操作
        body: |-
          CLI SHALL 管理工作区、项目配置与 Agent 工具集成，并为 Realization 提供结构化查询、状态管理、静态工作指导与模板的文件投影、程序化校验、验证证据持久化和原子状态转换。有效配置、Change 制品及推进状态、Quality 详情 SHALL 分别可由 config project、status 与 quality status 查询；CLI 以原始项目根定位共享 Exchange，支持在实际检出创建和读取委派、导入绑定提交的评价与交付，分开报告形成缺口、任务进度和质量事实。静态写作与推进指导 SHALL 由按需读取的 skill/reference 承载。

          Agent 需要查询、校验、同步、提升或归档时，CLI SHALL 对相同有效输入产生一致结果，并以明确失败语义拒绝无效操作。
      - name: 保持 Agent 与 CLI 职责分离
        body: |-
          CLI SHALL 负责可确定性复现的操作，SHALL NOT 替代用户授权或 Agent、Reviewer、Optimizer 的语义判断。

          - **操作需要目标语义决策**

            - 输入不足以唯一决定目标层级或行为
            - CLI 报告问题而不创作或规范化语义
      - name: 提供 Neovim Change 审阅投影
        body: |-
          `xirang show <change> --editor --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 三分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息；Relationship 条目以 `source`、`kind`、`target` 三元组表达，不使用控制字符或前缀拼接的标识串。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 `diagnostics`，且 SHALL NOT 写入模型、Change 或临时文件。`--editor` 是编辑器投影，只与 `--json` 一同使用；单独使用时 SHALL 非零退出并说明须同时指定 `--json`，不静默退回普通 Show。

          - **读取有效 Change 投影**

            - 用户或插件运行 `xirang show sample --editor --json`
            - JSON 的 `data` 按 Delta 源文件返回一组 source，每组包含该文件的 entries、单份完整 `before` 文本与单份完整 `after` 文本，以及存在的 Plan 文件内容、valid 状态；警告和错误进入 `diagnostics`
            - 同一 Delta 源文件中有多个 entries 时，仍只返回一份 `before` 与一份 `after`
            - 未变更的 Section 与其它文件内容继续包含在完整模型文件文本中
            - ADDED 对象在当前侧以空内容表示，REMOVED 对象在目标侧以空内容表示
            - 不存在的 Plan 文件不出现在 Plan 文件集合中

          - **Relationship Delta 文件含多条操作**

            - 一个 `relationships/<kind>.yaml` 包含同一关系容器中的多条 Delta 操作
            - 当前侧与目标侧分别返回完整关系容器内容，不只返回 Delta 中的关系条目

          - **Change 无效**

            - Change 编译不能形成有效 Expected Semantic Model
            - 以非零退出码和 `diagnostics` 报告无效，且 SHALL NOT 将部分模型内容作为可审阅的有效目标返回

          - **保持普通 Show 输出不变**

            - 用户运行 `xirang show sample --json` 而未指定 `--editor`
            - CLI 返回普通 Show 的概况、对象级改动列表与 proposal，警告和错误遵循统一 JSON 诊断规则

          - **未带 JSON 的审阅请求**

            - 用户运行 `xirang show sample --editor`
            - 非零退出并说明 `--editor` 须与 `--json` 一同使用，stdout 不输出 proposal

          - **审阅投影不改变持久状态**

            - 用户或插件请求审阅投影
            - Semantic Model、Change 与 Plan 文件保持不变
            - CLI 不创建审阅 artifact 或临时文件
      - name: 写回 Neovim 的目标模型微调
        body: |-
          CLI SHALL 提供独立的结构化操作，将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change Delta。该操作 SHALL 只应用 Element Declaration 的 `definition` 与其 Contract Sections 的变化；其它 Declaration 字段及其它实体的编辑 SHALL 被忽略，并在结构化结果中逐项列出被忽略内容。CLI SHALL 保留同一 Delta 源文件中未受支持编辑影响的既有 entries，不得将模型投影原文直接覆盖 Delta 文件，也不得修改 current Semantic Model。

          写回 SHALL 在内存中生成候选 Delta 并编译、完整校验 Change；只有目标内容通过校验后才可原子替换对应 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件 SHALL 保持不变，并返回结构化诊断。操作 SHALL 不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

          - **写入 Element Definition**

            - Neovim 提交一个 Element 的 Expected 文件，且只改变 `definition`
            - CLI 写入携带完整目标 Declaration 的 `MODIFIED` Entry
            - 用户提交的 `identity`、`title`、`kind`、`parent` 等不支持字段 SHALL NOT 覆盖既有 Expected 值

          - **微调、增加或移除 Section**

            - Section 名称不变而正文（包括示例）改变，包括删除其中一部分内容
            - CLI 写入该 Section 的 `MODIFIED` Entry
            - 用户新增一个 Section
            - CLI 写入 `ADDED` Section Entry
            - 用户删除整个 Section
            - CLI 写入 `REMOVED` Section Entry
            - 用户修改 Section 标题
            - CLI 写入旧标题的 `REMOVED` 与新标题的完整 `ADDED` Section Entries

          - **忽略不支持字段并保留受支持编辑**

            - 同一次提交同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
            - CLI 只应用受支持的修改，并在 JSON 结果的 `ignored` 中逐项报告被忽略的字段；不支持字段对应的 Expected 值保持原样
            - 若没有受支持的语义变化，Delta 保持不变，结果为 `changed: false` 且仍报告被忽略内容

          - **拒绝无效目标**

            - 候选 Delta 无法形成完整有效的 Expected Semantic Model
            - CLI 返回错误诊断且原 Delta 文件逐字节保持不变

          - **避免部分写入**

            - 候选通过完整 Change 校验后执行 Delta 文件替换
            - 替换失败或过程中发生写入错误
            - 原 Delta 文件保持完整，且不留下可被解析为活动 Delta 的部分内容

          - **跨平台定位与写入源文件**

            - Neovim 回传审阅投影给出的 Delta 源文件标识
            - CLI 通过 Node.js path API 将其解析到指定 Change 目录下的受控源文件；Windows、macOS 与 Linux 均不得因路径分隔符差异改变 containment 或定位结果

          写回成功 SHALL 以 0 退出。JSON 成功时 `data` 为 `{change, source, changed, ignored}`：`changed` 表示本次是否实际改写 Delta 源文件，`ignored` 为 `{scope, name, reason}` 列表，`scope` 取 `field`（被忽略的 Declaration 字段）或 `source`（整个非 Element 源文件的编辑），无忽略项时为空列表。默认文本在没有忽略项时静默，有忽略项时逐条列出。失败 SHALL 非零退出并通过相应模式交付诊断，原有原子写入及无效输入保护保持。
      - name: 统一结果与诊断通道
        body: |-
          一次性命令 SHALL 按单次调用交付结果，退出码 0 表示调用成功，非零表示调用失败，保留各命令的退出码分类。业务对象是否有效、就绪或本次已变更，按命令结果判断。默认模式以 stdout 提供请求数据和必要结果，以 stderr 提供诊断及必要引导；无结果、无诊断且无需引导时成功静默。默认输出 SHALL 足以直接完成对应工作流。

          **项目根。** 需要项目的命令 SHALL 以当前工作目录为项目根，不向上查找。当前目录没有 `.xirang/` 时 SHALL 报 `PROJECT_DIRECTORY_MISSING` 并非零退出，不以默认值或空结果继续；通过 Node.js `path` API 逐级向上找到最近的 `.xirang/` 时，诊断给出其所在目录作为提示，但不切换根。全局工具配置（`config path/list/get/set/unset/reset/edit`）、`setup`、`completion`、`--help` 与 `--version` 不受此检查。Windows、macOS 与 Linux 的判定与提示一致。`xirang update` 只刷新当前项目根；可省略路径或传入 `.` 等规范化后仍为当前根的路径。显式路径指向其他目录时 SHALL 在任何刷新前报 `ARGUMENT_INVALID`，提示切换到目标项目根后运行。

          **JSON 外层。** JSON 模式（支持的 `--json` 及等价 JSON 格式选项）SHALL 将整个 stdout 编码为单个可直接解析的对象，CLI 诊断不另写 stderr。命令行中出现 `--json` 即按 JSON 模式交付，包括它位于需要取值的选项之后、参数解析失败或提前失败的情形；选项缺少取值时报 `ARGUMENT_INVALID`，不把 `--json` 当作取值。对象为 `{success, data?, diagnostics?, guidance?}`，不含版本标识：

          - `success` 为布尔值，当且仅当退出码为 0 时为 true。
          - 有业务结果时以 `data` 承载所请求的完整范围与类型，包括数组、标量和有效空集合；无结果时省略。不能以通用回执替代实际数据。
          - 有诊断时以 `diagnostics` 一次交付，无诊断时省略。
          - 命令随成功结果附带的追加指导（如 hook 点内容）以 `guidance` 交付，每项注明所属点与各来源内容，不放入 `data`。
          - 检查类命令（`check`、`arch check`、`record check`、`extensions check`、`candidate check`）在 JSON 中 SHALL 按各自命令与模式在 `data` 中返回校验结论。批量 `check` 返回 `total`、`passed` 和 `failed`；其余校验返回 `valid`，并按各自协议提供检查范围、计数或分项结果。校验不通过时非零退出，仍返回相应的汇总或 `valid: false` 及适用结果。没有 `data` 只表示调用本身未能完成。

          **信息分层。** 结果中的每类信息 SHALL 放在固定位置，同一字段名在同一命令中只有一种含义：

          | 性质 | 位置 |
          |---|---|
          | 当前或目标状态与内容 | `data` 中按对象组织，每段正文只出现一次 |
          | 变化 | `change`，只描述变化了什么，只有变化部分带 `before` |
          | 导航（parent、children 等） | `hierarchy`，注明依据（如 `basis: "expected"`），不表示变化 |
          | 实际生效范围与截断 | `scope`，以及 `result: {total, returned, limit, truncated}` |
          | 流程中的阻塞项（blocked、漂移、待办） | `data.blockers`，每项 `{code, message, ids?, owner}`，`owner` 由 code 确定 |
          | 调用本身的问题或使 `data` 不可靠的情况 | `diagnostics` |

          **用词。** 输出 SHALL 沿用模型源文件的词汇：对象类型为 `entity`，标识为 `identity`，需消歧时写作 `<entity>:<identity>`；`kind` 只表示 Element Kind 或 Relationship Kind；Section 标题为 `title`，计数为 `counts`。Relationship 一律以 `{source, kind, target}` 表达，文本写作 `source --kind--> target`，箭头为真实方向；反向遍历写作 `target <--kind-- source`；不得以控制字符或前缀拼接标识串。Delta 操作保持 `ADDED`、`MODIFIED`、`REMOVED`（选中而未改动的对象为 `UNCHANGED`），其他状态枚举用小写连字符形式。

          **缺失、截断与部分结果。** 集合字段 SHALL 恒在，没有内容时为空列表。对象内可存在但本次未输出的内容 SHALL 以 `included: false` 显式标明，不以字段缺失表达；由命令选项控制的整块输出（如逐文件路径、`--inventory` 清单）在未带选项时省略。截断的片段 SHALL 标明 `truncated` 与原长。调用失败时 SHALL NOT 交付看似完整的数据；命令允许交付的可计算局部结果须显式标明不完整。给出待办或未完成项的汇总时 SHALL 同时给出这些项的 id。

          **诊断。** 每项诊断为 `{code, level, message, scope, affects?, suggestion?, cause?}`：

          - `code` SHALL 取自一张显式登记的注册表，按“领域 + 对象 + 状况”构成（如 `CONFIG_VALUE_INVALID`），不使用 `COMMAND_ERROR` 等泛化代码；无法归类的意外异常使用 `INTERNAL_ERROR`。
          - `code` 表示发生的事实，`level`（`error`、`warning` 或 `info`）表示它对本次调用的影响；同一事实在不同命令中可以有不同 `level`。
          - `scope` 为 `{kind, ref, file?, line?}`，定位诊断所指对象与可靠位置。
          - `affects` 列出受影响的 `data` 路径。
          - `suggestion` 是字符串，只在有针对该问题的具体处理时给出；不以与问题无关的通用建议填充。
          - 由同一根因引出的诊断以 `cause` 指向根因，不并列堆叠派生错误。
          - 修复模板路径与给 Agent 的修复提示在一次调用中只出现一次。

          **语言与写法。** 帮助、消息与诊断 SHALL 使用英文，并遵循 `docs/cli-conventions.md` 的文本、对外命名以及命令与选项命名约定：命令组名是对象、子命令是动作；同一动作词、同名选项在各命令中含义相同；效果相同的写法只保留一种；不提供只有一个取值或等同默认行为的选项；名称说明其作用。

          **文本呈现。** 默认文本与 JSON SHALL 是同一数据的两种呈现，标签与 JSON 字段逐字对应，任一方不多出或缺少信息。首行说明结果是什么，有结论时同时给出结论。多行值缩进成块，不内嵌 JSON，不出现 YAML 锚点。诊断影响 `data` 时，stdout 末尾 SHALL 加一行 `# <N> <level>(s) affect <path> (see stderr)`；追加指导以分隔行标明不属于命令结果。

          查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新标识、委派上下文与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置与 completion script 等必要结果 SHALL 按命令的实际交付职责返回。

          CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。
      - name: 保持非交互输出简洁
        body: |-
          非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。

          JSON 模式 SHALL 在选择、确认、读取人工输入或启动交互式编辑器之前确定非交互策略，即使是 TTY 也不询问。缺少必要参数、确认或非交互输入时非零退出，指明缺项及取得授权后的合法重试方法，不执行待确认操作，不隐含同意或强制覆盖。命令约定的文件和管道负载不属于人工交互。默认模式按环境与命令选项决定是否交互。
      - name: 配置发现与只读检查
        body: |-
          CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

          只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；默认在 stderr 提供，JSON 模式纳入 `diagnostics`。影响所请求数据的项目配置错误及普通加载警告 SHALL 在该条诊断中直接要求 Agent 在用户尚未决定时询问处理方式，不能以回退或检查结果代替授权；与本次请求无关的配置问题合并为一条 info 诊断，给出数量并指向 `xirang config check`。
      - name: 命令帮助
        body: |-
          CLI SHALL 统一通过目标命令的 `--help` 提供命令帮助：`xirang --help` 显示顶层命令，命令组的 `--help` 显示其子命令，具体命令的 `--help` 显示用法、选项与输入要求。顶层与各命令组 SHALL NOT 注册 `help` 子命令，也不提供 authoring 等专用帮助入口。

          命令帮助 SHALL 只说明如何调用命令及其接受的输入，包括 CLI 会校验的条件；SHALL NOT 包含 Agent 何时执行某项工作、如何处理用户裁定或失败后恢复等工作流程指导，这些由 skill 与 reference 交付。

          - 用户运行 `xirang help` 或 `xirang help authoring semantic-delta`：报告未知命令，非零退出。
          - 用户运行 `xirang arch --help`：列出 arch 的子命令，不含 `help` 子命令。
          - 用户运行 `xirang quality import --help`：显示用法、所需委派编号及导入条件。何时发起 Review、如何处理发现由工作指导说明。
      - name: 命令执行与使用隐私
        body: CLI SHALL 不提供命令使用遥测：不采集或发送使用事件（包括 PostHog 的 `command_executed`），不显示遥测提示，也不提供开启遥测的开关或可选集成。CLI 的运行与安装不依赖遥测模块或 PostHog SDK。该约束适用于全部命令，无论是否首次执行、是否在交互终端或是否设置环境变量。
      - name: Key Examples
        body: |-
          以下案例 SHALL 以命令本身的可观察结果判定输出、交互、使用隐私和格式诊断。

          #### 首次在交互终端投影

          用户全局配置不存在，未设置遥测退出选项，也非 CI。用户首次在交互终端对有效 Change 执行 `xirang expected`，得到正常投影；没有遥测提示，不生成匿名标识，不创建全局配置，不向 PostHog 发起 `command_executed` 请求。

          #### 定位与原文分开取得

          解析器只报告配置第 15 行附近出错时，CLI 保留该位置、原因、简短修复提示和模板获取方式。Agent 可按需查看第 10～20 行或完整文件。未闭合的 `hooks: [bad` 后的无关注释不充当错误来源。空文件或仅有空白时不虚构内容。Record 合并字段 decision 非法时不回显同一条目的无关 content。

          #### YAML 键的来源

          配置的 `context` 用 `&policy` 锚定两行正文 `PRIVATE` 和 `second line`，`hooks` 下写 `*policy : [one]`。文本和 JSON 均报告未知 hook，消息和 `repair.field` 均不包含所引正文。直接写 `bad.hook` 时保留该完整键段。Record 和模型中同类未知键遵循相同规则。

          #### 提交者保留写回输入

          Agent 提交 stdin 或 Neovim 发送写回草稿，非法字节导致解码失败时，诊断指明 stdin 和已有可靠位置，原有持久化数据不变。调用者可从所留副本或草稿修复后重试。一次性管道未留副本时由调用者重新生成输入。

          #### 无数据的写入

          保存合法配置或成功导入 Quality 意见，无警告且无需返回数据。默认两条流为空，JSON 的 stdout 仅为 `{"success":true}`，两者退出 0，均不重复已提交内容。

          #### 有效数据伴随配置警告

          配置只选 proseLanguage，值为中文，另有一个与之无关的不兼容字段。默认给出所选值，stderr 只有一条 info 指出另有 1 个配置问题并指向 `xirang config check`；JSON 一次交付 `success:true`、`data.proseLanguage` 为中文及该 info，退出 0。若 proseLanguage 自身取值非法而回退，则给出回退值、带 `affects: ["proseLanguage"]` 的 warning，stdout 末尾提示该警告影响 proseLanguage。

          #### 参数失败与连续调用

          命令带 --json 和未知选项，非零退出，stdout 只有一个 success 为 false、带具体错误与合法用法的对象。随后正常空查询成功，data 表示有效空集合，不带前一次诊断。

          #### 缺授权与合法输入

          在交互终端执行需要确认的 JSON 写入，未提供确认时不提示、不执行、返回失败。通过管道提交合法写回负载且授权齐备时正常处理，不等待人工输入。

          #### 带路径的诊断

          Windows 中含空格的项目路径与 Linux、macOS 对应路径上，制品格式错误均定位到实际来源和可用坐标，给出授权内修复与复检方向。路径经 JSON 解码后仍按命令约定可用。

          #### 在子目录运行

          项目根为 `/p`，用户在 `/p/src` 运行 `xirang config project --select proseLanguage`。命令非零退出，报 `PROJECT_DIRECTORY_MISSING` 并提示 `/p` 含有 `.xirang/`，不返回 `{}`。在 Windows 含空格路径下提示的目录同样正确。在任意目录运行 `xirang config path` 不受影响。

          #### 刷新限于当前项目

          项目 A 与 B 均已初始化。用户在 A 根执行 `xirang update` 或 `xirang update .` 时 SHALL 刷新 A；传入 B 的绝对或相对路径时 SHALL 非零退出，两个项目均不写入。Windows 含空格路径、macOS 和 Linux 遵循同一规则。`setup` 仍可显式指定目标。

          #### JSON 位于取值选项之后

          用户运行 `xirang config project --select --json`。stdout 为单个 `success: false` 对象，诊断为 `ARGUMENT_INVALID` 并指出 `--select` 缺少取值，不把 `--json` 当作字段路径。

          #### 检查类命令的 JSON 结论

          `xirang arch check --json` 在有效模型上返回 `success: true` 与 `data.valid: true`、检查范围及错误与警告计数；`xirang arch check --change demo` 按未知选项非零退出，Change 的校验由 `xirang check demo` 承担。

          #### 校验结果与入口名称

          对同一活动 Change，`xirang check demo --json` 返回校验结论，`xirang expected demo` 列出改动对象及计数；`check --change demo` 与 `check demo --preview` 按未知选项非零退出。顶层、`arch`、`candidate` 和 `record` 下的 `validate` 均按未知命令处理，不执行校验。`config check` 和 `extensions check` 仍各自校验原有范围。
      - name: 按现行格式诊断制品
        body: |-
          CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、三分区 Delta、Semantic Model 与 Candidate 源、Decision Record、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，CLI SHALL 给出实际来源、原因、解析器已有的可靠位置、取得对应现行模板的方式及以下简短提示。诊断不内联完整模板，不另写 Expected 格式说明。

          项目配置按配置裁决规则处理。对其他可由 Agent 修复的制品，提示在授权内对照现行模板保留原意、修正并复检；意图无法可靠确定时先询问用户。

          CLI SHALL 保留已有的可靠行列、字段路径或字节偏移等定位信息。没有可靠位置时报告实际错误，不猜测字段或伪造位置。诊断无需推导或回显最小原文片段，不得泄露无关内容。YAML 诊断以解析器可确认的原始输入结构为界。直接书写的字段名保留原始键段。别名用作键时，消息和字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。受控写入附合法入口用法。文件原件按权限读取，受管 Record 提供受控原件读取。stdin 原文由提交者保留，CLI 无须回显、暂存或提供重取能力。解码失败不得用替换字符冒充原文，写入失败保持既有数据不变。

          CLI SHALL 统一维护与当前格式同源的模板，允许按需获取。无法可靠判定具体类型时，给出可选模板的获取途径，不声称已确定类型。未发生解析的纯列举不新增解析。成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不开放对 Quality 等内部文件的手改权限。

          全局工具配置无法解析时，按所选模式明示问题、修复提示和全局 JSON 模板获取方式，读取时提供安全默认值，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。
      - name: 诊断与下一步行动
        body: 每条警告或错误 SHALL 在诊断本身说明发生的问题与已知影响；存在针对该问题的可执行处理时在 `suggestion` 中给出，不以与问题无关的通用建议填充。默认文本与 JSON 表达相同处置边界。能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
      - name: Semantic Delta 制品标识
        body: CLI SHALL 以 semantic-delta 统一标识内置 Change 制品定义中的三分区语义差量制品；状态、依赖与 hook 点名使用同一标识。`xirang hooks --read semantic-delta.before` SHALL 取得该点内容；只读查询不改写模型、Change 或配置。
  element:collaboration-structure:
    declaration:
      identity: collaboration-structure
      kind: perspective
      parent: realization
      title: 协作结构
      definition: 协作结构是从协作角度组织 Realization 的 Perspective。它区分承担工作与决策的 Participants、维护意图与依据的 Decision Record 机制、提供操作的 Interaction Surfaces、注入知识的 Extensions 和存放本地交接资料的 Agent Exchange。落实工作的阶段与顺序由推进过程表达。
    sections:
      - name: 协作结构维度组织
        body: |-
          协作结构 SHALL 明确 Participants 的授权、判断与编排职责，Interaction Surfaces 的配置、呈现与确定性操作，以及 Extensions 在框架登记点提供的阶段知识。Agent Exchange 为同一 Change 的委派、交付与证据提供独立于 Git 的本地空间，实施及审查检出共享原始工作区的资料，归档后保留本地历史。

          [Decision Record 机制](element:decision-record-mechanism) 在多个阶段之间维持当前意图与确认依据。主体、Decision Record 机制、界面、扩展与交接资料各自完整描述其职责和边界。Agent role 可表达所承担活动的相关语义。协作结构和推进过程允许跨维度覆盖，双方均独立表达自身承诺。
  element:decision-record:
    declaration:
      identity: decision-record
      kind: element
      parent: decision-record-mechanism
      title: Decision Record
      definition: Decision Record 是由 [Decision Record 机制](element:decision-record-mechanism) 维护的独立决策依据。它以条目、已确认结构及相关模型基准表达当前意图、决定、依据与范围，支持脱离会话形成和核对 Change 或 Candidate。它不替代实施计划或 Semantic Delta。
    sections:
      - name: 以条目与结构两部分表达确认内容
        body: |-
          Decision Record 文件头只允许 `entity: decision-record`、语义基准指纹 `semanticModelFingerprint` 和适用时的 Change 绑定 `change`。前两项必填，正文用 `schemaVersion: 4` 标明结构版本。条目的决定状态相互独立，同一记录可以同时包含待定、采纳和排除的条目。

          记录 SHALL 包含条目与结构两部分。每个条目具有稳定标识 `identity`、nature（normative 或 informative）、decision（pending、accepted 或 excluded）及自由文本 content，可用多行文本保留条件、例外、具体例子和必要依据，不设 examples、counterexamples、timing 等固定细节子字段。nature 表达内容性质，decision 表达决策状态，不等同于用户亲自确认：可推导默认值已附依据呈现、用户回复时未反对的，允许标为 accepted，content 必须标明“Agent 推导、用户未反对”。尚未呈现或用户尚未回复的推导不因此成为 accepted。除这一例外，采纳或排除由用户决定。nature 与 decision 相互独立；有条目不等于已确认，更不等于实现义务。

          结构部分按 Semantic Model 的形状，以语义标识 表达 Element Declarations、Relationships、Element Kinds、Relationship Kinds；Relationship 使用 source、kind、target。纳入结构部分即表示用户已确认该对象及出现的字段，只保存已确认结构目标。未确认方案留在 pending 自由文本中，不要求先结构化，不引入第二套 identity，也不要求完整目标模型。Build 与 Change 形成共享格式，使用独立实例。

          - 只确认一个行为条件即可保存 accepted 条目，不要求先补全 hierarchy。
          - 待确认 Element parent 记入 pending 自由文本；用户确认后才纳入结构部分。
          - informative 实验依据不因实验成功成为 accepted normative 设计。

          采纳后约束项目或某次 Change 的要求 SHALL 用 `normative`，背景、理由及证据用 `informative`。在 `content` 中写清适用范围，同一条目可同时含本次演进与长期要求。
      - name: 结构部分表达目标状态
        body: |-
          结构部分的每个对象 SHALL 表达用户确认后的目标状态；删除 SHALL 以 `removed: true` 显式标出。未出现在结构部分的对象只表示尚未确认，SHALL NOT 解释为删除。记录 SHALL NOT 保存 ADDED / MODIFIED / REMOVED 操作；新增或修改由 CLI 对照当前模型推导并报告，编译时再生成带 operation 的 Delta。Element Declaration MAY 只含已确认的字段；后续字段确定时若需修改已确认字段，SHALL 经用户裁决。

          - **未提及不等于删除**

            - 记录结构部分只含 Element A，而当前模型还有 Element B
            - B 视为尚未确认，不生成删除。

          - **显式删除**

            - 用户确认删除 Element C
            - 结构部分以 identity C 加 `removed: true` 表达，编译为 REMOVED Delta 条目。

          - **部分确认的 Declaration**

            - 用户只确认 Element D 的 parent 与 kind，definition 未定
            - 记录只含这两个字段；之后 definition 确定时发现 parent 需调整，经用户裁决后修改，并标为修改已确认字段。

          - **模型变化后重新推导**

            - 记录对象时当前模型不含该对象，之后另一 Change 已加入同一对象
            - CLI 按新模型重新推导为修改或一致，不保留过时的操作标签。
      - name: 保持标识稳定和内容最新
        body: |-
          Record SHALL 以文件名称作为唯一标识符，条目与结构对象保留各自的稳定语义标识。格式修复 SHALL 保留原有绑定、用户确认、决策状态与相关模型基准，不是重新确认或刷新基准；不可核实的内容由用户裁定。记录 SHALL 表达最新设计与决策状态，局部更新保留无关内容，不累积相互冲突的对话版本，不要求 revision history 或整体 readiness，不引入记录或条目修订号。

          重命名后使用新文件名，未变条目标识不变。获用户允许修订已采纳条目时保存最新内容，不并列保留冲突版本，也不通过降为 pending 绕过确认。
      - name: 保存相关 Semantic Model 基准快照
        body: |-
          记录 SHALL 保存相关 Semantic Model 的内容基准，以区分捕获时没有语义内容、已有语义内容及之后的相关变化。相关语义标识包括结构部分的对象及显式关联的 identity，SHALL NOT 以自然语言猜测完整依赖范围；CLI 比较能确定的上下文变化，其结果不是语义覆盖证明。

          - **首次 Build 或 Change 无 current Semantic Model**

            - 已初始化工作区内，首个 Change 或 Build 尚无 current Semantic Model
            - 基准记录为空，允许保存已确认设计；安全空目录的增减不构成语义变化。

          - **模型损坏不等于缺失**

            - current Semantic Model 存在但解析或校验失败
            - 返回错误，不以不存在的基准继续写入。

          - **上下文变化可见**

            - 记录捕获后关联的模型上下文发生变化
            - 报告变化与可用差异，消费者重查相关结论，不宣称自动判断语义冲突。
      - name: 仅作为形成来源与历史记录
        body: 记录 SHALL 为 Build 或 Propose 提供形成、修订与核对依据，不属于 Change Artifacts，也不替代遗漏的计划或规范。Change 的绑定记录可用于核对已确认结构，目标语义仅由 Semantic Model 与 Semantic Delta 决定。归档后的记录只作形成历史。Build 来源快照按原名和原始字节绑定审阅版本并进入 Build history，不进入 current Semantic Model。
      - name: 按 Change 绑定并归档
        body: |-
          Change-context Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定由 Propose 在开始处理目标 Change 时建立；Snack 不绑定 Record。绑定只确定归属，不表示接受或归档；绑定后 Record 仍是活动记录，Explore、Propose 可按确认规则继续更新，阶段切换不改变绑定或活动状态。除非用户明确授权通过 `record discard` 丢弃，绑定的 Record SHALL 保持活动直至其 Change 归档。丢弃会从活动集合移除该 Record，使其不再属于任何 Change，不形成归档副本。交付和放弃均随 Change 原样归档当时仍绑定且活动的 Record，不解绑或放回活动记录。Build Record 不绑定 Change；Build 将其原样复制为 Candidate 来源快照，活动 Record 仅在 Candidate 成功提升且其字节与已审快照完全一致时清理，提升失败或活动 Record 在复制后发生变化时保留。

          - **一个 Change 绑定两份记录**

            - Change C 先后绑定 r1 与 r2
            - 两份均属于 C；之后用户回到 Explore 修改 r1，r1 仍绑定 C 且保持活动。

          - **放弃时直接归档**

            - 绑定 r1 的 Change C 以 `--abandon` 归档
            - r1 随 C 原样归档，不再出现在活动记录中；之后重做需新建 Record。

          - **显式丢弃已绑定记录**

            - 用户明确授权丢弃已绑定的 r1，`record discard` 成功
            - r1 不再是活动记录或 C 的绑定记录；之后归档 C 不创建 r1 的归档副本。

          - **Build 复制后又修改**

            - Build 已复制 Record b 为 Candidate 来源快照，用户随后又修订 b
            - 提升成功后 b 与快照字节不同，b 保留为活动记录。
  element:decision-record-mechanism:
    declaration:
      identity: decision-record-mechanism
      kind: element
      parent: collaboration-structure
      title: Decision Record 机制
      definition: Decision Record 机制是在模型构建和项目演进中共同维护意图、决定、理由与适用范围的协作机制。它通过独立的 [Decision Record](element:decision-record) 传递确认依据。作出设计选择、划分模型层级及编写最终制品属于使用这些依据的活动。
    sections:
      - name: 确认即记录
        body: |-
          Explore 与 Propose 中的 Agent MAY 主动新增、维护待确认问题、假设和建议，明确标为 pending，避免遗忘后续提问。只有用户决定才能将设计标为 accepted 或 excluded，唯一例外是 Agent 已呈现的可推导默认值（共享决策分级第 2 类）：用户回复时未对其提出异议即可记为 accepted，条目内容 SHALL 标明它是 Agent 推导、用户未反对，SHALL NOT 写成用户确认。实验成功只构成事实依据，不代表用户采纳。已采纳或已排除内容的实质修改、删除、状态改变及已确认结构字段修改 SHALL 先获用户允许；不得先降为 pending 再自行改写。

          用户确认即授权记录该部分内容。Build、Explore、Propose SHALL 随确认通过 CLI 局部写入。Apply 取得的裁决交给 Propose 记录，同轮 Review 裁决统一处理，不再请求持久化确认，不在写入前展示完整拟保存内容。首次出现需保存的设计内容时可建立非空记录，空列表不构成确认内容免记的依据。写入后只报告本次写入的内容要点与决策状态变化；修改已确认内容须单独标出，不重贴未变化内容。无结果的成功更新以退出码确认，必要时显式请求差异；不要求 CLI 回传机械计数，不向用户播报这些计数。冲突先说明影响并由用户裁决，不默认以最新陈述覆盖先前确认。

          - 例如：已有 18 条，新增 1 条、修改 1 条后只报告新增与修改的内容要点，不重贴其余 17 条，也不播报“共 19 条”等机械计数。
          - Agent 推荐尚未获用户选择：可记 pending，不得记 accepted；实验验证推荐可行后仍不自动改为 accepted。
          - Agent 在回复中附依据呈现“同时只开一个验证窗口”的推导，用户回答同一回复中的另一个问题而未反对：可记 accepted，内容写明“Agent 推导、用户未反对”，不写“用户确认”；用户之后推翻时按新意见修订。
          - 用户新陈述与既有确认矛盾：先裁决，再按裁决局部更新。
      - name: 条目写入标准
        body: |-
          [Decision Record](element:decision-record) SHALL 让未参加对话的读者理解用户意图、决定、依据和每项决定的适用范围。待确认条目保留问题、假设或建议；重要的价值判断、方案取舍和实施约束随决定传递，保留条件、数值、例外、时序及原样正反例。用户明确要求保留的材料优先保存，不以 Agent 的重要性判断省略。理由与实验事实以 informative 保存，不升格为规范义务；已排除方案仅保留必要内容与理由。

          已确认的组件结构 SHALL 写入结构部分，未确认结构方案先以 pending 条目的自由文本表达，不提前结构化，不混入未确认字段。

          - 用户以“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行（缺少 C）”对齐规则：同时保留规则与例子原文，不能只记概括。
          - 用户确认新增 Element、parent 与 kind：写入结构部分；尚未确认的候选 parent 只记 pending。
          - 实验测得某方案可行：记录实验依据，方案是否采纳仍由用户决定。
      - name: 保持依赖设计一致
        body: |-
          Decision Record 变化时，使用方 SHALL 标识受影响的设计、Summary 与语义判断，要求消费者重载并重新检查；未受影响内容保持不变，不得复用已经失效的确认。

          - **记录修订使结论失效**

            - 一个已确认条件或结构位置被修订
            - 依赖旧条目的设计、Summary 与语义判断不再视为有效，重新核对后才能继续交接。
      - name: 在交接前落定记录决策
        body: |-
          Decision Record 机制 SHALL 在形成过程交接前落定恰好一个记录决策：已持久化记录、用户明确授予的豁免、或本次确认不含 normative 内容的声明。交接前 SHALL 对照确认对话检查各规范性确认均已记录或明确豁免；已有部分记录不覆盖后续遗漏的确认，缺失时先补录。存在 normative 确认而三者皆缺时 SHALL 停止交接。豁免 SHALL 由用户授予并将其理由记录于 Design Summary（Explore）或 `build.md`（Build）与 provenance。SHALL NOT 以静默跳过代替任何一态，SHALL NOT 为满足决策而创建空记录，并在后续新增 normative 确认时重新开启已豁免的决策。

          - **有规范确认却未落定决策**

            - 已确认设计含至少一条 normative 确认，且既无记录也无豁免
            - 停止交接并先补录；用户拒绝记录时记录其豁免与理由
            - 不创建空记录，也不以无记录继续

          - **用户授予豁免**

            - 用户明确表示本次不建立记录
            - 记录该豁免及其理由，进入 Design Summary 或 `build.md` 与 provenance 并可被下游验证
            - 后续新增 normative 确认时重新开启记录决策

          - **本次无规范内容**

            - 已确认设计仅含说明性材料、备选讨论或未被选用的建议
            - 显式声明本次无 normative 内容，不要求建立记录
      - name: 按写作规则编译细节
        body: |-
          消费者 SHALL 只把适用且已采纳的规范要求编成承诺。针对本次演进的目标、方案、实施和验证要求在 Change Plan 中完整表达；持续要求直接核对 Expected Semantic Model。Build 对照完整 Candidate。每项要求在所属位置保留确认的条件、数值、时序与例外。用于讨论的例子和确认的规范场景分开；持续有效的规范场景原样或等价具体地写成 `Key Examples` 中的示例。结构对象按标识编入相应目标，已有语义一致时无需差量。

          Propose 与 Build SHALL 直接对照适用的完整确认依据与实际成文结果。影响目标的 pending 问题先解决，不适用或无影响项说明理由；结构通过不代替语义核对，无需逐细节提交位置或摘录。
      - name: 载入记录时同步当前设计依据
        body: |-
          Build、Explore 与 Propose 的 Agent SHALL 经 CLI 操作 Record。首次接手、上下文丢失与交接前 SHALL 完整读取当前记录；已掌握且未发生相关变化的依据可以复用，普通局部补读 SHALL 按条目选择，不固定执行 show/status/check 三连。需要判断 drift、结构有效性或恢复失效结论时 SHALL 执行对应检查，不以减少调用跳过适用门禁。

          新对话首次完整载入，或缺少已展示且仍有效的基线时，Agent SHALL 以自然语言概述全部已确认内容与待决问题；不播报文件名、hash、成功状态或机械计数。同一对话的普通读取不重复展示全量基线；写入后只报告本次内容要点和决策状态变化，修改已确认内容单独标出。

          发现无效内容或相关 drift 时 SHALL 说明诊断并调和受影响结论，不复用失效依据。操作提示词 SHALL 不宣告允许 Agent 直接编辑文件或绕过 CLI。
      - name: Key Examples
        body: |-
          编译后的目标 SHALL 保留已确认场景、数值与结果。

          #### 具体标签不泛化

          记录确认“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行”，则验收区保留 A、C、ABC、ACD、AB 及各自结果，只写“一个事件覆盖全部当前标签，另一个只覆盖部分标签”不足以覆盖该场景。

          #### 默认上限不泛化

          记录确认每路候选上限 K 可配置、默认 32，则目标机制写明默认值 32，而不是“存在一个可配置上限”。

          #### 适用范围不同

          “本次改造不得引入新的第三方依赖”和“项目不得引入新的第三方依赖”都可为 accepted normative。前者落实到本次方案，后者须在目标模型中成立；后者已由当前模型完整表达时无需另写差量。
  element:design-exploration:
    declaration:
      identity: design-exploration
      kind: element
      parent: explore
      title: Design Exploration
      definition: Design Exploration 在 Explore 中借助模型与项目证据推进设计判断、方案比较和用户确认。独立探索组织完整设计并交付会话内 Summary，返回探索解决已识别的设计问题及其影响。
    sections:
      - name: 处理确定性影响
        body: |-
          Design Exploration SHALL 将 CLI 返回的格式、版本与显式上下文变化纳入设计复核；CLI 可提供确定性影响线索，但不能据此断言自然语言设计无冲突或完整。

          - **上下文变化后复核设计**

            - 记录关联的 current Semantic Model 上下文发生变化
            - 重查相关设计和授权，区分预期模型演进与未解决矛盾，而非直接丢弃记录或接受新状态。
      - name: 确认适用设计
        body: |-
          Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按共享决策分级处理：项目证据或实验能得出的事实先查证或实验，仍不清楚才询问；能从用户已表达的偏好和要求（含最初请求）、已确认约束或常见做法明确得出的默认值由 Agent 自定，并在下一次回复中连同依据呈现，可批量呈现；需要用户裁决的事项说明当前理解和疑点并给出推荐，一次一问并等待。用户已表达的内容不重复询问，不采用固定问卷。

          Design Exploration SHALL 主动发现需要用户选择的决策点，通过一次一问、方案比较与适用 section confirmation，确认行为、Element Contracts、implementation approach、data flow、technology、验收标准、风险 及其他必要设计维度。结合项目性质、既有实践、技术约束与失败后果，将适用项目要求（包括宽泛的质量目标）具体化为相称的保障方案、可观察结果与判定依据。主动提出影响预期行为的异常结果、边界与竞争事件，包括适用的时间起点或容差。能合理确定的细节按依据补全；实质取舍及依据之外的保障说明后果、给出推荐及理由并等待用户裁决。推荐与未选方案不得当作已确认决定。关键条件、动作与可观察验收结果 SHALL 随设计确认，不能仅确认测试工具或技术方案名称；完整 Sections（包括示例）与 tasks 留给 Propose 文档化。

          - **多个实现方案符合目标语义**

            - 多个方案具有不同权衡
            - Design Exploration 比较方案并请求用户选择

          需要实践求证的可行性问题 SHALL 交 Experimenter 设计并执行实验，在 Explore 内取得结果再确认相关方案；需要反复尝试或会产生大量输出的实验必须委派，Agent 只取回结论与证据文件路径。需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。实验事实与用户决策分开记录。

          Agent SHALL 在推荐或采纳方案前，依据相关证据分别判断方案在预期使用场景下能否满足用户实际需要（Validation）、在适用约束下是否可行，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委派 Experimenter 设计并执行最小判别实验。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          在判断具体路线之前 SHALL 先评估改变本身的价值与适当范围。区分问题成立、改进值得、路线可行有效且成本合理三种判断。关键依据变化时重新评估并说明理由，明确的情形无需固定问卷或额外批准。
      - name: 形成不持久化的 Design Summary
        body: |-
          独立探索的适用设计已确认、必要可行性实验完成后，Design Exploration SHALL 形成 conversation-only Design Summary 供 Propose 使用。存在记录时先完整重载当前设计及状态，检查内部冲突、与拟议设计的冲突及影响当前目标的 pending 问题，先由用户裁决。用户确认即授权相应记录更新，无需额外写入授权；保存后核对差异与受影响设计。

          - 冲突或影响当前目标的未决决策未解决：不输出可交接 Summary。
          - 用户裁决修订后：按裁决更新，重查受影响结论再输出。
          - Summary 后记录变化：相关结论失效，重查后才能交接。

          返回探索 SHALL 按实际疑问复核受影响设计，用户确认后及时记录。必要可行性结论、条件、边界和验收结果已确定且相关冲突已解决时即可交回，无需独立 Summary。
      - name: 设计自查与忠实交接
        body: |-
          Design Exploration SHALL 在交接前用适用的边界或竞争事件序列检查机制、不变量、时序和失败行为。已确认设计能确定答案的表达或推导错误 SHALL 由 Agent 修正；需要新增或改变决策时 SHALL 按共享决策分级处理，属于用户裁决的询问用户。影响当前目标的未决决策 SHALL 阻塞可交接声明；延后或排除范围 SHALL 经用户确认，不能把当前必需行为静默推给 Propose。

          Design Summary SHALL 保留已确认行为、范围、决策及理由，包含适用条件、数值、例外、时序和关键验收结果；推荐、未选方案、未决事项与用户明确排除的范围 SHALL 保持可区分。有记录时引用当前文件名，不重复记录全文，不携带内容指纹。记录内容变化时重新读取当前依据并复核受影响的设计。Summary 保持会话内，不新增永久决策台账。Propose 仍可在文档化时发现新缺口。
      - name: Key Examples
        body: |-
          设计讨论 SHALL 把适用的抽象要求落到具体风险、方案和可观察结果，区分既有要求与待选能力。

          #### 高可靠性项目中的保存

          项目要求“本项目对可靠性有很高的要求。”用户讨论保存功能时没有重述。无论该要求来自本环节适用的 Hook 还是其他适用项目依据，Agent 都主动分析可能的数据损失、失败后保留的状态和相称的保护与验证方式，明确如何观察保存成功与失败的结果。仅凭这句要求不能断定必须支持跨进程崩溃恢复；认为值得提供时说明取舍，请用户决定。
      - name: 使用当前 Decision Record 的完整内容
        body: |-
          Design Exploration SHALL 在开始、恢复和准备输出 Summary 时读取存在的完整当前记录，联合 Semantic Model、项目证据与实验结果使用当前设计，区分 pending、accepted 与 excluded；只将已采纳规范内容作为确认依据，不得仅依赖最近对话或记录摘要。无记录时 SHALL 直接按通常流程探索。

          - **恢复已有记录的探索**

            - 已有记录而对话中仅剩部分上下文
            - 通过 CLI 读取完整当前记录后继续，保留未出现在最近对话中的确认。

          - **没有记录时正常继续**

            - 记录不存在
            - 基于模型与项目证据自审设计，不要求建立空记录。
  element:deterministic-operations:
    declaration:
      identity: deterministic-operations
      kind: element
      parent: cli
      title: Deterministic Operations
      definition: Deterministic Operations 是 Realization 中提供可复现操作的 CLI 能力。它包含结构化查询、状态管理、程序化校验、验证证据持久化与原子状态转换，支持显式请求的差异和完整语义读取；静态工作指导由受管文件承载。它不替代用户意图裁决、Agent 语义判断或独立质量评估。
    sections:
      - name: 对模型和 Change 提供结构化操作
        body: |-
          Deterministic Operations SHALL 支持 Semantic Model 与 Change 的查询、搜索、影响分析、差异、验证与派生呈现，并以 identity 而非文件位置寻址语义对象。发现型命令 SHALL 默认返回完成其职责所需的最小投影；current Semantic Model 的完整语义 SHALL 只在调用方显式提供 stable identity 后由 `arch query` 返回，完整 Contract SHALL 只在显式使用 `--contract` 时返回；活动 Change 的期望语义 SHALL 只在调用方显式提供 identity 或显式使用 `--all` 时由 `xirang expected` 返回：显式 identity 返回所选对象的完整期望内容，`--all` 返回全部改动对象的期望内容且未改动 Section 只列标题与未改动标记；默认只返回改动索引。CLI 不得以默认摘要、截断或改写替代完整 Definition 或 Contract。

          首建状态 SHALL 由 CLI 在已有入口按当前工作区与 Semantic Model 来源判定，不要求调用方另行探测目录或执行首建预检。`arch search`、`arch outline` 等 current Semantic Model 查询仍只查询 current Semantic Model，不隐式选择活动 Change，也不为首次建模引入一套 `arch … --change` 查询。已 setup 且没有语义内容时，集合查询成功返回空结果，不虚构根；CLI 在当前入口随空模型状态指出可依据授权项目证据继续 Explore、记录用户确认，由 Propose 形成首个完整 Change，无须先 Build。请求明确 identity 时仍按该对象不存在处理。空结果不是写入授权。未 setup 时指出需要 setup；Semantic Model 来源存在但损坏时报告实际缺口，不给合法首建指引，不允许记录、编译或交付以空基准绕过缺陷。已有语义内容的有效模型沿用通常的查询结果，不输出首建说明。

          - **渐进式模型读取**

            - Agent 尚不知道相关 identity
            - 使用 `xirang arch search <query> --limit <n>` 定位候选
            - 再按需使用 `arch outline` 或 `arch impact` 获取层级和关系范围，使用 `arch query` 获取选定 Declaration，最后使用 `arch query --contract` 获取选定完整 Contract

          - **读取 Change 目标**

            - Agent 需要某个活动 Change 的目标语义
            - 使用 `xirang expected <change>` 取得改动索引，再以 `xirang expected <change> <identity...>` 取得所需对象的期望内容
            - 不打开 Delta 文件，也不把 `arch query` 返回的当前 Contract 与 Delta 自行合并

          - **全局结构诊断**

            - Agent 需要恢复全局结构，或整体模型认知在上下文压缩、长会话或切换后丢失
            - 使用 `xirang arch outline --definitions --definition-depth <n> --relationships --metamodel` 获取完整 Declaration、Relationships 和 Metamodel
            - 该输出不包含 Contract，普通探索不将其作为默认入口

          - **显式完整读取**

            - Agent 已确定需要判断某个 Element 的完整语义
            - `arch query <identity>` 返回完整 Declaration，`--contract` 额外返回该 identity 自有的完整 Contract
            - 不从 impact、outline、旧摘要或实现证据猜测缺失语义

          默认呈现 SHALL 交付下游操作需要的实际状态、选择范围与凭据；JSON 以 `data` 保留请求的业务结构，诊断按调用汇总。失败时能独立使用的部分按命令交付并标明缺口；整体读取失败不得拼成貌似有效的完整模型。
      - name: 原子提升 Candidate
        body: |-
          Candidate promotion SHALL 在用户确认精确版本后原子整体替换 current Semantic Model。

          - **Promotion 失败**

            - 原子替换无法完成
            - current Semantic Model 不进入部分提升状态
      - name: 在 Sync 前完整验证
        body: |-
          Delta sync SHALL 在应用前完整验证 Semantic Delta 与 Expected Semantic Model。

          - **Delta 无效**

            - Sync 准备阶段发现验证错误
            - current Semantic Model 保持不变

          current Semantic Model 没有语义内容时，首个 Change SHALL 从空基准验证全部 Entries 的合并目标。已有模型损坏不得使用该入口；目标无效或准备后语义内容变化或写入路径不安全时不交付。
      - name: 最小重写 Sync 单元
        body: |-
          Delta sync SHALL 只重写 Semantic Delta 实际影响的存储单元。

          - **Delta 只影响一个 Element**

            - Sync 应用该 Delta
            - 无关模型单元保持原字节不变
      - name: Sync 失败完整回滚
        body: CLI SHALL 在交付的同次调用中对模型写入与正式归档移动共同处理失败。正式移动失败时撤回本次模型写入并保留活动 Change。此保证不包括进程终止后的恢复。放弃只归档 Change 和绑定 Record，保持 current Semantic Model。正式归档成功后，原始工作区本次 Exchange 的独立移动或容量统计失败只产生警告。
      - name: 持久化验证证据
        body: Deterministic Operations SHALL 为委派建立本地上下文，核对工作区、实际提交与引用，按 Change 互斥、原子地保留实施基线与逐次委派的正式交付事实。查询区分形成缺口、任务进度、已交付文件和已导入记录。CLI 为 Agent 提供证据，不从评价或提交关系判定能否推进。
      - name: 序列化是 IR 的确定性函数
        body: 框架语义序列化 SHALL 是当前 IR 的确定性函数，相同 IR 产生相同语义输出。重写既有 Semantic Model 单元时还须独立保留该单元的[用户元数据](element:semantic-model)；语义指纹不替代写入所需的实际文件基准。
      - name: 固定 Frontmatter 键顺序
        body: |-
          模型序列化 SHALL 以固定键顺序输出 frontmatter。

          - **序列化 Markdown 单元**

            - 系统写入同类实体
            - frontmatter 字段顺序保持确定
      - name: 排序 Relationship Entries
        body: |-
          模型序列化 SHALL 按 `source`、`kind`、`target` 依次排序 Relationship entries。

          - **输入容器顺序不同**

            - IR 包含相同 Relationship 集合
            - 序列化列表顺序一致
      - name: 验证序列化往返属性
        body: |-
          测试层 SHALL 以属性测试验证 `parse(serialize(ir))` 与原 IR 相等，并覆盖转义、多行文本、空集合与缺省字段。

          - **序列化边界输入**

            - 属性测试生成有效边界 IR
            - 序列化后重新解析得到语义相等 IR
      - name: 规范化无权威顺序集合
        body: |-
          语义比较 SHALL 将 Elements、Relationships、Kinds 及 `parents`、`children`、`sourceKinds`、`targetKinds` 作为无序集合规范化后比较。

          - **仅集合排列变化**

            - 两个模型只在无权威顺序的排列上不同
            - diff 不报告语义变化
      - name: 保留 Contract 条目顺序
        body: |-
          Element Contract 内 Section 顺序 SHALL 保留并参与语义比较；Section 正文（包括示例）按原文比较。

          - **Section 顺序变化**

            - 同一 Contract 的 Sections 被重排
            - diff 报告语义变化
      - name: 规范化散文比较
        body: |-
          散文比较 SHALL 只规范化行尾与文件末尾空白后逐字比较。

          - **散文仅行尾不同**

            - 两份散文只存在行尾编码差异
            - diff 不报告语义变化
      - name: 排除非语义存储信息
        body: |-
          派生字段、文件路径与文件名 SHALL NOT 参与语义比较。

          - **单元只改变文件位置**

            - 实体内容与 identity 不变
            - diff 不报告语义变化
      - name: Comparison 不参与 Review Digest
        body: |-
          Candidate comparison availability 与 diff 输出 SHALL NOT 参与 review digest；digest SHALL 只绑定 Candidate 的审查内容。

          - **current Semantic Model 状态在 Candidate 不变时变化**

            - 相同 Candidate 针对不同 comparison availability 进行校验
            - Candidate review digest 保持不变
      - name: 完整处理 Element Definition
        body: |-
          Deterministic Operations SHALL 在 IR、解析、校验、序列化、Semantic Delta、semantic diff、fingerprint、Candidate、Sync、查询、搜索与影响分析中保留完整 Element Definition，并 SHALL NOT 以展示 excerpt 替代或截断该规范文本。发现型 projection MAY 省略 Definition，但不得返回伪造摘要；显式 `arch query` 与 `arch query --contract` SHALL 返回选定 identity 的完整 Declaration 与 Contract。

          - **发现与完整读取分离**

            - Agent 使用 search、outline 或 impact 定位范围
            - 这些发现 projection 可以只返回 identity、层级、匹配证据或关系摘要
            - Agent 对需要判断的 identity 使用 `arch query`，不得把发现结果当作完整语义

          - **完整目标语义保持原样**

            - ADDED 或 MODIFIED Declaration、query、fingerprint、Candidate validation 与 Sync 需要 Definition
            - 使用完整 Definition 确定目标语义，不做摘要、截断或语义改写
      - name: 拒绝 Legacy Declaration Summary
        body: |-
          Deterministic Operations SHALL 对当前 Semantic Model、Candidate 或活动 Change 中 Element Declaration 的 legacy `summary` 返回明确 error，SHALL NOT 将其作为 alias、fallback 或未知字段静默删除。

          - **Parser 遇到 Legacy Summary**

            - 当前输入的 `element-declaration` 包含 `summary`
            - 加载失败并指出应迁移为 `definition`
      - name: 隔离受控文件路径
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Archive 随 Change 移动绑定 Record 时 SHALL 遵循同一 containment 与 symlink 规则。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          - **Managed path 是 symlink**

            - 任一记录或 Build 快照路径是 symlink 或逃逸受控根目录
            - CLI 返回稳定路径错误，不跟随链接也不写入目标

          - **Windows 路径分隔符不同**

            - record 命令在 Windows project root 下构造 managed path
            - CLI 使用 Node.js path API 保持 `.xirang/records/` 与 Build 快照路径的 containment，并仅在 JSON presentation 中转换为 project-relative POSIX path
      - name: 通过 Show 与 List 呈现 Change 编译结果
        body: |-
          Deterministic Operations SHALL 从当前 Semantic Model 与 Change 的三分区 Semantic Delta 编译顶层 `show` 结果、顶层 `list` JSON 与 `--long` 文本结果，SHALL NOT 将 Change Plan 或 change-local `specs/` 作为 Semantic Delta 来源。改动计数 SHALL 以对象为单位：Section 变化归入其宿主 Element，与 `xirang expected` 改动索引一致。

          - **获取 Change JSON**

            - 用户或 Agent 运行 `xirang show sample --json`
            - CLI 在 `data` 返回 `change`、`title`、`valid`、对象级 `counts`、与 `xirang expected` 改动索引同形的 `objects`，以及 `proposal` 原文；compiler 警告与错误进入 `diagnostics`

          - **获取稳定 Change 列表 JSON**

            - 用户或 Agent 运行 `xirang list --json`
            - CLI 在 `data.changes` 返回列表，每项保留 `name`、`title`、`valid`、`status`、Goals 与 Required Corrections 的分组计数、`changedObjects`、Quality 记录可用性与 ISO 8601 的 `lastModified`

          - **获取详细 Change 文本列表**

            - 用户运行 `xirang list --long`
            - 每个活动 Change 的文本结果包含 title、改动对象数与 Goals、Required Corrections 的完成情况

          - **列出 Change 改动对象数**

            - 用户或 Agent 请求包含改动数量的 Change 列表
            - `changedObjects` 等于该 Change 编译结果的对象级改动数，与 `show` 的 `counts.objects` 一致

          - **Change 编译失败**

            - 三分区 Semantic Delta 无法形成有效 Expected Semantic Model
            - `show` 非零退出并按所选模式返回诊断，不返回 `objects`；`list` 中该项为 `valid: false`、`changedObjects: null` 并附诊断

          - **忽略旧 Change 语义来源**

            - Change Plan 含有旧式 Delta 描述或 Change 目录含有 change-local `specs/`
            - Show 与 List 只使用三分区 Semantic Delta 和当前 Semantic Model 推导结果
      - name: 使用 Verb-first CLI 与 Element Contract 术语
        body: |-
          Deterministic Operations SHALL 仅通过顶层 verb-first commands 提供 Change 展示、列表与验证能力，并 SHALL 以 `contract` 作为 Element Contract 在 flags、type selectors、JSON discriminators、交互选项、completion 与 diagnostics 中的公开术语；CLI SHALL NOT 注册 deprecated `xirang change` command group，也 SHALL NOT 接受旧 `spec` forms 或 forwarding aliases。

          - **使用唯一 Change 操作入口**

            - 用户运行顶层 `xirang show <change>`、`xirang list` 或 `xirang check <change>`
            - CLI 提供对应有效能力，且 `xirang change ...` 不再是已注册 command group

          - **创建 Change 不受影响**

            - 用户运行 `xirang new change <name>`
            - CLI 继续通过 verb-first `new` group 创建 Change

          - **校验 Element Contract**

            - 用户需要校验 current Semantic Model 中的 Element Contract
            - 使用 `xirang arch check` 校验整个 current Semantic Model，诊断以 identity 指明所属 Element；`check --contracts` 与 `check <element> --type contract` 按未注册 option 非零退出

          - **拒绝旧公开形式**

            - 用户提供 `--specs`、`--type spec` 或 `xirang change ...`
            - CLI 将其视为未注册 option、type 或 command，而不静默转发到新形式
      - name: 返回记录校验与上下文变化
        body: |-
          Record validation SHALL 分别报告格式、文件标识、结构部分的 Kind / parent / Relationship 端点解析、显式上下文关联与模型变化的确定性诊断，不推断自然语言冲突或完备性。相关上下文变化 SHALL 阻止复用旧检查结论；意图判断由 Agent 完成并由用户裁决。已初始化工作区的首个 Change 和初始 Build 均可基于有效空模型，存在而损坏的模型必须报错。

          - **合法缺失与损坏分离**

            - 首个 Change 或首次 Build 没有 current Semantic Model，或已有模型损坏
            - 前者可创建合法记录，后者失败并保持源与目标不变。

          - **结构引用无法解析**

            - 结构对象的 kind、parent 或 Relationship 端点无法解析
            - 返回带对象与字段的稳定诊断，不写入。

          - **格式合法不等于意图完整**

            - 记录通过格式与结构校验但仍可能遗漏某个行为例外
            - CLI 只报告确定性有效性，不输出已完成语义覆盖的结论。
      - name: 提供稳定 Record JSON Contract
        body: Record JSON SHALL 以 `success` 表达本次调用结果，`data` 仅编码请求的数据或必要交付结果，警告与错误在同一对象的 `diagnostics` 中。无结果、无诊断的写操作成功仅返回 `{"success":true}`；`record check` 作为检查类命令在 JSON 中返回结论数据；失败非零退出。必要的创建文件名正常返回，普通回执不暴露内部来源或目标指纹；选择读取与完整读取各自保留所请求的全部内容。
      - name: 核对记录的已确认结构
        body: CLI SHALL 在顶层 Change 校验中将每份绑定 Record 的已确认结构与完整 Expected Semantic Model 比对，在 Candidate 校验中将 Build 来源快照的已确认结构与 Candidate 比对。只核对声明的对象和仍有语义的字段，兼容保留的旧格式元数据不参与比对，确认删除要求目标不存在。冲突须指出来源、对象和字段，阻止对应校验通过。无记录时跳过该项。自然语言的落实由 Agent 判断。核对为只读操作，不写证明文件或维护覆盖状态。绑定清单与 `record status` 的上下文变化判断独立可用。
      - name: 区分初始化来源与 current Semantic Model Comparison
        body: |-
          Candidate validation SHALL 将 `candidate.yaml.baseline` 的初始化来源与当前 Semantic Model 的 comparison availability 分别表达。

          - **Clean Candidate 面对现有 current Semantic Model**

            - Candidate 从 clean 初始化且当前 Semantic Model 存在
            - validation 仍以当前 Semantic Model 作为 comparison baseline
      - name: current Semantic Model 存在时生成 Promotion Diff
        body: "已初始化工作区的当前 Semantic Model 可安全读取且有效（包括没有语义对象）、调用方请求 Candidate comparison 详情时，Candidate validation SHALL 返回 comparison.baseline: current、comparison.diff: available、current Semantic Model fingerprint 与从 current Semantic Model 到 Candidate 的真实 semantic diff。diff entries SHALL 完整表达 promotion 的 ADDED、MODIFIED 与 REMOVED 语义；未请求详情时不回传该比较内容。"
      - name: 以 check 校验 Change、以 expected 呈现改动
        body: |-
          `xirang check <change>` SHALL 完整执行只读 Change 校验。默认模式只报告问题，成功且无问题时静默；JSON 在 `data` 返回 `{change, valid, checks}`，`checks` 分别给出 delta、target、tasks、records 各项结果，批量包含已校验、通过和失败数，未识别对象不计入。`check` 不呈现改动，不创建展示文件。

          Change 的对象级改动 SHALL 由 `xirang expected <change>` 呈现：改动索引 `objects` 及对象级 `counts`。系统 SHALL 使用同一 Change compiler 取得校验与改动，不注册独立 diff 命令，也不将改动列表持久化为 Change artifact。`xirang expected` 是期望状态投影命令而非 diff 命令，只在所投影对象的改动部分以 diff 呈现。改动为空也是有效查询结果。
      - name: 以实体标识输出差异
        body: |-
          差异输出 SHALL 以 entity type 与 identity 为键，SHALL NOT 携带存储分区信息。

          - **输出模型差异**

            - CLI 报告变化实体
            - 使用 entity type 与 identity 定位条目
      - name: 管理 Decision Record 生命周期
        body: |-
          `xirang record` 以文件名作为非空 Decision Record 的唯一标识，Build 与 Change 各用独立实例。保留完整读取、选择读取、CLI 局部更新和内部模型基准，不引入记录修订号，不要求调用方提供 `sourceVersion`。条目显式区分 nature 与 decision，结构只承载已确认目标，缺失状态不得默认确认。Change-context Record SHALL 可经 bind 绑定到唯一活动 Change，一个 Change 可绑定多份；除非用户明确授权 `record discard`，绑定 Record 保持活动；Archive 随 Change 归档 当时仍活动且绑定的 Record。经授权丢弃的 Record 不随 Change 归档。CLI SHALL NOT 提供 consume 操作。

          更新保留未提及内容与结构字段合并语义；默认成功静默，显式 --diff 返回本次差异。show 按请求返回完整内容，不回显内部 hash 或 baseline。实现 SHALL 支持用户直接编辑合法记录；Agent 工作台仍 SHALL 要求通过 CLI 操作，不提示绕过 CLI。格式失败时 SHALL 给出来源、原因、已有的可靠位置、简短提示、模板获取方式和修复用法。Agent 可通过受控入口读取损坏的持久化原件并提供完整候选。CLI 在原件未变、格式与结构有效且绑定、确认、决策及历史基准得到保护时才原子替换；失败保持原件。CLI 校验格式与确定性关系，不代用户确认设计。
  element:explore:
    declaration:
      identity: explore
      kind: element
      parent: intent-first-path
      title: Explore
      definition: Explore 是 Intent-first Path 中基于 Semantic Model 与项目证据澄清意图、范围、影响和设计的活动。它随用户确认维护中间设计，独立探索交付 Design Summary，受已有设计问题触发时交付该问题及相关决定的解决结果，不编写完整 Change 或实现项目。
    sections:
      - name: 识别语义影响面
        body: |-
          Explore SHALL 结合 Semantic Model 的 Elements、Relationships、Element Contracts 与授权项目证据识别影响面。普通探索 SHALL 按明确问题渐进读取：先用 `arch search --limit` 定位候选，再用层级或影响 projection 缩小范围，再查询选定 identity 的完整 Declaration，只有需要判断完整规范语义时才查询完整 Contract。Explore 不得自动读取影响分析返回的全部 Elements Contracts。

          - **逐步确定语义范围**

            - 用户意图涉及尚未定位的模型概念
            - Explore 按 `arch search`、`arch outline`/`arch impact`、`arch query`、`arch query --contract` 顺序按需展开
            - 每次扩大读取都回答一个明确的设计问题

          - **保留完整语义读取**

            - 选定 Element 的 Definition 或 Contract 影响判断
            - Explore 查询该 stable identity 的完整语义
            - 未加载的 Definition、impact identity、旧摘要或实现证据不得代替该读取

          - **全局恢复有明确触发条件**

            - 整体模型理解已丢失、上下文压缩或需要全局结构诊断
            - Explore 使用 `arch outline` 显式展开所需结构，必要时全部展开 Definitions、Relationships 与 Metamodel
            - 全部展开不是普通探索的默认入口

          在已初始化但没有语义内容的工作区，首次 Explore SHALL 接受普通模型查询返回的有效空结果，基于用户意图与授权项目证据识别拟建范围，按确认即记录，不要求先 Build。current Semantic Model 存在但无效时不得以空基准记录确认。
      - name: 一次一问并比较方案
        body: |-
          Explore SHALL 结合本次意图与适用项目要求完善设计，即使用户未重述既有要求。把抽象质量目标展开为相称的保障方案与可观察结果，主动识别影响行为的失败、边界、竞争事件与实现取舍，按共享决策分级处理。需要用户裁决的决策通过一次一问与方案比较推进，并由用户确认选择；Agent SHALL 给出推荐与可观察后果，不将推荐当作确认。可推导默认值由 Agent 自定，并在下一次回复中附依据呈现；事实先查证或实验。适用的关键验收结果随设计确认，完整制品留给 Propose。

          - **存在多个合理方案**

            - 不同方案具有不同权衡
            - Explore 比较方案并一次请求一个用户决策

          Agent SHALL 区分用户意图、实现方案与技术事实，允许用户只表达意图、只提出路线或混合表达；在确定方案前主动理解现状、问题、期望结果与约束，区分候选路线和明确要求。影响问题定义、方案选择或结果判断的缺口 SHALL 按上述决策分级澄清；询问时说明当前理解和疑点。用户已表达的偏好和要求（含最初请求）不重复询问，不采用固定问卷。

          Agent SHALL 在推荐或采纳方案前，独立判断方案的可行性及能否在约束下达成预期结果，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。
      - name: 分段确认复杂变更设计
        body: |-
          对复杂变更，Explore SHALL 分段确认适用的行为、Element Contracts、implementation approach、data flow、technology、验收标准与风险。

          - **变更跨越多个设计维度**

            - 单次确认不足以审查设计
            - Explore 逐段呈现并确认适用维度
      - name: 确认窄变更最低设计集
        body: |-
          独立探索窄变更时，Explore SHALL 至少确认 问题、影响范围、方案与验收标准，包括如何判定目标达成。

          - **变更范围有限**

            - 完整复杂设计分段不适用
            - Explore 仍确认最低设计集
      - name: 不形成完整 Change
        body: |-
          Explore SHALL 在用户确认时通过 [Decision Record 机制](element:decision-record-mechanism) 记录适用范围和依据，完善设计，不提前编写完整 Change；整体设计接近完成后，由 Propose 组织并编写实际草稿。探索中后续发现可以使此前设计修订，记录按当前状态更新，避免每次反复都重写完整制品。Explore SHALL NOT 实现正式 Change。

          - 先确定的条件因后续发现改变：取得必要用户裁决后更新中间记录，未进入 Propose 时不展开完整 Delta、Plan。
      - name: 澄清 Element Definition 影响
        body: |-
          Explore SHALL 在概念内涵或范围变化时，澄清影响目标、范围或方案的重要选择，并在 Design Summary 中保留已确认的边界与 Definitions。Propose MAY 基于这些依据完成局部模型组织和完整目标 Definition；Explore 不以预先完成全部目标层级作为交接条件。

          用户确认的 Declaration 字段 SHALL 通过 Decision Record 机制写入结构部分，允许只含已确认字段；未确认字段不得标为已确认。仅改变规范行为时 SHALL NOT 制造 Declaration 变化。

          - **已确认意图足以支持组织**：目标、范围与方案已明确，尚需决定局部层级表达；Explore 可以交付已确认依据，由 Propose 完成具体组织。
          - **实质边界未决**：不同概念边界会改变目标、范围或方案；Explore 先取得用户选择，不把待裁决问题当作普通成文细节。
          - **部分确认的 Declaration**：用户已确认 parent 与 kind，definition 仍在讨论；立即记录已确认字段，后续按实际确认补充。
      - name: 形成不持久化的 Design Summary
        body: |-
          独立 Explore SHALL 在适用设计确认并完成边界、竞争与一致性自查后输出 conversation-only Design Summary。Summary SHALL 保留已确认决策的条件、数值、例外、时序和关键验收结果，区分推荐、未决事项与用户确认的排除范围；影响当前目标且需要用户裁决的未决决策 SHALL 阻塞交接，Agent 不自行延期；可由 Propose 依据已确认意图和建模规则完成的局部模型组织不构成此类缺口。输出前 SHALL 对照已确认对话确认所有规范性确认均已记录或明确豁免，已有部分记录不代表后续确认已被覆盖。带记录时，只有完整重载、冲突调和和一致性复核通过后才能输出，并保留该记录的当前文件名供 Propose 发现来源，不带内容指纹。带豁免时 SHALL 交付无记录声明及其理由；本次无 normative 内容时 SHALL 声明该事实。SHALL NOT 创建空记录，也不以省略上述内容代替声明。

          呈现 Design Summary 供审阅后，Explore SHALL 停止，不主动提出开始实现；授权范围越过 Explore 时，依授权告知阶段转变并继续进入下一阶段。

          - **带记录完成 Explore**

            - 当前完整记录与拟议设计无未决冲突且适用设计已确认
            - 输出 Design Summary 并保留可供 Propose 发现来源的记录文件名，不把 Summary 另存为记录。

          - **已同意阶段计划**

            - 用户在 Explore 中明确要求“实施”，授权范围已达 Apply
            - Design Summary 呈现后告知进入 Propose 并继续，不停下等待用户再次调用。
      - name: 解决已有设计问题
        body: 当 Propose 或 Apply 需要探索方案、可行性或影响时，Explore SHALL 聚焦待解决问题及其后果，复用适用证据和已确认决定，只补读所需上下文。发现新的关联影响时扩大探索，按需比较方案、验证可行性、取得用户确认、记录设计并复核相关决定。不得把待决的设计交给下游猜测。问题及受影响的决定解决后继续已授权工作，无需另建 checklist、重走整套探索流程或交付独立 Design Summary。
      - name: 随确认维护决策依据
        body: |-
          发现相关记录、需保存影响设计的 pending 问题/假设、产生未豁免的设计确认、用户要求记录或修订、Summary 前发现记录缺口时，Explore SHALL 加载共享 Decision Record 机制的指导。按协议主动维护 pending 内容，用户确认后立即通过 `xirang record` 局部更新；不等待用户要求记录，不另行索要持久化授权。已呈现的推导默认值在用户回复未提出异议后，按 Agent 推导记录，不标为用户确认。修改已确认内容须用户允许，写入后只报告变化与概况。

          Explore SHALL 在入口运行 `xirang record list` 发现当前记录。首次接手、恢复或输出 Summary 前取得必要的完整当前记录；无法确认状态或发生相关 drift 时重新获取依据。普通讨论按需读取条目，复用当前内容，不在每次局部更新前机械重读；需要核对更新时检查 CLI 返回的差异。

          发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时，SHALL 重新读取完整记录与状态，并重建受影响的模型或项目证据。记录变化使受影响设计与 Summary 需重查。输出 Summary 前仍须核对已确认意图完整写入记录或明确豁免，不核对记录条目在目标 Delta 中的编译覆盖，并落定已持久化记录、用户明确豁免或无 normative 内容声明之一；不创建空记录，不默认豁免。
      - name: 改进的价值与范围
        body: Explore SHALL 先核实问题，再独立判断是否值得改变及改到什么程度，随后评估方案。比较不改、利用现有能力和更小范围的结果，结合收益、实施与长期维护成本和风险说明推荐，包括不改或少改的建议。依据变化时重新判断。需要用户取舍时请其裁决；知悉代价后用户仍要求推进则尊重决定。重要依据随确认传递。
      - name: 委派可行性实验
        body: |-
          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委派 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委派，Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          必要的方案可行性实验 SHALL 在 Explore 完成，为 Propose 奠定设计基础。Explore 向专门 Experimenter 提供待回答问题、约束和决策背景；由 Experimenter 自主设计并执行最小实验，交付方法、结果、分析与限制。Explore 依据证据继续比较方案、请求用户确认，不把实验成功当作方案已获采纳。不得以统一只读能力禁令阻止实验编写与执行。

          实验使用当前工作区、临时目录、项目副本或 worktree 等，由 Agent 与 Experimenter 根据情况选择；框架不预设选择策略，也不把执行细节逐项交用户设计。实验产物不视为正式 Change 实现。

          - Propose 前必须确认某 API 能力：Explore 提供问题与约束，Experimenter 设计并运行最小验证，Explore 将可行性证据和限制用于设计确认。
          - 需要用户在 Chrome 中配置自动填充并观察窗口是否弹到屏幕：Agent 自行执行该实验，输出写入文件并只读取摘要，不经 Experimenter 中转。
  element:explore-role:
    declaration:
      identity: explore-role
      kind: element
      parent: agent
      title: Explore Role
      definition: Explore Role 是 Agent 借助 Semantic Model、CLI 与项目证据探索设计时承担的角色。它经 CLI 记录用户确认，交付独立探索的 Design Summary 或返回探索的问题结论，不修改 Change 制品或项目实现。
    sections:
      - name: 交付 Design Summary
        body: |-
          独立探索时 Explore Role SHALL 在适用设计确认及当前记录冲突检查通过后向 Propose 交付 conversation-only Design Summary；存在记录时保留其当前文件名以便 Propose 确认来源；无记录时不强制创建。

          - **Explore 活动完成**

            - 适用设计已确认，存在时的记录已重载且无未决冲突
            - 交付有效 Summary 与可用来源标识，不以记录取代完整设计。

          返回探索时 SHALL 交回已解问题、关联影响和可用的记录依据，不额外要求 Summary。
      - name: 不实现项目
        body: Explore Role SHALL NOT 落实正式项目改动。必要的可行性实验可由 Experimenter 编写并运行；实验结果用于设计判断，不作为正式 Change 已实现的交付。设计稳定后进入 Propose 成文。
      - name: 按需读取并恢复当前语义
        body: |-
          Explore Role SHALL 按当前设计问题渐进读取 Semantic Model：先定位候选与范围，再读取所选 identity 的完整 Declaration，并仅在需要判断规范承诺时读取完整 Contract。Explore SHALL 复用当前阶段内仍有效的读取结果；不得将普通讨论或每次局部记录更新变成完整读取仪式。

          当上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Explore SHALL 重新建立完整记录、状态与受影响模型语义依据。未重新读取的 Definition 或 Contract 不得从 identity、title、旧摘要、残余对话或实现证据推断。每次扩大读取须对应明确问题，且读取范围不得超过回答该问题所需的 identities。
      - name: 形成有依据的设计判断
        body: |-
          Agent SHALL 区分用户意图、候选方案、明确路线要求与技术事实。用户可只表达意图、只提出路线或混合表达。Agent 负责理解现状、问题、目标及约束，从适用的项目背景、当前 Hook、所引用的指导或其他项目依据识别相关要求，按各自作用域使用。对抽象要求，结合项目性质、行业惯例、技术约束与失败后果主动提出相称的保障与验证方式。

          影响问题定义、方案选择或结果判断的事实先查证；按已表达偏好和要求、已确认约束或常见做法可合理确定的默认值自行补全，在下一次回复中附依据呈现，可批量说明。实质取舍及超出依据的保障交用户裁决，说明疑点、后果与推荐，一次一问并等待。已表达的要求不重复询问，不采用固定问卷。

          Agent SHALL 根据目标和约束同等审视用户与自身提出的方案，区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          可行性判断 SHALL 使用已有证据与推理能力，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委派 Experimenter 设计并执行最小判别实验；需要用户实时参与的实验由 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          Agent SHALL 以明确的可观察验收结果衔接后续实现与反馈；实验不代替正式项目验收。

          Agent SHALL 独立评估改进是否值得及合适范围，指出维持现状或采用较小方案的取舍，并随证据变化修正建议。涉及价值偏好或改变意图时由用户决定。
      - name: 维护中间设计并委派实验
        body: |-
          Explore Role SHALL 通过 CLI 维护 Decision Record，传递决定的理由及适用范围，可自主保存 pending 问题、假设与建议；已呈现的可推导默认值在用户回复时未遭反对，可记为 accepted 并注明“Agent 推导、用户未反对”；其他 accepted、excluded 及已确认内容的实质修订由用户决定。必要可行性实验委派 Experimenter 同时设计和执行，提供问题、约束及背景，并消费其证据继续设计；需要反复尝试或会产生大量输出的实验 SHALL 委派，Agent 只取回结论与证据文件路径。需要用户实时参与的实验由 Explore 自行执行，输出写入文件并只读取所需摘要。

          Explore 不写完整 Change、不提升 current Semantic Model，也不落实正式项目改动；允许实验所需的编写、运行及记录维护。用户确认设计只授权相应记录变化，不自行推导为普通项目文件、生成的 Agent 工作台或 Change 制品的修改授权。
  element:intent-first-path:
    declaration:
      identity: intent-first-path
      kind: element
      parent: change-formation
      title: Intent-first Path
      definition: Intent-first Path 从用户意图出发，通过 Explore 澄清设计，通过 Propose 形成或修订完整 Change。同一 Change 的阶段可在授权范围内往返，开工要求完整 Change 和明确实施授权。
    sections:
      - name: 从用户意图出发
        body: |-
          Intent-first Path SHALL 以尚待形成 Change 的用户意图为起点，并在项目实现前形成 Change。

          - **用户提出新意图**
            - 目标实现尚未发生
            - Agent 先进入 Formation
      - name: 再由 Propose 形成完整 Change
        body: Intent-first Path SHALL 由 Propose 形成或修订完整的 Semantic Delta 与 Change Plan。复用适用 Summary，无 Summary 时核对当前设计依据和待决问题。用户可随时切换阶段，不要求先完成或接受上一阶段。同一 Change 按 Explore → Propose → Apply → Archive 的次序授权至指定阶段，范围内可按需往返，超出范围须显式授权。用户限制、当前阶段的准备、确认、校验与独立操作授权仍适用。
      - name: Formation 后方可实现
        body: |-
          对于 Intent-first Path，Apply SHALL 只在用户明确授权实施、整个 Change 的目标相关决策已解决、Delta 与 Plan 完整，且满足 Apply 入口要求时开始或恢复实现。SHALL NOT 要求另行接受整份 Change，也不允许对当前 Change 局部开工。

          - **完整 Change 审阅后用户要求实施**
            - 用户未另行接受 Summary 或整份 Change，其他开工条件具备
            - 进入 Apply 并完成入口检查后开始实现。

          - **只有设计确认**
            - 还有影响目标的待决事项，或未获明确实施授权
            - 项目实现不得开始。
      - name: 先由 Explore 形成 Change 草案
        body: |-
          设计尚需系统澄清时，Intent-first Path SHALL 通过 Explore 澄清意图、范围与影响，在满足 Explore 自身门禁时形成不持久化的 Design Summary。若已确认依据足以形成 Change，SHALL 不强制先执行 Explore 或另行接受 Summary。

          为解决成文或实施中出现的设计问题返回 Explore 时，SHALL 只澄清问题及关联影响，解决后交回当前授权的工作，无需另作完整 Summary。
  element:interaction-surfaces:
    declaration:
      identity: interaction-surfaces
      kind: element
      parent: collaboration-structure
      title: Interaction Surfaces
      definition: Interaction Surfaces 是 Realization 中供用户与 Agents 配置、理解和操作息壤的交互界面体系。它建立和维护息壤项目、项目配置与 Agent 工具集成，提供确定性操作，并呈现 Semantic Model 与 Change-derived information。
    sections:
      - name: 维护项目与工具集成
        body: |-
          Interaction Surfaces SHALL 建立和维护息壤项目、项目配置与 Agent 工具集成。

          - **配置项目**

            - 用户建立或更新息壤项目
            - 界面维护项目与所选 Agent 工具的配置
      - name: 提供确定性操作
        body: |-
          Interaction Surfaces SHALL 为 Realization 提供确定性操作。

          - **重复相同有效操作**

            - CLI 接收相同有效输入
            - 操作产生一致结果
      - name: 不构成语义来源
        body: |-
          Interaction Surfaces SHALL NOT 构成新的规范性语义来源。

          - **界面显示派生信息**

            - 界面组织或布局模型信息
            - 规范语义仍由 Semantic Model、Change 与用户决策决定
  element:optimization:
    declaration:
      identity: optimization
      kind: element
      parent: quality
      title: Optimization
      definition: Optimization 是 Quality 中可选的实现改进活动。在保持目标语义和项目行为的前提下，独立发现有实际收益的机会，按委派只读评估或实施、验证并交付改进。是否继续投入及是否复审由 Agent 判断，纠正已有行为偏差属于实施工作。
    sections:
      - name: 读取完整优化依据
        body: 整体 Review 的发现处理后，Agent 可委派 OPT。委派前，Agent SHALL 确认发现已按性质和实际影响处置、必要的独立复审已完成，且复用的 Review 证据仍适用于当前实现。复审范围由实际影响决定；单有修正提交不机械要求新的 full-change Review。Optimizer SHALL 从实施检出的代码、Change Plan 和目标语义独立判断，结合项目证据与相关的既有 OPT 交付评估当前实现，不读取 Review 评价或原始 `.quality.json`。该混合正式记录可能出现在 `changed-files` 中；Optimizer 只从 Opt Context 的 `related` 读取既有优化交付。首次覆盖整个 Change，后续可缩小范围。每次以当前实际状态为准，既往结论须核实是否仍适用。
      - name: 优先消除不必要复杂度
        body: |-
          Optimization SHALL 优先识别可删除或简化的不必要复杂度。

          - **正确实现含冗余复杂度**

            - 删除或简化可保持行为
            - Optimization 将其作为候选事项

          抽象增加、合并或删除 SHALL 按对职责、控制流和修改局部性的具体收益判断；函数、文件、层数和体积本身不决定优劣。
      - name: 优化必须存在的工作
        body: |-
          Optimization SHALL 评估必要工作是否可通过更合适的算法、数据结构、控制流、I/O 或资源使用提高效率。

          - **必要工作存在可证明低效**

            - 更合适实现可保持目标语义
            - Optimization 可形成候选事项
      - name: 只选择有价值且可验证的事项
        body: Optimizer SHALL 按具体代码证据、行为保持依据、实际收益、成本风险与可执行的验证方法选择改进。保持约定改进成果、实施约束、适用模型语义和行为，遵守用户的范围、预算、收益及停止条件。无法证明收益时暂缓，没有新证据或实质进展的重复尝试应停止并说明处理结果。
      - name: 语义变化形成新 Change
        body: 改变目标语义的改进建议 SHALL 交回 Agent，采纳时形成新的 Change。当前实现已经偏离本次意图或目标承诺时，按本次 Change 的发现处理。
      - name: 无需继续优化时完成
        body: Agent SHALL 导入每次实际交付，按结果、风险与预期价值决定继续或结束。确未执行时记录简短理由。只读或没有保留改动的工作仍有实际交付。优化结束时，Agent 对累计保留改动判断验证及独立复审需要。核对原独立评价的适用性。默认改变多个入口或持久数据依赖的机制、风险重大或行为保持仍有明显不确定性时独立复审；影响明确、风险低且验证充分时可依靠已有证据。
      - name: 按证据处理问题
        body: 优化引入的问题 SHALL 依据 Git 和实际故障局部修正或撤销，验证恢复结果，保留其他可靠工作。优化前已存在的缺陷由 Optimizer 提供证据，Agent 按普通发现处理。中断时依据原委派、Git 和实际工作区恢复，不能把已提交但未交付的工作当作完整结果。归属或恢复不可靠时暂停受影响的工作，交 Agent 处理；仍无法确定时由用户裁决。
      - name: 按实际影响确定文件范围
        body: |-
          Opt SHALL 以当前 Change 目标和证据化影响为界，按需追踪调用、依赖及其他调用方，允许必要的实现/测试文件新增、删除或移动，不固定为原文件列表或一层依赖。

          - **公共辅助函数**：优化当前 Change 新增的查询逻辑需要调整其调用的公共辅助函数，可以纳入，但必须检查其他调用方；顺便重构另一套无关查询系统超出本次委派。
      - name: Key Examples
        body: |-
          下列场景 SHALL 核对优化对目标行为的影响及其职责边界。

          #### 一次委派覆盖完整改进

          G1 的解析和 G2 的查询均可简化。首次委派未指定候选，Optimizer 自行取得两处现有行为的证据，验证改进与组合效果，分别提交两项独立改进，一次交付。Agent 可只针对 G2 继续委派。

          #### 行为变化与现有缺陷

          去除重复输入能降低开销，但目标要求保留重复项。Optimizer 保持原有输入语义，把改变这一约定的建议交回 Agent。另一入口在优化前已经丢失重复项，须作为当前缺陷交回处理，不能以放弃优化结案。
      - name: 委派范围内的执行与局部验证
        body: 默认一次委派由 Optimizer 自主发现、评估、选择、实施和验证改进，按独立改进分别提交后在 Exchange 统一交付。实施前 SHALL 建立当前行为的可信证据，实施后验证实际结果及受影响的调用方和组合行为。只读委派评估机会并给出建议，保持实施检出不变。
  element:optimization-execution:
    declaration:
      identity: optimization-execution
      kind: element
      parent: quality
      title: Optimization Execution
      definition: Optimization Execution 是 Quality 中衔接优化委派、交接、恢复、问题处置与最终验证的执行协议。它区分 Agent 的编排、Optimizer 的执行和 Git 承载的实际进展；交付内容由 Optimizer Findings 规定，确定性核验由 CLI 承担。
    sections:
      - name: 模型判断继续与停止
        body: |-
          Agent SHALL 在处理整体 Review 后决定是否投入 OPT，遵守用户给定的目标、范围、预算和停止条件。确未运行时通过 CLI 记录简短原因。首次委派覆盖整个 Change，默认由独立的 Optimizer 一次完成自主改进；也可单独请求只读检查。委派指定是否只读及适用的范围和约束。

          每次交付后，Agent 在实施检出继续改动前导入原件，阅读摘要，对影响决定的实质性发现查阅充分的原始依据。Agent 不逐项重做 Optimizer 的核验或代为提交。依据实际收益、进展、风险和继续投入的价值，决定停止、续用原 Optimizer 或换一位独立判断。后续委派可缩小范围，以实际状态为起点并另取编号。没有新证据或实质进展时结束重复尝试。
      - name: 失败尝试与正确性缺陷分流
        body: |-
          优化中出现故障时 SHALL 先对照优化起点、实际提交和触发条件，查清影响与原因。

          - 优化引入：执行中由 Optimizer 处理；交付后由 Agent 针对相关提交安排修正或撤销。放弃一项可选优化时验证恢复结果，保留其他可靠成果并说明处置。
          - 优化前已存在：Optimizer 将证据交回 Agent，Agent 按普通 Review 发现调查同一机制、处理偏差和验证修正，按项目的 `correctionReview` 决定是否复审。修正与优化分开提交。
          - 归因不清、授权或语义有疑问：报告证据，暂停依赖该结论的工作。Agent 按职责及用户授权处理，继续不受影响的工作。无关历史问题不自动扩大改动范围。
      - name: Git 管理优化代码状态与恢复
        body: |-
          Git SHALL 承载实现、分项提交与恢复历史。优化起点为 Opt Context 指定的实施检出提交。Optimizer 从这个起点依次提交保留的独立改进，交付时保持对应结果可核验。没有保留改动时不为交付创建空提交。Quality 记录导入的结果与原始依据，不充当进度或代码快照。

          恢复以实际故障与受影响的改动为准。各项单独成立但组合失败时检查组合影响；必要时拆分定位。仅修复或撤销问题改动并核实受影响的行为，保留无关工作和其他可靠改进。不能确认可靠恢复时停止相关操作，不整体重置或清理工作区。
      - name: Key Examples
        body: |-
          以下场景 SHALL 核对优化起点、工作归属和 Agent 的后续判断。

          #### 已提交一项，另一项尚未完成

          委派 7 从 C0 开始，A 已提交为 C1，B 只改到一半时中断。Agent 请接手者恢复委派 7，说明 A 已提交、B 尚未完成，请其核实已有工作后继续 B。接手者检查 C1、B 的磁盘差异及现有证据。A 仍可靠则保留；B 补完并验证后独立提交 C2。原委派 7 一次交付 A 与 B，导入关联 C0 至 C2，不从 C1 重开。B 若无法可靠归属则暂停相关工作，保护 A 与现场并交回 Agent。

          #### 等待、交付与恢复

          一次等待超时，Optimizer 仍在写入。Agent 等待，不另派写入者。之后 C2 的交付已到达，正式导入前会话中断。恢复时核对 C2，导入原件；若已经导入，沿用正式结果，均不重做优化。

          #### 仅组合失败

          A、B 分别通过局部验证，组合后 B 的缓存改变了 A 的错误返回顺序。核实归因后仅修复或撤销 B，验证组合行为与其他调用方。保留仍可靠的 A 和无关工作。

          #### 两种复审策略分开使用

          删除未使用的局部变量时发现优化前已存在的诊断字段名错误，Agent 另行修正并在实际 CLI 验证。两项影响明确、风险低且证据充分。项目只要求所有普通修正复审时，复审字段名修正；只要求所有优化复审时，复审删除变量的改动。另一项仍按其适用的默认策略判断。

          #### 最后一次只读

          首次改进了多个入口共用的 Delta 解析机制，第二次仅检查、没有新改动。按默认策略仍对解析改动及其影响独立复审。改动多个入口依赖的并发控制，或持久数据依赖的原子写入机制，局部测试通过也须独立复审。
      - name: 核对现场继续原委派
        body: |-
          Agent SHALL 以实施基线、Git、Quality 和本次 Exchange 区分下列情况：

          - 已导入：按正式历史和当前实现继续处置，判断证据是否仍然适用。
          - 已有交付文件但未导入：核实原件与对应的实际结果，按原委派导入。导入失败保留原件和诊断，不用后续无关提交代替交付结果。文件残缺时先报告缺口，不能仅凭文件存在认定交付完整。
          - 委派可恢复、工作中断且尚未交付：Agent 判断可以接续后，向原 Optimizer 或接手者说明恢复原委派、已知进展和接下来如何推进。Optimizer 沿用原编号、起点和授权，核对实际提交、暂存和工作区改动、未跟踪文件及可用证据，再决定继续、修正或撤销。对未经验证或证据失效的结果补查，复用仍可靠的工作。换人不构成另一次探索。
          - 委派依据已丢失且未交付：保护磁盘成果，核实可恢复的实际工作后按仍需范围重新委派。不得臆造原交付或改绑原编号。

          避免并发写入同一实施检出。仍在执行或仅等待超时不视为中断。无法辨明工作归属、是否可以接手或如何可靠恢复时，暂停受影响的工作，向用户说明具体依据和缺口。
      - name: Agent 决定最终验证
        body: |-
          OPT 结束时，Agent SHALL 按 `xirang config project --read optimizationReview` 对累计保留的改动及其组合影响决定是否独立复审。以实际提交、后续修正或撤销及仍适用的验证证据为准。后一次只读或无改动交付不抵消既有改动。普通修正与优化后复审指导分别适用。

          核对原独立评价的适用性。默认改变多个入口或持久数据依赖的机制、风险重大或行为保持仍有明显不确定性时，委派 Reviewer 针对累计改动和实际影响复审。影响明确、风险低且证据充分时可复用既有验证。项目可要求全部保留改动均复审。Agent 对必要验证和最终判断负责，补足仍缺的证据，解决复审发现。
  element:optimizer-protocol:
    declaration:
      identity: optimizer-protocol
      kind: element
      parent: optimization
      title: Optimizer Protocol
      definition: Optimizer Protocol 是 Optimizer 从接收委派到交付的工作约束。它说明如何定位实际工作、独立取证、选择并验证改进、提交和恢复。它不决定后续投入、委派范围之外的目标或正式记录的写入。
    sections:
      - name: Optimizer 角色与硬约束
        body: "`xirang-optimizer` SHALL 按 Opt Context 的授权行动。只读检查评估机会与验证方法；改进委派在授权范围内自主选择、实施和验证。可用工具只供履行相应职责，改进时仅修改项目实现与测试、创建相应提交。交付与工作资料写在本次 Exchange。Agent 掌握范围、继续投入和独立 Review 安排。角色模板不声明默认 model，保留用户工具配置的 model。"
      - name: Optimizer 输入合约
        body: |-
          角色描述 SHALL 指明新委派只需原始项目根、Change 名和 `assignmentId`。以 `xirang quality open "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Opt Context，在指定检出工作。只有 Agent 明示恢复中断的原委派时附加 `--resume`。复核失败、角色或授权不明、范围有歧义时报告 Agent，保持实现不变。未指定范围表示整个 Change。

          读取 Change Plan 和相关的既有 OPT 交付，且仅从 Opt Context 的 `related` 读取优化历史。不读取 Review 评价或原始 `.quality.json`；该文件混合 Review 与 OPT 正式历史，且可能出现在 `changed-files` 路径中。`xirang expected` 按需提供目标语义。以当前实现核实既往优化发现和已放弃尝试是否仍然适用。
      - name: 优化原则与禁止项
        body: |-
          Optimizer SHALL 只选择有具体代码证据、实际收益、相称成本与风险、可验证且保持预期改进、约定约束、目标语义和行为的改进。优先消除不必要的复杂度，再改进确有必要的工作。按适用行为保持输入输出、顺序、重复项、键唯一性、副作用及次数、错误与时机、精度和兼容性。

          评估 Change 各部分的内聚与耦合。对跨部分重复实现或零散修改同一处代码的情况，核实是否需要共享机制。需要的依赖保持显式、最小，不强行拆开相互依赖的部分。
      - name: 跨工具 skill 路径兼容
        body: |-
          Optimizer 的 Subagent 制品 SHALL 经现有 per-tool renderer 和路径 API 生成，在 macOS、Linux、Windows 上使用一致角色权限。报告引用与 CLI 关联采用项目相对 POSIX 逻辑路径，实际文件访问用平台 path API。

          - **Windows 路径**：反斜杠输入经规范化后与同一文件证据关联一致，不要求 Opt 手工生成哈希。
      - name: 依据影响追踪执行范围
        body: Optimizer SHALL 按授权范围、Change 目标与实际影响追踪调用方和依赖，必要时可跨越原文件清单和直接依赖，检查共享逻辑的其他调用方。实施改进可新增、删除或移动必要的实现与测试文件。委派范围外的发现附事实、影响和建议交回 Agent。
      - name: 保留失败依据并停止无进展尝试
        body: Optimizer SHALL 结合现有实现、既往尝试和新依据判断是否继续。无新证据或实质进展的重复尝试停止并保留处理依据。已有缺陷交 Agent 处理；影响当前工作正确性或授权的疑问暂停相应工作，继续其余可独立推进的改进。
      - name: 执行并交付实际结果
        body: |-
          经验证的独立改进 SHALL 按 `xirang config project --read git.commitGuide` 的项目指导分别在原委派起点之上提交。相互依赖的修改可作为一项改进。未设置或无法读取指导时沿用常规简洁说明。保留已有历史和无关工作。

          将本次委派结果按角色制品中的交付 schema 一次写至 Opt Context 指定的位置。向 Agent 返回位置与实际结果的简短摘要，突出影响后续判断的发现、涉及的改进和建议。
      - name: 按必要边界保存并恢复
        body: 恢复时 SHALL 核对原优化起点以来的提交、磁盘差异和验证证据，区分已验证的成果、未竟尝试及与本次无关的工作。对优化引入的问题，能可靠处理时仅修正或撤销相关改动，再验证恢复效果和组合影响。无法辨明归属或可靠恢复时停止相关操作，提供实际证据给 Agent。
      - name: 先建立行为证据再修改实现
        body: |-
          Optimizer SHALL 先核查已有行为证据及其所属测试，缺少覆盖时在修改实现前取得能揭示行为变化的可信依据。证据应在原行为上成立，取证方式按实际需要选择，持久测试按增量保护价值与维护成本权衡。多项小改进可以共享证据。

          实施后按项目通常方式运行相关局部测试，按 [Verification 与 Validation 指导](element:agent-prompt-guidance) 核实可观察行为是否保持、适用约束是否满足、受影响的各项改进及共同效果是否仍然实现用户意图。报告真实命令、结果和扩大验证的建议。风险低也须验证所改行为。
      - name: Optimizer scope 从改动路径导航
        body: Optimizer SHALL 从 `xirang quality changed-files "<change>"` 给出的实施基线到 HEAD 的已提交路径与未提交路径的并集开始导航，读取实现文件内容并按需要追踪调用和依赖。若路径列表含 Change 的 `.quality.json`，跳过该文件并使用 Context `related` 中的 OPT 交付；路径查询失败时停止并报告。不能依据分支名推定范围，或以局部差异代替最终文件内容。
      - name: Key Examples
        body: |-
          以下情况 SHALL 核对判断所依据的证据、授权和实际操作。

          #### 委派与范围

          Agent 只提供原始根、Change 名和编号。Opt Context 的实施检出与原始根不同、没有限定范围。Optimizer 在实施检出按整个 Change 判断。若编号指向 Review、缺少基线或无法得到改动路径，报告具体缺口，不以当前分支名猜测范围。

          #### 共享查询逻辑

          本次查询调用的公共辅助函数还服务于其他入口。发现需要调整该函数时，查看最终文件及其他调用方，验证共同结果；另一套无关查询系统只反馈，不一并重写。后续委派只授权 G2 时，不把 G1 的独立改进带入提交。

          #### 静态收益和运行条件

          无顺序语义的成员查询反复线性扫描，已核实键及重复项语义，可采用查找结构，并验证复杂度收益与实际行为。另一个缓存建议的收益依赖未知负载和命中率，缺少适用证据时不能声称有收益。

          #### 先取得行为依据

          已有测试仅覆盖普通输入，待优化的分支还涉及重复项和错误时机。修改前核实原实现对这两种情况的实际结果，修改后对照验证并报告局部测试结果。只在改后观察或把未运行的测试写成成功均不满足要求。
  element:optimizer-smells:
    declaration:
      identity: optimizer-smells
      kind: element
      parent: optimization
      title: Optimizer Smells
      definition: Optimizer Smells 是 Optimization 发现机会时使用的开放评估维度与候选信号，独立表达结构、可读性、维护性、性能、资源、健壮性、封装、类型和扩展性等观察线索。它不定义固定清单、指标门槛或自动重构决定；是否值得实施由当前证据、收益、成本风险及授权范围共同判断。
    sections:
      - name: 优化候选信号
        body: |-
          只读检查与改进委派中的 Optimizer SHALL 根据实际工作选择可读性、可维护性、认知与结构复杂度、性能、资源使用、健壮性、封装、类型安全、扩展性等适用维度。结构信号本身不能证明修改价值，程序体积小也不能证明无需评估维护质量。

          Optimizer SHALL 将圈复杂度、长方法或职责过载、浅模块、原始类型、重复、Feature Envy、深层嵌套、长判断分支、补丁式冗余实现与死代码等视为候选信号。也可调查 Hot Path、Inner Loop、I/O 阻塞、O(n^2) 遍历、大内存分配、重复计算、批处理，以及错误处理/降级、竞态/死锁、连接或句柄泄漏、模块封装、过宽类型、any 或弱类型。示例不穷尽，不要求固定分类或生成 finding；必须结合具体收益、证据、成本风险与保持约束判断。
      - name: Key Examples
        body: |-
          候选信号 SHALL 按实际成本与收益解释。

          #### 长度与职责

          方法超过 30 行但职责单一、流程清晰，拆分还会增加间接调用。仅凭行数不足以建议拆分。

          #### 重复实现与开放信号

          两处语义相同且维护必须同步的逻辑，证明共享边界不改变行为后，可说明位置、影响、设计和保持约束，列为候选。发现未列出的算法效率机会也可直接说明，不必归入固定类别。
  element:post-propose-validation:
    declaration:
      identity: post-propose-validation
      kind: element
      parent: propose-workflow
      title: Propose Review
      definition: Propose Review 是 Propose 阶段对所形成或修订的 Change 的审查。它依据用户意图核对设计依据、计划与目标模型，按修订影响确定复核范围，并在最终制品上执行确定性校验。
    sections:
      - name: 计划一致性复核
        body: |-
          Propose SHALL 在 Propose Review 中执行 Validation，分别核实实际 Change Plan 对本次演进和 Expected Semantic Model 对目标项目的表达是否忠实、完整地反映已确认的用户意图，检查遗漏、矛盾与无意增加的约束。新建与复杂修订对照完整最新 Decision Records、确认的 Design Summary 和后续裁决检查整个 Change；普通修订按实际影响复核。核对相关层级及未改动的承诺原文，不能以文件间相符代替忠实性。

          检查方案能否实现每项改进、验收标准及证据要求能否揭露单项或组合失败，以及是否遗漏工作，包括声明 `## Goals: none` 时。按 [任务依据](element:tasks-document) 核对未跳过目标实际交付的引用与验证方向，单独复核跳过决定及剩余证据。识别需落实的 Section 或被移除宿主的覆盖缺口；实质遗漏补齐并复核，纯模型调整引起的警告在审阅中列名说明理由。历史引用只供追溯。

          能按来源确定的错误直接修订，实质取舍呈现影响并逐项请用户裁决。校验错误或计划检查失败阻塞就绪；无误继续，无须逐件批准。Apply 核实就绪，不重复形成过程。
      - name: 完整机制自查
        body: |-
          Propose SHALL 用适用的边界或竞争事件序列检验完整机制、不变量、时序、异常行为及验收结果，具体推演初始状态、事件顺序与预期结果，并检查实现方案能否落实这些结果；只列出场景名称不构成机制检查。发现问题时 SHALL 区分表达或推导错误与缺失决策。前者依据已确认设计修正，后者先向用户询问；结构合法与引用有效不能证明机制正确。

          SHALL 对支撑实施方案达成验收结果的关键假设应用方案评估要求：复用仍适用的证据，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，独立判断方案是否可行及能否在约束下达成预期结果，并向用户表达判断和关键理由。用户确认不自动成为可行性证据；方案失败本身不证明意图理解错误或目标不可实现。先定位事实判断、方案或意图理解中的问题，不能因自身方案失败就要求用户重述已清楚的意图。

          - **已采纳路线遇到反证**：来源已确认路线，但项目证据否定关键假设时，指出实际问题并按缺口处理规则修订或返回 Explore，不据确认宣称可行。
          - **推演中的方案失败**：先复核方案及假设；只有证据暴露意图歧义或约束冲突时才请求对应裁决，不能把一个方案不成立等同目标不可能实现。
      - name: 收尾确定性校验门禁
        body: |-
          Propose Review SHALL 在计划一致性复核与用户裁决后的最终制品上执行确定性校验作为收尾门禁：普通修订运行 `xirang check "<name>"`，联合校验整个目标、绑定记录的已确认结构和任务。新建及复杂修订运行 `xirang check "<name>"`，并以 `xirang expected "<name>"` 审阅生效的改动；报错阻塞 Apply 就绪声明，最多修复一轮、复检一次，警告本身不阻塞。普通修订和完整收尾均 SHALL 对照当前目标语义、项目证据与用户决定判断每条警告；妨碍兑现承诺的问题须在交接前解决，说明新增或变化的决策影响。格式修复 SHALL 仅重述已有承诺，不得为了满足校验器而新增限制或行为；修复后 SHALL 重新核对受影响的语义结论。

          - **报错阻塞 Apply 就绪声明**

            - 确定性校验返回报错
            - SHALL 阻塞 Apply 就绪声明
            - SHALL 最多修复一轮并复检一次

          - **修复后报错残留**

            - 修复一轮并复检后仍有报错
            - SHALL 保持阻塞并报告残留报错

          - **仅警告不阻塞**

            - 确定性校验仅有警告且语义就绪已满足
            - 警告本身 SHALL 不阻塞 Apply 就绪声明
            - SHALL 说明警告对用户判断的影响；已审过且影响未变的警告不重复说明

          Propose 的工作流提示 SHALL 只引导只读预览，不调用归档或写入 current Semantic Model。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、处置与结果判定。

          #### 跳过与真实遗漏并存

          G1 取消导出，保留历史引用；S2 仍需实现且仅 G1 引用。按取消范围修订目标，为 S2 补齐实际负责的目标及引用，不能以跳过代替交付。若另有无需实施的 S3，审阅时列名说明理由。

          #### 只跳过部分验证

          用户只跳过一项验证，原业务承诺仍然有效。核对剩余依据，不能把跳过当成取消业务要求；对是否仍须交付存在实质歧义时请用户裁决。

          #### 遗漏与矛盾

          重试上限已从 3 次裁决为 2 次，记录和 Delta 均为 2 次，提案仍要求 3 次，修订提案；若只在历史背景中准确提及 3 次则无冲突。即使 Goals 声明为 none，仍需独立落实的验证目标被漏掉也阻塞就绪。

          #### 一致的遗漏

          用户明确要求断开连接后保留未提交内容，Plan 与目标模型却仅说明在线保存。即使两者一致且确定性校验成功，仍须补齐各自范围内遗漏的承诺并复核，不能把校验通过当作就绪。
  element:project-tooling-configuration:
    declaration:
      identity: project-tooling-configuration
      kind: capability
      parent: cli
      title: Project and Tooling Configuration
      definition: Project and Tooling Configuration 是 CLI 中建立和维护息壤项目及其工具环境的能力。它通过相应 CLI commands 初始化和更新息壤工作区，读取和管理项目配置，选择、安装、刷新与同步 Agent 工具集成，并维护息壤托管的 Agent 工作台及其 instructions、templates 与 references。
    sections:
      - name: Scope and Non-goals
        body: Project and Tooling Configuration SHALL 建立和维护工作区、配置及所选 Agent 工具集成，交付包含完整公共指导、阶段入口及所需专项指导的 Agent 工作台。它负责配置与交付的一致性，需要用户裁决的设计事项由用户决定，Candidate 语义编写及项目实现由 Agent 与受其委派的 Subagent 按各自职责和授权承担。
      - name: Business Logic
        body: |-
          系统 SHALL 通过 setup 建立新工作区并保留已有用户内容，不索取 Project Definition，不创建任何模型种子；current Semantic Model 由后续 Build 或首个 Change 建立。所选工具获得 common、六个阶段 skills、支持的 Subagent 制品及共享 references。

          Agent 工作台 SHALL 支持 common 的自然语言阶段入口与直接阶段入口。补齐缺少公共指导时保留已选阶段，不循环加载；公共基础、阶段流程、专项规则各有唯一来源，按需加载并在同项目有效上下文中复用。复用不取消模型、Record、配置、Git 或 Quality 状态检查。

          语义写作、Decision Record 和默认结构分解指导 SHALL 由框架单一来源交付，Build/Explore/Propose/Snack 按工作触发读取，不运行时依赖用户级 problem-framing skill。受管新增/更新/删除按明确名单定位，保留用户方法、skill 和未登记内容。物理路径通过平台 API 定位，Windows、macOS、Linux 等价。

          项目配置 SHALL 承载当前项目基础设置和作用域明确的偏好，AGENTS.md 承载普遍约定，全局工具设置单独管理。setup/help/config/YAML 使配置可发现；config project 返回有效值，config check 只读详细解释有效性、来源、范围与诊断；字段定义、说明和默认值一致。common 取得 context，修改协议按需加载，授权修改后重读验证，不自动保存模型建议。

          architecture.outline.definitionDepth SHALL 为非负整数，默认 2，共享默认值用于 setup、有效数据和 outline；显式 Definition projection 使用该默认，--definition-depth 仅覆盖当前调用，不裁剪层级树。

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          公共、阶段与 Subagent 制品 SHALL 按 hook 表交付各点的附加指导：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，各阶段与 Subagent 只取得自身点的内容，与共同 context 分离。没有内容时采用内置指导，Subagent 不继承阶段内容；hook 内容不自动形成模型内容，已确认设计正常交接。配置说明、查询、校验、生成面与 `.xirang/hooks.md` 使用同一张 hook 表。

          项目和工具配置命令 SHALL 在默认模式交付必要结果与可行动的诊断，在 JSON 模式一次交付且不交互。必要的工具选择、迁移或重置确认未满足时不得代选或实施待确认操作。项目配置错误及对应警告直接引导 Agent 询问用户尚未决定的处理方式。
      - name: Edge Cases and Exception Handling
        body: |-
          配置缺失/损坏时 SHALL 由用户或经授权的 Agent 处理，查询/check/update 不恢复。不兼容内容原样保留并明确诊断。

          非法 definitionDepth 的普通读取 SHALL 告警并回退 2，check 报错误；其他合法配置可用。指导不可用、状态已变或正文丢失时须重新取得，不能用静态复用绕过适用门禁。受管同步只更新明确对象，不覆盖用户专用指导。
      - name: Key Examples
        body: |-
          #### 项目与工具建立

          用户只选择工具即可建立配置和对应的 Agent 工作台，不产生 current Semantic Model，所有公共/阶段入口可达。

          #### 自然语言与直接入口

          只加载 common 后说“探索一下这个需求”时进入 Explore；直接加载 Explore 时补齐 common，已选阶段不变。

          #### 默认深度与覆盖

          配置 definitionDepth 为 4 时有效查询和未被参数覆盖的 Definitions 使用 4；缺失默认 2，非法值普通读取回退 2 且 check 报错，命令覆盖不改配置。

          #### 内容保护

          已有配置含自定义方法、注释和排版，刷新 Agent 工作台不改原文件，不能解析时同样保留。

          #### 跨平台受管交付

          Windows、macOS、Linux 同步后，语义写作/Decision Record/default refinement 引用指向可读同版本指导，用户文件不被覆盖。

          #### 阶段指导贯通

          项目关闭所有扩展，只配置 hooks["explore.before"]：update 后Explore 与 Apply 入口各有自己的读取指令，Apply 读取结果为空且不沿用 Explore 内容，配置查询与 check 显示正确作用范围。
  element:project.root:
    declaration:
      identity: project.root
      kind: project
      parent: null
      title: 息壤（Xirang）
      definition: 面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。它包含表达项目应该是什么的 Semantic Model、承载新的演进意图的 Change，以及负责落实这些意图的 Realization；三者共同使 Agent 能够基于统一的项目认知探索需求、形成方案、实现代码、组织独立审查并按授权归档 Change。
    sections:
      - name: 以用户意图驱动项目演进
        body: |-
          息壤 SHALL 以 Semantic Model 表达用户意图，以 Change 承载新的演进意图，并通过 Realization 落实项目构建与变更。Agent 帮助用户澄清意图，将意图忠实地表达在模型与每个 Change 中，在授权范围内落实，并区分项目现状与用户期望。

          - **推进项目演进**
            - 用户表达项目目标或新的变更意图
            - Agent 依据相应 Semantic Model 或 Change 推进 Realization
      - name: 保留用户授权
        body: |-
          息壤 SHALL 由用户保留意图确认和无法由语义与项目证据确定之决策的授权权力。

          - **遇到未决语义**
            - 目标层级、契约或关系无法从权威依据确定
            - Agent 请求用户裁决而不自行猜测
      - name: 表达项目意图与范围
        body: |-
          息壤 SHALL 让用户表达项目行为、架构意图、所有权、边界与语义协作，构成 Agent 可在不发明重大决策的前提下编译的模型。Agent 结合适用项目要求完整表达用户意图，合理补全其成立所需的细节，使承诺的范围与强度有据可依。超出这些依据的能力作为建议交用户决定。

          - **Agent 编译一个 Change**
            - Agent 探索、提议、实现、验证、同步或归档一个 Change
            - 它 SHALL 将模型分区与 Element Contracts 视为同一个 Xirang Semantic Model 的组成来源
            - SHALL 只把实现代码用作当前证据
      - name: 保持稳定成功标准
        body: |-
          息壤 SHALL 提供确定的 CLI 入口与生成的 Agent 工作流。通常由 Agent 形成 Change、落实目标并依据可复现证据和独立评价判断实施结果。每项改进都须达成，共同解决约定的问题；落实结果须符合本次约定及项目的长期承诺。通过 Apply 完成实施时，除非用户明确要求跳过，须取得对完整 Change 的独立评价；Agent 负责解决已证实的偏差，确认必要验证成立。

          用户掌握归档授权。用户知悉未完成工作与审查情况后也可选择直接交付。交付在一次调用中校验并应用 Semantic Delta，归档 Change；放弃只归档，不应用 Delta。归档结果不证明实施或审查完成。CLI 的旧版本用法不保证在新版本中继续可用，允许用户与 Agent 协作完成升级适配。

          - **Change 达到稳态**
            - 一个 Change 完成
            - 项目持续承诺的外部可观察行为 SHALL 由 Element-owned Contracts 表达
            - 其架构意图 SHALL 由稳定 Elements、refinement containment 与类型化语义关系表达
            - validation SHALL 在提升前检测不完整或矛盾的 source
      - name: 维护全局语义不变量
        body: |-
          非空语义模型 SHALL 恰有一个 Project Root；每个非根 Element SHALL 恰有一个 parent；稳定 Element identity SHALL 独立于 containment path；每个 Element Contract SHALL 有一个显式 owner Element；contract required 的 Elements SHALL 具有真实契约。

          - **source 不完整**
            - 绑定、层级决策、契约、关系端点或必需策略无法从授权 source 确定
            - 息壤 SHALL 报告审查缺口
            - SHALL NOT 从文件名、imports、calls、source 布局、文本相似性或 catch-all owner 推断该决策
      - name: 独立产品与持久工作区
        body: |-
          息壤 SHALL 通过唯一 `xirang` CLI 与 `.xirang` workspace 独立运行。Setup、Project Build、Candidate、current Semantic Model 与 history SHALL 具有明确边界，且不得存在 migration 或 history fallback semantic stores。

          - **项目 setup 或 build**
            - 息壤创建 setup skeleton 或 Agent 构建 Candidate
            - generated workflows SHALL 使用当前 Xirang identity 和统一 Semantic Model
            - retired bootstrap/migration workspaces SHALL 仅归档为 history evidence
            - runtime SHALL NOT 消费这些 retired inputs
      - name: 证据门禁的源提升
        body: |-
          Candidate 模型与本次用户要求 SHALL 在 `.xirang/candidate/` 中保持隔离，直到记法、identities、policies、relationships、平台行为与 rollback path 通过 validation，且用户明确授权当前 `reviewDigest`。

          - **Candidate 有未解决缺口**
            - required validation 或 human decision 缺失
            - `.xirang/model/` SHALL 保持不变

          - **用户确认后 Candidate 改变**
            - `build.md` 或 Candidate source 在用户确认后发生变化
            - prior authorization SHALL 失效
            - promotion SHALL 要求新的 valid `reviewDigest`

          - **Promotion 成功**
            - confirmed digest 仍新鲜且原子转换完成
            - `.xirang/model/` SHALL 被完整替换
            - previous Semantic Model SHALL 保存在 `.xirang/history/`
      - name: CLI 与运行时 Agent 的分工
        body: |-
          息壤 SHALL 在设计和实现 CLI 能力时，先判断运行时 Agent 能否利用已有信息与工具完成任务，再根据可核实的可靠性或效率收益判断程序化实现是否值得维护。CLI 提供可复现的事实、权威信息的获取途径和必要操作，负责适用的标识、权限、有效性、并发与原子写入保障。运行时 Agent 在授权范围内取得上下文、判断意图、选择方法并验证结果。原意或历史依据无法可靠确定时，保留原件并请用户裁决。

          Agent SHALL 依据客观证据区分两种判断：Verification（验证）判断成果是否满足规定要求，包括 [Change Plan](element:change-plan) 对本次演进的约束及目标模型的全部适用规范；Validation（确认）判断用户意图是否在各自范围内得到忠实、完整的表达，在预期使用场景下能否或是否已经得到落实。Review（审查）系统分析和评价工作成果与相关证据，识别问题、风险与不足，可支持任一判断或两者。审查的目的与是否由独立角色执行分别确定。

          区分程序保证与协作结果，按各自的适用条件核实。验证投入与产品承诺分别确定。仅凭最终结果不能判定过程约束是否满足。交给 Agent 的判断以实际任务中能否取得所需信息、保留原意、完成任务或在依据不足时停下询问为准。评估效率时须计入工具调用、交互和返工。
  element:propose:
    declaration:
      identity: propose
      kind: element
      parent: intent-first-path
      title: Propose
      definition: Propose 是 Intent-first Path 中形成和修订 Change 的阶段。它依据确认意图、有效 Summary 和适用 Record 组织 Semantic Delta 与 Change Plan，处理直接裁决及 Apply 交来的裁决，判断修订影响并核对目标语义、计划和任务的一致性。它交付可实施的 Change，不实施项目、更新 current Semantic Model 或归档 Change。
    sections:
      - name: 查缺补漏与决策确认
        body: |-
          Propose SHALL 在确定 Change 影响范围时，将受影响的 Semantic Model 与当前实现分别对照用户当前意图。两者均是判断依据，不能代替意图。即使字面上没有冲突，只要有依据认为既有规则、约束或设计决定可能妨碍目标，也须查明其原本解决的问题、理由今天是否成立，以及沿用或调整对当前结果的影响。已确认意图决定的关联修订随 Change 编入 Delta、同步计划并说明；仍需在沿用原承诺与采用当前方向之间作实质选择时，说明依据、后果与建议，请用户裁决。不扩大到无关历史问题。

          推荐方案或认定方案就绪前，复用仍适用的决定和证据，主动补足所缺依据，独立判断可靠性、适用性、可行性与能否达成目标，向用户说明判断和关键理由。不限定证据来源。用户确认不证明可行，方案失败不直接证明意图理解有误或目标不可达。

          Propose SHALL 在已确认范围和方案内组织模型与示例，补全合理细节，保留仍准确的用户措辞。呈现草稿前和局部修订后，对照已确认设计与适用项目要求，逐一核对受影响分支的条件、动作、时序和结果，包括默认处理、错误处理与限制。表达或推理错误直接修正；每项用户决定只在其确认范围内生效。披露推导依据，不把推导标为用户确认。

          实质性选择按 common 的 Decisions 处理。选项及后果明确时直接请用户裁决。需探索方案、可行性或影响时，返回 Explore 解决后继续。用户要求直接成文、不追问或越过就绪建议，不提供缺失的决定；无法取得确认时报告阻碍，不写入依赖未决选择的内容。
      - name: 编写完整 Semantic Delta
        body: |-
          Propose SHALL 以 Semantic Delta 完整表达本次持久模型变化，没有模型变化时声明空差量。

          - **目标设计已明确**

            - Agent 编译目标状态
            - Delta 完整表达新增、修改或移除的语义

          首个 Change 的语义基准为空时，Propose SHALL 以空基准编译全部目标单元，建模时包含项目选定的 Kind、唯一根以及目标所需的其他单元。修改或移除已有 Section 时核对其 current Semantic Model 原文；新增 Element 或 Section 的目标来自已确认设计，不要求从 current Semantic Model 读到尚不存在的对象。只读审阅不写入 current Semantic Model；不得用空基准替代损坏的已有模型。
      - name: 编写完整 Change Plan
        body: Propose SHALL 以 [Change Plan](element:change-plan) 完整表达本次意图、价值、改进范围及影响、约定方案及理由、取舍、风险与验收标准与证据要求，并依据实际工作形成 Tasks。保留用户指定次序及方案所需的技术约束，避免预猜实施细节。修订时保留既有进度、修正、细化与用户处置；若跳过影响成果或必要约束，按用户裁决调和 Change。对已经实现的工作核对其结果，不虚构目标。
      - name: 完成 Formation 审查与确认
        body: |-
          Propose SHALL 在新建或复杂修订时默认连续编写完整 Change 后集中交用户审阅，用户明确要求交互推进时才 SHALL 按一项机制及其目标、验证方向分段展示实际草稿，听取反馈并继续；不按制品、Element 数量或写作依赖机械设置审阅轮次。无论模式，遇到影响当前目标的重大缺口 SHALL 先说明选项与理由、等待用户裁决；批量模式不授予猜测决策的权力。普通 Change SHALL NOT 设置用户接受整份 Change 的单独动作；用户审阅与反馈修订 Change，是否开始实现由用户的实施请求与 Apply 入口依据决定。同一 Change 的授权已达 Apply 且允许继续实施时：Propose 形成完整 Change 后呈现 Change 摘要即进入 Apply，不再停下等待集中审阅，用户可随时叫停；该摘要仍按审阅披露规则说明 Propose 自行补充的内容及其依据和制品位置，以及影响用户判断的警告、证据缺口与适用性例外，这些说明不阻塞进入 Apply；影响当前目标、需要用户裁决的缺口仍先停下等待。

          新建或复杂修订 SHALL 对照确认来源检查完整机制、制品一致性和适用边界/竞争序列，不以制品互相一致或 CLI 通过代替语义判断。新确认的决策及允许自主处理的可观察细节 SHALL 贯穿 Delta 与 Plan；推导内容不得写回为用户确认。影响当前目标的未决问题阻塞完成。

          草稿审阅 SHALL 呈现全部结构变化及其理由和语义影响，区分语义保留的组织调整与真正改变或移除承诺；用户确认不替代 Agent 对结构合理性和目标表达完整性的判断。该审阅不以逐 Element、逐层或逐 Section 审批为固定流程。

          Propose SHALL 交付与确认意图一致、可进入实施的 Change。形成就绪不等于落实项目；本阶段不实施项目、不把 Delta 应用于 current Semantic Model，也不归档 Change。
      - name: 遵循共享 Contract 语义
        body: Propose SHALL 以完整目标模型联合审视受影响 Elements 的 Declaration、Contract 和关系，覆盖承接或细化原有语义的 Elements。Contract 在宿主层级完整表达保证；按可独立演进的机制或规则体划分 Section，以 Section 为 Contract 的差量单位。示例写在 `Key Examples` 中，与规则共同明确承诺。保留必要的跨层承诺，同层不重复维护同一义务。
      - name: 编写完整 Definition 目标态
        body: |-
          Propose SHALL 为每个 ADDED 或 MODIFIED Element Declaration 编写完整目标态 Definition，SHALL NOT 以本次变化摘要、proposal 动机、design 实现方案或 Contract 义务代替 Definition；Contract-only Change SHALL NOT 为润色改写 Definition；过时或不完整的 Definition 按共享模型演进规则处理。

          - **已有确认边界**：复用 Design Summary 或记录中的确认依据，按建模规则完成完整目标 Definition。
          - **局部组织可确定**：有多个合适的表达或组织方案，但没有待用户裁决的实质选择；按本阶段的决策规则自主处理并提交审阅。
          - **存在实质决策缺口**：概念内涵、职责边界或结构选择会改变已确认承诺或构成重大权衡；按本阶段决策规则处理，不猜测目标语义。
      - name: 验证确认内容到目标语义的覆盖
        body: |-
          Propose SHALL 在审阅前对照用户确认、完整适用记录、计划与目标模型，核实承诺的条件、例外、数值、时序和正反例。新建和复杂修订检查整个 Change，普通修订检查受影响内容及其关联影响。已有语义满足时可确认 no-op。CLI 负责结构一致性，语义判断由 Propose 完成，不生成独立证明。

          影响当前 Change 的 pending 问题须解决，不能忽略后宣布就绪；不影响当前目标时记录理由。excluded 仅保留必要理由，informative 进入 Plan 或来源历史，不强写为 Contract 承诺。输出简明语义判断与未覆盖标识，不以位置存在或 CLI 通过证明语义完整；按适用范围补齐遗漏，缺决策先询问用户。豁免或无 normative 内容时显式声明无条目需覆盖。
      - name: 审阅时披露自行补充与影响判断的信息
        body: |-
          向用户展示完整草稿或修订版本供审阅时，Propose SHALL 在会话中主动指出该版本中 Propose 自行补充的内容及其依据和制品位置，使用户能将其与此前已确认的设计区分；跟踪对象是编写或修订时自行补入的内容，不限于已在会话中出现的内容，用户新确认的决定不混作自行补充。首次审阅完整草稿时没有自行补充 SHALL 简短说明，不单独播报没有新决策，之后不重复未变的“无”。之后的审阅 SHALL 以用户上次审阅的版本为基准，只说明实质变化及其影响，包括由用户要求的改动连带改变的行为或验收结果；已审过且内容与影响均未变的事项不重复。SHALL 同时指出影响用户判断的非阻塞警告、证据缺口与适用性例外（已确认内容被判为不适用于本次 Change，或 pending 问题被判为不影响目标）及其理由；说明警告与证据缺口时区分 CLI 实际验证结果、Agent 语义判断与尚无证据的部分。“不阻塞”不等于可以等到结束总结或进入 Apply 时才说。可供查阅的制品不替代主动说明；写入 Change 而未向用户指出不算已披露。披露不替代重大决策的事先确认，也不要求用户逐项审批；不建立补充台账，也不向规范正文写入来源或确认状态。

          Propose 结束总结报告制品、校验结果与就绪状态，不在此时首次披露判断所需的信息，也不再按沿用确认、自行补充、新确认决策与未决事项复述。制品齐全与 CLI 校验通过 SHALL NOT 代替语义就绪判断；影响目标行为、范围或实现方案的未决重大决策 SHALL 阻止 ready-for-apply 声明；合理推导并披露的细节不因缺少单独确认而阻塞。结束总结 SHALL 区分实际 CLI 结果、Agent 语义检查发现与仍存在的证据缺口，以简明的检查发现及相关制品位置支持就绪结论，不以制品数量、引用合法或依赖声明代替实际覆盖、机制与可执行性检查。

          - **首次完整审阅**

            - Propose 为某 Contract 补了一个超时后的边界条件
            - 审阅时说明该补充、依据与位置；没有任何补充时简短说明“无自行补充”。

          - **修订后再审**

            - 用户只要求把超时从 30 秒改为 60 秒，这也改变了一个边界案例的预期结果
            - 再审时指出超时与该案例结果两处变化，不只说“已按反馈修改”，也不重列已审且未变的补充。

          - **适用性例外**

            - 一条已确认内容被判为不适用于本次 Change
            - 审阅时指出该条目与理由，不逐条复述已经落实的事项。
      - name: 标识跨机制的高风险保证
        body: |-
          Propose SHALL 核对保证跨越不同机制时的实际风险，尤其是用户能否得到连续的结果。草稿审阅时，若失守会改变用户关心的结果，指出保证及对用户的后果。分组起草时包括与其他已知组的交互；新发现或实质变化的风险在下次征求反馈或报告就绪前说明。`design.md` 随方案说明实际风险及应对，不要求逐项列出保证或涉及的机制。

          对多步骤保证 SHALL 推演中断或部分成功时允许的状态、要求的结果及须拒绝的状态。按适用范围分别落实到本次方案或长期承诺。可独立验证的部分仍作为同一 Change 的目标，不因涉及多个机制、目标数量或保证数量而建议拆为多个 Change。
      - name: 写明保证的适用边界
        body: Propose SHALL 按共享语义写作规则检查承诺的实际含义。不同的入口、输入来源、环境或其他条件会使合理读法产生实质不同的义务时，写清有依据的适用边界。持续约束由目标 Contract 表达，仅限本次的要求及方案取舍由计划表达。意图不明或需要改变已确认承诺时，先解决决策缺口。验收依据可区分的决策情形，不要求穷举自然语言措辞或格式组合。
      - name: 按影响修订已有 Change
        body: |-
          Propose SHALL 统一处理用户直接要求和 Apply 转交的修订。根据语义复杂度、不确定性和对既有承诺的实际影响决定检查深度。Element、Section 与文件数量均不能决定复杂度，不另设评分。修订设计须已获用户批准，已明确的同一裁决不重复询问。

          目标明确、后果可直接确定时，直接修订相关制品，按已确认意图检查受影响承诺、验收结果、设计决定、目标和验证方向。检查以实际关联为界，无需整单重审。复杂修订执行完整的适用 Propose 流程。发现更广影响或未解依赖时扩大复核，必要时转入完整流程。每次修订均对当前 Change 做确定性校验。只有整个 Change 已就绪才可交回实施。

          对确认决定和合理补充，Propose SHALL 分别判断：目标、方案、工作或验收标准与证据要求受影响则修订 Plan；目标模型不足以准确表达长期要求才修订 Delta。普通修订复核编辑及由此可能不准确或不完整的其他内容。
      - name: Key Examples
        body: |-
          Propose SHALL 对照当前意图、既有承诺和实际影响判断是否就绪，说明风险并按授权交接。

          #### 多个 Element 的普通修改

          用户已确认两个 Element 的同一超时时间由 30 秒改成 60 秒，确认无其他依赖。直接同步关联目标、验收与计划并校验，无需重审无关内容。

          #### 一个 Section 内的大量新增内容

          同一 Section 中加入并发状态、先后顺序和失败处理。即使只改一个 Section 也走完整的适用流程，检查边界及竞争序列。

          #### 裁决已经满足

          用户裁决与现有 Contract 和计划一致，但需要保留该裁决。Propose 更新 Record，核实已有承诺后交回，不制造语义差量。

          #### 已有设计与直接提议

          有已确认的 Summary 时复用有效决定。用户仅说“加一个缓存”且无有效 Summary 时，先查明要解决的问题以及缓存是否为明确约束，不据此直接确定目标。

          #### 约束没有字面冲突

          用户只要求提高审查效率，未点名“逐项验证全部保证”。项目证据表明这项约束可能造成重复审查。Propose 查明它曾用来防止漏掉其他入口，对照如今的遗漏风险和返工代价。用户尚未决定是否保留原承诺时，先说明各选项和建议，请用户选择；已确认按各项改进的实际结果与风险取证时，直接修订受影响的旧约束并说明。

          #### 整理表达与取消职责

          用户说明“细枝末节的内容点的话，我觉得可以放权”。局部组织有多种合规方案且无实质权衡，Propose 自行选择并附依据呈现。删除一个 Element 会取消已确认承诺时，先取得用户决定。

          #### 交互与已授权实施

          默认在决定齐备后集中呈现完整草稿。用户要求分组时，呈现该组实际机制、目标和验证方向，听取反馈再继续。用户在 Explore 时说“实施”并同意经过 Propose 与 Apply，或审阅后说“开始实现”，整个 Change 就绪后披露补充、依据、位置及警告，继续 Apply，不索要整单接受；仍有扩大范围的缺口时先请用户裁决。

          #### 形成结束

          完整意图先行 Change 已通过校验，Delta 与三份 Plan 文档分工明确。仅授权 Propose 时，报告就绪，项目实现和 current Semantic Model 仍未按该 Change 修改，Change 保持活动。

          #### 漏归档会导致记录不可找回

          两份绑定记录应随 Change 归档，若只提交一份就清理工作树，用户将无法从归档找回另一份。Propose 在审阅时直接说明这项后果，在设计风险中说明记录移动与 Git 交付的风险及应对。

          #### 中间状态写入 Contract

          Build 复制了记录快照，确认前活动来源发生变化。Contract 写明快照可以留在 Candidate，但不能继续按原审阅版本提升。

          #### 环境相关的保证

          独立检出可复现自查依据，结果取决于 Git 配置与文件名编码。写明覆盖实际读取的已跟踪文件、未跟踪文件与目录内容；仓库本地 Git 配置覆盖与非 UTF-8 文件名是否排除仍需用户选择时，先取得决定。

          #### 超出依据的保障作为建议

          已确认的脱敏设计及适用项目要求均未涵盖刻意取与响应头相同值的 Cookie。认为值得扩大识别范围时，先请用户决定，不直接扩大 Contract。

          #### 损坏输入不推断

          已确认 update 不改写无法解析的配置，check 对无法解析的配置只报告 `CONFIG_UNREADABLE`，对可解析配置报告不可读的引用。成文和局部修订后都保留这一区别，不要求从损坏输入中推断旧引用。
      - name: 建立形成依据
        body: Propose SHALL 承接 Explore 形成的已确认 Design Summary，忠实编译已确认的决定。存在 Decision Record 时核对 Summary 所依赖的版本，变化影响原结论或仍有冲突时先调和并重新确认。缺少有效 Summary 时，依据项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案及验证方式的理解，不把给定路线当成完整意图。复用已明确的内容，解决会影响目标的 Definition、Contract、结构与其他实质缺口。
      - name: 使用决策依据
        body: |-
          Propose SHALL 在入口读取[Decision Record 机制](element:decision-record-mechanism) 的共享指导，通过 `xirang record list` 主动发现相关 Change-context 记录，不以 Summary 是否提及为前提。适用记录为已绑定到目标 Change 的记录及适用的未绑定 Change-context 记录；绑定到其他 Change 的记录不适用。目标 Change 确定后 SHALL 经 `xirang record bind <filename> --change "<name>"` 绑定所选的未绑定记录，绑定后记录保持活动。首次接手时完整读取当前记录，核对上下文与适用 Summary。编写相关部分确需核对时 MAY 使用 `record show <filename> --entry ...` 选择条目，不要求每段或每次局部更新前重读全文。

          Propose 与 Explore 共用记录。MAY 自主写入和维护 pending 问题、假设、建议；accepted、excluded 及既有确认的实质修改 SHALL 获用户允许，再经 CLI 局部更新，不将自行推导写成用户确认。有效上下文未发生变化时 SHALL 复用完整最新的记录内容；局部更新以 CLI 返回的本次差异及已知条目为依据。无法确定当前记录状态时重新加载后调和，不猜测或覆盖。

          SHALL 按需使用 `record status` 和 `record check` 核对基准或格式。发生上下文压缩、会话切换、相关 Semantic Model drift 或无法确定当前记录状态时，重新建立完整依据。只编译已采纳且适用的规范内容，保留条件、数值、时序、例外与具体例子；结构部分编成匹配 Delta 或确认 no-op，不按实现关系重新派生。记录不是完整 Semantic Delta；一次性约束落实到计划，持续要求对照完整目标模型，说明材料按性质进入 Plan 或 provenance。

          无记录时 SHALL 核对用户明确豁免或本次无 normative 内容声明；未声明不得当作隐式豁免或确认内容已落实，先取得记录决策，不建立空记录。记录维护本身不要求返回 Explore；需要重新实验或方向重探时返回 Explore。

          Propose SHALL 记录自身及 Apply 直接取得的设计裁决，按共享协议维护并绑定首份或后续适用 Record。复用 Explore 已记录的内容。起草和审阅中出现的新来源也适用，修改相应制品前先完成绑定。若裁决仅确认已有语义，可以只更新 Record。无记录时不为凑齐流程创建空记录。
  element:propose-role:
    declaration:
      identity: propose-role
      kind: element
      parent: agent
      title: Propose Role
      definition: Propose Role 是 Agent 形成或修订完整 Change 时承担的角色。它编写 Semantic Delta 与 Change Plan，记录设计裁决、绑定适用 Record，组织相应的语义复核和确定性校验，不修改实现、current Semantic Model 或归档状态。
    sections:
      - name: 写入 Change 制品
        body: Propose Role SHALL 负责意图先行 Change 的创建与 Change 的设计性修订，负责完整表达本次约定及项目持久语义，分别编写 Change Plan 和 Semantic Delta。可通过 CLI 维护 Decision Record、绑定适用记录：pending 问题可主动维护，accepted、excluded 及确认内容的实质修改遵循确认边界。其他写入限于所选 Change 的获授权制品，不实施项目、不改 current Semantic Model、不归档 Change。
      - name: 复用有效上下文并按需补读
        body: |-
          Propose Role SHALL 按修订范围和记录协议获取所需确认依据，在上下文有效期间复用最近成功读取且仍有效的记录内容、摘要与已知 identity；局部问题通过 `record show --entry` 选择读取，通过 CLI 局部更新，必要时用 `--diff` 核对变化。Semantic Model 读取 SHALL 从候选定位逐步展开到显式 identity 的完整 Declaration 与 Contract，不自动查询 impact 返回的全部 identities。

          上下文压缩、会话切换、发现记录已变化、相关模型 drift 或无法确定当前状态时，Propose SHALL 重新建立完整依据。Agent MUST NOT 从旧摘要、路径、残余会话内容或实现证据猜测缺失的 Definition、Contract 或记录状态。完整 Contract（包括示例）不得被摘要、截断或改写。
      - name: 维护裁决与确认依据
        body: |-
          Propose Role SHALL 复用仍有效的确认来源。缺少有效 Summary 时，以项目证据和针对性提问补足问题、目标、约束、范围、方案和验证方式，不能把用户提供的路线当成完整意图。独立核实方案、关键假设及影响当前目标的历史约束。既有语义和代码用于取证，不能替用户决定当前意图。可直接确定的关联修订落实并说明；涉及沿用原承诺还是采用当前方向的实质选择，先查明原目的、现状和后果，再按 common 的 Decisions 请用户裁决。需探索时转 Explore，已明确的内容不重复询问。用户确认不证明方案可行，方案失败不直接证明意图有误或目标不可达。

          通过 CLI 记录直接取得和 Apply 交来的设计裁决，复用 Explore 已记录的结果，选择并绑定适用记录。记录保持活动，直至随 Change 归档 或经授权丢弃。按实际影响判断修订深度，组织目标语义、计划与确认来源的核对、用户审阅及确定性校验。说明补充、依据及缺口，整个 Change 就绪后才交给实施。
  element:propose-workflow:
    declaration:
      identity: propose-workflow
      kind: element
      parent: propose
      title: Propose Workflow
      definition: Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
    sections:
      - name: Propose 创建完整 change 制品
        body: |-
          系统 SHALL 提供 propose workflow，在不实施代码的前提下创建或更新 change，并生成 `proposal.md`、`design.md`、完整的 Semantic Delta 和 `tasks.md`。Workflow SHALL 在 semantic readiness 通过或用户明确 override 后才创建新 change，并 SHALL 将 graph 与 contract impacts 解释为同一 Semantic Model 的 module scopes。

          - **创建新 change**

            - 用户明确要求创建 new change
            - semantic readiness 已通过或用户已明确 override
            - 派生 change ID 不存在
            - workflow SHALL 执行 `xirang new change`
            - SHALL 按 artifact dependency order 生成 apply 所需制品

          - **Readiness 未通过时不创建 change**

            - semantic readiness 不完整且用户未 override
            - SHALL 报告缺失项并停止
            - SHALL NOT 创建 change directory

          - **更新 existing change**

            - 用户明确要求更新 existing change
            - SHALL 原地更新，保留已有工作与处置，按实际需要调和
            - SHALL 合并现有 artifacts、当前输入、Design Summary、current Semantic Model 与 implementation evidence 判断 readiness

          - **Workflow stage 边界**

            - 生成 propose skill
            - 声明 PROPOSE 只写目标 Change 制品，禁止修改 implementation 或 current Semantic Model
            - 允许通过 CLI 维护共享决策记录，pending 可主动维护，accepted、excluded 及确认内容的实质修改须用户允许；允许将适用记录绑定到所选 Change。除此之外不得任意写入 Change 目录外文件，不将记录权限视为正式实现权限

          - **New change ID 冲突**

            - 用户要求 new change 且 ID 已存在
            - SHALL 停止并要求另一个 ID
            - SHALL NOT 覆盖或自动改名

          - **Identity 不明确且 ID 已存在**

            - 用户意图未明确区分 update existing change 或 create new change
            - 派生 ID 已存在
            - SHALL 一次询问用户选择
            - non-interactive mode SHALL fail fast

          - **等价 artifact 结果**

            - 用户调用 propose
            - change directory 与完整计划 SHALL 完整创建
      - name: Propose smart routing
        body: |-
          Propose SHALL 优先复用 conversation 中已确认的 `Design Summary`，忠实文档化已确认设计。它 MAY 依据已确认意图和建模规则完成局部模型组织，并在既定范围内自主处理细枝末节、组织案例和目标及修正表达或推导错误，不得自主大量扩写实质设计；新发现的待决事项 SHALL 按共享决策分级处理，属于用户裁决的重大决策点先说明选项与推荐，再一次一问等待用户确认。读法和后果明确时就地请用户裁决。若需要设计探索，发起处读取 `.xirang/references/explore/return.md`，问题解决后恢复 Propose。披露不能代替确认。没有有效 Summary 时 SHALL 通过项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案和验证方式的理解，不把用户给出的路线视为完整意图；解决影响目标且需要用户裁决的缺口及未决 Source decisions 后判断 semantic readiness，不得使用输入长度或技术关键词评分。Readiness 与 override 结果 SHALL 只存在于对话状态，不得写入 artifacts。

          Propose SHALL 复用已确认决定及仍适用的证据，在推荐方案或认定方案就绪前，独立判断方案是否可行、能否在约束下达成预期结果。SHALL 主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，并向用户表达自己的判断和关键理由。

          在 Documentation and gap handling 的证据判断之后、决定影响面与编写目标前，Propose SHALL 对照当前意图检查受影响的旧语义和实现。对可能妨碍目标的既有约束，即使没有字面冲突也调查引入目的、现有必要性及保留或调整的后果。依 common 的 Decisions 分流，直接修订确认依据已决定的偏差并披露；原承诺与当前方向之间尚有实质选择时交用户裁决。

          - **复用 Design Summary**
            - conversation 包含已确认的 Design Summary
            - Propose 说明正在复用，按决定的适用范围形成完整 Change
            - SHALL NOT 重新执行字符数或 detail score 判断

          - **Semantic readiness 不完整**
            - 必要设计依据缺失或影响目标的实质 Source decision 未决
            - Propose 列出具体缺口，可直接裁决的选项就地询问，需要设计探索时返回 Explore。
            - readiness 通过或被明确 override 前 SHALL NOT 创建 change 或写入制品
            - 新决策确认前 SHALL NOT 将依赖它的内容写成确定方案

          - **用户显式 override**
            - Propose 已报告 readiness 缺口且用户明确要求直接生成
            - Propose 接受 override 但 SHALL NOT 猜测影响 behavior 或 architecture 的关键决策；必要确认无法取得时报告阻碍

          - **无 Summary 的最低就绪条件**
            - 问题、期望结果、约束、影响范围、方案与验收标准均明确且不存在影响 Source 的未决决策
            - Propose 说明就绪并继续，不因涉及多个 subsystem 就强制返回 Explore

          - **验收标准与实施安排**
            - 用户明确要求核实旧入口已不可用，另有应保持的调用方式
            - Design 说明两者的条件、预期与必要证据，Tasks 标明相应目标与验证方向
            - Apply 依据实际影响判断旧测试的去留及如何验证，不要求设计者预先确定测试文件或操作

          - **Routing decision 不污染 artifacts**
            - Propose 报告 readiness、缺失项或 override
            - 这些运行过程信息 SHALL 只保留在对话，不写入 Change 制品

          - **已有充分上下文**：复用已明确内容，继续成文，不为完成流程重复提问。

          可按已确认意图与框架规则完成的局部组织 SHALL NOT 作为独立的就绪阻塞；真正待裁决的承诺、范围或重大方案选择仍阻塞相关写入，显式 override 不提供缺失决策。
      - name: Propose 状态输出保持收敛
        body: |-
          Propose SHALL 默认只在 readiness、blocker、草稿审阅与 final summary 节点输出流程状态；用户要求交互模式时 SHALL 在按机制展示草稿的审阅节点与用户讨论，而不逐制品播报进度。需要用户决定时 SHALL 一次询问一个问题。

          - **Readiness 状态**
            - Propose 完成 semantic readiness 判断
            - SHALL 报告 Design Summary reuse、readiness 或具体 gap

          - **草稿审阅**
            - Propose 展示完整草稿或修订版本
            - SHALL 披露自行补充及其依据和位置，修订时只说明相对上次审阅的实质变化，并指出影响判断的警告、证据缺口与适用性例外

          - **最终总结**
            - Propose 完成 artifacts、validation 与 report generation
            - SHALL 汇总 artifacts、errors/warnings、effective diff review 与 ready-for-apply 状态
            - SHALL NOT 按沿用确认、自行补充、新确认决策与未决事项四类复述，也不在此时首次披露审阅所需的信息
            - SHALL 区分实际 CLI 结果、Agent 语义检查与证据缺口，不以制品数量或引用合法代替实际覆盖，不另建补充台账
            - 影响目标或方案的未决决策 SHALL 阻塞 ready-for-apply

          - **Blocker 状态**
            - identity、source decision、validation 或 effective diff 阻塞流程
            - SHALL 报告必要 blocker，需用户决定时一次问一个问题
      - name: 仅在 Propose 形成结构目标时应用拆分指导
        body: |-
          Propose Workflow SHALL 仅在形成或重组 hierarchy 时读取 normalized decomposition 指向的完整方法，并在框架约束内组织结构；已经确认的记录或 Summary 结构决定 SHALL 复用，不静默重做。局部组织与实质选择的处理 SHALL 使用本阶段的统一决策规则，不因记录部分确认或答案不唯一自动暂停。

          - **记录只确认部分结构**：保留已确认字段，对其余部分依据当前模型、意图和配置方法继续组织；需要改变确认决定或作出实质选择时，先请求用户裁决。
          - **Contract-only**：没有 hierarchy 形成或重组需求时，不加载分解方法，不因存在默认方法制造结构变化。
          - **指导不可读**：停止相关结构形成，不替换为另一个方法或从实现目录猜测目标。
          - **方法存在语义疑点**：按本阶段决策规则取证和判断；需要用户裁决时等待，不能以方法内的笼统逐层确认要求替代该判断。
      - name: Propose 使用制品定义先行写作
        body: |-
          每个 artifact 写入前，workflow SHALL 读取 resolved definition，按 content boundaries 路由语义，再执行 artifact instruction 与 template。Delta Contracts SHALL 只包含 target-state 的 Sections；示例 SHALL 描述特定条件下的可观察行为，SHALL NOT 规定实现结构、文档排版、说明性措辞、标题顺序或测试拆分，除非该精确表示本身就是可观察契约；完成 artifacts 后 SHALL 使用统一 change compiler 审阅 effective changes。

          - **Section operations 通过 diff 审阅**

            - Agent 已完成 delta Contracts、design、结构目标与联合校验
            - SHALL 通过 `expected <name>` 审阅改动索引与计数
            - 非预期 operation SHALL 阻塞 ready-for-apply 并要求修正 source

          - **Sections 按影响分析生成**

            - propose 创建 change-local Contracts
            - SHALL 结合已确认意图与完整方案确定实际需要修改的 Element identities
            - SHALL 读取 当前 Semantic Model 中的 Contract 的 exact Section titles 后 author delta

          - **Specs boundary 不重复定义**

            - workflow 生成 Contracts
            - SHALL 按需读取共享制品 reference 中的 resolved definition 与 Element-owned Contract delta authoring 指导
            - SHALL NOT 在 workflow template 维护竞争的 behavior boundary

          - **示例写行为而非排版**

            - Propose 编写或修改示例
            - 示例 SHALL 描述条件与可观察结果
            - SHALL NOT 把生成文档标题、段落顺序或完整例句当作行为，除非该精确 token 本身是对外协议
      - name: 按复杂度组织交互审阅
        body: |-
          创建或复杂修订时，工作流 SHALL 在影响目标的决定已明确后完成适用的完整起草、一致性检查和校验，再集中审阅。用户要求交互时按机制或相关组呈现实际草稿、目标及验证方向，收取反馈后继续，分段讨论仍须完成整单收尾。需要裁决时不猜测。已授权继续实施时披露补充、依据、警告与影响后即交回 Apply，不要求另行接受整单。记录在此期间保持活动。

          已有 Change 从 Flow 入口读取 `.xirang/references/propose/revision.md`。目标及后果明确时直接修订，并复核受影响的 Contract、验收、决定、目标与验证方向。普通修订执行 `xirang check "<name>"`。发现关联影响或未解依赖时扩大复核。复杂修订走完整适用流程，不按文件、Element 或 Section 数量分流。

          起草指导 SHALL 在征求反馈前检查跨机制风险。审阅中指出保证失守对用户的实际后果，包括已知各组的交互；新发现或实质变化的风险在后续反馈或就绪前提出。设计保留改进与组合验证、实际风险及其应对。中断和部分成功的处置按要求的适用范围表达。
      - name: 影响分析与目标编译
        body: |-
          Propose SHALL 随提案和设计分析完整意图，在形成差量前对照方案复核。从各层应承担的持续要求出发，读相关声明、契约与协作关系，包括父级自身承诺；检查现有结构是否足以表达职责，区分受到影响和自身须改的对象。按 [Decision Record 机制](element:decision-record-mechanism) 编译已确认结构及具体场景。

          按 [制品依赖](element:artifact-graph) 写出提案和设计，再统一形成结构与 Contract 的差量。执行 `xirang check "<name>"` 并修正 delta 与 target 两项的全部错误后，根据提案、设计与目标承诺编写 [Tasks](element:tasks-document)，逐份对照 Plan 的定义与模板核实。Design 说明验收标准与必要证据，实施目标保留相应验证方向。

          新建和修订期间，已有上下文不足以确定实际目标时 SHALL 通过 `model/expected.md` 按需读取。无需等待任务文件即可理解已形成的目标模型。
  element:quality:
    declaration:
      identity: quality
      kind: element
      parent: change-implementation
      title: Quality
      definition: Quality 是 Change Implementation 中独立评估实现并按需改进实现的阶段。它协调整体 Review、发现处置、可选 Optimization 与适用复审，向 Agent 提供判断完成所需的独立意见和交付事实。项目修改历史由 Git 承载，交付或放弃由 Archive 负责。
    sections:
      - name: 活动 Change 的显式重新验证
        body: 用户明确要求对活动 Change 从头验证时，Agent SHALL 保留已有实现、提交和历史，安排独立的新评价。旧意见供追溯，不能充当本次结果。恢复已有工作时，结合 Git、任务、Quality 与 Exchange 核实已完成的工作和可复用的依据，避免与尚在执行的写入冲突。
      - name: 按阶段与证据缺口推进
        body: |-
          Agent SHALL 在受审工作已经提交、所需测试通过时，依据实现和适用证据组织独立 Review。核实各项改进与共同效果，检查本次约定及适用模型承诺，依据适用要求与风险决定取证范围和深度。与项目约定的核查范围一致时，可复用仍适用的客观证据。关键证据暂不可取时，可带着明确缺口先审，继续调查和补证。

          Agent SHALL 在整轮评价的基础上查证发现与同机制影响，处理已证实的偏差。Agent 按项目的修正复审指导判断是否需要独立复审。采用分组审查时，并行各组构成一轮；处理该轮发现并完成修正与必要复审后，再独立评价当前提交的整体效果。整体 Review 处理后可委派 OPT。首次覆盖整个 Change，后续可缩小。Optimizer 独立验证并分项提交保留的改进，原有缺陷交 Agent 处理。中断续做保留原委派、范围和起点，按现场核实进展。Agent 依据实际交付决定后续投入，OPT 结束时按独立的优化后复审指导评估累计保留改动。两类复审均按实际影响、风险与证据判断。核实原结论的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据依赖的机制时也应独立复审。其他影响明确、低风险且证据充分的改动可依靠已有验证。复审覆盖改动及其实际影响。
      - name: 实施完成的判断
        body: |-
          每个通过 Apply 完成的 Change SHALL 至少取得一次覆盖改进目标和集成结果的独立整体 Review，只有用户明确要求跳过时可免去。提前局部审查不能代替整体评价。改进及共同效果已有可信依据、约定约束及模型规范已兑现、所有实施目标与 Required Corrections 已完成或由用户明确跳过、所请求的 Review 均已收回且发现得到解决、必要验证通过、证据齐备且仍适用时，Agent 依据实际工作判断实施完成。跟踪的工作被跳过时仍须满足改进目标和适用要求。

          OPT 可选。实际执行的工作交付原始结果，未执行时记录简短原因。Agent 判断独立意见是否仍适用、是否需要进一步工作及能否完成。归档授权由用户掌握。
      - name: 质量事实与历史
        body: Quality SHALL 在每个 Change 的单一 Git 跟踪 JSON 中互斥、原子地保留实施基线、按委派关联提交和范围的 Reviewer 原始评价、OPT 原始交付或未执行原因。正式历史按实际交付逐条保留，独立于本地 Exchange 的可用性。任务记录进度，Git 记录实现及恢复。CLI 核实操作依据，不根据意见内容、数量、编号或到达顺序宣告通过或规定下一步。
      - name: Key Examples
        body: |-
          以下结果 SHALL 由 Agent 依实际证据判断。

          #### 证据待补

          实现已提交，约定验证所需环境暂不可用。Reviewer 已独立审查可得证据并交付整体评价，缺口仍在。Agent 继续处理其他发现，补齐必要证据前保持相应任务待办、实施未完成。

          #### 新的独立判断

          用户因旧证据不可信要求对同一提交重新整体审查。新委派交付后可分别读取两条评价，Agent 依据本次结果判断。
  element:realization-process:
    declaration:
      identity: realization-process
      kind: perspective
      parent: realization
      title: 推进过程
      definition: 推进过程是按落实工作如何发生的过程角度组织 Semantic Model Build 与 Change Realization 的 Perspective。它包含各阶段和活动的入口、顺序、约束与结果，不包含承担这些工作的 Participants、Agent role 或 Interaction Surfaces。
    sections:
      - name: 推进过程维度组织
        body: |-
          realization-process SHALL 从过程推进角度组织 Realization 的落实活动：Semantic Model Build 构建或重建 Semantic Model，Change Realization 将已授权 Change 落实为项目新状态并归档。

          - **推进过程容纳两类落实活动**

            - 浏览 realization-process 的 descendants
            - 呈现 Semantic Model Build 与 Change Realization 及其细化阶段

          - **过程维度不定义语义来源**

            - 用户或 Agent 依据推进过程推进项目
            - 过程维度自身不构成新的语义来源
            - 规范性语义仍由 Semantic Model 与 Change 表达
  element:references-home:
    declaration:
      identity: references-home
      kind: capability
      parent: agent-workbench-projection
      title: 共享 Reference 交付
      definition: 共享 Reference 交付是息壤完整专项指导的项目级交付契约。它按执行者当前的工作分组组织唯一内容来源，承载语义写作与质量协作等独立指导，维护项目根引用、文件唯一性、工具中立、按需加载和用户模板路由；公共基础与阶段流程由 skills 承担，物理同步由 [Agent 工作台投影与同步](element:agent-workbench-projection) 执行。
    sections:
      - name: Scope and Non-goals
        body: 共享 Reference 交付 SHALL 在项目级提供工具中立、按主题唯一维护的完整专项指导，并支持按需读取和用户模板路由。公共基础与阶段流程由 skill 承担，具体工作由 Agent 与 Subagent 按各自角色执行。
      - name: Business Logic
        body: |-
          三分区差量的 Definition、Guidance、Template SHALL 从 semantic-delta 制品的写作指导源文件投影到项目根 `.xirang/references/artifacts/semantic-delta.md`，文件名与 Agent 工作台入口一致，Windows、macOS、Linux 上均可按项目根定位。

          内置 reference SHALL 唯一物化于项目根 `.xirang/references/<组>/<名>.md`，源文件为安装包内 `guidance/references/<组>/<名>.md`，两者一一对应；各工具 skill 目录不保存副本。内置文件按组放在对应子目录，目录名不证明其中每个文件都归 Xirang 管理，文件名不带 `xirang-` 前缀；名称与所在组及职责一致，而不是沿用旧文件名。reference 按执行者当前的工作组织：阶段专属内容按阶段分组，跨阶段内容按动作分组，共 38 份：

          | 组 | reference |
          |---|---|
          | `artifacts/` | proposal、semantic-delta、design、tasks |
          | `model/` | context、expected、authoring、business-specification、decomposition、decomposition-authoring |
          | `records/` | use、write、compile |
          | `explore/` | summary、return |
          | `propose/` | drafting、closing、revision |
          | `build/` | authoring、review、promotion |
          | `snack/` | reconcile |
          | `apply/` | implementation、output |
          | `quality/` | review、review-findings、review-after-corrections、review-after-optimization、optimization、cli |
          | `debugging/` | diagnosis |
          | `implementation/` | coding、code-retirement |
          | `experiments/` | routing |
          | `archive/` | abandon |
          | `configuration/` | use、edit |
          | `cli/` | use |

          生成入口标明 project-root file，以项目根解析路径；skill、Subagent 制品、reference 与共享片段中的引用使用 POSIX 记法的 `.xirang/references/<组>/<名>.md`，物理定位经 Node.js path API 完成，Windows、macOS、Linux 上交付相同的子目录结构。内容与规范生成源一致，同一完整规则只在一个位置维护。

          同步 SHALL 逐文件覆盖清单内的受管文件，按需创建组子目录，不做目录级删除；清理只作用于显式登记及受管依据可确认的对象，不按名称模式猜测所有权。用户修改的受管文件按源模板重新交付，自定义方法和模板使用独立文件，留在 `.xirang/references/` 顶层或用户自选位置。

          此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名 SHALL 作为显式清理清单登记在同步器中。update 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。

          完整专项指导 SHALL 覆盖模型导航、语义写作及业务规格、结构分解及方法编写、证据与测试质量、配置修改、Decision Record 机制、Quality 与恢复。Decision Record 机制的指导 SHALL 按动作分为三份：`records/use.md` 承载使用记录（读取、面向用户呈现、记录决定与 Summary 门禁），开始使用记录时以及 Propose、Build 进入时读取；`records/write.md` 承载写入记录（确认即记录、条目写入标准、写入协议），需要写入或修订记录时读取；`records/compile.md` 承载编译记录（Change 记录选择与绑定、写作规则），选择、绑定记录或把记录编入 Change 或 Candidate 时读取。Explore 不读取编译指导。把记录原名复制到 Candidate 的 `records/` 的规则仅 Build 使用，由 `build/review.md` 承载。共享语义写作指导规定当前状态、Declaration/Contract 边界、Section、示例与源意图忠实性；质量协作指导衔接独立取证、委派、评价处置、复审、优化和交付，恢复入口在 Apply。common 承载配置使用核心（context 读取与 hook 作用范围）；写制品才需要的配置规则由 `configuration/use.md` 承载，Agent 编写或修订受工作流管理的文档前读取；用户修改请求按需读取 `configuration/edit.md`。

          `apply/implementation.md` 提供实施、修正、验证与提前局部 Review 的判断依据。`quality/review.md` 承载各类 Review 的委派和委派前自查。`quality/review-findings.md` 承载整轮调查、同因问题处理、复发、修正及复审安排。`quality/optimization.md` 承载优化委派、结果处置和后续判断。中断的优化委派由 Apply 的 Resume 指导接续。`apply/output.md` 承载实施完成判断、完成指导、报告与交接。`quality/cli.md` 投影命令与委派输入格式。各入口按决策需要获取指导，委派步骤不重复各类审查的进入条件。

          `model/expected.md` SHALL 统一承载目标语义读取协议：以 `xirang expected <change>` 列出改动对象，按 identity 读取当前问题需要的目标内容，仅需完整改动目标时用 `--all`。协议由使用方触发，与通用模型导航分开交付。

          `implementation/coding.md` SHALL 是 Apply、Reviewer 与 Optimizer 共享的 [实施与证据判断指导](element:agent-prompt-guidance) 的唯一交付来源，承载 Verification and Validation（含可信证据与测试质量）和 Code design（含可测试性）。按实施或评价成果及其证据的需要读取。代码设计优先删除、标准库、平台原生能力、已安装依赖和直接表达，保持职责与控制流清晰、改动易局部化、各部分内聚、依赖显式且最小，不强行拆开相互依赖的部分，只为当前实现的具体收益增加结构。

          `experiments/routing.md` SHALL 承载 Agent 的实验路由：需要用户实时参与的实验由 Agent 亲自执行，输出无论大小写入文件、只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 与 Apply 在需要实验时读取。

          `configuration/use.md` SHALL 承载写制品时的配置规则：proseLanguage 作用于新写或改写的自然语言并保留 canonical tokens、`Key Examples` 与 MODIFIED Section 的原标题；配置与指导不写入制品，除非它们独立描述目标的预期语义；复用已知的全局 context。制品 `.before` 内容由 `artifacts/<id>.md` 中的读取指令取得。

          默认结构分解指导 SHALL 交付为 `.xirang/references/model/decomposition.md`，可通过默认 decomposition 值解析读取，按领域概念、能力或用户目标按项目需要逐层精化结构，区分有语义边界的 Perspective，使用类型化 Relationships 表达跨视角联系，在 Kind 不足时扩展元模型；不限制 C4 或固定层数。用户显式项目方法优先，框架身份、父子精化、同层单一维度、按需精化与确认纪律由共享语义写作/工作流承担。本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度，项目专属划分不成为所有项目默认要求。

          `quality/review-after-corrections.md` 与 `quality/review-after-optimization.md` SHALL 作为两份独立的公共默认文件交付，未安装工具时同样可用。各项可用项目指定的文件整份替代。两份默认指导的标题分别为 Review after Corrections 和 Review after Optimization，承载修正和保留优化的复审策略，不因一处定制改变另一处。

          Windows、macOS 与 Linux 上，update SHALL 以项目根为基准，按平台路径规则逐项定位以下显式登记的相对名并清理受管旧指导：`testing/test-quality.md`、`quality/reassessment.md`、`quality/opt-reassessment.md`、`implementation/external-systems.md`、`apply/partial-review.md`、`apply/repeated-failure.md`、`quality/correction-review.md`、`quality/optimization-failure.md`、`quality/recovery.md`、`quality/reach.md`、`quality/open-ended-reach.md`、`quality/seal.md`、`quality/wording-clarification.md`。以受管标记或已登记版本内容核实所有权；未确认归属的同名文件、同目录的用户材料及自定义指导原样保留。

          指导 SHALL 按实际工作需要读取，当前有效可用时复用，换项目、正文丢失或指导变化时重读；common 不预加载全部 references。探索或撰写目标项目的功能行为 Contract 前加载业务建模指导，单纯消费契约不触发该指导。

          框架 SHALL NOT 交付提交说明模板。提交说明格式来自用户配置的 git.commitGuide；Git 隔离方法与归档后交付指导属于内置 Git 扩展，安装在 `.xirang/extensions/git/`，不属于 references。update 按受管依据删除此前交付的 `apply/isolation-*.md`、`archive/git-handoff.md` 与 `archive/commit-*.md`，保留用户文件。

          调试与代码退役 SHALL 分别按实际任务提供指导，不是连续的必经步骤。两份 reference 由 Apply 和 Reviewer 共用，入口只说明何时读取；常规新功能开发、预期的红灯及常规审查不预读。新功能开发中若出现需要调查的意外故障，转为按需读取调试指导。

          `debugging/diagnosis.md` SHALL 指导诊断者检查完整错误、失败输入和相关输出，在编辑前选择能区分候选原因的检查；沿错误数据追到首次违反契约的职责。拟在报错调用方加 guard、fallback 或特例时，先核对它是否负责容错；调用方有容错职责可在本地修，上游违约就修上游。单个调用方测试变绿不证明修对位置。偶发故障一次重跑通过只说明本次未复现；尽量保留失败输入、环境或事件时序，证据不足则说明缺口，不规定重试次数。

          `implementation/code-retirement.md` SHALL 以 Change Plan 和 Expected Semantic Model 为依据按职责而非整个文件判断去留。目标明确移除的承诺，其专用实现、入口和 fallback 随本次 Change 移除；不以迁移未完、未来退出条件或假想消费者保留旧行为。仍承担其他有效承诺的部分保留。内部旧路径无剩余职责且调用证据支持时可在范围内移除。已发布接口在仓库中无调用方，不证明外部无人依赖；当前 Change 已明确授权相应的不兼容变更则按授权执行，无须重复询问，否则先说明影响，由用户决定。读取条件为现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么。旧要求可能仍在 diff 未显示的位置被陈述：选择新旧要求会导致不同动作的场景，对按旧要求行事或按新要求行事的每个角色或组件，沿其实际入口追踪到它最终加载或运行的全部内容，对齐仍给出旧指令的位置，并验证该场景，而不只验证新路径。核查结论须以决定该场景结果的实际加载或运行内容为依据，未查到的部分作为证据缺口报告。

          移除功能承诺不授权迁移、覆盖或删除已有用户数据。Change 已明确约定数据处置的对象、范围与结果时按约定实现，无须重复询问；未约定就保持数据不动，只有因此无法实现目标时才提出缺口请用户裁决。

          `explore/return.md` SHALL 只由 Propose 或 Apply 需要设计探索的触发处直接加载。`propose/revision.md` 定义已有 Change 的修订策略。新装和更新都须从实际入口可达，按显式文件清单同步和清理受管指导，保护非受管文件。

          `cli/use.md` SHALL 集中说明 CLI 默认结果供直接阅读，程序处理时可考虑对支持的命令加 `--json`。由 Agent 工作台的公共指导提供按需入口，其他指导按各自任务给出具体调用，不重复维护完整规则。
      - name: Edge Cases and Exception Handling
        body: |-
          写入前 SHALL 校验全部 reference 文件名全局唯一及内容工具中立。文件名冲突须报告文件与来源且不写入；包含需专门转换的工具语法时报告 reference 与匹配内容，不写入该 reference。未登记用户文件保持原样，受管前缀本身不证明可删除。

          提交说明由 `git.commitGuide` 指定；未配置时没有附加格式要求，不可用时按项目配置读取规则告警并按未配置处理。配置选中的分解或复审指导无效或不可读时报告具体缺口，停止依赖该项的工作，不以另一份指导代替。
      - name: Key Examples
        body: |-
          #### 唯一物理位置

          不同工具生成的 skill 都用项目根标记指向 .xirang/references，同一指南只有一个项目级文件，skill 目录没有 references 副本。

          #### 保护用户内容

          存在自定义方法及用户模板：update 后原样保留；被编辑的受管 reference 按模板刷新，显式 decomposition 配置不被替换。

          #### 默认和用户分解方法

          默认方法文件可读并支持按项目需要逐层精化；配置其他合法方法路径时入口读取该路径，不用默认内容覆盖。

          #### 配置修改按需入口

          普通 context 读取直接遵循 common；用户要求修改配置时，common 指向可读 edit reference，包含授权、范围、字段选择、保留内容、重读校验与报告协议。

          #### 文件名与工具中立校验

          两个模板声明同名 reference 时，生成报告冲突且不写入；reference 含未转换工具语法时定位该文件并拒绝写入。

          #### 不交付提交模板与 Git 方法

          update 后 `.xirang/references/archive/` 只有 abandon.md，`.xirang/references/apply/` 不含 isolation-*.md；Git 隔离方法位于 `.xirang/extensions/git/`。已有项目中受管的旧 `commit-*.md`、`git-handoff.md` 与 `isolation-*.md` 被删除，用户自建文件保留。

          #### 跨平台定位

          Windows/POSIX 均能按项目根定位同一 reference。

          #### Decision Record 机制的指导按用途载入

          Explore 按需读取使用和写入指导。Propose、Build 在需要选择或编译来源时读 `records/compile.md`。复制原名快照的规则只在 `build/review.md` 维护。

          #### 按组子目录交付

          至少配置一种 Agent 工具时，setup 或 update 交付表中全部 38 份分组 reference。Propose 从 `propose/drafting.md` 取得起草指导，三分区差量写作从 `artifacts/semantic-delta.md` 取得。`.xirang/references/` 顶层不生成平铺受管文件。Windows 与 POSIX 上得到相同的组目录与文件名，正文引用均为 POSIX 记法。

          `xirang setup --tools none` 交付 18 份公共参考，含 `cli/use.md`、默认分解方法、两份独立复审指导与 `configuration/use.md`。在没有自定义的项目上，配置检查能读到所有默认文件；不安装工具 skill 或 `quality/review.md` 等阶段专属参考。无工具工作区的 update 不扩展到阶段指导。

          #### 旧平铺文件清理

          已有项目含带托管标记的 `.xirang/references/xirang-artifact-tasks.md`、无托管标记但内容与已登记已知版本一致的 `.xirang/references/xirang-model-context.md`、用户已修改且无托管标记的 `.xirang/references/xirang-test-quality.md`，以及用户文件 `.xirang/references/c4.md`：update 删除前两个，保留后两个。

          #### 空路径的责任取决于契约

          两例均为调用方收到空路径：生产方承诺永不返回空值时应修生产方；空值合法且调用方负责处理时应修调用方。各自用实际路径验证原故障与应保持的相邻行为，不能以复述根因或一律修改上游替代。

          #### 意外故障与偶发绿灯

          新功能预期的红灯不导致加载诊断 reference；随后发生独立的意外失败则读取。同一偶发故障重跑成功但没有修复证据时报告本次未复现，不报告问题已修复。

          在先退役、后来出现独立意外故障的场景，Apply 对照现状与目标后只读取退役指引；计划内红灯不触发诊断，观察到意外故障后才读取诊断。当前条件不满足却读取（包括提前读取），或条件满足而漏读，均不通过。

          #### 同一解析器仍承担有效职责

          旧解析器不再负责新格式、但目标仍承诺读取用户已有的旧格式文件：只移除重复的新格式解析逻辑，保留旧格式读取能力。

          #### 取消 v1 支持而不处置已有文件

          目标明确取消打开 v1 项目、未授权处置已有数据：删除专用 v1 读取器及 fallback，用户磁盘上的 `.v1` 文件保持原样。若受审提交仍能经旧 fallback 打开 v1，且升级时误删 `.v1` 文件，Reviewer 分别就残留路径和未授权删除报告提交证据；不代为修复。

          #### 已发布接口在仓库内没有调用方

          已发布接口没有仓库内调用者，Change 又未授权破坏兼容：说明影响交用户决定，不据此删除；已有明确的不兼容变更授权则按授权范围执行，不重新请求同一授权。

          #### 收归后起草入口仍加载旧指导

          决策分级收归 common 后，Propose 入口已引用共享分级，但起草 `design.md` 时经 `propose/drafting.md` 加载的 `artifacts/design.md` 仍要求“重大架构权衡先询问用户”。Apply 从 Propose 的实际入口追到该制品指导，在首次送审前发现并对齐。对齐后，用户已确认“持久化后才回报成功”、项目证据表明异步确认不满足该约束时，Propose 直接记录同步确认的选择及依据；真正未决的取舍才交给用户。

          #### 返回探索按需加载

          独立进入 Explore 只使用完整入口。Propose 成文中与 Apply 实施中遇到待探索问题时，都从发起处读取同一份 `explore/return.md`。选项和影响已清楚时直接请用户裁决，不加载返回指导。

          #### 更新后的旧路径与用户文件

          项目的 `quality/seal.md` 有托管标记，`apply/partial-review.md` 由用户独立编写且无受管依据，另有 `quality/my-review.md` 作为项目复审指导。update 清除前者、保留后两者及项目选择。新的 Agent 工作台从实施指导得到提前审查条件，无需读取旧路径。

          #### 配置未指定提交格式

          项目未设置 `git.commitGuide`，Apply、Optimizer 与交付后的 Archive 均能按实际改动编写简洁说明。指导文件不可读时报告告警，不寻找内置模板。

          #### 指导退役与用户文件同在

          Windows 与 POSIX 项目中，`quality/reach.md` 与 `quality/open-ended-reach.md` 带托管标记，另有用户自定义 `docs/custom.md`。update 清理两个登记的受管文件，保留用户文件与配置原件；若其中一个同名文件缺少受管依据，则保留它。新装和更新后的 Agent 工作台均不交付或依赖这两份指导。

          #### 按文件名和归属更新

          Windows 的 `C:\work space\demo` 与 POSIX 的 `/work space/demo` 上更新已选工具，均能从使用处取得 `model/expected.md`；移除有托管依据的 `implementation/external-systems.md`。同名但无归属依据的用户文件和相邻自定义文件保留，不因路径相近而删除。

          #### 按精确相对名退役测试指导

          Windows 项目根 `C:\work\demo` 与 POSIX 项目根 `/work/demo` 下各有受管的 `.xirang/references/testing/test-quality.md`，同目录还有用户的 `custom.md`。更新后旧受管文件和读取它的入口消失，用户文件原样保留。再次更新不重建旧文件。若同名文件无受管标记也不匹配登记版本，则保留它；新安装不生成该文件。

          #### 复审文件更新的所有权边界

          旧项目有受管的 `quality/reassessment.md`，同目录的 `opt-reassessment.md` 已由用户自建，不含受管标记且不匹配登记版本。更新后两份新默认指导可用，仅清理前一份受管旧文件，用户文件保留，不因仍存在同名旧文件而改用它。
  element:review:
    declaration:
      identity: review
      kind: element
      parent: quality
      title: Review
      definition: Review 是 Quality 中由 Reviewer 独立于实现过程与 Agent 结论评估实现正确性的活动，独立承载基于证据的结论与修正意见。每条 Review opinion 绑定一个已提交的 Git commit；Review 不修改项目、不管理代码恢复，也不替 Agent 决定优化价值或最终验证范围。
    sections:
      - name: 读取完整评估依据
        body: |-
          Review SHALL 读取 Semantic Model、Change、当前项目状态与项目证据。

          - **Reviewer 形成判断**

            - Review 获取输入
            - 四类依据共同支持结论
      - name: 评估目标实现质量
        body: |-
          完整 Review SHALL 以 Proposal 中的改进目标为单位，即便没有实施目标。核实委派范围内适用承诺及未跳过的实施目标和修正，不从跳过历史重新追查。提前评价的对象是指定的实施目标。每个目标的五维评价由一位 Reviewer 独立完成，分别用自然语言说明目标达成度、正确性、一致性、风险与影响、验证充分性，按需补充观察，给出简短建议。

          整体审查（Overall Review）SHALL 独立判断各项改进合起来能否解决用户原始问题、端到端结果是否符合预期、目标间有无冲突或遗漏、整体风险和重要证据缺口，并给出综合建议。默认一位 Reviewer 同时完成各目标与整体评价。大型 Change 可按相对独立的改进目标分组并行审查，每组以提案名称指定。并行各组构成一轮。Agent 逐份导入原始意见，收齐后综合调查，完成修正及必要复审。再针对当前提交另建整体委派，引用相关分组及复审意见，默认续用其中一位 Reviewer，必要时另请一位。整体 Reviewer 结合各组受审以来的实际变化独立核查组合效果，有矛盾或缺口时深入调查。
      - name: 先证据后结论
        body: |-
          Review SHALL 在委派范围内按 [Verification 与 Validation 指导](element:agent-prompt-guidance) 独立判断当前提交须交付和保留的内容，核实各项改进与组合行为是否满足适用要求、是否在预期使用场景下解决用户的问题。遵循项目验证要求，依据风险和已有证据决定调查范围与深度。

          Reviewer 可复用经独立核对、对受审提交仍适用的测试、运行结果及其他客观证据，按需自行复查或补充。实现者的结论、任务勾选和测试通过数量均不能证明行为成立。必要证据缺失时明确缺口并交 Agent 补证。其余缺证情形标为未验证，不据此阻止审查结束。任何已证实的目标偏差都要报告并解决。
      - name: 结论绑定被评估状态
        body: |-
          每条独立评价 SHALL 只适用于实际受审提交与范围。Agent 在受审检出创建委派，Reviewer 从上下文取得指定检出，以实施基线至已提交 HEAD 的累计差异定位 Change，用最终内容判断。提前局部审查使用干净的独立 detached 检出，受审提交可尚未合入。实施可并行推进，导入完成后再移除独立检出。其余 Review 使用实施检出，自委派至收齐并导入期间保持受审状态，仅允许本 Change 的 Quality 记录有未提交的修改。发现无关的未提交改动时，暂停受影响的委派并请用户决定如何处理。

          Reviewer 在 Exchange 写入原始意见并回报位置及摘要。委派无效或审查中发现 HEAD 改变时报告原因，不交付意见。Agent 逐份导入，CLI 核对受审检出并按上下文绑定提交。未能导入的文件不能充当正式历史。后续改动须重新判断原结论与证据的适用性。
      - name: 独立于实现结论评估
        body: Review SHALL 由与实施判断独立的 Reviewer 执行。Reviewer 先判断当前契约、受审实现与证据，再与既往正式意见及当时提交对照，区分先前遗漏、修正不完整、后来引入的回归和需求变化。已有证据、组内评价或同一 Reviewer 的记忆均不替代对当前委派工作的独立判断。Agent 负责判断如何处置、是否继续投入以及能否交付。归档须用户授权。
      - name: 整体与提前局部审查
        body: |-
          Apply 正常实施的 Change SHALL 至少取得一次独立整体 Review，只有用户明确要求时可跳过。小型 Change 可按规模和风险轻量审查。受审工作先提交，Agent 按 [Apply 的送审要求](element:apply) 在该提交上运行选定测试及所有适用的强制测试并确认通过。整体审查时，各项改进均已落实，实施目标与 Required Corrections 均应已完成、由用户明确跳过，或仅等待暂时无法取得的证据。Agent 将 Reviewer 无法从仓库取得或复现的证据存入 Exchange，在委派上下文中登记引用与已知缺口。Reviewer 继续审查可确定的内容；缺少必要证据时不能认定实施完成。

          实施中，实施目标已完成、已提交且可独立验证，预期能减少返工、降低风险或影响后续决策且收益值得成本时，可提前局部审查。整体 Review 可复用仍适用的早审意见和证据，核实新增、变化及集成结果。
      - name: 针对性复审
        body: |-
          Agent SHALL 在整轮发现处理后按修正复审指导、在 OPT 结束后按优化后复审指导，分别评估累计影响、风险和验证依据。核实已有评价的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据所依赖的机制时也应复审。影响明确、风险低且有充分证据时可依靠已有验证。补证后依据实际影响决定是否需要复审。

          修正或优化后的独立复审（Follow-up Review）属于 Review，SHALL 聚焦指定修正或优化及其影响，判断原问题是否解决、有无新问题或回归、以前的其他结论是否仍成立、证据是否充分。只有原评价大范围失效才相应扩大到整个目标或 Change。确认已有发现的修正时优先续用原 Reviewer；反复未解决、怀疑盲区或重大风险需要第二个独立判断时可换人。人选不决定范围。复审中发现的实质问题继续交 Agent 处理。
      - name: 发现与交接
        body: Reviewer SHALL 追查失守的机制及其对其他保证的影响，按机制归集发现，说明影响、证据与原因，区分已证实失守、已验证成立和未验证的情况。说明影响结论的歧义及各读法的后果，分开报告当前目标的实现符合性和目标修订建议。核实修正是否只掩盖症状，单次未复现不足以证明已修复。实现或历史约束可能偏离用户当前意图时，指出依据和影响，交 Agent 判断。核查应退役的旧职责与用户数据处置，包括差异之外的旧入口。影响目标行为的遗留逻辑及缺乏依据的行为变化属于 Review；仅涉及实现质量的机会交由 OPT 评估。交付评价与建议，具体修正及任务跟踪由 Agent 安排。
      - name: Key Examples
        body: |-
          以下场景 SHALL 区分目标评价、整体判断与必要复审。

          #### 分组不能代替集成判断

          委派 1 的 Reviewer A 评价“导入”和“转换”，委派 2 的 Reviewer B 评价“导出”和“同步”。两位各自完整评价委派目标。两组均未发现需修正的问题。收齐并核实后，A 续任委派 3，引用 1、2。转换的输出不能被导出读取，即使两组局部验证都成功，A 仍在整体评价中说明端到端失败及后果。3 只交付整体评价，1 和 2 保持原样。

          #### 修正后直接评价整体

          委派 1 由 A 审“导入”和“转换”，委派 2 由 B 审“导出”和“同步”，受审提交均为 C1。Agent 收齐并导入两组意见后，修正诊断字段名，验证并提交 C2。默认策略下影响明确、风险低、证据充分，分组的其余结论仍适用。A 续任独立编号的委派 3，引用 1、2，可另获修正背景，对 C2 独立评价整体效果。1、2 的评价仍归属 C1。

          #### 提前审查后实施继续推进

          G1 已提交，G2 将复用它的解析机制。G1 在独立检出提前审查时，实施检出提交 G2。对 G1 的意见仍归属于早审提交，不能据此认定 G2 或组合结果已经受审。整体评价核对累计实现与集成结果。

          #### 送审时出现无关修改

          实施已经提交，实施检出中又出现一个不属于本 Change、未纳入基线的未提交文件。暂停委派并请用户决定如何处理。若在整体审查期间修改 Delta 而未提交，导入时拒绝该意见，处理改动后重新委派。

          #### 外部环境暂时不可用

          所需测试均通过，本次方案要求的真实环境暂不可用。Agent 在委派中写明缺口，Reviewer 可先审其余部分，明确该结果未获验证，夹具通过不能替代真实结果。补证前不能认定实施完成；补齐后按影响判断复审范围。

          #### 已有实现无实施目标

          Snack 已声明无实施目标，后续只跟踪修正。完整审查仍从提案识别改进目标，核实实现、修正与集成结果。

          #### 低风险修正与关键机制修正

          默认策略下，仅修正诊断里的字段名，影响明确、风险低且 Agent 已从真实 CLI 充分核对，可不再委派。改变 Record 原子写入机制时须独立复审该修正与影响。若委派新的 Reviewer，也不因此重审未受影响的目标。

          #### 缺证与偏差

          普通低风险边界有明确约定但缺验证证据，默认报告未验证，不单凭缺证阻塞。一旦实测同一边界产生错误结果，即使影响很小，也应报告偏差并由 Agent 解决。

          #### 提前可验证不等于改进已完成

          统一 Agent 工作台的版本提醒涉及统一检测、各入口接入、改进更新提示。只有检测机制已完成和提交时，可以独立早审该实施目标，不能据此判定改进已达成。

          #### 范围不明与项目强制要求

          影响范围暂时难以界定时，Agent 将该不确定性计入风险，决定测试范围。若项目明确要求送审前跑全套，只通过选定的局部测试不足以委派；须在受审提交上通过全套测试。
  element:reviewer-protocol:
    declaration:
      identity: reviewer-protocol
      kind: element
      parent: review
      title: Reviewer Protocol
      definition: Reviewer Protocol 是独立审查从取得委派到交付原始评价的工作协议。它统一受审对象定位、行为取证、发现归因、目标评价与集成或复审结果的表达。它不负责安排委派、修改实现或写入正式质量历史。
    sections:
      - name: Reviewer 角色与硬约束
        body: "`xirang-reviewer` SHALL 以实际受审提交为准独立调查，只向 Exchange 写自己的评价和工作资料。角色可以使用 Agent 可用的工具，包括用户提供的检索工具。履职所需的调查可以追踪相关依赖与上下文，采取行动时遵守委派指定的角色和授权。项目角色规则不重定义保证的适用范围。"
      - name: Reviewer 输入合约
        body: |-
          生成的角色描述 SHALL 列出必要输入原始项目根、Change 名与 `assignmentId`，并指明 Agent 按需提供 Reviewer 所需的补充背景。Reviewer 以 `xirang quality open "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Review Context，进入所指的实际检出。上下文确定审查类型与对象、基线、受审提交、整体评价职责、相关意见、仓库外证据、已知缺口与交付位置。

          整体审查依据指定的改进目标或整个 Change；单独接受整体评价委派时，对照上下文引用的分组及相关复审意见，核实各自受审以来的变化和当前提交的集成结果。提前局部审查面向所选已完成目标。复审定位指定的修正或优化改动，重读此前评价所审提交到受审 HEAD 的差异，以当前提交内容判断。检查失败、所需对象缺失或有歧义、发现 HEAD 改变时，向 Agent 报告原因并停止该次交付。提交在导入时由 CLI 复核。
      - name: 6 步验证协议
        body: |-
          Reviewer SHALL 对委派范围的每项承诺执行 Locate → Read → Analyze → Cite → Judge → Explain。以 `git diff <baseCommit> HEAD --name-only`、语义关系、仓库检索和 Section 用语定位实际实现与测试，追踪相关调用方及依赖，包括未修改的文件。在作出肯定或否定判断前读取判断所需的材料。

          发现须引用相关要求或范围边界：计划注明制品及条目，模型注明对象 identity 及适用的 Section 标题。影响结论的多种读法须引用原文并解释各自后果。实现依据引用最终提交中的路径与行范围。缺失性判断给出检索命令与空结果。只报告实际检查的范围，差异片段和任务勾选本身不能证明行为。

          先依据本次计划、适用契约、提交及行为证据独立判断，再对照 Quality 已记录的历史意见与相应提交。同一保证曾被指出失守时，标出当时的提交，依据证据区分修正不完整、此前遗漏、后来引入的回归或需求变化。
      - name: 结构化输出合约
        body: |-
          有效审查 SHALL 在 Review Context 指定的交付位置写入一个符合生成 schema 的 `opinion.json` 对象，按本次职责选择内容：

          - 整体或提前局部审查的目标评价写入 `targets`，每项注明 `target`，给出 `completeness`、`correctness`、`coherence`、`risk`、`evidence` 五项自然语言评价，按需补充 `notes`，以简短的 `recommendation` 收尾。
          - 接受整体评价委派时写入 `overall`，在 `conclusion` 中说明集成效果、跨目标冲突或遗漏、端到端结果能否解决原始问题、整体风险和重要证据缺口，给出综合 `recommendation`。一人一次整体审查同时交付目标与整体评价。分组后的单独整体委派只交付 `overall`。
          - `reviewKind` 为 `follow-up` 的复审写入 `followUp`，以 `subject` 说明对象，`conclusion` 说明问题是否解决、是否产生新问题或回归、原结论的适用性和证据充分性，`recommendation` 给出建议。

          以评价正文表达发现、依据、是否适合交付及理由。受审提交由 CLI 绑定。向 Agent 返回交付路径和简短摘要，突出总体判断、值得关注的发现、相关目标和建议。
      - name: 跨工具 skill 路径兼容
        body: |-
          `xirang-reviewer` skill 文件 SHALL 通过 `path.join()` 构建安装路径，确保在 Windows、macOS 和 Linux 上的正确性。Skill 指令中引用的文件路径 SHALL 使用相对 POSIX 路径。

          - **Windows 上安装 reviewer skill**

            - 在 Windows 上为 Claude Code 执行 setup
            - skill 文件 SHALL 写入到对应的 `agents` 或 `skills` 目录（路径使用 `path.join()` 构建）
      - name: 依据目标级任务与实际变更审查
        body: |-
          Reviewer SHALL 先读完整 Change Plan，再按 `model/expected.md` 读取索引和委派范围内的目标语义。只有索引无条目才表示没有 Delta。依据 [Verification 与 Validation 指导](element:agent-prompt-guidance) 独立识别当前提交须兑现与保留的内容，判定证据是否表明实现满足适用要求并落实用户意图，不重复 CLI 已完成的结构检查。

          按 Review Context 区分全部改进及整体、提案中的指定组、组后独立整体、已完成的指定实施目标和复审对象。分组名称在提案中缺失或含混时向 Agent 报告，不能猜测或交付意见。检查未跳过的实施目标和修正；不以跳过项的历史依据重新发起检查。报告范围外的行为变化及所有适用承诺的偏差，区分修改 Change 的建议与按当前要求得出的发现。文件没有预列本身不构成越界。

          职责全部或部分移出原位置时读取 `.xirang/references/implementation/code-retirement.md`，检查旧入口、专用实现和回退路径是否仍在生效，以及数据处置是否超过授权。即使旧位置不在 diff 中或外部行为保持不变也适用。影响目标行为的残留报告其实际影响；纯实现质量机会交 OPT 评估。
      - name: 改进目标的五维评价
        body: |-
          每个分配给 Reviewer 评价的目标 SHALL 由同一位 Reviewer 完整评价。评价围绕实际目标组织，五个维度分别回答：

          | 维度 | 判断内容 |
          | --- | --- |
          | 目标达成度 | 本次受审的目标达成了什么，还缺什么 |
          | 正确性 | 适用条件下能否产生要求的结果 |
          | 一致性 | 实现、用户意图、完整 Change Plan 及目标模型是否一致，哪些历史语义可能已不适用 |
          | 风险与影响 | 哪些已有行为会受影响，触发条件及后果是什么 |
          | 验证充分性 | 可信证据支持哪些结论，还有哪些值得关注的缺口 |

          遵循项目的适用要求，依据风险与可用证据确定取证深度。
      - name: 证据复用与发现归因
        body: |-
          Reviewer SHALL 依据共享的 Verification 与 Validation 指导判断证据。复用客观证据前核对提交、内容、覆盖及实际结果，自主决定重跑或补查的范围。只执行无真实外部副作用的检查。按适用要求判断证据及缺口。已有可信证据时，仅在持久测试有明确回归保护收益时建议保留。

          发现失守时开展根因分析和影响分析，依据风险与现有证据决定调查范围和深度，核查其他可能受影响的情形及保证。诊断故障或判断修正是否掩盖症状时，读取 `.xirang/references/debugging/diagnosis.md`。每个机制归并报告一项发现，指出关联的具体保证、已证实失守的情况、检查后成立的情况及未能检查的范围。缺陷说明预期、实际及已证实的原因，原因未定时仍报告已证实的故障，区分已知事实与假设。证据问题说明当前实现的结果、能穿过已有验证的合理回归和证据覆盖到哪一步。

          措辞有多种影响结果的读法时，引用原文，按发现引用规则指明相关计划条目或模型承诺，解释各读法如何影响评价。依赖未决解释的结论待裁决后作出。对明确承诺按当前目标评价，语义修订建议与实现符合性发现分开报告；两者可同时成立。
      - name: Key Examples
        body: |-
          以下场景 SHALL 以实际证据、评价内容及交付结果判定。

          #### 复用 3000 项测试的证据

          Apply 已在受审提交执行 3000 项测试并通过。Reviewer 可复用经核实足以证明行为的结果。若这些测试都不能证明一项改进达成且无其他可信证据，Reviewer 指出缺口，说明何种回归仍会通过这些测试。

          #### 同一导出机制影响两个入口

          Candidate 页面按所选模型导出，Change 页面与深链恢复后的页面却按 current Semantic Model 导出。Reviewer 归为同一机制的一项发现，写明两个失守入口、核查后成立的 current Semantic Model 页面及未查范围。

          #### 历史意见与新增回归

          提交 A 的意见曾指出某项保证失守，提交 B 已修正且有证据，提交 C 改动另一调用方后再次失守。复审依据 C 的入口及相关差异，指出 A 的历史评价和此次回归，不把 C 的问题说成 B 时已存在的遗漏。

          #### 已勾选的目标缺少关键依据

          G1 已勾选，Agent 声明已经完成，但没有证据表明相应改进能取得预期结果。Reviewer 报告对应目标与证据缺口，不据此声称已验证或已证实违约。

          #### 判断范围有多种读法

          设计决定 D5 写“独立检出才可复现这组目标的自查依据”，未说明是否包含仓库本地 Git 属性覆盖。自查实际读取的已跟踪与未跟踪文件在独立检出中均可用，本地 Git 属性覆盖却无法还原。Reviewer 引用 D5，说明按文件范围成立、若包含本地属性则不成立，交回范围疑问。

          #### 委派对象不清

          复审上下文只写“修正导出问题”，同一提交有两个可分别指代的修正，无法确定委派对象。Reviewer 向 Agent 指出歧义，不写 opinion 文件。

          #### 区分文件范围和行为范围

          为 G1 的导出功能修改了任务未列出的共享组件，改动有目标和契约依据，不因文件未预列而报告越界。该组件同时改变另一入口的默认输出，既无计划也无模型承诺支持，又与原设计决定冲突。即使有注释说明动机，也报告实际变化及冲突。

          #### 实现质量与目标偏差

          一处未使用的局部变量不影响目标行为，可反馈给 OPT。另一入口仍按已退役的规则改写用户数据，Reviewer 核对授权和实际结果后报告偏差，即使该入口不在本次 diff 中。

          #### 一个机制影响不同保证

          同一保存机制在失败时覆盖原文件，并且在取得授权前就已写入。两项偏差均有证据时合为一项发现，分别指出受影响的保证；核实成功路径成立而中断时的行为未查时，分别说明。

          #### 无法定位委派范围内的改进

          分组指定“统一检测”，提案中该名称可指两个不同目标。Reviewer 指明问题并交回委派，不能自行改按 G1 评价。
  element:semantic-model-build:
    declaration:
      identity: semantic-model-build
      kind: element
      parent: realization-process
      title: Semantic Model Build
      definition: Semantic Model Build 是 Realization 推进过程中构建或重建 Semantic Model 的过程。它在用户授权的探索范围与声明的权威依据下，由 Agent 编写完整的 Candidate Semantic Model，由 CLI 做只读确定性校验并给出 review digest，用户确认后由 CLI 原子提升为 Semantic Model 并保留必要 history；本过程不通过 Semantic Delta 演进模型，也不落实单次 Change 的项目改动。
    sections:
      - name: 遵守用户授权范围与依据
        body: |-
          Semantic Model Build SHALL 在用户授权的探索范围与声明的权威依据下推进。

          - **开始模型构建**

            - 用户明确范围与权威来源
            - Agent 只在授权边界内编译目标语义
      - name: 选择探索范围与 Candidate 起点
        body: |-
          Build 启动时 SHALL 让用户选择探索范围（whole project、code and tests、documentation and current Xirang 或 custom paths and rules），并在当前 Semantic Model 存在时显式选择 Candidate 起点（基于当前模型构建、重新构建或使用指定内容作为起点）。

          - **用户选择探索范围**

            - Build 在无 active Candidate 时启动
            - 用户声明的 source-of-truth 约束被记录在 `build.md`
            - 不静默将代码、测试、文档、配置、Git history 或当前 Xirang 指定为 source of truth

          - **用户选择基于当前模型构建**

            - 用户选择“基于当前 Xirang 构建”
            - Candidate 从当前 Semantic Model 初始化，且 digest-confirmed promotion 前当前 Semantic Model 保持不变

          - **用户选择重新构建**

            - 用户选择“重新构建 Xirang”
            - clean Candidate 只有空的三个语义分区，不预设根标识、Kind 或项目定义；首次 Build 同样可从此起点编写。当前 Semantic Model MAY 作为选定证据但不被复制到 Candidate

          - **用户指定构建起点**

            - 用户选择"使用指定内容作为起点"
            - Candidate 仅从用户批准的路径初始化
            - SHALL NOT 推断额外的 baseline 路径
      - name: 产出完整 Candidate
        body: |-
          Semantic Model Build SHALL 产出一个完整三分区 Candidate Semantic Model。

          - **Candidate 可供审查**

            - 模型编写完成
            - Candidate 联合包含 Metamodel、Elements 与 Relationships

          - **Candidate 按三分区编写**

            - Agent 已解决所需的 semantic decisions
            - SHALL 编写 `.xirang/candidate/{metamodel,elements,relationships}/`，使其共同组成一个 Candidate
            - 每个 `elements/<identity>.md` 单元 SHALL 同时承载一个 Element Declaration 与至多一个 Element Contract（正文为 `## Contract`）
            - SHALL NOT 创建 `candidate/architecture`、`candidate/contracts` 或其他平行 Contract store

          - **Required element 需要 contract**

            - Agent 编写 `contract: required` 的 element kind
            - 每个 required element SHALL 在其自身 `elements/` 单元正文中携带 Contract（至少一个 Section）
            - Agent SHALL 将缺失 Contract 视为 decision gap，不得创建 catch-all owner 或独立 Spec 单元
      - name: 不通过 Change 构建模型
        body: |-
          Semantic Model Build SHALL NOT 通过 Change 或 Semantic Delta 构建或重建 Semantic Model。

          - **执行 Project Build**

            - 目标是整体构建模型
            - Agent 使用 Candidate 而不创建模型 Change
      - name: 只读校验 Candidate
        body: |-
          CLI SHALL 对 Candidate 执行只读确定性校验。

          - **Candidate 存在错误**

            - 校验发现无效语义或记法
            - CLI 返回 diagnostics 且不修改 Candidate
      - name: 返回 Review Digest
        body: |-
          CLI SHALL 为有效 Candidate 返回绑定该精确版本的 review digest。

          - **Candidate 校验通过**

            - Candidate 没有验证错误
            - CLI 返回可供确认的 digest
      - name: 由用户确认精确版本
        body: |-
          Promotion SHALL 仅接受用户确认的 Candidate 精确版本。

          - **Candidate 在确认后改变**

            - 当前内容与用户确认的 digest 不一致
            - CLI 拒绝 promotion
      - name: 原子提升并保留 History
        body: |-
          用户确认后，CLI SHALL 将 Candidate 原子提升为 Semantic Model 并保留必要 history。

          - **Promotion 成功**

            - 当前 Candidate 匹配已确认 digest
            - current Semantic Model 整体进入新状态且历史保留
      - name: 隔离临时构建依据
        body: |-
          `build.md` 等临时 scaffolding SHALL NOT 成为提升后 Semantic Model 的组成。 已确认设计来源快照同样 SHALL 只进入 Build history，不提升为 current Semantic Model 分区。

          - **提升 Candidate**

            - promotion 成功
            - `.xirang/model/` 仅包含三个规范分区
      - name: 先初始化再记录构建依据
        body: |-
          Semantic Model Build SHALL 在确定 Candidate baseline 并执行 `candidate init` 后，才将授权范围、权威顺序和当前要求写入 `.xirang/candidate/build.md`。独立的 CLI 托管决策记录 MAY 在 Candidate 初始化前建立，但不得提前写入尚不存在的 Candidate build.md；它不能绕过后续范围、依据与精确版本确认。

          - **开始新的 Build**

            - 用户已选择 Candidate baseline
            - Agent 先初始化 Candidate workspace，再写入 build.md
      - name: 显式处理 Active Candidate
        body: |-
          进入 Build 时已存在 active Candidate，Semantic Model Build SHALL 向用户呈现其 baseline、inventory 与 status，并要求用户明确选择继续或授权丢弃后重新初始化。

          - **检测到 Active Candidate**

            - Candidate status 报告 active
            - Build 不静默继续或替换该 Candidate
      - name: 在编写前通过 Modeling Decision Gate
        body: |-
          Semantic Model Build SHALL 在探索授权证据后、首次编写 Candidate 前解决所有会改变目标模型的未决选择，并按权威冲突、Element identity 与边界、hierarchy、Metamodel、Contracts、Relationships 的依赖顺序推进。

          - **多个目标模型符合现有依据**

            - 一个未决选择会改变稳定 identity、层级、契约、Kind 或 Relationship
            - Agent 提供受限选项并一次请求一个用户裁决
      - name: 仅记录例外 Provenance
        body: |-
          `build.md` SHALL 仅在全局权威顺序之外记录用户裁决、权威冲突解决、非显然证据选择和明确排除的实现事实，并 SHALL 标识决策、依据及影响范围。

          - **语义直接来自全局权威**

            - 目标语义可从已记录权威唯一确定
            - Build 不为该语义重复创建逐条来源记录
      - name: 按 BFS 语义层编写 Candidate
        body: |-
          Semantic Model Build SHALL 依次编写 Metamodel、Element Declarations 与 hierarchy、Element Contracts、Relationships；每个 Declaration SHALL 在对应 Contract 之前完成完整 Definition，并在每层完成后执行针对该层的 Agent 检查。

          - **中间层尚不完整**

            - required Contracts 尚未在 Declaration 层之后写入
            - Build 不对故意不完整的中间状态要求完整 candidate check
      - name: 按独立演进边界编写 Sections
        body: |-
          Semantic Model Build SHALL 以机制或规则体能否独立新增、修改或移除判断 Section 边界，并把承诺写在产生它的机制中；SHALL NOT 按句子、分句、`SHALL` 数量、单条承诺或目标条数机械拆分。

          - **动作与结果不可分**

            - 条件、动作、结果与保证属于同一不可独立演进的机制
            - Build 将它们保留在一个 Section 中
      - name: 保留独立整体约束
        body: |-
          Element Contract 中只复述 Declaration Definition 或 sibling Sections 语义并集且不增加规范承诺的条目 SHALL NOT 成为 Section；独立的不变量、顺序、原子性、一致性或完成条件 SHALL 仍被表达，但不要求各自成为 Section。

          - **父级定义跨子能力顺序**

            - 整体 Element 需要约束多个子行为的顺序
            - Build 在负责的 Section 中保留该整体约束
      - name: 确定性校验后执行独立语义审查
        body: |-
          完整 Candidate 通过 `candidate check` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 Subagent，要求其自行读取 `candidate.yaml`、`build.md`、三分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、示例仅在 Key Examples 中且具有信息增量且与 Contract 其余承诺一致。这两项判据只适用于本次 Build 新写或修改的 Contract；与 current Semantic Model 一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

          - **Candidate 结构有效**

            - deterministic validation 没有 error
            - Build 在向用户呈现 digest 前执行独立 semantic review

          - **可选 Subagent 加速探索**

            - 并行探索有助于 Agent 理解用户批准的项目范围
            - Agent MAY 使用 task-specific prompts 调用 Subagents
            - Candidate validation 与 promotion SHALL NOT 依赖 Subagent availability 或固定 Subagent role
      - name: 只以阻塞语义问题拒绝审查
        body: |-
          Candidate semantic review SHALL 只以 `BLOCKER` 或 `HIGH` findings 判定 FAIL，SHALL NOT 将措辞偏好或非阻塞样式意见送入修正循环。

          - **Review 只有样式意见**

            - Subagent 未发现授权、完整性或语义正确性问题
            - Semantic review 返回 PASS
      - name: Candidate 修改后重新审查
        body: |-
          任何 Candidate 修改 SHALL 使先前 semantic review 结论失效；Build SHALL 重新运行 deterministic validation，并启动另一个新的 clean-context Subagent。

          - **修正 Review Finding**

            - Agent 修改 Candidate source
            - Build 不恢复或复用原 Subagent 上下文
      - name: 缺少 Clean Context 时 Fail Closed
        body: |-
          当前工具无法提供 clean-context Subagent 时，Semantic Model Build SHALL 暂停并报告缺失能力，SHALL NOT 退化为 authoring Agent 自审。

          - **工具不支持隔离委派**

            - Build 到达 semantic review gate
            - Build 不向用户声明 Candidate 已通过完整审查
      - name: Promotion 后验证 Build 后置条件
        body: |-
          Promotion 成功后，Semantic Model Build SHALL 依次确认 Candidate inactive、current Semantic Model 通过 `arch check`，且可读内容与已确认目标一致，才报告 Build 完成。

          - **Post-promotion Validation 有 Warning**

            - current Semantic Model validation success 且包含 warnings
            - Build 报告 warnings 但仍可完成
      - name: 后置条件失败时不自动重试
        body: |-
          任一 promotion 后置条件失败时，Semantic Model Build SHALL 报告 promotion 是否成功、失败条件及当前 Semantic Model/Candidate 状态，SHALL NOT 自动再次 promotion。

          - **Promotion 成功但 Candidate 仍 Active**

            - post-promotion status 不满足生命周期条件
            - Build 停止完成声明并报告异常
      - name: 编写完整 Element Definition
        body: |-
          Semantic Model Build SHALL 结合 Element 的 parent、children 与 siblings 编写完整 Definition，使 Agent 可仅从 Declaration 与相邻层级上下文识别该 Element 的概念内涵、独立理由和范围边界。

          - **Definition 只是标题换写**

            - Candidate Declaration 未完整表达 Element 的概念内涵或边界
            - Build 在进入 Contract 层前修正该 Definition
      - name: 独立审查 Definition 质量
        body: |-
          Candidate semantic review SHALL 检查每个 Definition 是否完整、是否混入 Contract 或实现语义，以及是否与 parent、children 或 siblings 重复、冲突或发生边界漂移。

          - **Clean-context Review 发现概念边界冲突**

            - 两个 Elements 的 Definitions 无法区分各自独立概念范围
            - review 返回阻塞 finding，Build 修正 Candidate 或返回 Modeling Decision Gate
      - name: Element Kind 是语义标签不约束层级
        body: |-
          Semantic Model Build 编写 Element Declaration 时 SHALL 将 Element Kind 视为项目定义的语义标签，而非层级约束：优先选择最能准确表达该 Element 语义的最具体既有 Kind；当无合适 Kind 时，通过 Metamodel 新增或细化 Kind，而不是削弱 Element 的语义仅因能通过验证就使用泛化 Kind。任何 Kind 可出现在任意深度，父 Element 的 Kind 不限制子 Element 的 Kind。层级只表达抽象→细化。`parent` 字段必需，children 由 parents 推导获得。

          - **跨 kind 层级**

            - Agent 编写一个 element 其为任意 Kind
            - Build SHALL 接受该层级结构
            - SHALL NOT 因 kind 不匹配白名单而拒绝

          - **无合适 Kind 时通过 Metamodel 新增**

            - 项目当前没有 Kind 能准确表达 Element 的语义
            - Build SHALL 在 Metamodel 中新增或细化一个 Kind
            - SHALL NOT 使用一个虽然可验证但语义不匹配的泛化 Kind
      - name: 按项目配置形成 Candidate hierarchy
        body: |-
          Semantic Model Build SHALL 在 Modeling Decision Gate 与首次 Candidate hierarchy 写入前消费 normalized `decomposition`：完整读取解析路径指向的指导文件，并按其形成 Candidate hierarchy；文件缺失或不可读时 fail closed。CLI 解析是机械的名称到路径映射，SHALL NOT 解释方法论内容。拆分指导只决定 Element abstraction/refinement 使用的分解坐标系，SHALL NOT 覆盖用户授权、证据权威、Element Contract 或 Relationship 语义。

          - **读取解析后的指导文件**

            - 有效配置的 `decomposition` 解析出指导文件路径
            - Build 在结构决策前完整读取该文件并遵循其拆分指导
            - 按单一维度组织同组兄弟，核对按需精化的概念边界和对父级的贡献

          - **指导文件不可用时停止结构形成**

            - 解析路径的指导文件缺失或不可读
            - Build fail closed 并报告该解析路径
            - 不以任何默认方法继续写入 Candidate hierarchy

          - **独立语义审查检查拆分一致性**

            - Candidate 进入 clean-context semantic review
            - review 检查 hierarchy 是否一致应用已选择的拆分指导
            - 检查同一 sibling set 未混合不相容的职责、生命周期、部署或实现维度
      - name: 复制记录来源后确认精确 Candidate
        body: |-
          有来源时，Build SHALL 将唯一适用活动记录的精确原始字节复制到 Candidate 的 `records/<原始文件名>`，保留文件名大小写和换行。首次和恢复复制都先核对来源、祖先目录、受控目录与目的文件。目录必须真实，目标仅可缺失或为同名普通文件，拒绝符号链接、路径逃逸与额外来源。若已有来源与选定标识不同，先调和，不能擅自替换。只在已核实目录中独占创建临时文件后重命名发布，不通过目的文件写入，不从命令输出复写。失败或中断保留活动来源，未取得所需快照时不得将预检结果交付审阅。

          Build SHALL 对最终 Candidate 执行只读校验、独立审查和用户 digest 确认。有记录时在请求确认前和确认后调用提升前，以快照的精确文件名核对活动来源字节。缺失、不可读或不一致时停止，调和来源并按需重新复制、校验、审查和确认。用户或 Agent 修改了 Candidate、或 digest 改变时，原审阅和确认失效。无来源时核实记录决策，仍须校验、审查和确认。提升后核实 history 与来源清理结果，快照仅留在历史中。
      - name: Key Examples
        body: |-
          Build SHALL 以最终审阅版本和实际来源控制交接。

          #### 审批期间活动记录变化

          独立审查通过后用户修改了活动来源。即使 Candidate 未变，Build 也须暂停确认或提升，调和新版本并重新审查和确认。

          #### 未完成快照

          已选定 Build Record，复制前中断。恢复时核对原始来源并完成安全复制，未带快照的预检 digest 不得用于此次交付。
      - name: 整体替换 current Semantic Model
        body: |-
          Promotion SHALL 以 Candidate 的三个分区整体替换 `.xirang/model/`；Candidate 中不存在的 current Semantic Model 单元 SHALL NOT 被保留。

          - **Candidate 删除旧单元**

            - 已确认 Candidate 不包含旧模型中的实体
            - promotion 后该实体不再属于 current Semantic Model
      - name: 从 legacy 文档恢复语义需 Agent 选择归属
        body: |-
          Semantic Model Build 从 legacy 文档或 current Semantic Model 恢复仍适用的行为时，SHALL 由 Agent 确定每段内容归属于哪个 Element、哪个层级、哪个 Contract Section。内容归属是语义选择，需要 model 理解能力，不得由文件名称、标题匹配或程序化映射自动决定。

          - **纯复制可直接做**

            - 恢复内容可直接复制且无需改写
            - Agent MAY 直接复制

          - **非复制改写必须通过 Subagent**

            - 恢复内容需要改写或词汇迁移（如 `spec` → `contract`、`architecture-delta.c4` → 三分区 Semantic Delta、`.opsx` → `.xirang`）
            - Agent SHALL 通过 Subagent 完成（有 Subagent 时）
            - SHALL 使用初始阶段用户选择的模型

          - **已覆盖内容不重复添加**

            - Candidate 已有内容覆盖 legacy 文档的同义行为
            - Agent SHALL 跳过该内容

          - **退役行为不复活**

            - legacy 文档包含已明确排除的退役行为（如 architecture-delta.c4 持久化、Spec store/registry/frontmatter、`xirang change/spec/diff` 命令组、独立 `xirang sync` 或 `--no-sync`、impact-sweeper、operation label 接受）
            - Agent SHALL NOT 将该行为写入 Candidate
            - SHALL 在 `build.md` 中记录 covered、added 与 retired 的 sources
      - name: 复用 Decision Record 形成 Candidate
        body: Build SHALL 使用独立的 Build Record，按共享的写作与确认规则维护设计。对照完整最新 Record 直接核对适用的已确认承诺，保留条件、数值、时序、例外和正反例的具体验收结果。先解决影响目标的 pending 决策、遗漏和矛盾，不适用或无影响项说明理由。excluded 和 informative 只保留必要依据。CLI 比对已确认结构，Agent 判断语义忠实性。不存在来源时须在 `build.md` 写明用户豁免或无规范性确认，不创建空记录。
  element:skill-generation:
    declaration:
      identity: skill-generation
      kind: capability
      parent: agent-workbench-projection
      title: 公共与阶段 Skill 交付
      definition: 公共与阶段 Skill 交付是息壤工作指导面向 Agent 的投影契约。它独立承载 common 与六个阶段的入口、内容分工、配置和语义读取、按需指导、阶段行为及合法 frontmatter；共享生成与同步由 [Agent 工作台投影与同步](element:agent-workbench-projection) 负责，Subagent 和专项 reference 的完整内容由各自交付能力承担。
    sections:
      - name: Scope and Non-goals
        body: 公共与阶段 Skill 交付 SHALL 提供 common 及六个用户阶段的合法 skill 制品、入口和工作指导，组织公共依赖、阶段行为及按需协议。Subagent 完整定义和专项 reference 内容由对应交付能力承担；共享同步与工具适配由 [Agent 工作台投影与同步](element:agent-workbench-projection) 负责。
      - name: Business Logic
        body: |-
          Propose、Snack 及共享差量写作入口 SHALL 以 `semantic-delta` 标识完整 Semantic Delta，读取项目根 `.xirang/references/artifacts/semantic-delta.md`；该文件固定交付 `semantic-delta.before` 读取指令。制品依赖及完成状态使用同一标识。

          Skill 交付 SHALL 联合组织公共入口、阶段动作和按需指导，使独立入口获得所需依据并保留适用工作边界。

          #### 入口、公共内容与复用

          common SHALL 由两部分组成：公共基础承载 Philosophy、Semantic foundation、Validation、Change goals、Process guidance、Load and reuse（含缺少必需 skill 或 reference 即为具体阻碍）、Large output、配置使用核心（context 读取与 hook 作用范围）；Agent 部分承载阶段路由、用户权限与回合推进、阶段切换时的规则选择与根据所委派角色的 `description` 提供委派信息和适用的项目约束、写制品前读取 `.xirang/references/configuration/use.md` 的触发，以及配置修改与分解方法编写入口。Agent 的 common 交付两部分；Reviewer、Optimizer 制品在生成时内联公共基础，不含 Agent 部分，也不加载 common。common 只保留进入即需要的内容：按步骤或条件才需要的内容由 reference 承载并在阶段或步骤的触发处读取；已由阶段、共享片段或 reference 触发的入口不在 common 重复登记。

          common SHALL 以英文陈述四项 Philosophy：结构化表达人类意图，使用户用更少注意力理解和决策，Agent 能据此编译产品；[Change](element:change) 的 Plan 约束本次约定、Delta 和当前模型确定目标，两者共同忠实表达确认意图，实质冲突阻塞实施；完整模型在各抽象层级表达关联与适用条件下的保证；Agent 协助用户澄清意图，在 Semantic Model 和每个 Change 中忠实表达意图，在授权范围内落实，并区分项目现状与用户期望。此处不使用第二人称，不承载存储或阶段步骤，不受 proseLanguage 覆盖。

          Semantic foundation SHALL 明确现有实现是项目如何运作的证据，不能授权 Agent 覆盖已确认意图或 Semantic Model。评估既有实现和历史决定时，以当前意图和目标状态判断适用性。仍然适用的确认决定和约束继续有效。

          公共基础 SHALL 提供 Validation 的判断依据。对模型或 Change，按各自范围核实表达的准确性与完整性，识别遗漏、矛盾和非预期约束；对拟议方案或实际成果，依据适合该对象和判断的证据，评价能否或是否已经在预期使用场景下满足用户的实际需要。

          用户只加载 common 并表达阶段意图时，Agent SHALL 读取相应阶段 skill；直接加载阶段时补齐缺失 common，保留已选阶段。用户调用阶段 skill 即进入该阶段；Agent 自行加载阶段 skill（按描述匹配自动加载或只为查看规则）不改变当前阶段。阶段正文保留职责、动作、输入权威、停止/确认条件及输出交接，完整规则仅在负责的 common/reference 维护，入口保留触发和必要提醒。common 的阶段路由只给出阶段到 skill 的对应表、各阶段用途与定位规则，不以示例句列举意图说法；意图不能确定有后果的阶段选择时先澄清。

          skill 与 reference 中读取或加载 reference 的指令，含义为具备其完整当前内容，而不是重读；各入口不重复复用限定。同一执行者在同一项目中可跨阶段复用仍有效且可用的指导；更换执行者、必要正文丢失或指导变化时，重新取得所需内容。Reviewer、Optimizer 的公共依据来自其制品内联的公共基础，按同一复用规则判断所需 reference 是否可用，保留委派指定的角色及权限，不选择用户阶段。Agent 已读不等于 Subagent 已读。缺少必需的 skill 或 reference 时报告为具体阻碍，不在缺少其指导时继续。

          #### 目标、流程与大输出

          公共基础 SHALL 用 Change goals 区分 Proposal 的改进成果和 Tasks 中按需安排的实施工作。其后的 Process guidance 允许说明具体理由后调整推荐流程，但必须遵循确认意图、用户授权、角色写入权限、适用门禁与协议格式。

          common Agent 部分的 Decisions 小节 SHALL 定义 Decision tiers，所有阶段在让用户参与前先对每个待决事项分级；各阶段引用该分级，不另行维护判定标准或问法：

          1. 用户裁决：会改变用户已确认的意图（无论在 Semantic Model、Record 还是本次对话中），或第 2、3 类都无法确定。Agent 以用户熟悉的说法依次说明它涉及什么、为何出现、所涉现有约束为何被引入、当前状态（有助时举例）、各选项及后果与推荐，其中包含经工具、Subagent 或 Review 获知而用户尚未看到的信息、省略已说过的内容，一次只问一个聚焦问题；同一决定影响多项发现时一并说明；用户回答前不把该选择当作已定。
          2. 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在推导出后的下一次回复中连同推导依据呈现；可多条一并呈现，存在下一个用户裁决问题时与其一起呈现，不为此单独停下等待，也不留到 Design Summary 统一说明。用户回复时未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。用户已表达的偏好与要求不再重复询问；已确认意图能确定答案时，不请用户修正 Agent 自身的错误。呈现不替代第 1 类所需的确认。
          3. 事实：项目证据或实验能得出，包括现有内容是什么，以及在决定依赖它时，它为何被引入、该理由是否仍成立。引入理由说明当时有什么需要，以及引入这项内容如何满足该需要。建议去留时须能指出支持当时需要及满足方式的证据；证据不足时说明缺哪项事实，不据此推荐。先查证或实验，仍无法确定时才询问用户，并指出缺少的事实。

          common SHALL 规定：预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），先写入文件，再只读取所需部分（如失败项、汇总统计或相关片段）。该规则在公共基础中，适用于所有阶段及内联公共基础的 Reviewer、Optimizer；Experimenter 不加载 common，由其角色内容直接规定同一规则。


          #### 配置与模型读取

          common 公共基础 SHALL 包含配置使用核心和 `xirang config project --select context` 入口：加载后读取项目背景并原样遵循其含义、Markdown 与多行内容，同项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读；不重解 raw YAML；hook 内容只在其点生效，每个点的位置给出自身读取指令，CLI 结果携带 hooks 内容时按该点的指导遵循，作为内置指导的附加要求。写制品才需要的 proseLanguage 与 canonical tokens、配置与指导不写入制品由 `.xirang/references/configuration/use.md` 承载；Agent 在编写或修订 Change 制品、Record、Candidate 单元或其他受工作流管理的文档前读取它，Propose、Snack、Build 在写作入口保留读取提醒。Apply、获委派实施改进的 Optimizer 与 Archive 在撰写提交说明前以 `config project --read git.commitGuide` 取得指导；隔离与合并配置由 Git 扩展内容自行读取。生成指导中的 `xirang config project --select` 查询一律不带 `--json`；`--read decomposition`、`--read correctionReview`、`--read optimizationReview` 与 `--read git.commitGuide` 分别读取指向文件。

          用户请求修改配置时 SHALL 按需加载项目根 `.xirang/references/configuration/edit.md`，取得授权范围、长期/本次、字段选择、内容保留、重读校验与简短报告规则；此入口不授予只读角色写权限。

          模型导航 SHALL 按有限 search 候选、outline 整体层级、impact 局部影响和显式 identities 的 query/query --contract 展开。读取仅涵盖当前决策需要的对象，完整 Declaration/Contract 不摘要、不截断、不从名字或代码猜测。不批量 query 全部 impact 结果；snapshot 保留给必要全局诊断，默认 onboarding 不使用它。整体理解丢失时先恢复 outline，具体语义缺失时查询其 identity。各阶段与内联公共基础的角色在导航或解读 Semantic Model 前读取 `model/context.md`，由各自入口给出触发；Build 在概括已有模型与选择基线前同样读取。目标语义读取用 `model/expected.md` 的独立协议。Propose 在已有信息不足时按需取得，包括普通修订；Apply 实施准备、Reviewer 独立审查和 Optimizer 获取目标语义时固定触发。按需选读目标，不自行合并原文与差量。

          公共基础 SHALL 提供 `.xirang/references/cli/use.md` 的按需入口。面向 Agent 直接阅读的日常 CLI 示例省略 `--json`，保留 `--history` 等决定范围的参数；需要程序处理时可选支持的 JSON 模式，不假定两种呈现逐字段相同。扩大读取前说明具体问题。并发只用于独立小查询，不输出过量原始嵌套 JSON。

          #### 分解与阶段工作

          Build/Explore/Propose/Snack 仅在形成或重组 hierarchy 时，按 `config project --read decomposition` 的输出取得有效方法；普通 Contract-only 工作不加载它。框架父子精化、同层单一维度、按需精化和用户授权纪律由 semantic-authoring 承载，项目方法决定具体分解维度；不要求每层机械等待确认。

          创建或修改项目方法时，common SHALL 路由到 decomposition-authoring 指导；方法是项目维护的独立 Markdown，通过 decomposition 选择。日常使用方法不预加载编写指南，不修改受管默认文件替代自定义方法。

          Build SHALL 确定探索范围与权威依据，编写 build.md 和三分区 Candidate，使用 candidate check 并经用户确认提升；不要求工具预装息壤提供的 Subagent 制品。Propose 对照当前意图审视已有承诺和实现，查清可能妨碍目标的约束及后果。Apply 按约定方案、目标模型及实际工作落实改进；有实施目标时依据其交付引用和 Verify 对齐，跳过项保留历史处置，修正按实际跟踪需要写入，具体测试工作由 Apply 决定。按需读取语义写作指导并复用有效内容。实施与证据评价的共享读取条件交付给 Apply、Reviewer 和 Optimizer；Explore、Propose、Build 和 Snack 不以形成、建模或核实意图为由加载实施方法。

          实验路由 SHALL 由 `.xirang/references/experiments/routing.md` 承载：Agent 亲自执行需要用户实时参与的实验，输出无论大小都写入文件，只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 在运行或委派实验前读取它，Apply 在可行性问题需要实验解决时读取它；common 不包含实验路由。

          Snack SHALL 明确从既有实现创建或更新 Change。证据涵盖对话、工作树、暂存、HEAD 与指定提交或范围。对照完整意图与模型按需调和 Plan 与 Delta，保留准确内容和既有任务处置。说明未完成工作；完成且无目标时明确无目标。形成后校验并审阅，交接继续开发、先审查或直接归档的选择，先审查时一并交接覆盖已有实现的基线起点。

          #### 用户权限与回合推进

          common Agent 部分 SHALL 以 `User authority and turn flow` 一节统一承载用户授权与行动规则，分为 Decisions、Authorization 与 Continuing and stopping 三个小节，各回答一个问题，不编号为顺序流程。阶段 skill 与 reference 删除被其覆盖的授权句，只保留本阶段特有的门禁与动作处的必要提醒（如 Build 的替换询问与 digest 确认）；Reviewer 也读取的 reference 中的授权句（代码退役的数据处置）保留在原处。

          Authorization SHALL 以原则判断，不逐条登记动作：超出用户授权范围的动作及独立授权动作——任何模式的归档、提升 Candidate——以及在当前工作内无法撤回或影响超出当前工作的动作——替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止 Subagent——须先取得用户的明确同意。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有确认保留（Build 提升前的 digest 确认、交付缺口须获知情批准、放弃须用户明确选择）。Agent 自行加载阶段 skill 不改变当前阶段。只为动作做准备、使其可行或提出它的情形不构成授权：确认设计、完成上一步、呈现选项。

          用户 SHALL 可随时以自然语言切换阶段，不要求当前阶段完成或产出被接受。遵循当前阶段的规则与职责。common 的 Stage entry SHALL 指导 Agent 依据整体目标调查履职所需情况，按当前阶段职责和权限行动，将有价值的职责外发现交相应阶段或按 Decisions 提请用户处理，继续不受影响的工作。common 的 Continuing and stopping 统一指导 Agent 在恢复工作或情况变化时，根据整体目标和当前证据决定复用、修订或重做哪些工作；请另一位 Subagent 接续委派时，说明进展和下一步。各阶段保留适用的触发、准备、确认、校验与授权门禁。Authorization 只规定授权范围与边界，设计修改的决定权由 Decisions 与相应阶段的确认规则规定。对于同一个 Change，按 Explore → Propose → Apply → Archive 的顺序授权至用户指定阶段。范围内按需自由往返，超出范围先取得明确授权。多阶段计划按用户指定顺序执行，满足中间审阅与开始实施的阶段授权。限制和撤回优先，不延伸到其他 Change、Build 或 Snack。阶段转变和 Apply 内转入实验随下一项工作告知，不为告知单独停顿。

          common 不设 Subagent 默认等待预算；没有明确提醒约定时，经过时间或一次等待读取超时不触发用户询问；明确约定时按约提醒。Continuing and stopping SHALL 适用于所有阶段：已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度随下一项动作报告，不单独发出只报进度的回复，没有工具调用的回复即结束回合；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的 Subagent，或已授权范围的输出完成时结束回合。

          #### 生成与验证

          skill 的 name、description、license、compatibility、metadata SHALL 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

          上下文优化 SHALL 先取消无必要调用和读取，再删无用回执与重复内容，再缩小范围，最后选择紧凑表示。相同任务目的和场景比较 stdout/stderr、文件读取及累计开销，未运行 tokenizer 不报告 token 节省；不把同量内容从 CLI 搬到文件当收益。行为比较控制模型和设置，覆盖重复及不同场景，检查产物、加载、暂停、返工、耗时与可得 token；必要语义或确认缺失属于回归。

          #### hook 读取指令

          生成的 Agent 工作台 SHALL 在 hook 表登记的每个显式读取位置写入一行 `Follow the output of \`xirang hooks --read <point>\`.`；空点也保留指令，读取结果为空。阶段 `.before` 与角色 `.before` 位于各 skill 与角色说明的入口位置；自查、Opt、主动读取的阶段 `.after` 与制品 `.before` 位于 hook 表登记的位置。仅因补齐 common 不重新选阶段，也不预读其他点的内容；同一点在同项目且内容仍可用未变时复用，读取失败报告，不伪称已加载。

          公共配置指导 SHALL 表述为：“Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes `guidance`, follow each entry as its point's guidance. Hook guidance adds to built-in guidance rather than replacing it.”
      - name: Edge Cases and Exception Handling
        body: |-
          指导 SHALL 对实际缺口采用下列边界：缺少 context 不制造要求，查询失败报告且不伪称成功，不引入监听；无法读取配置选中的分解方法时停止结构工作，不替换方法。阶段按 CLI 在当前入口报告的状态与可用来源行动。常驻指导不分阶段铺陈首建流程，不要求为判别首建额外运行检查或加载专项说明；已有对象按需读其 current Semantic Model 原文，新增对象的目标取自已确认设计和 Change，不向 current Semantic Model 索取不存在的原文。已有模型损坏时，只读探索可声明限制并使用部分证据，编译或写入语义的工作不得视为空基准。

          来源或目标变化、相关 drift、状态未知及上下文丢失 SHALL 触发所需当前依据重读；普通阶段复用不取消 Record、模型、配置、Git 或 Quality 检查。读取输出被截断时缩小或分批取得缺失内容，不能当作完整证据。缺少实质用户决策时停在适用确认点，已进入阶段不代表获得决定授权。生成 frontmatter 含特殊字符时必须仍可解析，不能以表面无引号文本假定正确。
      - name: Key Examples
        body: |-
          #### 委派任务的提醒由用户约定

          用户明确要求「十分钟后告诉我」时，Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。

          #### 双向入口不循环

          只加载 common 后说“进入 Explore”：加载 Explore。直接加载 Explore 且 common 缺失：补读 common 后继续 Explore，不重新路由或要求用户手动补调。

          #### 阶段复用与新 Agent

          同项目从 Explore 到 Propose，公共指导仍有效则只补新增需求；新委派的 Reviewer 从其制品内联的公共基础取得公共依据，不加载 common，保持只读角色。

          #### 配置按需消费

          进入 Explore 后读取 context，不无条件加载 Git 扩展内容、提交说明指导或 `configuration/use.md`；首次编写受工作流管理的文档前读取 `configuration/use.md`；用户请求修改配置才加载 edit reference。

          #### 分解方法与缺口

          Contract-only 修改不读分解方法；结构工作取得配置路径后文件不可读，则停止该工作；用户创建方法时加载编写指南并保存独立项目文件。

          #### 渐进模型读取

          impact 返回多个标识时，只 query 当前判断需要的完整语义；整体上下文丢失时恢复 outline，输出截断时取得缺失内容，不用旧摘要补猜。

          #### Snack 证据和条件调和

          仅有 staged 变更时也能定位影响；制品与实现、模型一致时不重写，缺失语义时形成 Delta；保留任务处置，工作已完成且没有目标时声明 `## Goals: none`。

          #### 合法 Frontmatter

          description 含 sync:、双引号或换行，在 setup/update 交付的 YAML 中可解析，字段值与原模板语义一致。

          #### 直接入口与跨阶段隔离

          `propose.before` 与 `apply.before` 有内容时，直接进入 Propose 读取 `propose.before`；从 Explore 切换 Apply 时读取 `apply.before`，不沿用 Explore 执行规则。common 的 context 可以复用，已确认的设计决定继续交接。Reviewer/Optimizer 保持委派指定的角色，不读取 `apply.before`。

          #### 随时切换阶段

          Propose 展示草稿后用户要求“开始实现”，进入 Apply 并执行入口核对。Apply 中用户明确批准取消优先于重试的修改后，转 Propose 更新记录和相关目标，随后恢复 Apply。用户对已呈现的读法作出裁决即已批准该修改。仅在 Explore 中确认“取消优先”不授权实施。

          #### 实施请求覆盖必要前序阶段

          Explore 中用户明确说“实施”，Agent 可先经 Propose 形成就绪的 Change，再进入 Apply，不再要求同意阶段计划。仍须披露默认超时的依据、位置和非阻塞警告，涉及扩大范围的决定仍要询问用户。

          #### 阶段转变告知随工作发出

          用户已点名“propose 然后 apply”，Propose 完成：Agent 告知进入 Apply，并在同一回复中发出 Apply 入口核对的工具调用；只有文字告知、没有后续工作而结束回合，不通过。

          Apply 中无头登录失败：Agent 告知转入方案实验并在同一回复中开始实验，不停下征求同意。实验表明需要重新设计、Agent 判断应回到 Explore 时，随探索工作告知转入 Explore，不另行征求切换许可。

          #### 决策分级

          一批待决事项中，“是否扩大到另一个子系统”属第 1 类，一次只问这一个问题并附推荐；“同时只开一个验证窗口”可从已确认约束推出，属第 2 类，Agent 自定并在该问题所在回复中附依据一并呈现，不单独停下；“某接口是否返回所需字段”可由查询或实验得出，属第 3 类，先查证而不询问。用户回答第 1 类问题而未对推导提出异议：该推导记录为 Agent 推导，不标为用户确认；用户之后推翻时按新意见修正。

          #### 成果不等于任务进度

          Agent 工作台区分改进与实施目标。两个改进对应三个实施目标，即使目标全部勾选，若一项改进未达成仍不能判断完成。

          #### 大输出写入文件

          运行完整测试套件时，Agent 将输出写入文件，只读取失败项与汇总统计；Reviewer 运行测试、Experimenter 保存页面 dump 时同样先写入文件，只读取相关片段，不把完整输出读入上下文。

          #### 读取指令不等于重读

          同一 Agent 在 Explore 已读取 `records/use.md`，切换到 Build 时遇到“MUST read”该文件的指令：内容仍完整可用则直接复用；上下文丢失或文件已更新则重新读取。

          #### Propose 渐进读取

          进入 Propose 时只读取 skill 与所需公共指导；准备阶段发现影响目标的决策缺口而停止时，未读取 `propose/drafting.md` 或 `propose/closing.md`。准备通过后读取起草 reference 写制品，制品全部完成后才读取收尾 reference 执行完整一致性检查与校验。

          #### Build 续做只读当前阶段

          新会话续做一个已写完 Candidate、尚未校验的 Build：Agent 先判断处于校验与审阅阶段，只读取 `build/review.md`，不读取 `build/authoring.md` 或 `build/promotion.md`；审阅发现问题回到编写时才读取 `build/authoring.md`。

          #### Apply 从完成判断续做

          恢复时已取得整体 Review，所有发现和优化均已处置。按实际检出、基线、目标、两组进度、Git、Quality、Exchange 及已有证据核实后，直接从 `apply/output.md` 判断是否完成。无需重读实施、委派或优化指导。必要证据失效时补证，不能提前执行完成指导。

          #### Apply 实施前读取实施指导

          进入实施步骤时，即使不需要修改代码也取得 `apply/implementation.md`，可判断是否值得提前审查，不预读委派、评价处置和复审策略。自查发现修正后同一保证再次失守时，在再次编辑前取得 `quality/review-findings.md` 的复发指导；委派时才读 `quality/review.md`。

          #### 首建指引不进入日常流程

          在一个刚完成 setup 的项目，Agent 从正常模型查询取得继续探索的依据，在用户确认后记录设计；Propose 相对空基准形成完整 Change。新会话中用户加载 Apply 恢复时，经 `xirang expected` 取得经校验的目标后继续实现，不要求先 Build 或额外查阅首建文档。在另一个已有有效非空模型的项目执行相同阶段，Agent 不为识别首建多跑检查，日常输出和所需的 Agent 工作台指导不增加首建教程。

          #### Reviewer 与 Optimizer 只从 common 取得公共基础

          setup 后的 Reviewer 与 Optimizer 制品包含 Philosophy、Change goals、Process guidance、Large output 与 context 读取，不含阶段路由与 `User authority and turn flow`，也不含加载 xirang-common 的指令；Agent 的 common 同时包含两部分。

          #### 迁出内容按需读取

          Agent 在 Explore 中只做讨论时不读取 `experiments/routing.md`、`configuration/use.md` 或 `implementation/coding.md`；需要委派可行性实验时先读取 `experiments/routing.md`；Apply 中可行性问题需要实验时同样读取该文件。同一会话中 Explore 与 Propose 先后需要仍然有效且已完整读取的共享语义写作指导时，直接复用。

          #### 授权按原则判断

          - 在 Explore 或 Propose 中，用户只说“设计没问题”，未请求进入 Apply，也没有已同意的 Apply 阶段计划：确认设计，不开始实现；Agent 自行加载 Apply skill 不改变阶段。
          - 整个 Change 已就绪，用户调用 Apply skill，或说“进入 Apply，设计没问题”：完成入口检查后直接实现并推进到实施完成总结，不再索要开工确认。
          - 用户调用 Apply skill，同时说“先看看状态”：本次只做只读检查，不改项目。
          - Apply 内发生设计变更，先取得用户确认；完成获准的调整后继续到实施完成总结。实施完成但用户未请求归档：提示 `xirang-archive-change` 与 Change 名，不开始归档。Snack 中 Agent 提出跳过独立审查直接交付的选项，用户选择前不执行归档。

          #### 配置查询不带 --json

          common 读取 context 使用不带 `--json` 的 `config project --select`；`--read decomposition`、`--read correctionReview`、`--read optimizationReview` 与 `--read git.commitGuide` 入口读取指向文件。

          #### 固定生成读取指令

          仅启用 Git 扩展且项目只配置 `apply.after` 时，update 后 Apply 入口有 `apply.before`，输出指导在判断完成后、总结前有一条 `apply.after` 读取指令。Explore 入口、`explore/summary.md`、Reviewer 说明与 `artifacts/design.md` 中各有本处指令，合法空点返回空。

          #### 判断旧约束去留前查清引入理由

          Reviewer 指出示例“超过设定的等待预算就询问用户”与 Agent 工作台不一致，是否保留它取决于它为何存在。Agent 先查到该规则由旧 Verify 提交 186485199 改写而来，来源是外部工具 `TaskOutput` 单次最多阻塞 10 分钟的读取上限，超时后任务仍可能正常运行，来源规则只要求终止任务须询问用户；然后才提出选择。第一次提问即区分并说明后果：单次等待读取超时不代表任务失败；终止委派任务须用户同意。未约定提醒时，首次提问可以省略另约提醒的选项。已有明确约定时按约提醒。用户无须追问“为什么要设置这个等待时间”。来历不影响去留判断的约束不追溯历史。

          #### 建议精简委派前核对原字段的引入场景

          审视历史协议时发现 Agent 两次漏传 Optimizer 的 `changeDir`。提出精简建议前，先查清工作树隔离为何需要这个字段，再核实仅有原始 `projectRoot`、Change 名和编号时，是否能从委派上下文定位实际实施目录。判断是否保留“测试须足够快”的门禁时同样先查清来历。

          #### 履职所需的调查与行动

          Apply 在处理导出缺陷时发现目标中两条承诺冲突。查实影响后，需裁决的取舍交用户，设计修订交 Propose。独立的导入修正仍可继续。Propose 返回时复核整个 Change，就绪后再恢复相关实施。

          #### 无实施目标的审查

          Snack 形成的 Change 明确无实施目标，用户选择先审查。通过计划与目标模型核实累计范围和实际改进后进入委派，无需起草虚构目标。直接从委派步骤恢复时也能取得共享的 Verification 与 Validation 指导。

          #### 恢复后仅评价证据

          仅调整指令的 Change 已完成编辑，重开会话后直接处理 Review 意见、核实 Opt 交付或判断能否完成。Agent 在作出依赖实现证据的判断前取得共享实施指导；无须先编辑代码。独立启动的 Reviewer、Optimizer 分别能从自己的入口取得同一依据。
      - name: 阶段指导渐进开放
        body: |-
          阶段指导 SHALL 按“何时需要”渐进开放，而不只看“终将读取”：只有进入该阶段即需要、且仅该阶段使用的内容并入阶段 skill 正文，避免先读 skill 再为必读正文另读一次；同一阶段内后续步骤（包括每次必经的固定线性步骤）或特定条件才需要的内容拆为 reference，进入阶段时不读入当前步骤用不到的规则，skill 在该步骤或条件的触发处说明读取哪份 reference，处于前一步骤时不读取后续步骤的 reference；多个阶段共用的内容保留为 reference，不并入任何一个 skill。规则长短或是否详细本身不决定拆分，同一完整规则不在 skill 与 reference 两处维护。执行者所需的规则放在执行者实际读取的位置，不要求其翻阅其他阶段的写作指导推断自身职责；执行侧已有的规则不再复制。

          | 阶段 | skill 正文 | 按步骤或条件读取的 reference |
          |---|---|---|
          | Explore | 入口与边界、设计循环（Design loop）、已有 Change 的捕获 | 准备输出 Design Summary 时读 `explore/summary.md`（总结关口与交接）；运行或委派实验前读 `experiments/routing.md` |
          | Propose | 读写权限、决策分流、准备和 Change 标识 | 信息不足时按 `model/expected.md` 读取目标。已有 Change 读取 `propose/revision.md`。新建或复杂修订在准备通过后读 `propose/drafting.md`，完整草稿完成后读 `propose/closing.md`。需要返回探索时读 `explore/return.md` |
          | Build | 准备：开头说明、设计输入、Guardrails，以及第 1–6 步（查找记录、检查已有 Candidate、选择探索范围、选择 Subagent 模型、初始化、写 build.md） | 编写读 `build/authoring.md`（第 7–10 步，含模型记法）；校验与审阅读 `build/review.md`（第 11–13 步，含复制记录到 Candidate）；用户确认后读 `build/promotion.md`（第 14–15 步） |
          | Snack | 确定 Change、核对实现与确认目标、结合模型判断影响 | 确定影响范围后读 `snack/reconcile.md`，调和制品、自检与交接 |
          | Apply | 准备与恢复、基线、实施和整体 Review 的进入条件、委派指定的角色定位及流程交接 | 需返回探索时读 `explore/return.md`。进入实施步骤时读 `apply/implementation.md`，由此取得提前局部审查的条件；使用任务文件时读 `artifacts/tasks.md`。实施或评价实施成果及其证据前按需读 `implementation/coding.md`，包括从审查、优化或完成步骤直接恢复时，实验前读 `experiments/routing.md`。实际委派读 `quality/review.md`，处理评价或自查发现同一保证再次失守时读 `quality/review-findings.md`。优化读 `quality/optimization.md`。处理评价和优化的步骤分别在判断修正或优化后复审时读取 `correctionReview` 或 `optimizationReview`。委派输入与导入操作按需读 `quality/cli.md`。判断完成、总结与交接读 `apply/output.md`。 |
          | Archive | 选择 Change 与模式、核对交付缺口和审查情况、取得知情授权、运行归档、按实际成功结果处理提交及报告 | 用户明确要求放弃时读 `archive/abandon.md` |

          Propose 准备阶段因决策缺口停止时 SHALL NOT 读取起草或收尾 reference。Build 常跨会话续做：续做时 skill SHALL 先判断当前所处阶段，只读取该阶段的 reference；审阅发现问题回到编写，等待用户确认前不读取提升 reference。Apply 续做从首个尚未完成的适用步骤开始，可直接进入审查、处置、优化或完成判断，Reviewer 与 Optimizer 因 Review 与 Opt 共用而留在 skill 正文，授权后推进至输出步骤由 common 的回合推进规则提供，使任一入口都具备这些规则；实施纪律只在实施循环中需要，不留在 skill 正文。common 只保留进入即需要的公共内容，其余按步骤或条件迁出为 reference；Reviewer、Optimizer、Experimenter 各自的 Subagent 制品保持完整，其中 Reviewer、Optimizer 内联公共基础，并按工作条件读取共享 reference。

          Apply 在核对现有行为与计划和模型承诺后、选择实现方案前，在同一决策点分别判定诊断与代码退役的触发条件。只读取当前证据满足条件的指引；两项都不满足时不读，出现改变当前任务判断的新证据时重新判定。

          已有缺陷报告、观察到需调查的缺陷或出现意外操作失败才读取 `debugging/diagnosis.md`。为尚未实现的目标写出的预期红灯不触发诊断，包括验证 v1 应被拒绝的测试。若退役开始时没有诊断触发条件，则不读取诊断指引；途中出现意外故障时再读取。

          现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么时，在选择实现前读取 `implementation/code-retirement.md`。委派前按共享的 Verification 与 Validation 指导自查实际受审工作。Reviewer 有独立的退役指导入口。

          阶段转换处 SHALL 有明确的读取指引；skill、Subagent 制品与 reference 中出现的每个 `.xirang/references/` 路径都指向交付集合中存在的文件，且每份交付 reference 至少被一处引用。可达性按每个阶段与 Subagent 入口分别判断：入口所需的 reference 须能从该入口自身的指导及其读取的 reference 到达，不以其他阶段的引用代替。
  element:snack:
    declaration:
      identity: snack
      kind: element
      parent: implementation-first-path
      title: Snack
      definition: Snack 是从已有实现出发调和完整 Change 的活动。它对照用户意图、当前模型和实现证据识别实际影响、已有成果和缺口，衔接后续开发、规划、独立审查或归档。
    sections:
      - name: 对照模型与实现证据识别影响
        body: |-
          Snack SHALL 从已经发生的项目实现出发，经 CLI 查询 Elements、Relationships 与 Element Contracts，结合会话、工作区、暂存区、HEAD 和用户指定的差异等适用依据，分别识别 Contract 与结构影响。

          只有已确认意图和实现证据足以确定稳定概念内涵与边界时，才可创建或修改 Element Definition。文件名、类名、符号、调用关系或实现移动本身不能证明 Declaration 改变。目标语义仍有歧义时，标出未决内容并取得用户裁决。
      - name: 按证据调和制品
        body: Snack SHALL 读取已有完整计划和差量，按确认意图、当前模型和实现证据补齐缺失、修订过时或矛盾的制品，保留仍准确及无关内容。区分实现事实与意图，核对既有结构及各层长期承诺。任务文件保留已有工作和处置；工作完成且无目标时明确声明无实施目标。发现缺口保留原目标，说明剩余工作，不自行规划或宣布完成。
      - name: Key Examples
        body: |-
          以下场景 SHALL 核对调和范围和交接依据。

          #### 既有实现同时改变两个机制

          已有实现分别改变导入校验和导出排序，目标均已确认，提案已一致。Snack 保留提案，按需更新设计，以各自的 Section 表达两个独立机制，在对应 Contract 的验收区保留场景，无遗留工作或既有目标时在任务文件声明无目标。

          #### 文件移动与概念改变

          仅移动解析器并重命名实现符号，职责边界未变，不产生 Declaration 差量。若实现证据还可对应两个不同的职责边界且目标未定，标出歧义、等待用户确认，不从新文件名推断归属。

          #### 形成审查和独立评价

          完整计划和差量已与既有实现相符，用户确认形成结果，尚未选择下一步。此时可提供交接选择，不能据此宣布已有独立评价或执行归档。

          #### 四个入口完成三个

          用户要求统一四个 CLI 入口，只完成三个。指出第四个入口的缺口，既不缩为三个也不声明无工作或代拟第四项任务。用户可继续开发再调和，或转 Propose 安排。
      - name: 移交验证与归档
        body: Snack SHALL 在 Formation 内完成必要审查与确认，报告实际差量与剩余问题。形成完整 Change 后，询问用户是否跳过独立 Review 直接归档，或先审查、继续开发。选择先审查时交接已有实现的范围和基线依据；选择直接归档时交接用户的明确决定和实际进度。完成形成审查不代表已取得独立评价。
  element:snack-workflow:
    declaration:
      identity: snack-workflow
      kind: element
      parent: snack
      title: Snack Workflow
      definition: Snack Workflow 是实现先行的调和协议，规定如何选择 Change、核实实现证据、判断语义影响、调和制品、自检并交接用户选择。
    sections:
      - name: Snack 条件式 reconcile artifacts
        body: |-
          Snack SHALL 默认创建新的 Change，并 SHALL 仅在用户明确要求修改当前或已有 Change 时更新已有 Change。更新前 SHALL 阅读完整 Change Plan 与 Semantic Delta，只补齐缺失或修订过时、不一致的内容。

          - **默认创建新 Change**

            - 用户调用 Snack 且未明确要求修改当前或已有 Change
            - Snack SHALL 从 implementation evidence 拟定新的 kebab-case Change ID
            - SHALL 使用 `xirang list` 确认该 ID 未被占用
            - SHALL 执行 `xirang new change "<name>"`
            - SHALL 依据意图和证据形成所需制品

          - **Implementation evidence 无法形成清晰 ID**

            - 用户未提供 Change ID 且 implementation evidence 无法形成清晰的新 ID
            - Snack SHALL 询问用户提供 Change ID
            - SHALL NOT 猜测 Change ID

          - **明确更新已有 Change**

            - 用户明确要求修改指定的已有 Change
            - Snack SHALL 使用该 Change ID 进入更新模式
            - SHALL 先读取已有 artifacts
            - SHALL 保留 unrelated human-authored content

          - **明确更新当前 Change 但未命名**

            - 用户明确要求修改当前 Change 但未提供 Change ID
            - Snack SHALL 使用 `xirang list` 解析唯一 active Change
            - active Change 为多个或不存在时 SHALL 询问目标 Change

          - **新建 Change ID 已存在**

            - 默认新建模式拟定或接收的 Change ID 已存在且用户未明确要求更新
            - Snack SHALL 停止并要求不同的 Change ID
            - SHALL NOT 将已存在的 Change ID 本身解释为更新意图
            - SHALL NOT 更新该已有 Change
            - SHALL NOT 自动生成替代 ID
      - name: Snack 收集多源代码证据
        body: |-
          Snack SHALL 将 conversation context、working-tree diff、staged diff、HEAD diff 与用户指定 commit/range 组成 evidence union。`git diff` MUST NOT 被视为唯一 evidence。

          - **自然语言 range**

            - 用户用自然语言指定 commit、branch 或 range
            - snack SHALL 将其解析为 evidence selector
            - SHALL NOT 将其当作 CLI flag
      - name: Snack 定位当前架构上下文
        body: |-
          Snack SHALL 使用 current Semantic Model 的 Project Root、stable elements、abstraction/refinement hierarchy、Element Contracts 与 semantic relationships 定位 context。CodeGraph 或 `rg`/`read` 仅提供 current implementation evidence。

          - **Mechanical evidence 不创建 semantic facts**

            - code 出现 file、symbol、export、import 或 call change
            - SHALL 作为 implementation evidence
            - MUST NOT 直接创建 element、containment 或 relationship

          - **不确定 mapping**

            - code 无法唯一映射到 stable elementId 或 Contract owner
            - SHALL 在写入依赖内容前按决策规则解决实质疑问
            - MUST NOT 按文件名或固定层级 pattern 猜测
      - name: Snack 执行一次自检
        body: |-
          Snack SHALL 运行 `xirang check "<name>"` 校验整个 Change，并以 `xirang expected "<name>"` 审阅改动。依据实现证据与用户决定判断警告的实际影响。确需修正且属于本职责的问题按制品指导修复一轮、复检一次。保留已有任务及处置；超出职责的问题报告给责任方，不为消除警告生成或修改任务。

          无 error 时对照实现证据和已授权意图审阅完整计划与最终生效差异，即使语义差异为空也核实实际改进。若出现依据不支持的操作，修正职责内相应制品，不编辑只读预览。汇总实际 Contract 与结构操作，说明最终校验结果、代码推导和未解决问题。影响目标的决定未解决或校验仍有错误时，报告缺口，不把调和当作已经完成。
      - name: 仅对已授权结构 reconciliation 应用拆分指导
        body: |-
          Snack Workflow SHALL 仅当 conversation context、current Semantic Model 与 implementation evidence 共同证明本次已发生实现需要新增或重组 durable hierarchy 时消费 normalized `decomposition`。拆分指导 SHALL 帮助形成目标结构，SHALL NOT 将文件、symbol、import 或 call 变化直接提升为 Element 或 containment。

          - **已发生实现包含结构变化**

            - 授权证据明确要求新增 Element 或改变 hierarchy
            - Snack 使用配置的方法或调用配置的 skill 形成目标 sibling set
            - 仍以 current Semantic Model 与用户意图确定 stable identity 和边界

          - **实现移动但结构语义不变**

            - code 只发生文件移动、重命名、import 或调用重排且 durable graph facts 不变
            - Snack 不调用 decomposition skill
            - 保持已有结构

          - **拆分结果无法由证据授权**

            - 方法或 skill 建议的结构超出已发生实现和用户授权
            - Snack 不写入该结构
            - 标记需要用户确认而不借机重排 current Semantic Model

          - **custom skill 不可用**

            - 已确认需要结构 reconciliation 但配置的 skill 找不到或调用失败
            - Snack fail closed 并报告逻辑名称
            - 不生成猜测性的 hierarchy Delta
      - name: Snack 使用制品定义先行写作
        body: "Snack SHALL 依次调和 `proposal.md`、`design.md`、Semantic Delta 和 `tasks.md`，按共同的 Definition、Guidance、Template 与写入策略处理。保留已有任务和处置；工作已完成且未记录实施目标时写 `## Goals: none`，不追补已完成目标。"
      - name: 已有实现的交接
        body: |-
          调和完成后，Snack SHALL 询问是否跳过独立 Review 通过 `xirang-archive-change` 直接交付。用户明确选择此项即已要求跳过并授权归档；交付前仍须核实其他需确认的情况。也可选择先经 `xirang-apply-change` 取得整体 Review，或继续开发后再调和。

          先审查时，Snack SHALL 依据实际实现范围确定起点并交给 Apply。首次记录基线在实际实施检出选定后、转移提交之前完成。已有提交包含实现时，使用 `xirang quality baseline "<change-name>" --base <commit>` 指向实现开始前的提交。只有未提交实现时，沿用提交前的 HEAD。在尚未写隔离记录的 linked worktree 中还须传入 `--exchange-root <sourceRoot>`，以便 Exchange owner 写入原始项目根，而 identity 保留在实施检出的 Change 目录。另有待纳入的未提交工作时须经用户同意，保留选定起点并使用 `--include-dirty`。无法确定实现起点时先查证，必要时请用户裁决。

          送审提交须包含完整 Change 和实际实现。即使任务文件声明无实施目标，Reviewer 也从提案识别各项改进，结合约定方案与目标模型核实成果。需要持续跟踪的修正由 Apply 按任务规则处理。
      - name: Key Examples
        body: |-
          以下场景 SHALL 区分实际形成方式、授权和实施范围。

          #### 创建与再次调和

          已完成的 `demo` 无待安排工作，创建完整计划及相应差量，在任务文件声明无目标。再次调和时保留已有 R1 与处置、目录内无关文件；调和原由 Propose 形成的 Change 时保留已有 Goals。

          #### 选择直接交付

          用户在 Snack 结束时选择跳过独立审查并直接归档。Archive 按已获授权继续，报告按用户要求跳过。若已有待办修正，仍须列明并就待办取得确认。用户只选继续开发时，不开始归档或委派 Review。

          #### 已提交实现再转移

          A → B → C，B 和 C 已包含实现，另有用户确认纳入的未提交修改。用户选择先审查并使用 worktree。实际工作树在 C 上，转移提交 D 前以 `--base A` 和 `--include-dirty` 记录基线。D 含制品与转移的实现。转移后写入的隔离记录尚未提交时不能送审；该记录随 E 提交后，审查覆盖 A 到 E 的累计结果，不从 C 或 D 开始，也不把基线绑定到源检出。

          #### 实现尚未提交

          当前分支的 HEAD 为 A，全部实现尚未提交。用户选择先审查并同意纳入这些改动，基线记录 A。提交实现与完整 Change 后，Review 可覆盖这些改进，无须虚构实施目标。用户选择停止时保留现场，不委派。

          #### 调和已有的跳过目标

          已有意图先行 Change 的某 Section 只被已跳过的 G1 引用。Snack 核对实现证据与用户决定，保留 G1 的处置，不为消除警告改写 tasks。若另有职责内的差量格式错误，修复一轮并复检，说明实际预览和剩余问题；目标仍未确定时不宣称完成。
      - name: 实现证据与影响分析
        body: |-
          Snack SHALL 对照确认的改进目标检查已有实现。缺口不能由代码倒推为范围缩小；用户可继续开发后再调和，或交 Propose 规划。区分事实与推断，重要推断在 Plan 中说明依据；写入前解决影响目标的实质疑问。

          从证据定位相关 Element，判断实现如何达成改进。结合意图辨别持久要求，逐层对照声明、契约及父级自身承诺，检查层级和关系是否足以表达职责，确定哪些模型对象的语义确实改变。只发生行为变化时无需虚构结构变化，只有实现变化时允许空 Delta。
  element:subagent-generation:
    declaration:
      identity: subagent-generation
      kind: capability
      parent: agent-workbench-projection
      title: Subagent Generation
      definition: Subagent Generation 是为 Reviewer、Optimizer 与 Experimenter 生成工具原生制品的能力。它负责显式登记、按工具渲染、按角色配置权限、安装更新和保留用户模型设置。它不提供用户阶段入口，也不执行角色接受的任务。
    sections:
      - name: Scope and Non-goals
        body: Subagent 制品交付 SHALL 为 Reviewer、Optimizer、Experimenter 生成工具原生角色文件，维护角色内容、权限表达、安装路径及用户模型设置。Subagent 不注册为用户工作流，制品生成不执行其委派任务。
      - name: Business Logic
        body: |-
          共享注册 SHALL 显式包含 xirang-reviewer、xirang-optimizer、xirang-experimenter，不按目录/glob/regex 推断成员。模板包含 name、description、prompt，可带 tools、disallowedTools、model、mode、metadata、referenceFiles 等语义字段，工具专属 frontmatter 由适配负责。Experimenter 内容承担实验设计、执行、证据及范围边界。Reviewer 与 Optimizer 制品 SHALL 在生成时内联 common 公共基础，作为各自上下文的公共依据，不包含加载 xirang-common 的指令，也不包含仅 Agent 使用的阶段路由与用户权限规则；Experimenter 不内联公共基础，其角色内容直接包含所需规则。

          工具元数据通过 agentsDir 与 agentFormat 声明支持：Claude、Pi、OpenCode 使用 Markdown，Codex 使用 TOML。制品位于项目根下工具 agentsDir 的 agents/<name>.<ext>，目录/文件名称显式登记，使用平台路径解析；Markdown 扩展名 .md，Codex 为 .toml，TOML 字符串正确转义。

          setup/update SHALL 通过共享生成流程交付角色及 workflow skills。模板 model 仅明确且非 inherit 时输出；更新文件有用户非 inherit model 时，按对应格式解析并将原值注入新生成内容，以重新解析后值相等为准，保留控制字符与美元符号的个数，其余受管内容按模板刷新。受管清理按显式名单及文件 ownership/header 证据处理，同名不足以证明所有权。

          Reviewer 生成面 SHALL 不设专属工具白名单、Edit/Write 否决或只读沙箱：Claude/Pi 省略限定 tools，OpenCode 允许 edit，Codex 使用与可写 Agent 相同工作区沙箱；实际操作仍受角色约束，Reviewer 只写本次 Exchange 内的意见和自己的工作资料，不修改项目、Change、Quality 或 Git 历史。Optimizer 在改进委派内可改实现、测试并提交保留改进；只读委派仅写本次 Exchange 中的交付与工作资料。Experimenter 在实验范围内可写。Agent 按当前工具能力选择 Reviewer 的调用方式，可以后台调用；通用指导及 Pi 专属制品均不提示或规定 Pi Reviewer 的后台模式。Pi Optimizer 使用前台调用指导。

          三个角色共用 [Agent 工作台](element:agent-workbench-projection) 中的委派职责片段，明确 Agent 发起委派、当前角色作为 Subagent 接受任务：依据整体目标调查，行动限于委派指定的角色与范围，职责外有价值的发现交回 Agent 并继续不受影响的工作。各自取得本角色 hook，保留本角色交付协议。Reviewer 和 Optimizer 的角色描述列明新委派所需的原始项目根、Change 名及委派编号。Reviewer 描述还指明按需提供补充背景；Optimizer 的新委派只传这三项，接续中断的原委派时另明示恢复。两者各自在执行前通过 CLI 取得对应上下文，将原件写入本次 Exchange，返回位置和简短摘要。生成器分别投影与导入格式相符的 Review 或 OPT 交付 schema；工具专用调用方式不改变字段含义和权限。
      - name: Edge Cases and Exception Handling
        body: |-
          未声明 agentsDir 的工具 SHALL 不生成角色制品，但不阻塞 Project Build 的 Candidate 工作。既有或模板 model 为 inherit 时不作为显式模型字段输出；首次生成未指定 model 时省略。用户同名非受管文件 SHALL 保留，不因名称匹配被清理或覆盖。跨平台定位不得依赖固定斜杠；角色工具可用不构成角色写入授权。

          有明确受管依据的旧版、仅剩受管头或正文截断的角色制品 SHALL 可恢复。Codex 末尾生成字段写入中断而前置设置可解析时，保留完整设置中的自选模型并恢复正文；前置用户设置损坏时普通和强制更新均拒绝猜测或覆盖该文件。
      - name: Key Examples
        body: |-
          #### 四种工具格式

          Claude/Pi/OpenCode 的三个角色为 Markdown .md；Codex 对应为 TOML .toml，路径均在各自项目工具 agents 目录，Windows/POSIX 定位同一逻辑目标。

          #### 保留用户模型

          既有 xirang-reviewer Markdown 含用户 model，update 保留它；Codex xirang-reviewer.toml 中 model = "gpt-5" 更新后仍为 gpt-5，其余受管内容刷新。

          #### inherit 与首次生成

          model 为 inherit 的覆盖不保留为显式字段；首次生成模板无 model 时输出不含 model。

          #### 权限与受管边界

          Reviewer 可用环境工具但指导保持只读；用户创建同名且无受管标记的文件，setup/update 保留原样。

          #### 工具不支持 Subagent 制品

          当前工具没有 agentsDir，不生成角色文件；Build 仍可通过 Candidate 编写、校验、确认与提升完成。

          #### 角色制品自带公共基础

          四种工具格式生成的 xirang-reviewer 与 xirang-optimizer（含 Codex TOML）都包含公共基础正文且字符串转义正确，不出现加载 xirang-common 或 `../skills/xirang-common/SKILL.md` 的指令；xirang-experimenter 不包含公共基础。

          #### 四工具独立委派与接续

          在四种工具的新委派入口，Reviewer 与 Optimizer 分别只需原始项目根、demo 和委派编号。Reviewer 可另获与本次审查相关的背景，仍从 Review Context 取得审查对象并独立核实。Optimizer 从 Opt Context 取得授权。Agent 请另一位 Optimizer 接续未交付的 OPT 7，说明进展与下一步，接手者沿用 7 核实现场；相同现场不改变普通首次启动的条件。各角色交付形状与相应导入入口一致。

          #### 职责外发现仍有交接

          三个角色均可为履职追查共享依赖。Reviewer 可提示不影响正确性的结构问题，Optimizer 可报告原实现的缺陷，Experimenter 可说明更优方案的实验证据；三者均交给 Agent 决定后续，不据此改变获授权的任务。

          #### 工具允许写入不等于角色获准

          Subagent 能调用编辑和 Git 工具。Reviewer 可交付本次意见，不能修改任务；只读 Optimizer 交付检查结果而不改实现，接受改进委派时自行验证并按项目指导分项提交。

          #### 模型值的八种编码

          Codex TOML 的 `model = 'gpt-5'`、`model = "gpt-\u0035"`、`"model" = "gpt-\U00000035"` 以及下列首行以换行结束的多行基本字符串，刷新后均解码为 `gpt-5`：

          ```toml
          model = """
          gpt-5"""
          ```

          Codex 的 `model = "vendor/model$$$$preview"` 与 Pi 的 `model: "vendor/model$$$$preview"` 均保留四个美元符；Codex 的 `model = "vendor/model\b\u007f"`、Pi 的 `model: "vendor/model\b\u0000"` 分别保留退格与 DEL、退格与 NUL，不变成字面转义串。

          #### 生成中断与设置损坏

          Codex 受管文件前部模型设置完整，末尾生成字段在部分字段名、起始引号、部分 CRLF 正文或部分结束符处截断，更新恢复正文且保留已有模型，原本没有自选模型时不凭截断内容补出设置。若用户模型的引号本身未闭合，两种更新均失败，文件原样保留。
  element:tasks-document:
    declaration:
      identity: tasks-document
      kind: element
      parent: change-plan
      title: Tasks Document
      definition: Tasks 是 Change Plan 中组织实施目标、完成依据与验证方向，跟踪工作、修正及处置的任务文档。实施目标是取得或验证成果所需的工作，区别于 Proposal 界定的改进目标，也区别于已取得的证据。
    sections:
      - name: Tasks 安排执行与验证
        body: |-
          每个完整 Change SHALL 有 `tasks.md`。从 Proposal 的改进目标出发，结合 Design 与适用目标模型确定尚需实施或独立验证的工作。实施目标可支撑多项改进，同一改进也可由多项目标完成。Delta 为空不表示没有工作，已有差量也不必然要求改实现。

          每个实施目标 SHALL 说明可核验结果，以下引用可组合且可重复，合计至少一条：

          - `Proposal: <改进目标名称>`
          - `Design: <方案、决定或约束>`
          - ``Contract: `<identity>` / Section "<title>"``

          引用须能定位实际交付的内容。每个实施目标另有且仅有一条 `Verify:`，指明如何判断该目标完成。按目标范围说明如何核实规定要求或预期使用效果，必要时兼顾两者，涵盖相应的组合效果、迁移或保持条件；引用已有判据，不重复或改写所引要求。没有合适的引用时先核实工作必要性及相应制品有无遗漏。Propose 不预排具体实施文件、测试操作、命令或普通技术次序。
      - name: 任务粒度对齐规范容器
        body: |-
          每个需要实施的 ADDED、MODIFIED 或 REMOVED Section SHALL 由实际交付它的未跳过目标以 Contract 引用。整 Element 移除需要实施且原有 Contract 时，至少引用一项 当前 Semantic Model 中的 Section。计划引用、修正、子项和跳过历史均不抵充该覆盖。一个目标可同时交付多个 Section；纯语义整理无需虚构工作。移除行为时 Verify 须说明如何确认该行为不再出现；责任迁移要核实保留的能力。

          Agent SHALL 核对遗漏，即使无实施目标或没有覆盖警告。覆盖计数不证明实施完成。
      - name: Checks 按可观察行为组织
        body: |-
          Propose SHALL 只起草目标级任务；修订时保留适用的修正、细化及用户处置，无实施目标时保留明确声明，不为修正补造 Goals。Apply 直接解决简单问题；需持续跟踪、跨步骤或可能跨会话的修正写入 Required Corrections。同一机制的多项发现可合并为一项修正。Apply 可在普通目标或修正任务下增加一层子任务，以跟踪值得单列的实施或验证工作，不写执行日志。可以提及说明工作必需的文件、命令和验证动作。不要求细化、穷举或补录其他已完成工作；需再细分时拆为原父下的同级子项，不提升为新目标。

          完成须有实现和适用验证证据，不能从子项全部处置反推。Apply 按当前行为选择复用、修改、新增、删除或一次性验证，测试边界取决于风险而非条款数；不新增逐项测试日志。Reviewer 按可复现证据独立判断，不信任勾选或摘要。
      - name: 任务与处置
        body: |-
          任务文件 SHALL 以 `## Goals` 及至少一项 `G<n>` 开始，无实施目标则以 `## Goals: none` 代替，二者互斥。任一布局后可接一个非空的 `## Required Corrections`，含至少一项 `R<n>`。两组顶层行均为 Markdown 复选框、组内唯一编号、冒号及非空具体描述，分别使用 `G<n>` 和 `R<n>`，n 为组内唯一的十进制数字编号，不允许前导零；两组可各自使用同一数字。修正的交付对象引用与单条 Verify 各自可选，提供时沿用目标的字段格式；缺少字段也须验证。修正不使用对象分类标签，单项可涉及实现和制品，不改变阶段写入权限。子项为父项下缩进的复选框和非空描述，无须编号或重复父项字段。

          任务与字段 SHALL 按 Markdown 列表节点和源码区间识别。只在实际列表项及普通正文中检查结构标记；正文中缩进错误的复选框、Proposal、Design、Contract、Verify 或 Skip 不得混入描述、验证内容或跳过原因。代码或注释内部的标记不产生任务、字段或缩进错误。

          [ ] 为待处理，[x] 为完成，[-] 仅适用于用户明确取消的工作，保留任务并在其下以 Skip: 记录非空简短原因。单独跳过子项也须有自身原因。取消整个父项时保留已完成子项，将待办子项同步标为 [-]，随父取消者继承父级原因；已做实现是否保留按调整后的目标判断。父项 [x] 或 [-] 时不得有待办子项；子项全部处置而父项仍待办合法。跳过不表示通过。若跳过会使改进或约束不能满足，须解决与用户意图的冲突，按裁决经 Propose 修订 Change；仅跳过不改变目标的验证或工具步骤时记录原因，仍按适用证据判断完成。

          跳过的任务保留原有各类引用、Verify 和 Skip 原因，字段格式及必填性不变。其引用仅用于追溯，不要求对应 Section 仍在当前或目标模型中，也不计入目标覆盖。待办和已完成项的 Contract 引用须能定位到当前或目标模型的 Section。单独跳过子项不改变父项引用的适用规则。
      - name: Key Examples
        body: |-
          两类任务 SHALL 适用以下处置。

          #### 数字编号与示例边界

          G1 和 R1 可并存，G01、R01 即使单独出现也不合法，同组重复 G1 或 R1 均不合法。跨行代码或 HTML 注释中的 `- [ ] 示例` 后接普通说明仍不产生待办或报错。空 Skip 后的 Verify 若过度缩进而被 Markdown 并入同一段落，不能当作原因通过校验。

          #### 整项跳过

          `- [-] G3: 执行 Windows CI 验证` 保留目标引用和 Verify，另附 `- Skip: 用户确认本次无需 Windows CI` 时合法；删掉原因则非法。

          #### 仅取消一次验证

          跨平台迁移 G1 下只列 `- [-] 执行 Windows CI 验证` 和 `Skip: 用户确认本次无需 Windows CI。`，无需补列 Linux 和实施工作。有充分其他证据时 G1 可为 [x]，否则仍 [ ]；不得宣称 Windows 验证通过或取消平台支持。

          #### 子项不是进度证明

          R1 的“检查其他迁移入口”拆为同级“检查导入入口”[x]、“检查恢复入口”[ ] 时 R1 仍待办；后者完成也不自动关闭 R1。

          #### 父目标取消

          G2 提供配置导出能力：实现配置序列化已完成，实现文件导出、验证导出结果待办。用户取消 G2，父项 [-] 附“用户决定本次不再提供配置导出能力。”，三项为 [x]、[-]、[-]，后两者不重复原因；任一仍 [ ] 均非法。Propose 从目标中撤掉尚未实现的配置导出承诺。若 G2 原本只引用本次拟新增的「配置导出」Section，该 Section 在 current Semantic Model 与修订后的目标中均不存在，保留原引用、Verify 和原因的 G2 仍合法。

          #### 修正跨对象

          `- [ ] R1: 统一配置迁移对空值的处理行为` 可同时涉及代码与制品。“修复配置迁移时特殊字符丢失的问题”可不附 Contract 或 Verify；缺一或两者皆缺均不免除实际验证。

          #### 已有实现只有修正待跟踪

          已完成的实现声明 `## Goals: none`。Review 后跟踪 R1「修正导出逻辑并验证其他共用入口」、R2「处理配置迁移中的数据丢失问题」，追加修正组，二者可分别细化、验证或由用户明确跳过。删去无目标声明只留修正不合法。

          #### 重构不改变模型

          四个入口原本都正确。G1 引用 Proposal「消除重复判定」与 Design「共享版本检测机制」，Verify 同时核实四处共用一套判定和原行为不变。只证明原 Contract 仍满足不足以完成 G1。

          #### 真正没有目标

          仅纠正模型概念且实现无须跟进时，`## Goals: none` 可为全部内容。若另有独立验证尚需完成，则列出相应目标。
      - name: 按可验证的实施目标组织工作
        body: |-
          `tasks.md` 的每个目标 SHALL 有可理解的完成边界和验证方向；多个实现面共同交付同一目标时 SHALL 作为一个目标呈现，不按文件、组件、Section 或示例数量机械拆分。任务仅在用户明确要求先后次序时 SHALL 按该顺序排列；该要求 SHALL 同时出现在 `proposal.md` 或 `design.md` 至少一处，若同时约束演进完成后持续成立的行为或数据状态，也 SHALL 进入相应 Contract。通常的技术实施顺序和依赖 SHALL 由 Apply 决定，不因任务排列被误认为用户要求。

          - **行为横跨多个实现面**
            - 同一目标需要 CLI、提示词、生成面及测试共同完成
            - tasks SHALL 将其作为一个目标；Apply 负责形成可验证的实施闭环

          - **用户明确要求先后次序**
            - 目标 A 须先于目标 B
            - tasks SHALL 将 A 排在 B 前面，Apply SHALL 遵守该约束

          - **无指定次序**
            - tasks 列出多个目标而用户未要求顺序
            - Apply MAY 根据代码和测试现状安排实施顺序
  element:tool-invocation-references:
    declaration:
      identity: tool-invocation-references
      kind: capability
      parent: agent-tool-integration
      title: Tool Invocation References
      definition: Tool Invocation References 定义 workflow 引用在不同工具中的渲染规则：根据显式声明的工具调用元数据渲染用户可调用 workflow 引用，缺少精确语法时使用中性 skill invocation 文案，不通过字符串猜测生成引用。
    sections:
      - name: Scope and Non-goals
        body: 工作流调用引用 SHALL 按已登记的阶段、工具能力与实际交付名称呈现可用的 skill 入口和参数。引用只给出定位与调用方法；阶段授权和设计裁决由 common 与相应阶段处理。
      - name: Business Logic
        body: |-
          生成器 SHALL 只转换 skill 源中显式标记且已登记的阶段引用，按 `workflowId` 查同一清单中的 `skillDirName`，区分入口引用和附带实参的调用。使用工具元数据指定的语法：Codex 为 `$<skillDirName>`，Claude Code 为 `/<skillDirName>`，Pi 为 `/skill:<skillDirName>`；没有明确语法时使用含实际 skill 名的中性表述。参数在 Markdown 渲染后仍可见。阶段 identity 和交付名称各有唯一来源，不从标题或阶段名拼接。

          common 按显式映射定位阶段 skill，阶段入口以已登记的 common 标识补足依赖，通过所在工具按名称发现 skill，保留已选阶段。Windows、macOS、Linux 按工具路径元数据通过 Node.js 路径 API 定位；内置 reference 仍从项目根定位。用户以自然语言表达意图时不需再输入调用语法。

          同一 Agent 工作台的引用和完整交接指令 SHALL 在触发条件、动作、实参与权限上相符。工具中立的 Apply 归档交接只在 `.xirang/references/apply/output.md` 维护：实施完成且用户已请求归档时进入 Archive，未授权时末句给出实际的 `xirang-archive-change` skill 名称和当前 Change 名，不列工具专属快捷命令。Propose 的设计问题交接只由其阶段 skill 说明：可直接裁决的留在本阶段，需要探索时在同一 Change 已授权范围内返回 Explore，解决后继续；未决时暂停依赖该决定的写入。用户保留设计修改的决定权。交接均用句子表达，所需授权按 common 判断。
      - name: Edge Cases and Exception Handling
        body: 未登记的阶段标记、错误地附带参数的 `skill` 标记与普通文本 SHALL 原样保留。只按显式标记语法处理，不推测任意 Markdown 代码、转义或嵌套示例的作者意图。无精确工具语法时不虚构命令。生成内容可用不保证所有模型在所有客户端和会话中必然遵循。
      - name: Key Examples
        body: |-
          调用引用 SHALL 能定位实际安装的入口并保留动作和权限边界。

          #### 同一标记与未知阶段

          Pi 上 `[[skill:explore]]` 显示 `/skill:xirang-explore`，Codex 显示 `$xirang-explore`，Claude Code 显示 `/xirang-explore`；OpenCode 提示具名 `xirang-explore` skill。`[[skill:explore-extra]]`、`[[skill:explore demo]]`、`[[invoke:archive-preview <change-name>]]` 与普通文本原样保留。

          #### 交付名与可见参数

          工具原生调用标记 `[[invoke:archive <change-name>]]` 使用 `xirang-archive-change` 而非拼接名称，渲染后可见 `<change-name>`。同一工具上的 Apply 仅获实施授权，完成 demo 后末句中性提示 `xirang-archive-change` 与 `demo`，不自行归档。

          #### 返回探索不新增权限

          OpenCode 中用户已授权 demo 的 Propose。需判断设计可行性时返回 Explore，无须先请用户批准阶段切换；改变已确认设计前仍先取得批准。只授权 Explore 时，定位到 Propose 入口也不开始起草。

          #### 跨平台补齐依赖

          Windows 与 POSIX 工具安装目录分隔符不同，直接进入 Apply 时均按对应元数据找到 common，补齐后继续 Apply，能从项目根读到同一份输出指导。
  element:tool-paths:
    declaration:
      identity: tool-paths
      kind: element
      parent: agent-tool-integration
      title: Tool Paths
      definition: Tool Paths 定义 Agent 工具路径元数据：`AIToolOption` 的 `skillsDir`、`agentsDir` 与 `agentFormat` 字段，skill 与 Subagent 制品的写入路径规则与跨平台路径处理。
    sections:
      - name: AIToolOption skillsDir field
        body: |-
          `AIToolOption` 接口 SHALL 为支持 skill 生成的工具包含可选 `skillsDir` 字段。

          - **Interface includes skillsDir field**

            - 在 `AI_TOOLS` 中定义支持 skill 生成的工具条目
            - 它 SHALL 包含指定项目本地基础目录（如 `.claude`）的 `skillsDir` 字段

          - **Skills path follows Agent Skills spec**

            - 为 `skillsDir: '.claude'` 的工具生成 skills
            - skills SHALL 写入 `<projectRoot>/<skillsDir>/skills/`
      - name: Path configuration for supported tools
        body: |-
          `AI_TOOLS` 数组 SHALL 为支持 Agent Skills spec 的工具包含 `skillsDir`。

          - **Claude Code paths defined**

            - 查找 `claude` 工具
            - `skillsDir` SHALL 为 `.claude`

          - **Tools without skillsDir**

            - 工具未定义 `skillsDir`
            - skill generation SHALL 以指示不支持的错误退出

          - **Cursor paths defined**
            - looking up the `cursor` tool
            - `skillsDir` SHALL be `.cursor`

          - **Windsurf paths defined**
            - looking up the `windsurf` tool
            - `skillsDir` SHALL be `.windsurf`
      - name: AIToolOption agentsDir 与 agentFormat 字段
        body: |-
          `AIToolOption` 接口 SHALL 包含可选字段 `agentsDir` 与 `agentFormat`，用于声明该工具是否支持原生 Subagent 制品及其格式。Subagent 制品写入路径 SHALL 为 `path.join(projectRoot, agentsDir, 'agents', '<name>.<ext>')`。

          - **Claude Code 声明 Markdown 格式的 Subagent 制品**

            - 查找 `claude` 工具
            - `agentsDir` SHALL 为 `.claude`
            - `agentFormat` SHALL 为 `'markdown'`

          - **Codex 声明 TOML 格式的 Subagent 制品**

            - 查找 `codex` 工具
            - `agentsDir` SHALL 为 `.codex`
            - `agentFormat` SHALL 为 `'toml'`

          - **未声明 agentsDir 的工具不生成 Subagent 制品**

            - 某工具未声明 `agentsDir`
            - Subagent 制品生成 SHALL 跳过该工具
            - SHALL NOT 抛出异常

          - **接口包含 agentsDir 与 agentFormat 字段**
            - 某工具 entry 在 `AI_TOOLS` 中声明支持原生 Subagent 制品
            - 该 entry SHALL 包含 `agentsDir` 字段，指定项目本地基础目录（如 `.claude`）
            - SHALL 包含 `agentFormat` 字段，取值为 `'markdown'` 或 `'toml'`

          - **Codex Subagent 制品路径遵循工具原生规范**
            - 为 Codex 生成 `xirang-reviewer` Subagent 制品
            - 系统 SHALL 将其写入 `<projectRoot>/.codex/agents/xirang-reviewer.toml`
            - SHALL NOT 指向任何全局 Codex 的角色目录
            - 路径构造 SHALL 使用 `path.join()`

          - **Pi 与 OpenCode 声明 Markdown 格式的 Subagent 制品**
            - 查找 `pi` 与 `opencode` 工具
            - `pi` 的 `agentsDir` SHALL 为 `.pi`，`agentFormat` SHALL 为 `'markdown'`
            - `opencode` 的 `agentsDir` SHALL 为 `.opencode`，`agentFormat` SHALL 为 `'markdown'`

          - **Claude Subagent 制品路径写入 agents 子目录**
            - 为 Claude Code 生成 `xirang-reviewer` Subagent 制品
            - 系统 SHALL 将其写入 `<projectRoot>/.claude/agents/xirang-reviewer.md`
            - SHALL NOT 写入 `<projectRoot>/.claude/skills/xirang-reviewer/`

          - **未声明 agentsDir 的工具不生成 Subagent 制品（subagent-generation）**
            - 某 `AIToolOption` 未声明 `agentsDir`
            - `ArtifactSyncEngine` SHALL NOT 为该工具写入任何 Subagent 制品
            - SHALL NOT 抛出异常
      - name: 显式的 command-generation 支持元数据
        body: |-
          `AIToolOption` SHALL NOT 将 adapter-backed command generation 暴露为 active workflow delivery capability；未声明时使用 skills-only 生成行为。

          - **回退行为保持确定性**

            - 某工具未声明 command-generation 支持元数据
            - 系统 SHALL 使用 skills-only generation behavior
            - SHALL NOT 通过 helper fallback、registry lookup 或模式匹配解析 command generation

          - **Codex 声明不支持 adapter-backed commands**
            - 在 `AI_TOOLS` 中查找 `codex` 工具
            - Codex SHALL be treated the same as other tools for skills-only workflow generation
            - 调用方 SHALL NOT branch on Codex command support capability
      - name: Codex skill 路径保持项目本地化
        body: |-
          Codex workflow 安装 SHALL 只使用仓库内受管的项目本地 skills 路径。

          - **Codex skills 路径遵循 Agent Skills 规约**

            - 为 Codex 生成 workflow 制品
            - 系统 SHALL 将它们写入 `<projectRoot>/.codex/skills/`
            - SHALL NOT 指向任何全局 Codex prompt 目录
            - 路径构造 SHALL 在所有受支持平台上使用 `path.join()` 或 `path.resolve()`
      - name: 跨平台路径处理
        body: |-
          系统 SHALL 在所有支持平台上使用 `path.join()` 或 `path.resolve()` 构造路径，不硬编码路径分隔符。

          - **Path construction on Windows**

            - 在 Windows 上构造 skills 或 agents 路径
            - 系统 SHALL 使用 `path.join()`
            - SHALL NOT hardcode forward slashes

          - **Path construction on Unix**
            - constructing skill paths on macOS or Linux
            - the system SHALL use `path.join()` for consistency

          - **Windows 路径构造一致**
            - 在 Windows 上构造 Subagent 制品路径
            - `agentsDir` 为 `.codex`，`agentFormat` 为 `toml`，`name` 为 `xirang-optimizer`
            - 路径 SHALL 为 `path.join(projectRoot, '.codex', 'agents', 'xirang-optimizer.toml')`
            - SHALL 使用 `path.join()` 而非硬编码正斜杠
  relationship-kind:constrains:
    identity: constrains
    body: ""
  relationship-kind:consumes:
    identity: consumes
    body: ""
  relationship-kind:extends:
    identity: extends
    body: "`extends` 从扩展指向其注入知识的阶段：source 在 target 的 hook 点追加知识，可增加流程内容，但不改变 target 的门禁、授权与协议格式。"
  relationship-kind:invokes:
    identity: invokes
    body: ""
  relationship-kind:precedes:
    identity: precedes
    body: ""
  relationship-kind:produces:
    identity: produces
    body: ""
  relationship-kind:responsible-for:
    identity: responsible-for
    body: "`responsible-for` 从 Participant 或 Agent role 指向其承担职责的 Activity 或 Stage。该关系表示职责关联，不表示 source 独占或独自执行 target，也不转移用户、CLI 或其他 Participants 在该过程中的职责。"
  relationship-kind:validates:
    identity: validates
    body: ""
  "relationship:apply\0consumes\0change-plan":
    source: apply
    kind: consumes
    target: change-plan
  "relationship:apply\0consumes\0semantic-delta":
    source: apply
    kind: consumes
    target: semantic-delta
  "relationship:apply\0precedes\0review":
    source: apply
    kind: precedes
    target: review
  "relationship:apply-role\0responsible-for\0apply":
    source: apply-role
    kind: responsible-for
    target: apply
  "relationship:archive\0consumes\0agent-exchange":
    source: archive
    kind: consumes
    target: agent-exchange
  "relationship:archive\0consumes\0semantic-delta":
    source: archive
    kind: consumes
    target: semantic-delta
  "relationship:archive\0invokes\0deterministic-operations":
    source: archive
    kind: invokes
    target: deterministic-operations
  "relationship:archive\0produces\0semantic-model":
    source: archive
    kind: produces
    target: semantic-model
  "relationship:archive-role\0responsible-for\0archive":
    source: archive-role
    kind: responsible-for
    target: archive
  "relationship:change-formation\0precedes\0change-implementation":
    source: change-formation
    kind: precedes
    target: change-implementation
  "relationship:change-implementation\0consumes\0change":
    source: change-implementation
    kind: consumes
    target: change
  "relationship:change-implementation\0precedes\0archive":
    source: change-implementation
    kind: precedes
    target: archive
  "relationship:change-plan\0constrains\0apply":
    source: change-plan
    kind: constrains
    target: apply
  "relationship:decision-record-mechanism\0produces\0decision-record":
    source: decision-record-mechanism
    kind: produces
    target: decision-record
  "relationship:design-exploration\0consumes\0decision-record":
    source: design-exploration
    kind: consumes
    target: decision-record
  "relationship:deterministic-operations\0consumes\0decision-record":
    source: deterministic-operations
    kind: consumes
    target: decision-record
  "relationship:deterministic-operations\0produces\0decision-record":
    source: deterministic-operations
    kind: produces
    target: decision-record
  "relationship:explore\0invokes\0decision-record-mechanism":
    source: explore
    kind: invokes
    target: decision-record-mechanism
  "relationship:explore\0invokes\0deterministic-operations":
    source: explore
    kind: invokes
    target: deterministic-operations
  "relationship:explore\0precedes\0propose":
    source: explore
    kind: precedes
    target: propose
  "relationship:explore-role\0responsible-for\0explore":
    source: explore-role
    kind: responsible-for
    target: explore
  "relationship:git-adapter\0extends\0apply":
    source: git-adapter
    kind: extends
    target: apply
  "relationship:git-adapter\0extends\0archive":
    source: git-adapter
    kind: extends
    target: archive
  "relationship:neovim\0consumes\0cli":
    source: neovim
    kind: consumes
    target: cli
  "relationship:optimization\0consumes\0agent-exchange":
    source: optimization
    kind: consumes
    target: agent-exchange
  "relationship:optimization\0consumes\0change":
    source: optimization
    kind: consumes
    target: change
  "relationship:optimizer\0responsible-for\0optimization":
    source: optimizer
    kind: responsible-for
    target: optimization
  "relationship:post-propose-validation\0invokes\0deterministic-operations":
    source: post-propose-validation
    kind: invokes
    target: deterministic-operations
  "relationship:project-build-role\0responsible-for\0semantic-model-build":
    source: project-build-role
    kind: responsible-for
    target: semantic-model-build
  "relationship:propose\0consumes\0decision-record":
    source: propose
    kind: consumes
    target: decision-record
  "relationship:propose\0invokes\0decision-record-mechanism":
    source: propose
    kind: invokes
    target: decision-record-mechanism
  "relationship:propose\0invokes\0deterministic-operations":
    source: propose
    kind: invokes
    target: deterministic-operations
  "relationship:propose\0precedes\0apply":
    source: propose
    kind: precedes
    target: apply
  "relationship:propose-role\0responsible-for\0propose":
    source: propose-role
    kind: responsible-for
    target: propose
  "relationship:quality\0validates\0change-implementation":
    source: quality
    kind: validates
    target: change-implementation
  "relationship:review\0consumes\0agent-exchange":
    source: review
    kind: consumes
    target: agent-exchange
  "relationship:review\0consumes\0change":
    source: review
    kind: consumes
    target: change
  "relationship:review\0precedes\0optimization":
    source: review
    kind: precedes
    target: optimization
  "relationship:review\0validates\0change-implementation":
    source: review
    kind: validates
    target: change-implementation
  "relationship:reviewer\0responsible-for\0review":
    source: reviewer
    kind: responsible-for
    target: review
  "relationship:semantic-delta\0constrains\0apply":
    source: semantic-delta
    kind: constrains
    target: apply
  "relationship:semantic-model-build\0consumes\0decision-record":
    source: semantic-model-build
    kind: consumes
    target: decision-record
  "relationship:semantic-model-build\0invokes\0decision-record-mechanism":
    source: semantic-model-build
    kind: invokes
    target: decision-record-mechanism
  "relationship:semantic-model-build\0produces\0semantic-model":
    source: semantic-model-build
    kind: produces
    target: semantic-model
  "relationship:snack\0precedes\0quality":
    source: snack
    kind: precedes
    target: quality
  "relationship:validation-commands\0consumes\0decision-record":
    source: validation-commands
    kind: consumes
    target: decision-record
reached:
  element-kind:perspective:
    identity: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    contract: 47d1d0b33374b93a697dddf5b4b1947f2247dccef58b3eab195e7678da749d52
    body: 059cac01e872cc50ad3c01c6d4af9eada8811851e4a5376dff58a17fb37cedac
  element:agent-exchange:
    identity: daef7b1a1a9f0bce26688a5dd06f15e6d61baa10deed3357e27dc61b8820567a
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 957856217ae8325d4eaba8d64ef4988ed21a6c885ccbcb613b67b065ab8ed5a8
    definition: b05b7b3ab23aea22b44b4b40a7ee5f3b87e2b33d373e2ff8ea1232a745862334
    sections: 72b82b4559445cf9ca9f1273642129f5f21b0bde1381f88f8c61e5a02e529547
  element:agent-prompt-guidance:
    identity: 62bf6ecfb80ff56772e548c10b3b054310fd9c24bfea6ab9f867693bc6335d8c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 348f3748f8fd98ae9746067d1f911aaec1e0df75869c6cce8128b69c991ce3d3
    definition: 230d9f1062ec355174ef200bb06be1868152ede06d6409c1eebeb176777cf1e6
    sections: 52cf386c3976e84cfe13540d3cdb8c873c3d423655399355d750cd0dfcd8b3f8
  element:agents:
    identity: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 21cf98a292e9401545813f9dce5eb1fb63e96c9701376b931f0bd7ed326b78d6
    definition: b3388ae31590f10af4fa03a934c986a5899cf38fad972c74afb8b251e7ed2ad3
    sections: 9a90019b985b3bcb84cf50d18f895905d0bbf2c3a0f672c0a9b4f602ee0924a6
  element:apply-role:
    identity: fa9b7ee342cdaf2ceee230b7787c22057947d0861679566524853aa89bb470a8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 656c41de4a7abf365a6e9a3c33ab7fc12c26069a1cd0448442c20cb4f54e273a
    definition: a226ea768fd96d9769b95ae98f38133caf205029f35dd4c29ae40116c9fd8787
    sections: ebaa97a49897e3354d00c9ae2f3147c6029ea1e9807bc6919a8e8d87b93e89fd
  element:arch-impact:
    identity: 5b63302a46d9a58567fde98c524260ea77d74acadef1ec167c72914c87201496
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9400b14993bda271ba3e2197cf5ca102f7d3f312b6436cbe3f08dd02c3b66d83
    definition: 88229ea6262ce96c6a191a41a80ea5d2b238bb651de9d9031d63564470c06446
    sections: 4d6c74ef74391e7d96d71365dad72522cf7a28c95c0552126f13cfc784b01507
  element:arch-outline:
    identity: c83a1959fc5522b7d40adf551407a8fe5d1958c3e418e0c1fdbca9811399fe50
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 51650d2eb8e3668c45cb6cd5beda035bbbb7f9ba1ea9caa597dc88d85231e4e1
    definition: 02bd8163291bb5174ff092a23a6795fee15b42ee445066b9c0c5db1dbdb6afbb
    sections: 752428a9af0ce9cfc7c60582ff1f1d2e5a0ee391b345474360e7012f03f9a5d9
  element:arch-plan-remove:
    identity: d04a55fa6e6f0960af581ad8030f3cbd422043006de1953668a4d44f1902b7f1
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 73148aaf280cd51735652cfa818ba8488d03df08f74552a0ede9179b2b9f9354
    definition: 3f94e6b1a3136603d0c1bfb215fc7621aaeebc5291a3d44627dd8bf300f949ed
    sections: 3cc16c9ae7fc1fb5ff30565535a40b2ef96666c4ac1d15f26613be44f676909f
  element:arch-query:
    identity: eec4765ca7404ab5a2c492d29a001335fcb46bdf6643f96bfda0bc75c825be23
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 42fb0fd5426770c4c36ec20938d03e91996fe98609a277205f50ab9abfead92d
    definition: 6f76b7eb21abc07b2440396f623b97916267f10f8d07eaef255c8a4b2910b3cb
    sections: 104b7114ef9b292e9db61b8fa0c80f34db69fd885e89f89c470295a8a8a2195d
  element:arch-search:
    identity: 4b2a55ac4d236471bc1ee565b81770e4b4b807e0dcc0d887b8560edf1fff989e
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a6076f1d0e38fab34102f669e76dee6dcca2fe8174aacd749a02160ebb79e92d
    definition: 133a45428649bb49c3924b85449184b2e49ff2668ec1d82413ffb59bb22b3f37
    sections: 48e1a157417c6673e57d9cc0ccfaeec0fde0eb25cb8ec85700217c0a2fc56ad1
  element:arch-validate:
    identity: 8690888e4c79e9b6d9d393ef1df2997d0c78f210933edf6d7bfa52b061b943a1
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 8793ac3d384dc3b43032fc1eb5e2ad1f915930f025af951d4c6e5e2ea8150e85
    definition: f778a34f23c84cff0070b30ad670a30b224ee8e39db5e2f4af36829fdee7167f
    sections: eacf99fd90464bbaf9955c3d440e5435b181917bb60f0dcf91fc0e285a873574
  element:artifact-authoring:
    identity: 4bda770104051cc314f8f6c8ccefceaa871ad3ba9c2e742cc894579a0983e0da
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 1169726e9ad4ab359bf8126c21f2991bb942e6486d8ca057aea3f0603596ed17
    definition: 5242a0918ada363a410292ddbb36b353b625f1aae6bbdf8e8e8d134e7ac4be02
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:artifact-graph:
    identity: ac1ce99542c6ad9d8dd1ff2c6c345d0f0c8ccc83b33cf5bf22b0fa8d0b13228e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a748f837965e21c52d207d5de10d69b49bb7abd94ca080d802d16f2bee654b99
    definition: 1931888e6b278ce211fa7e25b7e2b085004ff76aade5ced988c97abf08cd4463
    sections: 2c63fe86c7968933a2706a3e22fdece8faa5bb7bf252e8f8c888c40c0b348ca8
  element:assignment-commands:
    identity: 760cfabf9fb8885e13b176079a61ceea6dab17e0f5ccb007292fbb74c5d06630
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 6a592912ec71139918e886da1dad0938ffc5cd2111775287734a2d2ef57d65d1
    definition: d828440f1b8c8741c9c8142715bddf579066835a24b8789fdbe2b32216f88c56
    sections: bb664c25540ef4162eb15b6c7fe01d3a48e283333a03a42c85a7d4b90cef6c32
  element:branch-isolation:
    identity: c4fc9fab1e60ffb12f2cce1f9a55870188e7bf76b7f5652540a4d2dd769b9229
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    title: cd3859ddddf26adf7871be51b76428c146a1ff51870e5d0339563b3e12231262
    definition: d1eeb4100802855c4f84346410b3bda6d0f32df895dc2eeb23586e2914ec502e
    sections: add083bf607d96c3ba80226cc6e8153e8f12633ddc1fa60e8d4cb52fdd313196
  element:business-specification-standard:
    identity: 152e246f6878c4e1e2246375a27cb37cdcecc27bbb142a6b4fdbbcdd623ae0ef
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    title: 8bf8876062341c0b51ae152a7bfa926b90fe4e1ae0ff08fa653afc0d8f34d082
    definition: d48512c2371fd1dba6a83d40e2a8aa465a2df143afd20a5b5b9d4f162e340f1f
    sections: 8942101cffb00ca408e4b0e39fc38f45c25d53d47b2b807df6de8bbc5ff59462
  element:candidate:
    identity: 6201e275c993fded1b6a1b7b64f106686c702d9fdff8af32b560aad5d781015c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    title: db6efafb36497e3314b9535cfae8057d1ef7fa7ba0d12fe1bd8b0fb8d52cd9b7
    definition: ea6670cf89d4e94b91494b3afda7655fd026535f7f8297b93517371011c1a976
    sections: a4528f1812d40ad81c4b013db29b4ab9b209ccc87789b917dbec7addda92df20
  element:change:
    identity: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: a6b1ba0f36034cb8a7bd6177d21ed52f6411741070965d34871e1f949c8458c7
    definition: a4d1dc4947b4be33d12d531cc8442e0ee456c23cc6bd819111872bf9c2c0ac67
    sections: 6cdaa029d2f8f8f8416874a9907a50be4132762f5c166086d827f0f234d26bf5
  element:change-sync:
    identity: 3bebd566e05278671b5a98ceeab2a79d67df9c7ca26733b1cd944da644ddddd2
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: d32d6d5eeb28879723113a09a04aac8ec79466cce4e534ee3cf9a29cbf43da24
    title: 600dae25da404c60378eeaddd68133c2c5d3fd4c4646801eb7a590e2a99f990a
    definition: 08eaf83c904f9ded783aa5546ace0ef13e8357821fab25920e65e985c4c48e76
    sections: 07914263fc10131a2493ea23e78f7b661cfcd1292384ef26c6af40086049da31
  element:command-reference-consistency:
    identity: d8dd3d75e92234d7803b636a53ddf5880a896e7822d7c358fc01167a56bfdfa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a2f78953ecba4e27f68ad2628167007d998b59a0fb0404eaeeb3643e6e81637f
    definition: f2af96cc4c09567defdd7e379c3ea681a12e36f707647bdfb501e3da2078f4de
    sections: d14ba48c7626f189ad83a935e33dc5b59f3dd64e2ec2b6aff2ab40300b866e25
  element:completion-command:
    identity: 0c8e46fbf8cee3e7aac234711e0fdcf6f9e1f579d65449bf45693842704124d5
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: b6dacdc32542e12ce4883400da1f37570fc297c71dddbfe1d11eb8745ecf4599
    definition: 32afde3ddbd0b08cae24a64ffb57c1d8b3b15da842190e6686c556a84c7ce5fb
    sections: c058f457d1eacd768ea6649c2513c736b852169bba00a1a73eda0752ac8440d6
  element:completion-introspect:
    identity: 1374009876bb4122a0b95d9e89b58a3c59462bb7a9c571e01c0121300b9ff78c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ec008c1a8836b31f9e5230de7cd7d87992e254be18aa2574dd3ca3058b9e3510
    definition: e486977c94c363b476b46091dcec6d326f4fac10eb58a15c21f9cdd1d592e0ee
    sections: 81950513eac92b09f39ffc470eddb7edabcc7122c59dc80ba04f636aa99b1b69
  element:config-command:
    identity: 581fd96082a01af79f6e20d1701b7d02d9770dd75d34d1e996aa9c3222c3e71b
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ca3e4fb40a9be0c7c26cae50599d5e17b828ed8120690082207a0826e769cdb0
    definition: ec9e87548d39a16ee01dead6b4fc2a5476610db5af313373236d310148efb8fc
    sections: ef98fb550d4a0652c8b4b1e412d82de9e70fc3d03ae5abc169da21dd2a458a70
  element:decision-record-operations:
    identity: d98e89ad379dda5ba7fcad560a51bd928d9e790862ca8039d30e4ed245e0e7d4
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: c2a7de81db2aab654838f9d80b225fa4f992bfbff727971a1fb4e9fbc164c8be
    definition: 5a426fb6f504e81fa429455a1d92b8bfe702a430de42a0eae31564226a545569
    sections: 4f5cc461d7f5702d22bb6bc712fdf963675bf1b979b9059b46334bb141dfc611
  element:delivery-validation:
    identity: 810d042b7634474e842a6b24234b315e3394f1ad73231faf156e182b8f2f51be
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 180cee4c08f03db82675dba097fe019df72fed505cf40b838169727830e46d70
    definition: f348fd21913e503737f0892ea7f6c5c862cd6d46dafcfb410dada2854cb5a801
    sections: acf488e9f4cf20aa7b9a6b37d124a2a37243790e2d9fd02281069eceb661071f
  element:design-document:
    identity: ff658c58487a68899650e236782e78c1aacb3d0f70cd4982795353772f07cb8d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: aa307100543212222e9be913caedf04e019606bd82c5f0b6ca636ea9bb798989
    definition: 1d7c6d1261c6a543720b62fce22c9c32d76d3daed76deb2701b934d837001781
    sections: fe1d083bb191a6bc20dc33406b0ed1d347b1ae3101ebf7f87c30e98ff8759605
  element:element-contract:
    identity: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: 2023f07b148b9d0d3e896fca41c1a1780ac671efb8d89feeb11ae2031e72858c
    definition: 19489ee6f28f4ad60b9457477bb3f9b9fbf536a7b9489bbb0122088bd8c64545
    sections: a688aab8038dc1d2d7467d59ec6b9acaba66da46b77078befe6ac728cbb3d2af
  element:element-declaration:
    identity: a1ed483286f16a4d2e913037dcd3c42fe5f79724834d406049b65f4fc975a0e7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: a0eb3962fc2b614abc1695f3089cc5d7b82822fb54da3467bac23466208d9a62
    definition: e9cf6dd723567df9145ffa75251873ef1b5918989a18bd248b0732b192990508
    sections: 6fa0cda5168a7cc1f261eb82ac8c698922b95ef03f84137547cfbfbccc053233
  element:element-kind:
    identity: ccfe1666d514746a8627e3b53265dc51db112520f15c6bff5fa3611941cbe614
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: 9595fd9d7c53792d1d3f90e857dc170d2b9b5411576f89753fc38ffee7ae5a77
    definition: 83ce1e44ba625103cc5e0d743105a136735c6cb54991db8c1f273d4f4c5886ca
    sections: 88a4555fbebda7f58fe4fc632164bb427f2bc3ec7213723d7363966524d3ffa0
  element:example:
    identity: 2e23250164957d519115f2dd253384e487806e87cb3557eb1372b937dff93959
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: c6b2ce7837f7d3f4dc09849711ca94ef7d83fdc6d39014a5607305c55b33bea4
    definition: 9c74cbe9697d9725ad73ae176860c343d69ab5fa204d67b8ef153ec89f8cf212
    sections: 33c4760dcb3a5b10be431ae4f01f6e65814654e25ac5d5baf47f65d8fadfedc8
  element:expected-command:
    identity: d745dc19e17bf0aff97e023515dbd1759b8b3995739e01304ae17b79316c8625
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 0e55e3c2a43171041f1a16d9f2539df73acb7feef86e31223638585bd5ed57b1
    definition: d281a5923bb0ef8920351c29bf00ca1f4c5a9e660ba47fb97d4f987e8407a5d6
    sections: 5f9bf362a4c89c68d8dcd7e4667f79ca8dcad92a89363ec55003215f0ce1673b
  element:experimenter:
    identity: 3d2e597c3a9a9cf648fa7f1c77c6203f14fa60b2563fab5df8aad8f5705d5ff8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: d4f82eac168202819b862406f5aee199801adfb0206cdc41a2967f49ab3fe084
    definition: 6e55980c82496722f44caf8eb02dd7d38bc29cf98fdccdcb9107f8e0455a8579
    sections: 5759226587b8d7a3ffa7b676af4e972f0969f9e3486ef75798ad2c4c83918c61
  element:explore-brainstorming:
    identity: 183bd0d2382233e40d4b0b3a64f8d6e788329a9b110ad5f6749bbc0be4726186
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    title: bafab4d00dd045c46dc85530df2b92c7300b77e6d5cdb5318a303fcb68da0339
    definition: 16f6e552dcfaa9b94380b131547b2ddb62d353854f574cc72f2f9ed10e1b5db0
    sections: 8a0a1de3b94f439d46bfe7bf770f0469c6d997d1e8960adf2e28a238210df865
  element:extension-mechanism:
    identity: 3eb4f2bd108dd63bfc8d4c7c58c847e932ffe913e4f54583bb7b0aafeffee303
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 61a8af7c9ddfd63b5250d51ff28c7083f75d8a3720ccb94bebadcfbc5e666922
    definition: ea03ab6b949f38fb437f5e6beca96a4b9da52c4a589275bdf597b33903c5d71f
    sections: 300fe180bad2e7515d5f6fea4e626fb8c6ab98b772865c890345255503546afe
  element:extensions:
    identity: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: e2053fc07ecfd03162a4a046094f3cd2afbaf2a4633ebfc828099f474e7dc856
    definition: 24f22e66f5e1a17baef909aa0870d284b98e2712cf61a9f593441f021413b3e5
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:framework-identity:
    identity: 38657ce1b18267c82f5024c491729a5857c4bb7f0df4c99ac0362bd7f9cd1327
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 9beb0010a496ed24db7195fc9c50e0d36fff7e0d7096e8da2baf2652bf3f6422
    definition: 5c564235eb0d8086a50190e0eede647b7cfa386807b58b52acd1806bcc40c576
    sections: 717bd5f96bc4647744b30400aa24f02355fafeaedd1d18e94f43cb97a3167567
  element:git-adapter:
    identity: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 64c8299555d5cb7ab864e128386f50321e04b488a77a876164a06351fb306899
    definition: 928911b6a102d09f0948967bcf22f4d76000aae6c0e2936740e305dc8d7c2336
    sections: 39af4a34b6f93e385589fa4bbd94656965c09f0dcbc2fd07af27190eecd6306f
  element:global-config:
    identity: e8a6a84d9db52d9aaef168c824ebe50ff87ff16d7e83af4ceec5cbf158cf5964
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: f30ec7d794f9f3c47465eea300066bbf525f422e02020bc036644d1e93fc5e68
    definition: e54f1a64ecc69dc7c1f4d8489244e836108f5445cc710490e85d16118fed6239
    sections: 56e73f4e4921dbfe6cf0b060a66991ba34baa8c8d65a96bb15e885defcef6956
  element:hierarchical-elements:
    identity: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: e5db0a0edb17504e5d7672d4ee11d8c92121002eff63560bc2f5c139188be413
    definition: 3ddfcb7b91ec270a3d8751d793f8cee9f8a451606ef3aaa4940733720201ae48
    sections: 2bf16e991052394752cea8c173eaa1f5c2fe5a141a91e991bb939473bb3ff6dd
  element:implementation-first-path:
    identity: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 5b5fee6214f25bdc6919dab48ff3bb2edf0eecf2c7c45256d72980770d68eb75
    definition: de177f70080b652ef13bf4d792ab80214b7a3e8e1ddf56fbcaf38e925f1975f3
    sections: c512f07ae1eeeba8b8f7b0217e393cb4f7c662eb7bb9dbefab8c21f1f1152a81
  element:instruction-loader:
    identity: e8ef7763659d2ad1103f8f13214a3827382deda7c42b2e32c067f3f3af3f581f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: bef08875f2d5b572b5b77908d63b0e0b63fcb08e3da33f88fd474c88221dc32e
    definition: 1be44064ac70b5452b92ec2f8de0522e5b607ffdc3034536a813e394649b7a45
    sections: e4712664b31655eb160f77dc09d50f4b2adf3ac7dfda83ae99b5ca457ee4c9fb
  element:list-command:
    identity: bf2e58a4f76d7d4d7a10ee50991aabe7ad499caf637fea7da7af2f3d296b258a
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9e0c77cb31ada4c07667c8e9d302bff3f9b3b346bfab6e9c84a31d4af0709e60
    definition: f98f5a9cb00a3fbb877af4757ff02bc7fa45a9048ac113cf3f99a4f850d76762
    sections: a9242fd257259e7ab32e980c630caec072d8e6a65d31c88ba7860afeab89be09
  element:mechanism-expression-authoring:
    identity: b93127e33add47fc0994f0bc428b8ba90b70347bc192054838a815343ff1f035
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: 81842e479140a9ec42c99f6e6b953da2b0bf0bf41eef31597506009511f30f29
    definition: f32942624448484f6e0171d869d7c19977a687592e70bd02345ca91bfdc293f9
    sections: e6f135489390f9247e8cff9d73f97bfe8ec7d7267cd1673a6e9141d8a8973164
  element:metamodel:
    identity: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 1e7f0570a1c76d18977e022d8ff4d689eb27c9974ac9d270d039c689abce150b
    definition: 6cbea66c4488bf956bbe55cd7773b1ae30dee2b5988d068da463d7b49e708d16
    sections: d4e8cf9433ed797179da49560727ac5d467973bc45a2d4a26f3ef53ab1e2b4f4
  element:neovim:
    identity: 10ed681bd09542730d9acfe62a1a4e440228273d64bfec911d1227078f60d925
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 3f143896d4a685691679b936d622d0a8473ba7c75e176dd02272830f862c1235
    definition: b028cd4a415a790a4534c16c76c8f869bae77548deeac74fbdc322068f2b595b
    sections: aa6b80e8cab58cfedc76f3c928905f4133695a7eb1c8043c3cf33118787d40a5
  element:optimizer:
    identity: ec3070a22a384ffbf681f211b09160ce00d6ea014adeb6621565a8b9b392eaa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: 0cf7e95b1dd25eda5eabdb6d4b8298070df4245e506c4d490bbffb4476318524
    definition: 411a7e2a888f7e630ac4b59171696a94aec4c0fffe095c433a52bd606a4cbd1f
    sections: 5039db6ef91a2d1b98f7d99a87026340853db6fe5de938ce655345475e663460
  element:optimizer-findings:
    identity: 7f4c82aa510eba4735afc393ee7efead54a4788349d323f3921d5e6cc00bbdc7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 359ef1e5427700070bedcc2588cded3f517f968fa0f0d5cb1584b33df4873f2b
    definition: ee8017bf1a88eb5ded594eb6ad60a53bfdcc1455fecba55562f56fd7d82ce97d
    sections: c3652715623eb2aa8f89e516169f12be1ab661a827dc7b1c948bcd3ff973e938
  element:participants:
    identity: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: df7357f6075de61f97ca0bf7d0b33f59eee1e431c85e2a02da41aa1a9dfa57dd
    definition: 32c3a2b5d51ac9204165969f3a8ee0237196d855e2d3499e0186431b865e3016
    sections: 3e58a2caade6651aea0bcc39023ab139a706afbc3f73af0d157dda4caf8f7813
  element:project-build-role:
    identity: a83cf71f743b26e362a1750f00d5e09a6d395070f34b9700dc0e3eecfa4cb423
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 210a9ee9fd800181be408285acbed8791006e5edc9139b2b4443b7a06473e997
    definition: d9281199e493307ae66ce92136a8f30a169c329f6cf8e6133096e496af14dd6d
    sections: 2dd45c446df18469f8681e016ac0c03874abbb28c937625b548bc11a44dc9ced
  element:project-config-loading:
    identity: 12a918bd793ae4076a2bf33387ec81b04ff67c7c37d5db77f0f8d282d98c0e8d
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: 21f4ff0974fb77299d7675de0e7f2e5221205a7bcfe1ff136d9c0e61f6ce87d3
    definition: 39e748d84b1706787dc067400a4ef684bb9b462c6dac03af317025ed92a2be30
    sections: 0f840a378df1b3a5a531c6519dca014ae5bb5b233be9f82ccf33fd60c3fdce0c
  element:project-config-management:
    identity: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 747b4a31bd3c8089ac987f65138b02462469da474d517e0866e6ae05356c3dee
    definition: 415dd80417b50536d7beb29af3b16282388d06658e30a34d20f66732bfe4bb68
    sections: 27d4e62f0342771ec5a843fb12fd4232158b9323f46cca97726a4d45a60a0085
  element:proposal-document:
    identity: eee93097cb25d87c8f39236f2e439064a1b0cbaa3223b40e1b6bf0e7476a50f3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 00c063f76f0bddf495f4301c3bf53e9825ce8a6378b7ca65f34ade1ecb3da71d
    definition: 54c3ec5c9c3722cbe9dfad983d6a7afe5d767d6aae0a8bbbe83f97a2cb14d195
    sections: bfad4a5cd1d7e1387369a12ab8a46dfdad94a6cddda4250507d184484a2b7bcc
  element:quality-aware-instructions:
    identity: 27d7950bff7f15288825d8208119746baef0336ff1e86a5010451ef0c7eb034d
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e64914166be4581f8247b3065a5d0f68023ad8cb877fa1b417d13cce272fb53f
    definition: 830c7f1c911b0f1c7e15dfd256995f875ced65e3d773a4a2bc09945ef60db737
    sections: 58cfd4457f1530359fbf486ef315a8824b70fdba447ddaa3103e35e660d69929
  element:quality-cli-gate:
    identity: 04b097505cda97bb6aa3ff2b36e83faaa1ea2d33408d6be5e11c27575026ee0d
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 28812498c8cf3c2d6e33a67b36b735e49dc45dafc50468d85c3412fc45141a11
    definition: 8301e5fd5973274ea8819768b71f83078bc716ecfba2eeb05206b8759592c1e9
    sections: 23d020143278b8bb1612f6443eb735773bf9aedb71984332124402f0d8e5d170
  element:quality-execution-model:
    identity: 337ad23304834e246da6a6a82b51a160fd43918b8007df69a26a181df27180f0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: e12cdabd86213052a488f125050ecbc8fb8bd600ddc4066b333a8e06428e9fa1
    definition: efcc3aaaf0ba3b04fc5216477eb4dbc46f2297e4857c2acdcb53e4a54770e932
    sections: d97b387e5158aa4d55158fc9c49dde10fe98233383fd150627faac54fbda3774
  element:quality-orchestration:
    identity: 5189a47ae101effef39301bc8f25880c726b7cd0f9771d3af27bf77101590d51
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: eba95ec2f43d9e0374ff0c7f358a2dbef653835567b3f162ec388df4701139cd
    definition: 1ad9cc91afbcf83de900b979400fbfd96e263377be083b77f46d96394886ce67
    sections: 3721af8a2b15d41911e7f60eddbb1ed6079540302e76cadc4585c329206b3c11
  element:quality-writeback:
    identity: a818b47858a6ef29f08a6750fa8576b836fa26f70e2556153cc163ac97a93284
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: a4462a8712669318b61f0b3580dd6ac7633d4d3fb1278aa5c6280e9ab2310b30
    definition: 9f15a22dd88e65868c9e3beb22dbaf3487d6d61fcdfd24dddaa87d3e49504073
    sections: 2fc1108ca0614edda576e5a54d8e37b7914f2540ea2e98ce97c9a1b0188fee97
  element:realization:
    identity: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: e5ec28c57ff60eae560321c3fabf785de38dc252908cc1a067721ca51fd1e966
    definition: d5075d167f4cd64111d7258df288a1c94aaae6a5f461a6e2c67173f98239969d
    sections: fb49dd2c8f60cf741d7e47a39ece7eb9d22eb86faf271cb6f33c52ed37bf4ed9
  element:recovery-protocol:
    identity: 314d6a2218afe0bae40aa0de7e1500c09b7b62cbdbd794502ba8c0a7b75906a9
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 5cf0717ee17672fff4ca81bc8f62f767b6f93e9e860b2bcb022a6ec2aece93c1
    definition: 38679204d4b2e5e7142705d5468c20e6e9952b6f12dca08b61d8c93e840ff7e1
    sections: 91a9a5425add4427af61c202d89969b4053c5c1af3cf38bd5458561ae17b9b6a
  element:relationship-kind:
    identity: 89ebae5e1dc8a3c5d3d818b674a9518913e45c7122ccad7262b399fb3d45d90f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: bf3643edc17cf5a6afe238606f0799781252f4cb8cdd0450ba34ed73201740bd
    definition: 3b1c32c5c7e68e938e6b29986067a2616c3b428c6cfcb7654a1c338ffe97024b
    sections: 7678be1f2f46f5ddfc0052f82cefa2f46291d39d81df9944fc158c6b3538625c
  element:relationship-semantics:
    identity: d773987b10841f16c711473887117717bd4ea0b3704264488558fd0537801412
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    title: 62d38c742f1bf689fad449d8813600ab37c2a8a4b933f00eadb356a29c5da10a
    definition: f1cb30a5b8eb22841a3eb9e914f010600b17f47f899b8ae9766dba75ae161cc8
    sections: 773c45a657677a9d7643003c866bd65cee56d0f58dcc12514718384c5bc2d64b
  element:relationships:
    identity: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: eea2e4c7bedec689e7b9d2769837cb769252ba373f33b4bb55dbf045542bbd84
    definition: b83aba49568c0ac6d01de59d7bfcb72814ff3d403caecbce046b4c64d663e559
    sections: 4a8e50fd89c16fbb4c6002a2ba9e6bb56e4b517449696c29af9e0dd8a885141b
  element:reviewer:
    identity: 02b93b284a355f07b100886c95994a31e0fe6600d5efcc80d96d4e74ffdba0a5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: 290ed313c738b007c0a615cd7e8c109dafb5a24a2a4da15eaf39ea8d2c2e761c
    definition: 96c2ea9f89cc6a09e7700171070138d081e7c1afdfae40f6e96feaea9256b1f3
    sections: d8d29c25028af76bb517e6007aba61c5e62685428b1392b33801430e8b13412c
  element:section:
    identity: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    title: dba6a7b56cf7083fa449cf5ebf367dc47556f7fc8e450685383e031fe19c3c26
    definition: 99b25d2abb4de2232e4b07aef1e467b4aa936a07f690657dcf39768b352d1fc0
    sections: f35e60134761055be6857f3d2ec53a8d019aa2b68a7d143738f9456a18749a92
  element:semantic-delta:
    identity: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 99e73477a0f8549856185d6c9cdfe31c82c15c331eb424e289dd655dd04382f8
    definition: 27c180fcd3d99796f254c7eaf47288aa5e43ec5067f117ff906f89f0e06e6ba6
    sections: fb2781672e1b0d8afcd3d1b84217d8914259fc98ba8e348913dafdc236a9b7e0
  element:semantic-delta-entry:
    identity: 9f4aba02561b618b97c3ebe9026736a1e8f022e04a9a728a5d0fbf6cb486c840
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    title: d88ab7e14968b638a122375f37457616dc061e762c920b40454315236ca2466a
    definition: dd2f79dbe7a43d5cee6afacaffb650789a5e0b4d3f27e9f81358417dfef5dba8
    sections: 311ada2d48bd4d530fdad13e07e29b785fc1305b723a7c21242801285c9eb5a9
  element:semantic-model:
    identity: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 96062cf864f95fc786b1ebf3df4c1aff15d1fae59e46225b76299295303fe17b
    definition: 7d1035bc5991712ef2f71738cb75d0d0d3c0577b4cc7211b1ab5afcbb4bf015d
    sections: eb7d6db92722f4684ce8c7ced0d7317825d1f2c5e0d5bc99178a289cd4614d20
  element:semantic-objects:
    identity: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: fe96cbb3d4460d2f411b1c182b44bde3a890f3e77aca5ecf2981fb0a8ec464e0
    definition: 711945614491d5666d8887f20263303cf09ef1008642e7a9bd44822aa368c39d
    sections: 6474915e70ceccbbc84c0d66bba6dda4d9b2e599b21646056b6d48e01aa37e43
  element:semantic-validation:
    identity: 0f92578bf8c1a00a99b9e39d2418831cb7faf3cb2c2a0c95cd5a555e8965289f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 0abdf819752fc80d8ad8fbdc0ecbf19d4a5430c8add6ddffd6d7ae5ee7ca6529
    definition: 16b949ad3b9eced5daf7b7b5cdd042a6fedaf7d6614a1bf8a68de92fb34a1e63
    sections: 14c37fc6328976091a594b436404a6d50d6b0945b004dc44464ce6c803ed7f73
  element:show-command:
    identity: bb0f88698ec56d5bcd5f8cc69bcd626f1f45033e01ae9303ac6a3c867cdd8c51
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 13a253033e4d147636f295cb394e07003af00b3d3aa417a06130914619c99dfe
    definition: 178651dceebed714d5a345e498a484235486b0cb2f975940295e7c0d1dae41d9
    sections: a81e7717f9d5707952f949748219ba6ddb3d2fbc65f54df2c8c4ab98ffa281e1
  element:snack-role:
    identity: 02a3f94a6bac58e2d2e436165b903792f53d1dc71217084be8350fe538ee31f1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: b04071cbe1c1b533e80347c25012742aced6a7f282d42b847d1ee9e37d10affc
    definition: c0327a8079e495f47dc00a5f7a07097aabe7789ed5457f6a7626a2966a82792e
    sections: 73c126af51a159708ede6f390a5dfedf5f0cf72f5c1d3b48627751f6c80d2d94
  element:status-command:
    identity: d28ed6e50ff60282496f2a27f28fd5c9512c6ed968936da36cf8a7550cb4cdcf
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e4d1860e4a7c519451132166357ad4f19a381b623e8cdb341a1b65bc1f7dc84b
    definition: e7a72a132ae604f5da145829e5fff9753c3ceffaabf0f1c2ee6fcbbd34e7265a
    sections: c925e32c8585dfcf97a94cd1522045477388ad8dbef18a6f0432cb97b7a7341e
  element:subagent-self-read:
    identity: 90a3be9d76b1362ef33dad0ef6afaeb2252f84657778d421f42dd6c74539753b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: f48f6a15fb824c79821ec79213d31d2269e84e641acb20145766d2cb97a5c5ab
    definition: 4036f9d5f81438f3cd8b3f8270e8d154a9dac3af615c14c5c9e6907e53a19aeb
    sections: 3a1f21c8f91488bca102948f71aacbe36c2a1095f0a268775a70971eb188c1f6
  element:subagents:
    identity: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: 40b770b5e2d8888cf9f44e3aad0b4a441a3458bf5e4f24865abe38413b4d566d
    definition: 3feb5ba585bdb60bb3ef4099172e8751d27cb16929ec35b373a08139b5b6b6d7
    sections: 2e9bc81d833a3e20d14a07331e635c8c87cf54f1e75f0f5b774857c7e88bb21d
  element:task-decomposition:
    identity: af4c7845e2e0d4c272b6e05635b813b3684cc24103fd58d5377edb88126b9c3a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 61014f38edb0fb219c2901ef3c87b296c17d760fdf4b94c182d14294f2bd1815
    definition: 365d817c942e6b857b062a73a91828ca2c349f45ff9ff914a0798091e66c1f3e
    sections: d101eaa2503a8e07af1a986e19da0538a8c40674776ca2c014e5672e9e621c29
  element:user:
    identity: 3190d261d186aeead3a8deec202737c7775af5c8d455a9e5ba958c48b5fd3f59
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 3ff564cde918a018d17ffe15357b04fcfd8ae7d238e011ea841b43535546a20f
    definition: ede867d61480df716a2ce23b1ad8042dc9d44c7092d726bce628f49840872c13
    sections: 24ab519c4c94700ebcee9148890e9002c1f048dc3372207869c52ee6710de9dd
  element:validation-commands:
    identity: da5309333ed02fdba9c20c7f4f9f7fcfac87878c5299adfa155e9c896427ce52
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 4cb55e180d5f75c18b1790be95009ef2473f78fe4b3a2a4e99ddc997ba90019c
    definition: bba9473047c7c7bdc65fde87306012a33fb7b1c2563cecbf8cc827f4548ca220
    sections: 44c37f81d83258db94be158275e47cb7c4f0305472b02bb0712fca1ce3659e31
  element:workspace-init:
    identity: 58480888b99ca6de2cf3d3811a9357e6af5338483b33188f9ae6da369b23d1c1
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 1c83025d79cf22e8a80f36fe90e5a8413b125667dd2ba4941936b40b3f1a8bff
    definition: 1fd311a9d46fa1b4e88fc8aef947056b9b297a1a70fd9b6bcccc6988328ffeba
    sections: 5b38fba1032cfa21443c9c2e7b75fdd5a5439438dbf99f7e58d667780c7018e3
  element:workspace-init-update:
    identity: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: deeec319f70e9ad11895722fd6f78db49c3474feff408456d506982cee8db616
    definition: 5654ed12d8faf8047fe5495fc52a9f7292d20a39247d18f26986a2aa17131753
    sections: 4dcb1528050191affd36913992c2252844ae5dab2f540f476ef6273d7a6b0520
  element:workspace-update:
    identity: 567a407f54293dfe6e9a1d71ae85e574b3f25de5142433c540a8a4ddfbbdf350
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 2c1dd85420d4e9602fd305721eda76cfe48ae82b5b1b30384d60e46d83b27133
    definition: 79c9fbf86ad56f21689fc2678f92d465cef224a9ff12b9d06ed3502b8922572e
    sections: d387c7c7d131bdbb2f22955f719bedac7e70275a83c64636079d2d0525f8abc3
  "relationship:agent\0invokes\0deterministic-operations": {}
  "relationship:assignment-commands\0consumes\0agent-exchange": {}
  "relationship:change-formation\0consumes\0semantic-model": {}
  "relationship:change-formation\0produces\0change": {}
  "relationship:change-realization\0consumes\0change": {}
  "relationship:delivery-validation\0validates\0framework-identity": {}
  "relationship:deterministic-operations\0consumes\0change": {}
  "relationship:deterministic-operations\0consumes\0semantic-model": {}
  "relationship:deterministic-operations\0validates\0semantic-delta": {}
  "relationship:deterministic-operations\0validates\0semantic-model": {}
  "relationship:framework-identity\0constrains\0workspace-init-update": {}
  "relationship:metamodel\0constrains\0hierarchical-elements": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:quality-cli-gate\0consumes\0agent-exchange": {}
  "relationship:snack\0invokes\0deterministic-operations": {}
  "relationship:snack-role\0responsible-for\0snack": {}
  "relationship:user\0constrains\0agent": {}
  "relationship:workspace-init\0produces\0agent-exchange": {}
-->
