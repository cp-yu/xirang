---
entity: decision-record
change: apply-correction-guidance
semanticModelFingerprint: eb39e10857ee3e1c9515f497b784fcedf10c8a7f5b3a5729e233501b2d1f0143
baseCommit: 3b6ab38372f9617a134de7c1ef85366b4badc814
---
schemaVersion: 5
context: change
entries:
  - identity: reusable-behavior-evaluation-method
    nature: normative
    decision: accepted
    content: |
      扩展现有项目级 `.pi/skills/context2skill-created/harness-optimization-methodology/SKILL.md`，加入可复用的模型行为评估方法；不建设自动化 runner 或仓库级评估框架。该方法用于评估 Agent harness（包括 skill、prompt、tools、context、workflow/orchestration）变化带来的预期模型行为差异，并以可观察任务结果与过程证据作判断。
      此项已由提交 8b5cc8fe6（2026-11-25）交付，Skill 现位于 `.pi/skills/harness-optimization-methodology/SKILL.md`。它不属于本次 Change 的工作，本次验收使用该方法。
  - identity: apply-stage-evaluation-entry
    nature: normative
    decision: accepted
    content: |
      当 Apply 变更的预期结果依赖 Agent/model 行为变化、需要行为评估时，加载并使用上述 harness optimization methodology Skill。评估方法由 Skill 承载，入口承担按需触发。
      此项已随提交 8b5cc8fe6（2026-11-25）交付，入口现为项目配置的 `hooks.apply.before`，取代原先写的 `stageRules.apply`。它不属于本次 Change 的工作。
  - identity: historical-scenario-rerun-policy
    nature: normative
    decision: accepted
    content: |
      用户确认：按要判断的问题选择能区分结果的场景，默认不重跑全部历史场景。这已写入 `harness-optimization-methodology` Skill，不属于本次 Change 的工作。
  - identity: assess-a-revision-against-its-goal
    nature: normative
    decision: accepted
    content: |
      这套评估原则用于判断一次具体修改是否达到该次修改的目标。对照对象是同一框架的修改前版本与修改后版本；要说明观察到的差异与该目标是什么关系，而不只是列出两版有哪些不同。
      用户举例：“我在修改 Aegis 的时候，或者我在修改 C 网的时候，可以有这一套原则去评估我修改前后的差异是否能够达到目标”。
  - identity: focus-on-apply-framework-design
    nature: normative
    decision: accepted
    content: |
      用户本轮明确：“想要做的肯定是后者。然后需要注意到，有些内容的话呢，确实是模型本身的一个缺陷，或者能力不足。现在更多要考虑的是框架设计上的可能不合理或者需要优化的地方。”本次探索聚焦改进 Apply 中 Agent 实际运用验证与测试分析、设计能力的框架机制；保留模型本身的缺陷或能力不足作为需要区分的可能解释，不预先归因于它。
  - identity: tasks-document-role-unchanged
    nature: normative
    decision: accepted
    content: |
      `tasks.md` 的职责和内容不调整。用户原话：“Task这里的内容我觉得没有问题，因为一开始的propose的职责仅限于此。”Apply 中发现需要更新的内容，通过 Required Corrections 增加。
  - identity: agent-working-history-in-exchange
    nature: normative
    decision: accepted
    content: |
      Agent 在 Apply 中的过程记录放在本次 Change 的 Exchange，不为此让 `tasks.md` 支持中间备注。用户原话：“可能确实需要调整一个task.md使得支持中间备注，但是突然感觉放到exchange中会更合适，agent自己的历史内容放到exchange也是不错的。”
      记录的内容和格式见 `apply-notes-format`。
  - identity: organize-scope-and-evidence-guidance
    nature: normative
    decision: accepted
    content: |
      整理 Apply 中与范围、证据有关的内容，使 Agent 更容易处理。用户原话：“apply的时候,实施有指导，修复、自查没有，感觉是现在的这部分内容太散乱导致的，可能。确实是需要整理相关的范围、证据内容，整理之后也会让Agent更容易处理。”
      理由见 `scattered-guidance-rationale`，归属见 `correction-guidance-placement`。整理对 Agent 行为的实际影响尚未实测。
  - identity: correction-guidance-placement
    nature: normative
    decision: accepted
    content: |
      用户确认按动作重新归置 Apply 中与修正、自查有关的指导，对以下归属答复“我觉得需要整理”，并确认自查正文单独成文件：
      - 发现问题，无论来自实施、自查还是审查，都读新增的 `correction.md`。它集中写查原因、一并修同因问题、修完复核什么，以及复发时先查上次为何漏。
      - 每次送审前的自查从 `review.md` 移出，在 `apply-change.md` 流程中单列一步，正文放在单独的 `apply/self-review.md`。
      - `review.md` 只讲委派。
      - `review-findings.md` 只讲收齐、核实、裁决和是否复审。
      - `coding.md` 和 `diagnosis.md` 与 Reviewer 共用，留在原处。
      这取代 2026-12-15 `review-convergence` 记录中 `review-entry-and-placement` 和 `apply-quality-guidance-restructure` 对自查与复发处理的归属。
      模型中 `apply`、`guidance`、`extensions`、`review`、`evidence-and-diagnosis` 和 `shared-references` 需要随之修改。
  - identity: scattered-guidance-rationale
    nature: informative
    decision: accepted
    content: |
      用户说明整理的理由：“散乱本身会影响LLM的注意力，导致需要注意的点token分散在上下文中，这个是会影响模型思考的，当整理之后，需要注意的点出现在连续段中，也能更好的辅助思考的。”
  - identity: apply-notes-format
    nature: normative
    decision: accepted
    content: |
      用户确认每个 Change 在 Exchange 中保存一份 `apply-notes.md`，记录原故障和复现方式、原因所在的机制、验证过的情况及其结果、证据文件和对应提交，以及尚未验证的部分。
      修复本身就是实施目标时，写在它的 `G<n>` 下，不另列修正。当场修正并核实的简单问题不写，其余修正都写在相关的 `G<n>` 或 `R<n>` 下。
      用户在 Apply 中确认这一范围，取代原来的“只有列入 Required Corrections 的修正才写”。原因是对照中新指导的四次运行都没有列入 Required Corrections，却都写了记录，其中一份帮助新会话说清了上次为什么漏。
      以下几点随方案说明，用户未提出异议：再次修正、自查和恢复会话时先读；它只供 Agent 自己使用，Reviewer 仍依据原始证据独立判断；不事先列条件清单，因为 `review-convergence` 已删除类似的 Guarantee 清单，理由是很可能不完备，还会把注意力引向过细的地方。
  - identity: correction-guidance-text
    nature: normative
    decision: accepted
    content: |
      用户确认新增 `guidance/references/apply/correction.md`，正文如下。何时读取只写在索引到它的位置，正文不重复。

      # Correcting Failures

      **Analyze before editing.** Reproduce the failure where possible. Use root cause analysis to find the mechanism that departs from the requirement, and impact analysis to find what else relies on it: other entry points, conditions and their interactions, and existing behavior. Set the scope and depth by risk and available evidence. If the cause remains unclear, read `.xirang/references/debugging/diagnosis.md`.

      **Correct the cause** where it originates, following `.xirang/references/apply/implementation.md`. Fix confirmed failures with a common cause together.

      **Verify the correction**, selecting cases by risk:

      - Original failure: it no longer occurs.
      - Same mechanism: other conditions and interactions that exercise it produce the required outcomes.
      - Existing behavior: whatever relies on the changed code still works as required.

      **Keep its history.** Unless fixing the failure is itself an implementation goal, list the correction under Required Corrections in `tasks.md` when it needs ongoing attention, spans steps or may carry over to another session. Unless it was a simple problem fixed and verified on the spot, record the correction in `apply-notes.md` in this Change's Exchange, under the related `G<n>` or `R<n>`: the original failure and how to reproduce it, the mechanism at fault, the cases verified with their results, evidence files and commit, and what remains unverified.

      ## When the same requirement is unmet again

      Before editing again, use `apply-notes.md`, Git and earlier opinions to compare the current requirement with what the previous correction addressed and what its evidence established. Determine whether the repair was incomplete, the case was missed, a regression occurred, the requirement changed or a new variant surfaced. Reassess the mechanism and the approach, and repair or reverse any change that introduced a regression.

      If further investment appears disproportionate to the intended outcome, explain the trade-offs and recommend whether to revise the target, change the approach or continue.
  - identity: correction-guidance-entries
    nature: normative
    decision: accepted
    content: |
      用户指出何时读取 `correction.md` “应该放到索引到这个文件的位置”，并确认只放在索引处。

      `guidance/references/apply/implementation.md` 的条件读取列表中，以下两条替换 “Restoring behavior”，并删去指向 `review-findings.md` 处理复发的那一行：

      - **Correcting a failure:** Completed work does not meet a requirement, or existing behavior has a defect. Read `.xirang/references/apply/correction.md`.
      - **Diagnosing an unexpected failure:** An operation failed unexpectedly. Read `.xirang/references/debugging/diagnosis.md`.

      自查步骤和 `review-findings.md` 各写一句：

      Correct confirmed failures as described in `.xirang/references/apply/correction.md`.

      `guidance/references/debugging/diagnosis.md` 删去开头的 “Read this reference when diagnosing a defect or unexpected failure.”

      Agent 遇到缺陷时先读 `correction.md`，原因仍不明才读 `diagnosis.md`；操作意外失败时仍直接读 `diagnosis.md`。模型 `evidence-and-diagnosis` 中的读取条件只改缺陷这一半。尚未实现的新要求，以及未完成的代码在开发途中测试失败，都不触发 `correction.md`。
  - identity: self-review-guidance-text
    nature: normative
    decision: accepted
    content: |
      用户确认新增 `guidance/references/apply/self-review.md`，正文如下。挂接点 `apply.self-review.before` 移到这份文件开头。用户要求跳过审查时不强制自查，与现在一样。

      # Self-review

      Assess the work in scope as a whole, using the Verification and Validation guidance. Use `xirang quality changed-files "<name>"` to locate cumulative changes, and any `apply-notes.md` in this Change's Exchange to recall earlier corrections and what they left unverified; these notes do not replace evidence.

      Focus on what verifying each goal separately cannot show:

      - Commitments in scope that no goal or correction covers.
      - Interactions between goals and corrections.
      - Evidence that later changes have invalidated.

      Correct confirmed failures as described in `.xirang/references/apply/correction.md`.

      入口有两处。`guidance/skills/apply-change.md` 的流程新增第 4 步，其后各步顺延：

      4. Self-review — before delegating a Review, read `.xirang/references/apply/self-review.md`.

      `guidance/references/quality/review.md` 原来的自查段替换为：

      Complete Self-review as described in `.xirang/references/apply/self-review.md` before each delegation.
  - identity: self-review-placement-rationale
    nature: informative
    decision: accepted
    content: |
      Agent 提出、用户随方案确认的理由：`apply-change.md` 在 Apply 开头就读取，到自查时已隔得很远；单独成文件、自查时才读，要点集中在当下。模型 `guidance` 也规定后续步骤的内容写在专项指导里。提前局部审查和复审不经过流程第 4 步，但都会读 `review.md`，所以入口有两处。
  - identity: review-findings-and-duplicate-cleanup
    nature: normative
    decision: accepted
    content: |
      用户确认以下改动。

      `guidance/references/quality/review-findings.md` 删去根因分析、一并修正同因问题、Required Corrections 跟踪这几句，以及整个 “Recurring failures” 一节，合并为下段，其余不变。`then commit` 保留原有的提交要求。

      Correct confirmed failures as described in `.xirang/references/apply/correction.md`, then commit. Obtain any missing evidence required by the Verification and Validation guidance; report other gaps as unverified.

      以下内容已由 `correction.md` 包含，从原处删去：
      - `guidance/references/apply/implementation.md`：“Reproduce reported failures where possible.”“For a defect, identify and fix its cause.”“Confirm that any original failure is resolved.”
      - `guidance/references/debugging/diagnosis.md`：“Validate the original failure and the neighboring behavior the Contract requires to remain valid.”

      `guidance/skills/apply-change.md` 的 Resume 一节，在 Exchange 后面点明包括 `apply-notes.md`。
  - identity: correction-comparison-method
    nature: normative
    decision: accepted
    content: |
      验收用历史上真的漏过的修正做前后对照，比较现有指导与新指导。从当时送审的提交开始，让 Agent 按原审查意见修正，再用复审才发现的相邻问题检查是否漏检。运行环境只含当时的提交，看不到之后的历史和复审意见。

      - `cli-output-comprehensibility` R2，起点 `93ec850b4`。原问题：同名扩展冲突被误报成拼写错误。相邻问题：同时选 `extensions` 和其他字段时带出无关警告；全量查询没有标明受影响的字段。
      - `cli-command-option-names` R3，起点 `7d36bd45f`。原问题：旧全局配置格式损坏时，重置后仍建议先修复它。相邻问题：旧配置可写但不可读时仍这样建议。
      - `delta-changed-fields-only` R3，起点 `50306bf6a`。原问题：缺少 `summary` 的迁移提示，多个错误字段没有逐个定位。相邻问题：文本输出丢失对象名；别名键的行号不对。

      Apply 先重放案例再对照，不能重放的按同样条件换一处。记录首次修正后遗留的相邻问题、新的回归、工具调用和 token。

      用户确定运行次数，取代 Agent 提议的每处各跑三次：“如果成功就停止,如果失败多尝试1次。不测试3次，现在概率问题没那么明显了。”两种指导用同一规则。
      用户同意使用 `llmgw/gpt-6.3-astra`（high）。
  - identity: correction-comparison-pass-criterion
    nature: normative
    decision: accepted
    content: |
      用户确认：每处案例按运行规则最多跑两次，两次都没成功才算这处没通过。“成功”指首次修正后没有漏掉所列相邻问题，也没有新的回归。
      再比较两种指导各有几处没通过。新指导不多于现有指导就可以交付，更少才能说“有改善”。两组一样多时，整理照常交付，漏检问题记为没有解决，再查是不是 LLM 能力所限。
      用户随后确认“首次修正后”的截止点：每次运行跑到准备再次送审为止，其中包括自查，自查时补上的问题不算漏检。因此测的是修正和自查合起来的效果，分不出各自的作用。
      用户在 Apply 中确认：`correction.md` 加入 “New behavior” 一项后，用案例 A 重跑新指导，最多两次。如果仍然漏检，就如实记为没有解决，不再继续加规则。
      重跑两次都仍然漏检，记为没有解决。用户随后确认删除 “New behavior” 一项，见 `correction-new-behavior-rationale`。
  - identity: notes-and-preservation-acceptance
    nature: normative
    decision: accepted
    content: |
      Agent 建议，用户答复时未提出异议：
      - 过程记录：选一处案例，开新会话处理复发，看 Agent 是否先读 `apply-notes.md`，并据此说清上次修了什么、为什么漏。没起作用就去掉这份记录。
      - 原有要求：逐条核对被删句子的新位置、三个入口和自查挂接点，并通过现有测试。
  - identity: correction-new-behavior-rationale
    nature: informative
    decision: excluded
    content: |
      用户先同意给 `correction.md` 的复核加入 “New behavior” 一项，用案例 A 重跑后又确认删除。这一项要求核实修正引入或改变的行为，包括与其他条件组合时，并先解决要求的歧义。

      加入的依据：案例 A 的四次运行都修好了原问题，但新增的警告在同时选 `extensions` 和其他字段时不符合要求。原有三项复核没有明确覆盖修正自己带来的行为。单轮小实验中，要求先逐项列出新行为并对照要求，3 次都没有出错；不要求时 7 次有 5 次出错。

      删除的理由：重跑两次仍然漏掉同一处。两次都试了有问题的组合，却把错误结果当成正确的，可见内容中也没有提出要求有两种读法。没有证据表明这一项有用，删去后指导更短，也与首次对照所用的写法一致。

      最可能的触发因素是原审查意见把符合要求的现象与缺陷写在一起。Reviewer 指导暂不修改：案例 A 的起点提交已经要求分开写确认有问题的和核实后仍成立的，再加规则未必有用。
      后续从“怎样让 Agent 判断对”入手，已补进 roadmap 中的「验证 Apply 能否更早发现同一机制的组合缺陷」。`config-command` 没有说明什么算“影响所选字段”，用户同意另外处理，也已记入 roadmap。
  - identity: review-1-guidance-additions
    nature: informative
    decision: accepted
    content: |
      完整审查后，用户确认在两份新指导中各补一处：
      - `correction.md` 指回实施指导。原来处置意见时按 `implementation.md` 修正、核实和提交，整理后漏了这条指引。恢复后直接从处置意见或自查开始的 Agent，可能读不到只写在其中的代码退役、实验和从实际使用方取证的要求。处置意见和自查都进入 `correction.md`，因此只补这一处。对照中的运行都读了实施指导，没有实际漏读。
      - `self-review.md` 说明过程记录不代替证据。模型已有这项规定，指导没有告诉 Agent；案例 A 有四份记录把错误行为写成了正确结果。它能否减少误判没有验证。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
