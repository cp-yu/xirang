---
entity: confirmed-design-record
semanticModelFingerprint: 88fc2d771d2bd0f116b076e73eeb1b3291aaf349668a868facd54b204f77d822
---
schemaVersion: 4
context: change
relatedIdentities:
  - subagents
  - reviewer
  - reviewer-protocol
entries:
  - identity: isolation-background
    nature: informative
    decision: accepted
    content: |
      contract-syntax-simplification 的首次独立 Review 中，Reviewer 想在副本里验证 `xirang archive`。`git clone --local` 因跨设备硬链接失败，后续命令未用 `&&` 连接，归档实际在实施检出中执行；Reviewer 自行还原，未发现实际损失。
      现有权限只靠提示词约束。CLI 仅允许 `early-partial` Review 使用独立 detached 检出，其他 Review 与 Optimization 必须在实施检出中进行（`src/core/quality/assignments.ts` 的 `verify`）。2026-12-07 的设计 D6 作此区分时，依据是 Agent 审查期间是否需要继续修改项目，未考虑 Subagent 误写。
      用户目标：无论 Agent 处理时还是 Subagent 返回时，工作环境都尽可能干净；Agent 不会动到 Subagent 的环境，Subagent 也不会误改实施检出。
  - identity: reviewer-worktree
    nature: normative
    decision: excluded
    content: |
      不为所有 Review 改用独立 worktree；`early-partial` 之外的 Review 仍在实施检出中进行，直接使用现成依赖。
      该方案曾由用户提出并确认，后经用户质疑收益、Agent 复核后撤回，用户认可缩小范围。
      理由：关键词检索 54 个归档 Change 的 531 条审查意见，只找到一次误写，且未发现实际损失（未披露的误写无法由此排除）；而每次委派都要承担创建、清理、环境准备等成本，并需修改 CLI 校验与多处模型。回到工作目录执行命令会抵消隔离；由 Agent 搬运命令和输出则损害上下文，用户明确不接受。
      再次发生误写，或确需边审边改时，可重新考虑。
  - identity: optimizer-worktree
    nature: normative
    decision: excluded
    content: |
      Optimizer 维持在实施检出中工作，不改用 detached worktree 加 `git merge --ff-only`。
      该方案曾由用户选定，随 Reviewer worktree 方案一并撤回，用户认可缩小范围。未发现 Optimizer 误写的记录，合并、恢复与导入校验的改动成本与收益不相称。
  - identity: archive-detached-guard
    nature: normative
    decision: excluded
    content: |
      不在 `xirang archive` 中增加对 detached 检出的检测或拒绝。
      用户理由：该次事故是特殊事件，当时的 Change 涉及 Archive 的修改，Reviewer 才需要验证归档；大部分情况下没有见到 Reviewer 使用 `archive`。
  - identity: reviewer-disposable-copy
    nature: normative
    decision: accepted
    content: |
      用户确认：只在 `guidance/agents/reviewer.md` 的检查规则处补一句，并同步 Reviewer 的模型承诺。
      行为意图：会修改项目的检查在项目外的独立副本中执行，副本就绪后才执行。
      理由：事故是执行失误而非设计缺陷。Reviewer 本就打算使用副本，但副本创建失败后命令仍继续执行；现有提示词只说不能改项目，未说明需要改动才能验证时的正常做法。
      不规定误改后的恢复方式，取代此前“停止并报告、不自行恢复”的要求：Reviewer 在事故中已主动披露，导入时也会检查受跟踪文件是否干净。
      局限：仍是提示词约束，只能降低再次失误的概率。若再次发生，再考虑机制上的隔离。
  - identity: reviewer-disposable-copy-wording
    nature: normative
    decision: accepted
    content: |
      用户确认的措辞，接在 `Run only checks without real-world side effects.` 之后：
      Run checks that would modify the project in a separate copy outside it, and only once that copy is ready.
      模型承诺的主体措辞：会修改项目的检查在项目外的独立副本中执行。
  - identity: reviewer-in-place-edits
    nature: normative
    decision: excluded
    content: |
      不允许 Reviewer 在工作目录中临时修改受跟踪文件后再还原。
      用户曾提出委派前已有提交、可借助 Git 恢复；随后请 Agent 按自己的判断给出方案，并认可不放开。
      理由：没有证据表明 Reviewer 缺少该权限；放开需另行处理还原范围（`.quality.json` 可能有未提交的已导入意见）、并行 Reviewer 共用检出，以及不受 Git 跟踪的 Exchange。
  - identity: reviewer-write-scope-wording
    nature: normative
    decision: accepted
    content: |
      用户确认：`guidance/agents/reviewer.md` 第 14 行的写入限制限定为项目内，使项目外的独立副本不与之冲突。措辞：
      Within the project, write only your opinion and your own working files, under the Exchange.
  - identity: direct-edit-without-change
    nature: normative
    decision: accepted
    content: |
      用户要求只改 `guidance/agents/reviewer.md` 的这两处，直接修改，不走 Change 流程。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects:
  element-kind:element:
    identity: element
    contract: optional
    body: "`element` 标识 Semantic Model 中承载规范性语义的普通 Element。层级位置与细化关系由 parent/children 决定，不因 Element Kind 受限；任何 Element 都可以在任意抽象层级出现。"
  element:agents:
    declaration:
      identity: agents
      kind: element
      parent: participants
      title: Agents
      definition: Agents 是参与 Realization 的 Agent 与 Subagents 的统称。Agent 负责与用户交互、推进 Realization 并判断后续行动。Subagent 接受 Agent 的委派，在独立上下文中完成特定任务并返回结果。双方按各自的职责和授权行动。
    sections:
      - name: 依据与推进职责
        body: Agents SHALL 依据用户决策、Semantic Model、Change 与项目证据推进 Realization。按授权构建或重建模型，从意图或已有实现形成或调和 Change，依据本次约定及 Expected Semantic Model 落实各项改进，按适用路径组织独立评价，在用户授权下交付或放弃。需用户决定的事项保留给用户，未经授权不执行相应状态转换。
      - name: 分工与反馈
        body: Agent SHALL 对端到端编排负责；Subagents 在独立上下文中按委派承担评价、优化或实验。各方以整体目标判断工作所需的上下文和依赖，自主调查，在各自职责与授权内行动并对结果负责。职责外有价值的发现连同事实、影响和建议交给责任方。Subagent 反馈给 Agent，由其判断价值、归属并安排后续。发现影响正确性、可行性或授权时只暂停受影响的工作，继续其余工作。
      - name: Key Examples
        body: |-
          Agents SHALL 区分履职所需的调查与可自行采取的行动。

          #### Apply 中的独立审查

          Agent 在 Apply 阶段委派 Reviewer 进行独立审查。Reviewer 作为 Subagent，在独立上下文中完成审查并向 Agent 返回结果。Agent 判断如何处置，不能以自身判断替代独立审查。

          #### Experimenter 发现更优方案

          为验证方案 A，Experimenter 查到 B 在相同输入下可避免一次重复处理。它交回可复现依据、影响和建议，继续不受影响的实验；Agent 判断是否需要进一步设计或用户裁决，实验成功本身不表示已经采纳 B。

          #### 既有缺陷与独立改进并存

          Optimizer 发现实施前已存在的排序偏差，另一项独立改进不依赖该偏差。Optimizer 交回偏差及影响，继续获授权的改进。Agent 核实并安排缺陷处理，不让该反馈失去责任人。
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
          Apply 正常实施的 Change 至少取得一次独立整体 Review，只有用户明确要求时可跳过。小型 Change 可按规模和风险轻量审查。受审工作先提交，Agent 按 [Apply 的送审要求](element:apply) 在该提交上运行选定测试及所有适用的强制测试并确认通过。各项改进已落实、实施目标和 Required Correction 均已完成或由用户明确跳过时，请求整体 Review。无论是否有待办，必要证据暂不可得时，只有用户明确同意先审后补，才可带着该缺口及仅因此未完成的工作发起整体 Review。Agent 将 Reviewer 无法从仓库取得或复现的证据存入 Exchange，在委派上下文中登记引用与已知缺口。Reviewer 继续审查可确定的内容；缺少必要证据时不能认定实施完成。

          实施中，实施目标已完成、已提交且可独立验证，预期能减少返工、降低风险或影响后续决策且收益值得成本时，可提前局部审查。整体 Review 可复用仍适用的早审意见和证据，核实新增、变化及集成结果。
      - name: 针对性复审
        body: |-
          Agent SHALL 在整轮发现处理后按修正复审指导、在 OPT 结束后按优化后复审指导，分别评估累计影响、风险和验证依据。核实已有评价的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据所依赖的机制时也应复审。影响明确、风险低且有充分证据时可依靠已有验证。补证后依据实际影响决定是否需要复审。

          修正或优化后的独立复审（Follow-up Review）属于 Review，SHALL 聚焦指定修正或优化及其影响，判断原问题是否解决、有无新问题或回归、以前的其他结论是否仍成立、证据是否充分。只有原评价大范围失效才相应扩大到整个目标或 Change。确认已有发现的修正时优先续用原 Reviewer；反复未解决、怀疑盲区或重大风险需要第二个独立判断时可换人。人选不决定范围。复审中发现的实质问题继续交 Agent 处理。
      - name: 发现与交接
        body: Reviewer SHALL 追查失守的机制及其对其他保证的影响，按机制归集发现，说明影响、证据与原因，区分已证实失守、已验证成立和未验证的情况。说明影响结论的歧义及各读法的后果，分开报告当前目标的实现符合性和目标修订建议。核实修正是否只掩盖症状，单次未复现不足以证明已修复。实现或历史约束可能偏离用户当前意图时，指出依据和影响，交 Agent 判断。核查应退役的旧职责与用户数据处置，包括差异之外的旧入口。影响目标行为的遗留逻辑及缺乏依据的行为变化属于 Review；仅涉及实现质量的机会交由 OPT 评估。交付评价与建议，具体修正及任务跟踪由 Agent 安排。
      - name: Key Examples
        body: |-
          以下场景区分目标评价、整体判断与必要复审。

          #### 分组不能代替集成判断

          委派 1 的 Reviewer A 评价“导入”和“转换”，委派 2 的 Reviewer B 评价“导出”和“同步”。两位各自完整评价委派目标。两组均未发现需修正的问题。收齐并核实后，A 续任委派 3，引用 1、2。转换的输出不能被导出读取，即使两组局部验证都成功，A 仍在整体评价中说明端到端失败及后果。3 只交付整体评价，1 和 2 保持原样。

          #### 修正后直接评价整体

          委派 1 由 A 审“导入”和“转换”，委派 2 由 B 审“导出”和“同步”，受审提交均为 C1。Agent 收齐并导入两组意见后，修正诊断字段名，验证并提交 C2。默认策略下影响明确、风险低、证据充分，分组的其余结论仍适用。A 续任独立编号的委派 3，引用 1、2，可另获修正背景，对 C2 独立评价整体效果。1、2 的评价仍归属 C1。

          #### 提前审查后实施继续推进

          G1 已提交，G2 将复用它的解析机制。G1 在独立检出提前审查时，实施检出提交 G2。对 G1 的意见仍归属于早审提交，不能据此认定 G2 或组合结果已经受审。整体评价核对累计实现与集成结果。

          #### 送审时出现无关修改

          实施已经提交，实施检出中又出现一个不属于本 Change、未纳入基线的未提交文件。暂停委派并请用户决定如何处理。若在整体审查期间修改 Delta 而未提交，导入时拒绝该意见，处理改动后重新委派。

          #### 外部环境暂时不可用

          所需测试均通过，本次方案要求的真实环境暂不可用。只有用户明确同意先审后补，Agent 才能发起整体 Review。在委派中写明缺口，Reviewer 可先审其余部分，明确该结果未获验证，夹具通过不能替代真实结果。补证前不能认定实施完成；补齐后按影响判断复审范围。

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
  element:reviewer:
    declaration:
      identity: reviewer
      kind: element
      parent: subagents
      title: Reviewer
      definition: Reviewer 是独立于实施判断、在委派范围内依据证据评价实现的 Subagent。它评估改进目标、集成效果或指定改动及影响，并对评价的依据与范围负责。它只读项目，交付意见与建议，处置和最终交付判断由 Agent 承担。
    sections:
      - name: 独立取得 Review 证据
        body: |-
          Reviewer SHALL 从 CLI 核实的委派定位实际检出，读取 Change、目标语义、受审提交及相关项目证据，依据提案改进、约定方案和模型承诺独立判断结果、现实风险与受影响行为，核实未跳过的实施目标和修正，不重查跳过项历史。根据累计差异追踪必要的调用关系、依赖和测试，包括未修改的入口。独立核查修正是否掩盖症状、应退役的旧职责是否仍生效、数据处置是否越权。复用客观证据前独立核实其内容、覆盖、提交和结果。证据不足、结论可疑或风险重大时主动深入调查。

          分组后接受整体评价委派时，Reviewer 直接读取指定的原始意见，对照各自受审提交与后续修正，独立核实当前提交的组合效果。Agent 提供的补充背景可用于定位，判断依据仍由 Reviewer 核实。接受复审委派时依据原评价所审提交至当前 HEAD 的实际变化复核问题及其影响。
      - name: 交付结构化 Review 结论
        body: |-
          Reviewer SHALL 在委派范围内给出有依据的自然语言评价和建议。承担目标评价时，对每个委派目标分别说明达成度、正确性、一致性、风险与影响以及验证充分性；负责整体时判断是否解决用户原始问题、端到端效果、跨目标冲突与遗漏、重要风险及证据缺口。针对性复审重点回答指定改动有何效果、是否引入回归、先前结论是否仍成立及证据是否充分。

          Reviewer 负责按机制归并发现，分别说明已证实的偏差、已核实仍成立的情形与未核实范围。歧义影响结论时，指出具体依据和各合理读法的后果，交 Agent 处理。对现行目标的符合性评价与语义修订建议分开交付。完整评价写入 Exchange，向 Agent 返回文件位置与简短摘要，突出判断、值得关注的发现、相关目标和建议。由 Agent 导入并决定处置。
      - name: 保持只读且不修改项目与任务
        body: Reviewer SHALL 只写本次 Exchange 中自己的意见与工作资料。对项目实现、Change 制品、任务、Quality 和 Git 历史只读。可自主使用环境工具运行无外部副作用的检查；涉及真实副作用的操作只审阅已有证据。发现职责外的重要问题时报告影响与依据，继续不受影响的工作。输入无效、受审对象不清或发现 HEAD 改变时，向 Agent 报告委派问题，不出具意见。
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
      - name: 结构化输出合约
        body: |-
          有效审查 SHALL 在 Review Context 指定的交付位置写入一个符合生成 schema 的 `opinion.json` 对象，按本次职责选择内容：

          - 整体或提前局部审查的目标评价写入 `targets`，每项注明 `target`，给出 `completeness`、`correctness`、`coherence`、`risk`、`evidence` 五项自然语言评价，按需补充 `notes`，以简短的 `recommendation` 收尾。
          - 接受整体评价委派时写入 `overall`，在 `conclusion` 中说明集成效果、跨目标冲突或遗漏、端到端结果能否解决原始问题、整体风险和重要证据缺口，给出综合 `recommendation`。一人一次整体审查同时交付目标与整体评价。分组后的单独整体委派只交付 `overall`。
          - `reviewKind` 为 `follow-up` 的复审写入 `followUp`，以 `subject` 说明对象，`conclusion` 说明问题是否解决、是否产生新问题或回归、原结论的适用性和证据充分性，`recommendation` 给出建议。

          以评价正文表达发现、依据、是否适合交付及理由。受审提交由 CLI 绑定。向 Agent 返回交付路径和简短摘要，突出总体判断、值得关注的发现、相关目标和建议。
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
          Reviewer 依据共享的 Verification 与 Validation 指导判断证据。复用客观证据前核对提交、内容、覆盖及实际结果，自主决定重跑或补查的范围。只执行无真实外部副作用的检查。按适用要求判断证据及缺口。已有可信证据时，仅在持久测试有明确回归保护收益时建议保留。

          发现失守时开展根因分析和影响分析，依据风险与现有证据决定调查范围和深度，核查其他可能受影响的情形及保证。诊断故障或判断修正是否掩盖症状时，读取 `.xirang/references/debugging/diagnosis.md`。每个机制归并报告一项发现，指出关联的具体保证、已证实失守的情况、检查后成立的情况及未能检查的范围。缺陷说明预期、实际及已证实的原因，原因未定时仍报告已证实的故障，说明尚不确定之处，区分事实与假设。证据问题说明当前实现的结果、能穿过已有验证的合理回归和证据覆盖到哪一步。

          措辞有多种影响结果的读法时，引用原文，按发现引用规则指明相关计划条目或模型承诺，解释各读法如何影响评价。依赖未决解释的结论待裁决后作出。对明确承诺按当前目标评价，语义修订建议与实现符合性发现分开报告；两者可同时成立。
      - name: Key Examples
        body: |-
          以下场景以实际证据、评价内容及交付结果判定。

          #### 复用 3000 项测试的证据

          Apply 已在受审提交执行 3000 项测试并通过。Reviewer 可复用经核实足以证明行为的结果。若这些测试都不能证明一项改进达成且无其他可信证据，Reviewer 指出缺口，说明何种回归仍会通过这些测试。

          #### 同一导出机制影响两个入口

          Candidate 页面按所选模型导出，Change 页面与深链恢复后的页面却按当前 Semantic Model 导出。Reviewer 归为同一机制的一项发现，写明两个失守入口、核查后成立的当前 Semantic Model 页面及未查范围。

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

          #### 检索命中不代表旧行为仍存在

          安装代码使用 `XirangCompletion.ps1`，保护其他工具文件的测试仍使用 `OPSXCompletion.ps1`。判断旧安装行为是否已移除时，Reviewer 引用实际检索命令与结果，核实受审提交的安装入口及调用关系，解释测试命中的含义，结论限定在核实过的范围。
      - name: 审查取证与判断
        body: |-
          Reviewer 先读取完整 Change Plan，再按 `.xirang/references/model/expected.md` 取得受托范围内的目标语义。对每项承诺引用证据，解释判断。依据 `git diff <baseCommit> HEAD --name-only`、语义关系、仓库检索与 Section 用语定位实现和测试，追踪相关调用方及依赖，包括未修改的文件。肯定或否定判断前读取受审提交中的相关文件。复审还要检查从上次受审提交到 HEAD 的差异。

          发现须引用要求或范围边界：计划注明制品和条目，模型注明对象标识与适用的 Section 标题。影响结论的多种读法须引用原文并说明各自后果。实现证据注明最终提交中的文件路径和行范围。缺失性判断说明实际核实的范围、检索命令与真实结果，解释为何足以支持该范围内的结论。零命中既非必要也非充分条件。文件名、搜索结果、差异片段或任务勾选本身不能证明行为。

          先依据本次计划、适用契约、提交及行为证据独立判断，再对照正式历史意见与相应提交。同一承诺曾被指出未兑现时，标出当时的提交，依据证据区分修正不完整、此前遗漏、后来引入的回归或需求变化。角色安装位置遵循 [原生 Subagent 交付规则](element:subagent-generation)，指令中的文件引用使用项目相对 POSIX 路径。
  element:subagents:
    declaration:
      identity: subagents
      kind: element
      parent: agents
      title: Subagents
      definition: Subagents 是由 Agent 委派、在独立上下文中完成特定任务并向 Agent 返回结果的执行者。Reviewer 独立审查已提交的实现，Optimizer 发现或实施保持行为的改进，Experimenter 通过实验回答问题。Agent 保留整体编排职责；Subagent 不代替用户确认设计，不归档 Change 或提升 Candidate。
    sections:
      - name: 独立读取判断依据
        body: |-
          Subagents SHALL 按角色与委派任务独立读取所需依据。Reviewer、Optimizer 读取 Semantic Model、Change 与当前项目证据；Experimenter 读取问题、约束、决策背景和所需项目证据，不要求尚未形成的完整 Change。

          Subagent SHALL NOT 继承 `apply.before` 或其他阶段的 hook 内容。Reviewer、Optimizer、Experimenter SHALL 各自遵循 `reviewer.before`、`optimizer.before`、`experimenter.before` 的 hook 内容（由角色说明中的固定读取指令取得），作为内置角色指导之外的附加要求，没有内容不增加义务；Agent 不转交这些内容。Reviewer 和 Optimizer 以原始项目根、Change 名和编号取得委派上下文。Agent 按角色协议提供任务相关的项目约束，按需向 Reviewer 补充背景；请 Optimizer 接续中断的原委派时，明确说明进展和继续工作的要求。
      - name: 输出结构化结论
        body: |-
          Subagents SHALL 返回可支持后续判断的结果。Reviewer 与 Optimizer 把完整交付写在 Exchange，向 Agent 返回文件位置与简短摘要。Reviewer 交付委派目标、整体或复审的评价及建议。Optimizer 交付实际保留的改进、行为保持依据、验证、后续建议及适用的尝试和遗留问题；只读时说明机会、依据、预期收益、成本风险及验证方法，或给出停止依据。Experimenter 返回方法、观察结果、可复现依据、分析及适用限制。

          Subagent 依据整体目标调查，按委派职责行动。职责外有价值的发现附依据、影响与建议向 Agent 反馈，继续不受影响的工作。Agent 判断价值、责任方及后续安排。
      - name: 不归档 Change
        body: |-
          Subagents SHALL NOT 归档 Change。

          - **验证结论通过**

            - Subagent 判断当前状态满足门禁
            - Archive 仍由 Agent 编排
      - name: 不提升 Semantic Model
        body: |-
          Subagents SHALL NOT 提升 Semantic Model。

          - **Candidate 通过评估**

            - Subagent 没有发现阻塞问题
            - 它不执行 promotion
      - name: 不替代确定性查询
        body: |-
          影响发现、模型导航和关系查询 SHALL 由 CLI 承担，而不是由 Subagents 重做。

          - **需要模型影响上下文**

            - Subagent 需要确定性关系信息
            - 它消费 Interaction Surface 提供的结果
      - name: 按角色限定操作能力
        body: Subagents SHALL 在角色和委派授权内行动。Reviewer 可使用与 Agent 相同的工具，只读评估项目，写入限于 Exchange 中的原始意见与自身工作资料，不执行有真实外部副作用的操作。Optimizer 可按授权只读检查，或在实施检出修改实现与测试、验证并分别提交保留的改进。Experimenter 可编写和执行委派的实验。可用工具本身不扩大写入授权。
      - name: 在隔离上下文中独立判断
        body: Subagent 在与 Agent 隔离的上下文中独立判断。Reviewer 按当前委派工作核查提交和证据，Agent 可依据整体评价或复审目的续用或更换 Reviewer。Optimizer 从实现、Change、目标语义和适用的既有优化交付独立判断，不读取 Review 评价。Experimenter 独立设计并执行所需实验。Agent 保留后续投入和最终验证范围的判断。
  relationship-kind:responsible-for:
    identity: responsible-for
    body: "`responsible-for` 从 Participant 或 Agent role 指向其承担职责的 Activity 或 Stage。该关系表示职责关联，不表示 source 独占或独自执行 target，也不转移用户、CLI 或其他 Participants 在该过程中的职责。"
  "relationship:reviewer\0responsible-for\0review":
    source: reviewer
    kind: responsible-for
    target: review
reached:
  element-kind:capability:
    identity: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    body: 08d6ca6c407c983b0c99d57d5482dcbd391bb563472b103e4fdd7f6ece00d1fe
  element-kind:perspective:
    identity: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    contract: 47d1d0b33374b93a697dddf5b4b1947f2247dccef58b3eab195e7678da749d52
    body: 059cac01e872cc50ad3c01c6d4af9eada8811851e4a5376dff58a17fb37cedac
  element-kind:project:
    identity: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    root: b5bea41b6c623f7c09f1bf24dcae58ebab3c0cdd90ad966bc43a45b44867e12b
    body: 9228549fcba6fb49110cb0cfb820fecf9b01b5675dcd876916a078d285b93f53
  element:agent:
    identity: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: aa7e6ee1e235416d3a78563dacb10d0a1e28726e11174523a1b1c487e0387b5c
    definition: a6bd51e8b66b330e2eb14d17ed99121c203c9727096baaf8cf92b873909f3a82
    sections: 61f801f8c51fecd6be1ddb63e59b4880cdcd1dd7808599febe55f20e657f312d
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
  element:agent-tool-integration:
    identity: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 67fa6993a637d1c89cdd72412962280d2f3a96b41376f612d5af38d86cdd3110
    definition: e32c0bf86dffb5e9f6a01565c73bfe068bcc66e5a8555106d12e858efff798a6
    sections: 2cc27cbbe7d996e930cb4f60468274a50e528752b181176f2ace4a3b2f06dead
  element:agent-workbench-projection:
    identity: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 849e91410ac1eabe5b11aa25327f097717b754ea567b118c341041964945f010
    definition: 759a050fe899a321849e48e815da4107772a84d957ac5b422e30f97f93ba5192
    sections: 5858fe3bf3c1c3447d954c7ddf6caff5b0e0cf4c0b9ed19207be145679223747
  element:apply:
    identity: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: 417cf9c08b0b8d6c7b661371dbe0bfc75445bb4b2a1ca626afd4e4ca1dcbd8d1
    definition: 165db618a8351358f8db6b0fac12901ab827c4ccece797258c28c041393f6f58
    sections: f83d698dd488b4f1f9256c4442605ad9b8c0a8e0b395314abed909e5937e6799
  element:apply-quality-integration:
    identity: 75da9390cee58efcd225244ebb7924de856e0ade9f0951590e0b9a0e375cfdb4
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: a1243c16f7896d658b258ad91c0c9265d17ef73a30082f5024bcc81472b25d28
    definition: 4a1a7a03c17ee74c01c051f7294098049a5a5053cf42f36adf5356f97d330bb2
    sections: bd25e1c0b7e8d11a448476e964b6ccf52db18b329e3829e8701f53196a1d7392
  element:apply-role:
    identity: fa9b7ee342cdaf2ceee230b7787c22057947d0861679566524853aa89bb470a8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 656c41de4a7abf365a6e9a3c33ab7fc12c26069a1cd0448442c20cb4f54e273a
    definition: a226ea768fd96d9769b95ae98f38133caf205029f35dd4c29ae40116c9fd8787
    sections: ebaa97a49897e3354d00c9ae2f3147c6029ea1e9807bc6919a8e8d87b93e89fd
  element:apply-workflow:
    identity: 5a356230cad55254a6d462284b700a018a86a15c779462718ca9fecd15906a57
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 53fe65fe9eb2970a85cf63355e262ee65c15e027393753872f5d5aac00f0132f
    definition: 9720305003edcdd15069078c32ac61719703cc5076acc256e6ac53a9487f3d16
    sections: 77dd90f42539f46214694dbede57470782b6c62a642733ca4f7246bb9f718d02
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
  element:archive:
    identity: d32d6d5eeb28879723113a09a04aac8ec79466cce4e534ee3cf9a29cbf43da24
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 5183923a757424d69bc936ace0da156fbd6bff2a62f8b3b73d16c70fdff958c6
    definition: 55ec4d5e73179cc9da22b88199e3f0407701b8aab622596b7031da2a3e4d8736
    sections: 56b3f5cd30aa96eab8260f5e99f20ed41aacc232c84de4252a53e11035602ba8
  element:archive-role:
    identity: 39b74c6f1eb26ed311ff58539d0b5d81cb051a006b6f6ce1051bdc4b8aa2eb20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 0d7a5516af65293799608363a561a803504ae319cb3bb19f24bbadf3d6eb0a98
    definition: e1882c2f8290ddbc9c7c69cfd811cd6dff1e2559d23a3e3a4413e7c5c6ca38d8
    sections: 98d3ab226ba0f5cf2bd7d3b5daaa0a7bde26fc14f50d856d349b4e1d24783e61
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
  element:artifact-workflow-commands:
    identity: 3c6e9c3b9a0cf987a35a95536af838b96ed37d5ca03985768f87b1e46f851832
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 2d72472cbd876325da8d187e464b440a38b93f20d76fef2d80cb6d57732aadbc
    definition: 8d1fd7bf676e900b8644aa42c07fb269bccf67b1bb7c10ac3f4e80c9d477499f
    sections: f4f800cb5000a0e11b1ecace1c8bb0f0db0874460b458277b1c440dedac81692
  element:assignment-commands:
    identity: 760cfabf9fb8885e13b176079a61ceea6dab17e0f5ccb007292fbb74c5d06630
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 6a592912ec71139918e886da1dad0938ffc5cd2111775287734a2d2ef57d65d1
    definition: d828440f1b8c8741c9c8142715bddf579066835a24b8789fdbe2b32216f88c56
    sections: bb664c25540ef4162eb15b6c7fe01d3a48e283333a03a42c85a7d4b90cef6c32
  element:authoring-conventions:
    identity: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 3807562bebb9c6d8304f8b67c6a1091b533ab61a1b0543cec61869509493f446
    definition: 8832a0b9767c0ed483a3e2c6a31c14f9c21bac63ca548f54bc9940e50391709e
    sections: 6093ddd90d92addcc9565915020aa23f4311a4bf06b71c8589f7732ea30b0b91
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
  element:candidate-commands:
    identity: c288d36aaac85a7f284d767439e902f9898e6fe7f749c6dc2924b7326f9dd8ba
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9d55959e9ace19b5a748dfa07b533f95d870b66191f97603fcd14de89284d32a
    definition: b6ed7703666296baeece3c497e867b1abd17c809e5bc6c96ca131772a2c0d162
    sections: d35a06ee09bce312b886e72dff35666eed0c7588c4f1aaa999383b220dac5e1f
  element:change:
    identity: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: a6b1ba0f36034cb8a7bd6177d21ed52f6411741070965d34871e1f949c8458c7
    definition: a4d1dc4947b4be33d12d531cc8442e0ee456c23cc6bd819111872bf9c2c0ac67
    sections: 6cdaa029d2f8f8f8416874a9907a50be4132762f5c166086d827f0f234d26bf5
  element:change-archive:
    identity: e636deff29a5f4c9736b06529f3637241bc7b4723d0ef9b4f5443359904d786c
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: d32d6d5eeb28879723113a09a04aac8ec79466cce4e534ee3cf9a29cbf43da24
    title: eaceb283c9fa761daa75490628a22d2725095c9c6f4fa4c8c021e9cea662b6b0
    definition: 55b21e45a6907df2c2282d3ec20fccc5d76d0da3a1509a20e9fb8f7ae72c1e4f
    sections: 4d14ff4da6b2a594a00bf0e12797394e49676c79f49536157e100e379932dd0e
  element:change-formation:
    identity: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 84cb0440d34dbaaea2cc3901a87cf8a7167bb48c5716d564a26b0387546874eb
    definition: f9eaabcddf0f3ff71d56e9c8f792f10cb04da7193bf73e7cc22c7d4588329530
    sections: c0f2b97880e82c1b12ca1791c88d451419638a6ef354125c34f7a9840c132771
  element:change-implementation:
    identity: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 3596b1bb8b6585684d401d30f69ce92b5a9fac3a434aa4b55c5261e2bf19dce3
    definition: 26d89a468dc2f1da68e6e9cf7ad4258524388989fcd52f6b516f9410cdc38b43
    sections: cf2609b88a9824ecef11f9a5338379eac85e7d6ccd4870a2fe9a39b4e3a14d99
  element:change-plan:
    identity: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 8f9db307efd65815895b439ec910cb2765e097c7d45b30177ce86b48900cdf44
    definition: 8f8067a1c7b95ec2371187ccb4d6fe4a8ead5523b412d15f5fbcc1c00d27d3d7
    sections: 4991ba7e0543300194a57db2c06b8c438ef6ec3faecab06dfbb45b3c0782ebf6
  element:change-realization:
    identity: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 08be0bf45ab651b00bf2601bf363244735c649ee5f80e67cf30d6edc42afc3dc
    definition: 3081780601347659eed7e852b35a567f8615d0ab34b117f3ce5629c684b564ef
    sections: 4c7319fad3067ff72ef8cd1feb133ba61affc4a763ed4af2554abdc7410be43a
  element:change-sync:
    identity: 3bebd566e05278671b5a98ceeab2a79d67df9c7ca26733b1cd944da644ddddd2
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: d32d6d5eeb28879723113a09a04aac8ec79466cce4e534ee3cf9a29cbf43da24
    title: 600dae25da404c60378eeaddd68133c2c5d3fd4c4646801eb7a590e2a99f990a
    definition: 08eaf83c904f9ded783aa5546ace0ef13e8357821fab25920e65e985c4c48e76
    sections: 07914263fc10131a2493ea23e78f7b661cfcd1292384ef26c6af40086049da31
  element:cli:
    identity: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 071ed5e9e01f128b1d2ea74b8f97331b9ca31e7c94ee97c654a19da4487b2cd0
    definition: 7ac948bce6c2e22107679d440f1b8ae0ddb34960f52600ced01b3a1e1ad2197e
    sections: 6af626dfa4228a487f2ad2ec021df0d3beb2ed8e6a8803af142da79213e7b2ce
  element:collaboration-structure:
    identity: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 8edab7f0c381469c842fc0b70332aeed7ec2a8a7f847c100779425e07899d585
    definition: 904198ae58e244e0f662a7ab371a1e2c407bd4ad6f8f130a2f531080adfa62ab
    sections: 0f2a9fc04ba74cfdcb1bbe58622cb528e7bea771097ddb5ccf2fa9cb292a2b68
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
  element:decision-record:
    identity: 8c3ec36a5406b0885af89b87609b4db5b31beb9cfaf47c4cc5b5aa5179d1c809
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e30e7f5233d5989620460bdd41f17f98f0d1a4f902493b7307c99751dbf01ad
    title: 4d9dbbcddd08d7863a3bf70b71f41df9024fc80e15a21ffbbb990e9791428d8b
    definition: 09486f3c19133416dc780839c82be2908a20dd6e89f0dca18688cdcce6030930
    sections: 1285bd5528d9fec5fe3cf1de2bdacf099e5cad3e4f8a6ec1c72c2c81f3dcfccf
  element:decision-record-mechanism:
    identity: 1e30e7f5233d5989620460bdd41f17f98f0d1a4f902493b7307c99751dbf01ad
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: e4957aaff809519790000a80af143d2b5fdf1bdef0c8577c097d37e9f8c0c710
    definition: 1569bb212c97e9ce347eb01f5bd8a904eef8712acb2e6a321d1e08105b536a13
    sections: 4efd6e24ae286c76dcea8853896b812c765debd1f5424fb440a03e83c2e21dd3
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
  element:design-exploration:
    identity: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    title: 4ea5956a9f840a6cf74eb2cd8bfc483fdc479049a7d61fa321c92dab3dbb1cfe
    definition: 9201e595bef5e208a0d29e94350ead5959be90bc04507038b55104f8f7d082bb
    sections: 663ea232a312fb66c4a0502f0de82eb60534883c27ca11cea8b4f350ee28b8cc
  element:deterministic-operations:
    identity: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a7adb063c8258acbcd408b30054dcfcd3edb31a4990ed54c7b269298e61275c3
    definition: 89c1f49bda7a0566cb3a2250caa262e5a614c4fbe6c378ff90491035f2cd99a5
    sections: cdb7ba5a3ca915cbb8472ca9518c874a7efdb70b5bacdbaf8064b67b88fa5d98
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
  element:explore:
    identity: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: e3abd89f854ecdf2057ff5efc6248d1047d33d11db8b2ccbec8aedd1c2c45cdc
    definition: 90ee5778307664cc0c79b5450ea360bc4e8655acfc75fcfeab2ade413d557f28
    sections: ebee505593eb44dff2346be60887787b5ff2c452a132b454dfc31466e5277b0e
  element:explore-brainstorming:
    identity: 183bd0d2382233e40d4b0b3a64f8d6e788329a9b110ad5f6749bbc0be4726186
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    title: bafab4d00dd045c46dc85530df2b92c7300b77e6d5cdb5318a303fcb68da0339
    definition: 16f6e552dcfaa9b94380b131547b2ddb62d353854f574cc72f2f9ed10e1b5db0
    sections: 685c7394ac312dc51fb94784b0a662aca3cebf13fb4440b4ef2b9466c33a8322
  element:explore-role:
    identity: 48aca3b2253a00feb85af263f2afdc140498a18b2398162197a08a420b4a5a87
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 1a7fa1b41f8ac15976bfd880124312c8c2719c9b0cccbbd64daf1e7f3fab3af7
    definition: 6f9fd23a1472667c5b769a02202bfcf015d1fb2cd154e90a80f212e43fe77dec
    sections: a2c484351ee145161954117e7768c5fcd39bbd6ec4d96d16c5367bf3d3107c3b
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
  element:intent-first-path:
    identity: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 180571d4cd1a627485655c856bb3725628e0d15ef5bb3cc4c87a2af5280ddf6a
    definition: 53c788c1f51e02bbd6eb4ed37b2b026b0c733ed64f010a1874d0c187bb560ef5
    sections: abdbacd20d08f4d80188f9e6ffb36be492eb5abf03173ebe882d0d6c14d26a20
  element:interaction-surfaces:
    identity: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 4c1dce8c4bdc98e513ae54c5abf04de1a310b195db1c5fb80b04f178cd201d95
    definition: 1790cbb73c86733c8a3e63119ded62d538444b829cdccf392aad3b39f2262592
    sections: bf63aac974f5eb86ad9d3495468ca34b600a6d8e2745a7545871c2cf08674f44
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
  element:optimization:
    identity: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 7822a13c86af94a328998e5d55ea508af0d6f87e7c337d8ebbac02fa9d952f9e
    definition: 18a8c2a96f5d9131bb2d676eb7495c8c9c7ac6ff3b78e69d31f99c4845fafff6
    sections: 6d0147e184837a97e40362cdc8db0615b5218fdd67f3b0339b7355486bf95a0b
  element:optimization-execution:
    identity: b61746a667cd2a7d2e6876da6e7cde79f6ba6a78873e4774a33c833b0d1c1a20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: c630d9512aaa63817bb8c75191c8a06c9873cc897166836c52a8143b3d8c60c1
    definition: 9da80c8f7faf1e3a01a29d66ed82c2f2e303a10228066d1e75b729e03af843cd
    sections: 8247db18a0834417c4a1e967d325c9d50d25bd4e5d07d8984ae5eaf3a9d117b4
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
  element:optimizer-protocol:
    identity: 80b7f64bd3a88746456715ae8fafd8c570e72564d196e9feaa0b11027748cd9a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 85e3e20442ca2f809f9f0ffa1b9775470cac2f563afa0b833dbbd58fc14c7147
    definition: a2580842ca94fa2f87dd5b1d5fd857ca88d36362dac4d1261ea98368cded4b12
    sections: 24734e19661590e09170ff2136292f4faac67ebd62129fd5412af8a6b92ee11c
  element:optimizer-smells:
    identity: e16250db14760d53dba894fa70e9624dfbb833a66a57c9b6cc5763e765199b7a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 9a448a779d102293f3c36ac659fa999c8fc05ece5aee288cb5a20a93a0fa5172
    definition: 1bce3b1da560f368d6404334310248c89e64a4c43b74cef9a5f311a3b3d124a4
    sections: 3bebb6d4aa97e3cbe534f6b1df62c186bd6280a072ad765ef852bb1afe7f5ee0
  element:participants:
    identity: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: df7357f6075de61f97ca0bf7d0b33f59eee1e431c85e2a02da41aa1a9dfa57dd
    definition: 32c3a2b5d51ac9204165969f3a8ee0237196d855e2d3499e0186431b865e3016
    sections: 3e58a2caade6651aea0bcc39023ab139a706afbc3f73af0d157dda4caf8f7813
  element:post-propose-validation:
    identity: bc06a1d2bb8565fd989e0e7dd6bf2e82812d50264ead707f276c89143a71153c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 28648d23325cd9c9917c6d262b939e51f3e67ce37ab3707fb72c12877efa1a3b
    definition: dbe1dbc13ff41438bd6861a2a862d52719613e3a4f6c621a3758f1edb2d70617
    sections: 27f08a78c74ce4b0ad6e57f4ad544391e8785b920b92542311d2eac74bd8d66b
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
  element:project-tooling-configuration:
    identity: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: 7bcd0ffbe5077b3e545ff81124a3ed1992eda09d18a11ac7c55d92a797bdff40
    definition: 3231913ba9d54f9bd781cded94254e3db8305c72f8aa7021a7d7d8a9a78175a1
    sections: ab60d12ae66ff43f0a34d34f6b593702dc1dbead062426da73911ba77805eb0d
  element:project.root:
    identity: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    kind: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    parent: 74234e98afe7498fb5daf1f36ac2d78acc339464f950703b8c019892f982b90b
    title: 3d275a760b7854fcfa8506d12261693b8490cec12e3e38d155781db83888e7de
    definition: 57575347debfc35c0b6ec8d63c949f76bf7ad2ff5a722151a36e1fc3ba70b912
    sections: cffa0df7594818098bbecc6907440c5268ccf52ac5c59f4e3937d215b979d9f1
  element:proposal-document:
    identity: eee93097cb25d87c8f39236f2e439064a1b0cbaa3223b40e1b6bf0e7476a50f3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 00c063f76f0bddf495f4301c3bf53e9825ce8a6378b7ca65f34ade1ecb3da71d
    definition: 54c3ec5c9c3722cbe9dfad983d6a7afe5d767d6aae0a8bbbe83f97a2cb14d195
    sections: bfad4a5cd1d7e1387369a12ab8a46dfdad94a6cddda4250507d184484a2b7bcc
  element:propose:
    identity: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: b52be7b2543459b0b82084b6b7b9c91e0e77bab1af9fb64ec1e5a67ae30ca46f
    definition: 9e8b5117914f2f0d00bc2e3039f9274434e3c54d2abdbc513b7b6773b822ba6a
    sections: 0e281710b07a630dc938b6e83fb0eea75f24c84ffd90a40af5d0131fe5b5bf3b
  element:propose-role:
    identity: bdfb15a27b19f22203d2a994e42dc552c0b96a5a12092bcc7fa7f29f9569b285
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 370d07974fbc0308f49734f29e2754c8baea9e3fab81cc4caf4c4d5009d41371
    definition: 003c562794c4d76b116899085d3059ac0d52937a4a0caea3377566591b66179d
    sections: 3fd569f96c9ff8cc474554d7c8d4a48a0a81db860ed20b5ec04588ce1c86d8b6
  element:propose-workflow:
    identity: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    title: e88408199703a497abfd691c279a7338245375440a416880ab31838d322f4c5b
    definition: 8df984a790565e8f6dc98987c077a0ec639f8f5e38930cc0bc9ca7401ad27dee
    sections: 991d244fe094996e40590075e5214baa6a86fd2c59277c2090761a40d74a070f
  element:quality:
    identity: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: bfeb28708d3d10ce90b88d45a0793885f315c9cb1e4cfb2b6fe3b0a870aecb96
    definition: 57ac0c1346504296e12dacd2c957ddb92427c9982060b57a40bddebcacb1833b
    sections: 6307a0a77b7ab770209d628c8d7d1cb49a1bb01879f5907b97c14f2cb4011a71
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
  element:realization-process:
    identity: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 3df6ae8d312b66369e8fc0ff1b46bdc39252d389d0bc158406b28fe0e252c628
    definition: 90615054d0d9d032a27148092fa6acfa7afd23dde2d3ae7f63bb5975ae2d0d34
    sections: 5b5feef7113ed5115b57b062f8ed4381cdf2b4e9507ce7c916043f92a01a7292
  element:recovery-protocol:
    identity: 314d6a2218afe0bae40aa0de7e1500c09b7b62cbdbd794502ba8c0a7b75906a9
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 5cf0717ee17672fff4ca81bc8f62f767b6f93e9e860b2bcb022a6ec2aece93c1
    definition: 38679204d4b2e5e7142705d5468c20e6e9952b6f12dca08b61d8c93e840ff7e1
    sections: 91a9a5425add4427af61c202d89969b4053c5c1af3cf38bd5458561ae17b9b6a
  element:references-home:
    identity: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: d0fa4578bfa36d254f0af7a10dab55622afd341368f3e30d60fc60d18f8706b6
    definition: ef5271e11fca5797a2cdfa8847984c28c92c622157cf27daa181321e764007a2
    sections: e29aa613a82eb621fb41f6c8a7a523a0561ab92de19c6589a89c0e39632abe5f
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
  element:semantic-model-build:
    identity: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 4121ad1be5994d0d71d9225be0da6612115a05150e1bd8e263b30395ed147439
    definition: 1fe4fb4a596314e90579f5a0010251125691116b6cc27c92ef51cb797e23ecb4
    sections: 9c478747cbeb76152934696855d3ba77985a5bbfdbde64ada02fb7b4f20a763b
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
  element:skill-generation:
    identity: 11fed5e462d14e623b46679a4bb84eac5851be35352138a58a60c48ad636a2d8
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 658d49995ff7e0e11a29cd309ee07ee9fe9d1786ba98d8aedb6ff0dc7d96c923
    definition: 635931e874b4b79c5d7176d048dc3dfadab1fe8a950af6d0f1fc1316db97412b
    sections: ab35ffedce9227af11f321b7c4c2d42809a9adf625d77e39683d3ec329c71830
  element:snack:
    identity: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    title: 89bdc73ad29e6901b6576207b8831bc6f9ca9fcbb318de62fae7054625fed79e
    definition: 1e2e9fb23dfd80f878309f6a9626835289fd30adfdce35bb9720b1319ef82e71
    sections: f84cc1d95c02e44afeb5b4cddc6706c3a191087b8393035a4141c38a2601da6e
  element:snack-role:
    identity: 02a3f94a6bac58e2d2e436165b903792f53d1dc71217084be8350fe538ee31f1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: b04071cbe1c1b533e80347c25012742aced6a7f282d42b847d1ee9e37d10affc
    definition: c0327a8079e495f47dc00a5f7a07097aabe7789ed5457f6a7626a2966a82792e
    sections: 73c126af51a159708ede6f390a5dfedf5f0cf72f5c1d3b48627751f6c80d2d94
  element:snack-workflow:
    identity: 301e19f2187381838253cefad8dd02ca81fa0f8e1ffcdc215c6e8fcb3314bd1f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    title: f777e78628762f79b25cacf21e612731a495f965d0dee14c44e9f4fc1b71ac2a
    definition: 89f6beee31a7a91a32e562ac118f2d0793d42f462e164476f958e73b55669778
    sections: 3fd69cf60a61b8a4232a95451134fa2b72eb94d78e6df11f42089050d1cbc430
  element:status-command:
    identity: d28ed6e50ff60282496f2a27f28fd5c9512c6ed968936da36cf8a7550cb4cdcf
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e4d1860e4a7c519451132166357ad4f19a381b623e8cdb341a1b65bc1f7dc84b
    definition: e7a72a132ae604f5da145829e5fff9753c3ceffaabf0f1c2ee6fcbbd34e7265a
    sections: c925e32c8585dfcf97a94cd1522045477388ad8dbef18a6f0432cb97b7a7341e
  element:subagent-generation:
    identity: d19dcb4ac6330c0eae394dc8a43a76c2488eb43eadda99b1e10df572be1076db
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 55f2f003af53e724ad8905277ec7d8483ffcf701f61ec798358b99bf399010d4
    definition: 57f73fcd6108783380cb473b9f645374d0f9b94bdf7d708c35672c58a4bfd327
    sections: e713980eff22f3729e680e06b667a81bd024fa602f805ce4366e6b34de9990e6
  element:subagent-self-read:
    identity: 90a3be9d76b1362ef33dad0ef6afaeb2252f84657778d421f42dd6c74539753b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: f48f6a15fb824c79821ec79213d31d2269e84e641acb20145766d2cb97a5c5ab
    definition: 4036f9d5f81438f3cd8b3f8270e8d154a9dac3af615c14c5c9e6907e53a19aeb
    sections: 3a1f21c8f91488bca102948f71aacbe36c2a1095f0a268775a70971eb188c1f6
  element:task-decomposition:
    identity: af4c7845e2e0d4c272b6e05635b813b3684cc24103fd58d5377edb88126b9c3a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 61014f38edb0fb219c2901ef3c87b296c17d760fdf4b94c182d14294f2bd1815
    definition: 365d817c942e6b857b062a73a91828ca2c349f45ff9ff914a0798091e66c1f3e
    sections: d101eaa2503a8e07af1a986e19da0538a8c40674776ca2c014e5672e9e621c29
  element:tasks-document:
    identity: 9a2bd4973f992690db946a2667ab6fd548b8fe710170f4e071461cfe61eb52ec
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 624b598f19ddf234489891174b73af316b76e198ed8b9ef9fc3d25881ec85cd1
    definition: ec442466ab57d573fcd70a8761348fad24a6bcfdf39a24783fd9576ecbcf9a83
    sections: d7fc08d8bdcaec6676b80e655d58a24e7237013245a488c24e9fb840946cfeb7
  element:tool-invocation-references:
    identity: 1f4db3f1da4f92b4539d190dcfb5d85ca955edddb88946f90a2ba6f0c6129745
    kind: 4262990fee7e2b84c7a83b930fc8af289c096dd46de7e5f40dbf53c0af668395
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 7f00aa69d6aba75bf0b4833bbd9d2630f3d801c9ae0bb79d67a3730bc052cded
    definition: 0f88fed3ac3441b571ddd2246dc07dc9fe52056b95945f049e50878f8acdbd55
    sections: 29aec098d365e79137404da03aa6f8304fdc9f028e68de0b750900a69b6aebc1
  element:tool-paths:
    identity: dd81b99e2b85f789ad68f6e07ac514c19a050a01c239d9657c00040f7ff97ce8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 3472c2450b6f7b0240eba0573e473f13f8970dd20a68ad1857dad069502f0600
    definition: ebd62834394dd7741a52b1957348fa4a55dc091467f7263c3882b1bcf5544589
    sections: 376212c5ed4d51fe6a00e0e439d89fad734e9e865e3f6e816b3b986868fa24fd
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
  relationship-kind:constrains:
    identity: 8d9b7f801636fda4cba967b73b900e0c927c2a1ad0f0f847cb7dd1b5e2f909eb
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:consumes:
    identity: efcf3ab4002a04ed95b2a65db18b985f1fc5a19feef2e1bd972ad948e59cd526
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:extends:
    identity: aadc5e04ec0e928d8a48193536aa1f90fd8502d49ffed06eac2f13f8e013a510
    body: df61beecbf6198400469022404d1b509c9431e0f8e5b08bebdf75d7573e62ed7
  relationship-kind:invokes:
    identity: 72887034afc431ffb213370e6584ee4ca573791072eec808d07cfe9f48c52c30
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:precedes:
    identity: c86196a0d5ffa587fa181c82838d980e9096d8411006e2edc196d2f29b49a951
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:produces:
    identity: a5819895c05400faf7253f8fc1a2feb4f06554cf7cb084ee7f4f356625ebbacd
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:validates:
    identity: d9429084e2d9f3264efc764dedf56e5db8a39f72db3230610f92d1d950cc7076
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  "relationship:agent\0invokes\0deterministic-operations": {}
  "relationship:apply\0consumes\0change-plan": {}
  "relationship:apply\0consumes\0semantic-delta": {}
  "relationship:apply\0precedes\0review": {}
  "relationship:apply-role\0responsible-for\0apply": {}
  "relationship:archive\0consumes\0agent-exchange": {}
  "relationship:archive\0consumes\0semantic-delta": {}
  "relationship:archive\0invokes\0deterministic-operations": {}
  "relationship:archive\0produces\0semantic-model": {}
  "relationship:archive-role\0responsible-for\0archive": {}
  "relationship:assignment-commands\0consumes\0agent-exchange": {}
  "relationship:change-formation\0consumes\0semantic-model": {}
  "relationship:change-formation\0precedes\0change-implementation": {}
  "relationship:change-formation\0produces\0change": {}
  "relationship:change-implementation\0consumes\0change": {}
  "relationship:change-implementation\0precedes\0archive": {}
  "relationship:change-plan\0constrains\0apply": {}
  "relationship:change-realization\0consumes\0change": {}
  "relationship:decision-record-mechanism\0produces\0decision-record": {}
  "relationship:delivery-validation\0validates\0framework-identity": {}
  "relationship:design-exploration\0consumes\0decision-record": {}
  "relationship:deterministic-operations\0consumes\0change": {}
  "relationship:deterministic-operations\0consumes\0decision-record": {}
  "relationship:deterministic-operations\0consumes\0semantic-model": {}
  "relationship:deterministic-operations\0produces\0decision-record": {}
  "relationship:deterministic-operations\0validates\0semantic-delta": {}
  "relationship:deterministic-operations\0validates\0semantic-model": {}
  "relationship:explore\0invokes\0decision-record-mechanism": {}
  "relationship:explore\0invokes\0deterministic-operations": {}
  "relationship:explore\0precedes\0propose": {}
  "relationship:explore-role\0responsible-for\0explore": {}
  "relationship:framework-identity\0constrains\0workspace-init-update": {}
  "relationship:git-adapter\0extends\0apply": {}
  "relationship:git-adapter\0extends\0archive": {}
  "relationship:metamodel\0constrains\0hierarchical-elements": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:neovim\0consumes\0cli": {}
  "relationship:optimization\0consumes\0agent-exchange": {}
  "relationship:optimization\0consumes\0change": {}
  "relationship:optimizer\0responsible-for\0optimization": {}
  "relationship:post-propose-validation\0invokes\0deterministic-operations": {}
  "relationship:project-build-role\0responsible-for\0semantic-model-build": {}
  "relationship:propose\0consumes\0decision-record": {}
  "relationship:propose\0invokes\0decision-record-mechanism": {}
  "relationship:propose\0invokes\0deterministic-operations": {}
  "relationship:propose\0precedes\0apply": {}
  "relationship:propose-role\0responsible-for\0propose": {}
  "relationship:quality\0validates\0change-implementation": {}
  "relationship:quality-cli-gate\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0change": {}
  "relationship:review\0precedes\0optimization": {}
  "relationship:review\0validates\0change-implementation": {}
  "relationship:semantic-delta\0constrains\0apply": {}
  "relationship:semantic-model-build\0consumes\0decision-record": {}
  "relationship:semantic-model-build\0invokes\0decision-record-mechanism": {}
  "relationship:semantic-model-build\0produces\0semantic-model": {}
  "relationship:snack\0invokes\0deterministic-operations": {}
  "relationship:snack\0precedes\0quality": {}
  "relationship:snack-role\0responsible-for\0snack": {}
  "relationship:user\0constrains\0agent": {}
  "relationship:validation-commands\0consumes\0decision-record": {}
  "relationship:workspace-init\0produces\0agent-exchange": {}
-->
