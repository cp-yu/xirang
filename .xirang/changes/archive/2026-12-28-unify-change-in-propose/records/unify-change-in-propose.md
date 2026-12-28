---
entity: decision-record
change: unify-change-in-propose
semanticModelFingerprint: 74a1749996b1dee432ac138de924a7257972e17b91a16b75785d8ffca0231623
baseCommit: 8fd31f314fd68376120611aabf3888f155aedc0b
---
schemaVersion: 5
context: change
entries:
  - identity: single-propose-stage
    nature: normative
    decision: accepted
    content: |
      取消 Snack（实现先行形成 Change）这个独立阶段，统一由 Propose 形成或修订完整 Change，无论实现尚未开始、部分完成还是全部完成。不在 Propose 内另设 Snack 模式。Explore 澄清和确认设计，Propose 形成或修订完整 Change，Apply 实施、验证和审查，Archive 交付或放弃。
      设计是否充分，决定是否需要 Explore。对话、代码和实际运行结果都可以提供设计依据，复用已有的决定和证据，只补足真正的缺口；不因已有实现就把实际行为当作用户希望长期保证的行为。
  - identity: plan-remaining-work
    nature: normative
    decision: accepted
    content: |
      统一按本次 Change 的实际工作组织实施目标，原则上也应当记录在形成 Change 之前已经为本次改进完成的工作，不只列剩余工作。用户说明：「后者，因为确实是这个 change 中完成的内容」。核实实现及适用验证证据后，在 Propose Review 中确认完成状态，有充分依据的标为 [x]，尚需实施或验证的保留 [ ]。Design 可以写出哪些部分已完成。用户原话：「这里的话，我倾向于propose的时候可以创建已经完成的任务，在完成审阅之后[x]打上完成标记。 这样也不用新的操作。  design中可以写出来什么完成。」
      已有部分实现时，Propose 保留已确认的完整改进目标，把尚需实施或验证的工作直接列入同一个 Change，供后续落实。不因实现不全而缩小目标、停在报告缺口或要求用户另行切换阶段。不重复实施已完成的工作，不虚构工作，规划不授予实施权限。统一四个 CLI 入口，前三个已经完成并有验证依据，第四个待落实：完整覆盖四个入口，体现已完成的工作和剩余工作。按成果组织，不强制按进度拆分目标。
  - identity: rationale-for-unification
    nature: informative
    decision: accepted
    content: |
      用户提出：「其实 snack 等于 Propose 代码和对话内容就是挺好的 explore 内容了」。确认合并时补充：「按照我的想法的话，如果 snack 的时候有尚未处理的内容，那么其实这一个内容的话，后面也是需要处理的，那在形成 Change 的时候加上它后面做，完全是 OK 的」。
  - identity: shared-handoff
    nature: normative
    decision: accepted
    content: |
      取消 Snack 专有的收尾三选一。Propose 一律按阶段授权交接，已有实现不改变授权的含义。只授权 Propose 时，呈现 Change、剩余工作和就绪情况后停止。已授权 Apply 且整个 Change 就绪时，继续实施剩余工作、验证和审查；没有剩余实施工作时，仍核实已有成果、验证和审查，不重做已经完成的实现。用户明确要求直接归档时，按 Archive 既有规则处理，告知未完成工作及审查情况，保留适用的确认要求。
  - identity: whole-change-review
    nature: normative
    decision: accepted
    content: |
      Proposal 包含已达成的目标，Design 包含已采用的方案，Tasks 记录本次改进的实施目标及其实际处置，保留已有实施目标及其处置。Propose Review 核实后标记完成不代替独立审查。完整审查覆盖完整的改进，不能只看剩余任务。四个入口已实现三个时，Apply 只需实现第四个，但最终审查要覆盖全部四个。把已有实现的起点识别与交接纳入统一流程，已提交的实现以实施开始前的提交为基线，复用现有 CLI 能力。
  - identity: existing-work-in-design
    nature: normative
    decision: accepted
    content: |
      用户认可 Design 可以说明已有实现：「确实能够在 Design 中书写，因为 Propose 写的是当前的情况，那已经完成的呢，也可以写进入。」此处确认的是可说明已完成的部分，不是已选定实施起点的交接载体。
  - identity: existing-work-handoff
    nature: normative
    decision: accepted
    content: |
      已有实现的 Git 范围是 Agent 推进 Change 时需要的工作资料，不是 Change 自身应当持久携带的信息。复用本次 Change 的 Agent Exchange 交接已有实现的范围、可确定的起点提交和判断依据。允许 Propose 为此按需在其中留下工作资料，不把这些资料作为 Change Plan 的必填内容，不新增 Change 级通用元数据机制。
      交接资料只提供依据，不是正式基线。Apply 在实际实施检出核实起点，按既有规则首次记录实施基线或核对已有基线。交接资料不可用时，结合 Change 和 Git 重新核实；无法可靠确定范围时请用户裁决。Review 沿用现有质量记录与委派上下文。
  - identity: exchange-handoff-rationale
    nature: informative
    decision: accepted
    content: |
      在“Change 自身应该持久携带的信息”和“Agent 在推进这个 Change 时需要的工作资料”之间，用户选择后者：「是后者，因为没有必要做那么复杂的工程设计，现在 agent 有足够的能力完成这些内容。」
  - identity: retire-snack
    nature: normative
    decision: accepted
    content: |
      作为破坏性变化直接退役 Snack：移除独立阶段、xirang-snack 入口、snack/reconcile.md 及 snack.before、snack.after 两个 Hook。没有兼容别名，不新增专门针对已有实现的 Hook，不自动迁移旧配置。需要针对已有实现追加指导时，项目可以在适用的 Propose Hook 里写明条件。仍适用的职责归入 Propose 和 Apply。
  - identity: retirement-reason
    nature: informative
    decision: accepted
    content: |
      用户说明没有其他使用方，明确接受破坏性变化：「可以直接退役，然后这一个的话没有其他正在使用，所以 break change 轻松退役即可」。当前项目的两个 Snack 挂接点均无追加指导。原 snack.after 在总结前触发，propose.after 在收尾状态报告后触发，自动映射会改变时机。
  - identity: reuse-existing-mechanisms
    nature: normative
    decision: accepted
    content: |
      Agent 根据统一 Propose 的决定和用户要求保持简单的理由推导并已说明，用户未提出异议：沿用现有 Change Plan 结构与 Propose 的 Decision Record 维护和绑定规则，不保留 Snack 的例外。Exchange 中的交接工作资料不规定专用文件名、字段和格式，不增加 CLI 能力，不改动 Review 取得基线的机制。
  - identity: prompt-propose-description
    nature: normative
    decision: accepted
    content: |
      本次 Change 的提示词修改。用户确认 guidance/skills/propose.md:3-4 的 description 使用以下原文：
      Create or revise a complete Change before, during or after implementation. Resolve design gaps and review the result.
      在发现 skill 时就说明 Propose 也适用于已有实现。设计是否充分是开始编写制品的条件，不是进入 Propose 的前提。
  - identity: prompt-propose-purpose
    nature: normative
    decision: accepted
    content: |
      本次 Change 的提示词修改。用户确认 guidance/skills/propose.md:19 的正文使用以下原文：
      Form or revise a complete Change. Express the confirmed design in the Semantic Delta and Change Plan without inventing material decisions.
      职责定义不枚举设计来源。如何从对话、代码和其他证据取得设计依据在取证环节说明。
  - identity: prompt-propose-evidence
    nature: normative
    decision: accepted
    content: |
      本次 Change 的提示词修改。用户确认 guidance/skills/propose.md:101 使用以下原文：
      Use implementation evidence to understand the current behavior, solution and constraints. Compare the work already done with the confirmed improvement goals to identify what remains to be implemented or verified.
      用户补充：「也不用去特别声明是当前 change 中已经做的一些内容，还是项目已经实现的内容」。Propose 对照改进目标判断还有什么需要实施或验证时，看项目实际已经具备的能力，不要求按来源分类或专门说明。不给 Agent 规定 Git 取证步骤。此处不改变实施基线与审查范围的约定。
  - identity: prompt-propose-permission
    nature: normative
    decision: accepted
    content: |
      本次 Change 的提示词修改。用户确认 guidance/skills/propose.md:44-45 的写入权限和交接措辞。Allowed 保留原有内容，末尾追加分号起的以下原文：
      ; as needed, leave Git evidence in this Change's Agent Exchange to help Apply establish the implementation baseline
      Forbidden 的值改为：
      Implement code, modify the Semantic Model, or write any other project files
      Allowed 统一列明写入范围，Forbidden 不重复维护例外。是否留下 Git 证据按需判断。
  - identity: prompt-apply-baseline
    nature: normative
    decision: accepted
    content: |
      本次 Change 的提示词修改。用户确认在 guidance/skills/apply-change.md:68 的 Preparation 第 5 项后、Resume 前追加以下原文：
      6. If no baseline exists, use Git and any evidence in this Change's Agent Exchange to determine whether any implementation for this Change has already been committed. If so, use the commit preceding that work as `--base <commit>` when recording the baseline. If the starting point remains unclear, ask the user.
      只在首次建立基线时判断；Exchange 是辅助依据。准备时先核实起点，以便使用 worktree 时在转移提交前记录基线。已有基线沿用，纳入未提交改动和委派审查仍按既有规则。
  - identity: prompt-propose-routing
    nature: normative
    decision: accepted
    content: |
      本次 Change 的提示词修改。用户确认 src/core/templates/manifest/registry.ts:28 中 Propose 的 promptMeta.description 使用以下原文：
      Create or revise a complete Change before, during or after implementation.
      该描述生成到 xirang-common 阶段选择表，与已确认的 skill 描述首句一致。Snack 一行随入口退役移除。
  - identity: prompt-common-exchange
    nature: normative
    decision: accepted
    content: |
      本次 Change 的提示词修改。用户确认在 guidance/skills/common.md:40 后补充以下原文，以此替换之前确认的公共定位表述：
      The CLI initializes the Agent Exchange at `.xirang/exchange/<change-name>/` under the original project root. Use it for handoff only when it belongs to the current Change.
      明确 CLI 负责初始化该空间，目录名就是选定的 Change 名，不需要另行命名。仅在归属当前 Change 时用于交接。交接工作资料的文件名和组织方式由 Agent 判断。
structure:
  elements:
    - identity: snack
      removed: true
  relationships:
    - source: snack
      kind: precedes
      target: review
      removed: true
  elementKinds: []
  relationshipKinds: []
