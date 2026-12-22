---
entity: decision-record
change: expected-model-reading
semanticModelFingerprint: 88fc2d771d2bd0f116b076e73eeb1b3291aaf349668a868facd54b204f77d822
---
schemaVersion: 4
context: change
relatedIdentities:
  - expected-command
  - deterministic-operations
  - references-home
  - show-command
  - post-propose-validation
entries:
  - identity: export-expected-model
    nature: normative
    decision: accepted
    content: |
      用户确认：`xirang expected <change> --export <目录>` 写出完整的 Expected Semantic Model，供 Agent 用任意检索工具（字面、正则、语义）检索。
      - 内容：格式与 `.xirang/model/` 的三分区相同，包含未改动的对象和 Section，不含已删除的对象，也不含改动前的旧文。
      - 位置：目录由 Agent 指定，必须在项目外，避免与当前模型混在一起被检索到，也不会误提交。
      - 保护：目录必须不存在或为空，不覆盖已有文件。Change 编译失败时什么都不写。
      - 时效：导出的是当时的快照；Delta 修改后要导出到新目录再检索。命令输出导出路径。
      Roadmap 中的“无需写入”相应改为“不写入项目”。
  - identity: export-search-guidance
    nature: normative
    decision: accepted
    content: |
      用户确认方向：在 `guidance/fragments.md` 的 `propose-plan-check` 第 2 项中补充，概念退役、改名或职责变化时要对完整目标模型核对。
      落点理由：该项本来就要求核对未改动的内容，执行时 Delta 已写好，可以导出；`guidance/references/model/authoring.md` 也由 Explore 和 Build 读取，那时未必有 Change。
      用户要求：措辞不要过于细致，要考虑 Agent 自身的能力。因此提示词不写检索先后、译法、换说法等步骤（取代此前“先字面、再语义、逐项判断”写入指导的安排）。
  - identity: export-rationale
    nature: informative
    decision: accepted
    content: |
      用户提出：“感觉增加检索的不如导出，然后使用其他检索工具完成，比如现在这个环境就有语义检索。”
      问题：退役或改名时只查 Delta 或 `--all` 会漏掉未改动的正文。历史样本重放：退役样本（2893e28ea 的 cli-naming-unification）应查到 79 处，`--all` 只见 34 处；职责样本（0b410f50b 的 model-terminology-alignment，检索 `Agent`）应查到 326 处，`--all` 只见 240 处。两个 Change 后来修正的 30 处中，10 处不在 Delta 改动的内容里。
      把全部 identity 传给 `expected` 已能查全，但需拼约 130 个 identity，输出约 1 MB，退役样本命中的 362 行中有 258 行是 diff 旧文。
      导出试验：每个样本约 0.85 MB、约 1 秒；`rg` 命中 95 行、43 个文件，与直接扫描目标模型的行数一致；语义检索能索引项目外的导出目录。已有 `serializeSemanticModel` 可生成三分区文件。
      限制：语义检索在职责样本的前 30 条结果中只覆盖后来修正的 5 个 Element 中的 1 个，不能证明查全；它找到了退役样本中按旧称搜不到的 `recovery-protocol` 残留，但查询词是已知答案后写的。退役样本的检索词参考了当时 Reviewer 的脚本，不代表事先能达到的检出率。
  - identity: built-in-body-search
    nature: normative
    decision: excluded
    content: |
      不在 `expected` 中增加 `--search` 字面检索。用户认为导出后使用其他检索工具更合适；CLI 也不必另行维护一种只支持字面匹配的检索。
  - identity: export-derived-details
    nature: normative
    decision: accepted
    content: |
      Agent 推导，提出后用户无异议：
      - `--export` 不能与 identity 或 `--all` 同时使用；加 `--json` 时返回 Change 名和导出目录的绝对路径。
      - 相对路径按当前目录解析；目录不存在时自动创建。
      - 写到一半失败时报错退出，并清除本次写出的文件。
      - `xirang show` 与 `expected` 共用同一份索引，同步出现父节点变化。
      - 两项 P0 合成一个 Change。
  - identity: index-parent-changes
    nature: normative
    decision: accepted
    content: |
      用户确认：默认索引 `xirang expected <change>` 直接给出父节点变化，不加新选项，不附完整父子列表。
      - 父节点行只在新增、删除或改挂的 Element 下出现：新增写 `+ parent: <新>`，删除写 `- parent: <旧>`，改挂写 `~ parent: <旧> -> <新>`。父节点没变就没有这一行。
      - 计数增加 `parentChanges`，统计带父节点行的 Element；为 0 时也显示，用来直接确认层级没变。
      - JSON 对应 `change.parent: {before, after}` 和 `counts.parentChanges`；新增只有 `after`，删除只有 `before`。
      - 不放进 `hierarchy`：现有约定规定它只表示导航、不表示变化。
      需要某个对象的完整父子关系时，仍按 identity 读取详情。
      用户确认的示例（节选）：
      counts: objects=144 ADDED=24 MODIFIED=96 REMOVED=24 parentChanges=18
      ~ element change-sync
        ~ parent: change-closure -> archive
      + element decision-record
        + parent: decision-record-mechanism
      - element design-record
        - parent: collaboration-structure
  - identity: index-parent-changes-rationale
    nature: informative
    decision: accepted
    content: |
      两个历史样本（cli-naming-unification、model-terminology-alignment）各 18 处层级变化都能从现有索引推出，没有漏报或多报；索引缺少的是前后父节点的值和“没有变化”的明示。补上后文本各约增加 0.7 KB，附完整父子列表则使 JSON 增加 10–14 KB。G7 错换样本的漏改和多改在约 0.8 KB 的现有索引中已可见。
  - identity: guidance-expected-export
    nature: normative
    decision: accepted
    content: |
      用户确认：`guidance/references/model/expected.md` 增加导出方法，并与该文件前面的内容整理到一起。最终措辞见 `guidance-expected-layout`；用户随后删去了检索工具说明和重新导出的提醒，由 “snapshot” 一词表达时效。
      用户给出的英文只表达大意，写入时须保证语法正确。
      核对完整模型的时机写在 `propose-plan-check`，见 `export-search-guidance`。
  - identity: guidance-expected-layout
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/references/model/expected.md` 的整理方式：前两段与导出合为按当前问题选择读取方式的列表，最后一段（`target`、`change`、`hierarchy` 的含义）不变。措辞：

      Choose the narrowest read that answers the current question:

      - `xirang expected <change>` lists the changed objects with their changed fields, Sections and parents. `parentChanges` is 0 when the hierarchy is unchanged.
      - `xirang expected <change> <identity...>` returns the complete target content of the selected objects, whether or not the Change modifies them.
      - `xirang expected <change> --all` returns every changed object. It lists unchanged Sections by title only; read their Element by identity when you need their text.
      - `xirang expected <change> --export <directory>` writes a snapshot of the complete Expected Semantic Model, including content the Change does not modify, to a new directory outside the project.

      理由：按问题集中选择读法；写明 `parentChanges` 为 0 即层级没变，不必再取详情；修正原文“add `--all`”的误导，它不能与 identity 同时使用。
      用户指出 “snapshot” 已说明时效，可省去“Delta 修改后重新导出”一句；怎样检索模型自己知道，不必写。
  - identity: keep-show-and-expected
    nature: normative
    decision: accepted
    content: |
      Agent 推导，提出后用户无异议：本次保留 `xirang show` 与 `xirang expected` 两个命令，不调整分工。`show` 介绍 Change（概况、改动索引、proposal 原文，以及供 Neovim 使用的 `--editor --json`），`expected` 读取目标模型；两者只重叠由同一份代码生成的改动索引。
  - identity: propose-plan-check-wording
    nature: normative
    decision: accepted
    content: |
      用户确认：`guidance/fragments.md` 的 `propose-plan-check` 第 2 项末尾增加一句：
      When a concept is retired, renamed or redefined, use `xirang expected "<name>" --export <directory>` to check the complete model for content that no longer holds.
      只写 Agent 推不出来的时机和命令；检索方式由 Agent 决定。判断标准是内容是否仍然成立，涵盖旧称残留、换了说法、名称未变但职责改变。
      “仅靠这一句，Agent 会主动查译法和换了说法的内容”尚无证据，由验收样本检验；确有漏查再考虑补充。
  - identity: acceptance
    nature: normative
    decision: accepted
    content: |
      用户确认的验收方式：
      1. 导出内容完整：退役样本应查到的 79 处、职责样本的 326 处在导出目录中都能查到；导出不含已删除的对象和改动前的旧文。
      2. 导出保护：目录在项目内（包括经符号链接指向项目内）、目录非空或 Change 编译失败时，命令报错退出，什么都不写。覆盖 Windows 路径。
      3. 索引准确：两个大样本的 `parentChanges` 都是 18，前后父节点与模型一致；G7 正常样本为 0，错换样本能看出一处漏改、一处多改。G7 是旧格式，先转成现行格式。
      4. Agent 实际用得上（全新会话，不告诉答案，每个样本一次）：
         - 核对范围：G7 正常和错换样本，看能否只查一次索引就得出正确结论，不取正文，也不用脚本筛字段。
         - 查完整模型：退役和职责样本，看能否找出当年漏掉的 10 处未改动内容（退役 7 处、职责 3 处）。
      前 3 项必须全部通过。第 4 项只说明这几个样本的表现，不推算普遍检出率；10 处中有漏查时先分析原因，再决定是否补充指导，不直接判定整个 Change 不通过。
      样本来源：退役为 2893e28ea 的 cli-naming-unification，修正后对照 7e8142678；职责为 0b410f50b 的 model-terminology-alignment，修正后对照 b18c1ddc2；G7 见 Exchange 归档 2026-12-18-cli-output-comprehensibility/g7。
  - identity: self-review-details
    nature: normative
    decision: accepted
    content: |
      Agent 推导，随 Design Summary 提出后用户无异议：
      - 导出只含模型语义内容。源文件中没有语义的未知顶层键不导出，例如 `metamodel/perspective.md` 遗留的 `nodePresentation`；这与现有编辑器投影一致。
      - 新增或删除根元素时计入 `parentChanges`，父节点写作 `(none)`，JSON 为 null。
      - “项目外”按运行命令时所在检出的项目根判断。
  - identity: model-and-doc-impact
    nature: informative
    decision: pending
    content: |
      Agent 分析的影响范围，供 Propose 核对：
      - `expected-command`：Definition 现写“不写入项目文件……不持久化投影”，导出会在项目外留下文件，须改写；Scope、Business Logic、异常处理和示例补充导出与父节点变化。
      - `deterministic-operations`：“活动 Change 的期望语义只在显式 identity 或 `--all` 时返回”须纳入导出。
      - `references-home`：`model/expected.md` 的职责说明须纳入导出。
      - `show-command`：对象级计数须纳入 `parentChanges`。
      - `post-propose-validation`：须纳入概念退役、改名或重新定义时核对完整模型。
      - 文档：`docs/cli.md`、`docs/xirang-integration.md`。
      实现集中在 `src/core/change-diff-renderer.ts`、`src/commands/expected.ts`、`src/cli/index.ts`，导出复用 `serializeSemanticModel`。
  - identity: export-directory-stability
    nature: normative
    decision: accepted
    content: |
      用户在完整 Review 后选择 A：“这种是非常边际的情况，不在我们处理范围内”。导出以调用方保持目标目录及其上级路径稳定为前提；检查实际位置、拒绝指向项目内的符号链接、不覆盖已有内容等要求仍然适用。发现路径已被替换时停止并报告失败，不承诺抵御导出期间其他进程并发替换目录的情况。
      “项目外”是为了防止检索混入当前模型和误提交，不是对其他进程的安全隔离。Review 的 R1 涉及在检查后、创建前替换上级目录，不要求为这种并发操作提供绝对保证。
structure:
  elements: []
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
          CLI 将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change 的语义差量。只应用 Element Declaration 的 `definition` 与其 Contract 中 Section 的变化。忽略其他声明字段和其他实体的编辑，在结构化结果中逐项列出。保留同一源文件中未受支持编辑影响的既有条目，不得用投影原文直接覆盖 Delta 文件，也不得修改当前 Semantic Model。

          写回前，CLI 根据候选 Delta 完整编译并校验 Change。只有校验通过后，才可原子替换对应的 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件保持不变，并返回结构化诊断。写回不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

          - 只修改 `definition` 时，写入完整的 `MODIFIED` 声明，`identity`、`title`、`kind`、`parent` 等字段仍以原目标为准。
          - 同名 Section 的正文或示例改变（包括部分删除）时写入 `MODIFIED`。新增或删除整个 Section 时，分别写入 `ADDED` 或 `REMOVED`。改名表示为移除旧标题并新增完整的新 Section。
          - 同时修改支持和不支持的内容时，只应用前者并逐项报告后者。不涉及受支持的语义变化时，不改写文件，仍报告忽略项，返回 `changed: false`。
          - 候选无法形成完整有效的目标模型或替换中断时，原文件逐字节不变，不留下可解析为活动差量的部分内容。

          CLI 将源文件标识解析到指定 Change 目录下的受控源文件。Windows、macOS 和 Linux 上的路径分隔符差异不影响目录包含关系的判定及文件定位结果。

          写回成功以 0 退出。JSON 成功时 `data` 为 `{change, source, changed, ignored}`：`changed` 表示本次是否实际改写 Delta 源文件，`ignored` 为 `{scope, name, reason}` 列表，`scope` 取 `field`（被忽略的 Declaration 字段）或 `source`（整个非 Element 源文件的编辑），无忽略项时为空列表。默认文本在没有忽略项时静默，有忽略项时逐条列出。失败非零退出并通过相应模式交付诊断，原有原子写入及无效输入保护保持。
      - name: 统一结果与诊断通道
        body: |-
          一次性命令按单次调用交付结果，退出码 0 表示调用成功，非零表示调用失败，保留各命令的退出码分类。业务对象是否有效、就绪或本次已变更，按命令结果判断。默认模式以 stdout 提供请求数据和必要结果，以 stderr 提供诊断及必要引导；无结果、无诊断且无需引导时成功静默。默认输出足以直接完成对应工作流。

          **项目根。** 需要项目的命令只以当前工作目录为项目根。当前目录没有 `.xirang/` 时，报 `PROJECT_DIRECTORY_MISSING` 并非零退出，不以默认值或空结果继续。若上级目录中存在 `.xirang/`，仅在诊断中提示最近的所在目录，不切换根。全局工具配置（`xirang config path`、`xirang config list`、`xirang config get`、`xirang config set`、`xirang config unset`、`xirang config reset`、`xirang config edit`）、`xirang setup`、`xirang completion`、`--help` 和 `--version` 不受此检查。Windows、macOS 和 Linux 的判定与提示一致。`xirang update` 只刷新当前项目根；可省略路径或传入 `.` 等规范化后仍为当前根的路径。显式路径指向其他目录时，在任何刷新前报 `ARGUMENT_INVALID`，提示切换到目标项目根后运行。

          **JSON 外层。** JSON 模式（支持的 `--json` 及等价 JSON 格式选项）将整个 stdout 编码为单个可直接解析的对象，CLI 诊断不另写 stderr。命令行中出现 `--json` 即按 JSON 模式交付，包括它位于需要取值的选项之后、参数解析失败或提前失败的情形；选项缺少取值时报 `ARGUMENT_INVALID`，不把 `--json` 当作取值。对象为 `{success, data?, diagnostics?, guidance?}`，不含版本标识：

          - `success` 为布尔值，当且仅当退出码为 0 时为 true。
          - 有业务结果时以 `data` 承载所请求的完整范围与类型，包括数组、标量和有效空集合；无结果时省略。不能以通用回执替代实际数据。
          - 有诊断时以 `diagnostics` 一次交付，无诊断时省略。
          - 命令随成功结果附带的追加指导（如 hook 点内容）以 `guidance` 交付，每项注明所属点与各来源内容，不放入 `data`。
          - 检查类命令（`xirang check`、`xirang arch check`、`xirang record check`、`xirang extensions check`、`xirang candidate check`）在 JSON 中按各自命令与模式在 `data` 中返回校验结论。批量 `xirang check` 返回 `total`、`passed` 和 `failed`；其余校验返回 `valid`，并按各自协议提供检查范围、计数或分项结果。校验不通过时非零退出，仍返回相应的汇总或 `valid: false` 及适用结果。没有 `data` 只表示调用本身未能完成。

          **信息分层。** 结果中的每类信息放在固定位置，同一字段名在同一命令中只有一种含义：

          | 性质 | 位置 |
          |---|---|
          | 当前或目标状态与内容 | `data` 中按对象组织，每段正文只出现一次 |
          | 变化 | `change`，只描述变化了什么，只有变化部分带 `before` |
          | 导航（parent、children 等） | `hierarchy`，注明依据（如 `basis: "expected"`），不表示变化 |
          | 实际生效范围与截断 | `scope`，以及 `result: {total, returned, limit, truncated}` |
          | 流程中的阻塞项（blocked、漂移、待办） | `data.blockers`，每项 `{code, message, ids?, owner}`，`owner` 由 code 确定 |
          | 调用本身的问题或使 `data` 不可靠的情况 | `diagnostics` |

          **用词。** 输出沿用模型源文件的词汇：对象类型为 `entity`，标识为 `identity`，需消歧时写作 `<entity>:<identity>`；`kind` 只表示 Element Kind 或 Relationship Kind；Section 标题为 `title`，计数为 `counts`。Relationship 一律以 `{source, kind, target}` 表达，文本写作 `source --kind--> target`，箭头为真实方向；反向遍历写作 `target <--kind-- source`；不得以控制字符或前缀拼接标识串。Delta 操作保持 `ADDED`、`MODIFIED`、`REMOVED`（选中而未改动的对象为 `UNCHANGED`），其他状态枚举用小写连字符形式。

          **缺失、截断与部分结果。** 集合字段恒在，没有内容时为空列表。对象内可存在但本次未输出的内容以 `included: false` 显式标明，不以字段缺失表达；由命令选项控制的整块输出（如逐文件路径、`--inventory` 清单）在未带选项时省略。截断的片段标明 `truncated` 与原长。调用失败时不得交付看似完整的数据；命令允许交付的可计算局部结果须显式标明不完整。给出待办或未完成项的汇总时同时给出这些项的 id。

          **诊断。** 每项诊断为 `{code, level, message, scope, affects?, suggestion?, cause?}`：

          - `code` 由统一的诊断码注册表显式管理，按“领域 + 对象 + 状况”构成（如 `CONFIG_VALUE_INVALID`），不使用 `COMMAND_ERROR` 等泛化代码；无法归类的意外异常使用 `INTERNAL_ERROR`。
          - `code` 表示发生的事实，`level`（`error`、`warning` 或 `info`）表示它对本次调用的影响；同一事实在不同命令中可以有不同 `level`。
          - `scope` 为 `{kind, ref, file?, line?}`，定位诊断所指对象与可靠位置。
          - `affects` 列出受影响的 `data` 路径。
          - `suggestion` 是可选的字符串。
          - 由同一根因引出的诊断以 `cause` 指向根因，不并列堆叠派生错误。
          - 修复模板路径与给 Agent 的修复提示在一次调用中只出现一次。

          **语言与写法。** 帮助、消息与诊断使用英文。消息说明实际问题与影响，不以内部实现名称代替问题描述。保留公开字段、配置键、命令、路径及排查所需的准确名称。遵循 `docs/cli-conventions.md` 的文本、对外命名以及命令与选项命名约定：命令组名是对象、子命令是动作；同一动作词、同名选项在各命令中含义相同；效果相同的写法只保留一种；不提供只有一个取值或等同默认行为的选项；名称说明其作用。

          **文本呈现。** 默认文本与 JSON 是同一数据的两种呈现，标签与 JSON 字段逐字对应，任一方不多出或缺少信息。首行说明结果是什么，有结论时同时给出结论。多行值缩进成块，不内嵌 JSON，不出现 YAML 锚点。诊断影响 `data` 时，stdout 末尾加一行 `# <N> <level>(s) affect <path> (see stderr)`；追加指导以分隔行标明不属于命令结果。

          查询返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新标识、委派上下文与 Candidate 的 `reviewDigest` 作为必要结果返回。完整 Contract、快照与审阅投影的请求范围完整保留，不自动摘要或截断。导出位置与补全脚本等必要结果按命令的实际交付职责返回。

          CLI 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate 的 `reviewDigest` 的精确内容绑定，不以输出精简移除这些机制。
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
        body: |-
          每条警告或错误在诊断本身说明发生的问题与已知影响。只有当这些信息不足以让使用者判断如何处理时，才通过 `suggestion` 提供必要的补充指导。默认文本与 JSON 表达相同的处置边界。

          能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
      - name: Semantic Delta 制品标识
        body: CLI SHALL 以 semantic-delta 统一标识内置 Change 制品定义中的三分区语义差量制品；状态、依赖与 hook 点名使用同一标识。`xirang hooks --read semantic-delta.before` SHALL 取得该点内容；只读查询不改写模型、Change 或配置。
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
  element:expected-command:
    declaration:
      identity: expected-command
      kind: capability
      parent: deterministic-operations
      title: Expected Command
      definition: Expected Command 定义 `xirang expected` 对活动 Change 的 Expected Semantic Model 的只读投影：默认只输出改动索引，按显式 identity 或显式 `--all` 输出期望状态内容，并以相对当前模型的 diff 呈现改动部分；它不写入项目文件、不修改模型或 Change、不持久化投影，也不替代 `check` 的校验。
    sections:
      - name: Scope and Non-goals
        body: "`xirang expected` SHALL 只读投影指定活动 Change 的期望状态，不修改项目、模型或 Change，不持久化结果，也不替代校验。"
      - name: Business Logic
        body: |-
          `xirang expected <change> [identities...] [--all] [--json]` SHALL 使用与 `check` 相同的编译器，对照 current Semantic Model 编译完整目标后投影。已初始化且无语义内容时使用有效空基准。

          **改动索引。** 未给 identity 且未带 `--all` 时，命令 SHALL 只输出改动索引，不输出任何 Declaration、Contract 或 Kind 正文。文本首行写明 `Expected changes — <change>` 及图例（`+` added、`~` modified、`-` removed，不含正文），随后每个被改动对象一块：

          - 首行为操作标记、entity 与 identity
          - Element 另起一行写 `declaration:` 及被改动的 Declaration 字段名，声明未变时写 `unchanged`；再逐行列出被改动 Section 的标记与标题
          - Relationship 写作 `source --kind--> target` 及操作标记；Relationship 的标识即其全部内容，索引中已完整

          JSON 的 `data` 为 `{change, counts, objects}`。每个对象含 `entity`、`identity`、`operation`，Element 另含 `change: {declaration: [字段名], sections: [{title, operation}]}`，Element Kind 另含 `change: {fields: [字段名]}`；Relationship 对象为 `{entity: "relationship", operation, source, kind, target}`。Element 只改 Section 时 `operation` 为 `MODIFIED` 且 `change.declaration` 为空列表；`MODIFIED` 对象的 `change` SHALL 不为空。索引 SHALL 给出对象级计数：JSON 的 `counts` 为 `{objects, ADDED, MODIFIED, REMOVED}`，文本在图例后一行写 `counts: objects=<n> ADDED=<n> MODIFIED=<n> REMOVED=<n>`；有无改动以对象列表是否为空判断。Delta 为空（包括只有 `.delta-noop` 标记）时，文本输出全零计数与 `No change entries.`，JSON 的 `data.objects` 为空数组且计数均为 0，均以零退出。

          **详情。** 给出一个或多个 identity 时，命令 SHALL 只输出这些对象，按参数顺序呈现；`--all` SHALL 依次输出索引中的全部对象。参数可以是 Element、Element Kind 或 Relationship Kind 的 identity；Relationship 不作为参数，其完整内容已在索引中，`--all` 中仍以三元组与操作呈现。所选对象未被 Delta 改动时 `operation` 为 `UNCHANGED`，输出其期望状态的完整内容。详情 SHALL 保留索引中的全部字段且含义不变，另加三部分：

          - `target`：期望状态。Element 为 Declaration（kind、parent、title、definition）与按期望顺序的全部 Section；Element Kind 为其期望声明。每段正文只出现一次。按 identity 读取时每个 Section 给出全文；`--all` 时未改动 Section 写作 `{title, operation: "UNCHANGED", included: false}`，不输出正文。
          - `change` 中的 `before`：只为 MODIFIED 与 REMOVED 的 Section、字段给出当前原文；ADDED 与未改动部分不带 `before`。
          - `hierarchy`：`{basis: "expected", parent, children: [{identity, membership}]}`，表示期望模型中的位置，不表示变化。`membership` 取 `added`（期望中新归入该父节点）、`removed`（当前在该父节点下、期望中已不在）或 `unchanged`，与子元素自身的对象级 `operation` 无关。

          文本详情以 `## <标记> <entity> <identity>` 开头，Element 首行注明声明是否改动；随后一行 `hierarchy (expected model; not changes): parent=<parent>; children=<列表>`，子项以 `(+)`、`(-)` 标出归属变化。MODIFIED 的字段与 Section 以带完整上下文的 unified diff 呈现，未变行只出现一次，`-` 行为当前内容、`+` 行为期望内容；ADDED 给出全文；未改动 Section 给出全文或在 `--all` 下只列标题；REMOVED Section 列在期望 Section 之后，以 `-` 行给出当前原文。每个 Section 只有一行标题。REMOVED Element SHALL 以 `-` 行给出其当前 Declaration 与 Contract；Element Kind 的 MODIFIED 部分以 diff 呈现，REMOVED 以 `-` 行给出当前内容。

          JSON 以当前原文与期望全文表达改动，不内嵌 diff 文本。文本输出中的差异 SHALL 按字段与 Section 的原值比较，不在比较前裁剪或规范化空白：当前值与期望值不同（包括仅末尾空白不同）时出现对应的 `-`/`+` 行，期望值保留其末尾空白。命令帮助只说明调用方式与参数：`<change>`、`[identities...]`、`--all` 与 `--json`；shell 补全 SHALL 对 `<change>` 位置参数补全活动 Change。
      - name: Edge Cases and Exception Handling
        body: Delta 记法、operation、identity 冲突、目标校验错误或 current Semantic Model 损坏时 SHALL 非零退出，按所选模式提供诊断，不输出期望内容或索引。Change 不存在或非活动时同样失败并给出可用 Change。`--all` 与 identity 互斥。同时存在多种同名实体时在诊断的结构化字段中列出候选，要求 `<entity>:<identity>` 限定。当前与期望模型均无该对象时指出 identity，并给出存在的相近 identity。这些选择错误均非零退出，不返回其他对象的部分结果。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 空基准的首个 Change

          - 已 setup、current Semantic Model 没有语义内容，活动 Change 含根 Kind 与唯一根
          - 命令输出该 Change 的索引；按 identity 读取时给出期望内容，全部操作为 ADDED

          #### 无效 Change

          - Delta 中同一 identity 同时 ADDED 与 REMOVED
          - 非零退出，默认 stderr 报告冲突且 stdout 为空；JSON 的 diagnostics 报告冲突，不含目标数据

          #### 索引不含正文

          - Change 修改 `arch-search` 的 definition，新增 `test-entity` 及其两个 Section，移除一条 Relationship
          - 索引列出 `arch-search` 的 Declaration MODIFIED（definition），`test-entity` ADDED 及 `+` 标记的两个 Section 标题，以及被移除 Relationship 的完整三元组；不出现任何 definition 或 Section 正文

          #### 空 Delta 的索引

          - Change 只有 `.delta-noop` 标记
          - 文本输出 `No change entries.`，`--json` 输出 `data.objects: []`，计数均为 0，均以零退出

          #### MODIFIED Section 的 diff

          - 某 Element 的 Business Logic 被修改一行，其余 Section 未改动
          - 输出中 Business Logic 标为 MODIFIED，仅该行以 `-`/`+` 成对出现，其余行只出现一次；其他 Section 给出全文并标明未改动

          #### 跨类型同名

          - `test-references` 同时是 Element 与 Relationship Kind 的 identity
          - 只给 `test-references` 时报告歧义并列出 `element:test-references` 与 `relationship-kind:test-references`，非零退出

          #### 仅末尾空白改变的字段

          - Change 只在某 Element 多行 definition 的末行、或某 Element title 末尾增加两个空格
          - 文本输出对该字段给出 `-` 当前行与 `+` 期望行，期望行保留两个末尾空格；JSON 中 `change` 的 `before` 与 `target` 中的期望值同样不同

          #### 只改 Section 的 Element

          - Change 只修改 `cli` 的一个 Section，Declaration 不变
          - 索引中 `cli` 为 `MODIFIED`，文本写 `declaration: unchanged` 并以 `~` 列出该 Section；JSON 的 `change.declaration` 为空列表，`change.sections` 只含该 Section

          #### 导航不是变化

          - Change 新增 `test-entity` 挂在 `cli` 下，并把 `cli` 的另一个子元素改挂到别处；`cli` 其余子元素未变
          - 读取 `cli` 时 `hierarchy.children` 列出期望中的全部子元素与被移出的子元素：`test-entity` 为 `membership: added`，被改挂的子元素为 `membership: removed`，其余为 `unchanged`；文本以 `(+)`、`(-)` 标出
          - 未变化的子元素不出现在 `change` 中

          #### --all 只列未改动 Section 的标题

          - 某 Element 有 15 个 Section，Change 只修改其中 1 个
          - `--all --json` 中该 Element 的 `target.sections` 含 15 项，14 个未改动项为 `included: false` 且无正文，被修改项有期望全文，`change.sections` 中该项带 `before`
          - 按该 identity 读取时 15 个 Section 均给出全文，每段正文只出现一次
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
          以全部适用的确认依据为准，新建和复杂修订审查整个 Change，普通修订审查改动和可能因此不准确或不完整的内容。核实 Change Plan 是否准确、完整地描述约定改进及其落实方式；核实 Expected Semantic Model 是否在各相关抽象层级准确表达意图，包括仍然生效的未修改内容。检查遗漏、矛盾和无意放宽或收紧的要求，不能以文件间一致代替忠实性判断。

          检查方案能否实现每项改进，验收标准和证据能否揭示单项及组合失败，是否遗漏必要工作，包括声明 `## Goals: none` 时。按 [任务依据](element:tasks-document) 核对各未跳过目标的引用及 `Verify:` 是否与交付相符。单独核对跳过决定、剩余证据及已移除宿主的覆盖；历史引用只供追溯，不代表已落实。

          按已有依据修正错误，实质取舍说明影响并逐项请用户裁决。最终校验前按 [Decision Record 机制](element:decision-record-mechanism) 核对每份适用记录的完整最新内容。影响目标的未决问题阻止交接。无需逐件批准；Apply 核实就绪，不重复形成过程。
      - name: 完整机制自查
        body: |-
          针对相关边界、竞争事件和失败情形，判断方案能否满足验收标准，守住必要的不变量、时序和失败行为。完整审查还要结合各机制的相互作用，核实已识别风险是否得到处理。仅列场景名称或检查结构与引用不能证明机制正确。

          依据仍适用的证据评估关键假设，主动补充缺失依据，核实其可靠性与适用性，不限定来源。独立判断方案是否可行、在约束下能否达成预期结果，说明判断与关键理由。确认不能证明可行，方案失败也不证明意图有误或目标不可达。依据已确认设计修正表达或推导错误；先解决实质决策缺口，不让用户重述已清楚的意图。
      - name: 收尾确定性校验门禁
        body: |-
          审查并落实用户裁决后，对最终制品运行 `xirang check <name>`，校验完整目标、适用绑定记录的确认结构和任务。新建及复杂修订通过后再用 `xirang expected <name>` 只读审阅实际改动，不归档或写入当前模型。

          确定性校验或 Propose Review 的错误阻止就绪。修正错误并复检受影响的结果，重新核实相关语义判断。依据问题和证据决定是否继续，剩余错误必须报告并保持阻塞。格式修复只重述已有承诺，不引入限制或行为。

          两条路径都须对照目标语义、项目证据和用户决定逐项判断警告。警告本身不阻塞，妨碍承诺兑现的遗漏必须在交接前解决。说明新增或改变的影响，已审且影响未变的一般警告不重复说明。覆盖警告逐项核实；对每个无需实施的未引用 Section，审阅时列名并解释理由。
      - name: Key Examples
        body: |-
          依据实际输入和结果判断覆盖是否充分。

          #### 跳过与真实遗漏并存

          G1 取消导出，保留历史引用；S2 仍需实现且仅 G1 引用。按取消范围修订目标，为 S2 补齐实际负责的目标及引用，不能以跳过代替交付。若另有无需实施的 S3，审阅时列名说明理由。

          #### 只跳过部分验证

          用户只跳过一项验证，原业务承诺仍然有效。核对剩余依据，不能把跳过当成取消业务要求；对是否仍须交付存在实质歧义时请用户裁决。

          #### 遗漏与矛盾

          重试上限已从 3 次裁决为 2 次，记录和 Delta 均为 2 次，提案仍要求 3 次，修订提案；若只在历史背景中准确提及 3 次则无冲突。即使 Goals 声明为 none，仍需独立落实的验证目标被漏掉也阻塞就绪。

          #### 一致的遗漏

          用户明确要求断开连接后保留未提交内容，Plan 与目标模型却仅说明在线保存。即使两者一致且确定性校验成功，仍须补齐各自范围内遗漏的承诺并复核，不能把校验通过当作就绪。

          #### 校验依次揭示不同错误

          修正格式后复检才发现结构错误。若现有确认足以决定修法，可继续修复并复检；若需要用户裁决，说明剩余问题，保持交接阻塞。仅有已判断不影响承诺的警告时，不因警告本身阻塞。

          #### 未变的上层承诺

          用户取消预设的起草模式。若只在工作流层取消，而上层仍要求按固定模式起草，或改为必须一次成稿，均未忠实表达意图。

          #### 已采纳的方案遇到反证

          即使路线已获确认，项目证据否定关键假设时也要重新评估方案与假设，说明问题。能直接解决的按确认依据修订，涉及意图歧义或约束冲突时请用户裁决，需要探索时返回 Explore。
  element:propose-workflow:
    declaration:
      identity: propose-workflow
      kind: element
      parent: propose
      title: Propose Workflow
      definition: Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
    sections:
      - name: 仅在 Propose 形成结构目标时应用拆分指导
        body: |-
          只有形成或重组层级时才读取 `decomposition` 指定的完整指导，结合框架约束、当前模型和确认意图组织结构。保留已确认的结构及字段，不因部分确认或存在多种合规选择而暂停。概念边界和层级可由已有依据确定时自行决定；会改变 Element 标识、范围或已确认承诺，或存在实质权衡时，先请用户裁决。

          仅调整 Contract 不引入结构重组。必要指导不可读时停止相关结构工作，不用其他方法或实现目录猜测。指导本身有歧义时按本阶段决策规则处理，不以笼统的逐层确认要求代替判断。
      - name: Propose 使用制品定义先行写作
        body: |-
          编写各制品前，先按该制品的定义确定内容归属，再使用相应指导和模板。复用共享制品定义，不在入口另设内容边界。依据影响分析确定 Semantic Delta 范围，按确认设计写完整目标内容。复用既有标识；修改或移除 Section 前，在当前模型核对标题及原文。示例写明条件与可观察结果，除非精确表示本身就是契约，否则不规定实现结构、排版、标题顺序、完整例句或测试拆分。

          新建或复杂修订完成联合校验后，用 `xirang expected <name>` 审阅改动索引和计数。出现非预期操作时修正来源，解决前不能宣告就绪。
      - name: 影响分析与目标编译
        body: |-
          Propose 随提案和设计分析完整意图，在形成差量前对照方案复核。把结构和契约视为同一模型的不同影响范围。从各层应承担的持续要求出发，读相关声明、契约与协作关系，包括父级自身承诺；检查现有结构是否足以表达职责，区分受到影响和自身须改的对象。按 [Decision Record 机制](element:decision-record-mechanism) 编译已确认结构及具体场景。

          按 [制品依赖](element:artifact-graph) 先写 `proposal.md`，再写 `design.md`，再统一形成结构与 Contract 的差量。执行 `xirang check "<name>"` 并修正 `delta` 与 `target` 两项的全部错误后，根据提案、设计与目标承诺编写 [Tasks](element:tasks-document)，逐份对照计划制品的定义与模板核实。设计说明验收标准与必要证据，实施目标保留相应验证方向。

          新建和修订期间，已有上下文不足以确定实际目标时通过 `model/expected.md` 按需读取。无需等待任务文件即可理解已形成的目标模型。
      - name: 设计就绪与 Change 选择
        body: |-
          先拟定短横线分隔的小写标识，运行 `xirang list`，核实相关制品、适用记录、模型和实现证据。新建与修订都以充分的设计依据为前提；修订还须结合已有制品与用户当前输入。判断问题、预期结果、约束、影响范围、方案和验收标准是否足以形成一致的 Change，识别影响 Definition、Contract 或结构的未决选择。不能按输入长度、技术关键词、子系统数量或是否有 Design Summary 分流。就绪判断与缺口只留在对话中。

          复用有效决定和证据，补足缺失依据并判断其可靠性与适用性。推荐或采用方案前独立核实可行性及预期效果，说明判断和理由。即使没有字面冲突，也要查证可能妨碍目标的旧规则及实现的原始目的、必要性和取舍。能按已确认意图确定的偏差直接修订并说明，等价的局部组织由 Agent 选择。实质取舍按公共决策规则一次请用户决定一项。选项与后果明确时直接询问；需要设计探索时读取 `.xirang/references/explore/return.md`，解决后继续。

          设计未就绪时说明缺口，继续调查、讨论并按需维护记录。即使用户要求直接生成，也不创建 Change 或开始编写、修订制品。就绪后按用户意图选择 Change：

          - 明确新建且标识未占用时执行 `xirang new change <name>`。标识已占用则停止并请用户换名，不覆盖或自动改名。
          - 明确修订时原地更新，保留已有工作和处置。意图不明且标识已占用时，请用户选择新建或更新；非交互时停止并报告需要选择。
          - 用 `xirang status <name>` 取得 `workflow`、`formation.applyRequires`、制品顺序、路径、依赖和 `blockers`，绑定适用记录。按依赖形成完整计划与语义差量。起草中新出现的决定只暂停依赖内容，不把未定事项写成定论。

          Propose 只写所选 Change 的制品及经 CLI 维护、绑定的适用记录。记录权限遵循共享协议，不授权实施、修改当前模型或写入其他项目文件。
      - name: 审查范围与成果呈现
        body: |-
          已有 Change 先读取 `.xirang/references/propose/revision.md`。普通修订审查改动及可能因此不准确或不完整的内容，包含未编辑的关联内容。新建或复杂修订准备通过后读取 `.xirang/references/propose/drafting.md`，制品齐全后读取 `.xirang/references/propose/closing.md`，审查整个 Change。复杂度按语义、不确定性和实际影响判断，不按数量或预设的交流模式决定。

          起草期间按需分享实际草稿，遵循用户指定的协作方式。征求反馈前检查跨机制要求及失守对用户的后果。新发现或实质变化的风险在下次反馈或报告就绪前说明。推演中断和部分成功，按适用范围表达所需结果。完整审查还要核实方案是否应对整个 Change 的风险，以及如何验证改进与组合结果。

          两条路径共用 [Propose Review](element:post-propose-validation) 的审查依据、记录交接与校验规则。普通修订后主动呈现结果。新建或复杂修订完成审查和校验后，以 `xirang status <name>` 核实状态，一次呈现完整成果和审查发现。报告改进及原因、结构影响、制品变化、检查结果、错误、警告和剩余缺口。以实际语义与依赖检查发现和制品位置说明能否交给 Apply。制品齐全或校验通过不能单独证明就绪。

          分享草稿和呈现结果时，主动说明推导、依据和位置，说明影响判断的风险、证据缺口及适用性决定的理由。已讨论内容只解释实质变化及影响。按实际需要报告阻碍，进度信息限于有助于理解或决策的新内容。已有实施授权且整个 Change 就绪时，呈现后继续 Apply，无需另行接受整单。
      - name: Key Examples
        body: |-
          #### 有设计文档但没有 Design Summary

          用户提供的设计文档已明确问题、预期结果、约束、范围、方案与验收标准。即使涉及多个子系统，核对依据和现有承诺后也可直接形成 Change，无需重复提问。若设计缺少决定数据归属的关键选择，单说“继续”不能补齐这个决定。

          #### 编写中出现局部问题

          用户要求核实旧入口已不可用，同时保留另一种调用方式。起草时新发现是否保留某个别名需要裁决，暂停依赖该决定的部分，继续其余内容。决定明确后在设计中说明两种入口的条件、预期结果和证据，任务指明目标及验证方向，由 Apply 判断具体测试和旧覆盖的去留。

          #### 局部修订与完整记录

          普通修订只修改一处超时，但另一处未改的示例因此失准，二者一并复核。即使未改动其他承诺，最终校验前仍须核实全部适用记录的最新内容。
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
          三分区差量的 Definition、Guidance、Template 从 semantic-delta 制品的写作指导源文件投影到项目根 `.xirang/references/artifacts/semantic-delta.md`，文件名与 Agent 工作台入口一致，Windows、macOS、Linux 上均可按项目根定位。

          内置参考指导唯一物化于项目根 `.xirang/references/<组>/<名>.md`，源文件为安装包内 `guidance/references/<组>/<名>.md`，两者一一对应；各工具 Skill 目录不保存副本。内置文件按组放在对应子目录，目录名不证明其中每个文件都归 Xirang 管理，文件名不带 `xirang-` 前缀；名称与所在组及职责一致，而不是沿用旧文件名。reference 按执行者当前的工作组织：阶段专属内容按阶段分组，跨阶段内容按动作分组，共 38 份：

          | 组 | 参考指导 |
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

          入口标明文件相对于项目根。Skill、Subagent 制品、参考指导和共享片段以 POSIX 格式引用 `.xirang/references/<组>/<名>.md`。Windows、macOS 与 Linux 上交付相同子目录结构，按项目根和本地路径规则定位同一文件。内容与规范生成源一致，同一完整规则只维护一次。

          同步逐文件覆盖清单内的受管文件，按需创建组子目录，不做目录级删除；清理只作用于显式登记及受管依据可确认的对象，不按名称模式猜测所有权。用户修改的受管文件按源模板重新交付，自定义方法和模板使用独立文件，留在 `.xirang/references/` 顶层或用户自选位置。

          此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名逐一登记在清理清单中。执行 `xirang update` 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。

          完整专项指导覆盖模型导航、语义写作及业务规格、结构分解及方法编写、证据与测试质量、配置修改、Decision Record 机制、Quality 与恢复。Decision Record 机制的指导按动作分为三份：`records/use.md` 承载使用记录（读取、面向用户呈现、记录决定与 Summary 门禁），开始使用记录时以及 Propose、Build 进入时读取；`records/write.md` 承载写入记录（确认即记录、条目写入标准、写入协议），需要写入或修订记录时读取；`records/compile.md` 承载编译记录（Change 记录选择与绑定、写作规则），选择、绑定记录或把记录编入 Change 或 Candidate 时读取。Explore 不读取编译指导。把记录原名复制到 Candidate 的 `records/` 的规则仅 Build 使用，由 `build/review.md` 承载。共享语义写作指导规定当前状态、Declaration/Contract 边界、Section、示例与源意图忠实性；质量协作指导衔接独立取证、委派、评价处置、复审、优化和交付，恢复入口在 Apply。common 承载配置使用核心（context 读取与 hook 作用范围）；写制品才需要的配置规则由 `configuration/use.md` 承载，Agent 编写或修订受工作流管理的文档前读取；用户修改请求按需读取 `configuration/edit.md`。

          `apply/implementation.md` 提供实施、修正、验证与提前局部 Review 的判断依据。`quality/review.md` 承载各类 Review 的委派和委派前自查。`quality/review-findings.md` 承载整轮调查、同因问题处理、复发、修正及复审安排。`quality/optimization.md` 承载优化委派、结果处置和后续判断。Apply 依据当前检出和工作证据判断恢复位置。Optimizer 的角色描述说明委派输入和接续要求；`quality/cli.md` 提供对应命令、输入格式及只读模式。`apply/output.md` 承载实施完成判断、完成指导、报告与交接。各入口按决策需要获取指导，委派步骤不重复各类审查的进入条件。

          `model/expected.md` 统一承载目标语义读取协议：以 `xirang expected <change>` 列出改动对象，按 identity 读取当前问题需要的目标内容，仅需完整改动目标时用 `--all`。协议由使用方触发，与通用模型导航分开交付。

          `implementation/coding.md` 是 Apply、Reviewer 与 Optimizer 共享的 [实施与证据判断指导](element:agent-prompt-guidance) 的唯一交付来源，承载 Verification and Validation（含可信证据与测试质量）和 Code design（含可测试性）。按实施或评价成果及其证据的需要读取。代码设计优先删除、标准库、平台原生能力、已安装依赖和直接表达，保持职责与控制流清晰、改动易局部化、各部分内聚、依赖显式且最小，不强行拆开相互依赖的部分，只为当前实现的具体收益增加结构。

          `experiments/routing.md` 承载 Agent 的实验路由：需要用户实时参与的实验由 Agent 亲自执行，输出无论大小写入文件、只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 与 Apply 在需要实验时读取。

          `configuration/use.md` 承载写制品时的配置规则：proseLanguage 作用于新写或改写的自然语言并保留 canonical tokens、`Key Examples` 与 MODIFIED Section 的原标题；配置与指导不写入制品，除非它们独立描述目标的预期语义；复用已知的全局 context。制品 `.before` 内容由 `artifacts/<id>.md` 中的读取指令取得。

          默认结构分解指导交付为 `.xirang/references/model/decomposition.md`，可通过默认 decomposition 值解析读取，按领域概念、能力或用户目标按项目需要逐层精化结构，区分有语义边界的 Perspective，使用类型化 Relationships 表达跨视角联系，在 Kind 不足时扩展元模型；不限制 C4 或固定层数。用户显式项目方法优先，框架身份、父子精化、同层单一维度、按需精化与确认纪律由共享语义写作/工作流承担。本项目方法保留 semantic-objects/realization 及 realization-process/collaboration-structure 维度，项目专属划分不成为所有项目默认要求。

          `quality/review-after-corrections.md` 与 `quality/review-after-optimization.md` 作为两份独立的公共默认文件交付，未安装工具时同样可用。各项可用项目指定的文件整份替代。两份默认指导的标题分别为 Review after Corrections 和 Review after Optimization，承载修正和保留优化的复审策略，不因一处定制改变另一处。

          Windows、macOS 与 Linux 上，`xirang update` 以项目根为基准，按平台路径规则逐项定位以下显式登记的相对名并清理受管旧指导：`testing/test-quality.md`、`quality/reassessment.md`、`quality/opt-reassessment.md`、`implementation/external-systems.md`、`apply/partial-review.md`、`apply/repeated-failure.md`、`quality/correction-review.md`、`quality/optimization-failure.md`、`quality/recovery.md`、`quality/reach.md`、`quality/open-ended-reach.md`、`quality/seal.md`、`quality/wording-clarification.md`。以受管标记或已登记版本内容核实所有权；未确认归属的同名文件、同目录的用户材料及自定义指导原样保留。

          指导按实际工作需要读取，当前有效可用时复用，换项目、正文丢失或指导变化时重读；common 不预加载全部参考指导。探索或撰写目标项目的功能行为 Contract 前加载业务建模指导，单纯消费契约不触发该指导。

          框架不得交付提交说明模板。提交说明格式来自用户配置的 `git.commitGuide`；Git 隔离方法与归档后交付指导属于内置 Git 扩展，安装在 `.xirang/extensions/git/`，不属于参考指导。`xirang update` 按受管依据删除此前交付的 `apply/isolation-*.md`、`archive/git-handoff.md` 与 `archive/commit-*.md`，保留用户文件。

          调试与代码退役分别按实际任务提供指导，不是连续的必经步骤。两份参考指导由 Apply 和 Reviewer 共用，入口只说明何时读取；常规新功能开发、预期的红灯及常规审查不预读。新功能开发中若出现需要调查的意外故障，转为按需读取调试指导。

          `debugging/diagnosis.md` 指导诊断者检查完整错误、失败输入和相关输出，在编辑前选择能区分候选原因的检查；沿错误数据追到首次违反契约的职责。拟在报错调用方加保护条件、回退或特例时，先核对它是否负责容错；调用方有容错职责可在本地修，上游违约就修上游。单个调用方测试变绿不证明修对位置。偶发故障一次重跑通过只说明本次未复现；尽量保留失败输入、环境或事件时序，证据不足则说明缺口，不规定重试次数。

          `implementation/code-retirement.md` 以 Change Plan 和 Expected Semantic Model 为依据按职责而非整个文件判断去留。目标明确移除的承诺，其专用实现、入口和回退逻辑 随本次 Change 移除；不以迁移未完、未来退出条件或假想消费者保留旧行为。仍承担其他有效承诺的部分保留。内部旧路径无剩余职责且调用证据支持时可在范围内移除。已发布接口在仓库中无调用方，不证明外部无人依赖；当前 Change 已明确授权相应的不兼容变更则按授权执行，无须重复询问，否则先说明影响，由用户决定。读取条件为现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么。旧要求可能仍在差异未显示的位置被陈述：选择新旧要求会导致不同动作的场景，对按旧要求行事或按新要求行事的每个角色或组件，沿其实际入口追踪到它最终加载或运行的全部内容，对齐仍给出旧指令的位置，并验证该场景，而不只验证新路径。核查结论须以决定该场景结果的实际加载或运行内容为依据，未查到的部分作为证据缺口报告。

          移除功能承诺不授权迁移、覆盖或删除已有用户数据。Change 已明确约定数据处置的对象、范围与结果时按约定实现，无须重复询问；未约定就保持数据不动，只有因此无法实现目标时才提出缺口请用户裁决。

          `explore/return.md` 只由 Propose 或 Apply 需要设计探索的触发处直接加载。`propose/revision.md` 定义已有 Change 的修订策略。新装和更新都须从实际入口可达，按显式文件清单同步和清理受管指导，保护非受管文件。

          `cli/use.md` 集中说明 CLI 默认结果供直接阅读，程序处理时可考虑对支持的命令加 `--json`。由 Agent 工作台的公共指导提供按需入口，其他指导按各自任务给出具体调用，不重复维护完整规则。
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
  element:show-command:
    declaration:
      identity: show-command
      kind: capability
      parent: deterministic-operations
      title: Show Command
      definition: Show Command 是活动 Change 的只读展示入口。它支持在允许交互时选择活动 Change，以文本或 JSON 同样呈现编译后的概况、对象级改动列表与 proposal.md 原文，显式 editor 模式交付完整审阅投影；诊断按调用模式交付。它不提供 Element 或 Contract 选择，也不将展示结果作为新的规范来源。
    sections:
      - name: Scope and Non-goals
        body: 顶层 `show` SHALL 只读展示单个活动 Change。它不提供 Element 或 Contract 选择，不写入投影或把展示作为语义来源。
      - name: Business Logic
        body: |-
          指定名称时直接展示。未指定时仅当允许交互且有活动 Change 时列出候选并展示选中项。

          `show` SHALL 编译所选 Change，文本与 JSON 交付同一内容：概况、对象级改动列表与 `proposal.md` 原文。文本首行为 `Change <name> — <title>` 及有效性，随后是与 `xirang expected` 改动索引相同的改动列表，再以分隔行 `--- proposal.md ---` 接 proposal 原文；无标题时不重复输出名称。JSON 的 `data` 为 `{change, title, valid, counts, objects, proposal}`，`counts` 按对象计数（`objects` 与 `ADDED`、`MODIFIED`、`REMOVED`），`objects` 与 `xirang expected` 改动索引同形；缺少 `proposal.md` 时 `proposal` 为 null 并在文本中注明。

          显式 `--editor --json` 返回供编辑器集成使用的完整模型对照、Plan 和有效性，编译诊断进入 `diagnostics`；`--editor` 只与 `--json` 一同使用。
      - name: Edge Cases and Exception Handling
        body: 无活动 Change、名称未知或已归档、非交互却未给名称时 SHALL 退出 1。分别提示无候选、未知项与可用的近似匹配、或提供名称的用法。JSON、非 TTY、`--no-interactive` 或 `XIRANG_INTERACTIVE=0` 不提示选择。编译失败非零退出，交付原因和处理建议，不把局部 entries 当作有效目标。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 交互选择活动 Change

          - 执行 `xirang show` 而不带参数且 stdin 为 TTY
          - 列出活动 Changes 供用户选择，然后展示选中 Change

          #### 无活动 Changes

          - 执行 `xirang show` 而不带参数
          - 不存在活动 Change
          - 显示 "No changes found." 并以 exit code 1 退出

          #### 非交互不发起选择

          - 指定 --json（即使在 TTY）、stdin 不是 TTY 或提供了 `--no-interactive` 或设置了 `XIRANG_INTERACTIVE=0`
          - 执行 `xirang show` 而不带参数
          - 不提示并打印示例提示（`xirang show <change>`）
          - 以 exit code 1 退出

          #### 展示活动 Change

          - 执行 `xirang show <change>` 且 `<change>` 是活动 Change
          - 展示该 Change

          #### 未知或非活动 Change 被拒绝

          - `<change>` 不是活动 Change（不存在或已归档）
          - 打印 `Unknown item '<change>'` 错误
          - 给出最近匹配建议（如有）
          - 以 exit code 1 退出

          #### 文本与 JSON 展示同一内容

          - 用户不带 `--json` 执行 `xirang show <change>`
          - CLI 先输出 Change 名称、标题与有效性，再输出与 `xirang expected <change>` 相同的改动列表，最后以 `--- proposal.md ---` 分隔输出 `proposal.md` 原文
          - 同一 Change 加 `--json` 时，`data` 含同样的概况、对象级 `counts`、`objects` 与 `proposal` 原文

          #### 编译与审阅

          活动 Change 可编译但有警告时，普通 --json 从 data 取得概况、objects 与 proposal，diagnostics 含警告；显式 --editor --json 才交付完整审阅投影，只带 --editor 时非零退出。编译失败非零退出，不提供 objects 或可审阅的有效目标。
  relationship-kind:consumes:
    identity: consumes
    body: ""
  relationship-kind:invokes:
    identity: invokes
    body: ""
  relationship-kind:produces:
    identity: produces
    body: ""
  relationship-kind:validates:
    identity: validates
    body: ""
  "relationship:agent\0invokes\0deterministic-operations":
    source: agent
    kind: invokes
    target: deterministic-operations
  "relationship:archive\0invokes\0deterministic-operations":
    source: archive
    kind: invokes
    target: deterministic-operations
  "relationship:deterministic-operations\0consumes\0change":
    source: deterministic-operations
    kind: consumes
    target: change
  "relationship:deterministic-operations\0consumes\0decision-record":
    source: deterministic-operations
    kind: consumes
    target: decision-record
  "relationship:deterministic-operations\0consumes\0semantic-model":
    source: deterministic-operations
    kind: consumes
    target: semantic-model
  "relationship:deterministic-operations\0produces\0decision-record":
    source: deterministic-operations
    kind: produces
    target: decision-record
  "relationship:deterministic-operations\0validates\0semantic-delta":
    source: deterministic-operations
    kind: validates
    target: semantic-delta
  "relationship:deterministic-operations\0validates\0semantic-model":
    source: deterministic-operations
    kind: validates
    target: semantic-model
  "relationship:explore\0invokes\0deterministic-operations":
    source: explore
    kind: invokes
    target: deterministic-operations
  "relationship:post-propose-validation\0invokes\0deterministic-operations":
    source: post-propose-validation
    kind: invokes
    target: deterministic-operations
  "relationship:propose\0invokes\0deterministic-operations":
    source: propose
    kind: invokes
    target: deterministic-operations
  "relationship:snack\0invokes\0deterministic-operations":
    source: snack
    kind: invokes
    target: deterministic-operations
reached:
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
  element:agents:
    identity: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 21cf98a292e9401545813f9dce5eb1fb63e96c9701376b931f0bd7ed326b78d6
    definition: b3388ae31590f10af4fa03a934c986a5899cf38fad972c74afb8b251e7ed2ad3
    sections: 9a90019b985b3bcb84cf50d18f895905d0bbf2c3a0f672c0a9b4f602ee0924a6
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
  element:review:
    identity: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 552e425de43e12fc97c2b0ca14848411831b4f0018b5f3b3437403c4e4172ef2
    definition: 62a7df17011e2f64cda83e27242a6393ff93e5b4841e6bc8036547638ecf604e
    sections: cb9bd4bb5a3c773e8a628373ceb85023ccf26fce20a850d34cd8f01600c9306f
  element:reviewer:
    identity: 02b93b284a355f07b100886c95994a31e0fe6600d5efcc80d96d4e74ffdba0a5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 826edb2d7c180c14c55e02322d3bb6c56e81a183abd0fbe5304575b07c0d7a4b
    title: 290ed313c738b007c0a615cd7e8c109dafb5a24a2a4da15eaf39ea8d2c2e761c
    definition: 96c2ea9f89cc6a09e7700171070138d081e7c1afdfae40f6e96feaea9256b1f3
    sections: d8d29c25028af76bb517e6007aba61c5e62685428b1392b33801430e8b13412c
  element:reviewer-protocol:
    identity: 11d94b3f45bddd6c8edb39971e51c4d7e9aa2ee5f512816d1f30b60cdb32544e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    title: 2ba1190a120287733ff42ecc9dc5b276eec0f559394c08c4a8d15a00225a420d
    definition: db89ed667c87bfce50f1ddc1b7a260e233e569d05ec0c6f4e843a3aa5cb5301b
    sections: 41769214991453149f6167098afc8551f1c636b598fe7996d08aff7b79759834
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
  relationship-kind:extends:
    identity: aadc5e04ec0e928d8a48193536aa1f90fd8502d49ffed06eac2f13f8e013a510
    body: df61beecbf6198400469022404d1b509c9431e0f8e5b08bebdf75d7573e62ed7
  relationship-kind:precedes:
    identity: c86196a0d5ffa587fa181c82838d980e9096d8411006e2edc196d2f29b49a951
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:responsible-for:
    identity: 780fce9f3468a6690b24d46cfdeec228be02457ff8358b137d843e1ea0709a8f
    body: fdafed1b243be9f2e3b49e17ececea176de1e3730f5a342e7e9de7c4f2a812df
  "relationship:apply\0consumes\0change-plan": {}
  "relationship:apply\0consumes\0semantic-delta": {}
  "relationship:apply\0precedes\0review": {}
  "relationship:apply-role\0responsible-for\0apply": {}
  "relationship:archive\0consumes\0agent-exchange": {}
  "relationship:archive\0consumes\0semantic-delta": {}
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
  "relationship:explore\0invokes\0decision-record-mechanism": {}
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
  "relationship:project-build-role\0responsible-for\0semantic-model-build": {}
  "relationship:propose\0consumes\0decision-record": {}
  "relationship:propose\0invokes\0decision-record-mechanism": {}
  "relationship:propose\0precedes\0apply": {}
  "relationship:propose-role\0responsible-for\0propose": {}
  "relationship:quality\0validates\0change-implementation": {}
  "relationship:quality-cli-gate\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0change": {}
  "relationship:review\0precedes\0optimization": {}
  "relationship:review\0validates\0change-implementation": {}
  "relationship:reviewer\0responsible-for\0review": {}
  "relationship:semantic-delta\0constrains\0apply": {}
  "relationship:semantic-model-build\0consumes\0decision-record": {}
  "relationship:semantic-model-build\0invokes\0decision-record-mechanism": {}
  "relationship:semantic-model-build\0produces\0semantic-model": {}
  "relationship:snack\0precedes\0quality": {}
  "relationship:snack-role\0responsible-for\0snack": {}
  "relationship:user\0constrains\0agent": {}
  "relationship:validation-commands\0consumes\0decision-record": {}
  "relationship:workspace-init\0produces\0agent-exchange": {}
-->
