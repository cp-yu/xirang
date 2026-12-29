---
entity: decision-record
semanticModelFingerprint: a5bdfd87aa03c99b4b6ccb054991f03202df400a1b11cde7767b183a5df6014e
baseCommit: 15bc26c7ab850d36b4b3ab6d1e880a48f3b6335f
---
schemaVersion: 5
context: change
entries:
  - identity: personal-evaluation-library
    nature: normative
    decision: accepted
    content: |
      在 ~/Documents/Code/tools/developmentFramework/ 下建立与 OpenSpec 同级的个人 Agent 评测库 agent-evals。息壤是第一批案例的来源，以后也可在这里开展评测。支持模型选型、工作环境的改进效果对照和个人模型榜单。迁入历史资料时合并处理。先复用案例，不搭评测平台。
      本次先对齐设计，之后直接修改，不创建 Xirang Change。讨论中的设计决定本身不授权搬移、覆盖或删除历史原件。
  - identity: shared-evaluation-method
    nature: normative
    decision: accepted
    content: |
      以 harness-optimization-methodology 为基础演进为一个通用的 agent-evals Skill。通过控制实验变量，评价模型、提示词、工具、工作流及其组合对任务成果、可靠性和效率的影响，为选型和持续优化提供可复核的依据。可在没有历史评测库时独立指导实验。
      比较模型时让同一任务的工作环境和判据保持可比；比较工作环境时保持模型、设置、任务和判据可比。不同变量的效果分别解释。息壤项目继续决定何时评测。
      用户决定：“目前来看在当前项目维护 skill，Agent-eval 软链接获取就行。”唯一源码在 OpenSpec 维护，个人评测库通过软链接使用。
  - identity: case-lifetime
    nature: normative
    decision: accepted
    content: |
      按可独立复用的任务组织案例，项目来源和能力分类作为属性。案例描述输入、预期判断和重放办法，具体运行及其结果另存。
      固定评测案例长期保留、反复使用，用于模型横向比较和行为回归。探索性案例针对具体问题设计，不要求长期维护；发现具有持续复用价值后，再转为固定评测案例。先合并历史资料，再按价值逐步提取案例，不把每次历史实验都转为固定评测案例。
  - identity: initial-cases-and-evidence
    nature: normative
    decision: accepted
    content: |
      首批复用 cli-output-comprehensibility 的 G7：“正常自查、总数不变但一处漏改一处多改、目标已完成但恢复时仍有待办修正。”其中目标指实施目标，恢复时仍有待办的必要修正。保留输入、预期判断和重放步骤。用同模型独立会话比较漏报、误报、重复查询、返回量和 Token 消耗，区分筛选字段与自写核对逻辑。
      若要比较检出率，先用独立样本预试能否暴露基线遗漏，保留未见任务用于正式对照。两组持续满分时说明区分度限制。需要复核过程时，事先保存允许留存的委派模板、输入和版本。
  - identity: reuse-evidence
    nature: informative
    decision: accepted
    content: |
      Agent 核实：expected-model-reading 已重放 G7 正常与等量错换两题。现行 CLI 拒绝旧版 Semantic Delta 中重复写入的未改声明字段；临时副本只保留定位字段后，两题都是 6 个对象、14 个 Section，只有错换题漏 workspace-update / Business Logic、多 change-archive / Scope and Non-goals。恢复题实施目标均完成、R1 待办时实施进度为 in-progress，勾选 R1 后为 complete。此次只核实输入和 CLI 可见结果，没有重跑 LLM。
      Pi 1.10.0 的本地发现检查已验证：同级目录下链接整个 Skill 目录能发现 Skill 并读取相对引用。knowledge-acquisition 的 G3、G6、R1 在个人实验目录和 Agent Exchange 中各有一份逐字节相同的 metrics.tsv，仅此不足以判定两个目录完全相同。
  - identity: versioned-evaluation-assets
    nature: normative
    decision: accepted
    content: |
      agent-evals 是独立的本地 Git 仓库。完整资料在本地保存，Git 只管理有长期价值、适合版本控制的内容：案例定义与任务输入、评价标准和重放脚本、实验设计与分析报告、脱敏后的指标和判定结果、榜单及其依据。大型运行现场、原始会话日志、大型中间制品、临时依赖、构建产物和不适合分发的用户资料不默认纳入 Git。此决定不扩大允许留存的资料范围。
  - identity: consolidate-history
    nature: normative
    decision: accepted
    content: |
      根据用户要求合并历史资料，Agent 给出的归并办法未遭异议：以一次完整的实验研究为单位，合并散落的资料并保留来源。仅去除确认内容完全相同的重复副本，保留各轮实验。同一批结果重新评分时保留原判、修订判定和原因，不计为新运行。优先保留输入、评分依据、允许留存的轨迹、结果和复现脚本。核实可恢复后不重复收录依赖、构建缓存和可重新生成的临时工作区。纯程序性能实验单独归档，不参与 Agent 评测。OpenSpec 已归档的正式 Change 和质量记录保持原样。
      先复制、归并、核对完整性和重放依赖，再单独决定旧目录的处理，不在归并时删除原件。
  - identity: workload-results
    nature: normative
    decision: accepted
    content: |
      以日常真实任务为主，优先呈现息壤相关任务的可靠性和效率，不以搜集能难倒前沿模型的题目为目标。按任务和能力保留分项结果及各次观察，不计算跨任务的统一总分。积累足够可比证据后，按实际使用场景给出选型建议，尤其可用于判断其他模型能否胜任这些任务。
      区分同一工作环境下的模型比较与同一模型在不同工作环境下的改进效果。后者单独报告。任务质量和成本分别呈现，漏做工作产生的节省不算效率优势。用 Markdown 和结构化数据呈现，结果可追溯到实验、案例、版本与判据。不把采样条件不对称的历史观察直接用于排名。
  - identity: task-difficulty-expectation
    nature: informative
    decision: accepted
    content: |
      用户对题目难度和用途的判断：“实际上我的榜单也没有所谓市面上难的题目，实际上都会是现有 sota 肯定能解决的那种，评估模型性能最多就是评估非 sota 的。 但是我们可以有可靠 效率等内容，尤其是 xirang 相关的内容”。这是选题和使用背景，不是各模型实际运行结果。
  - identity: user-effort
    nature: normative
    decision: accepted
    content: |
      在可靠性、效率之外，将用户投入列为第三个独立的评价维度。区分必要的决策与确认、不必要的询问、用户主动纠正和补充。按具体任务选择有意义的指标，不要求所有案例都评价全部维度。不能因少问必要问题而认定有收益，也不能以用户反复纠正后的正确结果代替对 Agent 首次完成质量的评价。
  - identity: attention-tradeoff
    nature: informative
    decision: accepted
    content: |
      息壤希望减少用户理解、决策和推动项目演进所需的注意力。Agent 多消耗一些 Token 却节省用户大量精力，可能值得；靠不断询问用户取得正确结果，也不能简单认为可靠性很高。
  - identity: skill-positioning
    nature: normative
    decision: accepted
    content: |
      用户确认将 OpenSpec 的 .pi/skills/harness-optimization-methodology/SKILL.md 改名为 .pi/skills/agent-evals/SKILL.md，并使用以下入口原文：

      ---
      name: agent-evals
      description: Evaluate agent performance on real tasks. Use when assessing capabilities, comparing models or harnesses, evaluating changes to prompts, skills, tools or workflows, or creating and reusing evaluation cases.
      ---

      # Agent Evaluations

      Evaluate how reliably and efficiently agents accomplish their goals and how much user effort they require. Use observable behavior and task outcomes to support decisions about model selection, harness design and improvement.

      An evaluation may isolate a single factor while measuring its effects on the complete task.
  - identity: skill-evaluation-scope
    nature: normative
    decision: accepted
    content: |
      用户确认以以下原文替换 Skill 的 Applicability and Scope 一节，包括删除旧版对该 Skill 自身部署范围的说明：

      ## Applicability and Scope

      - Start with the question the evaluation should answer and the decision it will inform. Identify the intended users, representative tasks and relevant operating conditions. Record constraints that must remain true. If tasks cannot be replayed or outcomes observed, state what evidence is unavailable and limit the conclusion accordingly.
      - For comparisons, identify what varies and what must remain comparable. When multiple factors change together, evaluate their combined effect unless the experiment can distinguish their individual contributions.
  - identity: skill-success-criteria
    nature: normative
    decision: accepted
    content: |
      用户确认以以下原文替换 Skill 的 Experimental Loop 第 1 项：

      1. Define success before making changes or running trials. Choose measures relevant to the evaluation question. Assess each dimension independently:

         - Reliability: correctness, completeness, adherence to constraints, first-attempt success, regressions and consistency across trials.
         - Efficiency: token usage, cost, elapsed time, tool calls, information retrieval, retries and rework.
         - User effort: distinguish necessary decisions and confirmations from avoidable questions, corrections and repeated explanations.

         Define the unit of judgment, required evidence and evaluation point. Use a boundary example when the criteria admit different interpretations. For agent behavior, specify which action or artifact should be observable, under what conditions and by when. Score the behavior, not fixed wording. Projected text establishes what the agent was told; running an embedded command establishes its result on those inputs. Neither establishes what the agent actually did.
  - identity: skill-case-evidence-reuse
    nature: normative
    decision: accepted
    content: |
      用户确认以以下原文替换 Skill 的 Experimental Loop 第 2 项：

      2. Reuse cases and comparable evidence. When an evaluation library is available, look for relevant cases and prior results before creating new ones.

         Ask the user which models to evaluate unless already specified. Keep the model and settings consistent unless they are experimental variables. If unavailable, report the gap rather than switching models.

         Reuse prior runs when the conditions relevant to the comparison are sufficiently comparable and saved outputs or traces support the judgment. Rescore them if only the rubric changed and the observations suffice. Preserve the original judgment and explain any revision. Reusing a run does not make it a new sample. Repeat trials only for a decision-relevant gap; state what is missing and rerun only the affected cases.

      评测库可选。如何定位评测库、查找案例和保存结果在专项 reference 中按需提供。
  - identity: skill-experiment-design
    nature: normative
    decision: accepted
    content: |
      用户确认将 Skill 的 Experimental Loop 原第 3、4 项合并为以下第 3 项：

      3. Design the experiment around the evaluation question. For capability assessments, specify what would demonstrate success or expose a limitation. For proposed improvements, state a falsifiable hypothesis, the expected mechanism and tradeoffs.

         Change one causal factor at a time where practical; if a combination is the hypothesis, define it as the tested variant.

         Use independent sessions for independent trials. Keep task inputs, starting state, available tools, evaluation procedure and access to evidence comparable except where deliberately varied. Report differences that limit attribution.

         If testing whether the evaluation detects a regression, use a control with the relevant instruction removed. Judge its observed behavior; removal alone does not prove degradation.

      初始条件包括任务需要保留的未提交工作和已有上下文。独立会话不要求清空用于评价工作恢复、上下文延续或协作的任务输入。
  - identity: skill-scenario-selection
    nature: normative
    decision: accepted
    content: |
      用户确认将 Skill 的 Experimental Loop 原第 5 项替换为以下第 4 项：

      4. Select scenarios for this decision. Prefer representative tasks over artificial difficulty. Choose cases that exercise the capability, expected improvement or plausible regression under evaluation. Do not replay the whole historical suite by default.

         When comparing detection rates, use separate pilot cases to check whether the baseline exhibits relevant omissions. Reserve unseen tasks for the formal comparison. If both groups consistently achieve full scores, report the ceiling effect rather than adding trials until a favorable difference appears.

         Repeat a scenario when variation could change the decision. Include a case not used to design the change when testing transfer. Expand only for a material uncertainty, and limit claims to the evidence collected.

      不因前沿模型都能完成某个案例而淘汰它。检出率比较缺少区分度时，案例对评价效率、能否胜任、回归和稳定性仍可能有用。普通评测不一律追加预试。
  - identity: skill-trial-evidence
    nature: normative
    decision: accepted
    content: |
      用户确认在 Skill 的 Experimental Loop 中，案例选择之后、结果分析之前新增以下第 5 项：

      5. Preserve the evidence needed to evaluate and reproduce the experiment. Before execution, save the permitted task inputs, versions, settings and starting state. When process verification matters, preserve the delegation templates and instructions actually supplied.

         Keep evaluation-only materials separate from the agent’s task context. Capture relevant observable actions, tool results, intermediate artifacts, final outputs and resource usage.

         Before relying on the evidence, check what an independent reader can reconstruct from it. Report missing or unavailable evidence and limit conclusions accordingly.

      按评价需要取证，不要求每次保存全部会话和中间状态。只留存允许保存的可观察证据，不依赖模型内部思考过程，不把评测答案等仅供评价的材料提供给受测 Agent。文件组织、Git 收录范围和历史实验恢复办法在评测库专项 reference 中说明。
  - identity: skill-results-analysis
    nature: normative
    decision: accepted
    content: |
      用户确认以以下原文替换 Skill 的 Experimental Loop 第 6 项：

      6. Inspect what happened. Examine task outputs, tests or other objective artifacts, tool/action traces, user-facing results, failures, and recovery work. A judge model's preference is supplementary evidence, not a substitute for task results.

         Distinguish first-attempt outcomes from final outcomes. When investigating failures, distinguish whether the agent obtained the necessary information, interpreted it correctly and acted on it. Leave unsupported explanations open.

         Compare reliability, efficiency and user effort across trials. Account for the complete task, including retries, rework and costs shifted between the agent and the user. Do not count omitted work or unmet requirements as efficiency gains.

         Explain any noise or confounders that limit attribution.

      具体统计方法独立放在 references/metrics.md，按实验需要读取，包括 Token 与缓存、重复查询、工具返回量、字段筛选与自写核对逻辑、用户介入等。
  - identity: skill-editorial-discretion
    nature: normative
    decision: accepted
    content: |
      用户决定：“这个 skill 的内容修改不用询问我了”。按已定目标与范围自行完成该 Skill 后续内容，不再逐段征求确认。保留已经确认的入口、适用范围和实验循环第 1–6 项原文。此决定针对本 Skill，不改动项目对其他提示词的讨论要求，也不授权清理原件或调用模型。
  - identity: skill-conclusion-and-reuse
    nature: informative
    decision: accepted
    content: |
      Agent 根据已定评价方法、案例分类和用户授予的文案裁量收束余下内容，不是用户逐字确认：第 7 项依据证据回答评测问题，比较收益、退步和成本，区分建议与实际已采取的行动。新假设针对可修正的问题，继续试验不会改变决策时停止。已有同类案例优先复用，能独立重放、有明确判据且有后续决策价值的探索性案例才提取为固定案例。结果关联所用案例、判据和执行条件。
      完成检查分别报告实际模型与环境、任务、重用与新跑的证据、观察结果、取舍、未测条件和结论限制，不用缺证据推断等效。按需读取 references/metrics.md 和 references/library.md。修改项目内旧 Skill 的名称时，相应更新 .gitignore 的跟踪例外和现有 apply.before 引用，不增加普通任务的加载要求。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
