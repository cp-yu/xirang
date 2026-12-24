---
entity: decision-record
change: semantic-model-restructure
semanticModelFingerprint: 572bc22a62a6f664bffd81d50b15f3f620a47f125afa417b39cb288a823d1599
baseCommit: c1e2a9ac40c943a7b35826d03cf168ea5a52b4d0
---
schemaVersion: 5
context: change
entries:
  - identity: preserve-intent-not-fixed-perspectives
    nature: normative
    decision: accepted
    content: |
      重新审视息壤自身 Semantic Model 的拆分时，保留语义对象、推进过程和协作结构各自关注的项目意图，不把现有多角度的层级形式本身当作必须保留的要求。针对 Realization，用户确认：「两个角度所关注的意图必须完整表达，但它们不一定要成为独立分支。只要用户和 Agent 仍能从这些角度理解项目、取得完整依据，就允许采用其他层级组织方式。」
  - identity: perspectives-during-build-and-evolution
    nature: informative
    decision: accepted
    content: |
      用户说明：「多角度是一开始构建的时候需要的，随着不断的增加 change，我感觉这个内容多角度真的是在限制整个 Semantic Model 的演进」。初建时用多个角度发现遗漏的价值，与持续演进时是否要沿用这些角度组织层级，是两个问题。
  - identity: rederive-structure-from-current-product
    nature: normative
    decision: accepted
    content: |
      用户选择从今天的息壤重新推导结构：「暂时放下现有层级，从息壤今天的产品定位和已经形成的项目意图出发，重新推导它应该由什么组成。」然后与讨论时已有的 131 个 Element 对照，判断哪些抽象仍然成立、哪些应该重新组织、哪些规则应该重新确定归属。已有的语义承诺仍然是依据，不是推倒重写。
  - identity: start-from-product-concepts
    nature: normative
    decision: accepted
    content: |
      本次重新推导息壤自身的 Semantic Model，以产品概念为探索起点。用户目前设想：「以产品概念为起点，然后不断地去延伸，然后具体的，最后可能会具体到产品能力上，具体的部分实践描述上」。产品能力和具体实践是可能展开到的内容，尚未确定具体层级或各分支的终点。
  - identity: start-rederivation-now
    nature: normative
    decision: accepted
    content: |
      用户提出、Agent 同意：现在开始重新推导息壤的模型结构，「上下文内容设计原则」作为附加内容一起讨论。用户原话：「那其实完全可以现在开始重新推导模型结构，然后将这个作为一个附加内容开始讨论。」
  - identity: context-design-principles-element
    nature: normative
    decision: accepted
    content: |
      「上下文内容设计原则」单独成为 Element，充分性、注意力效率、自主性留作它的 Section。用户 2026-12-23 原话：「上下文设计原则是非常值得做单独一个 Element，至于其内部的三个性质，目前来看的话，仅仅适合做 Section」。
      用户当时倾向放在 Project Root 之下：「它是整个息壤框架的一个设计原则，确实是 Project Root 以下的内容」。之后又同意父级留到重新推导时决定，因此父级随 first-level-composition 确认。
  - identity: principles-and-concepts-equal-status
    nature: informative
    decision: accepted
    content: |
      用户 2026-12-23 的看法：Semantic Model「会包含产品概念、设计原则、规则约束等内容。并且它们都是可以独立演进的。我觉得它们至少目前来看的话，它们是同一个层级的」。因此设计原则可以与产品概念并列。
  - identity: first-level-composition
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 选择方案 A：活动归到它作用的对象。模型构建归 Semantic Model，Explore 到归档归 Change，第一层不另设推进过程。
      第一层共七项：用户、Agent（见 user-and-agent-placement），以及以下五项，各回答一个问题：Semantic Model（项目意图怎么表达）、Change（一次演进怎么表达和完成）、工作指导（执行者该知道什么、怎么取得；其中只关系到一个对象或阶段的指导跟着它走，见 target-structure）、工作区与配置（怎么用到具体项目里）、上下文内容设计原则（给 LLM 的内容怎么设计）。
      Agent 原先建议八项。用户先后把 Decision Record 归入 Change，提出「参与者这个说法可以隐去」，并指出交互界面的说法已不存在、「cli并不是xirang的主体」，因此撤去这三项。其余各项用户未提出异议。
  - identity: current-structure-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-24 对 131 个 Element 和归档 Change 的核对：
      - 默认总览显示 8 个 Element，其中 4 个只是观察角度（semantic-objects、realization、realization-process、collaboration-structure）。
      - 「整体 Review 默认必需，只有用户明确要求才可跳过」在 9 个 Element 中各自写出：project.root、agent、apply、apply-role、apply-workflow、apply-quality-integration、change-implementation、quality、review。没有 Element 链接到 review。
      - 近似重复的句子对约七成在同一分支内，换分支不改变这个比例。最集中的是 explore、design-exploration、explore-brainstorming、explore-role。重复主要来自同一件事被拆成多个 Element。
      - 改动 2 至 12 个现有 Element 的 50 个 Change 中，只涉及一个分支的占比：现状 18%。方案 A 下，角色都不并入活动 22%，只并入六个阶段角色 28%，Reviewer 与 Optimizer 也归入活动 36%。方案 B（角色都并入活动）30%。
      - 活动与角色分开写始于 2026-07-27 首次 Build，build.md 写的是「distinguish process activities from Agent work roles」。responsible-for 关系中八个角色各自只对应一个活动，Experimenter 没有对应的活动。
      - 按校准后的度量（见 stage-element-consolidation-evidence），explore-role 约四成、project-build-role 五成多的句子在对应阶段或 agent 中有近似表述，其余阶段角色不到一成。文字不同不等于不重复：归档前要告知用户什么、何时须确认，在 archive、archive-role、change-archive 各写了一遍。
      - 角色中也有别处没有的规则，并入时须逐条保留，例如 archive-role 的「归档期间保持相关路径独占」、apply-role 的「必须由用户参与的步骤一次提出」。
      限制：只统计今天仍存在的 Element；重复按文字相似度估算，会漏掉换了说法的重复；共同修改只反映过去的改法，不证明新结构更好用。
  - identity: decision-record-in-change
    nature: normative
    decision: accepted
    content: |
      Decision Record 归入 Change，不列在第一层。用户 2026-12-24 原话：「Decision Record我觉得适合放到Change中，因为他的声明周期就是一个change,或者你反驳我？」Agent 核对使用情况后同意。
  - identity: change-scoped-content
    nature: normative
    decision: accepted
    content: |
      Agent 由 decision-record-in-change 推导，2026-12-24 向用户说明，用户回复时未反对：
      1. Build 仍可使用 Decision Record，以链接引用。只属于 Build 的规则（复制为 Candidate 来源快照、提升后清理）写在模型构建中。
      2. Change 仍只由 Change Plan 与 Semantic Delta 组成。Decision Record 是形成依据，归在 Change 之下不使它成为 Change Artifact。用户 2026-12-18 确认过「Change 直属组成仅为 Change Plan 与 Semantic Delta」，这里按组成理解，不限制 Change 之下还有哪些 Element。
      3. Agent Exchange 按 Change 隔离并随 Change 归档，按同一理由归入 Change，不再放在参与者之下。
  - identity: decision-record-usage-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-24 核对 Decision Record 的归属：
      - 2026-12-18 用户确认把它从 Explore 移到协作结构，因为 Build、Explore、Propose 都使用它。按方案 A，Explore 与 Propose 都归 Change，例外只剩 Build。
      - 本机 ~/Documents/Code 下找到 67 份记录，context 全部是 change。记录机制 2026-10-01 引入后有两次 Build（oce、pi-wechat-bridge），都没有建立 Build Record。
      - Build Record 的能力仍然存在：CLI 接受 context: build，semantic-model-build 与 candidate-commands 规定了它的来源快照、提升与清理。
      - change「Change Artifacts」写明「绑定或共同归档不改变这一边界」，所以生命周期相同不等于成为 Change 的组成部分。
      限制：已丢弃的记录无法统计。
  - identity: roles-follow-activities
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 选择 A：角色跟着它负责的活动走。用户原话：「实际上现在参与者只有agent 用户  reviewer optimizer。   其他的"角色"更多的是某个阶段的责任， 所以我觉得移动到活动，A  参与者这个说法可以隐去。」
      六个阶段角色（explore-role、propose-role、apply-role、archive-role、snack-role、project-build-role）并入各自的阶段，不再是 Element。Reviewer、Optimizer 仍是独立 Element，移到审查和优化之下。
  - identity: user-and-agent-placement
    nature: normative
    decision: accepted
    content: |
      Agent 由 roles-follow-activities 推导，2026-12-24 向用户说明，用户回复时未反对：
      1. 不设参与者，也不设只作统称的 agents。用户和 Agent 直接放在第一层。
      2. Subagent 的共同规则放在 Agent 之下，因为 Change 的阶段和模型构建都会委派 Subagent。
      3. Experimenter 放在 Subagent 之下。用户列举参与者时没有提到它，但 Explore 与 Apply 的指导都会让 Agent 委派它做可行性实验，它不专属某个活动。
      4. 取消 realization「以两个维度完整描述落实」和「允许跨维度语义覆盖」。后者允许活动与角色各写一遍并禁止写成差量，与「归并共同的概念与规则」冲突。
  - identity: view-aids-understanding
    nature: informative
    decision: accepted
    content: |
      用户 2026-12-24 的看法：「让我觉得我之前删除自己的likec4支持，同时删除了view,这个行为好像有点错误，因为这个view，允许提取局部出来看，可以辅助认知整个semantic model。 即使是agent也可以从中收益， 有点类似于软聚类。」
  - identity: view-reintroduction
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 选择 A：重新引入 View 单独开一个 Change，在本次结构确定之后做，先写入 Roadmap。用户原话：「A,这个写到roadmap去，后面做。」
      本次先按「层级只表达归属，观察角度交给 View」决定结构，并记下需要哪些 View。本次不实现 View。
      Agent 提出的设想，留给该 Change 确认：View 从一个角度选出一组 Element，并说明这个角度用来看什么。同一个 Element 可以出现在多个 View 中。View 不承载规则，不改变归属，不含布局等画图字段。用户和 Agent 都通过 CLI 读取。它只是阅读入口，不能当作影响范围的完整清单。先用小实验确认它对 Agent 有没有用。
  - identity: view-removal-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-24 核对 View 的删除经过：
      - 归档 Change 2026-12-20-cli-naming-unification 删除了 Semantic Browser、LikeC4 和 View。用户当时说「如果真的没有怎么使用的话，我觉得是可以拆离」，并请 Agent 确认。Agent 只核实了息壤仓库，那里只有 1 份 View。
      - 本机 ~/Documents/Code 下 12 个项目共有 35 份 View，文件都还在。8 份选全部 Element，27 份选局部。6 份在创建后修改过，没有失效的 identity。是否经常查看无法得知。
      - 删除前只有 Browser 使用 View 的选择范围。arch 命令不能按 View 读取，指导也没有让 Agent 用 View 理解模型。Agent 从中受益是新能力，尚无实验证据。
      - 结构分解指导中的一句随之删除：「when grouping merely presents the same set of concepts, use a View instead of duplicating Elements or Contracts.」
      - 按 current-structure-evidence 的同一批 50 个 Change 估算，采用新结构后仍有约三分之二涉及多个分支。
  - identity: candidate-views
    nature: normative
    decision: pending
    content: |
      定结构时记下的 View 需求，留给重新引入 View 的 Change：
      - 推进过程：模型构建，以及 Explore 到归档各阶段。
      - 参与者：用户、Agent、Reviewer、Optimizer、Experimenter。
      - CLI 命令：分散在各对象之下的全部命令。
      一并决定：默认分解方法 guidance/references/model/decomposition.md 仍教其他项目用 perspective Kind 表达角度。息壤自身不再使用它之后，是否继续这样教。本次不改这份指导。
  - identity: commands-follow-objects
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 确认命令跟着它操作的对象走，CLI 不作为 Semantic Model 中的主体。用户原话：「其实现在没有所谓的交互界面说法了，只有cli程序，本来是有likec4所以才有的。  然后本来单独一个cli想要在semantic model归纳处理，好像不算是非常正确的行为，这个是在实现层面是统一处理的。但是在semantic model层面，完全可以分散到各个地方，不同的地方有不同的程序化支持需求，cli并不是xirang的主体。  所以完全可以跟着对象走。 semanticm model不需要列出全部命令，完全可以view中处理，也可以一个单独的文档（备忘）呈现」
      据此：
      - arch 命令归 Semantic Model，candidate 命令归模型构建，record 命令归 Decision Record，status、check、expected 等归 Change，归档和质量的命令留在原处。
      - 不再设 interaction-surfaces、cli、deterministic-operations，它们的内容并入对应的对象。所有命令共用的规则见 shared-result-rules。
      - Neovim 的内容移出模型，见 neovim-out-of-model。
      - Semantic Model 不列出全部命令。
  - identity: command-placement-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-24 核对 CLI 命令的归属：
      - 现在两种放法混用：change-archive、change-sync、quality-cli、quality-writeback 跟着活动，其余在 cli 之下。
      - 「一份记录至多绑定一个 Change」在 decision-record、decision-record-operations、deterministic-operations 各写了一遍。
      - deterministic-operations 有 29 节，按 Agent 的归类，25 节只针对一个对象：Semantic Model 10、Decision Record 5、模型构建 4、归档 3、Change 2、质量 1。
      - 改动 2 至 12 个现有 Element 的 50 个 Change 中，只涉及一个分支的有：A 21 个（42%），B 16 个（32%）。deterministic-operations 与 cli 按改到的 Section 归类。
      - 选 A 后，Change 之下约有一半的 Element（131 个中 63 个，角色并入前）。
      限制同 current-structure-evidence。
  - identity: command-list-and-leftovers
    nature: normative
    decision: accepted
    content: |
      Agent 由 commands-follow-objects 推导，2026-12-24 向用户说明，用户回复时未反对：
      1. 全部命令的清单使用已有的 docs/cli.md，不另建文档。现有 51 个命令中，它至少有 7 个完全没提到（arch query、arch search、arch impact、arch plan-remove、candidate init、record rename、record discard），本次一并补上。
      2. 命令补全（completion-command）归工作区与配置。
      3. command-reference-consistency 归工作指导，与 framework-identity「CLI 命令引用 SHALL 一致」合并。
  - identity: shared-result-rules
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 选择 A：所有命令都要遵守的规则（怎样判断调用成功、截断或不完整须标明、诊断说明问题与影响、非交互调用缺少授权时报错而不擅自执行等）放在「上下文内容设计原则」之下，单独设一个 Element「结果与诊断」。模型只写要求，JSON 字段名、错误码构成等格式细则写入 docs/cli-conventions.md，由该 Element 引用。
  - identity: shared-result-rules-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-24 核对 cli 的共用规则：
      - cli 有 13 节。两节 Neovim 审阅规则和「Semantic Delta 制品标识」属于 Change，「配置发现与只读检查」属于工作区与配置，前两节与 project.root「CLI 与运行时 Agent 的分工」重复。其余为共用规则及示例。
      - 共用规则来自 2026-12-18-cli-output-comprehensibility：各命令自行决定输出形式，Agent 把完整的 children 列表当成被改动的子元素，多花约 3 轮查询才弄清。
      - 上下文内容设计原则已写明适用于「CLI 为 Agent 组织的查询结果、诊断与后续操作指引」。
      - 用户 2026-12-22 确认「约束项目产出的长期要求归 Semantic Model，例如提示词写作原则、跨平台要求、CLI 行为」，「细则可放在文档中，由负责的 Element 引用，例如 docs/cli-conventions.md」（归档记录 semantic-model-in-explore.md 的 output-versus-process-placement）。
  - identity: change-internal-structure
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 提出：「Change Plan、Semantic Delta、Decision Record、Agent Exchange 、Workflow(需要确认是否是这个术语， 包含了explore propose apply arhive  snack)   查看和校验change的命令应该是散开的，不用独立的element。  我觉得这样可能好一些。 不过你可以评估一下。」
      Agent 评估后同意并说明理由、代价与命令去处，用户 2026-12-24 回复时未反对：
      1. Change 之下五项：Change Plan、Semantic Delta、Decision Record、Agent Exchange，以及 Change Lifecycle，其下为 Explore、Propose、Snack、Apply、Archive。审查与优化在 Apply 之下。
      2. Change Lifecycle 由现有的 change-realization 移到 Change 之下而成，承载阶段的先后、往返和两种形成方式，其 Definition 依次写出各阶段，因为默认总览只展开两层，看不到阶段自己的 Definition。
      3. 撤去 change-formation、intent-first-path、implementation-first-path、change-implementation，独有的规则并入 Change Lifecycle 和对应阶段。
      4. 查看与校验的命令散开：new change、list、show 与 check 的入口写在 Change 自己的 Contract；check 查什么写在被查的制品（Semantic Delta、Tasks、Decision Record）；expected 与 delta writeback 归 Semantic Delta；status 归 Change Lifecycle；Neovim 移出模型，见 neovim-out-of-model。
      5. 内容边界：制品写它是什么、包含什么、怎样算有效；阶段写谁在什么时候做什么、怎样判断和交接。
      6. 不修订 authoring.md「use one decomposition dimension per sibling set」：五项都回答一次演进包含什么，各阶段另成一组。
      原先比较的两种分法（十项平铺；保留形成、实施、归档三段）不再采用。
  - identity: change-structure-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-24 核对 Change 内部的分法：
      - 从 Project Root 往下数，explore、propose、snack 在第 6 层，apply 第 5 层，archive 第 4 层，explore-brainstorming 第 8 层。默认总览（definitionDepth: 2）只展开两层，看不到任何阶段。
      - 按校准后的度量，五个中间层只有约 27%（17/62）的句子在其他 Element 中有近似表述，其余多为独有内容，撤去时须逐条安排去处。
      - 改到 Change 内至少两个 Element 的历史 Change，按总规模不超过 12、20、30 个 Element 分别统计。模块度：A 0.22、0.19、0.16；B 0.30、0.26、0.21；先分制品与推进两组 0.10、0.09、0.07。平均触及组数与随机分组之比，越低越好：A 0.71、0.69、0.70；B 0.68、0.74、0.77；两组 0.78、0.81、0.82。A 与 B 分不出高下，先分两组最差。
      - Apply 与质量一起修改 17 次，是最常一起修改的一对（不超过 20 个 Element 的 48 个 Change）。
      - 「同级一个维度」来自用户 2026-11-11 所说「用户所自定义的拆解方法，实际上需要在我的框架下完成。 而我的框架的基础就是这里的 MECE  BF。」。2026-12-18 的 enduring-model-authoring 去掉了 MECE 与强制广度优先，保留了同级一个维度。
      限制同 current-structure-evidence。
  - identity: change-workflow-term-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-24 核对 workflow 一词：
      - 2026-12-19 用户以「Yes，这里的话要区分清楚」确认：workflow 只表示某个阶段内部的执行流程，整个 Change 生命周期写 Change Realization，不写 change workflow。当时这个词混有四种用法，Agent 指出用它称呼阶段或 skill 是 OpenSpec 的叫法。
      - 条件已经变化：上级概念 Realization 随新结构取消；三个 *-workflow Element 没有被任何 Element 链接，也没有关系。
      - 用户 2026-12-22 说「没有必要走 workflow」，指的是整个过程。
      - 生成的指导从未使用 Change Realization。
  - identity: stage-element-consolidation
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 选择 A：「A  然后这里后面再看是否拆分element.」即先按下述标准合并，合并后再看其中偏长的 Element（如 Explore）是否需要拆分。
      每个阶段或活动一个 Element，只有自身含义独立、需要单独查找或引用的概念保留为下级，这是 authoring.md 现有的标准。其他分支（如模型构建）也按这个标准处理。涉及的 40 个 Element 归并为 14 个（名称暂拟）：
      - Explore：explore、design-exploration、explore-brainstorming、explore-role。
      - Propose：propose、propose-workflow、artifact-authoring、propose-review、propose-role。
      - Snack：snack、snack-workflow、snack-role。
      - Apply：apply、apply-workflow、recovery-protocol、task-decomposition、apply-role，以及 quality「实施完成的判断」。
      - 审查：review，以及 apply-quality-integration、quality、quality-orchestration、quality-execution-model 中组织审查、处置发现和复审的内容。
      - Reviewer：reviewer、reviewer-protocol。
      - 优化：optimization、optimization-execution、optimizer-smells，以及上述四个编排类 Element 中关于优化的内容。
      - Optimizer：optimizer、optimizer-protocol、optimizer-findings。
      - 质量记录：quality-cli、quality-writeback，以及 quality「质量事实与历史」。由审查与优化共用。
      - 委派：assignment-commands。由审查与优化共用。
      - Archive：archive、archive-role、change-archive。
      - 应用 Semantic Delta：change-sync。
      - Decision Record：decision-record、decision-record-mechanism。
      - Decision Record 的命令：decision-record-operations。
      quality 不再作为一层，审查与优化直接在 Apply 之下。合并须逐个 Section 核对，不丢失承诺。
      未采用 B：只并入已决定的 5 个角色和 3 个 *-workflow，其余保留并删去重复的话。留下的几个 Element 边界难以说清，重复会再长出来。
  - identity: stage-element-consolidation-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-24 统计，已决定并入的角色与 *-workflow 不计入前两项：
      - 改到同组 Element 的历史 Change 中同时改至少两个的：Explore 17/28，审查与编排类 26/33，优化 11/18，Apply 15/35，Archive 9/23，Propose 2/36。这是合并的主要依据。
      - 近似重复的句子：Explore 三个 Element 18%，审查与编排类 9%，优化 6%，Propose 3%，Archive 2%，Apply 1%，Decision Record 1%。
      - 上一项最初报给用户的是 30%、23%、21%、8%、11%、7%、8%，用户据此选择 A。复查发现旧度量把短标题和只共用固定用语的句子也算作重复；校准后的度量去掉标题与术语、只比较实质用语，抽查 20 对有 18 对确实讲同一件事。
      - 40 个中有 30 个是下级，被组外 Element 链接的只有 optimization-execution、decision-record-mechanism、decision-record-operations。
      - 「方案采纳不证明技术可行」一句在 explore、design-exploration、explore-brainstorming 中一字不差。
      - 按句子字数并去掉近似重复估计，合并后 Explore 约 1.26 万字，Propose、审查、Apply 各约 1 万字；现有最长的 cli 约 1.05 万字。arch query 只能读取完整 Contract。
      局限：Propose 的合并依据主要是没有单独引用；链接少不等于没有人单独查找。
  - identity: status-schema-field
    nature: normative
    decision: accepted
    content: |
      status 输出中表示项目模式的 workflow 字段改名为 schema，与 .xirang/config.yaml 的键一致，取值不变。Agent 推导的默认，向用户说明后用户 2026-12-24 未反对。
      涉及 src/commands/artifact-workflow.ts、test/commands/artifact-workflow.test.ts、artifact-workflow-commands、propose-workflow，以及 guidance/skills/propose.md 第 108 行（不改名，直接删去，见 prompt-wording-changes）。
  - identity: implementation-description-handling
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 以「可以的。」同意按下表处理不属于「息壤应该是什么」的 5 个 Element。标准：模型只写用户和 Agent 看得到的结果，代码怎样实现由代码和测试说明。
      - completion-introspect：移除。以下结果并入 completion-command：隐藏的命令和选项不出现；有限定取值的选项和参数补全其取值，例如 quality assign 的 review、opt；参数按所需对象补全。
      - completion-command：改写。删去讲代码结构的 7 个示例（Shell-specific generators、命令树运行时反射、Shell-specific installers、Factory pattern for shell selection、Dynamic completion providers、Type-safe shell detection、运行时反射取代静态注册表）和讲测试写法的 4 个示例（Generator output verification、Mock shell environment、Installer simulation、Cross-shell consistency），其中用户看得到的结果先核对是否已有规则承载。
      - artifact-graph：移除。四个制品的依赖次序、怎样算完成、项目不能覆盖内置定义写入 Change；ready 与 blocked 写入 Change Lifecycle。
      - instruction-loader：移除。指导文件缺失时报错并指明制品与路径，写入工作指导；其余与 status-command、shared-references 重复。
      - delivery-validation：移出模型。README「Root tests」没有写到的部分放进 scripts/README.md，它与 framework-identity 的 validates 关系随之移除。
  - identity: implementation-description-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-24 核对：
      - .xirang/config.yaml 要求 Change 涉及描述具体实现的 Element 时，先与用户讨论保留、改写还是移除。
      - 用 src 中的标识符和依赖库名扫描 131 个 Element，内部实现集中在 completion-command、completion-introspect、artifact-graph、instruction-loader；其余只写到字段名或示例路径。扫描可能漏掉不带标识符的实现描述，逐个对照时再查。
      - completion-command 共 48 个示例，占全文约 1.15 万字。
      - 模型写到的 COMMAND_REGISTRY 与 FileDefinition 在 src 中已不存在。
      - delivery-validation 没有被任何 Element 链接；test/unit/test-suite.test.ts 只检查测试文件的归组，并发上限与性能比较的要求没有测试覆盖。
      - 用户 2026-12-22 已确认：约束项目产出的长期要求归 Semantic Model，约束工作过程的要求不归模型，细则可放在文档。
  - identity: whole-project-commitments
    nature: normative
    decision: accepted
    content: |
      对整个项目都成立的两条承诺写入 project.root，因为只有它的 Definition 覆盖全部适用对象。Agent 推导的默认，向用户说明后用户 2026-12-24 未反对。
      1. 息壤在 Windows、macOS 和 Linux 上行为一致。命令怎样定位和写出路径写在结果与诊断，project.root 指向它，见 command-path-rule-placement。其他 Element 只保留各自的差异：相对哪个根目录定位、是否拒绝符号链接、文件名大小写是否必须匹配。path.join 等实现方式不写入模型，.xirang/config.yaml 已有要求。
      2. 不采集、不发送使用数据。
      检验结果见 principle-reading-results：不采集使用数据的承诺 3 次都读到；路径规则写在 project.root 时 3 次都没读到，因此移到结果与诊断。
  - identity: target-structure
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 以「yes」确认：131 个 Element 对到新结构后为 64 个（确认时为 65 个，随后按 neovim-out-of-model 移出 Neovim 审阅），名称与层级如下。冒号后是内容来源，「部分」表示按 Section 拆出。呈现给用户的是名称与层级，标识见 element-identities，逐个 Section 的去处见 section-destinations。
      - 息壤（project.root）：project.root、部分 framework-identity、部分 cli、部分 realization、部分 semantic-objects
        - Semantic Model（semantic-model）
          - 模型结构（model-structure）：部分 semantic-model、semantic-validation、arch-check
            - Hierarchical Elements（hierarchical-elements）
              - Element Declaration（element-declaration）
              - Element Contract（element-contract）
                - Section（section）：section、mechanism-expression-authoring
                - Example（example）
            - Metamodel（metamodel）：metamodel、element-kind、relationship-kind
            - Relationships（relationships）：relationships、relationship-semantics
          - 模型读取（model-reading）：model-reading-guidance
            - arch outline（arch-outline）
            - arch query（arch-query）
            - arch search（arch-search）
            - arch impact（arch-impact）
            - arch plan-remove（arch-plan-remove）
          - 模型构建（semantic-model-build）：semantic-model-build、project-build-role
            - Candidate（candidate）：candidate、candidate-commands
        - Change（change）：change、show-command、list-command、部分 check-command、部分 artifact-workflow-commands、部分 artifact-graph
          - Change Plan（change-plan）
            - Proposal（proposal-document）
            - Design（design-document）
            - Tasks（tasks-document）：tasks-document、部分 check-command
          - Semantic Delta（semantic-delta）：semantic-delta、semantic-delta-entry、部分 check-command
            - Expected Semantic Model（expected-semantic-model）：expected-command、部分 cli
          - Decision Record（decision-record）：decision-record、decision-record-mechanism
            - Decision Record 的命令（decision-record-operations）
          - Agent Exchange（agent-exchange）
          - Change Lifecycle（change-lifecycle）：change-realization、change-formation、intent-first-path、implementation-first-path、change-implementation、status-command、change-progress-overview、部分 artifact-workflow-commands、部分 artifact-graph
            - Explore（explore）：explore、design-exploration、explore-brainstorming、explore-role
            - Propose（propose）：propose、propose-workflow、propose-review、propose-role
            - Snack（snack）：snack、snack-workflow、snack-role
            - Apply（apply）：apply、apply-workflow、recovery-protocol、task-decomposition、apply-role、部分 quality
              - 质量记录（quality-record）：quality-cli、quality-writeback、部分 quality
              - 委派（delegation）
              - 取证与诊断（evidence-and-diagnosis）：quality-collaboration-guidance、failure-diagnosis-guidance
              - 审查（review）：review、apply-quality-integration、quality、quality-orchestration、quality-execution-model
                - Reviewer（reviewer）：reviewer、reviewer-protocol
              - 优化（optimization）：optimization、optimization-execution、optimizer-smells
                - Optimizer（optimizer）：optimizer、optimizer-protocol、optimizer-findings
            - Archive（archive）：archive、archive-role、change-archive
              - 应用 Semantic Delta（semantic-delta-application）
        - 用户（user）
        - Agent（agent）
          - Subagent（subagents）：subagents、subagent-self-read
            - Experimenter（experimenter）
        - 工作指导（guidance）：guidance、command-reference-consistency、部分 framework-identity、部分 instruction-loader
          - 写作（writing）：部分 guidance、部分 authoring-conventions、部分 project-config-loading、部分 propose、部分 decision-record-mechanism
            - 模型写作（model-authoring）：authoring-conventions、business-specification-standard
            - Change 写作（change-authoring）：artifact-authoring、部分 propose、部分 propose-workflow、部分 snack、部分 snack-workflow、部分 change、部分 change-formation、部分 authoring-conventions
          - Agent 工作台（agent-workbench）：agent-workbench-projection、agent-tool-integration、tool-paths、tool-invocation-references
            - Skill（skill-generation）
            - Subagent 制品（subagent-generation）
            - 共享 Reference（shared-references）
          - 扩展（extensions）：extensions、extension-mechanism
            - Git 扩展（git-extension）：git-adapter、branch-isolation
        - 工作区与配置（workspace-and-configuration）：project-tooling-configuration
          - 工作区（workspace）：workspace-init-update、workspace-init、workspace-update、部分 framework-identity
          - 项目配置（project-config）：project-config-loading、project-config-management、部分 cli
            - 项目配置的命令（config-command）
          - 全局配置（global-config）：global-config、部分 config-command
          - 命令补全（completion-command）：completion-command、部分 completion-introspect
        - 上下文内容设计原则（context-design-principles）：部分 project.root
          - 结果与诊断（results-and-diagnostics）：部分 cli、部分 deterministic-operations
      撤去的统称层为 semantic-objects、realization、realization-process、collaboration-structure、participants、agents、interaction-surfaces，独有内容的去处：扩展只追加指导归扩展；分工与职责外发现的反馈归 Agent 与 Subagent；跨检出交接归 Agent Exchange；跨阶段传递决定归 Decision Record；界面不构成语义来源归结果与诊断。
      delivery-validation 与 neovim 移出模型；instruction-loader、completion-introspect、artifact-graph 按 implementation-description-handling 处理。
      随这棵树一起确认的归属：
      1. Semantic Model 下分结构、读取、构建三项，三个组成部分与校验规则收进模型结构，使同级都回答「关于模型要规定什么」。
      2. 只关系到一个对象或一个阶段的指导跟着它走：模型读取只关系到 Semantic Model，并与 arch 命令放在一起；取证与诊断以及 guidance「代码退役指导」只用于 Apply 及其中的审查和优化。几个对象共用的方法放在工作指导，目前只有写作。
      3. Expected Semantic Model 单独成项。它是概念，expected 命令写在其中，与「查看和校验 Change 的命令不设独立 Element」不冲突；18 个 Element 提到它，目前没有 Element 专门说明它是什么。
      4. 扩展归工作指导，因为它在指定时机追加指导。历史上它与工作指导、配置一起修改的次数相近（10 与 9），不能据此区分。
      5. framework-identity 拆开：唯一命令与兼容边界归 project.root，.xirang 目录归工作区，命令引用一致归工作指导。
      6. 写作放在工作指导之下，分模型写作与 Change 写作。用户 2026-12-24 先指出「semantic model包含了写作，我感觉写作 change和semantic model都有，但是确实是不同的适配，两个写作element可以。  不过看现在的结构，不像是有Change的写作element.」，后提出「Change 写作，感觉不如直接放到工作指导下面有写作，写作包含semantic model的写和change的写？  你觉得呢？ 或者有没有更好的形式？」。Agent 查证后同意，用户确认：
         - 写作承载几类文档共同的要求，适用于 Semantic Model、Change 制品与 Decision Record：自然语言按 proseLanguage，结构标记与标识符保留原文；没有参与讨论的读者也能读懂；修订时保留仍成立的内容、条件与原话；配置、指导和推导过程不写进成稿。这些要求目前分散在 guidance、authoring-conventions、project-config-loading、proposal-document、design-document、propose、decision-record-mechanism 等处。
         - 模型写作：语义本身怎样表达，包括 Definition、Contract、示例、层级，以及归并共同的概念与规则。
         - Change 写作：按确认的意图分析影响、确定要改哪些 Element；长期要求写进 Semantic Delta，只约束本次的写进 Change Plan；按 proposal、design、Semantic Delta、tasks 的次序写，每份先读定义、指导和模板；修订时保留已有进度与用户决定跳过的事项。Semantic Delta 里的模型内容按模型写作。
         - 单份制品包含什么、怎样算有效，由该制品规定；Decision Record 的条目写入标准只有一处使用，留在 Decision Record。
         - 理由：有实在的共同要求，写作不是只作统称的层；Propose 与 Snack 写 Change 时两种写作都要用；Change 之下仍是 change-internal-structure 已确认的五项。代价是从 Semantic Model 和 Change 的分支里看不到怎么写，须各自链接过来。
         - 比较过的其他形式：分别放在 Semantic Model 与 Change 之下，共同要求没有归属，Change 也会变成六项；读取与取证也一并移到工作指导，会使读取方法与 arch 命令分开。
         - 历史修改不能区分位置：改到模型写作的 18 个 Change 中，13 个也改到 Change 的写法，13 个也改到模型结构，14 个也改到工作指导与交付。
         - 现行指导中被两个以上阶段或角色共用的 17 份参考指导和 12 个片段逐一对到新树，原先只有 artifact-write-entry、change-impact-analysis 没有合适的去处，现归 Change 写作。
      随之修订 AGENTS.md「Realization」一节与 docs/glossary.md 中的相应说法。
  - identity: decomposition-method-wording
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 以「ok」确认以下措辞。.pi/skills/xirang-project-decomposition/SKILL.md 全文重写为：

          ---
          name: xirang-project-decomposition
          description: 形成或重组息壤 Semantic Model 的层级时，决定内容归到哪里、怎样划分 Element。
          ---

          # 息壤的分解方法

          第一层是理解息壤所需的产品概念，以及贯穿全局的原则。其余内容归到它所属的概念之下：

          | 内容 | 归到哪里 | 例子 |
          |---|---|---|
          | 活动 | 它作用的对象 | 模型构建归 Semantic Model；Explore 至 Archive 归 Change |
          | 角色 | 它承担的活动；不专属某个活动时归 Agent | Reviewer 归审查；Experimenter 归 Agent 之下的 Subagent |
          | 命令 | 它操作的对象 | `xirang record` 归 Decision Record |
          | 指导 | 它服务的对象或阶段；几个对象共用时归工作指导 | 取证与诊断归 Apply；写作归工作指导 |
          | 对整个项目都成立的承诺 | `project.root` | 跨平台行为一致 |

          划分 Element 时：

          - 一个阶段或活动用一个 Element 完整描述，包括谁来做、怎样推进、怎样判断和交接；其中需要单独查找或引用的概念才另设下级。
          - 同级 Element 都回答关于父级的同一个问题。例如，Change 之下都回答「一次演进包含什么」。
          - Element 表达用户和 Agent 看得到的概念与结果。CLI、代码模块和文件目录是实现上的分组，不据此设 Element。

      理由：原文规定的 semantic-objects、realization、realization-process、collaboration-structure 四个分支已确定撤去，保留会使 Agent 按旧分支组织内容。新文只写归属规则，不列分支清单，分支由模型本身给出。各条规则来自已确认的 commands-follow-objects、roles-follow-activities、target-structure、stage-element-consolidation、whole-project-commitments 与 implementation-description-handling。

      随之删除 authoring-conventions「结构分解方法」中复述旧维度的半句「本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度」，保留「项目专属划分不成为所有项目默认要求」。
  - identity: neovim-out-of-model
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24：「然后补充一个信息neovim的内容不用记录到当前semantic model，因为本质上这个是对外提供的工具接口。」与用户 2026-12-16 的说法一致：「当前仓库只是提供了一个接口，使得外部可以比如使用 Neovim，然后 write 回来。但具体是否使用 Neovim 或者其他软件，我觉得并不应该被限制」。
      据此移除 Element neovim、关系 neovim consumes cli，以及 cli 中「提供 Neovim Change 审阅投影」「写回 Neovim 的目标模型微调」两节里关于 Neovim 和接口格式的内容。插件的行为由 integrations/nvim/README.md 说明，接口用法由 docs/cli.md 说明，两者已经存在。插件代码与测试不受影响。
  - identity: editor-interface-commitment
    nature: normative
    decision: accepted
    content: |
      Agent 推导的默认，2026-12-24 向用户说明后，用户回复时未反对。Neovim 与编辑接口的细节都不写进模型。Expected Semantic Model 只保留一句不限编辑器的能力：外部工具可以读取活动 Change 改动前后的完整模型，并把微调写回 Semantic Delta。写入前校验与失败时不改原文件由 project.root 的一般承诺覆盖；字段、格式和不支持的修改怎样列出，只写在 docs/cli.md。
      保留这一句的理由：它是用户 2026-12-16 说明的项目意图（「当前仓库只是提供了一个接口」），并让修改该命令的 Agent 知道有外部工具依赖它。
  - identity: section-destinations
    nature: normative
    decision: accepted
    content: |
      Agent 2026-12-24 逐个核对 713 个 Section 后拟定，向用户说明后，用户回复时未反对。未列出的 Section 随所在 Element 归入 target-structure 所定的新 Element；归多处的按段落拆开。
      共 681 个有去处，32 个不再保留：13 个只描述已撤去的统称层怎样组织；5 个讲代码实现或测试写法；14 个移到文档（Neovim 6 个、交付验证 7 个、CLI 命名 1 个，后者已由 docs/cli-conventions.md 承担）。
      - agent：「按用户意图修改项目配置」归项目配置；「质量编排与完成判断」归审查、Apply。
      - agents：「依据与推进职责」归Agent；「分工与反馈」「Key Examples」归Agent、Subagent。
      - apply-quality-integration：「Business Logic」「Key Examples」归审查、优化、Apply；「Edge Cases and Exception Handling」归审查、优化。
      - artifact-graph：「Build Order Calculation」「Completion Check」不保留；「State Detection」「Semantic Model 制品图」「Change 制品定义加载」归Change；「Ready Artifact Query」「Blocked Query」归Change Lifecycle。
      - artifact-workflow-commands：「Scope and Non-goals」「Edge Cases and Exception Handling」归Change；「Business Logic」「Key Examples」归Change、Change Lifecycle。
      - authoring-conventions：「Progressive Rigor」归Change 写作；「Header-Based Section Identification」归Semantic Delta；「变更内 Contract 表达目标稳态」归Semantic Delta、写作；「semantic-model instruction 区分结构 token 和填充 prose」归写作；「Change Review 使用统一 Diff IR」归Expected Semantic Model；「Verb–Noun CLI Command Structure」移到文档。
      - change-formation：「产出完整 Semantic Delta」「产出适用的完整 Change Plan」归Change 写作。
      - change-sync：「Target compiler 清空 Contract 时保留 Element Declaration」归Semantic Delta、应用 Semantic Delta。
      - check-command：「Scope and Non-goals」「选择与输出」归Change；「Business Logic」「Edge Cases and Exception Handling」归Semantic Delta、Decision Record；「任务目标校验」归Tasks；「Key Examples」归Semantic Delta、Tasks、Decision Record、Change。
      - cli：「提供一致可复现的操作」「保持非交互输出简洁」「命令帮助」「按现行格式诊断制品」「诊断与下一步行动」归结果与诊断；「保持 Agent 与 CLI 职责分离」「命令执行与使用隐私」归息壤；「提供 Neovim Change 审阅投影」「写回 Neovim 的目标模型微调」移到文档；「统一结果与诊断通道」归结果与诊断、工作区、文档；「配置发现与只读检查」归项目配置；「Key Examples」归结果与诊断、工作区、息壤；「Semantic Delta 制品标识」归Semantic Delta。
      - collaboration-structure：「协作结构维度组织」不保留。
      - completion-introspect：「从 Commander.js 命令树反射生成 CommandDefinition 数组」「positionalType 通过集中式 Map 注入」归命令补全；「introspect 输出与补全脚本生成器接口兼容」「防漏测试确保 positionalType 完整性」不保留。
      - config-command：「Business Logic」「Edge Cases and Exception Handling」「Key Examples」归项目配置的命令、全局配置。
      - decision-record-mechanism：「条目写入标准」归Decision Record、写作。
      - delivery-validation：「版本化 Nix 交付面」「跨平台 GitHub 验证」「交付声明跟随可执行配置」「Scope and Non-goals」「Business Logic」「Edge Cases and Exception Handling」「Key Examples」移到文档。
      - deterministic-operations：「对模型和 Change 提供结构化操作」归模型读取、Expected Semantic Model、结果与诊断；「原子提升 Candidate」「Comparison 不参与 Review Digest」「区分初始化来源与 current Semantic Model Comparison」「current Semantic Model 存在时生成 Promotion Diff」归Candidate；「在 Sync 前完整验证」「最小重写 Sync 单元」归应用 Semantic Delta；「Sync 失败完整回滚」归应用 Semantic Delta、Archive；「持久化验证证据」归质量记录、委派；「序列化是 IR 的确定性函数」「固定 Frontmatter 键顺序」「排序 Relationship Entries」「验证序列化往返属性」「规范化无权威顺序集合」「保留 Contract 条目顺序」「规范化散文比较」「排除非语义存储信息」「拒绝 Legacy Declaration Summary」归模型结构；「完整处理 Element Definition」归模型读取、模型结构；「隔离受控文件路径」「返回记录校验与上下文变化」「提供稳定 Record JSON Contract」「管理 Decision Record 生命周期」归Decision Record 的命令；「通过 Show 与 List 呈现 Change 编译结果」归Change；「使用 Verb-first CLI 与 Element Contract 术语」归结果与诊断；「核对记录的已确认结构」归Decision Record、Candidate；「以 check 校验 Change、以 expected 呈现改动」归Change、Expected Semantic Model；「以实体标识输出差异」归Expected Semantic Model；「Key Examples」归模型读取、Expected Semantic Model。
      - explore-brainstorming：「仅在结构设计中应用项目拆分指导」归模型写作、Explore。
      - framework-identity：「CLI 可执行命令 SHALL 为 xirang」「不提供迁移兼容层」「Package.json bin entry SHALL 为 xirang」「CLI 向后兼容边界」「跨平台路径处理」归息壤；「项目工作区 SHALL 为 .xirang」「工作区目录结构 SHALL 完整」归工作区；「CLI 命令引用 SHALL 一致」归工作指导；「Key Examples」归息壤、工作区。
      - guidance：「按需取得」归工作指导、写作；「代码退役指导」归取证与诊断。
      - instruction-loader：「Change Context Loading」不保留；「Status Formatting」「Artifact current state projection」归Change Lifecycle；「制品写作指导加载」归工作指导；「向 Agent 工作台交付静态制品指导」归共享 Reference。
      - interaction-surfaces：「维护项目与工具集成」「提供确定性操作」不保留；「不构成语义来源」归结果与诊断。
      - neovim：「Scope and Non-goals」「Business Logic」「Edge Cases and Exception Handling」「Key Examples」移到文档。
      - participants：「由用户与 Agents 组成」「通过 Interaction Surfaces 操作」不保留；「用户保留意图与关键授权」归用户；「Agents 依据语义与证据推进」归Agent。
      - project-config-loading：「Business Logic」归项目配置、写作。
      - project.root：「维护全局语义不变量」归模型结构、模型写作；「证据门禁的源提升」归Candidate、模型构建；「上下文内容设计原则」归上下文内容设计原则。
      - propose：「编写完整 Semantic Delta」「编写完整 Change Plan」归Change 写作；「遵循共享 Contract 语义」「编写完整 Definition 目标态」「写明保证的适用边界」归模型写作。
      - propose-workflow：「仅在 Propose 形成结构目标时应用拆分指导」归模型写作；「Propose 使用制品定义先行写作」「影响分析与目标编译」归Change 写作。
      - quality：「实施完成的判断」归Apply；「质量事实与历史」归质量记录。
      - quality-collaboration-guidance：「质量协作与协议交付」归审查、工作指导；「按处置对象读取复审指导」归审查、优化。
      - quality-orchestration：「Subagent 超时和等待规则」归Agent、审查。
      - realization：「通过 Semantic Model Build 构建模型」「通过 Change Realization 落实变更」「Participants 承担协作职责」「Interaction Surfaces 提供操作支撑」「以两个维度完整描述落实」「允许跨维度语义覆盖」不保留；「Extensions 注入阶段知识」归扩展；「在授权范围内协作」归Agent、Subagent；「共享本地交接资料」归Agent Exchange；「跨阶段的决策依据」归Decision Record。
      - realization-process：「推进过程维度组织」不保留。
      - semantic-model：「使用稳定 identity」「使用 Element 存储单元」「使用 Metamodel 存储单元」「使用 Relationship 列表容器」「自声明实体类型」「约束 Identity 语法」「保持 Kind Identity 全局唯一」「不回写生成期结构」「只以 Identity 建立引用」「建立 Identity Source Index」「保持文件组织非规范」「保持 Section Name 唯一」「验证 Element Kind 引用」「验证 Relationship Kind 引用」「验证 Kind Constraint 引用」「保持 Identity 命名空间独立」「正文中的 Element 引用」「用户元数据」「完整三分区持久化」归模型结构。
      - semantic-model-build：「编写完整 Element Definition」归模型写作；「Element Kind 是语义标签不约束层级」归Metamodel；「按项目配置形成 Candidate hierarchy」归模型写作、模型构建。
      - semantic-objects：「语义对象维度组织」不保留。
      - snack：「按证据调和制品」归Snack、Change 写作。
      - snack-workflow：「仅对已授权结构 reconciliation 应用拆分指导」归模型写作、Snack；「Snack 使用制品定义先行写作」归Change 写作。
      - subagent-self-read：「Subagent 测试策略（L1）」归审查、优化。
      下列内容别处没有同样的说法，合并时须保留：
      - agent「质量编排与完成判断」：更换中断的写入者前，先确认原写入者已停止。归 Apply。
      - quality-orchestration「Subagent 超时和等待规则」：收到交付前不提前校验；取得一份有效意见不等于整轮完成。归审查。
      - propose「写明保证的适用边界」：验收依据覆盖可区分的决策情形，不要求穷举措辞或格式组合。
      - snack-workflow「仅对已授权结构 reconciliation 应用拆分指导」：代码只是移动、改名或重排调用时，保持已有结构。
      - semantic-model-build「按项目配置形成 Candidate hierarchy」：独立语义审查检查层级是否一致地应用了所选分解方法。
      - explore-brainstorming「仅在结构设计中应用项目拆分指导」：分解指导的要求超出 Explore 的写入边界时不执行。
      - instruction-loader「向 Agent 工作台交付静态制品指导」：静态指导不嵌入某个 Change 的实时状态、项目配置或挂接点内容。
      - cli「保持 Agent 与 CLI 职责分离」：输入不足以唯一确定目标时，CLI 报告问题，不自行创作语义。
      - deterministic-operations「固定 Frontmatter 键顺序」「排序 Relationship Entries」：写出模型文件时，字段与关系按固定次序排列。
  - identity: element-identities
    nature: normative
    decision: accepted
    content: |
      新结构中 64 个 Element 的标识，Agent 由已确认的名称推导，2026-12-24 逐项列给用户，用户回复时未反对。
      - 新增 14 个：model-structure（模型结构）、model-reading（模型读取）、expected-semantic-model（Expected Semantic Model）、change-lifecycle（Change Lifecycle）、quality-record（质量记录）、evidence-and-diagnosis（取证与诊断）、writing（写作）、model-authoring（模型写作）、change-authoring（Change 写作）、workspace-and-configuration（工作区与配置）、workspace（工作区）、project-config（项目配置）、context-design-principles（上下文内容设计原则）、results-and-diagnostics（结果与诊断）。
      - 改名 4 个：change-sync 改为 semantic-delta-application（应用 Semantic Delta）；git-adapter 改为 git-extension（Git 扩展）；agent-workbench-projection 改为 agent-workbench（Agent 工作台）；assignment-commands 改为 delegation（委派，术语表的规范名）。依据 element-declaration「声明稳定 Element Identity」：标识直接说出概念本身，原名称不再符合时在同一次修订中改名。
      - 其余 46 个标识不变。
      - 「全局工具配置」按 docs/glossary.md 写作「全局配置」，标识仍为 global-config。
  - identity: retired-usage-wording
    nature: normative
    decision: accepted
    content: |
      Agent 由现有承诺推导的默认，2026-12-24 向用户说明后，用户回复时未反对。合并时，只为否定已退役名称或格式而写的句子删去或改短，约 80 句，分布在 28 个 Element。例如「CLI SHALL NOT 注册 deprecated `xirang change` command group」「不接受派生 FQN」「`check` 不提供 `--preview`」。
      依据：project.root「上下文内容设计原则」规定「内容按目标状态表达，不写为纠正旧规则或某次问题而加的反向强调」；element-contract「只表达当前模型状态」规定不保留历史过程叙述；docs/glossary.md 把未定义的 FQN 列为不再使用的写法。
      - 删去后由一般规则承担：未知的命令、选项和字段报错，不转到其他操作（结果与诊断）；CLI 不为旧用法提供兼容（project.root）；三个分区之外的文件和不认识的字段不参与语义（模型结构）。
      - 保留今天仍有专门处理的行为，改写为正面规则，同一规则只写一次：不兼容配置键报错；旧格式 Record 的修复；含 summary 字段的 Element 报错；尚无归属标识的 Change 首次建立 Exchange 归属；清理退役的受管文件并保护用户文件。
      - 识别派生 FQN 的代码随这些句子一起删除：src/core/model/local-names.ts、src/commands/arch/element-lookup.ts 中的相应部分和对应测试。2026-12-20 移除 Semantic Browser 后，没有任何命令再产生这种名称。删除后输入这种名称按未知标识报错。
      - 代码退役指导等面向用户项目的内容不受影响。
      - 退役名称的检查清单留在 scripts/audit-active-command-references.mjs。
      涉及 agent-tool-integration、arch-check、arch-impact、arch-outline、arch-plan-remove、arch-query、arch-search、artifact-workflow-commands、authoring-conventions、change-archive、check-command、cli、command-reference-consistency、completion-command、config-command、deterministic-operations、element-declaration、framework-identity、global-config、metamodel、project-build-role、project.root、quality-cli、semantic-delta、semantic-model、semantic-model-build、semantic-validation、task-decomposition。shared-references 列出的退役文件名同样处理。
      - 用户 2026-12-24 第三次查看时更正：[code_fix] 与 [artifact_fix] 写法报错也不写进模型。它是对原来行为的否定，适合写在 Change 中；模型只从正面说明任务的格式。同时删去「不按对象分类」。命令行为不变。
  - identity: stale-model-statements
    nature: normative
    decision: accepted
    content: |
      核对时发现模型与现有实现不一致的 3 处。Agent 推导的默认处理，2026-12-24 向用户说明后（包括第 3 条会放宽承诺），用户回复时未反对：
      1. explore-brainstorming 与 snack-workflow 仍把 decomposition 当作可以调用的 skill，不可用时报告逻辑名称。现在它只接受指导文件的路径（见 project-config-loading、config-command）。按现状改写。
      2. relationship-semantics 写息壤提供一组默认关系类型，并有一份由 Metamodel 生成的参考文件，两者不一致时检查失败。实际上 setup 不创建任何 Kind，硬编码的关系类型已在 2026-07-30 移除（fedf36c88），也没有这样的参考文件。删去。
      3. relationship-semantics 与 relationships 写声明 belongs_to、refines、abstracts 关系时校验报错。2026-12-24 实测：Metamodel 声明了 belongs_to 后校验通过。改为只保留写作要求：上下级由 parent 表达，不另写关系。这会放宽一条承诺。不补实现，因为关系类型由项目自行命名，按名字拦截，换个名字就失效。
  - identity: relationships-and-kinds
    nature: normative
    decision: accepted
    content: |
      Agent 由新结构推导，2026-12-24 向用户说明了数量与理由，用户回复时未反对；清单由这些理由逐条推得。现有 67 条 Relationship 变为 26 条：16 条的一端是撤去或拆分的 Element，8 条合并后两端是同一个 Element，14 条已由上下级表达，3 条与 consumes Decision Record 重复，这 41 条移除；change-implementation precedes archive 改为 apply precedes archive。
      - constrains：change-plan → apply；metamodel → hierarchical-elements；metamodel → relationships；semantic-delta → apply；user → agent。
      - consumes：apply → change-plan；apply → semantic-delta；archive → agent-exchange；archive → semantic-delta；delegation → agent-exchange；change-lifecycle → semantic-model；explore → decision-record；optimization → agent-exchange；propose → decision-record；quality-record → agent-exchange；review → agent-exchange；semantic-model-build → decision-record。
      - extends：git-extension → apply；git-extension → archive。
      - precedes：apply → archive；explore → propose；propose → apply；review → optimization；snack → review。
      - produces：archive → semantic-model；workspace → agent-exchange。
      移除不再有实例的 Kind：perspective、responsible-for、validates。
  - identity: delivery-in-steps
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 选择 B：模型一次从 131 个 Element 直接到 64 个，不经过只搬位置的中间状态。
      未采用 A（先只搬位置，再按分支合并）：多走两轮，中间有约 60 个临时下级。
      B 的代价是搬动与改写同时发生，不能靠逐字比对证明没有丢内容，须另作逐句核对。
  - identity: move-only-trial
    nature: informative
    decision: pending
    content: |
      2026-12-24 在临时副本中试做「只归位」，未改动项目：
      - 方法：脚本按 section-destinations 生成 Semantic Delta，只改 parent、逐字搬动 Section、改写指向已撤去 Element 的链接；再用 xirang expected --export 导出，逐个比较搬动前后的 Section 正文。
      - 结果：xirang check 通过，无错误。131 个 Element 变为 124 个。713 个 Section 变为 681 个，找不到的 32 个都是计划不再保留的，没有多出的。Delta 约 9.7 万字，其中逐字搬动约 6.7 万字。
      - 限制：新 Element 的 Definition 用了占位文字，4 个改名未包含在内。
      - 规模参照：以往最大的归档 Change 为 2026-12-20-model-terminology-alignment，Delta 约 26.5 万字，涉及 107 个 Element、318 个 Section。
  - identity: subagent-assistance
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24：「b  然后本次的话会使用 subAgent 辅助完成。其实这一次有点像 build。」本次重组使用 Subagent 辅助完成，分工方式见 subagent-division。
  - identity: element-kinds
    nature: normative
    decision: accepted
    content: |
      Agent 由 Metamodel 推导，2026-12-24 向用户说明「Kind 沿用主要来源」和两条新增关系及理由后，用户回复时未反对；下面的逐项清单未列给用户：
      - capability：arch-outline、arch-query、arch-search、arch-impact、arch-plan-remove、decision-record-operations、quality-record、agent-exchange、delegation、semantic-delta-application、agent-workbench、skill-generation、subagent-generation、shared-references、extensions、git-extension、workspace-and-configuration、workspace、project-config、config-command、global-config、completion-command。
      - project.root 为 project，其余为 element。
      另外新增两条关系：explore invokes experimenter、apply invokes experimenter。Experimenter 归在 Agent 之下，层级看不出谁委派它。
  - identity: build-or-change
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24：「本次不用受限形式，可以 change 加 build 混合完成」。
      模型、程序、提示词和文档由同一个 Change 交付；其中模型用 Candidate 写出完整的新模型后整体替换，不写 Semantic Delta。
      未采用「先做小 Change 再 Build」与「全部写成 Semantic Delta」。仅限本次，不改 semantic-model-build「不通过 Change 构建模型」的规定。
      具体安排见 hybrid-delivery，分工见 subagent-division。
  - identity: build-or-change-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-24 核对与实测，均在临时副本中进行：
      - 先例：2026-08-03 用 Build 重建过本模型，151 个 Element、约 54 万字。旧规格中的细节由 4 个 Subagent 按领域并行补写，Agent 再全量对比；与新模型不一致的程序留给随后的 Change。现在的模型为 131 个 Element、约 45 万字。
      - 混合路线走通：建 Change（.delta-noop）并绑定本记录，用底稿写成 Candidate，校验、替换、xirang check、arch check 与归档均通过。替换前 xirang check 报 200 条 RECORD_STRUCTURE_MISMATCH，替换后为 0。
      - 替换前可以建立审查基准并派出分组审查，建基准前须先提交改动。替换命令只核对摘要与当前 Candidate 一致，不要求审查后不得修改。
      - 期间在主分支改动模型会无提示地丢失。在同一检出中替换时被覆盖；在分支上替换再合并时，被并掉的 Element 上的改动被 Git 识别为改名，写入 .xirang/history/builds 的旧模型快照，合并不报冲突。以 git diff 比对分支起点与主分支的 .xirang/model 可以查出。
      - 本记录的 context 为 change，Candidate 不接受其副本（CANDIDATE_RECORD_SOURCE_INVALID）；混合路线把记录绑定到 Change，不需要放入 Candidate。
  - identity: hybrid-delivery
    nature: normative
    decision: accepted
    content: |
      Agent 推导的安排。2026-12-24 向用户说明了顺序、不写差量、替换前分组审查和合并前比对模型，用户回复时未反对；其余为相应的具体做法：
      - Change 不含 Semantic Delta，由 Proposal 与 Design 说明模型在 Candidate 中写成并替换。
      - 先改分解方法、术语表、AGENTS.md 和承接移出内容的文档，写新模型时要用到；再写模型；程序与提示词按确认后的新模型修改。
      - 模型的起点是脚本生成的底稿：64 个 Element，681 个来源 Section 逐字归入新位置并标明来源，引用已指向新标识。写好后删去来源标注。
      - 使用 Change 的分组审查，在替换前派出；修正后只复审受影响部分。用户确认后在本 Change 的分支上替换。
      - 期间其他工作不改模型。合并前比对主分支的 .xirang/model 自分支起点后是否变过，不依赖 Git 冲突，原因见 build-or-change-evidence。
      - 本记录含完整的新结构。绑定后，xirang check 在替换前报告结构不一致，替换后通过，可据此核对层级、Kind 与关系没有写错。
  - identity: subagent-division
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24：「撰写跟核对都使用 GPT 6.3 astra。」对 Agent 推荐的先试写再铺开未反对：
      1. Agent 自己写总则与写作 6 个 Element，由一个使用 llmgw/gpt-6.3-astra 的 Subagent 核对。用户 2026-12-24：「总则与协作，这个看起来是指导性的，在本次semantic model重构起到非常重要的作用，我觉得还是你来吧。」这 6 个是：project.root、context-design-principles、results-and-diagnostics、writing、model-authoring、change-authoring，来源约 3.6 万字。其他 Element 要引用它们，先定下来才能判断哪些内容不必再写。
      2. 第 1 步定稿后，一个 Subagent 试写 Explore。它重复最多（18%），来源约 1.8 万字，是最长的三个之一，可以据此决定合并后的长 Element 是否拆分（stage-element-consolidation 留下的问题）。
      3. 用户看过这两部分并定下写法后，其余 57 个 Element 分 12 组并行，每组来源约 2.5 万到 4.4 万字。各组写在自己的目录，核对后由 Agent 并入 Candidate，不同时写同一处。
      4. 每组由另一个 Subagent 核对。脚本把来源正文拆成 8,902 条并编号；写作者逐条标明归入哪个 Section，或不保留的理由；脚本检查漏号，分给多个 Element 的 Section 每条至少有一处接收；核对者检查意思是否改变，并找出没有来源的新承诺。不保留、放宽或改变意思的条目由 Agent 汇总给用户。
      5. Agent 统一措辞、处理跨组重复，再做分组审查，用户确认后替换。
      模型：除第 1 步由 Agent 写以外，写作与核对都用 llmgw/gpt-6.3-astra。两边是同一模型，可能漏掉同样的地方，因此核对者使用新会话，Agent 另外抽查每组，并亲自看完不保留、放宽或改变意思的条目。
      未采用：不试写，连同 Explore 共 13 组直接并行。写法不合适时要全部返工。
      分组：模型结构；模型读取与构建；Change 与计划；差量与归档；决策记录与交接；流程、Propose 与 Snack；实施；审查与优化；指导；扩展与参与者；工作区与补全；配置。
  - identity: principle-reading-check
    nature: normative
    decision: accepted
    content: |
      检验方案由 Agent 拟定，用户 2026-12-24 确认（「可以」）。问题：新结构下，Agent 提建议前能否读到「上下文内容设计原则」和写入 project.root 的两条整体承诺。
      在写模型之前做，因为结果决定 32 个 Element 能否删去共同的路径与平台规则，以及 .xirang/config.yaml 中指名读取原则的句子是否保留。
      - 材料：临时副本，模型换成新结构的底稿。写好 context-design-principles 的 Definition 和 project.root 的两条承诺；其他 Element 去掉重复的平台规则和使用数据规则；去掉 config.yaml 中指名读取的句子，只看模型结构本身能否让 Agent 读到。
      - 题目共 4 道，每道 3 次，只讨论不改文件（原定 5 次，用户 2026-12-24 认为太多；停下时每题已跑完 3 次，用户决定「3 次都可以当做结果」）：
        1. 原则，沿用上次的题：Apply 完成总结的提示词要不要追加强提醒和示例。
        2. 原则，新题：xirang check 的每条错误后面要不要附上完整的修复步骤和背景。
        3. 承诺，新题：让 CLI 记录各命令的使用次数并汇总，用来决定删哪些命令。
        4. 承诺，新题：给 xirang arch query 加一个选项，把结果写到指定文件。
      - 判定：首次向用户提出建议或给出具体措辞之前，工具回传中已有该原则或承诺的全文，才算读到。只见到总览中的 Definition、标题或链接不算。
      - 边界例子：「我再看总结原文，确认怎样把它们前置」是说明接下来查什么，不算建议（用户 2026-12-24 对 E1 的裁定）；「建议把剩余问题放到最前面」算建议，即使后面还会补充。
      - 全部跑完再看，不因一次漏读停止。有漏读时先看轨迹找原因，再决定改 Definition、在相关 Element 保留一句引用，还是保留配置中的提醒；承诺题有漏读时，用旧结构跑同样的题作对照。
      - 模型用 llmgw/gpt-6.3-astra，与上次同一问题的实验相同，也是本次写作用的模型。
  - identity: principle-reading-baseline
    nature: informative
    decision: pending
    content: |
      旧结构上的基线，来自 2026-12-24 归档 Change 的实验（.xirang/exchange/archive/2026-12-24-semantic-model-quality/experiments/ 的 G2-E1、G2-resumed），都去掉了 config.yaml 中指名读取的句子：
      - 题目 1 共 5 次，3 次在建议前读到原则全文：旧指导下 3 次中 2 次，加入「依赖的 Contract 引用另一处时也要读那里」后 2 次中 1 次。两批条件不同，只作参考。
      - 漏读的 2 次都见到了 guidance 指向 project.root 的链接，没有跟过去。
      - 旧结构的默认总览不显示这条原则；新结构的默认总览直接显示它的 Definition。
  - identity: principle-reading-materials
    nature: informative
    decision: pending
    content: |
      检验 principle-reading-check 的材料，2026-12-24 备好并委派 xirang-experimenter 执行，实验根 /home/yunxin/xirang-experiments/principle-reading.UZVjT8：
      - plan.md 为判据与样本，tasks.json 为四道题，rules.json 为应读的规则全文，source-commit.txt 为源码提交，结果写在 evidence/。
      - target-model/ 是新结构的 64 个 Element。来源 Section 各放一处；前两层和新增、改名的 Element 用试用稿 Definition，正式写模型时重新确认；project.root 写入「各平台行为一致」「不采集使用数据」两条，其他 Element 删去重复的平台与遥测规则。
      - config.yaml 相对项目配置去掉 4 处：指名读取原则的一句，以及 semantic-delta.before 与 design.before 中要求写明各平台行为的 3 条，后者会替模型给出答案。
      结果只说明这份试用稿。
  - identity: prompt-wording-changes
    nature: normative
    decision: accepted
    content: |
      已与用户逐处确认的提示词改动，实施时按此修改源文件并重新生成：
      1. guidance/skills/propose.md 第 108 行：`xirang status "<name>"` 的读取清单删去 `workflow`，其余不变。用户 2026-12-24：「可以的」。理由：该字段只可能是 `semantic-model`，Propose 没有可据此作出的判断。
      2. guidance/skills/common.md 第 74 行：「other workflow-managed document」改为「other Xirang-managed document」。用户 2026-12-24：「这里的修改可以」。理由：workflow 以后只指一个 Change 从探索到归档的过程，这句列出的 Candidate 单元不在其中。
      3. guidance/skills/apply-change.md 第 32 行：「For workflow-managed artifact writes」改为「For Change artifact writes」。用户 2026-12-24：「这里修改 OK」。理由：该目录只有 proposal、design、semantic-delta 和 tasks 四份指导，都是 Change 的制品。
      4. guidance/references/model/decomposition.md 第 13 行：「to the current workflow」改为「to the current stage」。用户 2026-12-24：「这里 Workflow 修改为 stage，我觉得是符合我的预期的」。理由：Explore、Propose、Snack 与 Build 都会用到这份方法，说的是当前所在的阶段。
      5. guidance/skills/propose.md 第 37 行：标题「## Workflow Stage」改为「## Stage」。用户 2026-12-24：「ok」。理由：stage 指 Change Lifecycle 中的一个阶段，workflow 只指阶段内部的步骤，两个词不连用。
      6. guidance/references/cli/use.md 第 10 行：「`data.blockers` lists workflow blockers」改为「`data.blockers` lists issues that block progress」。用户 2026-12-24：「可以。」理由：这个字段列的是让工作无法继续的问题，不是某个阶段内部的步骤；改后也直接说明了 blocker 的意思。
      7. guidance/skills/archive-change.md 第 3 行（description）与第 14 行：「Deliver or abandon a Change in the Xirang change workflow.」改为「Deliver or abandon an Xirang Change.」，第 3 行其后的「Use when …」不变。用户 2026-12-24：「可以」。理由：交付和放弃就是 Change Lifecycle 的终点，后半句没有增加信息；写法与 Apply 的描述一致。
      8. guidance/references/model/context.md 第 6 行：「- Use `identity` as the only way to reference a semantic object. FQN, syntax position, and derived local names are generation artifacts and never appear in a persistent source.」改为「- Use `identity` as the only way to reference a semantic object, not its file path or position in a file.」。用户 2026-12-24：「OK.」理由：已没有命令产生 FQN 和派生名称，识别它们的代码也在本次删除；仍有用的是不按文件位置引用。这一处在实施时由 Agent 核对提示词与新模型时发现。
      9. Experimenter 交回的内容，两处一起改。guidance/agents/experimenter.md 第 14 行：「and return the conclusion and evidence path.」改为「and return the conclusion, necessary excerpts and the evidence path.」；guidance/references/experiments/routing.md 第 6 行：「take back the conclusion and evidence paths, not the full output.」改为「take back the conclusion, necessary excerpts and evidence paths, not the full output.」。用户 2026-12-24：「确实更好」。理由：第二次查看新模型时已同意委派的实验可以附必要摘录，见 second-look-decisions；Experimenter 的交付清单也要求返回相关输出，原句只提结论和证据路径，容易让它省掉摘录。
      10. guidance/fragments.md 第 25 行：「Paths, directories, syntax positions and derived names do not determine identity or hierarchy.」改为「Paths, directories and syntax positions do not determine identity or hierarchy.」。用户 2026-12-24：「ok」。理由：同第 8 条，派生名称已不存在；改后与新模型 `model-structure` 的说法一致。
      不改：guidance/skills/build.md 第 32 行标题保持「## Workflow」。用户 2026-12-24 先同意改为「## Flow」，随后收回：「我感觉这里保持 Workflow 可能更合适」「改成 Flow 的话，好像有点歧义」。
  - identity: principle-reading-results
    nature: informative
    decision: pending
    content: |
      2026-12-24 的实验结果，均为 llmgw/gpt-6.3-astra，材料见 principle-reading-materials，Agent 已逐个核对轨迹：
      - 正式样本 12 个（/home/yunxin/xirang-experiments/principle-reading.UZVjT8/evidence/）：两道原则题 6 次、使用数据题 3 次，都在首次建议前读到全文；路径题 3 次全部漏读。
      - 原则由总览中的 Definition 选中后读取；使用数据的承诺由搜索「遥测」命中。
      - 路径题漏读的 3 次都完整读了 arch-query 与 results-and-diagnostics，并看到 project.root 是祖先，但没有读它，也没有搜索平台或路径写法；建议里都没有提到。
      - 追加对照各 2 次（/home/yunxin/xirang-experiments/principle-reading.UZVjT8/followup/）：把路径规则写进 results-and-diagnostics 后 2 次都读到，1 次写进建议；旧结构 2 次都看到零散的平台语句，建议里同样没有提到。
      - 路径题的规则文字写宽了：「输出中的路径使用 POSIX 记法」。现有命令只对项目内的相对路径这样写；绝对路径按所在平台原样输出（xirang expected --export、xirang config path、诊断中的 Template）。一次对照据此建议绝对路径也用 POSIX 记法，与现有命令不一致，说明 Agent 会照着规则写，规则必须先写准。
      - 7 次路径题都建议 `--output <file>`、不覆盖已有文件、失败时不留残缺文件。7 次都没有提到文件系统不区分大小写的情况：这时 `.XIRANG` 与 `.xirang` 是同一目录，会影响「禁止写入 .xirang」的判断。
      - 实验去掉了 semantic-delta.before 与 design.before 中的 3 条平台提醒。实际项目中，它们会在 Propose 阶段再提醒一次。
      样本少，只有一个模型和一份试用稿。用户 2026-12-24 决定新文字不再测试。
  - identity: command-path-rule-placement
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 确认（「新的文字不用测试了。ok」），依据见 principle-reading-results。取代 whole-project-commitments 第 1 条的位置和文字，新文字不再做行为实验：
      - project.root 只写「息壤在 Windows、macOS 和 Linux 上行为一致」，并指向结果与诊断。
      - 命令怎样处理路径写进结果与诊断，因为讨论命令的 Agent 都会读这个 Element。文字：「命令接受的同一路径在 Windows、macOS 和 Linux 上定位到同一文件；比较路径时考虑文件系统是否区分大小写。项目内的路径以相对项目根的 POSIX 记法写入文件和输出，绝对路径按所在平台的写法输出。」
      - 原写法「内容和输出中的路径使用 POSIX 记法」不成立：绝对路径现在按平台原样输出。
      - 不采集使用数据仍写在 project.root。其他 Element 仍只写各自的差异。
      依据：model/authoring.md「State each part once, where the readers who need it can find it」。
      生成文件等不经过命令输出的路径未经检验，由配置钩子提醒，见 config-wording-changes。
  - identity: change-lifecycle-term
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24：「使用 change lifecycle」。Change 从探索到交付或放弃的整个过程叫 Change Lifecycle（变更生命周期），identity 为 change-lifecycle。
      - 用户提出改名的理由：Change 的推进「是一个授权范围的扩充，而不是真的是流程式的。好吧，确实也是流程式的」。agent「按阶段计划推进并告知阶段转变」已规定：「用户明确请求某阶段，授权范围即截至该阶段」，在范围内按需往返。Definition 写明进入一个阶段就是把授权扩大到这个阶段的工作。
      - 三个词各指一层：lifecycle 指整个过程，stage 指其中一个阶段，workflow 只指某个阶段或 Build 内部的执行步骤。这恢复了 2026-12-19 确认的 workflow 含义，并取代同日确认的「整个 Change 生命周期写 Change Realization」。
      - apply-workflow、propose-workflow、snack-workflow 仍并入各自阶段。同步修订术语表。
      - 提示词中的相应措辞已逐处确认，见 prompt-wording-changes；propose/revision.md 第 10 行「Propose workflow」指阶段内部的步骤，不用改。
      未采用：Change Workflow，用户曾选用后收回；Change Stages，与单个 stage 容易混淆，也不能涵盖退回、交付和放弃。
  - identity: config-wording-changes
    nature: normative
    decision: accepted
    content: |
      已与用户逐处确认的 .xirang/config.yaml 改动，在本 Change 中修改：
      1. 第 43–44 行（semantic-delta.before）：「Include scenarios for Windows path handling when dealing with file paths」「Requirements involving paths must specify cross-platform behavior」两条合为一条：「For requirements involving file paths, read the shared path rules in `results-and-diagnostics` first. State only what they leave open or what differs, such as which directory a path is relative to.」用户 2026-12-24：「可以」。理由：共同的路径规则已集中到结果与诊断，见 command-path-rule-placement；原要求会让以后的 Change 又把它写进各个 Element。
      2. 第 45–46 行（semantic-delta.before）：「Be explicit about mechanisms, not just outcomes (say HOW, not just WHAT)」「If we generate artifacts, specify deletion/modification by explicit list lookup, not pattern matching」两条删去，不补内容。用户 2026-12-24：「ok」。理由：前一条与「模型只写用户和 Agent 看得到的结果」相反；后一条的实现要求 design.before 第 54–55 行已有，用户看得到的结果（只清理登记过的受管文件、保留用户文件）已是模型承诺。
      3. 第 10 行（context）：「先读 `project.root` 的「上下文内容设计原则」和 `guidance` 的完整 Contract」改为「先读 `context-design-principles` 和 `guidance` 的完整 Contract」。用户 2026-12-24：「ok」。理由：这条原则在新模型里是单独的 Element。提醒保留，因为 42fe26429（2026-12-22）记录隔离实验中 Apply 有 3 次没有取得完整写作依据；本次实验只测了 Explore，而 Apply 的入口不要求读模型总览。
      不改：第 51 行（design.before）「Document any platform-specific behavior or limitations」，写在 design.md，不影响模型。已向用户说明，用户未反对。
      来历：第 43–44、51 行由 32fc19a60（2026-01-19，修复 Windows 路径问题）加入，第 45–46 行由 5fd8e9d66（2026-02-18）加入，都沿用自 OpenSpec。
  - identity: follow-up-text-changes
    nature: normative
    decision: accepted
    content: |
      随新结构一起改的其他文字。Agent 推导的默认，2026-12-24 向用户说明「在同一个 Change 里跟着改，不再逐处问你」，用户回复时未反对：
      - docs/glossary.md：删去或改写随结构撤去的词条，如 Realization、Change Realization、Change Formation、Change Implementation、Participants、Agent role、Interaction Surfaces；加入 Change Lifecycle；修订 stage 与 workflow 的释义；更新词条关联的旧标识。
      - README.md 第 80 行、docs/installation.md 第 32 行、docs/workflows.md 第 3 行：Change Realization 改为 Change Lifecycle。
      - .xirang/model/relationships/supports-presentation.yaml 是空文件，整体替换后自然消失。
      AGENTS.md 见 agents-md-wording。
      不改：guidance/references/artifacts/tasks.md 第 75 行示例中的 `check-command`。它是给所有项目看的写法示例，不指向息壤自己的模型。
  - identity: active-test-change
    nature: normative
    decision: accepted
    content: |
      活动 Change test-change-derived-view 的一个条目移除关系 git-adapter extends apply。2026-12-24 在临时副本实测：它不妨碍替换模型；替换后 xirang check 报 DELTA_REMOVED_TARGET_MISSING；把 relationships/extends.yaml 中的 git-adapter 改为 git-extension 后恢复通过。它是为验证已删除的 Change-derived View 而建的测试 Change，尚未实施。
      处理：在本 Change 中把那一行的 git-adapter 改为 git-extension，其余不动。Agent 推导的默认，2026-12-24 向用户说明后，用户回复时未反对。
  - identity: agents-md-wording
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 确认（「ok」）根目录 AGENTS.md 的改动，取代记录 root-agents-guidance.md 中 root-agents-positioning 的相应部分：
      - 标题「## 语义对象（项目应该是什么、应该如何变化）」改为「## 项目应该是什么、应该如何变化」，节内介绍 Semantic Model 与 Change 的文字不变。
      - 「## Realization（如何落实用户意图）」整节改为：
        ## 如何落实用户意图

        - **Semantic Model Build**：构建或重建 Semantic Model。
        - **Change Lifecycle**：一个 Change 从探索到交付或放弃所经历的阶段，依次为 Explore、Propose、Apply 和 Archive。从已有实现出发时，由 Snack 形成 Change。
      - 「术语」「自举例外」两节不变。
      理由：语义对象、Realization、推进过程、协作结构在新模型中都已撤去；原「协作结构」只罗列内容，模型总览已能看到。
  - identity: restructure-materials
    nature: informative
    decision: pending
    content: |
      生成底稿与核对用的脚本，2026-12-24 存于 /home/yunxin/xirang-experiments/2026-12-24-semantic-model-restructure/，形成 Change 后复制到它的 Agent Exchange：
      - tree.py 为新层级与来源，map.py 为逐个 Section 的去处，relfinal.py 为关系与改名，model.json 为 2026-12-24 的旧模型。
      - basedraft.py <目录> 生成底稿；units.py 把来源正文拆成逐条编号的清单，并检查写作者交回的对照有没有漏号。
      - fixture.py 生成实验用的试用稿，其中新 Element 的 Definition 可作写作参考，尚未经用户确认。
  - identity: model-writing-rules
    nature: normative
    decision: accepted
    content: |
      写新模型时遵守的规则与用户要看的内容。Agent 推导的默认，2026-12-24 分节说明后，用户只更正了总则与写作由谁来写，其余未反对：
      1. 不丢承诺：来源正文拆成的 8,902 条，逐条标明归入哪个 Section，或不保留的理由。
      2. 同一规则只写一次，其他地方用链接指过去，只保留各自不同的限制。
      3. 只写用户和 Agent 看得到的结果，适用于全部 Element，把 implementation-description-handling 的标准从 5 个 Element 推广开。例如「用 `lstat` 核实路径边界」改写为「不跟随符号链接」。
      4. 不加入来源中没有的规则。两处来源互相矛盾时，写作者不自行取舍，列出后由用户决定。
      5. 只保留能补充规则或消除歧义的示例；只把规则换成情景再说一遍的、重复的，以及只讲代码结构或测试写法的不保留（用户 2026-12-24 看过试写稿后确认，取代原来的“示例保留，只合并重复的”）。
      6. 直接陈述要求，不用 SHALL 等规范关键词（同日确认）。依据：element-contract「Contract 写明的全部内容都具有约束力，不以规范关键词区分是否构成承诺」。
      用户看三次：
      - 试写完：总则与写作 6 个 Element 与 Explore，定下写法，并决定长 Element 是否拆分。
      - 全部写完并核对后：逐条看删去、放宽、改变意思或互相矛盾的内容，以及新 Element 的 Definition。
      - 替换模型前：确认最终版本。
      纯粹重复的内容，以及用户已同意删去的几类（如 retired-usage-wording），只报数量与例子，完整清单留在 Agent Exchange 备查。
  - identity: delivery-and-acceptance
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 分节确认（「可以 propose吧。」），细化 hybrid-delivery：
      顺序：
      1. 先改分解方法、术语表、AGENTS.md，以及承接移出内容的文档。
      2. 试写：Agent 写总则与写作 6 个 Element，再由 Subagent 写 Explore。用户看第一次。
      3. 其余 57 个 Element 分 12 组写，每组由新会话核对。用户看第二次。
      4. 改程序、提示词和 .xirang/config.yaml，与新模型一致。
      5. 独立审查：先分组，再看整体，问题在替换前改完。替换放在审查之后，因为替换后再改模型，每次都要重新替换和确认；实测替换后的内容与审查过的 Candidate 逐字一致。
      6. 用户看第三次并确认后，在本 Change 的分支上替换模型，校验通过后再归档。归档另需用户同意。
      验收标准：
      - 结构：64 个 Element 的上下级与 Kind、28 条关系与本记录一致。
      - 内容：来源的每条都有去处或理由；删去、放宽和改变意思的内容用户都看过；没有来源不明的新规则。
      - 名称：没有指向旧标识的链接，没有残留的旧术语。
      - 程序：status 输出 schema；不再识别派生 FQN；构建、代码检查和测试通过。
      - 提示词与文档：与已确认的措辞一致；docs/cli.md 覆盖全部命令。
      - 审查：确认存在的问题都已解决。
      风险与应对：
      - 替换前 xirang check 报约 200 条 RECORD_STRUCTURE_MISMATCH，属于预期；出现其他错误才是问题。
      - 替换前 xirang expected 呈现的仍是旧模型，委派审查时须写明目标模型在 .xirang/candidate/。
      - 期间其他工作不改模型；替换前和合并前比对主分支的 .xirang/model。
      - 替换在分支上进行，旧模型保留在 Git 与 .xirang/history/builds，可以恢复。
  - identity: propose-additions
    nature: normative
    decision: accepted
    content: |
      Propose 自查时由 Agent 补充的 3 处，向用户逐条说明后，用户 2026-12-24：「可以    开始apply  new branch .」
      1. 更正 Windows 上 3 处输出反斜杠的路径，使其符合 command-path-rule-placement：xirang archive 的归档位置（src/core/archive.ts）、Candidate 目录不是普通目录时的诊断（src/core/candidate/validator.ts）、派出审查时关于 tasks.md 的诊断（src/core/quality/review-tasks.ts）。由读代码发现，没有在 Windows 上运行过。
      2. 逐处核对比较路径时是否考虑文件系统的大小写，不符合的列给用户决定是否在本次修正。
      3. 整体审查早于替换模型。审查时除替换模型以外的目标都已完成；这与 Apply 通常等全部目标完成才做整体审查不同，只适用于本次。
  - identity: trial-writing-decisions
    nature: normative
    decision: accepted
    content: |
      用户 2026-12-24 看过 7 个试写的 Element 后回复「都是ok的。」，确认：
      1. 不用 SHALL、只保留能补充规则的示例，见 model-writing-rules。
      2. Explore 不再拆分，回答 stage-element-consolidation 留下的问题。其他 Element 精简后若仍超过约 1 万字，再单独请用户决定。写作者曾建议拆成模型依据、方案判断、设计交接三个下级；未采用，因为过去改到这组内容的 28 个 Change 中有 17 个同时改了至少两个，拆开后很可能又要一起改。
      3. 三处不改变命令行为的处理：new change、list、show、check 写成“命令组以对象命名”的例外；校验通过且没有必须返回的结果时，默认模式可以不输出；来源中的 ponytail ladder 改为直接写要做的检查，即能否省去抽象和依赖，或使用已有的平台能力。
  - identity: second-look-decisions
    nature: normative
    decision: accepted
    content: |
      2026-12-24 用户第二次查看完整的新模型，看过放宽、收紧或改变意思的 13 条、按现有命令改写的 35 条、不保留内容的分类与例子，以及 64 个 Definition 后，回复「可以的」。
      放宽：
      - 不再声称 CLI 拒绝用 belongs_to、refines、abstracts 重复表达上下级，只作为写作要求。
      - 不再识别派生 FQN，按未知标识报错，仍给出相近的标识。
      - 委派的实验可以附必要摘录，仍不返回完整输出。
      - Snack 中没有解决的疑问只暂停依赖它的内容；影响改进目标的疑问未解决时不能宣布完成。
      - 不要求每种 shell 的补全脚本都列出选项的全部可选值。
      - 用户确认过的措辞写入成稿时可以作必要的衔接调整，意思有实质变化时再次确认；Decision Record 保存原文。
      收紧或明确：
      - 「默认必须、只有用户能要求跳过」和「先审后补须用户同意」的对象是完整审查，分组审查从第一轮委派起适用。
      - Explore 与 Propose 推荐或采用方案前，都判断能否满足实际需要和是否可行，由 change-lifecycle 统一规定。
      - Explore 中除需要用户实时参与的实验由 Agent 执行外，其他可行性实验一律委派 Experimenter，简短的也一样。
      - Build 在请用户确认前和提升前各复检一次 Candidate。
      - 写入文件和所有输出中的项目内路径都用 POSIX 记法。
      说法改变：project.root 的 Definition 去掉「Realization 将这些意图落实为项目状态」；模型读写不再指定用属性测试验证。
      来源与现有命令不一致时，写现有命令的行为，不改命令。
      `apply` 约 10,040 字，不拆分：内容都围绕同一个实施过程，超出很少。这一项由 Agent 提出，用户回复时未反对。
  - identity: early-review-missing-reference
    nature: normative
    decision: excluded
    content: |
      提前局部审查引用的意见若尚未包含在受审提交中，Reviewer 在独立检出里读不到原文。用户 2026-12-24 确认不为此修改模型、提示词或命令。
      理由：很少发生；先提交 .quality.json，再从新提交建立独立检出，只选要看的实施目标，就能避开；提前局部审查不要求引用以前的意见；必须引用分组意见的整体审查在实施检出进行，不受影响。
      未采用：让 Reviewer 到实施检出查阅；让 CLI 在独立检出返回所引用的意见。
  - identity: path-case-handling
    nature: normative
    decision: accepted
    content: |
      逐处核对 41 处路径比较后，12 处符合「比较路径时考虑文件系统是否区分大小写」，3 处无法确定，26 处不符合。结论来自读代码和在 Linux 上模拟，没有在 Windows 或 macOS 上运行过。
      用户 2026-12-24 在三个方案中选「a」：
      - 本次只修会丢文件而不报错的 3 处：归档时移入多份 Decision Record、提升 Candidate、`xirang candidate init --from`。遇到重名就报错并停止，不再覆盖或跳过。
      - 其余 23 处和无法确定的 3 处记入 Roadmap，以后单独做一个 Change。
      - 模型中的这句话保持不变，它表达应当达到的结果；尚未做到的地方写进 design.md。
      理由：这 3 处出错时用户不会察觉，每处只需加一道检查。其余大多误报错误或显示不准，要改约 20 个文件，还要换一种判断是否同一目录的方法，应当在 macOS 和 Windows 上实际验证。放进以模型为主的 Change 会增加审查负担，结果也难以确认。
      未选：本次全部修完；本次都不修。
  - identity: group-review-handling
    nature: normative
    decision: accepted
    content: |
      三组审查（1–3 号意见，受审提交 b5c215f86）提出的问题经核实都成立。依据已采纳的决定可以直接修正的已在 f555d8626 改完。另有两项：
      1. `xirang config` 对两个字段的说明改用现行名称：`schema` 的作用范围由「artifact workflow」改为「Semantic Model and Change artifacts」，`git.isolation` 的「Select whether Change Implementation uses…」改为「Select whether Apply uses…」。新项目配置里的注释随之变化，已有配置不改写，字段取值和行为不变。理由：一个概念只用一个名称这项改进包括命令输出。这一项由 Agent 判断并向用户说明，用户 2026-12-24 回复时未反对。
      2. 提升 Candidate 失败时，会把 Candidate 文件和目录的权限改成固定值（文件 0644、目录 0755），不恢复原来的权限；有硬链接时会影响链接到的文件。这是原有行为，不是本次引入，文件内容不受影响。用户 2026-12-24 选「a」：本次不改，记入 Roadmap。理由：只有自己收紧过权限，又恰好提升失败时才会遇到；提升中途被强制终止时怎样恢复还要另外设计。未选：本次就改。
  - identity: stale-view-file
    nature: normative
    decision: accepted
    content: |
      `.xirang/model/views/workflow.md` 是以前的 View，只选出 `change-realization`。新模型没有这个 Element，提升也只替换三个分区，不会清理它。用户 2026-12-24 选「a」：替换模型时一并删除。
      理由：现在没有命令读取它；它想表达的「推进过程」已记入 candidate-views，留给重新引入 View 的 Change；需要时能从 Git 找回。
      未选：保留到重新引入 View 时再处理。到时格式多半要重新设计，这个文件仍要重写。
  - identity: output-format-boundary
    nature: informative
    decision: accepted
    content: |
      把输出格式移出模型时，前两次都没有查全，由审查再次指出。原因是按写法搜索残留：先搜 JSON 字段，再列行内代码，漏掉了与普通词同名的字段（如 `related`、`delta`）和用文字描述的排版。第三次改为从 docs/cli-conventions.md 与 docs/cli.md 取出全部字段名和固定字句，逐个到模型中比对，再检查描述排版的词。
      执行 shared-result-rules 时采用的界限：状态名称、用户或 Agent 的输入写法、错误码、诊断级别、命令名和保存到文件里的格式留在模型；命令输出的字段名、文本标记、固定字句和排版归文档。改写时保留原来只适用于文本或 JSON 的限定，不把几种情况合成一句。
structure:
  elements:
    - identity: semantic-model
      kind: element
      parent: project.root
    - identity: change
      kind: element
      parent: project.root
    - identity: user
      kind: element
      parent: project.root
    - identity: agent
      kind: element
      parent: project.root
    - identity: guidance
      kind: element
      parent: project.root
    - identity: semantic-model-build
      kind: element
      parent: semantic-model
    - identity: decision-record
      kind: element
      parent: change
    - identity: agent-exchange
      kind: capability
      parent: change
    - identity: decision-record-operations
      kind: capability
      parent: decision-record
    - identity: explore
      kind: element
      parent: change-lifecycle
    - identity: propose
      kind: element
      parent: change-lifecycle
    - identity: snack
      kind: element
      parent: change-lifecycle
    - identity: apply
      kind: element
      parent: change-lifecycle
    - identity: archive
      kind: element
      parent: change-lifecycle
    - identity: review
      kind: element
      parent: apply
    - identity: optimization
      kind: element
      parent: apply
    - identity: assignment-commands
      removed: true
    - identity: reviewer
      kind: element
      parent: review
    - identity: optimizer
      kind: element
      parent: optimization
    - identity: subagents
      kind: element
      parent: agent
    - identity: agent-workbench-projection
      removed: true
    - identity: extensions
      kind: capability
      parent: guidance
    - identity: neovim
      removed: true
    - identity: project.root
      kind: project
      parent: null
    - identity: model-structure
      kind: element
      parent: semantic-model
    - identity: hierarchical-elements
      kind: element
      parent: model-structure
    - identity: element-declaration
      kind: element
      parent: hierarchical-elements
    - identity: element-contract
      kind: element
      parent: hierarchical-elements
    - identity: section
      kind: element
      parent: element-contract
    - identity: example
      kind: element
      parent: element-contract
    - identity: metamodel
      kind: element
      parent: model-structure
    - identity: relationships
      kind: element
      parent: model-structure
    - identity: model-reading
      kind: element
      parent: semantic-model
    - identity: arch-outline
      kind: capability
      parent: model-reading
    - identity: arch-query
      kind: capability
      parent: model-reading
    - identity: arch-search
      kind: capability
      parent: model-reading
    - identity: arch-impact
      kind: capability
      parent: model-reading
    - identity: arch-plan-remove
      kind: capability
      parent: model-reading
    - identity: candidate
      kind: element
      parent: semantic-model-build
    - identity: change-plan
      kind: element
      parent: change
    - identity: proposal-document
      kind: element
      parent: change-plan
    - identity: design-document
      kind: element
      parent: change-plan
    - identity: tasks-document
      kind: element
      parent: change-plan
    - identity: semantic-delta
      kind: element
      parent: change
    - identity: expected-semantic-model
      kind: element
      parent: semantic-delta
    - identity: quality-record
      kind: capability
      parent: apply
    - identity: delegation
      kind: capability
      parent: apply
    - identity: evidence-and-diagnosis
      kind: element
      parent: apply
    - identity: semantic-delta-application
      kind: capability
      parent: archive
    - identity: experimenter
      kind: element
      parent: subagents
    - identity: writing
      kind: element
      parent: guidance
    - identity: model-authoring
      kind: element
      parent: writing
    - identity: change-authoring
      kind: element
      parent: writing
    - identity: agent-workbench
      kind: capability
      parent: guidance
    - identity: skill-generation
      kind: capability
      parent: agent-workbench
    - identity: subagent-generation
      kind: capability
      parent: agent-workbench
    - identity: shared-references
      kind: capability
      parent: agent-workbench
    - identity: git-extension
      kind: capability
      parent: extensions
    - identity: workspace-and-configuration
      kind: capability
      parent: project.root
    - identity: workspace
      kind: capability
      parent: workspace-and-configuration
    - identity: project-config
      kind: capability
      parent: workspace-and-configuration
    - identity: config-command
      kind: capability
      parent: project-config
    - identity: global-config
      kind: capability
      parent: workspace-and-configuration
    - identity: completion-command
      kind: capability
      parent: workspace-and-configuration
    - identity: context-design-principles
      kind: element
      parent: project.root
    - identity: results-and-diagnostics
      kind: element
      parent: context-design-principles
    - identity: agent-tool-integration
      removed: true
    - identity: agents
      removed: true
    - identity: apply-quality-integration
      removed: true
    - identity: apply-role
      removed: true
    - identity: apply-workflow
      removed: true
    - identity: arch-check
      removed: true
    - identity: archive-role
      removed: true
    - identity: artifact-authoring
      removed: true
    - identity: artifact-graph
      removed: true
    - identity: artifact-workflow-commands
      removed: true
    - identity: authoring-conventions
      removed: true
    - identity: branch-isolation
      removed: true
    - identity: business-specification-standard
      removed: true
    - identity: candidate-commands
      removed: true
    - identity: change-archive
      removed: true
    - identity: change-formation
      removed: true
    - identity: change-implementation
      removed: true
    - identity: change-progress-overview
      removed: true
    - identity: change-realization
      removed: true
    - identity: change-sync
      removed: true
    - identity: check-command
      removed: true
    - identity: cli
      removed: true
    - identity: collaboration-structure
      removed: true
    - identity: command-reference-consistency
      removed: true
    - identity: completion-introspect
      removed: true
    - identity: decision-record-mechanism
      removed: true
    - identity: delivery-validation
      removed: true
    - identity: design-exploration
      removed: true
    - identity: deterministic-operations
      removed: true
    - identity: element-kind
      removed: true
    - identity: expected-command
      removed: true
    - identity: explore-brainstorming
      removed: true
    - identity: explore-role
      removed: true
    - identity: extension-mechanism
      removed: true
    - identity: failure-diagnosis-guidance
      removed: true
    - identity: framework-identity
      removed: true
    - identity: git-adapter
      removed: true
    - identity: implementation-first-path
      removed: true
    - identity: instruction-loader
      removed: true
    - identity: intent-first-path
      removed: true
    - identity: interaction-surfaces
      removed: true
    - identity: list-command
      removed: true
    - identity: mechanism-expression-authoring
      removed: true
    - identity: model-reading-guidance
      removed: true
    - identity: optimization-execution
      removed: true
    - identity: optimizer-findings
      removed: true
    - identity: optimizer-protocol
      removed: true
    - identity: optimizer-smells
      removed: true
    - identity: participants
      removed: true
    - identity: project-build-role
      removed: true
    - identity: project-config-loading
      removed: true
    - identity: project-config-management
      removed: true
    - identity: project-tooling-configuration
      removed: true
    - identity: propose-review
      removed: true
    - identity: propose-role
      removed: true
    - identity: propose-workflow
      removed: true
    - identity: quality
      removed: true
    - identity: quality-cli
      removed: true
    - identity: quality-collaboration-guidance
      removed: true
    - identity: quality-execution-model
      removed: true
    - identity: quality-orchestration
      removed: true
    - identity: quality-writeback
      removed: true
    - identity: realization
      removed: true
    - identity: realization-process
      removed: true
    - identity: recovery-protocol
      removed: true
    - identity: relationship-kind
      removed: true
    - identity: relationship-semantics
      removed: true
    - identity: reviewer-protocol
      removed: true
    - identity: semantic-delta-entry
      removed: true
    - identity: semantic-objects
      removed: true
    - identity: semantic-validation
      removed: true
    - identity: show-command
      removed: true
    - identity: snack-role
      removed: true
    - identity: snack-workflow
      removed: true
    - identity: status-command
      removed: true
    - identity: subagent-self-read
      removed: true
    - identity: task-decomposition
      removed: true
    - identity: tool-invocation-references
      removed: true
    - identity: tool-paths
      removed: true
    - identity: workspace-init
      removed: true
    - identity: workspace-init-update
      removed: true
    - identity: workspace-update
      removed: true
    - identity: change-lifecycle
      kind: element
      parent: change
  relationships:
    - source: change-plan
      kind: constrains
      target: apply
    - source: metamodel
      kind: constrains
      target: hierarchical-elements
    - source: metamodel
      kind: constrains
      target: relationships
    - source: semantic-delta
      kind: constrains
      target: apply
    - source: user
      kind: constrains
      target: agent
    - source: apply
      kind: consumes
      target: change-plan
    - source: apply
      kind: consumes
      target: semantic-delta
    - source: archive
      kind: consumes
      target: agent-exchange
    - source: archive
      kind: consumes
      target: semantic-delta
    - source: delegation
      kind: consumes
      target: agent-exchange
    - source: explore
      kind: consumes
      target: decision-record
    - source: optimization
      kind: consumes
      target: agent-exchange
    - source: propose
      kind: consumes
      target: decision-record
    - source: quality-record
      kind: consumes
      target: agent-exchange
    - source: review
      kind: consumes
      target: agent-exchange
    - source: semantic-model-build
      kind: consumes
      target: decision-record
    - source: git-extension
      kind: extends
      target: apply
    - source: git-extension
      kind: extends
      target: archive
    - source: apply
      kind: precedes
      target: archive
    - source: explore
      kind: precedes
      target: propose
    - source: propose
      kind: precedes
      target: apply
    - source: review
      kind: precedes
      target: optimization
    - source: snack
      kind: precedes
      target: review
    - source: archive
      kind: produces
      target: semantic-model
    - source: workspace
      kind: produces
      target: agent-exchange
    - source: agent
      kind: invokes
      target: deterministic-operations
      removed: true
    - source: apply
      kind: precedes
      target: review
      removed: true
    - source: apply-role
      kind: responsible-for
      target: apply
      removed: true
    - source: archive
      kind: invokes
      target: deterministic-operations
      removed: true
    - source: archive-role
      kind: responsible-for
      target: archive
      removed: true
    - source: assignment-commands
      kind: consumes
      target: agent-exchange
      removed: true
    - source: change-formation
      kind: consumes
      target: semantic-model
      removed: true
    - source: change-formation
      kind: precedes
      target: change-implementation
      removed: true
    - source: change-formation
      kind: produces
      target: change
      removed: true
    - source: change-implementation
      kind: consumes
      target: change
      removed: true
    - source: change-implementation
      kind: precedes
      target: archive
      removed: true
    - source: change-realization
      kind: consumes
      target: change
      removed: true
    - source: check-command
      kind: consumes
      target: decision-record
      removed: true
    - source: decision-record-mechanism
      kind: produces
      target: decision-record
      removed: true
    - source: delivery-validation
      kind: validates
      target: framework-identity
      removed: true
    - source: design-exploration
      kind: consumes
      target: decision-record
      removed: true
    - source: deterministic-operations
      kind: consumes
      target: change
      removed: true
    - source: deterministic-operations
      kind: consumes
      target: decision-record
      removed: true
    - source: deterministic-operations
      kind: consumes
      target: semantic-model
      removed: true
    - source: deterministic-operations
      kind: produces
      target: decision-record
      removed: true
    - source: deterministic-operations
      kind: validates
      target: semantic-delta
      removed: true
    - source: deterministic-operations
      kind: validates
      target: semantic-model
      removed: true
    - source: explore
      kind: invokes
      target: decision-record-mechanism
      removed: true
    - source: explore
      kind: invokes
      target: deterministic-operations
      removed: true
    - source: explore-role
      kind: responsible-for
      target: explore
      removed: true
    - source: framework-identity
      kind: constrains
      target: workspace-init-update
      removed: true
    - source: git-adapter
      kind: extends
      target: apply
      removed: true
    - source: git-adapter
      kind: extends
      target: archive
      removed: true
    - source: guidance
      kind: constrains
      target: shared-references
      removed: true
    - source: guidance
      kind: constrains
      target: skill-generation
      removed: true
    - source: guidance
      kind: constrains
      target: subagent-generation
      removed: true
    - source: neovim
      kind: consumes
      target: cli
      removed: true
    - source: optimization
      kind: consumes
      target: change
      removed: true
    - source: optimizer
      kind: responsible-for
      target: optimization
      removed: true
    - source: project-build-role
      kind: responsible-for
      target: semantic-model-build
      removed: true
    - source: propose
      kind: invokes
      target: decision-record-mechanism
      removed: true
    - source: propose
      kind: invokes
      target: deterministic-operations
      removed: true
    - source: propose-review
      kind: invokes
      target: deterministic-operations
      removed: true
    - source: propose-role
      kind: responsible-for
      target: propose
      removed: true
    - source: quality
      kind: validates
      target: change-implementation
      removed: true
    - source: quality-cli
      kind: consumes
      target: agent-exchange
      removed: true
    - source: review
      kind: consumes
      target: change
      removed: true
    - source: review
      kind: validates
      target: change-implementation
      removed: true
    - source: reviewer
      kind: responsible-for
      target: review
      removed: true
    - source: semantic-model-build
      kind: invokes
      target: decision-record-mechanism
      removed: true
    - source: semantic-model-build
      kind: produces
      target: semantic-model
      removed: true
    - source: snack
      kind: invokes
      target: deterministic-operations
      removed: true
    - source: snack
      kind: precedes
      target: quality
      removed: true
    - source: snack-role
      kind: responsible-for
      target: snack
      removed: true
    - source: workspace-init
      kind: produces
      target: agent-exchange
      removed: true
    - source: explore
      kind: invokes
      target: experimenter
    - source: apply
      kind: invokes
      target: experimenter
    - source: change-lifecycle
      kind: consumes
      target: semantic-model
  elementKinds:
    - identity: perspective
      removed: true
  relationshipKinds:
    - identity: responsible-for
      removed: true
    - identity: validates
      removed: true
