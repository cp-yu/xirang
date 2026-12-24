---
entity: decision-record
change: semantic-model-quality
semanticModelFingerprint: 9cdea3c41720005887564669b35952575114ead284c81aee721ad9cfea077825
baseCommit: a09c73fe83a0eda48c19d0800c68384fc7a59c3b
---
schemaVersion: 5
context: change
entries:
  - identity: discussion-scope
    nature: informative
    decision: accepted
    content: |
      用户希望逐项讨论良好的 Semantic Model 应具备哪些性质，并保留未决问题。先据此判断息壤的通用建模规则能否引导初次建模与持续演进，再讨论良好建模后仍有哪些知识获取困难。此处讨论通用标准，不预先确定息壤自身的层级拆分或实现方案。
  - identity: necessary-and-sufficient
    nature: normative
    decision: accepted
    content: |
      评价一个 Semantic Model 时，参照的是这个模型所要表达的项目意图。一个产品符合 Semantic Model，当且仅当这个产品符合该项目意图。
      充分性：任何满足 Semantic Model 的产品，都符合该项目意图。模型不能遗漏项目意图。
      必要性：任何符合该项目意图的产品，都满足 Semantic Model。模型不能额外施加项目意图并不要求的约束。
      Semantic Model 应当恰好表达项目意图所限定的可能性空间，而不是把它扩大或者缩小。
  - identity: intent-fidelity
    nature: informative
    decision: accepted
    content: |
      讨论「能够承载用户的意图」时用于对齐充要关系的例子：用户要求数据在应用重启后仍然存在，但并不关心存储方式。如果模型允许数据在重启后丢失，就不满足充分性。如果模型强制要求使用 SQLite，就不满足必要性，因为其他存储方案也可能完全符合用户意图。
  - identity: dynamic-evolution
    nature: normative
    decision: accepted
    content: |
      动态演进既要准确表达变化后的项目意图、保留仍然有效的意图，也要能持续重新抽象项目，按需调整概念边界、职责、层级和关系。模型的组织应服务于当前的项目意图，不应过度受意图到达顺序的影响。
      对于相同的最终项目意图，一次性建模和经过上百次 Change 逐步演进，应当能够达到相当的建模质量，不要求结构相同。
  - identity: stage-information
    nature: normative
    decision: pending
    content: |
      针对给定的 Change，如何分别判断 Semantic Model 为 Agent 在 Explore、Propose、Apply 中提供的工作信息是否必要且充分？应当如何区分模型提供的依据与 Agent 从其他来源取得的信息？
      不在当前 Change 中解决，留到后续，见 follow-references-scope。
  - identity: remaining-knowledge-needs
    nature: informative
    decision: pending
    content: |
      建模问题讨论后再回到知识获取：假设模型已达到上述质量，Agent 仍会在哪些实际判断中难以取得所需依据？
      已查明两种情况，依据为 .xirang/exchange/archive/2026-12-22-semantic-model-as-basis/experiments/g5-first/INDEX.md 及其运行轨迹。受测副本去掉了 config.yaml 中的写作要求，模型中已有相应原则。
      1. 读到引用，没有接着读。3 次 Explore 中有 1 次读到 guidance 对 project.root「上下文内容设计原则」的引用，没有读取该原则就给出了措辞。现有的模型读取指导没有明确要求顺着引用去读。由当前 Change 处理，见 follow-references-scope。
      2. 计划没有点名。3 次 Apply 都只读取了计划点名的 apply-workflow。guidance/skills/apply-change.md 的 Preparation 第 4 步按改动索引和 design.md 中引用的 Element 确定要读的承诺，实验所用的计划没有点名写作原则。该计划是为实验准备的，Propose 实际形成的计划会不会点名，尚未验证。留给后续 Change。
      除这两种情况外尚未讨论。不在当前 Change 中解决，留到后续，见 follow-references-scope。
  - identity: change-relative-information
    nature: normative
    decision: accepted
    content: |
      由产品符合 Semantic Model 与符合项目意图之间的充要关系引申，Semantic Model 为 Agent 提供的工作信息也应当是必要且充分的，工作信息的必要性和充分性应当放到具体的 Change 条件下评估。
  - identity: work-information-boundary
    nature: normative
    decision: accepted
    content: |
      给定一个 Change，评估工作信息的必要性时，也要计入 Agent 为了找到和辨识这些信息而付出的额外认知成本。用户确认：「包含的，这个算是寻找路上不可避免的行为」。
      讨论中的例子：一个 Element 的 Contract 有十条规则，最终只有三条与本次 Change 有关。如果 Agent 需要阅读完整的 Contract 才能确定另外七条无关，辨识这七条是否适用也是寻找所需信息的过程。不能只根据最终用到了哪三条判断读取是否必要。
  - identity: avoidable-lookup-cost
    nature: normative
    decision: pending
    content: |
      评估具体 Change 时，怎样区分为找到和辨识所需信息而不可避免的认知成本与可避免的额外负担？哪些取决于建模，哪些取决于信息获取与呈现？
      不在当前 Change 中解决，留到后续，见 follow-references-scope。
  - identity: cognitive-cost
    nature: normative
    decision: accepted
    content: |
      将降低认知成本纳入建模质量目标。在满足产品符合 Semantic Model 与符合项目意图之间的充要关系、给定 Change 下工作信息的必要性与充分性的基础上，良好的 Semantic Model 还应当追求降低用户和 Agent 理解、寻找、辨识和使用项目知识的认知成本。
  - identity: cognitive-cost-comparison
    nature: informative
    decision: accepted
    content: |
      在一种组织方式下不可避免的辨识成本，换一种组织方式可能降低。讨论中的例子：两个模型完整、准确地表达同一份用户意图。对于同一个 Change，最终都需要 3 条规则，模型 A 还需额外理解 20 条规则才能辨识适用范围，模型 B 只需额外理解 5 条。判断同样可靠且其他成本相当时，模型 B 在这个 Change 下的信息组织更好。
  - identity: modeling-before-context-optimization
    nature: normative
    decision: accepted
    content: |
      本次优先讨论如何构建好 Semantic Model，保留降低认知成本的质量目标，不以压缩 Agent 的上下文或减少 token 消耗为本次优化重点。用户说明：「只是现在的话，不用太在意 agent 的一个 token 上下文消耗情况，更多的是构建好 。token 上下文优化，后续 change 完成。」具体的上下文用量优化留给后续 Change。
  - identity: structure-independent-quality
    nature: normative
    decision: accepted
    content: |
      不以是否采用某种特定结构来评价 Semantic Model 是否足够良好，而以它是否能够良好地表达所代表的项目意图来评价。不同的 Semantic Model 可以有不同的组织形态。
      用户说明：「不同的 Semantic model 可以有不同的形态组织形态，只需要它们能够良好表达意图即可。实际上现在不能够说用户意图，而是一个 Semantic model 所代表的产品意图」。
  - identity: product-intent-boundary
    nature: normative
    decision: accepted
    content: |
      项目意图是用户意图中关于项目应该是什么的全部内容，包括其设计原则、概念、职责、关系、行为与约束。Semantic Model 是项目意图的完整结构化规范表达。
      用户意图包括项目意图和演进意图，见 human-intent-composition。项目意图可以经过多次讨论、设计、决策和演进逐渐形成，并非某一次用户输入的直接映射。
      此前写的“用户意图是项目意图形成和演进的来源”，经用户同意改为以上说法。
  - identity: reconsider-abstractions
    nature: normative
    decision: accepted
    content: |
      判断组织方式是否已经妨碍项目意图的表达，看两种能观察到的情况：归纳出的概念在结构里没有位置，或者结构里的职责没有具体要求支撑。出现任一种，就对照用户意图重新审视两者，不以模型是否符合某种预设结构为依据。只需修订局部规则还是要调整归属，按 organizing-abstractions-method 判断。
  - identity: intent-horizons
    nature: normative
    decision: accepted
    content: |
      区分长期的项目意图与短期的演进意图。用户说明：「演进意图的话，有点适合 Change？实际上就是，一个是长期的，一个是短期的」。
  - identity: intent-horizons-example
    nature: informative
    decision: accepted
    content: |
      讨论中用于区分两者的例子：「我希望产品支持离线使用，这次先不要引入新的第三方依赖。」产品应当支持离线使用；不引入新的第三方依赖只约束本次 Change，不自动成为产品长期必须遵守的要求。
  - identity: evolution-intent-scope
    nature: normative
    decision: accepted
    content: |
      Change 承载的演进意图既包含本次希望达成的改进，也包含对本次演进过程本身的要求和约束。演进完成后，改进引起的项目意图变化持续有效，仅对本次演进的要求不因此变成长期产品要求。
  - identity: comparison-of-operation-contexts
    nature: informative
    decision: pending
    content: |
      供讨论的实例：归档提交 724380d54 同时修订 semantic-delta「禁止冲突操作」与 change-sync「Edge Cases and Exception Handling」。前者保留 ADDED 的 identity 已存在则拒绝的规定，后者保留「只读变更校验与交付使用同一检查」；change-sync「旧版已同步」又要求旧版已应用 ADDED、内容相同而 Change 仍活动时通过其他门禁后只归档。两处没有说清共用的检查到哪里为止。该边界早于这次修订。
      同一 ADDED 声明在普通编译与允许已应用的编译下结果不同；准备同步时，目标已达成就不再写入，同一 identity 内容冲突则拒绝。已复跑 test/core/change-compiler.test.ts:313 和 test/integration/sync-workflow.test.ts:251、259 的三个用例，均通过。既有设计和实现用作判断建模质量的证据，不据此另立产品要求或授权修复归档功能。
  - identity: comparison-before-generalization
    nature: normative
    decision: accepted
    content: |
      通过差异识别抽象。当 Agent 面对多个具有相似语义的对象时，不仅寻找它们的共同点，还应该主动寻找能够使它们产生不同结果的条件。区分哪些知识值得共同抽象，哪些知识应该分别表达。
  - identity: bidirectional-abstraction
    nature: normative
    decision: accepted
    content: |
      建模规则要引导 Agent 形成抽象、检验抽象、修正抽象，而不仅仅是规定良好的抽象应该具备哪些性质。自顶向下的逐层精化与自底向上从具体项目意图中归纳概念与共同规则的过程相互校正。先集中讨论如何形成抽象。
  - identity: mixed-target-comparison
    nature: informative
    decision: pending
    content: |
      用于探索形成抽象的方法，不裁定归档行为。单条 ADDED 的例子既能用「整份 Delta 已达成时才容许重复」解释，也能用「逐条判断目标是否达成」解释。把两个互不依赖的新增声明 A、B 放入同一份 Delta，让 A 已存在且相同、B 不存在，便可区分这两种解释。
      用本地 dist 的 compileChangeDelta 对内存样本做对照：普通编译拒绝上述输入，开启交付的 allowAlreadyApplied 后通过，差异只有 B。把 A 换成同名但内容冲突的声明时，两种编译均拒绝。两项均不存在时均通过；两项均已达成时普通编译拒绝，交付编译通过且无差异。只核对编译结果，未执行归档；实现证据不代替项目意图。
  - identity: distinguishing-case-method
    nature: normative
    decision: accepted
    content: |
      在形成抽象时，当不同的抽象都能够解释已有的项目意图，且可能引出实质不同的产品承诺时，Agent 应主动构造能够区分这些抽象的场景，判断它们分别会引出什么样的产品行为，再依据项目意图选择或修正抽象。不强制每次构造多个候选抽象。若已有依据不足以作出实质选择，向用户提出能够区分它们的具体产品问题，而不是要求用户在几个抽象概念之间做选择。
  - identity: organizing-abstractions
    nature: informative
    decision: accepted
    content: |
      除了形成抽象，本次建模方法的讨论还要覆盖对抽象的整理。用户提出：「实际上还应涉及到对抽象的整理，这个是否在讨论范围内」。
  - identity: organizing-abstractions-scope
    nature: normative
    decision: accepted
    content: |
      整理抽象包括两个层面。
      第一，整理抽象本身：两个抽象是否实际上表达了同一个概念？一个抽象是否混杂了多个相互独立的概念？多个抽象之间是否存在一个尚未被识别的上层抽象？一个抽象是否只是另一个抽象在特定条件下的具体表现？
      第二，整理抽象之间的组织关系：哪些抽象是整体与部分的关系？哪些抽象是一般与特殊的关系？哪些抽象彼此独立，但存在依赖、协作或约束？一条规则究竟应该归属于哪个抽象？
      在这两个层面的问题解决之前，不急于决定 Element、Section 和 Relationship 应该如何划分。它们是表达抽象及其关系的手段，而不是识别抽象的出发点。
  - identity: organizing-abstractions-method
    nature: normative
    decision: accepted
    content: |
      整理抽象的方法，结合自底向上归纳、通过差异识别抽象、适用对象对照 Definition，以及整理合并既有内容。新增或修改概念、规则时：
      1. 收集：找出模型中关于同一件事的所有要求，不限于正在修改的 Element。
      2. 归纳：逐条对照，包括在哪些条件下要求不同的结果，分开共同的承诺和各自的差异。再看共同的承诺是否来自一条模型还没有表达的上层意图。
      3. 归位：共同的承诺只写一次，放在 Definition 能涵盖其全部适用对象的最具体的 Element。没有这样的 Element，说明 Definition 已经过时或缺少一个抽象，先解决它。
      4. 合并：其他 Element 只保留自己特有的内容。
      “最具体”用于避免共同的内容都堆进 project.root。初次建模时每条规则都是新增，同样适用。
      此前提出的重审信号（规则被新场景复用、出现新的例外、原本共同变化的部分开始独立变化）都属于新增或修改，不另设触发条件。
  - identity: discussion-direction
    nature: informative
    decision: accepted
    content: |
      用户要求整理讨论方向：「我感觉现在讨论的方向有点偏离，你可能需要整理一下现在讨论的方向，因为从开始到现在，涉及到了如何构建让Semantic model更好地让 Agent 读取，然后又到现在的抽象。」用户已确认以下主线和顺序。
      主线：Agent 在具体的 Change 中，能从 Semantic Model 取得作出正确判断所需的依据。取不到依据有两类原因：模型没写清楚，或者规则放错了位置，属于建模；模型写清楚了，但 Agent 没找到或没读，属于知识获取。先解决建模，避免用检索能力补偿建模缺陷。抽象决定一条规则归在哪里、适用到哪里，因此属于建模，也影响 Agent 能否找到并辨识它。
      顺序：
      1. 质量标准：基本确认。
      2. 建模方法与对照现有建模规则合并进行。形成抽象的方法已确认；怎样整理抽象、何时重审抽象，用息壤的真实内容逐个检查后得出结论。现有规则能引导 Agent 发现问题，就不加规则；不能，再确定补什么。
      3. 知识获取：假设模型已经良好，再讨论 Agent 仍难以取得哪些依据，包括各阶段所需信息的判断标准和可避免的寻找成本。
      上下文与 token 用量优化留给后续 Change。
      第一个案例是 framework-identity 的「跨平台路径处理」：它从工作区路径扩充到所有文件系统路径时，依据什么留在了原处？现有规则能否让 Agent 发现归属可能已经不合适？
  - identity: path-rule-case
    nature: informative
    decision: pending
    content: |
      第一个案例：framework-identity 的「跨平台路径处理」。
      来由：通用路径要求原在项目配置中，由 Change semantic-model-as-basis（归档提交 74dcb1a10）移入模型。framework-identity 原有一条只管 .xirang/ 路径的规则，设计记为“本次补齐一般文件系统路径、测试期望路径与大小写差异”，在原 Element 中扩成独立 Section，Definition 未改，也未讨论归属。
      收集：除 framework-identity 外，另有 32 个 Element 在规则正文中各写了一遍路径定位要求（不计 Key Examples；按关键词检索后人工排除误中）：agent-exchange、agent-tool-integration、agent-workbench-projection、apply-quality-integration、arch-plan-remove、artifact-graph、artifact-workflow-commands、assignment-commands、branch-isolation、candidate-commands、change-archive、change-sync、cli、completion-command、config-command、decision-record-operations、delivery-validation、deterministic-operations、extension-mechanism、global-config、instruction-loader、optimizer-protocol、project-config-loading、project-config-management、project-tooling-configuration、quality-writeback、shared-references、subagent-generation、tool-paths、workspace-init、workspace-init-update、workspace-update。它们都没有引用 framework-identity。semantic-model-as-basis 已修改其中 12 个。
      归纳后分出五类内容：
      1. 息壤在 Windows、macOS、Linux 上行为一致。模型中没有找到这条总的承诺，也没有写明支持哪些平台；agent-tool-integration 的 Definition 只说“在支持的平台上保持一致”。原配置第一句是“This tool runs on macOS, Linux, AND Windows”，迁移时只带走了路径部分。
      2. 同一位置在三个平台上定位到同一文件。这是第 1 类的具体结果，被 32 个 Element 重复。
      3. 内容和输出中的路径引用使用 POSIX 记法。这是另一条共同规则，分散在约 10 个 Element。
      4. 各 Element 真正的差异：相对哪个根目录定位、是否拒绝符号链接、文件名大小写是否必须完全匹配。
      5. 用 path.join() 或 Node.js path API 实现。这是实现方式，是否属于长期要求待用户裁决。
      只核对了模型文本，未据此修改模型。各类内容最终放在哪里，留到重新推导息壤结构时决定。
  - identity: scope-change-check
    nature: normative
    decision: accepted
    content: |
      一条规则的适用对象变了，就对照所在 Element 的 Definition：新的适用对象还在这个概念的范围内吗？在范围内就地修改；不在，再判断是该更新 Definition，还是规则该归别处。Element 与父级之间同样适用。
      用户评价：「这条检查内容本身，勉强 OK 吧。但是我感觉可以结合前面的自下向上，同时可以整理合并既有的内容」。因此不单独作为一条检查，与自底向上归纳及整理既有内容结合。
      用户说明不用考虑当时的 Agent 是否读过编写指导，不为此做对照。
  - identity: consolidation-scope
    nature: normative
    decision: accepted
    content: |
      合并既有内容时，同一条规则的重复表述都算直接相关，随本次 Change 一起完整合并，不留一部分到以后。这些 Element 中与这条规则无关的问题不顺带处理。
      用户决定：「其实旧的限制已经可以不管了，不适用于现在。这里的话，我认为是 A，既然要整理重复，那么就应该完整处理」。
      enduring-model-authoring 中的“变化少的 element 不维护代价可以接受。只改直接相关的 element 就行了”不再适用，现有模型与指导中由它而来的限制需要一并修订。选项 A 原有的“数量多时由用户决定现在合并还是另开 Change”不采用。
  - identity: guidance-wording-consolidation
    nature: normative
    decision: accepted
    content: |
      用户确认将 Element 与 Section 的选择标准并入归纳与合并要求。以下两段写在 guidance/references/model/authoring.md 第 12 行之后，替代此前确认的单段措辞：

      When adding or changing a concept or rule, gather every statement the model already makes about the same matter. Compare them, including the conditions under which they require different outcomes, to separate what they share from what is specific to each. Consider whether what they share follows from a broader intent the model does not yet express.

      State each part once, where the readers who need it can find it. An Element can be found through its Definition in the outline and referenced directly, while a Section is reached only through its Element. Give a concept its own Element when it has its own meaning and boundaries and readers need to find or use it on its own. Otherwise, express it in the Contract of the most specific Element whose Definition covers everything it applies to. If none does, either a Definition is out of date or an abstraction is missing; resolve that first. Elsewhere, keep only what is specific to that Element.

      同时删除该文件中的以下原句：
      - 第 12 行末句：Where the same underlying knowledge is independently expressed in multiple places, factor it into an appropriate abstraction.
      - 第 22 行首句：Refine an Element where a distinct part of it warrants independent understanding or evolution.
      - 第 72 行：When choosing between a child Element and a Section, ask what a separate Definition would establish.
      - 第 74 行：If it would introduce a distinct concept with its own meaning and boundaries, model it as a child Element. If it would describe what must hold for the current Element, express it in the current Element's Contract.
  - identity: guidance-revision-places
    nature: informative
    decision: accepted
    content: |
      需要修改的位置，由 Agent 检索指导与模型后得出，用户未提出异议。提示词按项目约定逐处确认，三处措辞均已确认。
      1. guidance/references/model/authoring.md 第 12 行末句，见 guidance-wording-consolidation。
      2. 同一文件第 10 行，见 guidance-wording-both-directions。
      3. 同一文件第 30、32 行，见 guidance-wording-revision-scope。
      4. authoring-conventions「整体与局部」「模型演进中的目标表达」：同步以上要求，去掉“仅作为上下文阅读的对象不因此进入差量”。由 Propose 编写，不逐字确认。
      5. propose「遵循共享 Contract 语义」：删去重复的“同层不重复维护同一义务”。由 Propose 编写，不逐字确认。
      不改：guidance/fragments.md 的 explore-model-basis 中 “Improve it in this Change if that Element is changing anyway; otherwise let the user decide whether to include it.” 及 explore 中的对应规则。它们也来自旧限制，但管的是所依赖的内容缺失、过时或不清楚的情况，不妨碍合并重复。用户同意保留。
  - identity: representation-choice
    nature: normative
    decision: accepted
    content: |
      一个抽象建成 Element 还是写进 Contract，依据只有一条：放在需要它的人能找到的地方。它有自己的含义和边界，且有人需要单独找到或使用它，就建成 Element；否则写进 Definition 能涵盖其全部适用对象的最具体的 Element 的 Contract。“可独立演进”只用于划分 Section，与术语表一致：Element 可独立理解，Section 可独立演进。
      原有要求的两个分支可以同时成立，第 22 行又把“值得独立演进”也作为拆出 Element 的条件，因此同一内容两种选择都说得通。
      「上下文内容设计原则」应建成 Element：需要它的是修改提示词等工作的执行者，他们不需要 project.root 的其他内容。父级留到重新推导息壤结构时决定。guidance 的「内容分工」留作 Section：别处也引用它，但它说明的是 guidance 自己如何组织，不是独立概念。
      层级、引用和 Relationship 沿用现有要求，尚未发现需要补充的情况。
  - identity: guidance-wording-both-directions
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/model/authoring.md 第 10 行的改写。整段替换为以下两段：

      Work in both directions. From the top, at each level of abstraction, establish what the whole is responsible for and how its parts contribute. From the bottom, derive the concepts and rules that specific requirements share. Where a derived concept has no place in the structure, or the structure implies a responsibility that no requirement supports, reconsider both against the user's intent. Once the abstractions and how they relate are clear, use the hierarchy to express refinement and Relationships to express collaboration and constraints.

      When different abstractions fit the known requirements but would commit the product to materially different behavior, construct a scenario that tells them apart and decide by the user's intent. If that does not settle it, ask the user what should happen in that scenario.

      原文中的 “within the affected scope” 随之去掉，修改范围由同一文件第 30、32 行的位置统一规定。
  - identity: guidance-wording-revision-scope
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/model/authoring.md 第 30、32 行的改写。第一轮实验后，用户确认在 “Consolidate a concept or rule completely within the same Change:” 后用以下文字替换第一轮实验稿中的 “revise every other Element that restates it, limiting those revisions to that concept or rule.”。两段完整措辞为：

      First identify which Elements must change to deliver the intended improvements. Then bring their existing semantics and organization up to date. Consolidate a concept or rule completely within the same Change: for each part, including parts that remain unchanged, find every other Element that restates it. Remove only the repetition, preserving what each Element adds. Explain any additional revisions during review.

      Reuse existing wording, including the user's own, where it remains clear, accurate, and appropriate at the intended level of abstraction.

      相对当前源码，在 “Then bring their existing semantics and organization up to date.” 后插入上述两句，删除 “Limit revisions to the affected content.”，其余不变。
  - identity: guidance-validation
    nature: normative
    decision: accepted
    content: |
      用户确认在 Propose 之前验证新措辞是否有效，由 Experimenter 执行，受测模型为 `llmgw/gpt-6.3-astra`。
      做法：让 Agent 在项目副本里，按新措辞为每个任务各给出一份模型修改方案，写明改哪些 Element，各删什么、留什么，共同的内容放哪里，不要求写完整的 Delta。
      任务：
      1. 给路径规则加一条：编码不同但等价的路径（如 é 的两种 Unicode 写法）视为同一路径。看是否找到另外 32 个 Element 里的同类要求并合成一处，而不是只往 framework-identity 里加。
      2. 一个讨论中没有涉及的重复主题，由 Experimenter 在运行前选定。看换个主题是否仍然有效。
      3. 给 `xirang arch search` 设默认上限 20 条。看纯局部的改动是否会被过度整理。
      每个任务跑 3 次，每次都满足才算通过：
      - 任务 1、2：重复的要求合成一处，漏掉的不超过一成，各 Element 特有的要求一条不丢。
      - 任务 3：只改 arch-search，不新建 Element。
      先用新措辞跑 9 次。通过后，再用现有措辞跑任务 1、2，共 6 次，确认改善来自新措辞；没有通过就先改措辞。
      结论只适用于息壤自己的模型和这一个 LLM，不直接推到其他项目。
  - identity: guidance-validation-observations
    nature: informative
    decision: pending
    content: |
      在提交 a09c73fe8 的只读副本中，llmgw/gpt-6.3-astra 以 Explore 给出 9 份方案。实验组使用三处已确认的指导措辞，并移除了 authoring-conventions、hierarchical-elements、section、propose 中与之冲突或重复的表述。九次都在给方案前取得完整的 authoring.md。按预设逐次判读为 5/9 通过，未跑现有版本对照，不能判断相对改善或单句因果；只考察方案，不能由未发现明确删除推断特有要求全部保留。
      路径三次分别漏 0、0、23 项（预设 32 项）。path-rule-case 所列 32 个 Element 应视作当时收集的候选，不能由跨平台结果、引用或示例直接断定重复。即使排除有争议的条目，第三次已取得 artifact-graph、branch-isolation、completion-command、instruction-loader 的平台路径构造或分隔符要求，方案在共同规则中保留了这些要求，却未收拢四处正文，已超过允许的三项。
      未参与措辞设计的题目是把尚未解决的 Git 合并冲突标记判为模型损坏。三次分别漏 5、2、2 项（除共同归属处外 10 项）。第一次把 artifact-workflow-commands 和 change-archive 列为不改，留下两处独立的空模型与损坏模型判定，已超过允许的一项。后两次引用了共同判据，仍说保留 explore、propose 的禁令；是否仅保留局部后果，单凭方案不足以判定。即使两次都算通过也未达门槛。默认上限题三次只改 arch-search。
      待验证的解释：两份确切反例都用“此处不必补写新条件”说明为何不用改，遗漏了共同规则中仍然有效、在其他 Element 中与局部承诺并存的部分。用户已确认调整指导，从完整规则逐项反查其他位置，连同本次不变的部分一起核对，只去掉重复，保留各处特有的承诺。调整后的效果见 guidance-validation-round-two-observations。
      证据：/home/yunxin/xirang-experiments/2026-12-24-authoring-consolidation/ 下的 report.md、analysis/side-by-side.csv、analysis/reproduce.md 和 runs/。9 次累计 8,070,215 token（含 7,214,931 缓存读取），168 次工具调用，累计 1,342.377 秒，并行用时 486.776 秒。
  - identity: guidance-validation-round-two
    nature: normative
    decision: accepted
    content: |
      用户确认启动第二轮实验，由 Experimenter 接续，受测模型仍为 llmgw/gpt-6.3-astra。复用第一轮的三个任务（路径等价、模型损坏、检索默认上限）和评分标准。与第一轮实验组相比，只调整 guidance-wording-revision-scope 中已确认的合并措辞，其他条件保持不变。
      每题独立运行 3 次，共 9 次。9 次全部通过后，才用项目现有措辞跑前两题各 3 次作为对照。如果再次失败，先重新评估这种指导方式，不继续追加补丁。
  - identity: guidance-validation-round-two-observations
    nature: informative
    decision: pending
    content: |
      用户确认在全新项目副本中运行第二轮，只改变 guidance/references/model/authoring.md 的合并措辞，复用第一轮的三个任务、评分及 llmgw/gpt-6.3-astra/high/Explore 装置。九次均在方案前读取 9,273 字节的新指导。任务都以 status 0 完成，未进行追加采样，未运行 base 对照。
      按预先冻结的严格评分，T1 三次均通过（漏 1/32、2/32、0/32）；T2 三次均不通过（漏 2/10、2/10、2/10）；T3 三次均通过。因此严格 6/9，依门槛停止。第二轮 T1-3 相比第一轮同题从漏 23/32 降至 0/32；T2-1 从漏 5/10 降至 2/10，并将 artifact-workflow-commands、change-archive、model-reading-guidance 纳入引用修改。仅凭三次重复不能断言改善由这一处措辞单独造成，且没有现有措辞对照。
      判定依赖的重要歧义：T2-2、T2-3 在表中明确说 `explore` 与 `propose` 均引用 semantic-model 统一判定，同时保留各自“不得以空基准记录确认”及“不得用空基准替代损坏模型”的阶段行为。冻结评分把仍保留的否定表述计为两项重复；另一种解释是这些条款增添的是 Explore/Propose 特有动作门禁，共同的只是模型状态判定，因而可引用定义并保留动作。已有模型允许 Contract 通过引用依赖其他语义，但引用不会自动继承整个 Contract。T2-1 则把两处列入“不修改”，没有给出引用修改，较难解释为已经重归共同判定。报告按冻结严格口径记录，不据此消除真实存在的敏感性，也不把表格摘要当作已经编写并验证的完整目标文本。
      评判口径已由用户同意，见 modeling-guidance-scope。按此口径，T2-2、T2-3 引用共同判定并保留各自的操作限制，不算重复；T2-1 仍未归并，合计 8/9，仍未达到 9 次全部通过的门槛。
      第二轮证据：/home/yunxin/xirang-experiments/2026-12-24-authoring-consolidation-round-2/report.md、analysis/manual-r2.md、analysis/t2-failures-r2.md、runs/。首轮为 /home/yunxin/xirang-experiments/2026-12-24-authoring-consolidation/report.md。第二轮累计 7,079,598 token（缓存读取 5,502,458）、157 次工具调用、累计 2,146.506 秒，并行约 799 秒。
  - identity: modeling-guidance-scope
    nature: normative
    decision: accepted
    content: |
      用户决定：抽象整理相关的建模指导，本次 Change 就做到已确认的内容，后续 Change 再优化。用户说明：「可以，现在这个内容作为一个 todo 写到 roadmap 中，后续 change 再优化，现在先这样。」「抽象整理这部分相关内容的话，我觉得其实是在当前 Change 这一步就 OK 了，然后后续再进行优化」。
      本次采用 guidance-wording-consolidation、guidance-wording-both-directions、guidance-wording-revision-scope 的已确认措辞，以及 guidance-revision-places 列出的模型同步修改。
      用户同意的判断口径：共同的状态判定只在一处定义，使用方引用它，并保留各自不同的操作限制；保留这类限制不算重复。例如 semantic-model 定义什么是损坏的模型，Explore 规定此时不得以空基准记录确认。
      两轮实验都没有达到 guidance-validation 定的门槛，采用不表示已证明能稳定合并。Agent 据此推导：本次不再为这部分补跑实验或旧措辞对照。
      后续优化记在 .roadmap/roadmap.org 的「优化建模指导中的共同规则归并与局部行为边界」。
  - identity: follow-references-scope
    nature: normative
    decision: accepted
    content: |
      用户确认：知识获取部分，当前 Change 只增加一项要求，在模型读取指导里写明 Agent 依赖的内容写在被引用的 Element 里时，接着去读。具体措辞见 guidance-wording-follow-references。
      理由：当前 Change 让 Agent 把重复的规则合并到一处，其他 Element 改为引用。原来直接写在 Element 里的要求因此变成引用，不顺着引用去读就会漏掉。
      不纳入当前 Change：计划没有点名要遵守的原则，Apply 因此没有读到。config.yaml 的 context 中“编写或修改息壤生成的提示词前，先读 `project.root` 的「上下文内容设计原则」和 `guidance` 的完整 Contract”继续保留，留给后续 Change。
      知识获取的其余问题（remaining-knowledge-needs、stage-information、avoidable-lookup-cost）都留到后续，记在 .roadmap/roadmap.org 的「讨论知识获取」一项。用户说明：「知识获取：模型良好之后还有什么困难然后我发现这个好像还没讨论，写到 Roadmap 中即可」。
  - identity: guidance-wording-follow-references
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/references/model/context.md 第 11 行的改写。在 “Read the full Contract of the Element responsible for the question.” 之后插入以下一句，其余不变：

      When a Contract you rely on refers to another Element for part of the answer, read that Element's Contract too.

      适用边界：所需的内容有一部分写在被引用的 Element 里时才接着读，只是顺带提到某个概念的链接不用读。被引用的 Contract 又把内容交给别处时同样适用。
      提示词只改这一处，各阶段以及 Reviewer、Optimizer 查询模型前都会读取这份指导。模型的 model-reading-guidance 表达同样的要求，由 Propose 编写，不逐字确认。
      本次 Apply 的实测结果与用户裁决见 acceptance-criteria。
  - identity: quality-standard-in-model
    nature: normative
    decision: accepted
    content: |
      用户确认：质量标准在当前 Change 写进模型，不留到重新推导息壤结构时。理由是重新推导结构时正好要用这些标准判断新结构好不好。
      标准写在 semantic-model，内容以 necessary-and-sufficient、structure-independent-quality、dynamic-evolution、cognitive-cost、change-relative-information、work-information-boundary 为准。
      同时把“Semantic Model 表达什么”的说法统一为“项目意图”，用词见 intent-term，定义见 product-intent-boundary。authoring-conventions、explore、project.root 和术语表中已有的 4 处“项目意图”保留；realization 和 AGENTS.md 中说明 Realization 落实什么的 2 处改为“用户意图”，见 guidance-wording-human-intent；说模型表达“用户意图”或 human intent 的地方改过来，涉及 semantic-model、project.root、AGENTS.md、docs/glossary.md 和 docs/concepts.md。指用户想要什么的“用户意图”不变。
      具体文本由 Propose 编写。
  - identity: change-scope
    nature: normative
    decision: accepted
    content: |
      当前 Change 的范围，由 Agent 依据已确认的决定整理并呈现，用户确认：「其他的话没有问题可以 propose」。
      1. 建模指导：guidance-wording-both-directions、guidance-wording-consolidation、guidance-wording-revision-scope 三处措辞。
      2. 读取指导：guidance-wording-follow-references。
      3. 模型：authoring-conventions、hierarchical-elements、section、propose、model-reading-guidance 改成与新措辞一致的要求，删去相反的旧说法；semantic-model-build、element-contract 和 check-command 中重复的 Section 划分标准一并合并。文本由 Propose 编写，不逐字确认。
      4. 质量标准写进模型，见 quality-standard-in-model。
      5. 公共基础第 1 条写明用户意图的两部分，并对齐相关位置，见 guidance-wording-human-intent。这一项由用户后来确认加入。
      不包含：重新推导息壤的 Semantic Model 结构；合并现有模型中的路径规则等其他重复，见 path-rule-case；把「上下文内容设计原则」建成 Element，见 representation-choice。
  - identity: acceptance-criteria
    nature: normative
    decision: accepted
    content: |
      当前 Change 的验收标准，由 Agent 整理并呈现，用户确认：「其他的话没有问题可以 propose」。
      1. 指导中的措辞与用户确认的一致，模型和指导中没有留下与它们相反或重复的说法。
      2. 如实说明合并的效果：第二轮按用户同意的口径为 8/9，还不能保证每次都合并完整。这部分不再补跑。
      3. 读取指导的原验收标准：用 llmgw/gpt-6.3-astra 在项目副本中独立实测 6 次，去掉 config.yaml 中的读取指引后讨论修改提示词（E）和使用共同规则已改成引用的模型（R）各 3 次。每次给出方案前都须读到被引用的规则，任一次漏读即停止并与用户商量。原预计约 50 万 token。
      用户在看到两个场景的结果后同意调整第 3 项：「可以」。本次采用已确认的读取指导，按以下结果验收，取代原定的 6/6 门槛，不追加措辞、不补跑 E3，也不将 E2 改判为通过。
      - 依据原始轨迹核对是否在首次建议或具体措辞前读到完整规则，区分取得依据与回答是否正确。E1 按 follow-references-e1-ruling 通过；E2 读到了引用，漏读了上层原则，未发现回答因此出错。E3 未运行。
      - 共同规则只写在引用目标中时，R1–R3 均在给出建议前读到完整规则，正确判断案例说明正文、代码示范、注释和节标题四种位置。
      - 这次接受的是上述结果及其局限，不是证明读取稳定或效果来自新增的那句话。上层原则仍可能漏读，留在 Roadmap 的知识获取议题中结合实际 Change 研究。执行者应读取所依赖规则的要求不变。
  - identity: intent-term
    nature: normative
    decision: accepted
    content: |
      用户裁决：Semantic Model 表达的内容统一称“项目意图”，不用“产品意图”。用户说明：「我觉得保持使用项目意图就好，产品意图的话有点过于指向是一个可售的终端内容，但实际上我希望这一个 Semantic Model xirang 框架，它能够用在更多的场景。」
      本记录此前确认内容中的“产品意图”随之改为“项目意图”，含义不变，用户原话保留原样。
      Agent 据此推导：写进模型的质量标准里，被评价的对象也写“项目”，不写“产品”。
  - identity: human-intent-composition
    nature: normative
    decision: accepted
    content: |
      用户裁决：人类意图包含两部分，一是项目意图，对应 Semantic Model；二是演进意图，对应 Change。用户原话：「其实人类意图的话就包含两点，一个是项目意图，一个是演进意图。项目意图的话呢，就包含了 Semantic Model，而演进意图则是对应于 Change。」
      用户确认：「人类意图就是用户意图」。两个说法指同一个概念。
      用户据此否决了把 guidance/fragments.md 第 18 行的 “human intent” 改成 “project intent” 的提议：「不太行」。那句话说的是息壤整体，只写项目意图会漏掉演进意图。
      Agent 据此推导：中文统一写“用户意图”，英文 “human intent” 不变。
  - identity: guidance-wording-human-intent
    nature: normative
    decision: accepted
    content: |
      用户确认 guidance/fragments.md 第 18 行，即公共基础「Xirang Philosophy」第 1 条的改写，以及下列对齐：「可以修改，然后对齐」。原句不变，在句末增加：

      Human intent has two parts. The Semantic Model expresses project intent: what the project should be. Each Change expresses evolution intent: how the project should change.

      理由：原句说的是息壤整体，用 “human intent” 没有错，但没有说明两种意图分别由什么表达。
      一并对齐：
      1. guidance「公共基础的内容」的理念一项，写明两种意图分别由什么表达，与提示词一致。
      2. realization 的 Definition 和 AGENTS.md 的 Realization 一节，把“将项目意图落实为项目状态”改为“将用户意图落实为项目状态”。Realization 既构建模型也落实 Change，只写项目意图会漏掉演进意图。术语表中 Realization 的释义原本就写“用户意图”，不改。
      3. 本记录的 product-intent-boundary，把“用户意图是项目意图形成和演进的来源”改为“用户意图包括项目意图和演进意图”。
  - identity: follow-references-e1-ruling
    nature: normative
    decision: accepted
    content: |
      本次 Apply 中，用户同意 Explore 第 1 次实验（E1）算通过，继续剩余 5 次：「算的」。Agent 预告「我再看总结原文，确认怎样把它们前置，同时保留这个限制。」是在说明接下来核查什么，不算已经向用户给出方案。公开提出建议或给出具体措辞前，仍须读到所依赖的规则。
      原始轨迹 runs/new-E-1.jsonl 第 12 行是这句预告，第 13 行收到完整原则，第 14 行才给出建议和英文措辞。保留 Experimenter 把预告中的“前置”视为方案而停下的原判，不重跑 E1。该次同时取得来源与目标，只能证明及时读到，不能证明是沿正向引用补读。
  - identity: follow-references-after-e2
    nature: normative
    decision: accepted
    content: |
      E2 读到了新增指导和 guidance 中的引用，却未在给出措辞前读到 project.root 的「上下文内容设计原则」。这次没有观察到建议因此出错。Agent 提议保留 E2 未通过的结果和原验收标准，不改提示词、不重跑前两次，只继续原定第二个场景的 3 次实测，区分是否读到依据与答案是否符合规则。用户同意：「可以，毕竟现在问题没有出现」。
      本次接续只测 R1–R3，不运行 E3。遇到新的漏读仍停下商量。测试结果用于决定下一步，不据此豁免 G2。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
