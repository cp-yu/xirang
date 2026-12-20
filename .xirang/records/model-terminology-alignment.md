---
change: model-terminology-alignment
entity: confirmed-design-record
semanticModelFingerprint: fb83cf6149bb7b4e4818d050d575a8068436eafec0b1ce8f0f4613c430572408
---
schemaVersion: 4
context: change
relatedIdentities: []
entries:
  - identity: retire-definition-document
    nature: normative
    decision: accepted
    content: |
      用户确认在本次 Change 删除仓库根目录的 `xirang-definition.md`。用户原话：「xirangdefinition 这个文档可以删除了，实际上这是一个历史文档，已经完成历史使命了」。该文件不再承担当前项目概念的权威定义职责。
  - identity: definition-retirement-references
    nature: normative
    decision: accepted
    content: |
      由 Agent 据用户对历史文档的定位推导，已说明且用户未提出异议：旧文不作为待迁移的有效需求清单。概念定义以 Semantic Model 为准，`docs/glossary.md` 负责规范用词。同步清理该术语表及 `scripts/audit-active-command-references.mjs` 对旧文的现行依赖，历史归档与调研记录保留原貌。按用户后续同意的删除决定，`xirang-contract.md` 对旧文的引用随文档一并移除。
  - identity: archive-stage-identity
    nature: normative
    decision: accepted
    content: |
      用户选 A：将归档阶段 Change Closure 的标题与标识一并改为 Archive、`archive`，和 `explore`、`propose`、`snack`、`apply` 一样以阶段名为标识。同步迁移两个子 Element 的父标识、七条 Relationship 的端点及相关正文，不保留 `change-closure` 旧标识。归档阶段、Agent 角色与 CLI 能力职责不同，保留 `archive-role`、`change-archive` 各自的标识、标题与职责。仅改名和更新引用，归档行为不变。
  - identity: capability-kind
    nature: normative
    decision: accepted
    content: |
      用户选 A：将息壤自身 Metamodel 的 Element Kind `capability-specification` 改名为 `capability`。Kind 表达 Element 是一种能力，而非规格文档的形式。保留能力与普通 Element 的语义区别、能力实例必须具有 Contract 的约束及现有能力承诺。删除该 Kind 上已退役的 `contractFormat: business-specification`，同步现有 40 个实例的 `kind` 与相关引用。Kind 改名本身不改变实例标识、职责或层级。另经用户确认的两项能力标识改名（Subagent Generation、Decision Record Operations）及 Archive 子节点的父标识更新仍按各自决定执行。本次不将能力并入普通 `element`，也不保留 `-specification` 后缀。
  - identity: retire-contract-document
    nature: normative
    decision: accepted
    content: |
      用户同意在本次 Change 一并删除根目录 `xirang-contract.md`。该历史文档仍把 Requirements、Scenario、summary 和旧 Delta 分节等写作现行规范，和 Semantic Model、现行写作指导重复且矛盾。清理 `README.md`、`docs/xirang-integration.md` 等现行入口的相关引用，不另建平行规范。核对独有内容，不把旧规定自动转成当前需求。
  - identity: keep-agent-and-agents
    nature: normative
    decision: accepted
    content: |
      用户明确保留 `Agents` 和 `Agent`。推进 Realization 的执行者仍称 Agent，现有 `agent` Element 不改名为 `main-agent`。
  - identity: subagent-terminology
    nature: normative
    decision: accepted
    content: |
      用户确认以委派关系区分参与者，取代原术语表用 Agent 泛指、以 main Agent 特指编排方、以 Internal Agent 表示内部归属的约定。Agents 统称参与 Realization 的 Agent 与 Subagents。Agent 是与用户交互、负责推进 Realization 的执行者，不另设 main Agent（主 Agent）这一专门术语。Subagent 是由 Agent 委派、在独立上下文中完成特定任务并返回结果的执行者，复数为 Subagents。`Internal Agents` 改名为 `Subagents`，标识从 `internal-agents` 改为 `subagents`。例如，Agent 在 Apply 阶段委派 Reviewer，Reviewer 作为 Subagent 独立完成审查并向 Agent 返回结果。更新术语表和对应的定义与引用，不改变角色权限或委派行为。
  - identity: subagent-generation-name
    nature: normative
    decision: accepted
    content: |
      用户同意一并去掉 Subagent 生成能力名称中无额外区分作用的 internal。`internal-subagent-generation` 改为 `subagent-generation`，标题从 Internal Subagent Generation 改为 Subagent Generation；本次将 `src/core/shared/subagent-generation.ts` 中的 `getInternalSubagentTemplates()` 同步改为 `getSubagentTemplates()` 并更新引用。能力仍负责为 Reviewer、Optimizer、Experimenter 生成工具原生制品，不改变登记范围、生成行为或权限。
  - identity: delegated-responsibility
    nature: normative
    decision: accepted
    content: |
      用户确认 `guidance/fragments.md` 的 `delegated-responsibility` 共享片段使用以下主体措辞：
      You are a Subagent working on a task delegated by the Agent. Judge by the overall objective and investigate whatever the assignment needs, but act only within the assigned role and scope. Report a worthwhile finding outside them to the Agent and continue the work it does not affect.
      Reviewer、Optimizer、Experimenter 在独立上下文中未必能读到项目术语表。由共享片段明确一次 Subagent 与委派方 Agent 的关系，三者后文直接用 Agent 指代委派方，不重复解释。保留按整体目标调查、在角色和范围内行动、将值得处理的范围外发现交回并继续不受影响工作的要求。
  - identity: terminology-scope
    nature: normative
    decision: accepted
    content: |
      用户选 A，明确「本次完成所有的统一」。本次对已讨论的概念一次性统一相关 Element 的标题、Definition、Contract、相关引用和其他现行使用处，不将同一概念的正文修订留给 T10。除已确认的各项改名外，包括：指 Semantic Delta Entry 应用方式的“修改语”统一为 operation（操作类型）；指 identity 的“稳定身份”等写法改用标识；表示阶段角色的“工作身份”“执行身份”改用 Agent role；“Change 雏形”改为 Change 草案；“工作面”“Agent 工作面”指所生成的 Agent workbench 时改为 Agent 工作台；Decision Recording 改为 Decision Record 机制，区别于所维护的记录。逐处按含义处理，不作子串替换。更新术语表中的现状差异；无关的规范性措辞、句式、格式、中英混排等全面正文修订仍属 T10。
  - identity: decision-record-names
    nature: normative
    decision: accepted
    content: |
      用户选 A，确认在模型、代码和持久化格式中全部统一 Decision Record，名称区分机制、制品和 CLI 能力。`design-record` 改为 `decision-record-mechanism`（Decision Record 机制），`confirmed-design-record` 改为 `decision-record`（Decision Record），`design-record-operations` 改为 `decision-record-operations`（Decision Record Operations），更新层级、关系与引用，统一代码中的 `DesignRecord` 等命名。一份记录可同时包含 pending、accepted 和 excluded 条目，不能由 confirmed 暗示全部已确认。
      文件 frontmatter 的 `entity: confirmed-design-record` 一次性切换为 `entity: decision-record`。用户在摘要审阅时明确「相关的迁移并不做支持，本仓库中的迁移仅迁移运行中的内容。确保相关的报错可以指到到对应的正确模板即可。」以此取代先前的外部项目迁移安排。产品只接受现行格式，不提供兼容读取、自动转换、专用迁移工具或对外迁移指南。格式错误保留原件，指向对应的现行模板。仅在本仓库落实本次改名时更新运行中仍在使用的内容，按实施时实际状态确定范围；不批量改写历史。
  - identity: acceptance-criteria
    nature: normative
    decision: accepted
    content: |
      用户确认本次 Change 的八条验收标准，其中第 4、6 条按用户审阅摘要时的裁决修订：
      1. 删除 `xirang-definition.md`、`xirang-contract.md`，现行文档和工具不再依赖它们。
      2. 完成所有已确认的 Element、Kind 和 Relationship 迁移，完整目标模型校验通过，无悬空引用。
      3. 所有已确认术语在模型、代码、CLI、提示词及文档中统一，不保留旧名称的兼容别名。
      4. 仅更新本仓库运行中使用的活动 Decision Record，除 `entity` 外原有内容保持不变，既有历史差异不得因迁移而被掩盖或自动接受。
      5. 已归档 Change、Decision Record、Build history 和历史调研资料保持原貌。
      6. 不提供迁移支持。相关格式报错须给出能定位到对应现行模板的路径；旧格式记录不得作为当前格式读取或自动改写。完整记录的错误指向包含 `entity: decision-record` 的 `record.md`，创建和更新输入的格式错误分别指向 `record-create.yaml` 和 `record-update.yaml`。现有 Candidate 的来源与审阅保护规则不变。
      7. Agent 与 Subagent 的职责、权限、委派行为保持不变，生成制品与源指导一致。
      8. 构建、Lint、全量回归及生成幂等性验证通过，更新术语表中的差异清单。
      T10、T11 仍负责与本次概念统一无关的存量措辞、句式、格式及表达质量问题。
  - identity: migration-baseline
    nature: informative
    decision: accepted
    content: |
      迁移方案的讨论依据：确认时本仓库共有 7 份活动记录，格式和结构均合法，5 份已有相关历史差异，另 1 份仅有非直接相关变化，本次记录无差异；无活动 Candidate。这些是讨论时的实测情况，不是实施时可依赖的固定清单。 `record list` 与 Change 绑定发现均会读取活动目录，包括未绑定记录。已有通用格式修复能力不构成产品迁移支持。
structure:
  elements:
    - identity: change-closure
      removed: true
    - identity: archive
      kind: element
      parent: change-realization
      title: Archive
    - identity: change-archive
      kind: capability
      parent: archive
    - identity: change-sync
      kind: capability
      parent: archive
    - identity: agent-exchange
      kind: capability
    - identity: extension-mechanism
      kind: capability
    - identity: git-adapter
      kind: capability
    - identity: completion-command
      kind: capability
    - identity: config-command
      kind: capability
    - identity: arch-impact
      kind: capability
    - identity: arch-outline
      kind: capability
    - identity: arch-plan-remove
      kind: capability
    - identity: arch-query
      kind: capability
    - identity: arch-search
      kind: capability
    - identity: arch-validate
      kind: capability
    - identity: artifact-workflow-commands
      kind: capability
    - identity: assignment-commands
      kind: capability
    - identity: candidate-commands
      kind: capability
    - identity: design-record-operations
      removed: true
    - identity: expected-command
      kind: capability
    - identity: list-command
      kind: capability
    - identity: quality-aware-instructions
      kind: capability
    - identity: show-command
      kind: capability
    - identity: status-command
      kind: capability
    - identity: validation-commands
      kind: capability
    - identity: project-tooling-configuration
      kind: capability
    - identity: tool-invocation-references
      kind: capability
    - identity: agent-workbench-projection
      kind: capability
    - identity: internal-subagent-generation
      removed: true
    - identity: references-home
      kind: capability
    - identity: skill-generation
      kind: capability
    - identity: project-config-management
      kind: capability
    - identity: global-config
      kind: capability
    - identity: project-config-loading
      kind: capability
    - identity: workspace-init-update
      kind: capability
    - identity: workspace-init
      kind: capability
    - identity: workspace-update
      kind: capability
    - identity: neovim
      kind: capability
    - identity: apply-quality-integration
      kind: capability
    - identity: quality-cli-gate
      kind: capability
    - identity: quality-writeback
      kind: capability
    - identity: delivery-validation
      kind: capability
    - identity: agents
      title: Agents
    - identity: agent
      title: Agent
    - identity: internal-agents
      removed: true
    - identity: subagents
      kind: element
      parent: agents
      title: Subagents
    - identity: experimenter
      parent: subagents
    - identity: reviewer
      parent: subagents
    - identity: optimizer
      parent: subagents
    - identity: subagent-self-read
      parent: subagents
    - identity: subagent-generation
      kind: capability
      parent: agent-workbench-projection
      title: Subagent Generation
    - identity: design-record
      removed: true
    - identity: confirmed-design-record
      removed: true
    - identity: decision-record-mechanism
      kind: element
      parent: collaboration-structure
      title: Decision Record 机制
    - identity: decision-record
      kind: element
      parent: decision-record-mechanism
      title: Decision Record
    - identity: decision-record-operations
      kind: capability
      parent: deterministic-operations
      title: Decision Record Operations
  relationships:
    - source: change-closure
      kind: consumes
      target: agent-exchange
      removed: true
    - source: archive
      kind: consumes
      target: agent-exchange
    - source: change-closure
      kind: consumes
      target: semantic-delta
      removed: true
    - source: archive
      kind: consumes
      target: semantic-delta
    - source: git-adapter
      kind: extends
      target: change-closure
      removed: true
    - source: git-adapter
      kind: extends
      target: archive
    - source: change-closure
      kind: invokes
      target: deterministic-operations
      removed: true
    - source: archive
      kind: invokes
      target: deterministic-operations
    - source: change-implementation
      kind: precedes
      target: change-closure
      removed: true
    - source: change-implementation
      kind: precedes
      target: archive
    - source: change-closure
      kind: produces
      target: semantic-model
      removed: true
    - source: archive
      kind: produces
      target: semantic-model
    - source: archive-role
      kind: responsible-for
      target: change-closure
      removed: true
    - source: archive-role
      kind: responsible-for
      target: archive
    - source: design-exploration
      kind: consumes
      target: confirmed-design-record
      removed: true
    - source: design-exploration
      kind: consumes
      target: decision-record
    - source: deterministic-operations
      kind: consumes
      target: confirmed-design-record
      removed: true
    - source: deterministic-operations
      kind: consumes
      target: decision-record
    - source: propose
      kind: consumes
      target: confirmed-design-record
      removed: true
    - source: propose
      kind: consumes
      target: decision-record
    - source: semantic-model-build
      kind: consumes
      target: confirmed-design-record
      removed: true
    - source: semantic-model-build
      kind: consumes
      target: decision-record
    - source: validation-commands
      kind: consumes
      target: confirmed-design-record
      removed: true
    - source: validation-commands
      kind: consumes
      target: decision-record
    - source: explore
      kind: invokes
      target: design-record
      removed: true
    - source: explore
      kind: invokes
      target: decision-record-mechanism
    - source: propose
      kind: invokes
      target: design-record
      removed: true
    - source: propose
      kind: invokes
      target: decision-record-mechanism
    - source: semantic-model-build
      kind: invokes
      target: design-record
      removed: true
    - source: semantic-model-build
      kind: invokes
      target: decision-record-mechanism
    - source: design-record
      kind: produces
      target: confirmed-design-record
      removed: true
    - source: decision-record-mechanism
      kind: produces
      target: decision-record
    - source: deterministic-operations
      kind: produces
      target: confirmed-design-record
      removed: true
    - source: deterministic-operations
      kind: produces
      target: decision-record
  elementKinds:
    - identity: capability-specification
      removed: true
    - identity: capability
      contract: required
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects:
  element-kind:capability-specification:
    identity: capability-specification
    contract: required
    body: |-
      `capability-specification` SHALL 标识具有明确职责边界、处理机制、适用的边界与异常行为和可观察结果的能力规格。每个实例 SHALL 在自身层级完整表达这些承诺，按值得独立维护的机制组织 Contract。

      父能力在自身抽象层级可独立判断，子能力进一步精化。层级由语义精化关系决定，不按实现文件或固定深度划分。概念定义、工作身份和规范指导不因具有 Contract 而适用此 Kind。
  element-kind:element:
    identity: element
    contract: optional
    body: "`element` 标识 Semantic Model 中承载规范性语义的普通 Element。层级位置与细化关系由 parent/children 决定，不因 Element Kind 受限；任何 Element 都可以在任意抽象层级出现。"
  element-kind:perspective:
    identity: perspective
    contract: optional
    body: "`perspective` 标识从一个独立分解角度组织 descendants 的 Element。Perspective 本身表达该分解角度的概念边界，children 构成该角度下的抽象或进一步 Perspectives；它不以颜色、形状或布局定义语义。Perspective 的层级位置与其 children 的 Element Kind 不受 Metamodel 白名单限制，由抽象与细化关系决定。"
  element:agent:
    declaration:
      identity: agent
      kind: element
      parent: agents
      title: Agent
      definition: Agent 是与用户交互、并端到端编排 Realization 的默认执行身份。它可写入项目与 Change 制品，消费 CLI 的查询与投影，在需要时委托 Internal Agents；不得替代用户作出需明确授权的决策，也不得自行重做 CLI 已提供的确定性操作。
    sections:
      - name: 按需委托 Internal Agents
        body: 主 Agent SHALL 按角色和任务委派，在约束范围内提供所需背景，接收反馈并判断归属和后续行动。请另一位 Agent 接续委派时，主动说明已做到哪里、接下来如何推进。独立评价交给 Reviewer，可选的只读检查或行为保持改进交给 Optimizer。需要反复尝试或将产生大量输出的实验交给 Experimenter，只取回结论及证据路径；需要用户实时参与时由主 Agent 自行执行，输出无论大小均写入文件，只读取和报告所需摘要。
      - name: 不替代用户授权
        body: |-
          Agent SHALL NOT 替代用户作出需要明确授权的决策。让用户参与前，Agent SHALL 按 common 的决策分级处理每个待决事项：改变用户已确认意图、或推导与查证都无法确定的事项由用户裁决；能明确推导的默认值由 Agent 自定并附依据呈现，不记为用户确认；事实先查证，包括决定依赖现有内容时它为何被引入、该理由是否仍成立。各类判定标准与问法只由 common 维护。

          设计修改 SHALL 先获用户批准，普通修订同样适用。Agent 可在当前阶段直接呈现已明确的读法与后果，请用户裁决。用户已对呈现的读法作出选择时，该选择即授权相应修改，不重复询问。尚需探索方案、可行性或影响时，由 Explore 承担。问题大小不决定该职责。

          Agent SHALL 以原则判断哪些动作须先取得用户的明确同意：把工作推进到用户授权范围之外，或执行任何模式的归档、提升 Candidate，或在当前工作内无法撤回、影响超出当前工作（替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent）。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有的确认仍然保留：进入 Apply 即落实至实施完成总结，Apply 中的设计改动仍须用户确认；进入 Build 可编写并校验 Candidate，提升前仍须用户确认 review digest；用户进入 Archive 即授权正常交付，仍须就尚未获知情批准的交付缺口取得确认；仅用户明确要求时放弃。Agent 自行加载阶段 skill（如按描述匹配自动加载或只为查看规则）不改变当前阶段，也不扩大用户授权。只为动作做准备、使其可行或提出它——确认设计、完成上一步、呈现选项——不构成授权。

          本保证按上述可判别条件承诺 Agent 的判断依据；不承诺任意模型对任意自然语言措辞必然正确区分，行为评估只证明所测模型与场景下的表现。
      - name: 按用户意图修改项目配置
        body: |-
          Agent SHALL 将用户明确提出的长期配置要求或上下文明确的配置修改写入当前项目对应配置项，不重复请求同一内容的保存授权；仅本次要求不得升级为长期设置，范围不明时先澄清。模型自行提出或推断的习惯未经用户确认不得持久化。

          修改前 SHALL 按 common 入口读取项目根 reference `.xirang/references/configuration/edit.md`，先查字段定义与说明，优先更新已有项，不另存同义个人偏好。没有对应能力时说明限制，不造无效键。修改 SHALL 定位生效文件并保留无关用户值、注释及排版，不把格式错误当作修改意图的授权；配置修改须符合当前角色授权，Reviewer 保持只读。

          修改后 SHALL 重新读取适用有效配置并核对，完成必要配置校验，简短报告字段、前后值、影响操作与生效时机；不必展示整份 check。用户可直接编辑，也可委托 Agent 处理缺失文件或按需取得当前项目配置模板并修复损坏的原文件，并在修复后运行 `xirang config check`。CLI 不承担恢复；不为修复另设命令、文档或工作流程。context 读取出错不得被冒充为成功，也不得成为无法获取诊断/编辑指导的循环门禁。无文件监听或自动 session 刷新。

          - 在 Definition 加载深度配置语境中，“以后默认展开三层”：更新 definitionDepth 为 3；“这次展开三层”：仅本次读取；“改成三层”且正在讨论配置：更新对应字段。此处“展开”不表示裁剪树。
          - 已有隔离配置项时，用户提出默认 worktree：更新 git.isolation，不另写同义个人偏好。

          遇到 CLI 报告的项目配置错误或相应警告，Agent SHALL 主动说明问题并直接询问用户如何处理，除非用户已有适用决定。不得等用户自行发现或自行迁移；只在角色与授权范围内按决定处理，并复检实际结果。
      - name: 按阶段计划推进并告知阶段转变
        body: |-
          同一个 Change 的阶段顺序为 Explore → Propose → Apply → Archive。用户明确请求某阶段，授权范围即截至该阶段，包含为完成该项工作所需的前序阶段。Agent SHALL 在范围内按需往返，只在超出范围前取得显式授权。即使尚未创建制品，授权也只针对正在形成的这个 Change。用户可随时收窄或撤回授权。此顺序不涵盖 Build、Snack。

          点名多个阶段时依序执行。已授权 Apply 时，Propose 交付就绪的 Change、披露自行补充的内容及其依据和位置、警告、证据缺口和适用性判断后即继续，不另行等待整单接受。各阶段保留自己的准备、确认、校验和操作权限。每次转入当前阶段时随下一步工作告知，不单独等待批准。Apply 内的方案实验仍在 Apply 内，同样随行动告知。

          Agent SHALL 把已授权工作推进到范围终点，包括完成用户在范围内要求的调整后继续。恢复工作或情况变化时，依据整体目标和当前证据决定哪些工作复用、修订或重做。只在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent 或完成授权范围的输出时结束回合。
      - name: 大输出写入文件
        body: 预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），Agent SHALL 先将输出写入文件，再只读取所需部分（如失败项、汇总统计或相关片段），不把完整输出读入上下文。该规则由 common 公共基础声明：主 Agent 经 common 取得，Reviewer 与 Optimizer 经其制品内联的公共基础取得；Experimenter 不加载公共基础，由其角色内容直接规定同一规则。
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

          用户须在 Chrome 中配置自动填充、观察窗口是否弹到屏幕，或告知何时先点登录按钮。主 Agent 自行执行实验，输出写入文件，只读并报告摘要。

          #### 修订后继续已有工作

          G1 的查询条件未变，G2 改了导出字段，G3 依赖这个字段。原有证据仍能证明 G1 时沿用其结果；修订 G2 的实现，重新验证受影响的导出及 G3 的读取。由另一位 Agent 接手时，主 Agent 说明已核实的进展、尚缺的验证和继续工作的范围。

          #### 评价与处置的责任

          主 Agent 收到一份建议交付的整体评价，但另一份已请求的早审仍在进行。主 Agent 不宣布完成；晚到意见指出已改动过的导出路径时，对照当前提交核实后再决定如何处置。

          #### 项目配置尚无处置决定

          加载发现非法 `configVersion: 3`，用户未决定时，Agent 说明问题并询问，不直接删除。用户已指定清理当前仓库该键则按权限处理并复检，不重复询问，也不扩及其他项目。
      - name: 按授权修复表达
        body: Agent SHALL 在当前阶段与写入权限内，依据诊断按需读取原文及上下文，自主判断是否取得现行模板，选择修复方法，保留原意并重新校验。经 stdin 提交时由调用者保留输入。无法可靠还原的用户意图、决定或历史依据不得猜测或以模板默认值替代；保留原件，指出具体缺口，请用户补充或裁定后再继续。对已有修复授权且原意明确的制品格式问题，不逐项请用户指定改法；项目配置问题先核对用户对该问题的处理决定。受管对象只能通过对应受控入口，错误提示不扩大授权。
      - name: 授权内的行动与确定性操作
        body: Agent SHALL 依据整体目标调查当前阶段履职所需的事实和关联影响，在该阶段职责与授权内修改项目及相应制品。需要可复现的查询、校验或状态转换时，使用 CLI 已提供的操作和投影，不自行重做。职责外有价值的问题交给相应阶段，需用户决定时按决策分级处理。暂停受正确性、可行性或授权问题影响的工作，继续不受影响的工作。
      - name: 质量编排与完成判断
        body: |-
          主 Agent SHALL 确定受审范围，在委派前核实受审工作已提交并运行所需测试，确认通过。通过 CLI 创建委派，收齐并核实请求的独立意见，按原委派分别导入；不能以自评或优化者的验证代替必要的独立评价。按改进目标分组时，先处置各组发现，完成修正和必要复审，再委派对当前提交的独立整体评价。委派失效或没有取得必要评价时核实原因、安排补救，不据此认定实现有误。根据当前目标、实际代码及证据调查整轮发现，按实际影响解决偏差并决定复审；提交先后、祖先关系或意见写入次序均不证明问题已解决。

          主 Agent 在整体评价处理后按收益、成本、风险及进展决定是否优化、委托范围与后续投入。Optimizer 自行提交保留的独立改进。主 Agent 负责导入实际交付或记录确未执行的原因，安排已有缺陷与优化回归的处理，按累计影响和相应项目指导分别决定修正与优化后的独立复审。中断后更换写入者须先确认原写入者停止，无法确认归属和可靠接续时保护现场。

          主 Agent 负责最终验证范围及证据适用性，代码变化后重新判断受影响的验证。各项改进及共同效果有可信依据、约定的实施要求和适用模型承诺已满足、实施目标与修正均完成或经用户明确跳过、取得独立整体评价或用户明确要求跳过、已请求的评价全部返回且发现得到解决、必要验证通过且证据仍适用时，方可判断实施完成。遵循完成指导并按实际结果报告，交付归档还须用户授权。
  element:agent-exchange:
    declaration:
      identity: agent-exchange
      kind: capability-specification
      parent: collaboration-structure
      title: Agent Exchange
      definition: Agent Exchange 是原始项目工作区内按 Change 隔离的本地协作空间。它独立于使用资料的角色和具体命令，承载交接文件、工作资料及其本地归档，生命周期跨越实施与审查检出。正式质量历史由 Change 的 Quality 记录承载。
    sections:
      - name: Scope and Non-goals
        body: Agent Exchange SHALL 保存同一 Change 的本地资料，提供可定位的委派、交付和归档位置。参与者按授权使用资料，正式意见以成功导入的 Quality 记录为准。
      - name: Business Logic
        body: |-
          **共享空间**

          setup 在发起 Change 的原始项目根建立 `.xirang/exchange/`，其内容包括本地历史均排除在 Git 跟踪之外。源工作区、实施检出与独立审查检出 SHALL 访问同一份 `<change>/` 资料。移除工作树后资料仍留在原始工作区。Agent 可按需组织实验材料、验证证据、日志与大型输出，供其他 Agent 或后续会话取用。

          **身份与升级**

          每个新 Change SHALL 有稳定 UUID，保存在 Change 根的 `.change-instance-id`；其 Exchange 在 `.owner/<UUID>` 建立对应 owner。identity 文件随 Change 正常提交，不属于形成制品。CLI 创建、发布、读取、导入与归档时 SHALL 核对适用的 Change identity、Context identity 与 Exchange owner。提前局部 Review 使用独立 detached checkout 时，受审 Change 与实施 Change 必须具有 Context 和 owner 中相同的 UUID；提交可不同，identity 不可不同。对于升级前已经存在且缺少 identity 的活动 Change，`quality baseline` SHALL 先校验现存 Quality 记录，再定位并验证 Exchange 所属项目根；若当前 checkout 是尚未写入 Change 隔离记录的 linked worktree，调用者 SHALL 传入绝对 `--exchange-root <project-root>`。该路径必须是同一 Git repository 的 checkout 根；隔离记录已存在时，显式路径还必须与记录一致。只有当 Exchange 不存在、为空或只含可识别的空正式归档回执标记，且原始根与实施 checkout 的归档历史均可确定时，才能生成 UUID 并建立 owner。任一根的历史未决、回执标记内含有资料、身份依据缺失/无效/冲突或存在其他无法归属的本地资料时，操作 SHALL 在认领前报错并保留原件。此恢复保证限于 CLI 可定位的原始根、实施 checkout、受审 checkout、Context 与 owner；不得从任意组合的用户独立备份、恢复或编辑中推断归属。随后应随 Change 提交 identity 文件，再创建委派。

          已由匹配 UUID owner 识别的 Exchange 不依赖之后出现的旧同名归档历史来读取、委派或执行本地归档。正式归档操作仍 SHALL 检查本次归档所适用的 pending history；无 owner 的旧 Exchange 仍须以正式回执安全识别，且只有空的可识别回执目录可作为标记，历史不确定时保留资料并报错。

          **委派与恢复**

          Review 与 OPT 在每个 Change 共用正整数 `assignmentId`。CLI 在 `<change>/<assignmentId>/` 发布 `context.json`，受托者在同目录交付 `opinion.json`。一次委派占一个编号。同一 Reviewer 续审新的提交或多位 Reviewer 审查同一提交，各用独立编号。编号只关联委派、交付和正式意见，不能推出轮次、先后或覆盖。Experimenter 可存放工作资料，自主组织目录。

          分配时，CLI SHALL 取当前 Change 现存数字委派目录与实施检出正式 Quality 历史可识别的最大编号加一，两处均无编号时从 1 开始。独占创建目录，同号竞争失败者重读并重试。中断或取消可留空号，保留现存目录至收束。可恢复的编号只取自这两处。

          **收束**

          交付或放弃的正式归档成功后，在同一次调用中，CLI SHALL 按正式归档确定的日期和 Change 名，将本次资料在原始工作区内移至 `.xirang/exchange/archive/YYYY-MM-DD-<change>/`。即使正式归档发生在实施 worktree，也在 Git 合并和工作树移除之前独立处理。仅处理本次新归档的资料，保留历史原件。

          归档结束时统计 Exchange 本地归档总量和本次 Change 的本地资料量。只计普通文件的字节，统计不跟随符号链接。总量超过 2 GB（2 × 1024³ 字节）、本次超过 50 MB（50 × 1024² 字节）分别提醒，等于阈值不触发。每项给出实际大小、阈值、目录及处理建议，文本和 JSON 调用均可取得，Agent 向用户转达。容量提醒只提供处理建议，保留原资料。

          受管路径 SHALL 以平台路径组件定位，在 Windows、macOS、Linux 上核实同一原始根、所属 Change 和委派目录。工作资料不得覆盖受管交接文件或写出本地空间。
      - name: Edge Cases and Exception Handling
        body: |-
          上下文未写完的目录保留占号，缺失或无效的上下文不能用于新交付或导入。交付后导入前中断，可按委派找回文件并重试。资料丢失时已导入的意见仍有效，无法恢复的未交付工作重新委派。识别正式回执名称的目录若非空，仍属于未归属本地资料，不因名称可匹配就成为安全 marker。

          正式归档未成功时，Exchange 保持活动。缺少本次资料不影响归档，累计容量仍按实际归档目录统计。目标已有内容、原始根无法确定或移动失败时，CLI SHALL 保留原件并警告，不覆盖已有归档、不回滚正式归档、不阻塞后续操作。移动未成功时，本次容量以可确认归属的原件为准。统计失败只警告，仍报告另一项可确定的超限结果。保留的旧资料不得被同名新 Change 读取为本次委派或随其归档。仅查询既有归档不重试历史移动。
      - name: Key Examples
        body: |-
          以下场景 SHALL 验证资料归属、委派恢复和本地留档结果。

          #### 原始工作区与两个检出

          Windows 项目根为 `C:\repo`，实施检出为 `C:\work\impl`，提前审查检出为 `C:\work\review`。同一 Change `demo` 的 1 号委派在 `C:\repo\.xirang\exchange\demo\1` 交接，移除审查检出仍能读到交付。实施检出交付成功时，原始工作区尚无对应正式归档，本地资料仍按该次日期归档。POSIX 上用 `/repo`、`/work/impl` 和 `/work/review` 得到相同结果。

          #### 升级前的活动 Change

          已有活动 Change `demo` 没有 `.change-instance-id` 且尚无 Exchange 资料。执行 `quality baseline` 后，CLI 为 Change 创建 UUID：identity 文件写在当前 Change 目录，对应 Exchange owner 写在所属项目根；若在未写入隔离记录的 linked worktree 中执行，调用者传入 `--exchange-root /repo`，owner 建在经验证的 `/repo` checkout。隔离记录存在时，CLI 从记录定位原始根，并拒绝与其不一致的显式路径。提交 identity 文件后可正常创建委派。若该 Exchange 已有未归属的 `evidence.md`，同一命令失败，identity 不保留，原文件字节不变。若现存 `.quality.json` 格式不受支持，命令在身份初始化前失败且不改动相关文件。

          #### Worktree 中升级 legacy Change

          原始工作区为 `/repo`，实施 worktree 为 `/work/impl`。尚无 `.git-isolation.json` 的 legacy Change 在实施检出首次运行 `quality baseline --exchange-root /repo`：identity 写入 `/work/impl` 中的 Change 目录，owner 建在 `/repo`；Exchange 含未归属 `evidence.md` 时失败，identity 不保留且原字节不变。完成文件转移、基线提交与源路径处理后写入指向 `/repo` 的隔离记录，再委派读取该 Exchange。

          #### 历史仅存在于实施根

          无 owner 的 legacy Change 在 `/work/impl` 初始化，原始 Exchange `/repo` 为空。只有 `/work/impl` 的 `.xirang/changes/archive/` 中存在同名 pending marker 时，不论 `.git-isolation.json` 已存在还是调用者在登记前显式提供 `--exchange-root /repo`，初始化均失败；identity、owner 和 baseline 不留下。原始根历史不确定时同样拒绝。若 owner 已匹配，则普通读取仍可继续，正式归档仍受自身 pending 检查约束。

          #### 匹配 owner 与待处理旧历史

          `demo` 的活动 Exchange 具有匹配的 `.owner/<UUID>`。即使原始工作区存在更早的同名 pending archive marker，Quality status 和 assignment lookup 仍可读取该 Exchange；实施 worktree 的正式放弃成功后，本地资料仍移到该次归档目录。无 owner 的 Exchange 仍拒绝依据不确定历史自动认领；正式归档自身的 pending guard 不变。

          #### 空回执标记与嵌套本地资料

          无 owner 的旧 Exchange 含可识别的 `.after-delivered-2000-01-01/` 或 `.after-abandoned-2000-01-01/` marker。目录为空时，且原始与实施根的归档历史明确，可为 legacy Change 建立 UUID 和 owner；marker 内有 `old-evidence.md` 或其他条目时拒绝认领，identity 和 owner 不写入，文件原样保留。

          #### 竞争与空号

          新 Change 并发创建一次 Review 和一次 OPT 委派，得到 1 和 2，互不覆盖。3 号目录创建后中断，下一次分配 4。另一个 Change 从 1 开始。

          #### 只剩正式意见

          4、5 未交付且目录丢失，Quality 只有 1 至 3，下一次可用 4。若 Quality 还保留 5，下一次从 6 开始。原有评价仍可读。

          #### 容量边界

          交付后总量恰为 2 GB、本次恰为 50 MB 时无提醒。总量多 1 字节、本次不变时只报总量。放弃后本次多 1 字节而总量仍低于 2 GB 时只报本次。两项各多 1 字节时分别报告两项，正式归档的大小及指向外部目录的链接不计入。所有资料仍在。

          #### 归档位置已占用

          `demo` 放弃成功，但本地同日期目标已存在。CLI 报告放弃成功与移动警告，源和目标均原样保留。再次查询该次归档不移动文件，随后同名新 Change 不继承旧意见或文件。
  element:agent-tool-integration:
    declaration:
      identity: agent-tool-integration
      kind: element
      parent: project-tooling-configuration
      title: Agent 工具集成选择与维护
      definition: Agent 工具集成选择与维护是 CLI 中为所选 Agent 工具选择、安装、刷新与同步生成制品的元数据能力。它维护各工具的 skillsDir/agentsDir/agentFormat 路径元数据与 workflow 引用的显式工具表面调用语法，使生成与更新行为在支持平台上保持一致。
    sections:
      - name: 声明工具路径元数据
        body: |-
          Agent 工具集成 SHALL 为每个受支持工具声明 skills 生成路径、subagent artifact 路径与格式等元数据。

          - **查询工具元数据**

            - 系统按 tool ID 查找工具条目
            - 支持 skills 的工具暴露 `skillsDir`，支持 tool-native subagent artifact 的工具暴露 `agentsDir` 与 `agentFormat`

          - **不支持的工具**

            - 工具未声明所需元数据
            - 对应生成行为明确失败或跳过，不使用回退猜测
      - name: 使用显式工具表面调用语法
        body: |-
          工作流调用提示 SHALL 只介绍全新安装后实际提供的 skill 入口。按 `workflowId` 识别已登记的阶段，从同一条目显式读取 `skillDirName`；不从阶段名拼接或猜测 skill 名称。

          Codex 使用 `$<skillDirName>`、Claude Code 使用 `/<skillDirName>`、Pi 使用 `/skill:<skillDirName>`。这些是工具调用 skill 的原生写法，不代表 Xirang 安装独立命令文件。没有已确认原生快捷语法时（包括 OpenCode），提示使用具名 skill，不依赖旧安装留下的 command 文件。

          通用工作流文档 SHALL 使用实际 skill 名称或自然语言请求；工具安装说明列出交付路径，不将旧命令目录列作安装目标。
      - name: 跨平台路径处理
        body: |-
          Agent 工具集成生成的路径 SHALL 使用 Node.js path APIs 构造，不硬编码路径分隔符。

          - **Windows 路径**

            - 在 Windows 上构造 skills 或 agents 路径
            - 使用 `path.join()` 且结果与 Unix 平台逻辑一致
  element:agent-workbench-projection:
    declaration:
      identity: agent-workbench-projection
      kind: capability-specification
      parent: project-tooling-configuration
      title: Agent 工作面投影与同步
      definition: Agent 工作面投影与同步是息壤按工具能力交付可用工作指导的能力。它按交付对象区分公共与阶段 skills、内部 Agent 制品和共享 references，并承担跨对象的登记、工具适配、确定性生成、受管同步与一致性验证；具体角色执行和用户语义决策由对应 Agent 承担。
    sections:
      - name: Scope and Non-goals
        body: Agent 工作面投影与同步 SHALL 按 tools 能力交付公共/阶段 skills、内部 Agent 制品和共享 references，并承担跨制品的登记、确定性生成、受管同步及一致性验证。具体角色执行、用户设计判断和项目实现由对应 Agent 承担。
      - name: Business Logic
        body: |-
          工作面 SHALL 从统一登记按工具能力生成各类指导，并在同步中保持内容一致性、用户边界及文件长度约束。

          #### 统一登记与交付

          setup/update SHALL 使用同一清单和共享生成流程交付 common、六个阶段 skills、适用内部 Agent 制品及 references。阶段 ID 与 skill 名称/目录对应为 propose→xirang-propose、explore→xirang-explore、apply→xirang-apply-change、archive→xirang-archive-change、build→xirang-build、snack→xirang-snack，每个阶段登记一次。common 是公共入口，Reviewer/Optimizer/Experimenter 是内部角色，不形成额外阶段；成员不由 profile 选子集，不生成平行 command 工作面。

          完整批次 SHALL 按项目从公共、阶段及适用角色的登记取得所需 references，写入前统一校验名称、来源和工具中立性，一次同步实际内容。无工具只交付公共集合。各工具按显式元数据使用其调用语法与角色格式。工具阶段只处理自身 skills、适用角色和受管清理。产物只落在项目登记位置，不向外部工具主目录发布。各入口应能独立取得依赖，完整工作面不交付孤立的共享指导。单工具独立同步或局部工作流须自行保证其所需引用齐备，不依赖其他工具先安装。每次调用重新核对当前来源和目标，不沿用上次成功状态。

          受管新增、覆盖、替换和删除 SHALL 按显式登记名称及受管依据定位，保留用户文件，不按前缀、glob 或名称模式猜所有权。工具能力、安装路径和格式由显式元数据提供；跨平台通过路径 API 定位逻辑等价的文件。

          工具特有改写 SHALL 在共享管线按制品类型、适用条件、阶段和优先级确定性执行。支持 skills 的工具直接生成 skills，skill 变换不调用 command adapter；生成入口不独立实现隐式改写。

          #### 内容分工与一致性

          common SHALL 由公共基础与主 Agent 部分组成：公共基础提供 Philosophy、统一语义依据、identity 基本约束、改进与实施目标的区分、流程裁量边界、加载复用、大输出处理、配置使用核心、context 查询；主 Agent 部分提供阶段选择、当前阶段的行动与反馈边界、用户权限与回合推进（决策分级、授权原则、阶段计划确认、已有工作的复用、修订或重做、委派接续、推进与停止）、写制品前的配置规则入口及配置修改入口。主 Agent 读取完整 common；Reviewer、Optimizer 制品在生成时内联公共基础，不加载 common。用户可从 common 选择阶段，也可直接进入阶段并补齐 common；保留已选阶段，不循环加载。阶段 skills 承担各自入口和推进，内部角色制品承担完整角色定义，references 承担完整专项指导。

          内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`，各工具目录不复制内容。配置 Agent 工具的工作面使 Apply 与适用的 Reviewer 制品按工作条件指向同一项目根的诊断和代码退役 reference；Propose、Apply、Reviewer 与 Optimizer 可从各自的使用处取得统一的期望模型读取指导。受管交付不表示在阶段或角色入口预读。语义写作、默认分解方法、方法编写、实施与证据评价的共享指导（含测试质量和代码设计）、制品写作配置规则、配置修改、实验路由、Decision Recording 和 Quality 指导各有唯一来源。动态数据分别通过 config project、status、quality status 查询；工作面按决策点通过 `config project --read` 取得普通修正复审与优化后复审指导；同一字段的默认文件虽由公共清单交付，不在 common 预读。静态复用不取消模型、Record、配置、Git 或 Quality 的适用状态检查。

          同 Agent、同项目、当前仍有效可用的指导可复用，新 Agent、上下文丢失或指导变化时重读，不无条件预加载全部指导。配置修改 reference 为 `.xirang/references/configuration/edit.md`，common 在用户修改请求时引导加载。更新保留项目方法、用户文件及显式 decomposition、correctionReview 与 optimizationReview 值。

          同一规范内容的工具投影 SHALL 行为等价，源模板与生成面同步。验证检查工作流登记、目录、导出、入口、公共依赖、读取路由、停止条件、权限和交接；普通散文或标题顺序不替代行为依据。

          #### 文件长度

          生成的每个 workflow SKILL.md SHALL 不超过 20,000 个字符，每个 reference 不超过 12,500 个字符。字符按 Unicode 码点计数，逐文件计算、覆盖所有已定义工具变体。超限诊断按文件与变体报告实际字符数、限值和超出量，按字符数降序；同文件同长度变体合并，不同长度分别列出。拆分/精简保持协议及可达入口，长度通过不证明行为改善。

          公共、阶段和内部角色工作面 SHALL 从 hook 表交付各点的读取指令：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，阶段只读取本阶段的点，Reviewer、Optimizer、Experimenter 制品只读取自身角色点，不把内容复制进工作面或模型。受管生成继续按显式名称登记替换，在 Windows、macOS、Linux 上保持相同语义。

          公共入口 SHALL 使使用 CLI 的 Agent 能按需取得同一份命令使用指导。日常操作采用可直接阅读的调用，显式保留决定信息范围的选项；需要程序消费时可选 JSON。安装与更新按相同登记交付。
      - name: Edge Cases and Exception Handling
        body: |-
          生成与同步 SHALL 对工具配置和能力定义不匹配给出可操作错误。未支持内部 Agent 制品的工具不生成该类型，但仍交付支持的 skills/references，Project Build 不因缺少 subagent 制品受阻。未登记或缺少受管依据的用户文件不得删除或覆盖；同名不构成所有权。不可用或失效指导不能凭已加载的历史记录替代，应重新取得所需内容。超限文件须明确报告，不能以目录总字符数掩盖单文件问题。

          登记冲突 SHALL 在写入前指出来源。共享目录不得经链接写入；共享交付受阻时不发布依赖它的工作面。批次允许保留已成功的写入，工具级失败分别报告；所需替代内容未就绪时保留仍有用的旧指导。重跑以实际状态补齐。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 统一固定工作面

          对同一工具配置执行 setup/update，得到 common 和六个精确 skill 名称，包括 xirang-apply-change、xirang-archive-change；支持内部 Agent 的工具另有三个角色，入口均可解析。

          #### 工具变换与用户文件

          同输入及工具定义生成同内容；匹配变换不影响其他工具。目录中同名非受管用户文件保持原样，自定义 decomposition 值不变。

          #### Reference 唯一与按需加载

          普通读取配置直接使用 common；用户要求修改时加载项目根 edit reference。各工具均定位同一个可读 reference，不产生目录内副本。

          #### 独立文件限值

          skill 为 20,000 个字符，reference 为一行 12,500 个字符时均通过；在该 reference 末尾再加一个字符，只报告 reference 超限 1 个字符，不把两文件相加。

          #### 变体分组

          Explore 的 default/claude/codex 均为 20,341 个字符时合并报告，超限 341 个字符；Propose 的 claude/codex 为 20,404、default 为 20,380 个字符时分别报告超限 404 与 380 个字符。

          #### 不支持内部 Agent 的工具

          工具只支持 skills：仍交付公共和阶段指导，Build 可通过 Candidate 编写、校验、确认与提升推进。

          #### 跨平台 hook 读取指令

          Windows 与 POSIX 的工具目录分隔符不同，但六个阶段的 `.before` 均有内容时，生成的六个阶段入口各自读取本阶段的点；工作面按平台路径 API 定位，用户自定义未登记文件不受修改。

          #### 公共基础内联到内部角色

          对支持内部 Agent 的工具执行 setup/update：xirang-reviewer 与 xirang-optimizer 制品包含与 common 公共基础相同的规则内容，不含加载 xirang-common 的指令，也不含阶段路由或用户权限与回合推进；修改公共基础源后 update，common 与两个角色制品同步变化。Experimenter 制品不含公共基础。

          #### 读取命令构成可达入口

          修正指导能通过 `--read correctionReview` 取得默认文件。若优化步骤误用同一字段，虽然两份文件都已安装，优化后复审指导仍不可达，验证须报告缺口。项目单独指定两份其他文件后执行 update，路径与文件保留，各入口读到自己的内容。

          #### 同一工作面刷新

          用户选择的工具上已有受管的 Apply、Reviewer 和 Optimizer。刷新后从实施、处置和优化分别能取得相应指导，角色交付格式与 CLI 一致，现行工作面不依赖受管旧指导。用户设置的角色模型、同目录未登记的参考文件不变。

          #### 全工具与独立交付

          Windows 与 POSIX 上对全部支持工具依次安装、普通更新、强制更新。每次共享规划、登记校验与内容同步各一次，不随刷新工具数增长。项目内实际入口与各工具登记完全一致，无已退役入口；外部空 `CODEX_HOME` 仍为空。每个 skill 和适用角色分别可取得其依赖，完整集合无孤立指导，工具内无副本。

          在各自的空项目单独安装 Claude、Pi、Codex、OpenCode 或仅支持 skills 的 Cursor，分别得到 `/`、`/skill:`、`$`、中性和中性调用方式，前四者角色分别为 Markdown、Markdown、TOML、Markdown，最后一种不产生角色；每次都能独立取得所需指导。
      - name: 指导源文件与组装
        body: |-
          息壤交付的静态指导正文 SHALL 以随安装包发布的 Markdown + YAML frontmatter 源文件维护，代码只负责读取与组装，不内嵌正文。源文件位于安装包 `guidance/` 下：`skills/<skill>.md` 对应 common 与各阶段 SKILL.md，`agents/<agent>.md` 对应内部 Agent 制品，`references/<组>/<名>.md` 一一对应交付的 `.xirang/references/<组>/<名>.md`（含 `artifacts/` 下各制品写作指导），`fragments.md` 集中多处复用的短片段并按名称区分。一份交付文件对应一份源文件；只用一次的内容直接写入使用它的源文件；frontmatter 承载名称、描述等结构化信息。

          正文 SHALL 以单独成行的命名占位（如 `{{model-context-entry}}`）引入共享片段或程序生成内容，名称经代码中的显式清单解析为 `fragments.md` 中的片段或生成函数；不使用 HTML 注释或路径 include 表示引用。必须与代码保持一致的内容（如 Quality 命令及委派输入、各角色交付形状、阶段表）SHALL 由程序生成，不另建源文件。common 公共基础作为 `fragments.md` 中的共享片段维护，由 common 源与 Reviewer、Optimizer 源以占位引入，同一内容只维护一份。三个内部角色另以 `delegated-responsibility` 取得受托职责原则，主 Agent 的阶段职责在 common 的 Stage entry 处交付。跨角色共用的较长规则（如编码共享规则）交付为 reference，由片段给出一行读取触发，而不是把正文内联进多个制品。源文件 SHALL 以 Node.js path API 相对安装包根定位，在 Windows、macOS、Linux 上一致。

          - 源文件引用清单中不存在的占位名：生成失败，报告源文件与占位名，不交付含未解析占位的内容。
          - 清单中某条目未被任何源文件使用：一致性验证报告该条目。
          - 交付正文引用的 `.xirang/references/` 路径不在交付集合中，或完整工作面的某份交付 reference 未被任何 skill、内部 Agent 制品或 reference 引用：一致性验证报告该路径或 reference。对通过 `config project --read` 取得的默认指导，按实际字段和其登记路径核实引用；文件存在或登记在交付清单内本身不能证明入口可达。
          - 源文件缺失或不可读：报告该源文件路径，不以空内容代替。
          - `fragments.md` 中只有显式清单登记的片段名构成片段分隔；片段正文中的其他标题（包括形如片段名的小写二级标题）原样属于该片段，不截断片段。登记的片段缺失或同名片段重复时生成失败并报告片段名。

          - **片段内部标题不截断内容**
            - 公共基础片段内有一个未登记为片段名的二级标题 `## reuse`，其后还有大输出、context 查询与 Hook 作用域规则
            - common、Reviewer 与 Optimizer 制品都完整包含该标题及其后的全部规则
  element:agents:
    declaration:
      identity: agents
      kind: element
      parent: participants
      title: Agents
      definition: Agents 是可代表息壤推进 Realization 的执行主体。它们理解 Semantic Model 与项目证据，形成或调和 Change，实现 Change，组织独立评估，并在用户授权下推进模型构建与 Change 收束；Agents 分为 Agent 与 Internal Agents。
    sections:
      - name: 依据与推进职责
        body: Agents SHALL 依据用户决策、Semantic Model、Change 与项目证据推进 Realization。按授权构建或重建模型，从意图或已有实现形成或调和 Change，依据本次约定及 Expected Semantic Model 落实各项改进，按适用路径组织独立评价，在用户授权下交付或放弃。需用户决定的事项保留给用户，未经授权不执行相应状态转换。
      - name: 分工与反馈
        body: 主 Agent SHALL 对端到端编排负责；Internal Agents 在独立上下文中承担受托的评价、优化或实验。各方以整体目标判断工作所需的上下文和依赖，自主调查，在各自职责与授权内行动并对结果负责。职责外有价值的发现连同事实、影响和建议交给责任方。受托者反馈给主 Agent，由其判断价值、归属并安排后续。发现影响正确性、可行性或授权时只暂停受影响的工作，继续其余工作。
      - name: Key Examples
        body: |-
          Agents SHALL 区分履职所需的调查与可自行采取的行动。

          #### 受托实验发现更优方案

          为验证方案 A，Experimenter 查到 B 在相同输入下可避免一次重复处理。它交回可复现依据、影响和建议，继续不受影响的实验；主 Agent 判断是否需要进一步设计或用户裁决，实验成功本身不表示已经采纳 B。

          #### 既有缺陷与独立改进并存

          Optimizer 发现实施前已存在的排序偏差，另一项独立改进不依赖该偏差。Optimizer 交回偏差及影响，继续获授权的改进。主 Agent 核实并安排缺陷处理，不让该反馈失去责任人。
  element:apply:
    declaration:
      identity: apply
      kind: element
      parent: change-implementation
      title: Apply
      definition: Apply 是将获授权的 Change 落实为项目成果的活动。它结合项目现状实施约定方案，核实改进目标，组织独立评价、处理发现并判断完成。正式应用模型变化及封存属于 Change Closure。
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
        body: Apply SHALL 交付已提交、可独立评估的项目状态及可复现证据。每个正常实施的 Change 至少取得一次独立整体 Review，只有用户明确要求时可跳过。单人评价或分组后独立综合均须覆盖改进目标和集成结果。并行各组按一轮处置，修正及必要复审后再独立评价当前提交的整体效果。改进及共同效果已有可信依据、本次要求和适用规范均已落实、实施目标和修正均已完成或按用户决定跳过、已请求的 Review 均已收回且发现已解决、必要验证通过且证据仍适用时，由主 Agent 判断实施完成。完成后、总结前主动读取并遵循 `apply.after`，按实际结果与用户授权交接。
      - name: 提供可复现证据
        body: Apply SHALL 为当前项目状态提供可复现证据。Reviewer 无法从仓库取得或复现的证据存放在本 Change 的 Exchange，委派时在 Review Context 中登记文件路径、取得时的提交和简短说明。暂时不能取得的证据作为缺口说明，区分缺证与已证实的偏差。
      - name: 集成受托优化执行
        body: |-
          整体 Review 的发现处理后，主 Agent MAY 决定委派 OPT。Optimizer 在授权范围内独立发现、选择、实施并验证行为保持的改进，分项提交；只读委派仅交付建议和依据。主 Agent SHALL 导入实际交付、阅读摘要，依据实际结果和预期价值决定是否继续，确未执行时记录简短原因。

          OPT 结束时，主 Agent 根据优化后复审指导判断累计保留改动是否需独立复审，对最终验证负责。对优化前已经存在的缺陷按普通 Review 发现处理。优化导致的问题依 Git 证据局部修正或撤销并验证，保留其他可靠工作，无法确认恢复时交用户决定。
      - name: 实现取舍与维护质量
        body: |-
          Apply SHALL 选择使职责与控制流清晰、使修改集中于相关位置的抽象与代码组织：Change 的各部分保持自身内聚，部分之间的依赖经显式、最小的共享机制，而非零散修改同一代码；避免增加对当前实现没有具体收益的结构。合理的提取、增加、合并或删除抽象均可；不以文件、函数、层数或代码行数直接判断优劣，也不为假想未来扩展增加结构。

          实现纪律 SHALL 保留对删除不必要代码、使用标准库或平台能力及直接表达的偏好。设计时考虑可测试性：相关条件能否建立、结果能否观察。难测时识别原因，因接口设计妨碍任一能力时改善接口。

          Apply SHALL 选择能完整兑现目标的高效实现，不以改动量最小为目标。缺陷修复须定位并消除原因，重跑暴露故障的检查，并验证契约要求的受影响行为；原反例转绿本身不能证明修正完整。

          Apply SHALL 在诊断缺陷或意外失败时核对契约、区分故障暴露处与应修复处；偶发失败的单次成功重跑不作为已修复的结论。现有职责全部或部分不再属于其当前实现位置时，在选择方案前区分应退役的专用实现和仍需保留的职责，并沿按旧、新要求行事的角色或组件的实际入口，对齐仍给出旧要求的位置。已移除承诺的专用实现必须在本次 Change 内退役；既有用户数据未获明确处置授权时保持不动。
      - name: 送审前按保证自查
        body: |-
          每次委派 Review 前，Apply SHALL 对本次受审工作依据共享的 Verification 与 Validation 指导进行自查（Self-review），先修正已证实的问题。按保证性质核实受托成果与现实风险，只复用对当前实现、条件和结果仍有效的证据。自查覆盖受审工作涉及的本次要求和模型承诺，不限于任务列举的内容。

          主 Agent 在实际受审提交上运行 Verification 选定的测试及所有适用的强制测试并确认通过。影响范围的不确定性纳入风险判断。在实际受审检出通过 CLI 创建委派，核对每份交付与受托范围后分别导入。实施目标已完成、提交且能独立验证，预期减少返工、降低风险或辅助后续决策的收益值得投入时，可在独立检出提前局部审查，继续实施其余工作。整体 Review 在各项改进已落实，实施目标与修正已完成、获准跳过或仅因暂不可得的证据而待办时发起。提前审查不替代整体判断。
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

          主 Agent 送审前发现受管祖先目录为符号链接时实现会经过该链接，违反目标。先修正原因并重新验证相关路径，再委派 Reviewer。

          #### 暂时缺证

          本次方案明确要求在真实站点验证自动登录。夹具通过，站点暂不可用。完成可独立进行的检查并标明缺口后可先审；所需证据取得前不能勾选该目标或宣布完成。

          #### 进行中的依赖与重新进场

          实施中发现一项明确承诺的代价与目标明显不相称。主 Agent 说明已有证据反映的偏差或缺口，优先推动修订，暂停依赖裁决的实现与追加验证，继续独立工作；若在裁决未决时正式恢复 Apply，整个 Change 未就绪，不能仅按已就绪的部分开工。

          #### 可测试性取决于实际障碍

          隐式全局状态导致无法建立目标条件或无法观察结果时，改善相关接口。现有接口已能核实公共行为、只是缺少跨步骤的证据时，补证而非强制重构。
      - name: 改进成果与证据
        body: Apply SHALL 按 [Verification 与 Validation 指导](element:agent-prompt-guidance) 组织测试、维护受影响的覆盖并取得证据，分别判断是否符合计划与目标模型，以及各项改进及共同效果是否在预期使用场景下满足用户意图。遵循项目及本次的验证要求，产生外部副作用须先获授权，必须由用户参与的操作集中提出。必要证据暂不可得时可带着明确缺口先审，继续能独立完成的工作；补齐前相应工作保持待办。
  element:apply-quality-integration:
    declaration:
      identity: apply-quality-integration
      kind: capability-specification
      parent: apply
      title: Apply Quality Integration
      definition: Apply Quality Integration 是主 Agent 将独立审查、发现处置、可选优化与完成判断衔接到实施工作的能力。它使每次处置对应实际受审状态和项目证据，不代替独立评价或用户对目标的裁决。
    sections:
      - name: Scope and Non-goals
        body: 主 Agent SHALL 对受审工作、自查、委派范围、整轮意见处置、后续投入和最终验证负责。Reviewer 独立判断，Optimizer 受托检查或改进，CLI 校验操作所需的确定性事实。主 Agent 自查和 Optimizer 自测均不能替代必要的独立评价。任务进度由主 Agent 维护。
      - name: Business Logic
        body: |-
          **从实施进入审查。** 主 Agent SHALL 在已提交的实施目标可单独验证、对后续返工、风险或判断的收益值得投入时选择早审，不要求先合入。各项改进已落实，实施目标和修正均完成、用户明确跳过或仅因暂不可得证据待办时请求整体 Review，缺口在委派上下文说明。只有用户明确要求才可跳过。

          **委派与收齐。** 每次委派 Review 前，按 [Apply 自查要求](element:apply) 评价本次受审工作、修正已证实的问题，并确认受审提交上选定和强制的测试均已通过。将仓库中无法取得或复现的证据存入本次 Exchange，在 Review Context 中登记路径、提交、简述及另列的已知缺口。通过 CLI 从受审检出建立委派，提供原始项目根、Change 名与编号，并按需提供 Reviewer 所需的补充背景。Windows、macOS 和 Linux 均由 CLI 按平台路径定位原始工作区与实际检出。

          提前审查在独立、干净、固定于受审提交的 detached 检出进行，实施可继续；导入相应意见且不再使用后移除该检出。其他审查保持实施检出和受审提交至意见导入完成，其间允许本 Change 的 Quality 更新。每份交付到达时核对委派与实际范围，在实施检出原样导入。默认一位 Reviewer 负责目标与整体。大型 Change 按提案中相对独立的改进目标名称分组时，并行各组构成一轮。部分意见到达后可先调查，待该轮意见收齐并导入后再修改受审工作。

          **整轮调查。** 主 Agent SHALL 阅读摘要，按需取得原始交付；对影响决定的实质性发现直接查阅足够的原文及依据。修正或委派下一轮前，结合受审与当前提交、用户意图、目标和证据，综合核实该轮发现、原因、影响、可选方案和修正代价。提前意见对照当前工作核实。首次发现失守时分析根因和影响，依据风险和证据核查其他受影响的入口、目标与已有行为。区分所报告的情况、自行证实的情况和待决问题。每项实质发现均应能说明处置及其依据。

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

          **分组后的整体评价。** 处理分组发现时，先完成能独立确定的修正、验证和提交。按修正复审指导判断哪些分组结论仍适用、哪些修正需要针对性复审、哪些组需要重新评价。完成必要复审后，主 Agent 针对当前提交另建整体委派，引用相关分组及复审意见。默认续用一位组内 Reviewer，必要时另请一位。核实各项目标和集成结果均得到独立评价。

          **优化与完成。** 处理整体 Review 后可委派 OPT，首次覆盖整个 Change，后续可缩小。主 Agent 导入实际交付，按结果和预期价值决定是否继续。确未执行时记录简短原因。结束时单独按 `optimizationReview` 判断累计保留改动。改进及组合结果已有可信证据、计划与模型要求均已兑现、适用任务均已完成或经用户明确跳过、已有独立整体评价或用户明确要求跳过、所请求的 Review 都已返回且发现得到解决、所需验证通过、必要证据充分并仍适用时，主 Agent 才可认定实施完成。随后在总结前读取并遵循 `apply.after`。

          **恢复。** 核实实施基线，结合任务、Git、Quality、Exchange 和当前目标确认工作进度。按需读取已导入的原始意见及其提交，核对用户裁决和修订结果。检查已交付而未导入的资料，核实适用性并续办未竟工作。既往进展和证据仍有效时复用；用户明确要求从头验证则保留历史，在当前提交上重新整体审查。
      - name: Edge Cases and Exception Handling
        body: |-
          主 Agent SHALL 按以下条件处理不完整或失效的依据：

          - 无关的未提交改动影响委派时，暂停该委派，请用户决定如何处理。委派无效、受审检出或提交不符时，先核实正确位置和提交，按仍需的范围重新委派。文件送达但导入失败时保留原件，修复后按同一委派重试；不能恢复的缺失意见重新取得。已有正式评价不因 Exchange 丢失而失效。旧格式或损坏记录保留原件，向用户说明诊断。
          - 缺失结果不算已审查。等待超时不代表失败。已开始整体 Review 时仍可收到提前审查意见，逐条导入并核实其对当前实现的影响，不能凭到达先后、Git 祖先关系或其他评价认定问题已经解决。
          - 同一保证修正后再次失守时，再次修改前对照当前要求、前次修正的实际对象与证据证明的范围，查明复发原因，重评共同机制和方案的适用性。修复或撤销引入回归的改动，复核原故障和涉及同一机制的其他相关情况。投入明显不相称时说明取舍和建议，交用户决定修订目标、换方案或继续投入。
          - 仅跳过验证步骤不取消目标。跳过会使目标未被实现时须经 Propose 修订；跳过的历史引用不能证明已兑现承诺。显式声明无实施目标的 Change，仍须核实实际改进与修正。
          - OPT 报告的原有缺陷按普通发现处理。保留的优化造成问题时按实际提交局部修正或撤销，验证并保留其他可靠工作。中断不代表已交付。可接续的 OPT 由主 Agent 说明恢复原委派、进展和下一步，接手者核对原起点以来的提交、现场和证据；归属不明或不能确认可靠恢复时，停止受影响的工作并向用户说明证据。
      - name: Key Examples
        body: |-
          以下场景 SHALL 对照实际委派、项目行为、原始意见和处置结果判断。

          #### Windows 与 POSIX 上的两处根目录

          原始根为 `C:\repo`，实施工作树为 `C:\repo\.worktrees\demo`。普通 Review 在原始根误建委派被拒，主 Agent 改在实施工作树建立委派，仍以原始根定位资料。对 `/repo` 与 `/repo/.worktrees/demo` 结果相同。委派错误不构成实现评价。

          #### 部分意见与提交变化

          提交 A 的两组独立委派只导入第一组时中断。恢复后不能用第一组替代第二组或整体判断。若第二组对应的受审 HEAD 已变为 B，该委派不能改绑，针对实际改动重评适用范围并补齐必要评价。A 的原始评价保持原样。

          #### 分组后先修正再综合

          两组并行审查 C1。先到的意见指出 Record 写入缺陷，主 Agent 导入并调查，另一组仍在审查时保持 C1。收齐并导入后修正原子写入、验证并提交 C2。默认策略要求独立复审修正与实际影响；若只有一组的原判断大范围失效，重评该组，保留另一组仍适用的依据；若两组都依赖被修正的写入机制且原判断均大范围失效，则重评两组。完成所需复审后，另建引用相关意见的整体委派，核实当前提交的端到端结果。其间中断，恢复时不能把分组或复审意见当作已有整体评价。

          #### 早审与晚到意见

          G1、G2 建立可独立验证的共享机制，G3、G4 会复用该机制。主 Agent 委派 Reviewer 在独立检出审查 C1，同时继续实施。C2 的整体评价已导入，早审才指出 C1 的缺陷。主 Agent 仍导入 C1 的评价，核实该问题在 C2 是否成立。若仍成立则修正、验证并判断复审；不能仅凭已取得整体意见完成。

          #### 整体审查期间收到早审缺陷

          提交 C2 正在实施检出接受整体 Review，独立检出的 C1 意见此时返回。主 Agent 可导入 C1 的意见并核实影响，保持 C2 受审状态，待整体评价导入后再落实仍需的修正。若 C1 与另一分支合入 C2，两边各自拿到的局部意见仍不能证明 C2 的集成结果。

          #### 早审的收益

          前两个目标建立后续八个目标会共用的机制，独立早审能避免大量返工，值得安排。若各项相互独立，或只剩最后一项且后续无法受益，不因目标重要而加审。

          #### 首次发现就核对同一机制

          一条意见只报告错误消息带出原始正文。主 Agent 沿同一诊断机制检查 Contract 标识、Record 补丁及别名键对应的入口，核对文本、JSON、修复信息和失败后原件。已经证实的同因问题一起修正，并核对直接书写的同名键仍可用于定位。不能假定未经核实的入口也有问题。

          #### 同一承诺再次失守

          第 14 轮发现恢复中的 Build 会经过快照路径上的符号链接，之前修正仅处理了被点名的路径。主 Agent 核对覆盖、复制、校验、提升共用的处理方式与祖先目录对结果的影响，查明漏检原因并整体解决已证实的问题。轮数本身既不触发用户裁决，也不能代替必要复核。

          #### 可独立修正与待裁决事项并存

          同轮两条发现依赖同一项历史约束是否继续适用，另一条是独立的明确实现缺陷。主 Agent 核实整轮后将前两条合并，说明取舍和对改进的影响；等待用户时修正第三条。决定落实后针对整轮累计修正判断复审。

          #### 本次范围外的现有行为

          用户已获知改进状态且没有变化。Reviewer 发现配置文件为项目内符号链接时 setup 失败，该行为不属于本次承诺。若确需用户决定是否扩大范围，主 Agent 说明触发条件、既有行为与本次目标的区别及取舍，不重复已知的改进状态。

          #### 误判和微小偏差

          Reviewer 称输入为空时未报错，实际受审入口已明确拒绝该输入。保留评价并说明反证。另一个入口证实违反 Contract，影响虽小仍需解决，不能因成本较高而自行接受。

          #### 恢复后核对裁决

          已导入意见中的一个范围问题尚未提交用户就中断。恢复时摘要没有原文，主 Agent 从历史取得该问题，核对目标和现有依据，确有取舍才请求用户决定。若已有裁决且修订已正确落实，则不重新询问。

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
  element:arch-impact:
    declaration:
      identity: arch-impact
      kind: capability-specification
      parent: deterministic-operations
      title: Arch Impact
      definition: Arch Impact 是在 current Semantic Model 上发现指定 Element 影响范围的只读查询。它分别呈现层级上下文、有界的类型化关系和直接引用位置，供后续按身份读取与判断；不展开正文或实施证据。
    sections:
      - name: Scope and Non-goals
        body: "`arch impact` SHALL 无状态地在 current Semantic Model 上发现有界关系影响、独立精化上下文与直接反向引用，不写报告、缓存或项目文件，不读取 Change、Delta、实现或 Git，不提供 `--change`、`--code` 或代替 Agent 判断。"
      - name: Business Logic
        body: |-
          `xirang arch impact <elementIds...>` SHALL 接受一个或多个稳定 identity 作为 focus Elements，去重后分析 current Semantic Model。Canonical user-facing term SHALL 为 `focus Elements`，JSON field `focus` SHALL 为稳定 identity array；命令 MUST NOT 使用 `seed` 或 `seeds` 表达该输入。

          命令 SHALL 从全部 focus Elements 对 incoming 与 outgoing Relationships 双向展开，默认 depth SHALL 为 `2`，并 SHALL 使用 Metamodel 当前声明的全部 Relationship kinds。`--depth` 同时决定关系跳数与后代层数，祖先链始终完整返回；输出 SHALL 以 `scope: {relationHops, descendantLevels, ancestors: "all"}` 回显实际生效的范围。邻接不自动表示必须修改或必须验证：文本第二行 SHALL 写明这是邻接发现而非 must-change 或 must-verify 结论。

          结果分为三块，互不混合，每块自述口径：

          - **containment**：每个 focus 一项 `{focus, ancestors, descendants}`。`ancestors` 为从 parent 到唯一 Project Root 的完整 identity 链；`descendants` 为 `--depth` 层内的后代，每项 `{identity, level}`。Containment SHALL NOT 消耗 Relationship hop，也 MUST NOT 出现在关系路径中。
          - **relationships**：`counts`（范围内边数与按 Relationship kind 的分布）与 `related`（关系邻居，每项 `{identity, hops}`）。边数的口径是 focus 与 related Elements 之间、depth 范围内的 Relationships，不含祖先与后代自身的关系，文本与 JSON 均写明该口径。仅当调用方显式使用 `--paths` 时另含 `edges`（完整 depth-bounded canonical Relationship subgraph，每条 `{source, kind, target}` 保持原方向）与 `paths`。
          - **referencedBy**：每个 focus 的直接引用方，依据 [Element 引用](element:semantic-model) 从 current Semantic Model 查出，按引用方 identity 归组，每项 `{target, source, at}`，`at` 为 `{in: "definition"}` 或 `{in: "section", title}`。案例归入所在 Section，同一目标、引用方、位置只列一次。不计逐次出现，不展开间接引用。引用独立于 `--depth` 和 `--paths`，不加入关系路径或持久化反向索引。

          指定 `--paths` 时 SHALL 为每个 focus Element 到每个 related Element 返回一条 canonical shortest path，每项 `{focus, related, steps}`，每个 step 包含 canonical `source`、`kind`、`target` 与相对 `traversal` direction。多个等长 shortest paths SHALL 按各 step 的 `source`、`kind`、`target` 字典序选择一条，并保留范围内全部关系的原方向。文本中的边与路径 SHALL 按真实方向书写：顺向为 `source --kind--> target`，沿 incoming 遍历时写作 `target <--kind-- source`，不得把遍历方向画成关系方向。

          默认与 JSON 从相同结果投影，集合按稳定身份确定性排序；文本以 `containment`、`relationships`、`referenced by` 三个标题分块，每块标题注明口径。执行诊断进入顶层 `diagnostics`。任何投影均不含完整 Element 或 Definition、Contract、Section 的正文，也不含 contracts、contractCount 或 contractBytes。
      - name: Edge Cases and Exception Handling
        body: 任一 focus 未知时 SHALL 指明该项并非零退出，不猜测 FQN 或自然语言，提示先用 `arch search`。深度 0 不展开关系，遇环须在深度内终止并去重。无相关关系时成功，保留 focus 和精化上下文并给出空关系摘要。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 多个 focus Elements 合并分析

          - 用户传入多个存在的稳定 identity
          - 命令 SHALL 在一个结果中分析全部 focus Elements
          - `focus` SHALL 对重复 identity 去重并稳定排序

          #### unknown focus Element 失败

          - 任一输入 identity 不存在于 current Semantic Model
          - 命令 SHALL 非零退出
          - SHALL 明确报告不存在的稳定 identity

          #### 不接受 FQN 或 free-form concept

          - 输入不是已存在的稳定 identity
          - 命令 SHALL NOT 将其作为 FQN 或自然语言 query 猜测解析
          - SHALL 指示调用方先使用 `xirang arch search`

          #### 默认不返回 directed Relationship records

          - 用户未指定 `--paths`
          - 输出 SHALL 提供稳定排序的 related identities 与关系计数
          - 输出 SHALL NOT 包含 `edges` 或 `paths`
          - 始终保留 focus identities 与独立的 containment 块，不含完整路径。

          #### 显式展开完整子图

          - 用户指定 `--paths`
          - 返回 depth-bounded Relationship records 与 canonical shortest paths
          - 每条 Relationship SHALL 保持 current Semantic Model 中的 source-to-target 方向，文本中 incoming 遍历写作 `target <--kind-- source`
          - 不在所选最短路径上的范围内关系仍保留在完整子图中。

          #### depth traversal 保留完整分析

          - 用户省略 `--depth`
          - 内部分析 SHALL 使用两跳 Relationship traversal
          - `--depth 0` SHALL 不展开 related Elements
          - 新 Relationship kind SHALL 无需硬编码更新即可参与分析

          #### related Elements 只返回 identity

          - Relationship traversal 发现相关 Element
          - `relationships.related` SHALL 包含其稳定 identity 与跳数
          - SHALL NOT 包含其 title、kind、parent、children、definition、contract policy 或 Contract

          #### 等长路径选择稳定

          - focus Element 到 related Element 存在多个等长 shortest paths
          - `paths` 只包含字典序最小的 canonical path
          - repeated execution 返回同一路径

          #### cycles 不导致无限遍历

          - Relationship graph 包含 cycle
          - 命令在 requested depth 内终止并返回去重、稳定排序的结果

          #### ancestor chain 完整返回

          - focus Element 位于多层 refinement hierarchy
          - `containment` 的 `ancestors` SHALL 以 Element identities 包含从其 parent 到 Project Root 的完整 chain

          #### nesting 不成为 Relationship impact

          - 一个 Element 仅因 containment 与 focus Element 相邻
          - 它 MAY 出现在 `containment`
          - SHALL NOT 仅因此出现在 `relationships` 或 `paths`

          #### descendants 按 depth 展开

          - focus Element 具有多层 children 且用户指定 `--depth 1`
          - `containment` 的 `descendants` SHALL 包含 direct child identities，`level` 为 1
          - SHALL NOT 包含更深 descendants；`scope` 回显 `relationHops: 1`、`descendantLevels: 1`

          #### refinement 不携带完整语义

          - ancestor 或 descendant 被加入 containment
          - 该块 SHALL 只包含 focus identity、ancestor identities 与带 level 的 descendant identities
          - SHALL NOT 包含 Definition、Contract 或嵌套 Element object

          #### active Change 不改变结果

          - 项目存在 active Change 且调用方未修改 current Semantic Model
          - `arch impact` 结果 SHALL 与没有该 Change 时相同
          - SHALL NOT 加载 Change 目录

          #### 命令保持只读且无状态

          - `arch impact` 成功或失败
          - 命令 SHALL NOT 创建 report、cache、session state 或其他项目文件
          - repeated execution SHALL NOT 依赖此前返回过的 identities

          #### 命令不分析代码

          - 当前 Semantic Model 中的 Element 与实现 symbol 名称不同
          - 命令 SHALL NOT 搜索或猜测实现文件
          - 输出 SHALL 不包含 files、symbols、imports 或 calls

          #### 无相关 Relationships 正常返回

          - focus Element 在 requested depth 内没有 semantic Relationships
          - 命令 exit code 为 `0`，返回空的 related 与零边数，并继续返回 focus identity 与 containment

          #### projection 不包含完整语义

          - 用户检查任一 impact projection
          - 输出不含 Definition 或 Section 正文，也不含 nested complete Element
          - 调用方使用 `arch query` 读取所需 identities 的完整语义

          #### 按直接引用位置归组

          A 的 Definition 与 Business Logic、B 的多个示例、C 的 Exception Handling 都引用 D，E 只引用 B。`arch impact D` 列出 A 的 Definition 和 Section: Business Logic、B 的 Section: Key Examples 一次、C 的 Section: Exception Handling，不把 E 列为 D 的引用方。即使深度为 0 也能找到这些位置。

          #### 三类邻接分开呈现

          `deterministic-operations` 有 5 个祖先、20 个直接子元素和 28 个关系邻居，`agent --invokes--> deterministic-operations` 是其中一条入向关系。默认输出中祖先与后代同属 `containment`，关系邻居列在 `relationships.related`，只有显式引用方及其位置列在 `referencedBy`，不合并为一个列表；文本第二行写明仅为邻接发现。`--paths` 时这条关系在文本中写作 `deterministic-operations <--invokes-- agent`，不写作 `deterministic-operations --invokes--> agent`。
  element:arch-outline:
    declaration:
      identity: arch-outline
      kind: capability-specification
      parent: deterministic-operations
      title: Arch Outline
      definition: Arch Outline 定义 `xirang arch outline` 的确定性模型结构总览能力：它为 Agent 的整体语义认知与遗忘恢复投影全部 Element identities 和 hierarchy、全部 persisted Relationships 及完整 Metamodel Kinds，并只在配置深度内携带完整 Element Definition；它不返回 Element Contracts、实现证据或 Agent 判断，也不维护跨调用状态。
    sections:
      - name: Scope and Non-goals
        body: Arch Outline SHALL 只读投影当前 Semantic Model 的完整层级及显式选择的语义展开，供导航与认知恢复。它不返回 Contracts 或 Sections，不读取活动 Change、实现代码或 Git 证据。
      - name: Business Logic
        body: |-
          默认输出 SHALL 包含全部 Elements 的 identity、kind、title、parent、depth 与规模计数，不返回 Relationships、Metamodel 或 Definitions。显式选择关系或元模型时返回全部持久 Relationships 及完整 Element/Relationship Kind 声明；关系保持 canonical source、kind、target。任何 projection 选择都不裁剪 hierarchy，展开的规范内容不摘要或截断。

          Definition projection SHALL 使用有效 architecture.outline.definitionDepth，默认 2；Project Root depth 为 0。显式 --definition-depth 为当前调用选择并覆盖深度，不改项目配置。深度内返回完整 definition，深处标明未加载。

          每次输出 SHALL 先回显本次选择：元素数、Definitions 是否选择及实际加载深度与已加载数量、Relationships 与 Metamodel 是否选择。JSON 的 `data` 为 `{selection, elements, relationships?, metamodel?, counts}`：

          - `elements` 按层级先序排列，每项含 `identity`、`kind`、`title`、`parent` 与 `depth`；不含 `children`，子元素由 `parent` 与先序位置确定。
          - 选择 Definitions 时每项含 `definition: {state, text?}`，`state` 取 `loaded` 或 `not-loaded`，只有 `loaded` 带 `text`。
          - `relationships` 每项为 `{source, kind, target}`；`metamodel` 含完整 Element Kinds 与 Relationship Kinds。

          文本与 markdown 以 `- <identity> [<kind>] "<title>"` 逐层缩进呈现树；已加载的 definition 作为缩进块紧随节点，多行内容保持在块内，不破坏树结构；未加载时注明原因（如所在深度超过加载深度）。Relationships 一行一条 `source --kind--> target`；Metamodel 按 Kind 分块列出字段与正文，不内嵌 JSON。

          --format SHALL 支持 text 与 markdown，默认为 text；JSON 只由 `--json` 请求，`--format json` 按非法取值拒绝。三种呈现从同一 canonical result 生成。模型、配置和参数不变时集合与顺序确定。每次调用重新读取当前模型和配置，不创建 cache、fingerprint、session state、report 或项目文件；Windows、macOS、Linux 的身份及排序语义一致。
      - name: Edge Cases and Exception Handling
        body: 非法 --definition-depth（负数或非整数）SHALL 非零退出并说明合法值，不静默替换为默认。配置字段非法时按项目配置普通读取规则告警并回退 2。已初始化且无语义内容时 SHALL 成功返回空层级与零计数，并以 info 诊断 `MODEL_EMPTY` 说明模型为空；无工作区、来源不安全、不可读或内容无效时 SHALL 非零退出并报告实际错误。depth 0 是合法值，仅加载 Project Root Definition，全部 descendants 仍可发现，其他展开按各自选项返回。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 默认完整导航

          运行 outline --json，在成功结果的 data 中按先序返回全部元素的 identity、kind、title、parent、depth 与计数，`selection` 表明未选择 Definitions、Relationships 与 Metamodel；不含 `children`，Contracts 不出现。文本首行同样回显这些选择。

          #### 默认与显式深度

          选择 Definitions 且无命令覆盖时，默认加载 depth 0、1、2，深于 2 的节点仍存在但 `definition.state` 为 `not-loaded`；首行回显加载深度 2 与已加载数量。配置值 4 时采用 4；显式 --definition-depth 1 时仅加载 0、1，后续调用默认不变。

          #### 零深度

          显式深度 0 只加载 Project Root；全部 descendants 保持导航可见，所选 Relationships/Metamodel 完整返回。

          #### 非法深度、空模型与读取失败

          命令深度 -1 或非整数时失败；已 setup 的空模型返回空层级；现存来源读取失败则报告错误，不返回伪造的空层级。

          #### 确定性与跨平台只读

          相同模型、配置、选项重复执行，在 text/markdown/json 中保持相同规范内容及确定顺序；Windows/POSIX 定位差异不改变 logical identities，工作区无新文件。

          #### 多段 definition 不打断树

          `change` 的 definition 有两段。选择 Definitions 时，文本与 markdown 中两段都缩进在 `change` 节点之下，第二段不顶格出现，也不被读作独立节点。
  element:arch-plan-remove:
    declaration:
      identity: arch-plan-remove
      kind: capability-specification
      parent: deterministic-operations
      title: Arch Plan Remove
      definition: Arch Plan Remove 定义 `xirang arch plan-remove` 的删除影响规划行为：分析严格非级联删除一个 Element 所需显式处理的 containment、semantic relationships 与其他语义引用（Element 的 Contract 随宿主单元一并删除），并在选中 change 时按已处理/未处理分类。
    sections:
      - name: Scope and Non-goals
        body: 系统 SHALL 提供只读命令 `xirang arch plan-remove <element-id>`，分析严格非级联删除一个 element 所需显式处理的 containment、semantic relationships 与其他语义引用。Element 的 Contract 随宿主单元一并删除，不构成需要显式处理的独立 binding。
      - name: Business Logic
        body: |-
          按稳定 identity 定位主体，读取其后代、关联关系、父级上下文与其他显式引用。

          `--change <active-change>` SHALL 基于该 change materialized target 分析删除影响，并将依赖按 change 已显式处理与仍未处理进行分类。

          目标中仍存在的依赖列为 unresolved，current Semantic Model 中已显式解决的列为 handled。结果 SHALL 标明分析模式：未带 `--change` 为 `current-only`，此时 handled 未分析（JSON 为 null，文本写明未分析），不与"分析后无已处理项"混同；带 `--change` 为 `against-change`。JSON 的 `data` 为 `{subject: {identity, title}, analysis: {mode, change?}, unresolved, handled, parent}`。`unresolved` 与 `handled` 按依赖类型分组：`relationships` 每项为 `{source, kind, target}`，`references` 每项为 `{source, at}`，`descendants` 列出每个后代的稳定 identity，不以前缀拼接身份串；`unresolved.count` 等于未解决依赖数。父级是上下文而非依赖，单独以 `parent` 给出。文本首行写明主体与分析模式，随后按类型分组列出未解决依赖及数量，再给出 handled 与 `context (not a dependency): parent=…`。发现依赖本身是成功结果，警告不吞掉可用计划。Windows、macOS 与 Linux 使用 Node.js 路径 API 解析工作区和 Change，按规定输出规范项目相对路径。

          其他显式引用 SHALL 按 [模型正文引用](element:semantic-model) 的同一规则定位直接引用方及其 Definition 或 Section。即使目标已声明删除，仍存续的引用也列为未解决；来源已删除或引用已清除才算该依赖已处理。
      - name: Edge Cases and Exception Handling
        body: 未知 identity（包括只匹配 FQN 的输入）、读取或编译错误 SHALL 非零退出，保留可核实的归属、路径、代码及原因。`--change` 指向不存在或非活动的 Change 时 SHALL 报 `CHANGE_UNKNOWN` 并列出可用 Change，不给出任何计划。若不能形成计划则不给出虚构依赖；已有可计算的计划不证明模型有效。不得将移除声明解释为自动处理引用。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 分析 当前 Semantic Model 中的 element

          - 用户对 current Semantic Model 中存在的 element 运行 `xirang arch plan-remove`
          - 命令 SHALL 以稳定 identity 输出 descendants、incident relationships、parent context 与其他显式引用
          - SHALL NOT 修改模型或 change artifacts

          #### 仅匹配派生 FQN

          输入是当前 FQN 但不是任何稳定 identity。命令非零退出并要求使用稳定 identity，不选择同名派生节点。

          #### Element 不存在

          - 用户传入不存在的 element identity
          - 命令 SHALL 输出明确 not-found error
          - exit code SHALL 非零

          #### 区分 Handled 与 Unresolved

          - selected change 已移除一条 incident relationship，但仍保留一个 child
          - output SHALL 在 handled 的 relationships 中列出已移除 relationship
          - SHALL 在 unresolved 的 descendants 中列出 child
          - SHALL 输出未解决依赖数量

          #### Replacement hint 不自动处理引用

          - selected change 声明 REMOVED Element 但旧 element 的 relationship 或 descendants 未被显式 reconcile
          - 这些依赖 SHALL 保持 `Unresolved`
          - REMOVED 仅声明 identity，不替用户迁移引用

          #### Contract-only change

          - selected active change 没有结构单元 delta
          - command SHALL 基于 current Semantic Model 与 change target 的 Element 单元分析
          - SHALL NOT 要求存在结构单元 delta

          #### Human-readable dependencies

          - element 有 unresolved dependencies
          - text output SHALL 写明分析模式，按依赖类型分组显示 unresolved 及数量，并显示 handled
          - exit code SHALL 为 0

          #### JSON dependencies

          - 用户运行带 `--change` 的 `xirang arch plan-remove`
          - JSON 的 `data` SHALL 包含 subject、analysis、unresolved、handled 与 parent
          - 每个 dependency SHALL 以所在类型分组并包含 canonical identity（Relationship 为三元组）
          - 编译诊断进入同一对象的 `diagnostics`，不在计划内重复

          #### 警告与计划同时交付

          - 读取模型或编译 Change 得到警告且删除计划可用
          - 默认输出保留计划，stderr 提供警告；JSON 以 data 和 diagnostics 同时交付，退出码均为 0
          - 无问题时 stderr SHALL 为空

          #### 跨平台 change path

          - command 在 Windows、macOS 或 Linux 定位 change 与 current Semantic Model
          - SHALL 使用 Node.js path API 与 normalized project-relative paths
          - SHALL NOT 假设路径分隔符

          #### 定位失败仍能看到来源问题

          目标 identity 不存在且 current Semantic Model 有分区警告时非零退出。JSON 包含来源警告和未找到错误，不返回虚构计划。

          #### 声明删除后仍有引用

          将 `change-creation` 合入 `artifact-workflow-commands`，删除声明后仍有其他 Section 以 `element:change-creation` 链接使用旧规则。计划指出该未解决位置，改引保留能力的对象后原依赖已处理。

          #### 不存在的 Change 与未选 Change

          `arch plan-remove arch-search --change nochange` 非零退出，诊断为 `CHANGE_UNKNOWN` 并列出可用 Change，不输出"需处理 0 项"。不带 `--change` 时 `analysis.mode` 为 `current-only`，`handled` 为 null，文本写明 handled 未分析。
  element:arch-query:
    declaration:
      identity: arch-query
      kind: capability-specification
      parent: deterministic-operations
      title: Arch Query
      definition: Arch Query 定义 `xirang arch query` 的显式语义读取行为：它接受一个或多个稳定 Element identities，确定性返回这些显式请求对象的完整 Element Declarations，并仅在调用方指定 `--contract` 时附加同一批对象的完整 Element Contracts；它不发现影响范围、不展开 children/refinement 或 semantic relationship adjacency，也不接受派生 FQN。
    sections:
      - name: Scope and Non-goals
        body: "`arch query` SHALL 只读取得显式指定的 当前 Semantic Model 中的 Element 的完整声明及按需请求的自身契约，不发现邻接范围，不根据路径或 FQN 猜测身份。"
      - name: Business Logic
        body: |-
          `xirang arch query <element-ids...>` SHALL 接受一个或多个稳定 Element identities，去重并按稳定 identity 确定性排序后读取 current Semantic Model。

          `arch query` SHALL 只为命令行显式请求的稳定 identities 返回完整语义。每个结果 SHALL 包含 `entity: "element"` 与完整 Element Declaration 的 `identity`、`kind`、`title`、`definition` 与 `parent`，以及 `contract` 对象：`required`（Element Kind 是否要求 Contract）、`present`（该 Element 是否实际携带 Contract）、`sectionCount` 与 `included`（本次是否输出 Contract 正文）。`parent` 是规范 Declaration 字段，MUST NOT 作为导航扩展被移除。

          两种输出 SHALL 只投影框架语义，不把 `contractFormat` 等用户元数据作为契约属性。`--contract` 时 `included` 为 true，并以 `contract.sections` 从各请求对象自身单元返回实际存在的全部 Sections，每项为 `{title, body}`，`body` 为 Section 完整正文（包括示例）；未指定时 `included` 为 false，不返回正文。两种呈现取自同一结果，JSON 使用以稳定 identity 为键的 `data.elements`，并以 `data.notIncluded` 列出本命令不返回的 `hierarchy`、`relationships` 与 `references`；不展开 children、refinement、relatedElements、relations 或未请求对象。

          文本每个对象以 `# element <identity>` 开头，逐行给出 kind、parent、title 与 definition，多行 definition 缩进成块；`contract:` 一行写明是否要求、是否存在、Section 数与是否已输出（未输出时提示加 `--contract`）；`not included:` 一行指出层级、关系与引用须由 `xirang arch impact` 取得。`--contract` 时以 `### Section:` 呈现正文，与 Contract 源文件写法一致。
      - name: Edge Cases and Exception Handling
        body: 任一 identity 不存在或只匹配派生 FQN 时 SHALL 拒绝整个请求，非零退出并指明未知项或要求使用稳定 identity，不返回其他对象的部分结果。不存在时诊断为 `ELEMENT_UNKNOWN`，以 `scope` 指明该 identity，给出存在的相近 identity，并建议使用 `xirang arch search`。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 通过稳定 identity 查询

          - 用户传入一个存在的稳定 identity
          - SHALL 输出该 Element 的 identity、kind、title、完整 definition、parent 与 `contract` 的 required、present、sectionCount、included
          - canonical output identity SHALL 与输入对应的稳定 identity 一致

          #### 批量查询稳定排序

          - 用户传入多个 identities 且包含重复值
          - query SHALL 在一个结果中返回去重后的全部显式 Elements
          - collection 与 text blocks SHALL 按稳定 identity 确定性排序

          #### 输出 element-owned Contract

          - 显式请求的 Element 在其单元中携带 Contract 且用户传入 `--contract`
          - query SHALL 从该 Element 自身单元返回完整 Sections
          - MUST NOT 从 metadata、path pattern 或相关 Element 推测 Contract

          #### 派生 FQN 被拒绝

          - 输入匹配当前生成的 FQN 但不是稳定 identity
          - 命令 SHALL 非零退出
          - SHALL 指示调用方使用 stable identity

          #### JSON 格式输出

          - 用户运行 `xirang arch query element-a element-b --contract --json`
          - 输出 SHALL 为有效 JSON，且 `data.elements` SHALL 只包含 `element-a` 与 `element-b`
          - 每个 entry SHALL 包含完整 Declaration fields 与 `contract` 对象，`contract.included` 为 true 且 `contract.sections` 含全部 Sections

          #### JSON 不包含导航 projection

          - 用户运行任意 JSON query
          - result SHALL NOT 包含 `refinement`、`relatedElements`、`relations` 或 `children`
          - SHALL NOT 包含未显式请求 identity 的语义内容

          #### Element 不存在

          - 运行 `xirang arch query missing.element`
          - SHALL 报告 `ELEMENT_UNKNOWN`，指明 `missing.element` 并建议 `xirang arch search`
          - exit code SHALL 非零

          #### 批量请求包含未知 identity

          - 批量请求同时包含存在与不存在的 identities
          - 整个 command SHALL 非零退出并报告未知 identity
          - SHALL NOT 输出看似完整的部分 `elements` result

          #### 不自动返回导航对象

          - 显式请求的 Element 具有 parent、children、refinement descendants 或 semantic Relationships
          - query SHALL 只返回该显式 Element 及其规范 `parent` 字段
          - SHALL NOT 返回 `children`、`refinement`、`relatedElements`、Relationship adjacency 或未请求 Element 的 Definition

          #### Contract 只作用于显式 identities

          - 用户为多个 identities 传入 `--contract`
          - query SHALL 只为这些显式 identities 中携带 Contract 的 Elements 返回完整 Sections
          - SHALL NOT 向 parent、children、refinement 或 related Elements 广播 Contract

          #### 未请求 Contract 时只返回存在状态

          - 用户省略 `--contract`
          - query SHALL 返回 `contract.required`、`contract.present`、`contract.sectionCount` 与 `contract.included: false`
          - SHALL NOT 返回 Sections；文本提示加 `--contract` 取得正文

          #### 查询契约策略

          Kind 含 `contractFormat: business-specification`，默认与 JSON 都显示契约策略，不显示格式字段；不带 --contract 时均不返回正文。

          #### 有 Contract 但未请求

          某 Element 的 Kind 要求 Contract，且其单元有 4 个 Section。不带 `--contract` 查询时 `contract` 为 `{required: true, present: true, sectionCount: 4, included: false}`，不会被读作没有 Contract。Kind 要求 Contract 但单元尚未编写时为 `present: false`、`sectionCount: 0`。
  element:arch-search:
    declaration:
      identity: arch-search
      kind: capability-specification
      parent: deterministic-operations
      title: Arch Search
      definition: Arch Search 定义 `xirang arch search` 的确定性文本检索行为：只读 current Semantic Model，在 Element identity、title、definition 与其单一 Contract 的 Section 标题中执行确定性检索，使用稳定匹配优先级并返回可解释的统一结果。
    sections:
      - name: Scope and Non-goals
        body: "`xirang arch search <query>` SHALL 只读取 current Semantic Model，并 SHALL 在 Element identity、title、definition、其单一 Contract 的 Section 标题中执行确定性文本检索。不检索派生 FQN。命令 MUST NOT 读取 active Change、Semantic Delta、implementation code 或 Git evidence。"
      - name: Business Logic
        body: |-
          匹配结果 SHALL 按以下优先级排序：exact identity、exact title、title substring、definition substring、Section 标题。同一优先级 SHALL 按稳定 identity 升序排序。CLI MUST NOT 执行同义词推断、embedding、LLM semantic search 或自动选择唯一 Element。

          命令 SHALL 从一个 canonical result object 投影 human-readable 与 `--json` 输出。JSON 的 `data` 为 `{query, matching, result, matches}`：

          - `matching` 回显匹配规则：字面子串、不区分大小写、检索的字段（identity、title、definition、Section 标题）。
          - `result` 为 `{total, returned, limit, truncated}`；`--limit <n>` SHALL 只在完整排序后截断最终 matches，截断时 `truncated` 为 true。
          - 每个 match 为 `{rank, identity, kind, title, parent, hits}`；默认不返回完整 Element Declaration 或 Contract。
          - 每个 hit 为 `{field, match, excerpt, truncated, totalChars}`：`field` 取 `identity`、`title`、`definition` 或 `section`，`match` 取 `exact` 或 `substring`；片段被截取时 `truncated` 为 true 并给出原文长度，不得把截取片段呈现为完整内容。同一字段的同一命中只出现一次。

          显式请求完整语义时由 `arch query <identity>` 返回。同一宿主 SHALL 合并多字段命中，保留各字段证据。

          文本首行回显查询与匹配规则，第二行写明 `<returned> of <total> shown` 及所用 limit；每个结果一行 `<rank>. <identity> [<kind>] "<title>" parent=<parent>`，随后逐行列出命中字段、命中类型与片段，截取的片段注明原长。

          命令 SHALL NOT 创建、修改或删除任何文件。搜索 SHALL 在 current Semantic Model IR 上执行（elementId、title、definition 与 Section 标题），不使用 Contract registry、文件路径构造或 filesystem 遍历，因此结果在 macOS、Linux 与 Windows 上保持一致。
      - name: Edge Cases and Exception Handling
        body: 无字面命中 SHALL 退出 0 并返回空 matches，不做相似推断；文本与 JSON 仍回显匹配规则，文本提示这是字面检索，可换词或用 `xirang arch outline` 浏览。已初始化且没有语义内容时返回空结果，以 info 诊断 `MODEL_EMPTY` 指出可从获授权的项目证据继续探索，无需先 Build。已存在但无合法根等模型损坏须报错，不给首建指引。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 检索 Element declaration 与 owned Contract

          - query 出现在某 Element title 和 owned Contract 的 Section 标题中
          - 结果 SHALL 返回该 Element 一次
          - SHALL 分别记录 title 与 Section 标题的 match evidence

          #### 不读取 Change 或代码

          - 项目同时存在 active Change 与实现文件
          - `arch search` SHALL 仅从 current Semantic Model 构建结果
          - SHALL NOT 返回 Change、文件 symbol、import 或 call evidence

          #### exact identity 优先于文本命中

          - 一个 Element 的 identity exact match query，另一个 Element 仅在 definition 中包含 query
          - exact identity match SHALL 排在 definition match 之前

          #### 同级结果稳定排序

          - 多个 Elements 以相同字段等级命中 query
          - 结果 SHALL 按稳定 identity 升序排列
          - repeated execution SHALL 返回相同顺序

          #### Section 标题命中

          - query 出现在某 Element 的 owned Contract Section 标题中（而非 title、definition）
          - 结果 SHALL 返回该宿主 Element 一次
          - match evidence SHALL 标记 `section` 字段并包含命中文本
          - 该命中 SHALL 排在 definition 命中之后、按稳定 identity 排序

          #### CLI 不推断同义词

          - query 与模型文本没有字面匹配但可能具有相近含义
          - 命令 SHALL 返回空 `matches`
          - SHALL NOT 生成 semantic similarity score

          #### JSON 输出保留有限 match evidence

          - 用户执行 `xirang arch search "Impact" --json`
          - stdout SHALL 为可解析 JSON
          - 每个结果 SHALL 返回 rank、identity、kind、title、parent 与 hits，`data.result` 给出 total、returned、limit、truncated
          - 默认结果 SHALL NOT 携带完整 Definition 或 Sections

          #### limit 在排序后生效

          - 完整结果包含 5 个已排序 matches 且用户传入 `--limit 2`
          - 命令 SHALL 返回完整排序结果的前两项
          - 文本写明 `2 of 5 shown`，JSON 的 `result` 为 `{total: 5, returned: 2, limit: 2, truncated: true}`
          - SHALL NOT 改变匹配分数或排序规则

          #### 无匹配正常返回

          - 有效 current Semantic Model 中没有任何 Element 字段或宿主 Element 的 Contract 文本命中 query
          - 命令 SHALL exit code `0`
          - JSON 输出 SHALL 包含空 `data.matches` 数组

          #### 按候选 identity 获取完整语义

          - 用户从 search 结果选定一个 identity
          - `arch query <identity> --json` 返回其完整 Declaration
          - 需要 Contract 时使用 `--contract` 返回完整 Contract

          #### 空起点与损坏来源

          - 已 setup 且尚无语义内容：搜索 SHALL 成功返回空 `matches`，并指出可从授权项目证据继续 Explore，无须先 Build。若只有根 Kind `hello-project` 而无根 Element，则报告模型缺陷，不给首建途径。

          #### 搜索不产生项目文件

          - `arch search` 成功或返回空结果
          - 项目工作区 SHALL 不新增或修改任何文件

          #### Windows 上命中 Contract Section 标题

          - 在 Windows 上搜索命中某 Element 的 owned Contract Section 标题
          - CLI SHALL 从模型 IR 返回该 Element 的稳定 identity 与字段级 evidence
          - 不构造或依赖文件路径，输出 SHALL 与 Unix 平台一致

          #### 派生名称不是检索字段

          输入只等于派生 FQN，未命中稳定 identity、标题、定义或 Section 标题。查询成功，`data.matches` 为空。

          #### 截取的定义片段

          查询命中一个 187 字符 definition 的中部，返回的片段只含命中附近内容：该 hit 为 `field: definition`、`match: substring`、`truncated: true`、`totalChars: 187`，文本注明这是片段及原长。title 同时精确命中时只出现一条 `match: exact` 的 title 命中。
  element:arch-validate:
    declaration:
      identity: arch-validate
      kind: capability-specification
      parent: deterministic-operations
      title: Arch Check
      definition: Arch Check 是对 current Semantic Model 进行只读记法与语义校验的命令。它判定完整模型是否有效，不校验 Change，不承担任务进度判断或模型写回。
    sections:
      - name: Scope and Non-goals
        body: "`arch check` SHALL 只读检查 current Semantic Model；Change 的完整校验由 [Check Command](element:validation-commands) 承担。它不应用差量，不生成持久输出，不承担任务校验。"
      - name: Business Logic
        body: |-
          `arch check` SHALL 校验 current Semantic Model 三分区的记法与语义。校验覆盖唯一根、非根唯一父节点、无环包含、precedes 无环、Metamodel、关系端点、适用契约及其结构。完整模型中任一 Section 的正文为空时，报告 `SECTION_EMPTY` 并定位该 Section。正常无诊断时退出 0，默认静默；JSON 在 `data` 返回 `{scope, valid, counts}`，`scope` 为 `{model: "current"}`，`counts` 给出 errors 与 warnings 数。发现错误时非零退出，JSON 仍返回 `valid: false` 与计数。诊断以 `identity` 字段指明所涉对象。

          完整校验 SHALL 按 [语义验证](element:semantic-validation) 核对正文中的 Element 引用；目标不存在时失败，普通链接不受影响。
      - name: Edge Cases and Exception Handling
        body: 不接受 Delta 路径或 Change 选择选项；`--delta`、`--change` SHALL 按未知选项非零退出，不读取所指路径或 Change。参数、来源、记法或语义错误 SHALL 非零退出，保留适用的来源、身份、字段与位置及修正指导。无效操作不得解释为追加合并。诊断默认写 stderr，JSON 经统一对象交付。仅有警告不阻止成功。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 验证语法正确的模型

          - 模型三分区语法正确
          - 运行 `xirang arch check`
          - 成功且无问题时默认两条流为空，JSON 返回 `success: true` 与 `data: {scope: {model: "current"}, valid: true, counts: {errors: 0, warnings: 0}}`
          - 退出码 SHALL 为 0

          #### 验证失败时显示错误

          - 模型语法错误
          - 运行 `xirang arch check`
          - 默认在 stderr 显示具体错误，JSON 对象的 success 为 false，diagnostics 给出原因和下一步
          - 退出码 SHALL 为非零

          #### 检查 precedes cycle

          - 模型包含 precedes cycle: A → B → C → A
          - 运行 `xirang arch check`
          - SHALL 检测到 cycle
          - SHALL 输出错误 "Precedes cycle detected: A → B → C → A"
          - precedes relations MUST 形成 DAG

          #### 检查 containment cycle

          - 一个非根 Element 的 parent chain 形成 cycle
          - SHALL 检测到 containment cycle 并输出错误

          #### 检查非根 Element 恰有一个 parent

          - 一个非根 Element 没有 parent
          - SHALL 输出 "Element <id> has no parent" 类错误

          #### Semantic Model snapshot 不被修改

          - 执行任意 `arch check`
          - command SHALL NOT 写入 current Semantic Model、Contracts 或 change artifacts

          #### 不接受 Change 或 Delta 选择

          `arch check --delta anything.c4 --json` 与 `arch check --change sample --json` 均非零退出，返回一个带诊断的失败对象，不读取所指路径或 Change，不写入模型。
  element:archive-role:
    declaration:
      identity: archive-role
      kind: element
      parent: agent
      title: Archive Role
      definition: Archive 是 Agent 按用户决定编排交付或放弃的工作身份。它核实交付前应告知的事实与授权，调用 CLI 封存，按实际回执处理新交付的提交与后续工作。它不重新判定目标语义、执行独立评价或代替 CLI 转换状态。
    sections:
      - name: 通过 CLI 编排 Closure
        body: |-
          Archive Role SHALL 明确目标 Change 和用户授权。默认交付，名称不明时询问。用户明确要求放弃时直接进入放弃流程，目标不明可交互选择或询问。已归档时只查询既有位置。交付使用 `xirang archive "<change-name>"`，放弃加 `--abandon`。需要确认时只在用户已批准相应情况后使用 `--yes`。归档期间保持相关路径独占。交付因范围外未提交改动受阻时，只单独提交可确认属于本 Change 的实现，无关工作留给其所有者；不能区分时停止。

          取消、失败或仅返回既有位置时报告结果并停止。放弃只按实际回执报告留档位置、已知进度及 Exchange 提醒，不进入交付检查、提交、合并或清理。
      - name: 限定 Closure 制品处理范围
        body: |-
          新交付成功后，Archive Role SHALL 依据实际差异、归档位置与回执列出的本次移动记录（JSON 为 `data.movedRecords`） 单独提交模型同步、Change 与移动的 Record，包含被跟踪的活动路径删除。保留无关暂存和工作区改动，归属不明时停止。不保存 Record 正文基准或独立克隆比对，不查已删除或改名 Record 的历史绑定，其处置由移动、改名或删除者负责。

          提交说明遵循 `git.commitGuide`，取材于本次实际内容、提案和必要的设计。逐文件指导下归档目录与模型同步各列一项；指导不列文件时不额外生成清单，不复述整个基线以来的实现。没有可读指导时按常规简述。提交失败报告“已归档、未提交”，保留归档，不重跑归档或合并。提交成功后按回执中的 `archive.after` 和实际提交继续，报告执行结果。

          交付摘要说明 Change、schema、归档位置、实际整体 Review 状态、模型同步结果，转达 CLI 警告和 Exchange 提醒。区分取得整体评价、用户要求跳过和未取得。只报告有依据的审查与测试事实，不把提交、合并或分支删除归于 CLI。核心模板不设 Archive Commit、Agent Git Follow-up、Merge Strategy 或 Cleanup Responsibility 行；不另行安排归档准备、合并说明或事后 Git 核对。
      - name: 不重新判定目标语义
        body: |-
          Archive Role SHALL NOT 重新判定 Change 的目标语义。

          - **Agent 编排已验证 Change**
            - Closure 消费 Semantic Delta
            - Agent 使用既有目标而不改写意图
      - name: 不替代 CLI 原子转换
        body: |-
          Archive Role SHALL NOT 手工重做 CLI 提供的原子状态转换。

          - **Closure 需要改变规范状态**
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

          旧版活动质量记录无法解析，用户没有要求跳过整体 Review，也无其他可靠的审查依据。Agent 说明诊断和无法确认的审查情况，询问是否仍要交付。用户明确批准原样封存且其他交付条件均满足，归档保留原始记录，不将未知状态报告为已审查。

          #### 交付后提交被拒

          正式归档成功，Git 拒绝提交。报告已归档、未提交及原因，保留原归档，未进入合并清理。再查询返回已有路径时，不重新发起归档提交或重放 Hook。
  element:artifact-workflow-commands:
    declaration:
      identity: artifact-workflow-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Artifact Workflow Commands
      definition: Artifact Workflow Commands 是建立和查询活动 Change 的 CLI 能力。它管理创建边界，按统一制品依赖呈现当前状态、进度与缺口，与静态写作指导及独立评价内容分开。
    sections:
      - name: Scope and Non-goals
        body: 命令面 SHALL 负责创建 Change、报告制品依赖和实现推进概况；不生成写作指导或独立 next 命令。
      - name: Business Logic
        body: |-
          `new change` SHALL 通过程序化创建能力校验 kebab-case 名称及唯一性，在项目的 `.xirang/changes/<name>/` 按需创建父目录和活动目录，建立稳定 UUID 与 Exchange owner，按 `--description` 写 README.md。创建不加载制品定义，身份资料不计入形成制品。Windows、macOS 与 Linux 使用平台路径 API，名称不是路径。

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
  element:assignment-commands:
    declaration:
      identity: assignment-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Assignment Commands
      definition: Assignment Commands 是以 Change 实施基线和实际 Git 检出为依据的委派与改动查询能力。它在 Exchange 建立和复核 Review 与 OPT 委派，为受托者指明工作位置，并提供改动路径导航。命令位于 `quality` 命令组；基线记录、意见导入与 Quality 状态查询由 [Quality CLI](element:quality-cli-gate) 承担。
    sections:
      - name: Scope and Non-goals
        body: Assignment Commands SHALL 以活动 Change 的实施基线提供 `quality assign`、`quality open` 和 `quality changed-files`。创建委派只写本地 Exchange，打开与查询保持只读。审查充分性、工作授权和流程选择由 Agent 判断。
      - name: Business Logic
        body: |-
          **位置与身份**

          主 Agent 在实际受审或优化检出运行 `xirang quality assign <change> review --project-root <root>` 或 `xirang quality assign <change> opt --project-root <root>`，以标准输入提供一个 JSON 对象。`<root>` 是定位共享 Exchange 的原始项目绝对根。CLI SHALL 从当前 Git 状态取得实际 checkout、分支和 HEAD，核实它与原始工作区、该 Change 的基线及实施检出同属一个项目。路径按平台解析为实际目录，禁止用子目录冒充根。

          普通 Review、复审和 OPT 使用基线所指实施根和分支。仅提前局部 Review 使用同仓库、独立且干净的 detached 检出，HEAD 须由基线派生，可尚未合入。创建委派、首次启动和通常复核时，HEAD 须与本次工作起点相符，检出须干净，只有实施检出允许本 Change 的 `.quality.json` 尚未提交。中断的 OPT 另按接续规则复核。

          **Review 输入**

          委派声明 `full`、`early-partial` 或 `follow-up`，以及适用的改进目标或实施目标、复审对象、是否负责整体评价、应参考的评价、仓库外证据与已知证据缺口。`full` 的 `change` 覆盖改进与整体，`group` 的 `goals` 为一个或多个 Proposal 改进目标名称，`overall` 独立评价分组后的整体效果。CLI 只检查各名称为非空文本，由 Reviewer 对照提案定位。`early-partial` 的 `goals` 指定非空的实施目标编号选集，CLI 须核实每项目标在受审提交中存在且为 `[x]`，否则拒绝委派。`follow-up` 指明要复核的修正或优化改动及相应依据。

          CLI SHALL 以受审提交中的 Change 为准，检查整个任务文件的结构、引用、父子状态与跳过理由，核对早审所选实施目标存在。合法待办可以保留。缺文件、仅含修正或任务结构非法时拒绝委派。显式无目标不妨碍按改进名分组或整体评价。跳过项的历史引用仅核对格式，不作为当前目标的依据。已知缺口与证据分开登记。仓库外证据引用包含该 Change 的 Exchange 中的文件路径、取得时的提交和简短说明，CLI 校验文件存在和提交可解析，可信度与适用范围由 Reviewer 判断。被引用评价须可对应到本 Change 的实际委派，按各自受审提交定位，可以早于本次委派所审的提交。

          **OPT 输入**

          委派指明是否只读，可提供范围和约束。范围缺省为完整 Change。CLI 以实施检出的当前 HEAD 为优化起点。受托者可取得相关的既有优化交付，独立取得优化依据。Opt Context 的 `related` 只包含既有 OPT 交付，不包含 Review 评价。

          **发布与复核**

          CLI 按 Exchange 的统一编号分配规则发布上下文，返回 `assignmentId` 和委派位置。创建、打开与接续三种调用 SHALL 返回同一结构 `{operation, assignmentId, role, assignment, commit, paths: {context, delivery}, checks, related}`：`operation` 为 `created`（本次新建了该编号）、`opened` 或 `resumed`，使创建的副作用在结果中可见；`checks` 给出 head、checkout、baseline 与 identity 的核对结果，接续时检出含未提交工作则为 `dirty-allowed` 并列出路径；不重复 Context 中已有的绝对路径。受托者以原始项目根、Change 名和编号运行 `xirang quality open <change> --project-root <root> --assignment <id>` 打开委派；委派类型由委派本身决定。CLI SHALL 从所指实际检出复核身份、角色、基线、提交和适用范围；提前局部 Review 还核对 detached Review Change 与实施 Change 的 identity 和 Context 一致。实施 HEAD 可以前进，但身份必须相同。身份缺失或冲突时不得发布或读取可用委派。返回此次委派的工作位置、实施基线、目标提交、角色与模式、范围、相关资料和交付位置。打开委派不要求受托者先知道实际检出。受审内容与委派目标取自同一提交。

          **接续 OPT 原委派**

          主 Agent 明示恢复时，受托者使用 `xirang quality open <change> --project-root <root> --assignment <id> --resume`。该选项只用于打开尚未交付的 OPT 原委派。CLI SHALL 复核原始项目、Change、实施基线、实际检出根和分支、角色与授权。改进委派允许 HEAD 为原优化起点或其后代，允许存在未提交工作。返回原上下文，并分开给出当前 HEAD 和未提交路径，覆盖暂存、未暂存及未跟踪的改动。只读委派仍要求原起点和通常的洁净状态。

          恢复查询不写入状态，不换号或改变原优化起点、范围和约束。提交关系与现场差异供 Agent 核实归属，不证明改动来自本次委派。

          **改动路径**

          `xirang quality changed-files "<change>"` SHALL 返回基线 commit 到 HEAD 的已提交改动与当前未提交改动的并集（仓库相对路径、去重），不返回 diff 内容。每个文件标明状态：`M`（修改）、`A`（新增）、`D`（已删除）或 `?`（未跟踪），来源 `origin` 为 `committed` 或 `uncommitted`，类别 `category` 按显式路径前缀确定：`.xirang/changes/<change>/` 下为 `change`，`.xirang/model/` 下为 `model`，其余为 `project`。默认文本每行为状态与路径；JSON 的 `data` 为 `{baseCommit, head, files}`，`files` 每项为 `{path, status, origin, category}`，无改动时为空列表。路径集可能包含 Change 的 `.quality.json`；Optimizer SHALL 使用 Opt Context 的 `related` 取得既有优化交付，不打开混合 Review 与 OPT 历史的原始 `.quality.json`。上述命令均支持 `--json`；`quality assign` 的标准输入负载按输入契约读取。未取得必要输入不创建委派。
      - name: Edge Cases and Exception Handling
        body: 非 Git、活动 Change 或必要基线缺失、根或分支不符、基线提交无法解析、Git 调用失败时，CLI SHALL 报告对应原因。缺少基线时提示先记录基线。脏检出列出相关路径。非法选集、任务格式或缺失的引用定位到具体参数、任务或资料。上下文缺损、属于另一 Change 或角色、检出或 HEAD 不符合所选操作时拒绝复核。`--resume` 只用于打开 OPT 委派，不用于 Review 委派。OPT 已有交付文件、已导入或无法确认起点与当前 HEAD 的祖先关系时，均拒绝续做，保留现场。失败不得签发可用委派、改写原上下文或产生正式意见。失败原因以可区分的诊断 code 给出，至少区分 `CHECKOUT_HEAD_CHANGED`、`CHECKOUT_DIRTY`、`BASELINE_MISSING`、`EXCHANGE_MISSING`、`ASSIGNMENT_UNKNOWN` 与 `TASKS_CONTRACT_UNRESOLVED`（任务引用的 Contract 无法解析，须回到 Propose 调和），不以单一泛化 code 概括。
      - name: Key Examples
        body: |-
          以下场景 SHALL 核对委派、证据及改动的实际来源。

          #### 原始根与实施检出不同

          原始根为 `/repo`，基线记录 `feat-x` 分支和 `/repo/.worktrees/feat-x`。在该实施检出仅有本 Change 的 `.quality.json` 未提交时，以 `/repo` 创建整体委派成功。受托者从原始根读取，获得实施检出和它的 HEAD。直接在 `/repo` 创建同一整体委派被拒绝。Windows 对 `C:\repo` 和 `C:\repo\.worktrees\feat-x` 做相同判断。

          #### 提前审查与整体送审

          G1、G2 已完成，G3 与 R1 等待外部证据，G4 合法跳过。独立 detached 检出可提前审查 G1、G2，选 G3、G4 或不存在的 G5 被拒绝。实施检出可带着证据缺口请求整体 Review。两次委派均保持 G3 与 R1 待办。若独立检出有未提交的 `.quality.json`，提前审查检查失败。

          #### 任务与外部证据

          已关闭的 G1 含未处置子项时，创建委派失败并定位任务。任务合法后，引用不存在的运行日志或不可解析的证据提交仍失败。补齐文件与有效提交后，上下文保留路径、提交、说明与其余缺口。

          #### 无实施目标的审查

          受审提交中的 `demo` 只有 `## Goals: none`。整体评价及按提案“统一判定”分组均可委派，空白组名或早审 G1 失败。追加合法 R1、R2 后仍能整体审查及复审修正，不得以 R1 冒充 G1。任务文件删除或只留修正时，旧形成标记也不能使委派成功。

          #### OPT 起点

          实施基线为 A，当前 HEAD 为 B，暂无 Review 意见。创建 OPT 上下文得到实施基线 A 和起点 B。受托者开始前切到 C，复核原委派失败。

          #### 换人接续与普通启动

          委派 7 从 C0 开始，已在实施分支提交 C1，暂存区有 B，工作区有未暂存的 C 和未跟踪的 D。普通启动失败；明示恢复时返回原编号、原起点 C0、当前 C1 和 B、C、D，原上下文不变。Windows 实施根 `C:\work\impl` 和 POSIX 的 `/work/impl` 结果一致。若 HEAD 仍为 C0 但有 B，同样只能按恢复方式读取这次改进委派。

          #### 不能接续的委派

          与 C0 分叉的 HEAD、同仓库另一检出、错误分支、已交付的 7、已导入但交付文件丢失的 7 均不能接续。只读委派从 C0 移至 C1 也不能借恢复继续。恢复失败时不新建委派或改变任何交付。

          #### OPT 历史与 changed-files

          Change 的 `.quality.json` 同时保存 Review 和 OPT 历史，并出现在 changed-files 路径列表中。Optimizer 只从 Opt Context 的 `related` 读取既有 OPT 交付；首次 Opt 时该列表为空，后续仅含 OPT 结果，不包含 Review opinions。

          #### 改动路径

          基线之后提交了 `src/a.ts` 的修改，工作区另有未提交的 `src/b.ts`，并删除了已提交的 `src/c.ts`：`changed-files` 返回 `M src/a.ts`（committed）、`M src/b.ts`（uncommitted）与 `D src/c.ts`，不含基线之前已存在且未改动的文件。本 Change 的 `.quality.json` 出现时类别为 `change`。

          #### 转移来的实现计入累计审查

          源目录有用户确认纳入 Change 的 `carried.ts`。在新 worktree 记录分支、根目录和转移提交前的 HEAD，提交 `carried.ts`，再提交 `later.ts`；工作区干净时，`changed-files` 和 Reviewer 以 `quality open` 返回的基线到 HEAD 的 diff 均包含这两个文件。重跑 baseline 不移动起点，只列出 `later.ts` 不合格。

          #### 路径集合是单个查询结果

          已提交与未提交的变动含同一相对路径，另有一条含空格的路径。在 Windows 与 POSIX 上 `changed-files --json` 均一次返回含两个不同路径的 `data.files`，路径为仓库相对的 POSIX 表示，无改动时 `data.files` 为 []。

          #### 创建副作用可见

          主 Agent 以 `quality assign demo opt` 连续两次创建 OPT 委派，两次结果分别为 `operation: created`、`assignmentId` 1 与 2。Optimizer 以 `quality open demo --assignment 2` 打开时为 `operation: opened`，结构与创建时相同；接续时为 `resumed` 并在 `checks.checkout` 中列出未提交路径。HEAD 已变时打开 Review 委派失败，诊断为 `CHECKOUT_HEAD_CHANGED`。

          #### 复审委派的类型与内容

          在符合委派条件的实施检出中，`reviewKind: follow-up` 指定非空 `subject` 与 `basis`，按复审创建委派。旧值 `reassessment`、把交付字段 `followUp` 当作类型或未指定依据时拒绝创建，不发布无效上下文。
  element:candidate-commands:
    declaration:
      identity: candidate-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Candidate Commands
      definition: Candidate Commands 定义 `xirang candidate` 命令面的生命周期行为：`init` 创建隔离 workspace、`status` 只读报告状态、`check` 确定性只读校验并生成 reviewDigest、`promote` 在 digest 门禁与历史保留下原子替换 current Semantic Model。
    sections:
      - name: Scope and Non-goals
        body: Candidate 命令 SHALL 管理隔离的 Build 起点、状态、只读校验和经确认摘要约束的原子提升，历史和确认来源不充当 current Semantic Model。
      - name: Business Logic
        body: |-
          `xirang candidate init` SHALL 根据一个明确的起点创建唯一 active `.xirang/candidate/` workspace：current Semantic Model、clean skeleton 或用户指定路径。

          clean 只建立 `candidate.yaml`、`build.md` 和三个空分区，不预写语义对象或推断业务。current 按逻辑分区复制已有源字节和身份，允许空目录缺失；元数据只保存规范的项目相对路径。

          candidate status SHALL 只读报告 active workspace 是否存在，存在时给出 starting point、`completeness`（`complete` 或 `incomplete`，后者列出缺失的必需文件或目录，例如缺少 `candidate.yaml`）、各分区文件数 `counts` 与 `validation: "not-run"`——状态查询不代替校验，不表示 Candidate 有效或可提升。`--inventory` SHALL 另列分区文件清单、history count 与 disk usage；默认不输出逐文件清单或重复的继续、重启指导。不存在 Candidate 时 SHALL 成功返回不存在状态，不以空 stdout 代替查询结果。查询不修改 Candidate、current Semantic Model 或 history。

          `xirang candidate check` SHALL 只读校验 `candidate.yaml`、`build.md`、三分区的规范表示与完整语义闭包。Candidate 可没有来源快照，或仅有一份 `records/<原始文件名>`。来源身份只由快照原名表达，`candidate.yaml` 不含来源字段。按 Record 的文件名规则和精确大小写识别，按 UTF-8 原始字节解析，允许来源格式接受的换行。必须是合法 Build 上下文。将每个已确认结构对象和明确字段与 Candidate 比对，`removed: true` 必须不存在。对象缺失、字段不符、删除未落实均报告具体差异。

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

          - 带确认记录来源的 Candidate 成功 promotion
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
  element:change:
    declaration:
      identity: change
      kind: element
      parent: semantic-objects
      title: Change
      definition: |-
        Change 是经用户授权、以一项或多项改进为目标的项目演进单元。这些改进共同构成一个交付整体。

        Change 由 Change Plan 与 Semantic Delta 组成。Change Plan 表达本次演进的意图、解决方案与落实安排；Semantic Delta 表达本次演进引起的 Semantic Model 变化。
    sections:
      - name: 由 Delta 与 Plan 共同组成
        body: 每个 Change SHALL 以一项或多项改进为交付整体。[Change Plan](element:change-plan) 规定本次要达成的成果和约定的落实要求；[Semantic Delta](element:semantic-delta) 只与当前模型一起确定唯一的 Expected Semantic Model。实施须同时满足两者各自范围内的承诺。
      - name: Change Artifacts
        body: Change Artifacts SHALL 仅包括直接承载 Plan 的 `proposal.md`、`design.md`、`tasks.md` 和表达 Semantic Delta 的制品。空差量以 `.delta-noop` 表明已完成，不产生模型操作。只读预览不作为制品。形成依据、质量记录与本地交接资料分别承担决策、独立评价及协作职责，绑定或共同封存不改变这一边界。
      - name: 与确认意图一致
        body: Plan 与目标模型 SHALL 共同忠实表达已确认意图。实质冲突意味着 Change 未就绪；依据已确认意图修正不符的一方，依据不足时请用户裁决。不以模型推导规则决定用户意图。
      - name: Key Examples
        body: |-
          形成与落实 SHALL 同时检查改进和项目要求。

          #### 方向相反

          用户要求版本漂移只告警、不阻断操作。提案与方案准确，Delta 要求阻断，须修正 Delta 后再实施。

          #### 符合模型但不符合本次决定

          本次约定不引入新依赖。实现满足目标模型但引入了新依赖，实施仍不合格；本次约定本身不限制以后的演进。
  element:change-archive:
    declaration:
      identity: change-archive
      kind: capability-specification
      parent: change-closure
      title: Change Archive
      definition: Change Archive 是 CLI 结束活动 Change 的统一能力。交付在一次调用内同步模型并封存原始制品，放弃仅封存。正式封存后独立处理本次本地资料并报告实际结果。实施评价、用户授权判断及后续 Git 操作不属于此能力。
    sections:
      - name: Scope and Non-goals
        body: "`xirang archive <change>` SHALL 原样封存活动 Change 及其绑定 Record，结束活动状态。默认交付应用 Semantic Delta，显式 `--abandon` 只封存。两者均不以 Review、OPT 或质量记录为归档前提。已有的质量记录随 Change 原样封存，版本或内容不参与归档判定。CLI 不推断实施完成或生成验证证据、呈现制品。CLI 不暂存、不提交、不接收提交说明参数，不合并、切换或删除分支，不清理 worktree。"
      - name: Business Logic
        body: |-
          可直接指定 Change，也可在交互终端选择活动目录（排除归档）。JSON 模式即使在终端也不选择或询问。非交互调用 SHALL 显式指定 Change 名，需要确认时还须提供 `--yes`。交互确认默认不继续。缺少所需输入、拒绝或回车均不写模型或移动制品。`--yes` 只代替交互确认，保留警告和进度提示。

          **交付（`default`）。** 在实际交付检出核实 Git 仓库，校验 Delta、完整目标模型和写入前基准。首个 Change 可从合法空基准交付完整目标，损坏的已有模型不是空起点。写入前检查未提交改动，只排除本 Change 目录及其绑定 Record；存在其他未提交路径时拒绝并列出路径。通过检查后在同一次调用中应用待写模型单元并将原始制品移至 `.xirang/changes/archive/YYYY-MM-DD-<change>/`。没有模型差异时只封存。Git index 和 HEAD 保持不变。

          交付前 SHALL 按[任务文件](element:tasks-document)的实际声明与处置判断待办，明确无实施目标时仍核对修正：

          | 任务状态 | 写入或移动之前的处理 |
          | --- | --- |
          | 文件不存在，或有效清单中两组均无待办 | 不触发任务确认。合法跳过不是完成，也不属待办。 |
          | Goals 或 Required Corrections 有待办 | 分组提示实际待办数，合并询问是否继续；任一组单独有待办也须确认。 |
          | 已有清单无效或不可读 | 报告问题和完成度无法可靠判断，询问是否继续；部分解析或零待办不能免除确认。 |

          **放弃（`abandon`）。** 无需 Git，不检查制品完成度或 Delta 合法性，不应用 Delta、不回退或合并实现。任意进度均可封存。能核实普通目标已有勾选时，先提示 `tasks.md` 中已勾选目标数与目标总数，不据此推断 Apply 阶段或代码完成度。只询问一次是否放弃，不因任务状态或进度不可用追加交付确认。将活动目录原样移至 `.xirang/changes/archive/abandoned/YYYY-MM-DD-<change>/`，不补写状态文件，不进入交付后的 Git 流程。

          **封存与回执。** 两种模式均 SHALL 将当时绑定的活动 Record 原样移入该 Change 的归档目录，未绑定的 Record 不变。只核对路由头和移动路径，不验证正文或落实情况。Windows、macOS、Linux 按路径组件构造目的目录，保留文件内容和链接类型，文本 Record 不区分 LF 与 CRLF；POSIX 还保留目录项及链接目标的原始字节和目录权限。

          正式封存成功后，在同一次调用中按本次正式日期和 Change 名在原始工作区处理本次 Exchange 和独立容量提醒，先于归档后的 Git 操作。返回实际归档位置、模式、`archive.after` 内容及必要诊断，不含 Git 提交哈希。确实移动 Record 时默认回执列出本次移动的准确文件名，JSON 以 `data.movedRecords` 交付，无移动时省略。活动目录不存在且能定位已完成的归档时，只返回已有位置及已归档标识（JSON 为 `data.alreadyArchived:true`），不重复同步、处理 Exchange 或交付 Hook。
      - name: Edge Cases and Exception Handling
        body: |-
          两种模式新归档均 SHALL 在任何写入前读取 `archive.after`。读取失败时报告错误，保留 current Semantic Model、活动 Change、绑定 Record 与 HEAD，修复或禁用扩展后可重试。仅新归档成功时交付预读内容。查询既有归档既不读取也不交付。

          交付 SHALL 在写入前拒绝完全空的 Change，提示补充实际制品。完全空指 Change 目录树不存在用户创建的 Change 制品，仅有空目录或根层框架控制文件 `.change-instance-id`、`.git-isolation.json`、`.quality.json`，没有绑定 Record 且没有待写模型单元。仅缺少 Delta 或 `tasks.md` 不构成完全空；放弃可封存空目录。非 Git 仓库不能交付。独立 `xirang sync` 为未知命令；`--quick`、`--no-sync`、`--no-validate`、`--no-verify` 为未知选项，不提供兼容别名。

          缺少工作区、找不到 Change、目标目录冲突或权限错误时给出具体诊断，不覆盖其他归档。某份活动 Record 的路由头不可解码为 UTF-8 或元数据无效时，文本与 JSON 调用均给出警告，按非本次绑定处理，保留该 Record 活动；此处理只适用于 archive，`record status` 等入口仍报错。绑定 Record 为符号链接、逃逸受控根目录或与归档目录中已有文件冲突时，拒绝并指出该 Record，不改动 current Semantic Model 或活动制品。

          同一工作区的交付和放弃 SHALL 互斥进入写入与补偿阶段；遇到另一次归档正在提交时拒绝写入并提示重试。调用方保持本次 Change、绑定 Record、归档路径及要写入的 current Semantic Model 文件由归档命令独占。CLI 不协调不遵守约束的外部写入。拒绝目标冲突，不把可识别的半成品当作成功归档。

          同一进程内，正式写入、Change 或绑定 Record 移动失败时，撤回本次写入和已完成的移动，恢复活动原件，可重试。回滚自身失败时报告实际错误，不宣称恢复成功。进程被强杀或断电后不维护恢复日志，不承诺下次调用自动恢复、续跑或回滚；对照 Git diff、实际模型、Change 与活动记录核实现场，不整体覆盖无关改动。

          正式封存成功后，私有副本或写锁清理失败只告警。没有本次 Exchange 不影响成功；无法核实原始根、目标已存在、移动或统计失败时保护原件并独立警告，不覆盖、不撤回正式结果、不阻止后续操作。文本与 JSON 调用均可取得已确定的容量提醒及警告。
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

          存在 `tasks.md` 但内容无法按 UTF-8 解码。不以零待办继续交付。非交互无 `--yes` 时不写入；用户确认后，警告仍可见，原文件字节随目录封存。

          #### 查询和本地留档

          在实施检出新交付或放弃后，原始工作区另有同日期同名的 Exchange 归档。正式回执和本地冲突警告均可取得，原件未被覆盖。查询这次正式归档只返回既有位置，不再移动、统计或触发 `archive.after`。

          #### 归档前读取失败

          已启用扩展声明的 `archive.after` 文件缺失：交付与放弃均不归档，不移动绑定 Record 或提交。恢复文件后重试成功，再删去该文件并查询既有归档，仍返回归档位置，不交付 hook。

          #### 完全空的 Change

          Change 仅含空目录、根层框架控制文件 `.change-instance-id`、`.git-isolation.json` 或 `.quality.json`，没有绑定 Record 且没有模型写入：交付被拒绝，模型、活动目录、归档目录和 Git HEAD 不变，不添加归档标记；`--abandon --yes` 可原样封存。只有一份 proposal.md、没有 Delta 或 tasks.md 的 Change 不因本规则被拒绝。

          #### 放弃 change-a

          tasks.md 中已有 2/5 个目标勾选完成时，先提示 2/5，再询问一次「放弃 change-a 并将其归档？[y/N]」。选择 N 或直接回车，Change 继续活动；--abandon --yes 仍提示 2/5，然后直接封存，不再询问。

          #### 没有任务文件也可放弃

          无 tasks.md 且 Delta 无法解析，仍可在确认后放弃。不声称实现尚未开始，不修改模型、分支或工作树。

          #### 移动失败与中断不同

          交付在模型写入后移动失败：本次调用撤回模型写入，活动目录保持原样。若写入后进程被杀且留下同名未完成标记，即使活动目录仍在，交付和放弃均须拒绝继续，提示检查工作区，不自动恢复或更改模型。确认原进程已结束并检查 Git diff、current Semantic Model、活动目录与未完成归档后，可人工处理残留。若决定保留遗留模型写入及完整活动 Change，并人工清除未完成归档及其标记，再执行 `--abandon` 只封存活动 Change，不回退保留的模型写入。

          #### 提交后的清理或回执失败

          成功封存后，私有源副本或 Record 写锁清理失败只报告警告且仍返回本次回执，不撤回已封存的 Change 或已写入的模型。若未收到成功回执，而活动目录不存在且可定位已完成的归档，重试只返回已有位置，不再次应用 Delta。若目的目录仍被标记为未完成，不返回成功回执，提示核对工作区。

          #### 同一工作区竞争交付

          一个交付调用正在写入 current Semantic Model 时，另一个归档调用（即使针对另一 Change，或对同一 Change 执行放弃）不得进入写入阶段；后者失败并可在前者完成后重试，不撤销前者的写入，也不创建第二个归档结果。

          #### Windows 上按结果留档

          从 Windows 项目路径归档同一份制品时，交付使用 archive 下的日期目录，abandon 使用 archive 下的 abandoned 子目录；两者均保留制品内容。

          #### 绑定 Record 随 Change 封存

          Change C 绑定 r1、r2，另有未绑定的 r3。以交付或放弃方式归档 C 后，r1、r2 原样位于 C 的归档目录且不再出现在 `xirang record list` 中；r3 仍为活动记录。归档不对记录内容执行目标结构比对。

          #### Record 移动失败时一并撤回

          默认交付已写入模型并移动 Change 后，移动 r1 失败：本次调用撤回模型写入与 Change 移动，C 与 r1 均保持活动，可重试。

          #### 其他未提交改动阻止交付

          默认交付 C 时，工作区除 C 的目录与绑定 Record 外还有未提交的 `src/util.ts`：CLI 拒绝并列出 `src/util.ts`，模型、C 与 Record 均不变。Agent 把它作为实现提交后重跑，交付成功。

          #### CLI 成功不代表 Git 提交

          交付成功返回归档位置与模式，确实移动记录时给出 movedRecords；调用前后的 HEAD、index 不变。CLI 不返回提交哈希，后续 Agent 提交被拒也不改变既有归档。查询该归档只返回已有位置。

          #### 放弃不提交

          `--abandon --yes` 封存 C：不创建提交，输出附带注明 abandon 的 `archive.after` 内容。

          #### 非法跳过不能免除交付确认

          `tasks.md` 只有 `- [-] G1: Windows CI`，具备 Contract 和 Verify 但缺少 Skip 理由。其余交付条件满足时，交付报告清单无效、完成度无法可靠判断。即使待办数为零，拒绝、直接回车或非交互未传 `--yes` 均不写模型、不移动 Change 或绑定记录。传入 `--yes` 时保留警告并继续。改为合法跳过后不询问。对同一无效清单执行 `--abandon` 只保留放弃确认。

          #### 终端上的非交互放弃

          在 TTY 调用 `xirang archive --abandon --json`，未给名称则不选择；给定名称而仍需确认时不询问。两者均失败，无移动或模型写入，分别指出缺项或要求询问用户、同意后用 --yes 重试。

          #### 仅凭本次回执安排提交

          Windows 或 POSIX 上交付 demo，绑定 a.md、b.md，另有未绑定 c.md。默认回执列出实际归档位置和 a.md、b.md，JSON 的 data.movedRecords 也只含这两个文件名。仅查询已有位置时 success 为 true 且 alreadyArchived 为 true，不报告新移动，不再次执行交付后的提交或合并。
  element:change-closure:
    declaration:
      identity: change-closure
      kind: element
      parent: change-realization
      title: Change Closure
      definition: Change Closure 是按用户授权结束活动 Change 的阶段。交付应用通过校验的目标并封存，放弃只留档。本阶段协调 current Semantic Model 与制品的共同失败处理、独立的本地资料归档和交付后的交接，不代替实施判断或提供历史撤销。
    sections:
      - name: 原样归档 Change 制品
        body: Change Closure SHALL 原样封存活动 Change 和当时仍绑定的活动 Record。只核对移动所需的绑定和路径，不复核记录落实情况；未绑定记录保留活动。封存不创建、重算或覆盖其他制品，目录内已有文件随目录原样移动。
      - name: 收束模式与授权
        body: |-
          Change Closure SHALL 通过同一归档入口响应用户明确授权的交付或放弃。交付前按 [Change 制品边界](element:change) 核对完整性、两组任务及子项、整体 Review 情况。说明不完整的制品、待办与已知原因、合法跳过及其原因，以及既未取得也未经用户要求跳过的整体 Review。清单无效或不可读时说明无法可靠判断。有上述缺口时须在用户知情后取得继续交付的确认；已授权的跳过不需再次批准。未获授权不写模型或移动制品。归档本身不以独立审查或优化为条件。

          交付校验并应用 Delta，封存至 archive 的日期目录。放弃在任意进度下均可选择，只提示可核实的已勾选目标进度，确认后封存至 archive/abandoned 的日期目录，不应用 Delta、不回退实现、不触发合并或清理。需要 CLI 确认时默认不继续，`--yes` 可代替交互但保留提示。
      - name: 交付与失败边界
        body: |-
          交付 SHALL 在一次调用内核实 Delta、完整目标和写入基准，应用实际模型差异并完成正式封存。归档范围外的未提交改动阻止交付。预览和交付使用相同的 Section 解释，仅检查本次新增和修改的目标 Section 正文是否为空；保留作者的 Markdown。非法操作在写入前拒绝。尚未建模时只有完整合法的首个目标可建立模型，放弃不创建 current Semantic Model 目录。

          发生可捕获的正式移动失败时，撤回本次模型写入和移动，保留活动 Change、绑定 Record 和非本次创建的目录。不承诺跨进程恢复。交付或放弃正式封存成功后，在同一次调用内以同一日期和名称在原始工作区独立归档本次 Exchange，报告容量提醒；本地失败保留原件、给出警告，不撤回正式封存。仅查询已有归档不重做收束。

          归档命令不执行 Git 提交。新交付由 Archive Agent 单独提交本次模型同步、Change 与绑定 Record 的归档及活动路径删除，排除无关工作。提交成功后才按实际回执和提交继续合并与清理；失败保留归档并报告已归档、未提交。成功交付后的业务修改须另起 Change，即使恢复旧行为也保留期间其他改动与归档历史，不提供撤销归档命令。
      - name: Key Examples
        body: |-
          以下结果 SHALL 以实际制品和工作区为准。

          #### 原件随行

          C 含已有旧版呈现文件，绑定 r1，r2 未绑定。交付或放弃后原文件字节不变，不生成其他呈现文件；r1 随 C 封存，r2 仍活动。若 C 原本没有呈现文件，结果也没有。

          #### 正式封存与本地资料分离

          在实施 worktree 交付。绑定记录移动失败时，模型和本次移动一并撤回，原始工作区的 Exchange 不动。正式封存成功而原始工作区的本地目标已占用时，保留原件和既有目标，报告本地警告，仍可提交交付结果；不等合并后再处理本地资料。
  element:change-implementation:
    declaration:
      identity: change-implementation
      kind: element
      parent: change-realization
      title: Change Implementation
      definition: Change Implementation 是依据完整 Change 落实项目、验证结果并处理发现的阶段。Apply 与 Quality 提供实际实现、独立意见和验证依据，主 Agent 据此判断完成并交接。将目标语义写入 current Semantic Model 和封存 Change 属于 Change Closure。
    sections:
      - name: 实现并独立验证目标状态
        body: |-
          Change Implementation SHALL 结合当前实现落实约定方案、Change Plan 的本次要求和 Expected Semantic Model 的全部适用承诺。Apply 负责实施与测试，遵循适用的验证要求，按风险选择方法、范围与深度，核实各项改进及共同效果是否在预期使用场景下满足用户意图。验证投入不改变实现目标。遇到待决设计问题，优先推动解决，暂停依赖该决定的实施和追加验证，继续不受影响的工作。受审工作先提交，所需测试通过后进行独立 Review。必要证据暂不可得时可以先审，明确缺口并继续补证。已完成且可独立验证的实施目标可按收益提前独立审查，但局部评价不代替对累计结果与集成效果的判断。

          主 Agent SHALL 收齐并核实请求的评价，按整轮调查发现及同机制影响，解决已证实的偏差。整体 Review 处理后可委派 OPT，在保持行为的前提下独立改进、验证并分项提交。修正和累计保留的优化分别依据各自的项目指导、实际影响、风险和证据决定是否独立复审。Quality 按委派保留与提交及范围关联的原始评价、优化交付或确未执行的理由，Git 承载实际修改和恢复。

          主 Agent SHALL 在约定成果及组合效果已有可信依据、计划与模型要求均已满足、实施目标与 Required Corrections 均已完成或经用户明确跳过、已取得至少一次独立整体 Review 或用户明确要求跳过、所有已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时，判断实施完成。OPT 可选。完成后在总结前遵循 `apply.after`，按授权交接。
      - name: 不在本阶段更新 current Semantic Model
        body: Change Implementation SHALL NOT 将 Semantic Delta 应用于 current Semantic Model，也 SHALL NOT 关闭 Change。完成实施后，Change 仍为活动状态，直至用户授权的归档成功。
  element:change-realization:
    declaration:
      identity: change-realization
      kind: element
      parent: realization-process
      title: Change Realization
      definition: Change Realization 是形成、落实并结束单次 Change 的过程。它通过形成和实现推进目标交付，以归档完成模型应用与收束；也允许用户在不继续推进时封存活动 Change，而不把未交付意图写入 current Semantic Model。
    sections:
      - name: 按形成、实现、收束推进
        body: Change Realization SHALL 按实际形成路径组织 Change，通常经实现与质量评估后由一次归档应用 Semantic Delta 并封存。用户也可在知悉未完成工作与审查情况后明确要求直接交付，或在任意阶段明确选择放弃，仅封存活动 Change。实施完成不授予归档权限，归档结果不证明实施或验证完成。
      - name: 保持实现与模型一致
        body: 实现与验证 SHALL 以 [Change Plan](element:change-plan) 的本次要求和 Expected Semantic Model 的适用承诺为依据，核实改进及组合效果，已证实的偏差须通过修正实现或修订 Change 解决。交付只将通过模型校验的目标写入 current Semantic Model；放弃不改变 current Semantic Model，不回退已有实现。
  element:change-sync:
    declaration:
      identity: change-sync
      kind: capability-specification
      parent: change-closure
      title: Change Sync
      definition: Change Sync 是交付归档内部将三分区 Semantic Delta 应用于 current Semantic Model 的能力。它编译完整目标、验证并只写实际变化的模型单元，在本次调用内与封存共同回滚；它不提供独立 CLI 入口，也不管理 Quality 记录。
    sections:
      - name: Target compiler 清空 Contract 时保留 Element Declaration
        body: |-
          当一个 当前 Semantic Model 中的 Element 的全部 Sections 均通过 change-local `REMOVED Sections` 被显式删除，且 target 中没有剩余、ADDED 或 MODIFIED Section 时，Target Semantic Model compiler SHALL 只清除该 Element 单元正文中的 Contract，保留同一单元中的 Element Declaration（identity、kind、parent、title、definition 不变）。

          对于 contract policy 为 `optional` 的 Element Kind，序列化后 Element 单元 SHALL 只含 Declaration（declaration-only 单元）；对于 contract policy 为 `required` 的 Element Kind，Target Semantic Model validation SHALL 因 `ELEMENT_CONTRACT_MISSING` 失败。

          只有 change-local 显式声明 `REMOVED` Element Declaration Entry，且删除后 containment 与 relationships 等依赖校验通过时（Element 的 Contract 随宿主单元一并删除），atomic writer SHALL 才允许删除整个 Element 单元。

          - **全部 Sections 被删除（optional kind）**

            - 当前 Semantic Model 中的 Element 的 Kind contract policy 为 `optional`
            - change 对其全部 Sections 声明精确 REMOVED operation
            - target 没有新增或修改 Section
            - compiler SHALL 保留该 Element 的 Declaration 与稳定 identity
            - SHALL 序列化为只含 frontmatter Declaration 的 declaration-only 单元（正文不含 `## Contract`）

          - **全部 Sections 被删除（required kind）**

            - 当前 Semantic Model 中的 Element 的 Kind contract policy 为 `required`
            - target 中该 Element 没有任何 Section
            - Target Semantic Model validation SHALL 返回 `ELEMENT_CONTRACT_MISSING` error
            - sync SHALL 失败且不写入该清空后的 target 状态

          - **显式删除 Element Declaration 且依赖校验通过**

            - change-local 对某 Element 声明显式 `REMOVED` Element Declaration Entry
            - 删除后无 surviving descendants、relationships 引用该 identity（Contract 随单元一并删除）
            - atomic writer SHALL 删除整个 Element 单元（Declaration 与 Contract 一并移除）

          - **显式删除 Element Declaration 但存在未处理依赖**

            - change-local 声明 `REMOVED` Element Declaration Entry 但该 Element 仍有 surviving children 或 relationships
            - validation SHALL 返回全部 unresolved dependencies
            - MUST NOT 级联删除该 Element 单元

          - **删除不完整**

            - 当前 Semantic Model 中的 Element 仍有剩余 Section
            - compiler SHALL 保留该 Contract 正文
            - SHALL NOT 因 Section 数量减少而推断 whole-Contract 或 whole-Element removal

          - **删除存在未处理依赖**

            - removed element 仍有 surviving descendants、relationships 或其他 references
            - SHALL 返回所有 unresolved dependencies
            - MUST NOT cascade delete

          - **严格 removal**

            - removed element 仍有 surviving descendants 或 relationships
            - SHALL 阻止 sync
            - MUST NOT cascade delete
      - name: Scope and Non-goals
        body: 同步 SHALL 仅作为交付归档的内部操作，不单独选择 Change，不提供独立命令；不执行测试、不改绑测试或 Review、不改写 Quality 记录。
      - name: Business Logic
        body: |-
          同步 SHALL 从同一基准快照解析三分区 operation，物化完整目标、构建 identity 索引与差异、联合校验 syntax、identity、contract policy、引用及目标完整性，写入前复核 current Semantic Model 指纹。只写有差异的单元；不同实体类型的同名 identity 分开路由。未提及的分区不变，无 operation 不写。合法且目标已完全体现在 current Semantic Model（包括 REMOVED 已不存在）时无需重写；不能用 identity 相同掩盖内容冲突。

          按完整 Section target 与 normalized identity 查找应用 ADDED/MODIFIED/REMOVED，不把冲突 ADDED 当修改；MODIFIED 不保留目标未包含的内容（包括示例）。拒绝 RENAMED，引导移除旧项并新增。按方向和 kind 识别 Relationship，仅允许新增或移除并检查端点。创建 Contract 时保留投影的语言策略、规范标题、identity 与代码记号，不向无关 Section 注入内容。

          交付 SHALL 与预览按同一 Markdown 边界识别操作、正文和示例。映射后仅按 current Semantic Model 规则检查新增或修改 Section 的完整目标正文；保留原始 Markdown 而非校验提取的文字。交付后回读的 Section 与案例同预览一致。

          已初始化且 current Semantic Model 没有语义内容时，交付 SHALL 以空实体集为基准，对整个 Delta 的应用结果执行完整模型校验。写入前复查基准内容与受管路径安全；只新增安全的空分区目录不使基准过期。通过门禁后按实际目标单元写入，不为保留目录生成 `.gitkeep`；预览和失败的准备不创建 Semantic Model 目录。

          重写已有 Element Declaration 或 Element Kind 所在单元时，SHALL 按实体类型与 identity 从当前 Semantic Model 带回已有未知顶层键及值，包含只改 Section 的宿主。Delta 的未知字段不覆盖、删除或添加用户元数据，也不随新增对象写入。语义比较排除这些键，但写前复核仍保护并发修改的原文件。
      - name: Edge Cases and Exception Handling
        body: 同步 SHALL 在当前 Semantic Model 基线变化、目标路径冲突、存在悬空引用、已有 current Semantic Model 不完整或不可读、空 operation block、非法记法或联合校验失败时阻止交付，指出语义单元与路径，不部分写入。没有声明操作和 Section 操作的 Element 单元仅可作为与 current Semantic Model 声明相同的导航占位，不得借此声明变更；只读变更校验与交付使用同一检查。Delta 的 Section 标题必须非空，不得附加与标题以空格分隔的 Markdown 闭合井号，以免将排版误作 identity。Section 操作正文必须归属于有效 Section，不得将非空的游离正文静默丢弃。不同平台均基于原路径组件准备与恢复模型单元。在同一次调用内，写入及其后的封存若失败，撤销已写部分，恢复原模型文件及其权限，保留预先存在的模型目录；首个模型交付失败只撤销本次写入及本次创建的目录，保留其他进程创建的目录；成功时可由目标重建索引。仅输出真实警告和错误，JSON 模式输出结构化诊断。
      - name: Key Examples
        body: |-
          目标一致性与写入边界 SHALL 可从 current Semantic Model 及活动目录检查。

          #### 旧版已同步

          旧版已应用 ADDED 单元、目标内容相同而 Change 仍活动：通过其他交付门禁后只归档，不重写 Semantic Model 文件。若同一新增 identity 内容不同则报告冲突，不封存。

          #### 基线被改写

          准备后 current Semantic Model 指纹变化：拒绝所有写入，保留当前模型及活动 Change，提示重新校验。

          #### 路径碰撞

          同名 Element 与 Kind 目标路径不同时分别保留；若两个实体实际映射到同一路径则写入前报出两者及路径。

          #### 首个 Change 交付完整模型

          setup 后尚无 current Semantic Model：同一 Delta 声明项目自己的根 Kind 和唯一根，预览通过但不写模型，通过交付门禁后可从实际写入的语义单元重读完整目标，不要求物化空分区。若非空目标无根、有两个根或引用缺失的 Kind，则拒绝交付，Change 仍活动，current Semantic Model 目录仍不存在。

          #### 空基准写入前复核

          首个 Change 从空基准准备后，另一进程只建了空的 `relationships/`：写入前复查内容未变且路径安全，继续交付，保留该目录；后续封存失败回滚也不删除它。若复查发现已加入实际语义内容，或目标路径已变得不安全，则停止，不覆盖。

          #### 保留原元数据

          `inventory` 有 `owner: supply-chain-team`、`priority: high`、`tags: [inventory, transaction]`。修改 Definition 未列这些键或只改一个 Section，交付后原值全部保留。另一对象原为 `owner: team-a`，MODIFIED 附 `owner: team-b` 仍保留 team-a；仅在 ADDED 中给出的键不落入 current Semantic Model。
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
          `xirang show <change> --editor --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 三分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息；Relationship 条目以 `source`、`kind`、`target` 三元组表达，不使用控制字符或前缀拼接的身份串。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 `diagnostics`，且 SHALL NOT 写入模型、Change 或临时文件。`--editor` 是编辑器投影，只与 `--json` 一同使用；单独使用时 SHALL 非零退出并说明须同时指定 `--json`，不静默退回普通 Show。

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

          **用词。** 输出 SHALL 沿用模型源文件的词汇：对象类型为 `entity`，身份为 `identity`，需消歧时写作 `<entity>:<identity>`；`kind` 只表示 Element Kind 或 Relationship Kind；Section 标题为 `title`，计数为 `counts`。Relationship 一律以 `{source, kind, target}` 表达，文本写作 `source --kind--> target`，箭头为真实方向；反向遍历写作 `target <--kind-- source`；不得以控制字符或前缀拼接身份串。Delta 操作保持 `ADDED`、`MODIFIED`、`REMOVED`（选中而未改动的对象为 `UNCHANGED`），其他状态枚举用小写连字符形式。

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

          查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新身份、委派上下文与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置与 completion script 等必要结果 SHALL 按命令的实际交付职责返回。

          CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。
      - name: 保持非交互输出简洁
        body: |-
          非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。

          JSON 模式 SHALL 在选择、确认、读取人工输入或启动交互式编辑器之前确定非交互策略，即使是 TTY 也不询问。缺少必要参数、确认或非交互输入时非零退出，指明缺项及取得授权后的合法重试方法，不执行待确认操作，不隐含同意或强制覆盖。命令约定的文件和管道负载不属于人工交互。默认模式按环境与命令选项决定是否交互。
      - name: 配置发现与只读检查
        body: |-
          CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

          只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；默认在 stderr 提供，JSON 模式纳入 `diagnostics`。影响所请求数据的项目配置错误及普通加载警告 SHALL 在该条诊断中直接要求 Agent 在用户尚未决定时询问处理方式，不能以回退或检查结果代替授权；与本次请求无关的配置问题合并为一条 info 诊断，给出数量并指向 `xirang config check`。
      - name: Semantic Delta 制品身份
        body: CLI SHALL 以 semantic-delta 统一标识内置 Change 制品定义中的三分区语义差量制品；状态、依赖与 hook 点名使用同一身份。`xirang hooks --read semantic-delta.before` SHALL 取得该点内容；只读查询不改写模型、Change 或配置。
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
          CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、三分区 Delta、Semantic Model 与 Candidate 源、设计记录、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，CLI SHALL 给出实际来源、原因、解析器已有的可靠位置、取得对应现行模板的方式及以下简短提示。诊断不内联完整模板，不另写 Expected 格式说明。

          项目配置按配置裁决规则处理。对其他可由 Agent 修复的制品，提示在授权内对照现行模板保留原意、修正并复检；意图无法可靠确定时先询问用户。

          CLI SHALL 保留已有的可靠行列、字段路径或字节偏移等定位信息。没有可靠位置时报告实际错误，不猜测字段或伪造位置。诊断无需推导或回显最小原文片段，不得泄露无关内容。YAML 诊断以解析器可确认的原始输入结构为界。直接书写的字段名保留原始键段。别名用作键时，消息和字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。受控写入附合法入口用法。文件原件按权限读取，受管 Record 提供受控原件读取。stdin 原文由提交者保留，CLI 无须回显、暂存或提供重取能力。解码失败不得用替换字符冒充原文，写入失败保持既有数据不变。

          CLI SHALL 统一维护与当前格式同源的模板，允许按需获取。无法可靠判定具体类型时，给出可选模板的获取途径，不声称已确定类型。未发生解析的纯列举不新增解析。成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不开放对 Quality 等内部文件的手改权限。

          全局工具配置无法解析时，按所选模式明示问题、修复提示和全局 JSON 模板获取方式，读取时提供安全默认值，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。
      - name: 诊断与下一步行动
        body: 每条警告或错误 SHALL 在诊断本身说明发生的问题与已知影响；存在针对该问题的可执行处理时在 `suggestion` 中给出，不以与问题无关的通用建议填充。默认文本与 JSON 表达相同处置边界。能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
  element:collaboration-structure:
    declaration:
      identity: collaboration-structure
      kind: perspective
      parent: realization
      title: 协作结构
      definition: 协作结构是从协作角度组织 Realization 的 Perspective。它区分承担工作与决策的 Participants、维护意图与依据的 Decision Recording、提供操作的 Interaction Surfaces、注入知识的 Extensions 和存放本地交接资料的 Agent Exchange。落实工作的阶段与顺序由推进过程表达。
    sections:
      - name: 协作结构维度组织
        body: |-
          协作结构 SHALL 明确 Participants 的授权、判断与编排职责，Interaction Surfaces 的配置、呈现与确定性操作，以及 Extensions 在框架登记点提供的阶段知识。Agent Exchange 为同一 Change 的委派、交付与证据提供独立于 Git 的本地空间，实施及审查检出共享原始工作区的资料，收束后保留本地历史。

          [Decision Recording](element:design-record) 在多个阶段之间维持当前意图与确认依据。主体、决策记录机制、界面、扩展与交接资料各自完整描述其职责和边界。工作身份可表达所承担活动的相关语义。协作结构和推进过程允许跨维度覆盖，双方均独立表达自身承诺。
  element:completion-command:
    declaration:
      identity: completion-command
      kind: capability-specification
      parent: cli
      title: Completion Command
      definition: Completion Command 定义 `xirang completion` 为 Zsh、Bash、Fish 与 PowerShell 生成/安装/卸载 shell completion 的行为：native shell 行为集成、命令结构、shell 检测、基于运行时命令树的 completion 生成、动态 completion 与错误处理。
    sections:
      - name: Scope and Non-goals
        body: "`xirang completion` SHALL 为 Zsh、Bash、Fish 与 PowerShell 生成、安装及卸载补全。脚本使用各 shell 原生触发、展示、导航和转义方式，不接管用户交互。"
      - name: Business Logic
        body: |-
          `generate`、`install`、`uninstall` SHALL 支持指定 shell 或自动检测。未指定时从 SHELL 检测，Windows 可依据 PSModulePath 识别 PowerShell。命令树由运行时反射取得，覆盖当前命令、参数和描述，不暴露退役命令。动态建议区分普通活动 Change、current Semantic Model identity 和归档位置参数；保留 shell 使用的 `__complete` 默认协议。

          `generate` 默认 stdout 只交付完整脚本，JSON 在 `data.script` 交付。安装与卸载默认无必要结果、无诊断时静默；JSON 服从单对象契约，必要的重新加载指引和显式 `--verbose` 请求的安装详情随结果交付，真实警告和错误按模式提供。不输出成功装饰或重复创建回执，非交互不显示进度。
      - name: Edge Cases and Exception Handling
        body: 显式 shell 不受支持、无法检测、操作权限不足或卸载目标不存在时 SHALL 以 1 退出并指引合法选择或解决方式。缺少配置目录时按安装目标创建。项目外动态查询不输出项目建议，保留静态补全。默认交互卸载未确认则取消；JSON 缺少必要确认时非零退出，不询问、不修改。不以 JSON 模式代替 `--yes`。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### Zsh native completion

          - generating Zsh completion scripts
          - use Zsh completion system with `_arguments`, `_describe`, and `compadd`
          - completions SHALL trigger on single TAB (standard Zsh behavior)
          - display as an interactive menu that users navigate with TAB/arrow keys
          - support Oh My Zsh's enhanced menu styling automatically

          #### Bash native completion

          - generating Bash completion scripts
          - use Bash completion with `complete` builtin and `COMPREPLY` array
          - completions SHALL trigger on double TAB (standard Bash behavior)
          - display as space-separated list or column format
          - support both bash-completion v1 and v2 patterns

          #### Fish native completion

          - generating Fish completion scripts
          - use Fish's `complete` command with conditions
          - completions SHALL trigger on single TAB with auto-suggestion preview
          - display with Fish's native coloring and description alignment
          - leverage Fish's built-in caching automatically

          #### PowerShell native completion

          - generating PowerShell completion scripts
          - use `Register-ArgumentCompleter` with scriptblock
          - completions SHALL trigger on TAB with cycling behavior
          - display with PowerShell's native completion UI
          - support both Windows PowerShell 5.1 and PowerShell Core 7+

          #### No custom UX patterns

          - implementing completion for any shell
          - do NOT attempt to customize completion trigger behavior
          - do NOT override shell-specific navigation patterns
          - ensure completions feel native to experienced users of that shell

          #### Available subcommands

          - user executes `xirang completion --help`
          - display available subcommands:
          - `generate [shell]` - Generate completion script for a shell (outputs to stdout)
          - `install [shell]` - Install completion (auto-detects or requires explicit shell)
          - `uninstall [shell]` - Remove completion (auto-detects or requires explicit shell)

          #### Detecting Zsh from environment

          - no shell is explicitly specified
          - read the `$SHELL` environment variable and extract the shell name
          - validate the shell is one of: `zsh`, `bash`, `fish`, `powershell`
          - throw an error if the shell is not supported

          #### Detecting PowerShell from environment

          - `$PSModulePath` environment variable is present
          - detect shell as `powershell`

          #### Detecting Bash from environment

          - `$SHELL` contains `bash` in the path
          - detect shell as `bash`
          - proceed with bash-specific completion logic

          #### Unsupported shell detection

          - shell path indicates an unsupported shell
          - throw error: "Shell '<name>' is not supported. Supported shells: zsh, bash, fish, powershell"

          #### Detecting Fish from environment

          - `$SHELL` contains `fish` in the path
          - detect shell as `fish`
          - proceed with fish-specific completion logic

          #### 所有 shell 暴露当前 commands

          - 为 Zsh、Bash、Fish 或 PowerShell 生成 completion
          - output SHALL 包含 `setup`、`check`、`arch check` 和 `record check` 对应的命令层级
          - SHALL 包含 `candidate` 及其 `init`、`status`、`check`、`promote` subcommands
          - SHALL NOT 包含退役命令名
          - SHALL 包含每个 current command 的 flags 与 descriptions

          #### Generated script 保持 shell-native

          - 为任一 supported shell 生成 completion
          - SHALL 保持该 shell 的 native completion primitives、escaping 和 interaction behavior
          - SHALL 从 runtime command introspection 获取 command definitions

          #### Candidate subcommand completion

          - 用户输入 `xirang candidate <TAB>`
          - shell SHALL 建议 `init`、`status`、`check`、`promote`
          - `init` SHALL complete its starting-point options
          - `check` SHALL complete `--json`
          - `promote` SHALL complete `--digest`

          #### 普通 Change ID 与 当前 Semantic Model 中的 Element identity

          - 普通 Change ID SHALL 仅建议具有 `proposal.md` 的活动 Change，不包含归档目录或历史项
          - Element identity SHALL 来自 current Semantic Model，不从 Candidate 或历史推断

          #### 归档参数补全

          - `archive` 的位置参数 SHALL 建议合法的活动 Change（包括未编写 `proposal.md` 的活动目录）及交付与放弃历史中的稳定完成项，不建议保留名称 `archive`
          - 建议 SHALL 使用无日期的原 Change 名，去重；同名活动 Change 优先于已完成历史
          - 任一历史位置存在同名未完成标记时，归档参数补全 SHALL 不建议该名称，带日期的历史补全 SHALL 不建议其回执；其他名称不受影响。读取期间发现归档已撤回时，两个补全入口均不回退到同名旧回执

          #### Project 外 completion

          - 当前目录不是 Xirang project
          - 动态 provider SHALL 返回空 suggestions（`__complete` 静默失败）
          - shell 仅提供脚本内置的 static command 和 flag suggestions

          #### Shell-specific generators

          - implementing completion generators
          - 为每个 shell 创建 generator class，实现公共 `CompletionGenerator` 接口
          - 所有 generators 消费同一份来自 introspection function 的 `CommandDefinition[]`

          #### 命令树运行时反射

          - 补全系统需要命令定义
          - 通过运行时反射函数从 Commander.js `Command` 实例反射命令树
          - 通过集中式常量合并 `positionalType` 注解
          - 不存在独立的静态 `COMMAND_REGISTRY` 数组

          #### Shell-specific installers

          - implementing completion installers
          - create installer classes for each shell: `ZshInstaller`, `BashInstaller`, `FishInstaller`, `PowerShellInstaller`
          - implement a common `CompletionInstaller` interface with methods:
          - `install(script: string): Promise<InstallationResult>` - Installs completion script
          - `uninstall(): Promise<{ success: boolean; message: string }>` - Removes completion
          - each installer handles shell-specific paths, config files, and installation patterns

          #### Factory pattern for shell selection

          - selecting shell-specific implementation
          - use `CompletionFactory` class with static methods:
          - `createGenerator(shell: SupportedShell): CompletionGenerator`
          - `createInstaller(shell: SupportedShell): CompletionInstaller`
          - factory uses switch statements with TypeScript exhaustiveness checking
          - adding new shell requires updating `SupportedShell` type and factory cases

          #### Dynamic completion providers

          - implementing dynamic completions
          - create a `CompletionProvider` class that encapsulates project discovery logic
          - implement methods:
          - `getChangeIds(): Promise<string[]>` - Discovers active change IDs
          - `getContractElementIds(): Promise<string[]>` - Discovers Element identities whose Contract is non-empty（经 Element identity 索引）
          - implement caching with 2-second TTL using class properties

          #### Type-safe shell detection

          - implementing shell detection
          - define a `SupportedShell` type as literal type: `'zsh' | 'bash' | 'fish' | 'powershell'`
          - implement `detectShell()` function in `src/utils/shell-detection.ts`
          - 返回 `{ shell, detected }`；shell 解析或支持性错误由 `CompletionCommand` 层以支持的 shell 列表报出

          #### 权限错误

          - 安装因文件权限失败
          - 显示指明权限问题的清晰错误
          - 建议使用合适权限或替代安装方式
          - 以 exit code 1 退出

          #### 安装 Fish completion

          - 用户执行 `xirang completion install fish`
          - 创建 Fish completions 目录（如不存在）并写入 completion

          #### 安装 PowerShell completion

          - 用户执行 `xirang completion install powershell`
          - 通过 `$PROFILE` 或默认路径检测 PowerShell profile 并写入 completion

          #### 自动检测 shell 安装

          - 用户执行 `xirang completion install` 而不指定 shell
          - 使用 shell 检测逻辑检测当前 shell
          - 为检测到的 shell 安装 completion

          #### 重复安装与更新

          同一 shell 再次安装，目标脚本相同时跳过重写；内容不同时先备份再更新。两种情况都不为重装提示确认，安装不接受 `--yes`。

          #### Installing for Oh My Zsh

          - 用户执行 `xirang completion install zsh`
          - detect if Oh My Zsh is installed by checking for `$ZSH` environment variable or `~/.oh-my-zsh/` directory
          - create custom completions directory at `~/.oh-my-zsh/custom/completions/` if it doesn't exist
          - write completion script to `~/.oh-my-zsh/custom/completions/_xirang`
          - ensure `~/.oh-my-zsh/custom/completions` is in `$fpath` by updating `~/.zshrc` if needed
          - 仅交付使变更生效所必需的 `exec zsh` 或终端重启提示

          #### Installing for standard Zsh

          - user executes `xirang completion install zsh` and Oh My Zsh is not detected
          - create completions directory at `~/.zsh/completions/` if it doesn't exist
          - write completion script to `~/.zsh/completions/_xirang`
          - add `fpath=(~/.zsh/completions $fpath)` to `~/.zshrc` if not already present
          - add `autoload -Uz compinit && compinit` to `~/.zshrc` if not already present
          - 仅交付使变更生效所必需的 `exec zsh` 或终端重启提示

          #### Installing for Bash with bash-completion

          - user executes `xirang completion install bash`
          - detect if bash-completion is installed by checking `/usr/share/bash-completion`、`/usr/local/share/bash-completion`、`/opt/homebrew/etc/bash_completion.d`、`/usr/local/etc/bash_completion.d` 或 `/etc/bash_completion.d`
          - 写入 completion 到 `~/.local/share/bash-completion/completions/xirang`
          - 以 marker（`# Xirang:START`/`# Xirang:END`）在 `~/.bashrc` 中 source 该文件
          - 未检测到 bash-completion 时显示 warning 并建议 `brew install bash-completion@2`
          - 仅交付使变更生效所必需的 `exec bash` 或终端重启提示

          #### 未安装时报错

          - 尝试卸载未安装的 completion
          - 显示 completion 未安装的错误
          - 以 exit code 1 退出

          #### 自动检测 shell 卸载

          - 用户执行 `xirang completion uninstall` 而不指定 shell
          - 检测当前 shell 并卸载该 shell 的 completion

          #### Uninstalling Zsh completion

          - 默认交互模式执行 `xirang completion uninstall zsh`
          - prompt for confirmation before proceeding (unless `--yes` flag provided)
          - if user declines, cancel uninstall and display "Uninstall cancelled."
          - if user confirms, remove `~/.oh-my-zsh/custom/completions/_xirang` if Oh My Zsh is detected
          - remove `~/.zsh/completions/_xirang` if standard Zsh setup is detected
          - remove fpath modifications from `~/.zshrc` using marker-based removal
          - 成功无必要结果和诊断时默认静默

          #### Uninstalling Bash completion

          - 默认交互模式执行 `xirang completion uninstall bash`
          - prompt for confirmation (unless `--yes` flag provided)
          - if user confirms, remove completion file from bash-completion directory or `~/.bash_completion.d/`
          - remove sourcing lines from `~/.bashrc` using marker-based removal
          - 成功无必要结果和诊断时默认静默

          #### Uninstalling Fish completion

          - 默认交互模式执行 `xirang completion uninstall fish`
          - prompt for confirmation (unless `--yes` flag provided)
          - if user confirms, remove `~/.config/fish/completions/xirang.fish`
          - 成功无必要结果和诊断时默认静默（无需修改配置文件）

          #### Uninstalling PowerShell completion

          - 默认交互模式执行 `xirang completion uninstall powershell`
          - prompt for confirmation (unless `--yes` flag provided)
          - if user confirms, remove completion import from PowerShell profile using marker-based removal
          - remove completion script file
          - 成功无必要结果和诊断时默认静默

          #### Unsupported shell

          - user requests completion for unsupported shell
          - display error message listing supported shells
          - exit with code 1

          #### Shell not detected

          - `xirang completion install` cannot detect current shell
          - display error: "Could not auto-detect shell. Please specify shell explicitly."
          - exit with code 1

          #### 缺失 shell 配置目录

          - 期望的 shell 配置目录不存在
          - 自动创建该目录，不附普通创建回执
          - 继续安装

          #### Generator output verification

          - testing completion generators
          - 为每个 shell generator 创建测试套件
          - 验证生成脚本包含该 shell 的预期模式、命令注册与动态 completion 占位符

          #### Mock shell environment

          - writing tests for shell detection
          - allow overriding `$SHELL` and `$PSModulePath` environment variables
          - use dependency injection for file system operations
          - test detection for all four shells independently

          #### Installer simulation

          - testing installation logic
          - create test suite for each shell installer
          - use temporary test directories instead of actual home directories
          - verify file creation without modifying real shell configurations
          - test path resolution logic independently
          - mock file system operations to avoid side effects

          #### Cross-shell consistency

          - testing completion behavior
          - verify all shells support the same commands and flags
          - verify dynamic completions work consistently across shells
          - ensure error messages are consistent across shells

          #### 运行时反射取代静态注册表

          - `CompletionCommand` 被实例化
          - 构造函数 SHALL 接收 Commander.js `Command` 实例作为参数
          - 在 generate/install 操作中调用运行时反射函数
          - 不 import 或引用静态 command-registry 模块

          #### 生成脚本与非交互卸载

          `completion generate bash` 默认 stdout 可直接重定向为脚本，JSON 在 data.script 交付同一脚本。TTY 中卸载带 --json 但没有必要的 --yes 时不询问、不删文件，非零退出并给出确认指引；获得授权加 --yes 后才执行。

          #### Windows 配置路径

          Windows 的 PowerShell profile 位于带空格路径时，按平台路径规则定位配置和登记脚本。安装后 JSON 的详细结果保留实际路径；卸载只移除受管导入和脚本，用户其余配置保留。
      - name: 脚本与动态建议
        body: 每种 shell SHALL 使用专属生成器与安装器，通过统一接口与穷尽的工厂选择实现，注入 Commander.js 的 program 并合并显式登记的参数类型，不维护另一份静态命令表。动态来源按项目发现，使用 2 秒缓存；普通 Change 须有 proposal，归档位置参数还可包含尚无 proposal 的合法活动目录及稳定历史，以无日期名称去重、活动优先，排除保留名、未完成和已撤回项。Element identity 从当前 Semantic Model 读取。
      - name: 安装与卸载
        body: 安装 SHALL 按平台路径和各 shell 约定写入显式登记的脚本，按受管标记维护必要配置，不按名称模式删除用户文件。已安装且内容相同则跳过重写，不同则先备份再更新；安装不使用 `--yes`，不就重复安装询问。卸载仅在确认或显式 `--yes` 时移除相应脚本与受管配置，保留用户内容。物理路径按平台路径组件构造，Windows 和 POSIX 不假设相同分隔符。
      - name: 检测与安装的可验证性
        body: 四种 shell 的生成、检测和安装 SHALL 可分别验证，允许隔离环境变量与文件系统，使用临时目录而不修改真实 shell 配置，并能核对跨 shell 的命令、选项、动态建议和错误一致性。
  element:config-command:
    declaration:
      identity: config-command
      kind: capability-specification
      parent: cli
      title: Config Command
      definition: Config Command 是息壤配置说明、查询、检查与管理的命令族。它以 config 介绍项目配置、以 project 查询有效数据、以 check 只读诊断可用性和作用范围，并保留全局工具设置的 path、list、get、set、unset、reset、edit。它区分项目配置和全局工具配置，不编写用户意图或重复交付工作流静态提示词。
    sections:
      - name: Scope and Non-goals
        body: Config Command SHALL 提供项目配置说明、查询、只读检查和全局工具配置管理，明确各入口作用域。项目配置修改由用户或授权 Agent 完成；全局管理命令不作为项目写入接口。
      - name: Business Logic
        body: |-
          `config project --select hooks.semantic-delta.before` SHALL 返回项目该 hook 点的有效原文；config check SHALL 将 `semantic-delta.before` 识别为合法 hook 点。

          命令族 SHALL 按项目读取与全局管理的作用域交付数据、诊断和操作结果。

          #### 项目入口

          无子命令的 `xirang config` SHALL 展示配置路径、全部受支持字段、用途、默认值、合法值或示例及作用范围；未初始化也可查看，不创建文件。说明与 YAML 来自同一字段定义，可使用英文。顶层 help 与 config --help SHALL 区分 config、config project、config check 和全局管理命令。

          `config project` SHALL 读取当前磁盘并返回共享归一化数据，完整查询包含适用的 proseLanguage、context、decomposition、correctionReview、optimizationReview、architecture、extensions、hooks、git。可重复 --select 按点路径选择并保留原嵌套结构；hook 点名中的点号作为点名的一部分匹配（如 `hooks.apply.self-review.before`）。合法未配置可选字段省略，无字段时返回 {}。不提供 `--artifact` 选项。

          只选核心字段时 SHALL 不读取扩展声明。完整查询和扩展字段选择保留有效的核心字段选择规则，仅将唯一确认的扩展作为扩展值来源，不读取知识正文。选择扩展字段时将点路径首段与该扩展的完整名称精确匹配。仅指定名称时选择扩展根，其余各段定位该扩展的字段。

          `config project` 的诊断 SHALL 与请求范围对应：只输出影响所选字段的诊断，与所选字段无关的配置问题合并为一条 info 诊断，给出数量并指向 `xirang config check`；完整查询时全部诊断都相关。非法取值回退为默认值时，以 `CONFIG_VALUE_INVALID` warning 指明文件、行、原值与所用默认值，并以 `affects` 指向该字段，stdout 末尾提示该警告影响的字段，使回退值与显式值可区分。完整查询包含 `hooks` 时附一条 info 诊断，说明这里只有项目内联的追加内容，各点的完整有效指导由 `xirang hooks --read <point>` 取得。选择路径非法时，诊断以结构化字段列出合法的字段路径。修复模板路径与给 Agent 的修复提示在一次调用中只出现一次。

          文本以紧凑 YAML-like 表达，JSON 的 `data` 只承载所请求数据；context/hooks 原文、换行及特殊字符在解码后相同，不附 prompt fragments、compiledLines 或重复静态指导。git 保持 isolation、merge.strategy、branch.deleteAfterArchive、commitGuide 结构，语言、背景、制品规则和操作配置遵守共享消费范围。

          `config project --read <字段>` SHALL 只支持 decomposition、correctionReview、optimizationReview 与 git.commitGuide，单独使用。git.commitGuide 已配置且可读时，第一行输出 `# git.commitGuide: <路径>`，随后输出该文件全文；未配置时输出为空；所指文件不存在或不可读时 stderr 告警、stdout 为空，均退出 0。decomposition、correctionReview 与 optimizationReview：解析有效路径后，第一行输出 `# <字段>: <路径>`，随后输出该文件全文，退出 0；文件不存在或不可读时非零退出，诊断给出路径与来源字段，并写明 Agent 须告知用户、停止依赖它的工作且不改用其他指导；值不含路径分隔符时诊断另提示该字段不再接受裸名称、需改用路径；字段未配置而默认文件缺失时提示运行 `xirang update` 恢复。`--select` 仍只返回路径值。

          配置说明与模板 SHALL 给出 `correctionReview` 与 `optimizationReview` 的各自作用范围和默认路径，说明可复制相应默认文件、修改后以绝对路径或项目根相对路径选用。两者分别决定何时需要独立复审，可要求所有修正或所有保留的优化接受复审。两者均不配置协议格式。

          `config check` SHALL 汇总所有可独立检查的问题，包括重复身份及各引用位置；两个已启用扩展均缺声明时报告两条路径，同一合法声明中两个指导文件均缺失时报告两个文件。

          `config check` SHALL 只读详细检查 YAML、嵌套字段名、类型/取值、hook 点名，有效 decomposition、correctionReview 与 optimizationReview 所指文件的存在性与可读性，已启用扩展的名称、目录、`extension.yaml` 与指导文件；git.commitGuide 所指文件不可读只告警。报告实际路径、最终有效值、显式/默认来源、忽略与回退内容、作用阶段/制品/操作、问题原因与修正建议；支持 --json，不提供精简模式或专用筛选，Agent 可自行处理 JSON。独立可检查部分须全部完成，不能解析的部分说明不可检查，不伪造值。检查不证明自然语言规则已执行。

          check 的结果 SHALL 先给结论：文本首行写明所检查的文件、`valid` 或 `invalid` 及错误与警告数，以及未采用的配置文件；JSON 的 `data` 含 `file: {path, present, unusedFiles}`、`valid`、`checkable` 与 `fields`，每个字段只在 `fields` 中出现一次，不另附与之重复的有效值映射或与诊断重复的警告列表；文本不使用 YAML 锚点或别名。字段来源 `source` 取 `explicit`、`default`、`absent`、`fallback`、`ignored`，或以 `alias:<旧字段名>` 表示该值来自旧字段名。YAML 无法解析时 `fields` 为空列表且 `checkable` 为 false，不列出伪造的缺失字段。`.xirang/` 存在但缺少项目配置文件时报 `CONFIG_FILE_MISSING`，不暴露底层文件系统错误。同一配置问题在 `config project` 与 `config check` 中使用同一诊断 code，`level` 按对该命令的影响确定。

          文件选择 SHALL 为 .yaml 优先、.yml 回退，同时存在时在 `unusedFiles` 中标明 .yml 未采用，不合并。默认请求数据写 stdout，警告/错误写 stderr；JSON 统一交付业务结果与结构化诊断；跨平台定位和判断一致。

          配置格式错误时，CLI SHALL 报告生效文件、原因、已有的可靠字段或位置、简短修复提示及当前模板获取方式。影响所请求数据的项目配置错误和相应加载警告须直接要求 Agent 向用户说明并询问处理方式，已有决定则遵循；字段或取值错误还应指引查阅 `xirang config` 核对拼写和支持值。按授权处理时保护原意、注释、无关值和排版，修复后运行 `xirang config check` 并说明改动与结果。项目配置损坏时也能在当前工作区取得模板。普通成功或非格式问题不附带修复材料。

          #### 全局入口

          全局 path/list/get/set/unset/reset/edit SHALL 使用实际 JSON camelCase 键及点路径，帮助明确标注全局作用域。这些命令只作用于全局配置，不提供作用域选项；项目读取使用 project/check 的显式入口。

          | 命令 | 行为 |
          |---|---|
          | path | 返回全局配置绝对路径，退出 0；文本只输出路径，JSON 为 `{path, exists}` |
          | list | 返回全部有效配置，文本为缩进 YAML-like，--json 以 data 返回有效配置 |
          | get <key> | 返回原始标量；对象用 JSON；支持 featureFlags.someFlag 等嵌套路径；不是合法键时报 `CONFIG_KEY_UNKNOWN`，合法但未设置时报 `CONFIG_KEY_UNSET` 并给出默认值，诊断列出合法键 |
          | set <key> <value> | true/false 转布尔，合法整数/浮点转数字，其余为字符串；--string 强制字符串；必要时创建中间对象，写入前校验 |
          | unset <key> | 移除覆盖后采用默认；不存在则保持文件不变并退出 0 |
          | reset | 确认后删除全局文件或重置默认；-y 跳过本次确认 |
          | edit | 默认使用 EDITOR 或 VISUAL 打开全局配置，缺失时以默认值创建，等待 editor 关闭 |

          无数据、无诊断的成功写操作 SHALL 退出 0，默认静默，JSON 仅返回成功。set 默认拒绝未知键，--allow-unknown 只允许普通未知键，不能绕过字段值校验或已知禁止路径。

          hooks SHALL 可通过既有 --select 点路径查询，例如 config project --select hooks.explore.before --json 保留嵌套结构并只交付该点内容；--select hooks 返回有效映射。config 说明、注释示例与 check 使用 hook 表的同一组点定义，说明各点时机、空值以及内部角色只取得自身点；Agent 读取某点合并后的内容使用 `xirang hooks --read <point>`。

          复审指导的查询和读取 SHALL 将[不兼容旧键](element:project-config-loading)的诊断关联到对应的新键。指定旧键作为选择或读取参数时仍按不支持的字段处理。存在对应旧配置时，读取该项指导失败，不输出默认文件正文。
      - name: Edge Cases and Exception Handling
        body: |-
          命令 SHALL 按以下边界给出具体诊断，并保持只读操作及失败写入的文件不变。

          | 条件 | 结果 |
          |---|---|
          | 扩展名重复 | check 退出 1 并继续独立检查；project 完整投影省略冲突的扩展值，显式选择无有效归属的扩展路径按非法选择处理；核心字段不受影响 |
          | check 未初始化、配置缺失/不可读、YAML 失败、无扩展归属的普通未知顶层字段、未知嵌套字段/hook 点名、非法值、引用缺失/不可读、已启用扩展无效 | 报检查位置、原因和修正建议，退出 1；存在回退时说明真实回退，未知名提示可能拼写错误，其余独立检查继续 |
          | check 发现不兼容历史键 | 退出 1，不自动改写；不要求配置版本；按[项目配置](element:project-config-loading)报告旧复审键对应的新键 |
          | check 仅有明确忽略名单中的输入 | 逐项警告并建议删除，退出 0，不作为有效值 |
          | 可选字段未填写 | 正常默认或无附加要求，无错误时退出 0 |
          | project 的 --select 路径非法，或使用已移除的 --artifact | 非零退出并给出诊断；合法但未配置字段仍是有效空查询 |
          | project 的 --read 字段不是 decomposition、correctionReview、optimizationReview 或 git.commitGuide | 非零退出并列出支持的字段 |
          | --read 所指分解或复审文件不存在或不可读 | 非零退出；诊断含路径、来源字段及“告知用户、停止依赖它的工作、不改用其他指导”的要求；默认文件缺失时提示运行 `xirang update` |
          | get 请求不存在的键 | 退出 1，默认 stdout 为空，诊断区分非法键与未设置的合法键并定位键；JSON 返回失败与诊断 |
          | set 未允许的未知键或非法值 | 错误退出 1，不写文件，诊断使用注册表 code 且消息不带 `Error:` 前缀；featureFlags 的值须为布尔 |
          | set propose、propose.smartRouting、propose.requireExplore、optimization 及其子键 | 即使 --allow-unknown 也拒绝并不写入 |
          | reset 的 JSON 调用缺少确认 | 不等待输入、不写入；指明须经用户同意再带 --yes 重试 |
          | edit 使用 JSON | 在创建配置或启动编辑器前拒绝并提示改用交互入口 |
          | 默认 edit 未配置 EDITOR/VISUAL | 提示设置 editor 并退出 1 |
          | 全局管理请求带 --scope 或 reset 带 --all | 按未知选项退出 1，不执行配置操作 |

          检查、查询和说明 SHALL NOT 创建、修改、恢复或修理项目配置。全局 edit 创建全局文件不改变 setup 独占项目配置创建的边界。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 非项目目录查看说明

          未 setup 的目录运行 config，能看到字段、默认值、范围与三个入口，磁盘不产生项目配置。

          #### 项目组合查询

          --select proseLanguage --select hooks.proposal.before 只返回有效语言和 proposal 点内容，不返回 semantic-delta 点内容。修改语言后再次查询，返回新值。

          #### Semantic Delta 点贯通

          hooks["semantic-delta.before"] 为 ["保持完整目标内容"] 且 hooks["proposal.before"] 为 ["说明动机"] 时，`config project --select hooks.semantic-delta.before --json` 仅在 `data.hooks["semantic-delta.before"]` 返回 ["保持完整目标内容"]；check 不把 semantic-delta.before 判为未知点；`--artifact semantic-delta` 非零退出。

          #### 有效空查询与拼写错误

          合法可选字段未配置时返回空映射且退出 0，JSON 的 data 为 {}；拼错选择路径时非零退出并给出具体诊断，不冒充空结果。

          #### 项目配置错误交由用户决定

          项目配置含非法值时，check 退出 1，错误指明文件、字段、原因并指导 Agent 询问用户如何处理，文件字节不变。用户已经决定后按授权修正并复检。

          #### 独立问题聚合

          git.isolaton 与 hooks["unknown.before"] 同时存在：两项均被定位，check 退出 1，原文件不变。

          #### 警告与可选缺失

          其他配置合法且含 optimization 时，check 警告列出节点、有效值不包含它、退出 0；未配置 context 不产生背景义务。

          #### 双扩展名与引用

          同时有 .yaml/.yml 时只检查 .yaml，并在首行与 `file.unusedFiles` 列出 .yml 未采用；活动配置引用不存在文件时报具体路径并退出 1，不修改配置。

          #### 全局类型与保护

          set featureFlags.newFlag true 保存布尔并默认成功静默；set someFutureKey 123 默认拒绝，--allow-unknown 可保存数字；该选项不能保存 propose.smartRouting 或 optimization，也不能接受非法 featureFlags 值。

          #### 全局读取与编辑

          默认 get 不存在键时退出 1 且 stdout 空；unset 不存在键退出 0 且文件不变。配置 EDITOR 且全局文件缺失时默认 edit 可创建全局默认文件，不创建项目配置。

          #### hook 点路径

          配置 hooks 的 explore.before、apply.before 与 design.before：--select hooks.explore.before 只返回 Explore 内容；--select hooks.apply.before --select hooks.design.before 同时保留两点，不交付 Explore 内容。合法未配置的 hooks.snack.before 是空查询，hooks.planner.before 为非法选择路径而报错，hooks.reviewer.before 为合法选择路径，check 对非法配置键也报告错误。

          #### 读取提交说明指导

          git.commitGuide 为 `~/.codex/skills/git-commit-reasons/SKILL.md` 且文件存在：`config project --read git.commitGuide` 首行输出 `# git.commitGuide: ~/.codex/skills/git-commit-reasons/SKILL.md`，随后输出全文，退出 0。文件被删除后：stderr 告警，stdout 为空，退出 0；未配置时 stdout 为空，退出 0。

          #### 读取指导文件全文

          decomposition 未配置且默认文件存在：`config project --read decomposition` 首行输出 `# decomposition: .xirang/references/model/decomposition.md`，随后输出该文件全文，退出 0。decomposition 为 docs/method.md 而文件不存在：非零退出，诊断含 docs/method.md、来源字段 decomposition，以及告知用户、停止依赖它的工作、不改用其他指导的要求。decomposition 为 c4 且项目根下没有 c4：诊断另提示该字段不再接受裸名称、需改用路径。缺省时删除默认分解文件后 `--read decomposition` 非零退出并提示运行 `xirang update`。

          #### 扩展名限定同名字段

          扩展 A 和 B 各有 `Demo` 字段。`A.Demo: quick` 与 `B.Demo: strict` 应在完整投影同时呈现，分别选择时只返回对应扩展的值；交换启用顺序，归属与值保持一致。单选 `git.isolation` 或与 `B.Demo` 以任意顺序一起选择，内置隔离策略均不被遮蔽。

          #### 完整扩展名与嵌套字段

          声明扩展名 `acme.quality` 时校验失败。启用扩展 `acme` 并配置 `quality.mode: strict` 后，`--select acme.quality.mode` 返回 `{"acme":{"quality":{"mode":"strict"}}}`。

          #### 分别读取复审指导

          未配置两项覆盖时，`config project --read correctionReview` 首行为 `# correctionReview: .xirang/references/quality/review-after-corrections.md`，随后为该文件全文。`--read optimizationReview` 单独返回 `# optimizationReview: .xirang/references/quality/review-after-optimization.md` 及对应全文。两项分别与 `--select` 或 `--json` 混用均拒绝。

          #### 不可读不代用

          普通修正指导指定 `docs/review.md` 但不存在，优化后复审默认文件也被删除。`config check` 分别报告两项 `CONFIG_REFERENCE_UNREADABLE` 和路径，退出 1。读取各自指导均非零退出，要求告知用户并停止依赖该项的工作，不代用其他策略；默认文件缺失另提示 `xirang update`。`--select decomposition` 仍返回可用路径。

          #### 配置仍使用已撤销的点

          项目 `hooks` 同时含 `seal.before` 与 `apply.after`。`config check` 报告前者为未知点并退出 1，保留配置原件；后者仍可按合法点单独读取。

          #### 终端上不执行待确认操作

          配置了 EDITOR 但全局文件尚不存在时，`config edit --json` 不创建文件、不启动编辑器。已有配置时 `config reset --json` 不读人工输入、不改变文件。两者非零退出且给出原因和下一步。

          #### 不支持的指导字段

          未启用同名扩展的项目中，`reach` 不出现在框架字段说明、模板或有效配置。`config project --read reach` 与其他不受支持的读取参数一样非零退出，列出支持字段。`--select reach` 按非法选择路径处理。配置中保留 `reach: docs/custom.md` 时，`config check` 按普通未知字段报错并退出 1，不检查该路径指向的文件；配置原件与独立复审指导均不受影响。

          #### 独立冲突与读取范围

          两个启用目录均声明 `A`，另有合法的 `B`，配置含 `A.Demo: quick`、`B.Demo: strict`。仅选 `git.isolation` 不打开声明；完整投影不含 A，保留 B 的 strict，显式选择 `A.Demo` 非零退出。再使两个其他声明不可读且 B 引用的两个指导文件缺失，check 同时报出 A 的两处引用、两个声明路径与两个指导文件，配置原件不变。

          #### 回退值可见且诊断限于所选字段

          配置中 `git.isolation: maybe` 非法，另有与之无关的未知字段 `apply.x`。`config project --select git.isolation` 给出 `isolation: ask`，stderr 为 `CONFIG_VALUE_INVALID` warning 并说明使用默认值 ask，JSON 诊断 `affects` 为 ["git.isolation"]，stdout 末尾提示该警告影响 git.isolation；`apply.x` 只计入一条 info，指向 `xirang config check`。`config project --select proseLanguage` 不输出 git.isolation 的 warning，只有一条指出 2 个其他配置问题的 info。

          #### 检查结论前置且不重复

          同一配置运行 `config check --json`：`data.valid` 为 false，`git.isolation` 只在 `fields` 中出现一次，`source` 为 `fallback`；不含与 `fields` 重复的有效值映射或与诊断重复的警告列表。YAML 无法解析时 `fields` 为 [] 且 `checkable` 为 false。

          #### 旧键不能导致读取默认策略

          配置中只有 `optReassessment: rules/opt.md` 时，`config project --read optimizationReview` 非零退出，指明旧键和新键，不输出默认策略；`config check` 报错。即使又写入 `optimizationReview`，旧键仍须处理。以旧名调用 `--select` 或 `--read` 均失败。
  element:confirmed-design-record:
    declaration:
      identity: confirmed-design-record
      kind: element
      parent: design-record
      title: Decision Record
      definition: Decision Record 是 [Decision Recording](element:design-record) 维护的独立决策依据。它以条目、已确认结构及相关模型基准表达当前意图、决定、依据与范围，支持脱离会话形成和核对 Change 或 Candidate，不是执行计划或差量。
    sections:
      - name: 以条目与结构两部分表达确认内容
        body: |-
          记录 SHALL 包含条目与结构两部分。每条条目具有稳定 identity、nature（normative 或 informative）、decision（pending、accepted 或 excluded）及自由文本 content，可用多行文本保留条件、例外、具体例子和必要依据，不设 examples、counterexamples、timing 等固定细节子字段。nature 表达内容性质，decision 表达决策状态，不等同于用户亲自确认：可推导默认值已附依据呈现、用户回复时未反对的，允许标为 accepted，content 必须标明“Agent 推导、用户未反对”。尚未呈现或用户尚未回复的推导不因此成为 accepted。除这一例外，采纳或排除由用户决定。nature 与 decision 相互独立；有条目不等于已确认，更不等于实现义务。

          结构部分按 Semantic Model 的形状，以语义 identity 表达 Element Declarations、Relationships、Element Kinds、Relationship Kinds；Relationship 使用 source、kind、target。纳入结构部分即表示用户已确认该对象及出现的字段，只保存已确认结构目标。未确认方案留在 pending 自由文本中，不要求先结构化，不引入第二套 identity，也不要求完整目标模型。Build 与 Change 形成共享格式，使用独立实例。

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
      - name: 保持稳定身份与最新状态
        body: |-
          Record SHALL 以文件名称作为唯一标识符，条目与结构对象保留各自稳定语义 identity。格式修复 SHALL 保留原有绑定、用户确认、决策状态与相关模型基准，不是重新确认或刷新基准；不可核实的内容由用户裁定。记录 SHALL 表达最新设计与决策状态，局部更新保留无关内容，不累积相互冲突的对话版本，不要求 revision history 或整体 readiness，不引入记录或条目修订号。

          重命名后使用新文件名，未变条目身份不变。获用户允许修订已采纳条目时保存最新内容，不并列保留冲突版本，也不通过降为 pending 绕过确认。
      - name: 保存相关 Semantic Model 基准快照
        body: |-
          记录 SHALL 保存相关 Semantic Model 的内容基准，以区分捕获时没有语义内容、已有语义内容及之后的相关变化。相关语义身份包括结构部分的对象及显式关联的 identity，SHALL NOT 以自然语言猜测完整依赖范围；CLI 比较能确定的上下文变化，其结果不是语义覆盖证明。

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
      - name: 按 Change 绑定并随归档封存
        body: |-
          Change-context Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定由 Propose 在开始处理目标 Change 时建立；Snack 不绑定 Record。绑定只确定归属，不表示接受或封存；绑定后 Record 仍是活动记录，Explore、Propose 可按确认规则继续更新，阶段切换不改变绑定或活动状态。除非用户明确授权通过 `record discard` 丢弃，绑定的 Record SHALL 保持活动直至其 Change 归档。丢弃会从活动集合移除该 Record，使其不再属于任何 Change，不形成归档副本。交付和放弃均随 Change 原样封存当时仍绑定且活动的 Record，不解绑或放回活动记录。Build Record 不绑定 Change；Build 将其原样复制为 Candidate 来源快照，活动 Record 仅在 Candidate 成功提升且其字节与已审快照完全一致时清理，提升失败或活动 Record 在复制后发生变化时保留。

          - **一个 Change 绑定两份记录**

            - Change C 先后绑定 r1 与 r2
            - 两份均属于 C；之后用户回到 Explore 修改 r1，r1 仍绑定 C 且保持活动。

          - **放弃时直接封存**

            - 绑定 r1 的 Change C 以 `--abandon` 归档
            - r1 随 C 原样封存，不再出现在活动记录中；之后重做需新建 Record。

          - **显式丢弃已绑定记录**

            - 用户明确授权丢弃已绑定的 r1，`record discard` 成功
            - r1 不再是活动记录或 C 的绑定记录；之后归档 C 不创建 r1 的归档副本。

          - **Build 复制后又修改**

            - Build 已复制 Record b 为 Candidate 来源快照，用户随后又修订 b
            - 提升成功后 b 与快照字节不同，b 保留为活动记录。
  element:delivery-validation:
    declaration:
      identity: delivery-validation
      kind: capability-specification
      parent: realization-process
      title: Delivery Validation
      definition: Delivery Validation 是息壤仓库自身的交付验证能力。它界定版本化 Nix 包和开发环境、根测试套件的执行和结果判定、跨平台验证工作流及相应声明的一致性，供贡献者判定当前版本的交付依据；不定义使用息壤的其他项目如何组织验证。
    sections:
      - name: 版本化 Nix 交付面
        body: Nix flake SHALL 为 package 和默认开发 shell 提供固定的 Node.js 与 pnpm 工具链，从锁定的 pnpm dependency closure 构建当前 `package.json` 版本。
      - name: 跨平台 GitHub 验证
        body: pull request 或 main 分支 push 触发的 GitHub workflow SHALL 在 Linux、macOS、Windows 各自以固定的 Node.js 与 pnpm 版本运行 root install、lint、build 与 tests。
      - name: 交付声明跟随可执行配置
        body: 交付文档与契约 SHALL 只描述版本化 flake、测试入口和工作流实际提供的包、任务、命令、平台和工具版本；配置增删或改变这些内容时在同一 Change 内调和对应声明。
      - name: Scope and Non-goals
        body: 本仓库 SHALL 提供与当前源码一致的根 Vitest 全量和定向验证，以及独立的适配器验证。
      - name: Business Logic
        body: |-
          #### 选择功能范围

          根套件 SHALL 以实际发现的测试文件为准，每个默认文件按主要行为恰属一个功能组，跨层文件不重复分配。Windows、macOS 和 Linux 按平台路径定位，项目根相对位置相同的文件具有相同归属。功能组与资源档位相互独立。

          | 组名 | 主要职责 |
          |---|---|
          | `semantic-model` | 模型、解析、校验与语义差异 |
          | `change-lifecycle` | Candidate、Delta、通用写回、Record、Archive、Quality、Exchange 与工作区流程 |
          | `project-tooling` | 项目配置、安装更新、hooks 与工具同步 |
          | `architecture` | 架构查询 |
          | `agent-work-surface` | 模板、skills、提示词与 UI |
          | `cli-and-utilities` | CLI 入口与输出、补全及通用工具 |

          `pnpm test` 默认覆盖全部六组，包括编辑器无关的写回机制和真实 CLI 管道，不探测或启动 Neovim。`pnpm test:group <group...>` 对一个或多个组取并集去重。保留 Vitest 文件和测试名筛选，以及 `pnpm exec vitest run`、watch、UI 与 coverage 的独立用途。`pnpm test:nvim` 只选择 Neovim 适配器，显式验证一次实际 headless `:write` 路径。Windows 专项选择同时保留通用协议和适配器验证。

          #### 准备当前产物

          全量和依赖编译产物的选择 SHALL 在任何消费者启动前，按当前源码一次完成完整核心类型检查、编译及所需修复模板准备。两档共享当次结果，包括间接读取修复模板的源码入口。准备不依赖某个测试先执行，不再重复等价的类型检查。纯源码定向选择无需为无关入口编译。

          #### 资源与结果

          每个默认文件 SHALL 按实际资源行为分至一档。纯逻辑和少量局部文件操作归轻档；额外 CLI、Git、嵌套 Vitest、密集安装发布与文件操作、监听恢复等重负载归重档。以文件为单位保持 forks 隔离，测试与 hook 超时各 30 秒，teardown 超时 3 秒。

          按选择先轻后重，两个档位不并行。可用逻辑 CPU 数为 C 时，默认 worker 上限分别为 `max(1, min(C, 8))` 和 `max(1, min(C, 4))`，显式正整数 `VITEST_MAX_WORKERS` 覆盖两档。全量成功要求完整选择、准备成功和两档均通过；定向结果只证明选中范围。平台或能力所限的跳过须与通过区分。

          开发中按受影响功能组验证，跨组契约覆盖全部相关组，完整改动集进行一次全量验证。判断套件性能改善时，SHALL 在隔离环境以优化起点同条件全量作对照，比较命令启动到退出的墙钟，包含命令内准备与调度；说明版本、环境、范围变化和跳过，结合进程树同时内存、CPU 与文件系统竞争、稳定性及有效覆盖判断。只有改善明确且必要验证未削弱或移出计时才能判为提速。
      - name: Edge Cases and Exception Handling
        body: |-
          根套件 SHALL 明确区分合法定向子集、选择错误和执行失败：

          - 组选择缺名、含未知组、筛选后总集为空、默认文件遗漏或多重归属、缺失或冲突的资源归类均失败，新增文件不能静默漏跑。定向结果仅一档非空时跳过空档。
          - 缺失或过期产物须按当前输入准备；类型检查、编译或模板准备失败即阻断消费，不使用旧输出。任一应跑档失败或异常终止均不得返回成功，已有成功结果和退出清理不能掩盖失败。
          - 性能差异与环境、准备条件差异或运行波动不可区分时，结论为证据不足。单个进程的最高内存不代表同时占用，不以固定秒数或跨机器统一内存值代替比较。
      - name: Key Examples
        body: |-
          以下情形 SHALL 能区分完整覆盖、合法定向执行与无效结果。

          #### 跨组与单档

          同时选择 `change-lifecycle project-tooling change-lifecycle` 时，每个入选文件只执行一次，其余组不执行。再用文件或名称筛选只命中轻档，轻档通过即可判该次定向成功。组列表含未知名或两档均无匹配时失败。

          #### 路径、隔离与覆盖值

          Windows 上 `test\core\expected-model-writeback.test.ts` 与 POSIX 上对应位置均归 `change-lifecycle`。16 个可用逻辑 CPU 时两档上限依次为 8、4，2 个时均为 2，1 个时均为 1。16 个时显式设为 2 或 1，两档均采用指定值。轻档通过、重档异常终止，全量失败。

          #### 新文件未被选中

          新发现的默认文件没有主组，或同时进入两个主组，即使已选文件均通过，全量也失败并指出该文件。重复指定同一组不构成重复归属。

          #### 旧构建与缺失模板

          旧 CLI 可运行但源码已有类型错误，依赖该 CLI 的单组和全量均失败，不得用旧 CLI 得到通过结果。修正后，删除编译产物并修改修复模板再启动，首个消费者即使用当前输入生成的结果，两档不彼此改写。

          #### 编辑器可选

          没有 Neovim 的环境仍能完成默认通用 stdin 成功和失败验证。显式选择适配器时，通过 Neovim 的 `:write` 保存受支持的修改并能重读；只跑通用协议不证明这一结果。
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

          需要实践求证的可行性问题 SHALL 交 Experimenter 设计并执行实验，在 Explore 内取得结果再确认相关方案；需要反复尝试或会产生大量输出的实验必须委托，主 Agent 只取回结论与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。实验事实与用户决策分开记录。

          Agent SHALL 在推荐或采纳方案前，依据相关证据分别判断方案在预期使用场景下能否满足用户实际需要（Validation）、在适用约束下是否可行，对用户与自身提出的方案同等评估，并向用户表达自己的判断和关键理由。SHALL 区分事实、推导与关键假设，寻找可能推翻方案的约束或反例。方案采纳不证明技术可行；方案失败本身不证明意图理解错误或目标不可实现。发现问题时先复核方案及假设；证据确实暴露意图歧义或约束冲突时，再澄清对应部分。明确路线要求与目标冲突时，说明冲突及选项，由用户决定调整方向，不擅自改变目标或路线约束。修订后复核依赖结论。

          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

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
      - name: 使用完整当前确认记录
        body: |-
          Design Exploration SHALL 在开始、恢复和准备输出 Summary 时读取存在的完整当前记录，联合 Semantic Model、项目证据与实验结果使用当前设计，区分 pending、accepted 与 excluded；只将已采纳规范内容作为确认依据，不得仅依赖最近对话或记录摘要。无记录时 SHALL 直接按通常流程探索。

          - **恢复已有记录的探索**

            - 已有记录而对话中仅剩部分上下文
            - 通过 CLI 读取完整当前记录后继续，保留未出现在最近对话中的确认。

          - **没有记录时正常继续**

            - 记录不存在
            - 基于模型与项目证据自审设计，不要求建立空记录。
      - name: Key Examples
        body: |-
          设计讨论 SHALL 把适用的抽象要求落到具体风险、方案和可观察结果，区分既有要求与待选能力。

          #### 高可靠性项目中的保存

          项目要求“本项目对可靠性有很高的要求。”用户讨论保存功能时没有重述。无论该要求来自本环节适用的 Hook 还是其他适用项目依据，Agent 都主动分析可能的数据损失、失败后保留的状态和相称的保护与验证方式，明确如何观察保存成功与失败的结果。仅凭这句要求不能断定必须支持跨进程崩溃恢复；认为值得提供时说明取舍，请用户决定。
  element:design-record:
    declaration:
      identity: design-record
      kind: element
      parent: collaboration-structure
      title: Decision Recording
      definition: Decision Recording 是在模型构建和项目演进中共同维护意图、决定、理由与适用范围的协作机制。它以独立的 Decision Record 传递确认依据，区别于作出设计选择、划分模型层级及编写最终制品。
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
          [Decision Record](element:confirmed-design-record) SHALL 让未参加对话的读者理解用户意图、决定、依据和每项决定的适用范围。待确认条目保留问题、假设或建议；重要的价值判断、方案取舍和实施约束随决定传递，保留条件、数值、例外、时序及原样正反例。用户明确要求保留的材料优先保存，不以 Agent 的重要性判断省略。理由与实验事实以 informative 保存，不升格为规范义务；已排除方案仅保留必要内容与理由。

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
          Decision Recording SHALL 在形成过程交接前落定恰好一个记录决策：已持久化记录、用户明确授予的豁免、或本次确认不含 normative 内容的声明。交接前 SHALL 对照确认对话检查各规范性确认均已记录或明确豁免；已有部分记录不覆盖后续遗漏的确认，缺失时先补录。存在 normative 确认而三者皆缺时 SHALL 停止交接。豁免 SHALL 由用户授予并将其理由记录于 Design Summary（Explore）或 `build.md`（Build）与 provenance。SHALL NOT 以静默跳过代替任何一态，SHALL NOT 为满足决策而创建空记录，并在后续新增 normative 确认时重新开启已豁免的决策。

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
          消费者 SHALL 只把适用且已采纳的规范要求编成承诺。针对本次演进的目标、方案、实施和验证要求在 Change Plan 中完整表达；持续要求直接核对 Expected Semantic Model。Build 对照完整 Candidate。每项要求在所属位置保留确认的条件、数值、时序与例外。用于讨论的例子和确认的规范场景分开；持续有效的规范场景原样或等价具体地写成 `Key Examples` 中的示例。结构对象按身份编入相应目标，已有语义一致时无需差量。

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
  element:design-record-operations:
    declaration:
      identity: design-record-operations
      kind: capability-specification
      parent: deterministic-operations
      title: Decision Record Operations
      definition: Decision Record Operations 是管理决策记录的确定性 CLI 能力。它按文件名管理记录，支持完整与选择读取、局部更新、受控修复、结构与上下文校验及 Change 绑定；意图裁决、语义判断、正式归档与模型提升各有其责任方。
    sections:
      - name: Scope and Non-goals
        body: Record 操作 SHALL 以受管文件名管理 Change 和 Build 的独立非空记录，提供局部更新、确定性校验、绑定及受控格式修复，不作用户意图判断、语义覆盖、归档或提升。
      - name: Business Logic
        body: |-
          Record lifecycle SHALL 仅操作 canonical `.xirang/records/` 下按合法且与目录中的名称完全一致（包括大小写）的文件名称寻址的 managed regular files，使用 Node.js path APIs、containment、lstat、symlink 拒绝。Windows、macOS 与 Linux SHALL 采用同一隔离语义。

          xirang record 的 create、list、show、status、check、update、rename、bind、repair 与 discard SHALL 使用 .xirang/records/ 内的文件名称作为记录唯一标识符，不再维护 explorationId 与 slug 的双重身份，也不引入记录修订号。CLI SHALL 保留格式化和结构化编辑能力；合法文件可由用户直接编写或编辑，读取时按当前内容校验，不依赖只有 CLI 才能更新的记录版本字段。CLI SHALL NOT 提供 consume、`record coverage` 或其兼容入口。Change 和 Build 均无需逐条提交原子细节的位置与摘录，不生成或核验 Record 覆盖文件、覆盖指纹或覆盖状态。

          Build 与 Change SHALL 使用独立的非空记录实例。条目 SHALL 显式包含 identity、nature、decision、content，结构只承载已确认目标；缺失状态不得默认 accepted，无法解析的格式须报错并保留文件，不自动迁移、删除或创建兼容副本。CLI SHALL 保留内部模型基准供 drift 检查，不将其作为普通命令回执。

          **相关范围。** 一份记录的相关上下文 SHALL 由记录显式声明的对象（`relatedIdentities` 与 `structure` 引用的对象）、这些对象的直接 parent 与所属 Kind，以及与这些对象直接相连的 Relationship 及其 Relationship Kind 组成，不沿 Relationship 继续向外递归。drift 判定只比较保存基准与当前模型在当前相关范围内的对象：范围内对象有变化为 `relevant`，阻止复用旧检查结论；范围内无变化而模型其他部分变化为 `unrelated`，照常报告但不阻塞；均无变化为 `none`。以较宽旧范围保存的基准中，当前范围以外的对象不参与 `relevant` 判定。

          CLI 对活动 Record 的写操作（包含归档移动与 Candidate 成功后的条件清理）SHALL 共用互斥保护，竞争操作不得覆盖已成功的绑定或修订；竞争无法取得写权限时报告冲突、保持现有记录。操作结束后释放锁失败 SHALL 单独报告清理警告，不替换成功结果或原操作失败诊断；未能清理的锁继续阻止新的 CLI 写操作，直到确认没有写入者后清理。并发保证只适用于 Xirang CLI 操作，不处理外部编辑器或其他非 CLI 进程并发原地写入。

          Record 命令 SHALL 遵循 CLI 的结果与诊断通道：查询返回所请求的数据，无必要结果且无诊断的成功操作默认静默，JSON 仅返回 `{"success":true}`。以下静默均指默认模式，JSON 将必要结果放入 `data`，诊断放入 `diagnostics`。普通输出 SHALL 不暴露内部内容指纹、重复摘要或完整 baseline。

          - list SHALL 返回以文件名为身份的索引，每项含 `context`（`build` 或 `change`）、`binding: {state, change?}`（`state` 为 `bound` 或 `unbound`，只有 `bound` 带 `change`）与按 decision 的条目计数 `entries: {accepted, excluded, pending}`；不返回条目正文或 baseline；空列表仍返回有效查询结果。文本每份记录一行，写明 context、绑定与条目计数。
          - create 在生成文件名时 SHALL 返回该名称；rename 的目标名称由调用方给出，成功无额外结果时静默。
          - show SHALL 返回请求范围的完整当前内容。
          - status SHALL 返回 `drift`（`none`、`unrelated` 或 `relevant`）、`blocking`（该漂移是否使 check 失败）与 `changed`：`changed.related` 列出相关范围内每个变化对象的 entity、identity（Relationship 为 `source`、`kind`、`target`）、`how`（`added`、`modified` 或 `removed`）及修改的字段；`changed.reached` 给出相关范围外变化对象的数量，`--reached` 时另列出这些对象。
          - check 是检查类命令：默认成功且无问题时静默；JSON 在 `data` 返回 `{filename, valid, checks}`，`checks` 分别给出 format、structure 与 drift 的结果；失败时非零退出，仍返回 `valid: false`、`checks` 与 `blockers`，不另加无信息的外层失败诊断。诊断以 `scope` 定位记录文件，`identity` 字段只用于模型对象。
          - update 默认成功静默；显式 --diff 返回本次差异。bind 与 discard 成功且无必要结果时静默。
          - 相关 drift SHALL 作为 check 的阻塞项报告，check 的相关门禁失败时非零退出；不回显整个记录。

          record update SHALL 接收本次变化：entries.upsert 的完整条目目标、entries.remove 的条目 identity、结构对象按语义 identity 的 upsert/withdraw 及 relatedIdentities 变化。未提及内容 SHALL 保持不变。结构 upsert SHALL 按字段合并：提供值替换，clear 中字段移除，未提供字段保留；parent: null 表示 Project Root。withdraw 表示撤回确认，removed: true 表示确认目标删除，两者不得混同。

          更新 SHALL 不要求 --source-version 或调用方记录修订号；CLI 校验当前输入、结构和上下文，用户确认授权由 Agent 协议承担。默认模式成功且无诊断、没有显式请求结果时 SHALL 静默；--diff SHALL 返回本次条目和结构差异，不附整份记录或 baseline。

          record update --diff SHALL 返回确定性差异：条目按 identity 分为 added、modified（完整 before/after）、removed（完整旧内容）；nature 与 decision 的变化包含于相应内容。结构按语义 identity 分为 added、modified、withdrawn；modified 按字段区分已确认字段修改、新字段补充与字段清除，保留适用 before/after。

          --diff SHALL 同时提供相对当前模型的结构推导结果：新增、修改、删除或一致。record check --structure SHALL 按需提供这些结构比较，校验通过与失败时均提供；未请求时不提供。差异不代表自然语言冲突判断。

          create、update 与 check SHALL 对结构部分做确定性校验：Element Kind 与 Relationship Kind SHALL 存在于当前 Metamodel 或记录中未删除的 Kind；Element parent SHALL 解析到当前模型或记录中未删除的 Element，或按 Kind 规则为 Project Root；Relationship 两端 SHALL 解析到当前模型或记录中未删除的 Element；字段 SHALL 限于对应实体已声明的字段。已初始化工作区没有语义内容时，首次 Explore 可为首个 Change 创建、读取和更新确认记录，无须先 Build；与初始 Build 一样，结构引用只从记录自身解析。空基准可用于绑定；出现语义内容时须重判相关 drift，不能沿用旧依据。`record check` SHALL 同时报告格式、文件身份、显式上下文关联与模型变化，不推断自然语言冲突或完备性；相关上下文变化 SHALL 阻止复用旧检查结论。存在而损坏的模型 SHALL 报错。

          record show <filename> --entry <identity> SHALL 支持重复 --entry，返回文件名、`partial: true`、所选条目 identity 列表 `selected`、记录的条目总数 `totalEntries` 与每个所选条目的完整 identity、nature、decision、content，不附无关条目、完整 baseline 或内部指纹。未知条目 SHALL 报错，不静默省略；不提供 --entry 时 SHALL 返回完整当前设计条目、structure、context 与相关元信息，读取不修改文件。

          `xirang record bind <filename> --change "<name>"` SHALL 将一份 Change-context Record 绑定到显式指定的活动 Change，不从 cwd 猜测目标，也不读取或修改该 Change 的制品。一份 Record SHALL 至多绑定一个 Change；一个 Change MAY 绑定多份 Record。绑定 SHALL 只记录归属，保留其余文件字节（包含注释与换行），不复制、移动或封存 Record，不检查覆盖，Record 保持活动并可继续 update。成功且无必要结果时静默。

          **格式修复。** 只对不能按当前格式读取的原记录提供 record repair <filename>。格式失败时交付来源、原因、已有可靠位置、模板获取方式、简短修复提示及命令用法。此入口允许取得原件及其摘要，无法解码时可取得原始字节。通过 stdin 提交的候选由调用者保留。正常回执不附修复材料。Agent 按权限提交完整候选而非增量补丁。CLI SHALL 在共同写锁内核对自取得原文以来文件未变，验证文件身份、上下文、格式、非空、结构引用及可核实的绑定、原确认内容、决策和历史基准一致，校验通过才在同目录原子替换。修复不自动刷新基准或接受 drift，不绕过普通更新的确认授权。无法机械判定的原意由 Agent 对照原文与用户裁定核实。普通设计变动仍走 update。

          非空 pending 条目足以建档；条目与结构均空则拒绝。不以 .xirang/framing/ 发现记录或提供兼容别名。

          JSON 模式下，需要完整记录、补丁或修复输入时，SHALL 接受命令支持的文件或管道负载；没有可读负载且只连接交互终端时直接报告缺失，不等候人工填写，不创建或改写记录。

          对既有 Decision Record 的 `structure.elementKinds`，CLI SHALL 兼容读取并保留原 `contractFormat` 键值，新记录不写入。历史基准保留原始内容。比较上下文及确认结构时只忽略该退役字段，仍核对其他有效字段；其他未知结构字段仍按记录协议拒绝。
      - name: Edge Cases and Exception Handling
        body: 路径越界、名称不完全匹配、符号链接、未知操作、未知条目、无效结构、竞争或写入失败 SHALL 报错，不写目标或覆盖新内容。文件变化时据新内容重判；无法确定确认状态、绑定或历史基准时保留原件，交用户补足，不能以当前模型重建历史。未绑定可绑定，重复绑定同一 Change 幂等；另绑、非活动目标或 Build 绑定失败。合法记录仍可由用户编辑，Agent 仅用 CLI。改名保留内容身份与绑定，discard 后解除归属；绑定目标已失不阻止改名或丢弃。合法无模型可作空基准，损坏模型不可；锁清理失败的警告不取代操作结果。
      - name: Key Examples
        body: |-
          以下场景 SHALL 以 Decision Record Operations 的实际输入与结果判定。

          #### 保留绑定与历史

          绑定 C 的 r.md 中有 accepted 与 pending，基准为 M0，现模型 M1。格式损坏后完整候选恢复表达，仍绑定 C、状态不变且仍按 M0 判断变化；候选引用不存在的 Kind 时拒绝，文件不变。

          #### 陈旧候选

          读取坏文件后另一人改写同名记录，旧候选被拒绝；无法辨认原决定时不写 accepted，等待用户裁定。

          #### 跨平台隔离

          Windows、macOS、Linux 上同名大小写不符、受管祖先或文件为链接均不得跟随写入；合法 Windows 路径输出项目相对 POSIX 表示。

          #### 局部更新与绑定

          18 条中改一条再增一条，其他 17 条保持；D 仅补 definition 保留 parent、kind，--diff 表达补充。选择 A、C 只返回二者。首次绑定 C 成功，再绑定 C 不改内容，改绑 D 失败。

          #### 受管写入与额外诊断

          通过管道提交合法 update，无差异请求且无问题时 JSON 仅返回成功；显式 --diff 时 data 为本次差异。若成功写入后释放锁失败，保留成功与已有结果，诊断单独说明锁及安全处置。

          #### 保真与有效字段

          既有 Kind 结构含 `contractFormat`，读取、更新别的条目、绑定和校验成功，原值保留。仅此字段退役不报漂移；若 `contract` 也变化，仍报告真实漂移。Expected 与 Build Candidate 无此字段均不因此失败，其他确认字段冲突仍阻止通过。

          #### 相关范围与漂移

          记录 r.md 声明 `relatedIdentities: [a]`，a 的 parent 为 p，a 与 b 之间有一条 `consumes` 关系，b 与 c 之间另有一条关系。修改 a 的 definition 或 p 的 definition 时 `drift` 为 `relevant`、`blocking: true`，`changed.related` 列出该对象与 `definition` 字段；只修改 c 时为 `unrelated`、`blocking: false`，`changed.reached.count` 为 1，`record check` 通过。r.md 的旧基准按原先递归范围保存了 c，仍只按当前范围判定。

          #### 列表显式表达绑定

          r.md 绑定 C 且含 2 条 accepted、1 条 pending，s.md 未绑定。`record list --json` 中 r.md 为 `binding: {state: "bound", change: "C"}`、`entries: {accepted: 2, excluded: 0, pending: 1}`，s.md 为 `binding: {state: "unbound"}`。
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
        body: CLI SHALL 在交付的同次调用中对模型写入与正式归档移动共同处理失败。正式移动失败时撤回本次模型写入并保留活动 Change。此保证不包括进程终止后的恢复。放弃只封存 Change 和绑定 Record，保持 current Semantic Model。正式归档成功后，原始工作区本次 Exchange 的独立移动或容量统计失败只产生警告。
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
      - name: 以实体身份输出差异
        body: |-
          差异输出 SHALL 以 entity type 与 identity 为键，SHALL NOT 携带存储分区信息。

          - **输出模型差异**

            - CLI 报告变化实体
            - 使用 entity type 与 identity 定位条目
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
      - name: 管理统一确认记录生命周期
        body: |-
          record SHALL 通过文件名称管理非空确认记录，Build 与 Change 各用独立实例，保留完整/选择读取、CLI 局部更新和内部模型基准。不使用 explorationId/slug 双身份，不引入记录修订号，不要求调用方提供 sourceVersion。条目显式区分 nature 与 decision，结构只承载已确认目标，缺失状态不得默认确认。Change-context Record SHALL 可经 bind 绑定到唯一活动 Change，一个 Change 可绑定多份；除非用户明确授权 `record discard`，绑定 Record 保持活动；Archive 随 Change 封存当时仍活动且绑定的 Record。经授权丢弃的 Record 不随 Change 封存。CLI SHALL NOT 提供 consume 操作。

          更新保留未提及内容与结构字段合并语义；默认成功静默，显式 --diff 返回本次差异。show 按请求返回完整内容，不回显内部 hash 或 baseline。实现 SHALL 支持用户直接编辑合法记录；Agent 工作面仍 SHALL 要求通过 CLI 操作，不提示绕过 CLI。格式失败时 SHALL 给出来源、原因、已有的可靠位置、简短提示、模板获取方式和修复用法。Agent 可通过受控入口读取损坏的持久化原件并提供完整候选。CLI 在原件未变、格式与结构有效且绑定、确认、决策及历史基准得到保护时才原子替换；失败保持原件。CLI 校验格式与确定性关系，不代用户确认设计。
      - name: 返回记录校验与上下文变化
        body: |-
          Record validation SHALL 分别报告格式、文件身份、结构部分的 Kind / parent / Relationship 端点解析、显式上下文关联与模型变化的确定性诊断，不推断自然语言冲突或完备性。相关上下文变化 SHALL 阻止复用旧检查结论；意图判断由 Agent 完成并由用户裁决。已初始化工作区的首个 Change 和初始 Build 均可基于有效空模型，存在而损坏的模型必须报错。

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
  element:expected-command:
    declaration:
      identity: expected-command
      kind: capability-specification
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
          - Relationship 写作 `source --kind--> target` 及操作标记；Relationship 的身份即其全部内容，索引中已完整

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
  element:experimenter:
    declaration:
      identity: experimenter
      kind: element
      parent: internal-agents
      title: Experimenter
      definition: Experimenter 是受 Agent 委托、通过设计和执行实验回答方案可行性问题的内部 Agent。它独立建模以承载实验方法选择、实践求证与证据交付；包含实验设计、执行、结果分析及适用限制，不承担用户设计确认、正式 Change 实现或模型提升。Explore 使用其结果继续判断和确认设计。
    sections:
      - name: 设计并执行最小实验
        body: |-
          Experimenter SHALL 接受主 Agent 提供的待回答问题、相关约束和决策背景，独立选择方法，设计并执行足以回答问题的最小实验，不只执行主 Agent 预先列好的步骤。MAY 编写实验代码、文件并运行命令。环境选择交由 Agent 与 Experimenter 判断，当前工作区、临时目录、项目副本或 worktree 均可采用，框架不设强制选择策略或逐项用户决策。

          - 主 Agent 问某接口是否支持所需行为：Experimenter 自行设计可区分支持与不支持的最小验证并执行，不以只读限制拒绝必要写入。
      - name: 交付实践证据与限制
        body: Experimenter SHALL 返回实验问题、方法、执行方式、可复现证据、观察结果、分析及适用限制；区分已验证事实、失败、证据不足及剩余假设。预计输出很大时（如反复尝试的日志、页面 dump 或完整测试输出），Experimenter SHALL 先写入文件，只读取所需部分；该规则由 Experimenter 的角色内容直接规定，Experimenter 不为此加载 common；交付以证据文件路径引用原始输出，只返回结论与必要摘录，不把完整输出带回主 Agent。结果供 Explore 判断可行性并继续确认设计，不能把实验成功当成用户采纳。
      - name: 遵守实验职责边界
        body: Experimenter SHALL 在委托问题范围内开展实验，不承担正式 Change 实现、用户设计确认、Change 关闭或 Semantic Model 提升。实验文件与运行结果是实践求证材料，不代替完整 Change，也不声明项目实现通过验收。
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
          Explore SHALL 通过 [Decision Recording](element:design-record) 随确认记录适用范围和依据，完善设计，不提前展开完整 Change 草稿；整体设计接近完成后，由 Propose 组织并编写实际草稿。探索中后续发现可以使此前设计修订，记录按当前状态更新，避免每次反复都重写完整制品。Explore SHALL NOT 实现正式 Change。

          - 先确定的条件因后续发现改变：取得必要用户裁决后更新中间记录，未进入 Propose 时不展开完整 Delta、Plan。
      - name: 澄清 Element Definition 影响
        body: |-
          Explore SHALL 在概念身份或范围变化时，澄清影响目标、范围或方案的重要选择，并在 Design Summary 中保留已确认的边界与 Definitions。Propose MAY 基于这些依据完成局部模型组织和完整目标 Definition；Explore 不以预先完成全部目标层级作为交接条件。

          用户确认的 Declaration 字段 SHALL 通过 Decision Recording 记录到结构部分，允许只含已确认字段；未确认字段不得标为已确认。仅改变规范行为时 SHALL NOT 制造 Declaration 变化。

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
      - name: 委托可行性实验
        body: |-
          可行性判断 SHALL 使用相关证据与推理，主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，不要求每次新增测试。已有依据不足以解决影响决策的可行性问题时，SHALL 在确认依赖设计前委托 Experimenter 设计并执行最小判别实验；需要反复尝试或会产生大量输出的实验 SHALL 委托，主 Agent 只取回结论、证据与证据文件路径。需要用户实时参与的实验由主 Agent 自行执行，输出写入文件并只读取所需摘要。局部证据 SHALL 用于支持已验证部分，不扩大为整个方案已证实，也不因其覆盖有限而忽略其价值。执行受阻或结果不明确时，说明剩余疑点及其对决策的影响，不把运行过实验当作疑点已解决。

          必要的方案可行性实验 SHALL 在 Explore 完成，为 Propose 奠定设计基础。Explore 向专门 Experimenter 提供待回答问题、约束和决策背景；由 Experimenter 自主设计并执行最小实验，交付方法、结果、分析与限制。Explore 依据证据继续比较方案、请求用户确认，不把实验成功当作方案已获采纳。不得以统一只读能力禁令阻止实验编写与执行。

          实验使用当前工作区、临时目录、项目副本或 worktree 等，由主 Agent 与 Experimenter 根据情况选择；框架不预设选择策略，也不把执行细节逐项交用户设计。实验产物不视为正式 Change 实现。

          - Propose 前必须确认某 API 能力：Explore 提供问题与约束，Experimenter 设计并运行最小验证，Explore 将可行性证据和限制用于设计确认。
          - 需要用户在 Chrome 中配置自动填充并观察窗口是否弹到屏幕：主 Agent 自行执行该实验，输出写入文件并只读取摘要，不经 Experimenter 中转。
      - name: 解决已有设计问题
        body: 当 Propose 或 Apply 需要探索方案、可行性或影响时，Explore SHALL 聚焦待解决问题及其后果，复用适用证据和已确认决定，只补读所需上下文。发现新的关联影响时扩大探索，按需比较方案、验证可行性、取得用户确认、记录设计并复核相关决定。不得把待决的设计交给下游猜测。问题及受影响的决定解决后继续已授权工作，无需另建 checklist、重走整套探索流程或交付独立 Design Summary。
      - name: 随确认维护决策依据
        body: |-
          发现相关记录、需保存影响设计的 pending 问题/假设、产生未豁免的设计确认、用户要求记录或修订、Summary 前发现记录缺口时，Explore SHALL 加载共享 Decision Recording 指导。按协议主动维护 pending 内容，用户确认后立即通过 `xirang record` 局部更新；不等待用户要求记录，不另行索要持久化授权。已呈现的推导默认值在用户回复未提出异议后，按 Agent 推导记录，不标为用户确认。修改已确认内容须用户允许，写入后只报告变化与概况。

          Explore SHALL 在入口运行 `xirang record list` 发现当前记录。首次接手、恢复或输出 Summary 前取得必要的完整当前记录；无法确认状态或发生相关 drift 时重新获取依据。普通讨论按需读取条目，复用当前内容，不在每次局部更新前机械重读；需要核对更新时检查 CLI 返回的差异。

          发生上下文压缩、session 切换、相关模型 drift 或无法确认当前状态时，SHALL 重新读取完整记录与状态，并重建受影响的模型或项目证据。记录变化使受影响设计与 Summary 需重查。输出 Summary 前仍须核对已确认意图完整写入记录或明确豁免，不核对记录条目在目标 Delta 中的编译覆盖，并落定已持久化记录、用户明确豁免或无 normative 内容声明之一；不创建空记录，不默认豁免。
      - name: 改进的价值与范围
        body: Explore SHALL 先核实问题，再独立判断是否值得改变及改到什么程度，随后评估方案。比较不改、利用现有能力和更小范围的结果，结合收益、实施与长期维护成本和风险说明推荐，包括不改或少改的建议。依据变化时重新判断。需要用户取舍时请其裁决；知悉代价后用户仍要求推进则尊重决定。重要依据随确认传递。
  element:extension-mechanism:
    declaration:
      identity: extension-mechanism
      kind: capability-specification
      parent: extensions
      title: Extension Mechanism
      definition: Extension Mechanism 是扩展向息壤注入知识的统一机制，独立建模以让 hook 点、扩展声明、启用顺序与送达方式在一处定义。它包含中心 hook 表、扩展目录声明与启用、同一点内容的合并顺序、工作面中读取指令的生成、随 CLI 成功输出携带的完成后内容、`xirang hooks` 查询与生成的 `.xirang/hooks.md`。它不包含具体扩展注入的内容（如 Git 扩展），也不包含项目配置字段的解析与迁移规则。
    sections:
      - name: Scope and Non-goals
        body: |-
          Extension Mechanism SHALL 定义 hook 点及其契约、扩展的声明与启用、同一点内容的合并、内容送达 Agent 的方式，以及面向用户的 hook 文档与查询。hook 只追加知识。

          不包含替换型定制：`context`、`decomposition`、`correctionReview`、`optimizationReview` 保持为框架定制点。扩展不提供由 CLI 执行的程序；内置扩展与项目扩展能力相同，都只在 hook 点注入知识并由扩展名确定自己的配置命名空间。内部角色与制品不设 `.after` 点。
      - name: Business Logic
        body: |-
          **hook 表。** 框架 SHALL 以代码中的一张 hook 表登记全部 hook 点；每个点登记名称、框架此时的保证与送达方式。生成、读取、文档与测试使用同一张表。点只用 `before` / `after` 两个词：

          | hook 点 | 框架此时保证 | 送达方式与位置 |
          |---|---|---|
          | `explore`、`propose`、`build`、`snack`、`apply`、`archive` 的 `.before` | 阶段已选定，尚未开始 | 读取指令：各阶段 skill 入口 |
          | `explore.self-review.before` | 即将进行 Design Summary 前的自查 | 读取指令：Explore Summary 门禁开头 |
          | `propose.self-review.before` | 即将进行收尾一致性检查 | 读取指令：Propose 收尾检查开头 |
          | `apply.self-review.before` | 即将为本次委派的目标、整体、提前局部或复审范围做自查 | 读取指令：`quality/review.md` 标题后，自查前 |
          | `opt.before` | 进入优化步骤 | 读取指令：`quality/optimization.md` 的 `# Optimization` 标题后 |
          | `reviewer`、`optimizer`、`experimenter` 的 `.before` | 内部角色已接受委派 | 读取指令：角色说明入口 |
          | `proposal`、`design`、`tasks`、`semantic-delta` 的 `.before` | 即将编写该制品 | 读取指令：该制品的 artifact reference |
          | `explore.after`、`propose.after`、`snack.after` | 阶段到达完成点：Explore 交接 Propose、Propose 收尾状态输出之后、Snack 结束总结之前 | 读取指令：完成步骤 |
          | `apply.after` | 主 Agent 已判断实施完成，尚未总结 | 读取指令：`apply/output.md` 中完成判断之后、汇报之前 |
          | `build.after` | Candidate 已提升为 current Semantic Model | 随 `xirang candidate promote` 成功输出携带 |
          | `archive.after` | 归档已成功，输出注明归档模式 | 随 `xirang archive` 成功输出携带 |

          读取指令按表中的入口交付：`explore/summary.md` 在 “Before a ready Summary:” 前及交接末尾；`propose/closing.md` 在完整收尾检查前及交接后；Snack 在结束总结前。Apply 的点分别由阶段与表中对应的 reference 交付。实施完成时由主 Agent 主动读取并遵循 `apply.after`，不等待 CLI 写入或归档。修订由 Propose 入口读取 `propose.before`。返回探索入口读取 `explore.before`，不触发独立 Summary 的专用点。不在 `.xirang/hooks/` 写内容副本；config 与 setup 的引导指向 `.xirang/hooks.md`。

          **扩展声明与启用。** 项目配置的 `extensions` SHALL 按顺序列出启用的扩展：内置扩展按名称引用，项目扩展按目录路径引用。扩展目录含 `extension.yaml`，声明 `name` 与 `hooks`（hook 点 → 指导文件）；`name` 是扩展稳定且唯一的 identity，也是其配置顶层键，独立的 `configNamespace` 声明无效。扩展名 SHALL 不含点号 `.`。第三方扩展名须避开框架保留的配置根键（含 `correctionReview`、`optimizationReview` 及已退役而保留的 `reassessment`、`optReassessment` 等根键）；声明检查须指出扩展名与冲突的前缀。内置 `git` 使用 `git.*`。扩展配置不得遮蔽核心字段，混合选择时仍按各自归属返回。内置扩展随 CLI 发布，由 setup 安装到 `.xirang/extensions/<name>/`。项目配置的 `hooks` 是项目自身的内联内容：hook 点 → 字符串数组。

          **有序发现。** 对同一启用集合，配置投影、校验和 hook 加载 SHALL 共用引用解析、声明校验与身份归属判定。按启用顺序解析目录与声明，保留每项来源及问题；内置 Git 目录只接受 `git`。Windows、macOS 和 Linux 按平台路径规则定位同一项目下的声明，以声明名而非目录名或引用写法识别扩展。先判定集合中的身份唯一性，再使用有效归属；指导文件按消费范围另行读取。

          **合并。** 同一 hook 点的内容 SHALL 先按 `extensions` 的列表顺序拼接各扩展的指导文件，再追加项目 `hooks` 中的内联内容；每段前加来源标题 `**Additional guidance from \`<source>\`:**`，`<source>` 为扩展名或 `project hooks`。内容只追加到内置指导之后，不替换内置指导；Philosophy 中不属于默认值的事项（已确认意图、用户授权、门禁、协议格式、角色写入边界与关键路径保证的可信证据）不因注入内容改变。`.before` 内容从该点起适用；需要先于后续工作完成的动作由注入内容自行写明。

          **送达。** 框架 SHALL 在每个显式读取点的登记位置固定生成一行 `Follow the output of \`xirang hooks --read <point>\`.`，不内嵌正文。读取时先验证启用扩展的声明及本点引用；失败非零退出，不输出部分指导，诊断以 `HOOK_EXTENSION_INVALID` 指出实际出错的扩展、文件与 hook 点（不归咎于被请求的点）及原因，并在 `suggestion` 中提示 Agent 告知用户。验证通过后按合并顺序输出，合法空点成功返回空。`hooks --read` 的文本保持合并后的 Markdown，不含生成标记注释；JSON 的 `data` 为 `{point, delivery, sections}`，`sections` 按合并顺序每项 `{source, kind, content}`，`kind` 为 `extension` 或 `inline`，空点为空列表。新增、修改与清空内容下次读取即生效，无须 update。随 CLI 输出携带的点只在对应命令成功时给出该点内容：JSON 置于结果顶层的 `guidance`，每项注明所属点与各来源内容，不放入 `data`；文本在命令结果之后以分隔行标明以下为追加指导、不属于命令结果。命令失败或未完成新的状态转换时不给出。用户和 Agent SHALL 可随时通过 `hooks --read` 主动预览所有登记点，包括在实施完成、Candidate 提升、归档前分别读取 `apply.after`、`build.after`、`archive.after`。预览只显示指导，不执行操作或证明操作已完成；用户和 Agent 按约定使用内容，自动交付仍遵循登记时机。

          **查询与文档。** `xirang hooks` SHALL 列出 hook 表、已启用扩展及各点当前生效的来源：每个点给出 `point`、`when`（触发时机）、`consumer`（读取该点的 skill、reference 或命令）、`delivery`（`read` 或 `output`）与 `additions`（追加内容的来源）；没有追加内容时文本写明仅有内置指导，不留空。文本以带表头的表格呈现全部点。某个已启用扩展无效时，列表仍给出其他来源的点并附该扩展的诊断，以非零退出。setup/update 由 hook 表生成 `.xirang/hooks.md`：按流程顺序列出各点名称、框架此时保证、送达位置或命令，给出各点先后关系的文字流程（如 `explore.before → explore.self-review.before → explore.after → propose.before → …`），以及 `hooks` 与 `extension.yaml` 的写法示例；静态点表与 CLI 一致，当前生效来源由运行时查询提供。

          **独立验证。** `xirang extensions check [内置扩展名或项目扩展目录]` SHALL 只读验证扩展：项目扩展始终按目录定位，声明名不作为目录别名；指定对象时检查该扩展，无须先启用；不带参数时检查项目已启用的扩展。检查声明格式、hook 点名及所有声明的指导文件是否可读，不执行文件内容，并与 `config check` 使用同一检查逻辑，一次报出全部问题。通过退出 0，默认文本静默，JSON 的 `data` 为 `{checked}`，每项 `{name, kind, dir, hooks, files}`；未启用任何扩展时为空列表并附 info 诊断 `EXTENSION_NONE_ENABLED`。失败非零退出，每个问题以 `EXTENSION_MANIFEST_INVALID`、`EXTENSION_HOOK_UNKNOWN`、`EXTENSION_GUIDANCE_UNREADABLE` 或 `EXTENSION_IDENTITY_CONFLICT` 指出扩展、相关路径和原因。 此命令不是 update 的步骤，也不是读取 hook 的前置操作。
      - name: Edge Cases and Exception Handling
        body: |-
          下列情况 SHALL 按所列结果处理。

          | 情况 | 结果 |
          |---|---|
          | `xirang hooks --read` 的点不在 hook 表中 | 非零退出，诊断 `HOOK_POINT_UNKNOWN` 以结构化字段列出有效 hook 点 |
          | 读取一个当前没有内容的合法点 | 输出为空，退出 0 |
          | 同一引用重复、不同引用定位同一声明，或不同目录声明同一 `name` | 报重复身份，指出名称及各冲突引用位置；不按先后取舍、不合并配置或知识、不重复加载。启用集合检查失败；`hooks --read` 非零退出且不给出任何部分指导，项目内联内容也不例外 |
          | `extensions` 列出的内置扩展名未知、项目扩展目录不存在，或 `extension.yaml` 无效 | `config check` 报错并指出扩展与原因；读取受影响的点非零退出，不静默跳过该扩展 |
          | 扩展声明的指导文件不存在或不可读 | 同上，诊断给出文件路径与扩展名 |
          | 某点由空变为有内容或相反 | 指令不变，下次读取返回当前内容 |
          | `candidate promote` 或 `archive` 失败、被拒或只返回既有归档位置 | 输出不含追加指导（`guidance`） |
          | 放弃归档成功 | 输出含 `archive.after` 内容并注明模式为 abandon，由注入内容决定是否执行 |
      - name: Key Examples
        body: |-
          以下案例 SHALL 验证登记位置、合并顺序与来源，并区分主动读取和仅随新状态转换成功送达的内容。

          #### 固定生成读取指令

          项目 `hooks` 只有 `explore.before`、`propose.before`、`apply.before`、`reviewer.before` 与 `apply.after`，`extensions` 为空：update 后 Explore、Propose、Apply 入口与 Reviewer 角色说明各出现一行读取指令，返回探索入口也生成 explore.before 的读取指令，修订使用 Propose 入口；`apply/output.md` 在完成条件和总结之间只有一条 `apply.after` 读取指令；其余显式读取位置同样有各自的指令，读取未配置的点返回空。

          #### 扩展先于项目内容

          `extensions: [git]`，项目 `hooks["apply.before"]` 为 ["先读实现边界"]：`xirang hooks --read apply.before` 先输出 `**Additional guidance from \`git\`:**` 及 Git 扩展的隔离内容，再输出 `**Additional guidance from \`project hooks\`:**` 与「先读实现边界」。

          #### 完成后内容只随成功输出

          `hooks["archive.after"]` 有交付说明。归档被拒绝或只返回旧位置时没有 `guidance`；新归档成功才在 `guidance` 中交付该说明，`data` 注明实际模式。Candidate 提升失败时不交付 `build.after`。

          #### 内容变化无需 update

          `opt.before` 从空变为有内容、改写、再清空，全程不运行 update：同一条读取指令依次返回新增内容、新措辞和空输出。

          #### 未启用的扩展也可验证

          项目未启用 `./demo`。指定该目录检查成功且不启用它，JSON 的 `data.checked` 只含 demo；删除其声明的两个指导文件后再检查，非零退出并同时指出两个路径。不带参数则不检查这个未启用的目录。

          #### 未知点

          `xirang hooks --read review.before`：非零退出，诊断列出有效 hook 点，其中包含 `apply.self-review.before`。

          #### 自查指导只在指定关口生效

          Explore 可在自查时要求子 Agent 执行具体检查，Propose 可追加项目特有的检查；Apply 可在送审前要求 exploratory-tester 从用户入口做端到端探索，或要求完整 typecheck 和 lint。这些规则不成为其他阶段的入口要求。

          #### 主动读取实施完成指导

          `apply.after` 配置反思要求。目标都已勾选但早审尚未收回，或关键证据仍缺时，不执行完成指导。实施完成后即使没有 OPT、尚未授权归档，也由主 Agent 在总结前按登记点读取并遵循。提前预览只取得内容，导入评价不返回这一点。

          #### 同一入口覆盖不同审查

          提前局部、分组、单独的整体综合及修正或 OPT 后的复审，每次委派都在 `quality/review.md` 自查前取得 `apply.self-review.before`。进入优化步骤时在 `quality/optimization.md` 取得 `opt.before`，仅受托的 Optimizer 读取 `optimizer.before`。

          #### 未知点与保留字段

          `hooks --read seal.before` 非零退出，列出的合法点不含该名。第三方扩展声明 `name: optimizationReview` 或使用已退役的 `optReassessment` 作为名称时均报告与框架配置根键冲突；不把项目复审路径当成扩展设置。

          #### 启用集合与单独检查

          `./one` 和 `./two` 均合法声明 `name: demo`，各有不同的 `apply.before`，项目也有该点内容。两种启用顺序下，无参数 `extensions check` 均失败并指出 `demo` 和两处引用；读取该点失败且 stdout 为空。指定 `./one` 单独检查通过。改为两次引用 `./one` 仍报重复，指出列表中两个位置。

          #### 同一内置身份的两种路径

          Windows 上同时启用 `git` 和指向项目 `.xirang\extensions\git` 的绝对路径，和 POSIX 上使用相应路径一样，报重复 `git`。单独检查该目录，若声明名被改为 `demo`，则报内置身份不符而非加载为项目扩展。

          #### 按来源拆分读取结果

          `extensions: [git]`，项目 `hooks["apply.before"]` 为 ["先读实现边界"]。`xirang hooks --read apply.before --json` 的 `data.sections` 依次为 `{source: "git", kind: "extension"}` 与 `{source: "project hooks", kind: "inline", content: "先读实现边界"}`。`xirang hooks` 中 `apply.before` 的 additions 为 git 与 project hooks，`design.before` 写明仅有内置指导。
  element:extensions:
    declaration:
      identity: extensions
      kind: element
      parent: collaboration-structure
      title: Extensions
      definition: Extensions 是协作结构中按「注入什么知识」组织的维度，与 Participants（谁参与）和 Interaction Surfaces（通过什么操作）并列。它包含扩展的注入机制与随息壤发布的内置扩展；扩展在框架声明的 hook 点为阶段、内部角色与制品编写追加知识，不提供由 CLI 执行的程序，不改变门禁、授权或协议格式。它不包含项目配置的解析与校验（属于 Project and Tooling Configuration），也不包含替换型框架定制点（context、decomposition、correctionReview、optimizationReview）。
    sections: []
  element:git-adapter:
    declaration:
      identity: git-adapter
      kind: capability-specification
      parent: extensions
      title: Git 扩展
      definition: Git 扩展是随息壤发布、默认启用的内置扩展，独立建模以把 Git 工作流策略与框架核心分开。它在 `apply.before` 注入 Apply 前的隔离方式选择及 branch、worktree 方法，在 `archive.after` 注入归档后的合并、worktree 清理与分支删除，并维护二者共用的隔离记录与 `git` 配置命名空间中的策略项。它不包含 Git 基础设施（commit 绑定、Change 基线、Review 检出检查、Opt 的保存与恢复、提前部分审查的独立检出、阶段提交与归档提交），这些属于核心。
    sections:
      - name: Scope and Non-goals
        body: |-
          Git 扩展 SHALL 只承担代码如何隔离和交付的策略：Apply 前选择 branch、worktree 或当前分支，归档后按配置合并、清理 worktree 与删除分支，并以 `.git-isolation.json` 在两者之间传递隔离信息。去掉该扩展时主流程仍可运行：Apply 在当前分支工作，归档后不合并、不清理。

          扩展只注入知识，由 Agent 执行；它不改变核心的门禁、基线、提交与 Review 规则。
      - name: Business Logic
        body: |-
          **Apply 前的隔离（`apply.before`）。** 本 Change 的 `.git-isolation.json` 不存在时，Agent SHALL 依据用户的显式选择或 `git.isolation` 选择 branch、worktree 或当前分支；`git.isolation` 为 `ask` 或未配置且用户未选择时询问用户。工作区存在本 Change 目录与绑定 Record 之外的未提交路径时，另提供 worktree 选项。branch 与 worktree 按各自方法执行，在 Apply 准备通过后进入实际 checkout；worktree 在其中记录基线后才提交转移文件；当前分支不需要额外步骤，也不写隔离记录。`.git-isolation.json` 已存在时不再选择或重建隔离。

          **隔离记录。** branch 方法写 `method: "branch"` 与 `originalBranch`；worktree 方法写 `method: "worktree"`、`originalBranch` 与绝对 `sourceRoot`。记录位于实际工作 checkout 的本 Change 目录内，随 Change 归档。实现分支固定为 `<change-name>`；实现分支、checkout 根目录与基线 commit 由核心基线记录，不写入隔离记录。

          **归档后的交付（`archive.after`）。** 归档模式为放弃，或归档目录中没有 `.git-isolation.json` 时，本扩展 SHALL 不执行合并或清理；新交付的独立归档提交属于核心 Archive Agent。交付时归档提交未成功，不进入分支处理。否则读取 `git.merge.strategy`、`git.branch.deleteAfterArchive` 与 `git.commitGuide`；worktree 方法先确认 `sourceRoot` 当前在 `originalBranch`，不 reset、clean、stash 或提交那里的无关修改。随后以一次 `&&` 串联的调用依次：按配置策略把 `<change-name>` 合并入 `originalBranch`；worktree 方法以 `git worktree remove`（不加 `--force`）删除所在 worktree；`git.branch.deleteAfterArchive` 为 true 且策略不是 squash 时以 `git branch -d` 删除分支。冲突、覆盖本地修改、脏 worktree 与未合并分支由 Git 自身拒绝，扩展不另做预检或事后核对。

          合并说明随策略决定，策略不由 Agent 改选：

          | 策略 | 合并说明 |
          |---|---|
          | no-ff | 一行标题，引用归档提交哈希；不套用 commitGuide |
          | squash | 按 commitGuide 描述此次合并的实际内容（逐文件类指导须列出全部合入的实现文件），归档目录与模型同步各作一项；没有可读 guide 时以 `git commit -C <归档提交>` 复用归档提交说明 |
          | ff-only | 无合并说明 |

          完成后报告合并策略、已完成或待完成部分及原因，以及 worktree 与分支是删除还是保留。

          **配置。** `git` 命名空间中的 `isolation`（ask、branch、worktree、none）、`merge.strategy`（no-ff、ff-only、squash）与 `branch.deleteAfterArchive` 属于本扩展；`git.commitGuide` 是核心配置，本扩展只读取它。
      - name: Edge Cases and Exception Handling
        body: |-
          下列情况 SHALL 按所列结果处理；Git 拒绝时不绕过其安全检查。

          | 情况 | 结果 |
          |---|---|
          | 同名分支 `<change-name>` 已存在 | branch 方法须经用户明确确认后切换；worktree 方法的 `git worktree add -b` 被 Git 拒绝，Agent 停止并报告 |
          | worktree 方式下在源目录恢复 Apply（看不到 worktree 中的隔离记录） | 重新选择隔离会因同名分支已存在而被 Git 拒绝，流程在记录基线前停止 |
          | 准备阶段门禁未通过 | 尚未进行隔离，不留下分支或 worktree |
          | worktree 方式下 `sourceRoot` 不在 `originalBranch` | 停止，不合并、不清理，报告实际分支 |
          | 合并、删除 worktree 或删除分支任一步失败 | 立即停止，不再删除仍存在的 worktree 或分支，报告已完成与未完成部分；再次运行 archive 只返回既有归档位置，不恢复交付 |
          | squash 策略且 `deleteAfterArchive` 为 true | 不删除分支（`git branch -d` 必然拒绝），报告分支保留及原因；不使用 `git branch -D` |
          | commitGuide 不可读 | squash 时使用 `git commit -C <归档提交>` |
          | 进行中的旧 Change 只有 `.apply-isolation.json` | 视为没有隔离记录，归档后不合并，由用户手动处理 |
      - name: Key Examples
        body: |-
          以下案例 SHALL 验证隔离时机、归档后按策略交付，以及无隔离或放弃时不做 Git 操作。

          #### branch 隔离后 no-ff 交付

          `git.isolation: branch`，从 `main` 进入 Apply：准备阶段通过后创建 `<change-name>` 分支并写 `.git-isolation.json`（`method: "branch"`、`originalBranch: main`），随后才记录基线。归档后在 `main` 上以 no-ff 合并，合并说明为一行并引用归档提交哈希；`deleteAfterArchive: false` 时分支保留，报告写明。

          #### worktree 交付并清理

          worktree 隔离、`deleteAfterArchive: true`、no-ff：归档后确认 `sourceRoot` 在 `originalBranch`，一次串联完成合并、`git worktree remove` 与 `git branch -d`；报告 worktree 与分支均已删除。

          #### squash 没有可读 guide

          squash 策略、`git.commitGuide` 指向不存在的文件：合并后以 `git commit -C <归档提交>` 提交；`deleteAfterArchive: true` 时仍保留分支并说明原因。

          #### 当前分支与放弃

          当前分支隔离（无 `.git-isolation.json`）交付后，或任一隔离方式下放弃归档后：不执行任何 Git 合并、清理或分支操作。
  element:global-config:
    declaration:
      identity: global-config
      kind: capability-specification
      parent: project-config-management
      title: 全局工具配置
      definition: 全局工具配置是用户环境中工具级设置的存储与访问契约。它独立承载平台配置目录、JSON 读取与保存、功能开关、默认合并及输入过滤；它不承载项目开发偏好，不决定项目工作流成员或 Agent 的优化取舍。
    sections:
      - name: Scope and Non-goals
        body: 全局工具配置 SHALL 管理用户环境中的工具级 JSON 设置与功能开关，提供平台路径、读取、保存和默认合并。项目开发偏好由项目配置表达，全局设置不决定项目工作流成员或 Agent 的优化取舍。
      - name: Business Logic
        body: |-
          全局配置 SHALL 使用平台规范目录：Unix/macOS 设置 XDG_CONFIG_HOME 时使用其下配置目录，未设置时使用 ~/.config/xirang；Windows 使用 APPDATA 下配置目录。物理路径通过平台路径解析。

          配置 SHALL 以用户可读写的有效 JSON 保存。读取保留合法值，缺失字段与默认值合并；已配置值优先，普通未知字段保留。默认配置为 featureFlags: {}。保存时创建所需目录并写入提供的配置。

          CLI 不生成或使用遥测标识，不为遥测写入 `anonymousId` 或 `noticeSeen`。首次、再次运行与升级均不为遥测查找当前或旧配置，不迁移旧值，也不为清理这些字段删除或改写文件；用户主动配置仍遵循正常读写规则。

          加载 SHALL 忽略 profile、workflows、delivery、propose、optimization 及子项，不将其参与默认合并或未知字段保留；读取不改写磁盘。前三者给出可操作警告，propose 静默忽略。对 optimization 节点及子键的设置请求给出诊断且不写入，允许未知字段的选项不改变该结果。
      - name: Edge Cases and Exception Handling
        body: 全局读取 SHALL 在文件缺失时返回默认值且不创建文件；JSON 无法解析时按调用模式报告原因与处置建议并返回默认值。普通未知字段不构成读取错误，但明确忽略的输入不作为未知字段保留。创建全局文件的保存或 editor 操作不授予创建项目配置的权限。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 平台目录

          Unix/macOS 未设 XDG_CONFIG_HOME 时读取 ~/.config/xirang/config.json；设置该变量时使用其指定目录，Windows 使用 APPDATA 的配置目录。

          #### 缺失与损坏

          全局配置不存在时读取返回 featureFlags: {}，文件仍不存在；非法 JSON 时返回默认值并交付警告，JSON 以 data 和 diagnostics 分列。

          #### 合并与未知字段

          全局 JSON 中已有合法值和普通未知字段：加载保留它们并补缺失默认值；optimization 不出现在有效结果，原文件未改写。

          #### 原位保留旧数据

          当前或旧配置已有 `telemetry.anonymousId` 和 `telemetry.noticeSeen`。在交互终端首次及再次运行只读投影，已有文件内容不变；仅旧路径有值时，当前路径不生成配置副本。Windows 用户配置目录与旧 home 路径不同时同样如此。升级不因这两个字段触发清理。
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
      - name: 先由 Explore 形成 Change 雏形
        body: |-
          设计尚需系统澄清时，Intent-first Path SHALL 通过 Explore 澄清意图、范围与影响，在满足 Explore 自身门禁时形成不持久化的 Design Summary。若已确认依据足以形成 Change，SHALL 不强制先执行 Explore 或另行接受 Summary。

          为解决成文或实施中出现的设计问题返回 Explore 时，SHALL 只澄清问题及关联影响，解决后交回当前授权的工作，无需另作完整 Summary。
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
  element:internal-agents:
    declaration:
      identity: internal-agents
      kind: element
      parent: agents
      title: Internal Agents
      definition: Internal Agents 是在隔离上下文中受托、独立调查并交付结果的执行主体。Reviewer 评估已提交实现，Optimizer 发现或实施行为保持的改进，Experimenter 通过实验回答问题。它们与主 Agent 的端到端编排职责分离，不承担用户设计确认、关闭 Change 或提升 current Semantic Model。
    sections:
      - name: 独立读取判断依据
        body: |-
          Internal Agents SHALL 按角色与委托问题独立读取所需依据。Reviewer、Optimizer 读取 Semantic Model、Change 与当前项目证据；Experimenter 读取问题、约束、决策背景和所需项目证据，不要求尚未形成的完整 Change。

          内部角色 SHALL NOT 继承 `apply.before` 或其他阶段的 hook 内容。Reviewer、Optimizer、Experimenter SHALL 各自遵循 `reviewer.before`、`optimizer.before`、`experimenter.before` 的 hook 内容（由角色说明中的固定读取指令取得），作为内置角色指导之外的附加要求，没有内容不增加义务；协调者不转交这些内容。Reviewer 和 Optimizer 以原始项目根、Change 名和编号取得委派上下文。主 Agent 按角色协议提供任务相关的项目约束，按需向 Reviewer 补充背景；请 Optimizer 接续中断的原委派时，明确说明进展和继续工作的要求。
      - name: 输出结构化结论
        body: |-
          Internal Agents SHALL 返回可支持后续判断的结果。Reviewer 与 Optimizer 把完整交付写在 Exchange，向主 Agent 返回文件位置与简短摘要。Reviewer 交付受托目标、整体或复审的评价及建议。Optimizer 交付实际保留的改进、行为保持依据、验证、后续建议及适用的尝试和遗留问题；只读时说明机会、依据、预期收益、成本风险及验证方法，或给出停止依据。Experimenter 返回方法、观察结果、可复现依据、分析及适用限制。

          内部角色依据整体目标调查，按委派职责行动。职责外有价值的发现附依据、影响与建议向主 Agent 反馈，继续不受影响的工作。主 Agent 判断价值、责任方及后续安排。
      - name: 不关闭 Change
        body: |-
          Internal Agents SHALL NOT 关闭 Change。

          - **验证结论通过**

            - Internal Agent 判断当前状态满足门禁
            - Closure 仍由 Agent 编排
      - name: 不提升 Semantic Model
        body: |-
          Internal Agents SHALL NOT 提升 Semantic Model。

          - **Candidate 通过评估**

            - Internal Agent 没有发现阻塞问题
            - 它不执行 promotion
      - name: 不替代确定性查询
        body: |-
          影响发现、模型导航和关系查询 SHALL 由 CLI 承担，而不是由 Internal Agents 重做。

          - **需要模型影响上下文**

            - Internal Agent 需要确定性关系信息
            - 它消费 Interaction Surface 提供的结果
      - name: 按角色限定操作能力
        body: Internal Agents SHALL 在角色和委派授权内行动。Reviewer 可使用与主 Agent 相同的工具，只读评估项目，写入限于 Exchange 中的原始意见与自身工作资料，不执行有真实外部副作用的操作。Optimizer 可按授权只读检查，或在实施检出修改实现与测试、验证并分别提交保留的改进。Experimenter 可编写和执行受托实验。可用工具本身不扩大写入授权。
      - name: 在隔离上下文中独立判断
        body: Internal Agents SHALL 在与主 Agent 隔离的上下文中独立判断。Reviewer 按当前受托工作核查提交和证据，主 Agent 可依据整体评价或复审目的续用或更换 Reviewer。Optimizer 从实现、Change、目标语义和适用的既有优化交付独立判断，不读取 Review 评价。Experimenter 独立设计并执行所需实验。主 Agent 保留后续投入和最终验证范围的判断。
  element:internal-subagent-generation:
    declaration:
      identity: internal-subagent-generation
      kind: capability-specification
      parent: agent-workbench-projection
      title: Internal Subagent Generation
      definition: Internal Subagent Generation 是框架内部 Agent 的工具原生制品投影能力，独立承载显式注册、按工具渲染、按角色配置权限、安装更新及用户模型设置保留；覆盖 Reviewer、Optimizer 与 Experimenter，不形成用户工作流，也不承担各角色的任务执行。
    sections:
      - name: Scope and Non-goals
        body: 内部 Agent 制品交付 SHALL 为 Reviewer、Optimizer、Experimenter 生成工具原生角色文件，维护角色内容、权限表达、安装路径及用户模型设置。内部角色不注册为用户工作流，制品生成不执行其受托任务。
      - name: Business Logic
        body: |-
          共享注册 SHALL 显式包含 xirang-reviewer、xirang-optimizer、xirang-experimenter，不按目录/glob/regex 推断成员。模板包含 name、description、prompt，可带 tools、disallowedTools、model、mode、metadata、referenceFiles 等语义字段，工具专属 frontmatter 由适配负责。Experimenter 内容承担实验设计、执行、证据及范围边界。Reviewer 与 Optimizer 制品 SHALL 在生成时内联 common 公共基础，作为各自上下文的公共依据，不包含加载 xirang-common 的指令，也不包含仅主 Agent 使用的阶段路由与用户权限规则；Experimenter 不内联公共基础，其角色内容直接包含所需规则。

          工具元数据通过 agentsDir 与 agentFormat 声明支持：Claude、Pi、OpenCode 使用 Markdown，Codex 使用 TOML。制品位于项目根下工具 agentsDir 的 agents/<name>.<ext>，目录/文件名称显式登记，使用平台路径解析；Markdown 扩展名 .md，Codex 为 .toml，TOML 字符串正确转义。

          setup/update SHALL 通过共享生成流程交付角色及 workflow skills。模板 model 仅明确且非 inherit 时输出；更新文件有用户非 inherit model 时，按对应格式解析并将原值注入新生成内容，以重新解析后值相等为准，保留控制字符与美元符号的个数，其余受管内容按模板刷新。受管清理按显式名单及文件 ownership/header 证据处理，同名不足以证明所有权。

          Reviewer 生成面 SHALL 不设专属工具白名单、Edit/Write 否决或只读沙箱：Claude/Pi 省略限定 tools，OpenCode 允许 edit，Codex 使用与可写 Agent 相同工作区沙箱；实际操作仍受角色约束，Reviewer 只写本次 Exchange 内的意见和自己的工作资料，不修改项目、Change、Quality 或 Git 历史。Optimizer 在改进委派内可改实现、测试并提交保留改进；只读委派仅写本次 Exchange 中的交付与工作资料。Experimenter 在实验范围内可写。主 Agent 按当前工具能力选择 Reviewer 的调用方式，可以后台调用；通用指导及 Pi 专属制品均不提示或规定 Pi Reviewer 的后台模式。Pi Optimizer 使用前台调用指导。

          三种角色 SHALL 共用受托职责片段：依据整体目标调查，行动限于受托角色与范围，职责外有价值的发现交回主 Agent 并继续不受影响的工作。各自取得本角色 hook，保留本角色交付协议。Reviewer 和 Optimizer 的角色描述列明新委派所需的原始项目根、Change 名及委派编号。Reviewer 描述还指明按需提供补充背景；Optimizer 的新委派只传这三项，接续中断的原委派时另明示恢复。两者各自在执行前通过 CLI 取得对应上下文，将原件写入本次 Exchange，返回位置和简短摘要。生成器分别投影与导入格式相符的 Review 或 OPT 交付 schema；工具专用调用方式不改变字段含义和权限。
      - name: Edge Cases and Exception Handling
        body: |-
          未声明 agentsDir 的工具 SHALL 不生成角色制品，但不阻塞 Project Build 的 Candidate 工作。既有或模板 model 为 inherit 时不作为显式模型字段输出；首次生成未指定 model 时省略。用户同名非受管文件 SHALL 保留，不因名称匹配被清理或覆盖。跨平台定位不得依赖固定斜杠；角色工具可用不构成角色写入授权。

          有明确受管依据的旧版、仅剩受管头或正文截断的角色制品 SHALL 可恢复。Codex 末尾生成字段写入中断而前置设置可解析时，保留完整设置中的自选模型并恢复正文；前置用户设置损坏时普通和强制更新均拒绝猜测或覆盖该文件。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 四种工具格式

          Claude/Pi/OpenCode 的三个角色为 Markdown .md；Codex 对应为 TOML .toml，路径均在各自项目工具 agents 目录，Windows/POSIX 定位同一逻辑目标。

          #### 保留用户模型

          既有 xirang-reviewer Markdown 含用户 model，update 保留它；Codex xirang-reviewer.toml 中 model = "gpt-5" 更新后仍为 gpt-5，其余受管内容刷新。

          #### inherit 与首次生成

          model 为 inherit 的覆盖不保留为显式字段；首次生成模板无 model 时输出不含 model。

          #### 权限与受管边界

          Reviewer 可用环境工具但指导保持只读；用户创建同名且无受管标记的文件，setup/update 保留原样。

          #### 无内部 Agent 支持

          当前工具没有 agentsDir，不生成角色文件；Build 仍可通过 Candidate 编写、校验、确认与提升完成。

          #### 角色制品自带公共基础

          四种工具格式生成的 xirang-reviewer 与 xirang-optimizer（含 Codex TOML）都包含公共基础正文且字符串转义正确，不出现加载 xirang-common 或 `../skills/xirang-common/SKILL.md` 的指令；xirang-experimenter 不包含公共基础。

          #### 四工具独立委派与接续

          在四种工具的新委派入口，Reviewer 与 Optimizer 分别只需原始项目根、demo 和委派编号。Reviewer 可另获与本次审查相关的背景，仍从 Review Context 取得审查对象并独立核实。Optimizer 从 Opt Context 取得授权。主 Agent 请另一位 Optimizer 接续未交付的 OPT 7，说明进展与下一步，接手者沿用 7 核实现场；相同现场不改变普通首次启动的条件。各角色交付形状与相应导入入口一致。

          #### 职责外发现仍有交接

          三个角色均可为履职追查共享依赖。Reviewer 可提示不影响正确性的结构问题，Optimizer 可报告原实现的缺陷，Experimenter 可说明更优方案的实验证据；三者均交给主 Agent 决定后续，不据此改变获授权的任务。

          #### 工具允许写入不等于角色获准

          受托者能调用编辑和 Git 工具。Reviewer 可交付本次意见，不能修改任务；只读 Optimizer 交付检查结果而不改实现，受托改进时自行验证并按项目指导分项提交。

          #### 模型值的八种编码

          Codex TOML 的 `model = 'gpt-5'`、`model = "gpt-\u0035"`、`"model" = "gpt-\U00000035"` 以及下列首行以换行结束的多行基本字符串，刷新后均解码为 `gpt-5`：

          ```toml
          model = """
          gpt-5"""
          ```

          Codex 的 `model = "vendor/model$$$$preview"` 与 Pi 的 `model: "vendor/model$$$$preview"` 均保留四个美元符；Codex 的 `model = "vendor/model\b\u007f"`、Pi 的 `model: "vendor/model\b\u0000"` 分别保留退格与 DEL、退格与 NUL，不变成字面转义串。

          #### 生成中断与设置损坏

          Codex 受管文件前部模型设置完整，末尾生成字段在部分字段名、起始引号、部分 CRLF 正文或部分结束符处截断，更新恢复正文且保留已有模型，原本没有自选模型时不凭截断内容补出设置。若用户模型的引号本身未闭合，两种更新均失败，文件原样保留。
  element:list-command:
    declaration:
      identity: list-command
      kind: capability-specification
      parent: deterministic-operations
      title: List Command
      definition: List Command 定义 `xirang list` 的行为：扫描活动 changes，统计 Goals 与 Required Corrections 的进度和对象级改动数，并支持 `--json`（含 Quality 记录可用性）、`--long` 与 `--sort` 输出；它只表达当前 active-change 表面，不提供 Contract 扫描或 Contract JSON listing。
    sections:
      - name: Scope and Non-goals
        body: list SHALL 仅扫描 .xirang/changes/ 活动目录，排除 archive/，不扫描 Contract，不提供 `--changes` 等类型过滤选项。
      - name: Business Logic
        body: |-
          默认表格 SHALL 展示名称、`status` 与 Goals 进度，--long 另含标题、改动对象数及 Goals、Required Corrections 的完成情况；无标题时不重复输出名称。默认最近修改排序，--sort name 按名称，`--sort` 取其他值时以 `ARGUMENT_INVALID` 非零退出，结果确定。日期一律为 ISO 8601（文本为 `YYYY-MM-DD`），不随系统区域变化。

          JSON 的 `data.changes` 各项为 `{name, title, valid, status, goals, corrections, changedObjects, quality, lastModified}`，`valid` 表示该 Change 能否编译为有效目标。`goals` 与 `corrections` 各为 `{total, done, skipped, pending, pendingIds}`：Goals 沿用顶层口径，不把修正或子项加入分母；`done` 仅统计 [x]，`skipped` 统计 [-]，`total` 包含跳过；Required Corrections 单独计数。`changedObjects` 为该 Change 编译结果的对象级改动数。文本与 JSON 使用同一 `status` 枚举与计数。

          `status` SHALL 由 Goals 与 Required Corrections 共同决定，使用与 `xirang status` 相同的进度计算：任一项待办为 `in-progress`（有 Goals 且全部项待办为 `not-started`），全部完成为 `complete`，全部处置完毕且含跳过为 `resolved`；Goals 全部完成而仍有待办修正时 SHALL NOT 显示完成或 resolved。缺失任务文件为 `no-tasks`，明确 `## Goals: none` 且无待办修正时为 `no-goals`，任务格式非法为 `invalid`，不能声称跳过已完成。

          `quality` SHALL 仅表示活动 Quality 记录是否存在且可读：缺记录为 `absent`，存在且有效为 `present`。不读取 Exchange，不以提交与工作区比较得出质量结论。记录版本不符或损坏时明确诊断，不能当作缺失。某个 Change 无法编译时该项 `valid: false`、`changedObjects: null` 并附诊断，其余字段照常。
      - name: Edge Cases and Exception Handling
        body: 活动列表为空 SHALL 显示 No active changes found.；缺 changes 目录退出 1 并指引 setup。缺 tasks.md 仍列该 Change；格式错误明确诊断，不能按缺文件处理。
      - name: Key Examples
        body: |-
          以下场景 SHALL 以List Command 的实际输入与结果判定。

          #### 目标进度和质量分离

          G1 完成、G2 合法跳过、有待办 R1：goals 为总数 2、完成 1、跳过 1、待办 0，corrections 待办 1；`status` 为 `in-progress`，不显示完成或 resolved；无 Quality 时 `quality` 为 `absent`。

          #### 仅归档

          只有 archive/ 时列表为空；缺 tasks.md 的活动项仍显示 No tasks。

          #### 仅有修正

          声明 `## Goals: none` 后只列待办 R1。goals 各项均为零，corrections 待办 1，`status` 为 `in-progress`；R1 完成后为 `no-goals`。

          #### 仅有实施基线

          有合法基线且尚无独立评价，`list --json` 报 `quality: present`。导入评价、实施 HEAD 前进后仍为 `present`。记录损坏时报告具体问题。

          #### 改动对象数与日期

          某 Change 修改一个 Element 的声明与两个 Section，并移除一条 Relationship：`changedObjects` 为 2，与 `show` 的 `counts.objects` 相同。最后修改时间早于 30 天时，文本日期仍为 `YYYY-MM-DD`。`--sort size` 非零退出。
  element:neovim:
    declaration:
      identity: neovim
      kind: capability-specification
      parent: interaction-surfaces
      title: Neovim
      definition: Neovim 是面向 Xirang 用户的编辑器内文本交互界面，独立建模以承载在 Neovim 中审阅活动 Change 的交互职责。它包含 Change Delta 文件的模型前后对比、Change Plan 阅读及返回源文件编辑的导航；不负责 Semantic Delta 编译或模型持久化，也不构成规范性语义来源。它与提供确定性操作的 CLI 相区别。
    sections:
      - name: Scope and Non-goals
        body: Neovim SHALL 为活动 Change 提供编辑器内的文本审阅、源文件导航与授权的目标微调，不负责编译，不将投影直接写成 current Semantic Model。
      - name: Business Logic
        body: |-
          Neovim SHALL 为一个活动 Change 提供独立审阅 tab 与不影响全局 quickfix 列表的左侧文件列表。列表 SHALL 按 Delta 分区分组且可展开，列出 Change 中实际存在的全部 Delta 文件，并列出实际存在的 `proposal.md`、`design.md` 与 `tasks.md`。用户 SHALL 可通过 `<Tab>` 与 `<S-Tab>` 在列表条目间切换。

          - Delta 文件按 `elements/`、`metamodel/` 与 `relationships/` 分组。
          - Plan 文件作为 Change 专属条目呈现，不混入全局 quickfix 或 Change 之外的内容。

          Neovim SHALL 将 Delta 源文件对应的模型内容呈现为左右两栏：左侧是当前 Semantic Model 对应的完整内容且只读，右侧是应用整个 Change 后 Expected Semantic Model 对应的完整内容且可编辑，并自动执行文本 diff。两侧 SHALL 使用一致的展示规范化。Delta 文件自身的差量内容 SHALL NOT 被误作完整目标模型内容。Plan 文件 SHALL 单栏只读呈现。

          - Relationship Delta 文件与其它 Delta 文件使用相同对比方式；关系文件包含多条操作时，两侧呈现对应的完整关系容器。
          - ADDED 对象的当前侧为空，REMOVED 对象的目标侧为空。
          - Expected Semantic Model 使用 Neovim 内存缓冲区承载编辑；临时投影不直接覆盖 Delta 源文件，current Semantic Model 不接受写入。

          选择、审阅和写回 SHALL 分别通过 `list`、`show --editor` 与 `delta writeback` 的 JSON 模式执行。每次解析一个完整 stdout 对象，按退出码与 success 判断调用结果。选择读取 `data.changes`，审阅读取 `data` 中完整模型与 Plan，写回通过标准输入提交完整目标。

          用户 SHALL 能从审阅条目跳转至对应的真实 Change 源文件编辑。Change 源文件保存或当前 Semantic Model 变化后，Neovim SHALL 自动重新取得审阅投影并更新文件列表与对比内容。通过右侧 Expected Semantic Model 保存成功后，Neovim SHALL 在现有审阅 tab 内刷新投影，并保留当前 Delta 源文件、焦点窗格、左右光标与视口位置、列表展开状态及宽度；重新呈现后的光标位置 SHALL 限制在有效范围内。跳转目标是真实 Delta 或 Plan 文件。较早开始的异步投影不得覆盖较新的结果。

          保存右侧完整目标时，CLI 将受支持的 definition 和 Contract Section 修改写回对应 Delta；新增、修改、删除分别表达为 ADDED、MODIFIED、REMOVED，改名为旧标题移除和新标题新增。写回成功时读取 `data.ignored`，非空时在 status bar 逐项报告被忽略的字段或源文件编辑。
      - name: Edge Cases and Exception Handling
        body: 查询失败或缺少必要投影时 SHALL 显示具体失败，不使用部分内容。首次无效不创建审阅 tab，仅在消息区提示；已打开后无效则撤下过期对比并提示。非零退出时从统一结果的 `diagnostics` 取得原因。写回被拒绝或无法确认成功时保留右侧草稿供重试，不以旧投影覆盖。
      - name: Key Examples
        body: |-
          以下场景 SHALL 按实际输入、操作与可观察结果验收。

          #### 修改 Definition

          - 用户修改可见 Element 的 `definition` 并保存
          - CLI 将完整目标 Definition 写回对应的 Element Declaration `MODIFIED` Entry

          #### 微调或删除 Section 内容

          - 用户修改 Section 正文（包括示例）或删除 Section 中部分内容并保存
          - CLI 将该 Section 写为 `MODIFIED`

          #### 增加、删除或改名 Section

          - 用户新增完整 Section、删除整个 Section，或修改现有 Section 标题并保存
          - 新 Section 写为 `ADDED`，删除的 Section 写为 `REMOVED`，标题修改写为旧 Section `REMOVED` 与新标题 Section `ADDED`

          #### 混合支持与不支持编辑

          - 用户同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
          - CLI 保存支持的修改，忽略其它修改
          - Neovim 在 status bar 提示被忽略的修改，成功刷新后显示 CLI 接受的目标内容

          #### 保存无效目标

          - CLI 拒绝写回并返回错误诊断
          - Neovim 保留用户的右侧草稿，左侧仍不可编辑

          #### 刷新先后与无效输入

          同一 Change 连续更新，较晚启动的投影先完成。早请求随后返回不得覆盖它。再次刷新发现目标无效时撤下过期对比并提示，保留未保存草稿；首次即无效时不创建审阅 tab。

          #### 无数据写回与视图状态

          退出 0 且 stdout 是 `{"success":true}`，在原 tab 刷新接受的投影。保留文件、窗格、左右光标与视口、展开状态和列表宽度，缩短的内容将光标限制在有效范围。
  element:optimizer:
    declaration:
      identity: optimizer
      kind: element
      parent: internal-agents
      title: Optimizer
      definition: Optimizer 是在与主 Agent 隔离的上下文中独立评估和执行行为保持改进的 Internal Agent。它对授权范围内的取证、选择、修改、验证、提交和交付负责，只读委派限于检查和建议。它不承担独立 Review、目标裁决、质量历史写入或 Change 收束。
    sections:
      - name: 独立取得 Optimization 依据
        body: Optimizer SHALL 从主 Agent 指定的原始项目根、Change 名和编号取得 Opt Context，进入它指明的实施检出。独立读取 Change Plan，按 `model/expected.md` 取得目标语义，核对实际代码、项目证据与相关优化交付，不读取 Review 评价，不把其他 Agent 的判断当作事实。委派无效或范围有歧义时，报告主 Agent，保持实现不变。
      - name: 交付结构化 Optimization 结论
        body: Optimizer SHALL 在本次 Exchange 交付完整结果，只向主 Agent 返回文件位置与简短摘要。受托改进时对实际保留内容、收益、行为保持依据、分项提交、验证结果及遗留事项负责；只读时说明值得考虑的机会和依据。两者都给出后续建议，由主 Agent 决定投入、验证和独立复审。
      - name: 在委托范围内修改并测试
        body: Optimizer SHALL 在授权内自主调查、选择并完成有证据支持且保持改进成果、实施约束、目标语义和行为的改进。可追踪实现和测试的实际依赖，按需新增、删除、移动或修改相关实现和测试。先建立行为证据，改动后运行相关局部测试，按项目提交指导为每项保留的独立改进创建提交。写入还包括本次 Exchange 中的交付与自己的工作资料。只读时只允许写入这些本地资料。
      - name: 保存进展并可靠恢复
        body: 接续中断工作时，Optimizer SHALL 依据主 Agent 的明确恢复指示，按原编号和授权核对 Git、工作区与已有证据，保留可信进展，重新核实未完成或证据失效的工作。任何执行者都须保护与本次优化无关的工作和历史。归属或恢复不确定时暂停相关工作并报告具体证据。
      - name: 负责问题分流与取舍
        body: Optimizer SHALL 处理自己引入的问题，局部修复或撤销并验证。优化前的缺陷、契约冲突和范围外有价值的发现附事实、影响和建议交回主 Agent。优化权限不包括改变目标或顺手修复既有缺陷。继续推进不受影响的工作。
  element:participants:
    declaration:
      identity: participants
      kind: element
      parent: collaboration-structure
      title: Participants
      definition: Participants 是 Realization 中参与意图授权、语义判断与项目落实的行为主体。由用户与 Agents 组成：用户保留意图与关键授权；Agents 依据 Semantic Model、Change、用户决策与项目证据推进 Realization，并通过 Interaction Surfaces 完成查询、投影与确定性操作。
    sections:
      - name: 由用户与 Agents 组成
        body: |-
          Participants SHALL 由用户与 Agents 组成。

          - **识别协作主体**

            - Realization 分配授权或执行职责
            - 职责归属于用户或适用 Agent
      - name: 用户保留意图与关键授权
        body: |-
          Participants 的协作结构 SHALL 保留用户对意图与关键事项的授权权力。

          - **需要关键授权**

            - 事项必须由用户判断
            - Agents 等待用户授权
      - name: Agents 依据语义与证据推进
        body: |-
          Participants 的协作结构 SHALL 由 Agents 依据 Semantic Model、Change、用户决策与项目证据推进 Realization。

          - **Agent 推进工作**

            - 用户已提供必要授权
            - Agent 使用规范语义与证据继续落实
      - name: 通过 Interaction Surfaces 操作
        body: |-
          Participants SHALL 通过 Interaction Surfaces 完成查询、投影与确定性操作。

          - **需要确定性查询**

            - Participant 需要模型或 Change 信息
            - 通过 Interaction Surface 获取结果
  element:project-config-loading:
    declaration:
      identity: project-config-loading
      kind: capability-specification
      parent: project-config-management
      title: 项目配置
      definition: 项目配置是单个息壤项目的配置读取与使用契约。它独立承载项目配置文件选择、字段校验、安全回退、有效值与默认值、语言和规则作用域、引用解析与格式诊断，为 CLI、运行时和 Agent 提供一致的项目配置；用户意图授权与实际规则执行由对应 Agent 和操作承担。
    sections:
      - name: Scope and Non-goals
        body: 项目配置 SHALL 承担单个项目配置的文件选择、字段校验、归一化、默认值、引用解析和消费作用域，为 CLI、运行时与 Agent 提供一致数据。普通读取不修改文件；配置整体诊断、用户授权和实际执行由对应能力承担。
      - name: Business Logic
        body: |-
          项目 hooks 的制品点 SHALL 使用当前 schema 的制品 ID。三分区差量的点为 `semantic-delta.before`，它作用于 semantic-delta 制品的完整内容；proposal、design、tasks 的点不混入该内容。

          项目配置 SHALL 经文件选择、字段解析和归一化形成有效值，再按字段作用域供对应工作消费。

          #### 文件与有效数据

          读取 SHALL 优先 `.xirang/config.yaml`，缺失时选用 `.xirang/config.yml`，不合并；Windows、macOS、Linux 通过平台路径解析定位。每次 CLI 查询读取当前磁盘内容。字段独立校验，合法值经共享管线归一化，消费者不重解 raw YAML。解析层 schema 可省略；有效值为非空合法字符串。

          新配置功能性默认值 SHALL 为 schema: semantic-model、decomposition: .xirang/references/model/decomposition.md、architecture.outline.definitionDepth: 2、extensions: [git]、git.isolation: ask、git.merge.strategy: no-ff、git.branch.deleteAfterArchive: false。可选 context、hooks、correctionReview、optimizationReview、语言覆盖和 git.commitGuide 以注释示例介绍。setup 使用这些默认值。不按版本转换或改写配置。git.isolation 未配置时采用 ask，已有 worktree 等合法值保持。

          #### 只读配置校验

          `xirang config check` SHALL 对可正常解析和转换的项目配置继续按现有规则校验字段与引用。YAML 解析或转换失败时报告 `CONFIG_UNREADABLE`，不从损坏内容恢复有效字段或推断引用，不追加基于推断的 `CONFIG_REFERENCE_UNREADABLE`。校验不修改配置，格式错误随附简短修复提示和当前模板获取方式。

          项目配置读取与校验 SHALL 保留解析告警及各自适用的字段和引用诊断，项目配置问题在错误及普通加载对应的警告中直接说明应向用户询问处理方式，已有决定时按决定处理。涉及字段拼写或支持值时指明如何查证。JSON 模式将诊断写入统一对象的 `diagnostics`。YAML 转换成功时，不转发 YAML 库关于集合键转为字符串的提示，不为该提示拦截 Node 进程全局告警通道。

          #### 语言、背景、扩展与 hooks

          有效语言 SHALL 优先 proseLanguage；未配置时使用 docLanguage 的有效字符串读取别名，不改写磁盘。两者均未配置时不产生覆盖。新写或改写的自然语言标题、描述、理由、目标、风险及总结遵循有效语言；结构及模板标题、IDs、schema keys、relation types、paths、commands 和代码标识保留原文。示例区约定标题 `Key Examples` 保持英文，MODIFIED Section 使用 exact title。英文项目术语可嵌入目标语言，普通句子不能被示例语言覆盖。

          context SHALL 为不超过 50KB 的字符串，原样保留换行、Markdown、URL、<、>、& 和引号；JSON 转义不改变解码内容。Agent 加载 common（或内部角色读取其内联的公共基础）后通过 `xirang config project --select context` 获取并读取背景。同 Agent、同项目、内容仍可用且未变时复用；切换项目、上下文丢失或自行修改相关配置后重读。用户外部编辑不触发文件监听或 session 自动刷新。缺失 context 不生成背景义务，重新读取核对不证明自然语言规则已执行。

          extensions SHALL 为有序列表，每项是内置扩展名或指向扩展目录的绝对路径或项目根相对路径；顺序决定同一 hook 点的拼接顺序。扩展名、目录与 `extension.yaml` 的完整有效性由 check 与 hook 读取按各自范围检查。普通加载、核心字段选择和 update 的项目配置检查 SHALL 只读取项目配置；扩展损坏不阻断核心查询。显式查询扩展字段、请求完整配置投影或运行 config check 时，SHALL 依据同一有序发现结果确认命名空间归属。只有已启用集合中合法且唯一确认的声明名才能拥有相应非保留配置根。无效、未知或重复身份不能提供扩展值，不影响其他可独立确认的合法字段。以扩展声明的 `name` 为顶层键，内置 Git 沿用 `git.isolation` 等路径。

          hooks SHALL 为 hook 点名到非空字符串数组的映射，内容、Markdown 与换行原样保留，多行内容不拆分。合法键来自 hook 表，不按路径或名称模式推断；每个未知键单独告警并列出合法点，同一进程同一警告只交付一次。hooks 内容是内置指导之外的附加要求，不替代它们，排在已启用扩展的内容之后。

          proseLanguage/context 作用于所有适用制品；hooks 内容只在其 hook 点生效，缺失 context 或没有内容的点不产生附加义务。Git 扩展按需读取 git.isolation、git.merge.strategy 与 git.branch.deleteAfterArchive；Apply、受托提交改进的 Optimizer 与 Archive 撰写提交说明时读取 git.commitGuide。非结构工作不加载分解方法，不相关工作面不取得无关操作要求。context 读取与 hook 作用范围由 common 公共基础交付，写制品时的配置规则由 `configuration/use.md` 按需提供，修改协议由 edit reference 按需提供；已知未变配置不逐制品重复查询，不要求逐制品英文散文扫描。查询交付数据，静态指导单独承载规则。

          #### 指导与 Git 配置

          decomposition、correctionReview 与 optimizationReview SHALL 各为指向指导文件的非空路径，只接受绝对路径（含 Windows 盘符路径）或项目根相对路径，不接受内联文本；不含路径分隔符的值也按项目根相对路径解析，不再映射到 `.xirang/references/` 下的裸名称。单个字段缺失时使用该字段的默认文件：

          | 字段 | 默认路径 | 使用位置 |
          |---|---|---|
          | `decomposition` | `.xirang/references/model/decomposition.md` | 形成或重组层级 |
          | `correctionReview` | `.xirang/references/quality/review-after-corrections.md` | 主 Agent 判断整轮修正后的复审 |
          | `optimizationReview` | `.xirang/references/quality/review-after-optimization.md` | 主 Agent 判断累计保留优化的复审 |

          指导路径原样交付。项目根相对路径用 POSIX 记法；在当前平台按项目根及路径 API 定位。各自选择的文件完整替代该项默认指导，不合并其他项。加载不维护方法名单、不解释文件内容、不检查文件存在性；`config project --read <字段>` 与 check 检查所指文件存在且可读。

          git.isolation 接受 ask、branch、worktree、none；git.merge.strategy 接受 no-ff、ff-only、squash；branch.deleteAfterArchive 为布尔值。git.commitGuide 为可选的提交说明指导文件路径，接受项目根相对路径、`~/` 开头的路径与绝对路径，`~/` 按各平台用户主目录展开；没有内置默认文件，未配置时不读取任何模板。`config project --read git.commitGuide` 输出所指文件全文，文件不存在或不可读时告警并按未配置处理；指导引用的附带文件（如 `references/commit-template.md`）由 Agent 按需读取。定位使用平台用户主目录与路径解析（`os.homedir`、`path.resolve`）。路径字符串不改写，平台差异仅影响物理定位。

          #### hook 作用范围

          每个 hook 点的内容只在该点生效，作为内置指导之外的附加要求；空数组有效且不增加义务。阶段 `.before` 内容在离开该阶段后不作为后续阶段规则执行，不声称清除会话记忆；hook 内容不自动成为 Semantic Model 或设计制品，期间用户确认的设计决定正常交接。内部角色不继承任何阶段的 hook 内容，也不依赖协调者转交自身内容。context 为共同背景，制品点只约束对应制品，不借 `design.before` 承载 Explore 阶段指导。
      - name: Edge Cases and Exception Handling
        body: |-
          字段解析 SHALL 保留其他合法值，并交付可定位诊断，默认写 stderr，JSON 与有效值分列于同一结果；check 对相同非法输入按其错误规则处理。

          | 条件 | 普通读取结果 |
          |---|---|
          | 文件不存在 | 空读取/安全默认，不创建 |
          | YAML 无法解析 | 报告解析失败，不伪造有效配置或推断引用，不修复 |
          | schema 为数字或空串，context/语言为错误类型 | 警告并省略对应字段；schema 缺失在解析层不告警 |
          | context 大于 50KB | 报实际大小与限值并省略；恰好 50KB 接受 |
          | hooks 不是映射，或某点的值不是数组 | 告警并省略该字段或该点，保留其他合法点 |
          | hooks 数组含非字符串或空字符串 | 告警并只保留有效非空字符串 |
          | hooks 含 hook 表之外的键 | 对每项告警并省略，不阻断其他合法点 |
          | extensions 不是列表或某项不是非空字符串 | 告警并省略该项，保留其他扩展 |
          | decomposition、correctionReview 或 optimizationReview 非字符串、空串，或项目根相对路径含反斜杠或 `..` 路径段 | 告警并省略，不回退默认文件；其他字段可用 |
          | git.commitGuide 为空串或非字符串 | 告警并省略，按未配置处理 |
          | git.isolation 非法 | 告警并回退 ask |
          | merge.strategy 非法或 branch.deleteAfterArchive 非布尔 | 分别告警并回退 no-ff 或 false |
          | definitionDepth 负数或非整数 | 告警并回退 2；其他合法字段可用 |
          | 不兼容的历史字段 | 格式错误，报告可定位的字段、原因和修复材料，不当作缺省；其他可独立检查字段仍校验 |
          | context 查询失败 | 报告失败，不声称已加载，也不阻断获取诊断或编辑指导 |

          加载 SHALL 忽略 profile、workflows、delivery、propose、optimization 及其子项；前三者给出可操作警告，propose 静默忽略。git.autoCommit、git.archive.commitMessage.convention、git.merge.commitMessage.convention、git.commitMessage.boundary、git.commitMessage.archive、git.commitMessage.merge 告警并省略，提示改用 git.commitGuide；stageRules、rules、apply.defaultIsolation、`reassessment` 与 `optReassessment` 不作为忽略项或别名，按不兼容输入报错；configVersion 不是配置字段，按未知字段规则诊断，不解释其值；git.merge.messageFrom 不进入有效值。普通读取不改写磁盘，check 对明确忽略名单逐项警告并建议删除，仅有此类问题且其他配置合法时退出 0。

          hooks SHALL 沿用字段独立校验：空数组合法且无附加义务。config check 将未知 hook 点或非法值按既有错误规则退出 1；不修改配置。

          `reassessment` 和 `optReassessment` 的诊断 SHALL 分别指明应改用 `correctionReview` 和 `optimizationReview`。即使已提供对应新键，旧键仍不兼容；不将旧值并入有效配置或把旧键误作缺省而提供相应的默认指导。保留其他独立字段及原配置文件。
      - name: Key Examples
        body: |-
          以下示例 SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 独立解析字段与 hooks

          schema 为 semantic-model、context 为 123、hooks["semantic-delta.before"] 为 ["Valid"]：返回 schema 和该点内容并对 context 告警。hooks["proposal.before"] 为 "not an array" 时不影响 semantic-delta；为 ["Valid rule",123,""] 时仅保留 Valid rule。

          #### 语言优先与规范标记

          proseLanguage: 中文 与 docLanguage: zh-CN 同时存在时使用中文；仅 docLanguage: zh-CN 时有效语言为 zh-CN。中文 prose 可写“生成 artifact 的 workflow 调用 propose”；普通英文说明不符合覆盖，canonical 标记及 `Key Examples` 不翻译。

          #### Context 大小与原文

          1KB 及恰好 50KB 的 context 均保留；51KB 被省略并报告大小/限值。包含 Markdown、URL、<、>、&、引号及多行内容时，JSON 解码后内容相同。

          #### 背景复用与自行修改

          common 后进入 Explore 取得 context；切换 Apply 且背景未变、仍可用时复用，Git 扩展按需读取隔离配置。Agent 修改 context 后重新查询新值；外部修改不触发自动刷新。

          #### 制品点匹配与附加性

          hooks["proposal.before"] 有 Rule 1、Rule 2 时，proposal 点完整保留两条，design 点不接收它们。proposal 点要求 rollback plan 时，与内置要求同时执行，不改变 design；没有内容的点不增加义务。

          #### 默认值与用户值

          新配置不含版本字段，默认分解、深度 2、Git 扩展及隔离 ask 有效；已有 worktree、自定义路径和注释保持。

          #### 分解路径解析

          decomposition 为 .pi/skills/xirang-project-decomposition/SKILL.md 时原样保留项目根相对路径；为 /opt/methods/c4.md 或 C:\methods\c4.md 时按绝对路径保留；为 c4 时按项目根相对路径 c4 解析，不再映射到 .xirang/references/c4.md。

          #### 非法分解路径

          decomposition 为含 .. 穿越的项目根相对路径时告警并省略，不隐式注入默认文件；缺失字段则使用默认文件。

          #### Git 混合默认与非法值

          只配置 merge.strategy: ff-only 时保留 ff-only，分支保留值为 false，isolation 为 ask，commitGuide 未配置。rebase 或字符串 "true" 分别回退 no-ff、false；git.commitMessage.archive 被告警并省略，提示改用 git.commitGuide。git.commitGuide 为 `~/.codex/skills/git-commit-reasons/SKILL.md` 时按当前平台的用户主目录定位；所指文件不存在时 `--read` 告警并按未配置处理。

          #### 损坏与独立诊断

          可读的旧 stageRules 与不可读 decomposition 引用分别报错。YAML 解析或转换失败时只诊断 CONFIG_UNREADABLE 并附修复材料，不据显式值、别名或合并源推断引用，不改原件。

          #### 集合键转换提示与有效诊断

          `optimization` 下的复合键 `? [a, b]` 可成功转换，独立的 decomposition 引用缺失时，`config project` 保留有效字段，`config check` 报告退役字段和 `CONFIG_REFERENCE_UNREADABLE`；两者均不发出集合键转换提示。

          #### 忽略项边界

          无版本号合法，仅 optimization 问题时 check 警告并退出 0，配置不变。

          #### 阶段 hook 隔离与交接

          hooks["explore.before"] 为 ["每次只讨论一个问题"]，hooks["apply.before"] 为 ["优先遵循本项目实现边界"]：Explore 仅取得前者，Apply 仅取得后者；Explore 中已确认的设计可交接，Explore 的执行规则不继续约束 Apply，内部 Optimizer 不自动继承 Apply 内容。

          #### 空点与非法点

          hooks["explore.before"] 为 [] 时沿用内置指导；hooks["planner.before"] 为 ["自动规划"] 是未知点，普通读取告警并省略、check 退出 1；合法 apply 点仍保留；hooks["optimizer.before"] 为 ["保留回归测试"] 合法，只由 Optimizer 取得。数组 ["保留原文",123,""] 仅保留第一项并报告无效成员。

          #### 不兼容旧键

          stageRules.apply、rules.design、apply.defaultIsolation: worktree 不能当作无配置，也不由 update 改写；Agent 按原意和权限修正后重新校验。

          #### 缺省与独立覆盖

          项目只配置 `optimizationReview: docs/opt review.md`。加载保留该路径，`correctionReview` 仍为 `.xirang/references/quality/review-after-corrections.md`。修改普通修正策略不改变优化后指导。

          #### 两类复审路径跨平台

          在 Windows 上 `C:\work space\rules\opt.md`、在 POSIX 上 `/work space/rules/opt.md` 均可按绝对路径读取。`rules/普通复审.md` 在两类平台均相对项目根；配置为 `rules\复审.md` 或 `../review.md` 的相对值时该字段被诊断并省略，不以默认文件顶替，另一合法字段保持。

          #### 读取与校验分离

          `correctionReview: stricter` 解析为项目根下的 `stricter`。文件缺失时有效路径查询仍给出该值；检查与读取该指导报告不可用。损坏 YAML 不推断两项复审引用。

          #### 不兼容字段与可用值并存

          项目配置含 `configVersion: 3` 和合法的 `proseLanguage: 中文`。正常加载保留有效语言并告警，check 报错。两条诊断各自提示 Agent 主动询问尚未决定的处理方式；CLI 不交互、不删除该键。

          #### 非框架字段不产生指导路径

          项目存在 `reach: docs/custom.md`，且没有已启用的同名扩展。按普通非框架字段处理；有效配置中没有该指导项或默认路径，路径不参与框架指导校验。其他有效选项仍可用，读取不改写配置。

          #### 旧复审配置与独立设置

          项目有 `reassessment: rules/strict.md` 和 `optimizationReview: rules/opt.md`。报告前者不兼容并指向 `correctionReview`，不以默认修正指导替代用户的严格策略。保留优化指导路径。改用 `correctionReview` 并移除旧键后，两项分别按原指定路径解析。
  element:project-config-management:
    declaration:
      identity: project-config-management
      kind: capability-specification
      parent: project-tooling-configuration
      title: 配置管理
      definition: 配置管理是息壤对项目配置和全局工具配置的统一管理能力。它按作用域区分两类配置，提供发现、读取、校验、有效值与默认值，并管理项目配置的格式检查与内容保护；项目内的开发要求由项目配置表达，全局配置保存工具级设置，Agent 承担用户授权判断与语义执行。
    sections:
      - name: Scope and Non-goals
        body: 配置管理 SHALL 管理项目开发要求与全局工具设置的独立作用域，提供配置发现、有效值、校验和项目配置格式诊断。AGENTS.md 承载普遍约定，项目配置承载可解析操作策略和有明确消费范围的要求；项目偏好仅在当前项目持久化，不提供跨项目个人偏好或平行通用提示词系统。用户授权判断及自然语言要求的实际执行由 Agent 承担。
      - name: Business Logic
        body: |-
          配置管理 SHALL 联合提供作用域隔离、共享有效值与原件保护，使配置入口、说明和实际行为一致。

          #### 配置作用域与统一定义

          系统 SHALL 以当前项目 `.xirang/config.yaml` 或 `.yml` 保存项目配置，以平台用户配置目录保存全局工具设置，不把全局工具设置自动迁移为项目偏好。项目偏好使用受支持的对应字段。字段说明、合法取值、默认值、CLI 文档和 YAML 注释示例 SHALL 来自一致的配置定义；可选项以注释示例介绍，不为展示而启用。

          用户 SHALL 能从 setup 完成提示、顶层 help、config 说明及 YAML 文件发现配置能力。config 展示可配置内容，config project 返回当前有效值，config check 解释可用性、来源、忽略/回退项、作用阶段/制品/操作及修正建议；说明可使用英文。用户可直接编辑或委托 Agent 修改配置。

          #### 有效读取与检查

          普通读取 SHALL 选择 `.yaml`，仅在其不存在时回退 `.yml`；同时存在时不合并。合法字段经共享归一化供 CLI、运行时与工作流消费，非法字段给出诊断并采用相应回退，不丢弃其他合法字段。每次 CLI 查询反映当前磁盘内容。全局读取按默认值合并有效设置，保留普通未知字段。

          只读 check SHALL 支持详细文本及 JSON，聚合所有可继续检查的独立问题，返回真实有效值、显式/默认来源和对应作用域；它不证明 Agent 已执行自然语言规则。`hooks["tasks.before"]` 仅约束 tasks.md 编写。检查说明采用的文件位置，同时存在的 `.yml` 须标明未采用。Windows、macOS、Linux 的定位和判断语义一致。

          #### 配置生命周期

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          项目 SHALL 以 context 表达共同背景，以 hooks 在 hook 表登记的点（阶段与其自查、Quality 子阶段、内部角色、制品编写及阶段完成后）追加指导，以 extensions 启用注入知识的扩展。每个点的内容只在该点生效，阶段离开后不继续作为后续阶段规则；没有内容无附加要求，内部角色不继承阶段内容。项目可通过共同背景、相应作用点的 Hook 或它们引用的项目指导表达特殊验证要求，包括逐项核查。各项要求按既有作用域生效，不减免基本证据要求，也不自动改写模型承诺。项目 SHALL 通过 `correctionReview` 定制整轮修正后何时独立复审，通过 `optimizationReview` 定制优化后何时独立复审。两者分别指定独立指导，各自整份替换对应默认内容，可单独选择严格策略。Agent 在对应决策点读取并执行；这些选择不改变委派、交付或导入协议，也不使 CLI 成为流程裁决者。说明、有效查询与检查保持同一字段和作用域定义，用户确认的设计决定可正常交接。

          项目配置有问题时，错误和普通加载对应的警告 SHALL 各自指引 Agent 告知用户并询问尚未决定的处理方式，拼写与支持值可通过配置说明核实。回退不授权改写文件；可用字段与诊断均按所选输出模式交付。
      - name: Edge Cases and Exception Handling
        body: |-
          系统 SHALL 按下列条件交付诊断与结果，不以默认值冒充已验证配置。

          | 条件 | 结果 |
          |---|---|
          | 项目配置缺失、不可读或 YAML 损坏 | 仅真实缺失可取缺省，损坏或不可读不冒充空配置；check 定位原因并退出 1；查询、check、update 不创建、恢复或修理文件，由用户或委托 Agent 处理 |
          | 未初始化、未知嵌套字段、未知制品规则名、非法值或引用不可用 | check 给出原因与修正建议、说明存在的回退，退出 1；其余可检查部分继续 |
          | 输入属于明确忽略名单 | 项目/全局读取忽略 profile、workflows、delivery、propose、optimization 及子项；普通读取不写磁盘，前三者给出可操作警告，propose 静默忽略；check 逐项警告并建议删除，仅有此类问题时退出 0 |
          | 可选字段缺失 | 展示默认行为或无附加要求，无错误时退出 0 |
          | 文件含不兼容的历史配置 | 按格式错误报告，不改写、不采用旧键或猜测对应有效值 |
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 发现并使用项目配置

          setup 后，提示含配置路径及 config、config project、config check 三个入口；YAML 有字段说明与可选注释示例，`hooks["tasks.before"]` 的作用限于 tasks.md。

          #### 现行模板

          新项目无 configVersion，读取与检查不要求版本；setup、update 不将旧键变成新键。

          #### 严格检查与普通读取

          未知嵌套字段与合法语言配置同时存在：普通读取仍返回合法语言；check 报具体未知字段并退出 1，文件不变。仅有 optimization 输入问题时退出 0 并警告。

          #### 缺失与双扩展名

          配置缺失时 check 说明位置并退出 1，update 不重建；两种扩展名同时存在时只使用 .yaml 并列出 .yml 未采用。

          #### 阶段与制品要求分离

          只为 hooks["explore.before"] 配置讨论方法时，Explore 使用它，Propose/Apply 不作为自己的阶段规则执行；hooks["design.before"] 继续仅约束 design 制品，check 说明两个点的作用范围。

          #### 作用域独立

          仅配置 `correctionReview` 要求每次修正均复审，`optimizationReview` 仍采用默认值。另在 `reviewer.before` 要求逐项核查时，该要求只在对应角色生效，不成为新的复审触发条件。说明、有效查询和检查区分各自作用范围；项目设置不改变另一项目。
  element:project-tooling-configuration:
    declaration:
      identity: project-tooling-configuration
      kind: capability-specification
      parent: cli
      title: Project and Tooling Configuration
      definition: Project and Tooling Configuration 是 CLI 中建立和维护息壤项目及其工具环境的能力。它通过相应 CLI commands 初始化和更新息壤工作区，读取和管理项目配置，选择、安装、刷新与同步 Agent 工具集成，并维护息壤托管的 Agent 工作面及其 instructions、templates 与 references。
    sections:
      - name: Scope and Non-goals
        body: Project and Tooling Configuration SHALL 建立和维护工作区、配置及所选 Agent 工具集成，交付完整公共/阶段工作面和所需专项指导。它负责配置与交付的一致性，用户设计判断、Candidate 语义编写及项目实现由相应工作身份承担。
      - name: Business Logic
        body: |-
          系统 SHALL 通过 setup 建立新工作区并保留已有用户内容，不索取 Project Definition，不创建任何模型种子；current Semantic Model 由后续 Build 或首个 Change 建立。所选工具获得 common、六个阶段 skills、支持的内部 Agent 制品及共享 references。

          工作面 SHALL 支持 common 的自然语言阶段入口与直接阶段入口。补齐缺少公共指导时保留已选阶段，不循环加载；公共基础、阶段流程、专项规则各有唯一来源，按需加载并在同项目有效上下文中复用。复用不取消模型、Record、配置、Git 或 Quality 状态检查。

          语义写作、Design Record 和默认结构分解指导 SHALL 由框架单一来源交付，Build/Explore/Propose/Snack 按工作触发读取，不运行时依赖用户级 problem-framing skill。受管新增/更新/删除按明确名单定位，保留用户方法、skill 和未登记内容。物理路径通过平台 API 定位，Windows、macOS、Linux 等价。

          项目配置 SHALL 承载当前项目基础设置和作用域明确的偏好，AGENTS.md 承载普遍约定，全局工具设置单独管理。setup/help/config/YAML 使配置可发现；config project 返回有效值，config check 只读详细解释有效性、来源、范围与诊断；字段定义、说明和默认值一致。common 取得 context，修改协议按需加载，授权修改后重读验证，不自动保存模型建议。

          architecture.outline.definitionDepth SHALL 为非负整数，默认 2，共享默认值用于 setup、有效数据和 outline；显式 Definition projection 使用该默认，--definition-depth 仅覆盖当前调用，不裁剪层级树。

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          公共、阶段与内部角色工作面 SHALL 按 hook 表交付各点的附加指导：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，各阶段与内部角色只取得自身点的内容，与共同 context 分离。没有内容时采用内置指导，内部角色不继承阶段内容；hook 内容不自动形成模型内容，已确认设计正常交接。配置说明、查询、校验、生成面与 `.xirang/hooks.md` 使用同一张 hook 表。

          项目和工具配置命令 SHALL 在默认模式交付必要结果与可行动的诊断，在 JSON 模式一次交付且不交互。必要的工具选择、迁移或重置确认未满足时不得代选或实施待确认操作。项目配置错误及对应警告直接引导 Agent 询问用户尚未决定的处理方式。
      - name: Edge Cases and Exception Handling
        body: |-
          配置缺失/损坏时 SHALL 由用户或委托 Agent 处理，查询/check/update 不恢复。不兼容内容原样保留并明确诊断。

          非法 definitionDepth 的普通读取 SHALL 告警并回退 2，check 报错误；其他合法配置可用。指导不可用、状态已变或正文丢失时须重新取得，不能用静态复用绕过适用门禁。受管同步只更新明确对象，不覆盖用户专用指导。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 项目与工具建立

          用户只选择工具即可建立配置和对应工作面，不产生 current Semantic Model，所有公共/阶段入口可达。

          #### 自然语言与直接入口

          只加载 common 后说“探索一下这个需求”时进入 Explore；直接加载 Explore 时补齐 common，已选阶段不变。

          #### 默认深度与覆盖

          配置 definitionDepth 为 4 时有效查询和未被参数覆盖的 Definitions 使用 4；缺失默认 2，非法值普通读取回退 2 且 check 报错，命令覆盖不改配置。

          #### 内容保护

          已有配置含自定义方法、注释和排版，刷新工具工作面不改原文件，不能解析时同样保留。

          #### 跨平台受管交付

          Windows、macOS、Linux 同步后，语义写作/Design Record/default refinement 引用指向可读同版本指导，用户文件不被覆盖。

          #### 阶段指导贯通

          项目关闭所有扩展，只配置 hooks["explore.before"]：update 后Explore 与 Apply 入口各有自己的读取指令，Apply 读取结果为空且不沿用 Explore 内容，配置查询与 check 显示正确作用范围。
  element:propose:
    declaration:
      identity: propose
      kind: element
      parent: intent-first-path
      title: Propose
      definition: Propose 是 Intent-first Path 中形成和修订 Change 的阶段。它依据确认意图、有效 Summary 和适用 Record 组织 Semantic Delta 与 Change Plan，处理直接裁决及 Apply 交来的裁决，判断修订影响并核对目标语义、计划和任务的一致性。它交付可实施的 Change，不实施项目、更新 current Semantic Model 或关闭 Change。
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

          Propose SHALL 交付与确认意图一致、可进入实施的 Change。形成就绪不等于落实项目；本阶段不实施项目、不把 Delta 应用于 current Semantic Model，也不关闭 Change。
      - name: 遵循共享 Contract 语义
        body: Propose SHALL 以完整目标模型联合审视受影响 Elements 的 Declaration、Contract 和关系，覆盖承接或细化原有语义的 Elements。Contract 在宿主层级完整表达保证；按可独立演进的机制或规则体划分 Section，以 Section 为 Contract 的差量单位。示例写在 `Key Examples` 中，与规则共同明确承诺。保留必要的跨层承诺，同层不重复维护同一义务。
      - name: 编写完整 Definition 目标态
        body: |-
          Propose SHALL 为每个 ADDED 或 MODIFIED Element Declaration 编写完整目标态 Definition，SHALL NOT 以本次变化摘要、proposal 动机、design 实现方案或 Contract 义务代替 Definition；Contract-only Change SHALL NOT 为润色改写 Definition；过时或不完整的 Definition 按共享模型演进规则处理。

          - **已有确认边界**：复用 Design Summary 或记录中的确认依据，按建模规则完成完整目标 Definition。
          - **局部组织可确定**：有多个合适的表达或组织方案，但没有待用户裁决的实质选择；按本阶段的决策规则自主处理并提交审阅。
          - **存在实质决策缺口**：概念身份、职责边界或结构选择会改变已确认承诺或构成重大权衡；按本阶段决策规则处理，不猜测目标语义。
      - name: 验证确认内容到目标语义的覆盖
        body: |-
          Propose SHALL 在审阅前对照用户确认、完整适用记录、计划与目标模型，核实承诺的条件、例外、数值、时序和正反例。新建和复杂修订检查整个 Change，普通修订检查受影响内容及其关联影响。已有语义满足时可确认 no-op。CLI 负责结构一致性，语义判断由 Propose 完成，不生成独立证明。

          影响当前 Change 的 pending 问题须解决，不能忽略后宣布就绪；不影响当前目标时记录理由。excluded 仅保留必要理由，informative 进入 Plan 或来源历史，不强写为 Contract 承诺。输出简明语义判断与未覆盖身份，不以位置存在或 CLI 通过证明语义完整；按适用范围补齐遗漏，缺决策先询问用户。豁免或无 normative 内容时显式声明无条目需覆盖。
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

          两份绑定记录应随 Change 封存，若只提交一份就清理工作树，用户将无法从归档找回另一份。Propose 在审阅时直接说明这项后果，在设计风险中说明记录移动与 Git 交付的风险及应对。

          #### 中间状态写入 Contract

          Build 复制了记录快照，确认前活动来源发生变化。Contract 写明快照可以留在 Candidate，但不能继续按原审阅版本提升。

          #### 环境相关的保证

          独立检出可复现自查依据，结果取决于 Git 配置与文件名编码。写明覆盖实际读取的已跟踪文件、未跟踪文件与目录内容；仓库本地 Git 配置覆盖与非 UTF-8 文件名是否排除仍需用户选择时，先取得决定。

          #### 超出依据的保障作为建议

          已确认的脱敏设计及适用项目要求均未涵盖刻意取与响应头相同值的 Cookie。认为值得扩大识别范围时，先请用户决定，不直接扩大 Contract。

          #### 损坏输入不推断

          已确认 update 不改写无法解析的配置，check 对无法解析的配置只报告 `CONFIG_UNREADABLE`，对可解析配置报告不可读的引用。成文和局部修订后都保留这一区别，不要求从损坏输入中推断旧引用。
      - name: 建立形成依据
        body: Propose SHALL 承接 Explore 形成的已确认 Design Summary，忠实编译已确认的决定。存在 Decision Record时核对 Summary 所依赖的版本，变化影响原结论或仍有冲突时先调和并重新确认。缺少有效 Summary 时，依据项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案及验证方式的理解，不把给定路线当成完整意图。复用已明确的内容，解决会影响目标的 Definition、Contract、结构与其他实质缺口。
      - name: 使用决策依据
        body: |-
          Propose SHALL 在入口读取[Decision Recording](element:design-record) 的共享指导，通过 `xirang record list` 主动发现相关 Change-context 记录，不以 Summary 是否提及为前提。适用记录为已绑定到目标 Change 的记录及适用的未绑定 Change-context 记录；绑定到其他 Change 的记录不适用。目标 Change 确定后 SHALL 经 `xirang record bind <filename> --change "<name>"` 绑定所选的未绑定记录，绑定后记录保持活动。首次接手时完整读取当前记录，核对上下文与适用 Summary。编写相关部分确需核对时 MAY 使用 `record show <filename> --entry ...` 选择条目，不要求每段或每次局部更新前重读全文。

          Propose 与 Explore 共用记录。MAY 自主写入和维护 pending 问题、假设、建议；accepted、excluded 及既有确认的实质修改 SHALL 获用户允许，再经 CLI 局部更新，不将自行推导写成用户确认。有效上下文未发生变化时 SHALL 复用完整最新的记录内容；局部更新以 CLI 返回的本次差异及已知条目为依据。无法确定当前记录状态时重新加载后调和，不猜测或覆盖。

          SHALL 按需使用 `record status` 和 `record check` 核对基准或格式。发生上下文压缩、会话切换、相关 Semantic Model drift 或无法确定当前记录状态时，重新建立完整依据。只编译已采纳且适用的规范内容，保留条件、数值、时序、例外与具体例子；结构部分编成匹配 Delta 或确认 no-op，不按实现关系重新派生。记录不是完整 Semantic Delta；一次性约束落实到计划，持续要求对照完整目标模型，说明材料按性质进入 Plan 或 provenance。

          无记录时 SHALL 核对用户明确豁免或本次无 normative 内容声明；未声明不得当作隐式豁免或确认内容已落实，先取得记录决策，不建立空记录。记录维护本身不要求返回 Explore；需要重新实验或方向重探时返回 Explore。

          Propose SHALL 记录自身及 Apply 直接取得的设计裁决，按共享协议维护并绑定首份或后续适用 Record。复用 Explore 已记录的内容。起草和审阅中出现的新来源也适用，修改相应制品前先完成绑定。若裁决仅确认已有语义，可以只更新 Record。无记录时不为凑齐流程创建空记录。
  element:quality:
    declaration:
      identity: quality
      kind: element
      parent: change-implementation
      title: Quality
      definition: Quality 是 Change Implementation 中独立评估实现并按需改进实现的阶段。它协调整体 Review、发现处置、可选 Optimization 与适用复审，向主 Agent 提供判断完成所需的独立意见和交付事实。项目修改历史由 Git 承载，交付或放弃由 Change Closure 负责。
    sections:
      - name: 活动 Change 的显式重新验证
        body: 用户明确要求对活动 Change 从头验证时，主 Agent SHALL 保留已有实现、提交和历史，安排独立的新评价。旧意见供追溯，不能充当本次结果。恢复已有工作时，结合 Git、任务、Quality 与 Exchange 核实已完成的工作和可复用的依据，避免与尚在执行的写入冲突。
      - name: 按阶段与证据缺口推进
        body: |-
          主 Agent SHALL 在受审工作已经提交、所需测试通过时，依据实现和适用证据组织独立 Review。核实各项改进与共同效果，检查本次约定及适用模型承诺，依据适用要求与风险决定取证范围和深度。与项目约定的核查范围一致时，可复用仍适用的客观证据。关键证据暂不可取时，可带着明确缺口先审，继续调查和补证。

          主 Agent SHALL 在整轮评价的基础上查证发现与同机制影响，处理已证实的偏差。主 Agent 按项目的修正复审指导判断是否需要独立复审。采用分组审查时，并行各组构成一轮；处理该轮发现并完成修正与必要复审后，再独立评价当前提交的整体效果。整体 Review 处理后可委派 OPT。首次覆盖整个 Change，后续可缩小。Optimizer 独立验证并分项提交保留的改进，原有缺陷交主 Agent 处理。中断续做保留原委派、范围和起点，按现场核实进展。主 Agent 依据实际交付决定后续投入，OPT 结束时按独立的优化后复审指导评估累计保留改动。两类复审均按实际影响、风险与证据判断。核实原结论的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据依赖的机制时也应独立复审。其他影响明确、低风险且证据充分的改动可依靠已有验证。复审覆盖改动及其实际影响。
      - name: 实施完成的判断
        body: |-
          每个通过 Apply 完成的 Change SHALL 至少取得一次覆盖改进目标和集成结果的独立整体 Review，只有用户明确要求跳过时可免去。提前局部审查不能代替整体评价。改进及共同效果已有可信依据、约定约束及模型规范已兑现、所有实施目标与 Required Corrections 已完成或由用户明确跳过、所请求的 Review 均已收回且发现得到解决、必要验证通过、证据齐备且仍适用时，主 Agent 依据实际工作判断实施完成。跟踪的工作被跳过时仍须满足改进目标和适用要求。

          OPT 可选。实际执行的工作交付原始结果，未执行时记录简短原因。主 Agent 判断独立意见是否仍适用、是否需要进一步工作及能否完成。归档授权由用户掌握。
      - name: 质量事实与历史
        body: Quality SHALL 在每个 Change 的单一 Git 跟踪 JSON 中互斥、原子地保留实施基线、按委派关联提交和范围的 Reviewer 原始评价、OPT 原始交付或未执行原因。正式历史按实际交付逐条保留，独立于本地 Exchange 的可用性。任务记录进度，Git 记录实现及恢复。CLI 核实操作依据，不根据意见内容、数量、编号或到达顺序宣告通过或规定下一步。
      - name: Key Examples
        body: |-
          以下结果 SHALL 由主 Agent 依实际证据判断。

          #### 证据待补

          实现已提交，约定验证所需环境暂不可用。Reviewer 已独立审查可得证据并交付整体评价，缺口仍在。主 Agent 继续处理其他发现，补齐必要证据前保持相应任务待办、实施未完成。

          #### 新的独立判断

          用户因旧证据不可信要求对同一提交重新整体审查。新委派交付后可分别读取两条评价，主 Agent 依据本次结果判断。
  element:quality-aware-instructions:
    declaration:
      identity: quality-aware-instructions
      kind: capability-specification
      parent: deterministic-operations
      title: Change 进度与质量概况
      definition: Change 进度与质量概况是 status 汇集制品就绪情况、两组任务进度和质量事实的能力。它区分可继续处理的输入与需要补齐的形成制品，向 Agent 提供判断依据。实施完成和归档授权由参与者决定。
    sections:
      - name: Scope and Non-goals
        body: 推进状态 SHALL 反映完整 Change 的必需输入是否齐备。独立评估和质量活动的安排由 Agent 结合工作进度与证据判断。
      - name: Business Logic
        body: |-
          `state` SHALL 只有 `blocked` 与 `ready`。缺少必需制品、缺少合法目标声明、已有任务清单不合法或无法可靠读取时，返回 `blocked` 和具体缺口。其余为 `ready`，包括合法待办、合法跳过，以及显式无目标且修正组缺省或合法的 Change。

          默认查询 SHALL 同时提供已导入 Review 的类型、受审提交、目标范围及是否已导入整体评价，以及实际 OPT 交付或未执行原因的概况。既有待办和任务完成度不影响这些事实的可见性。Quality 缺失、内容或顺序均不决定 `state`。
      - name: Edge Cases and Exception Handling
        body: 状态 SHALL 不比较 HEAD 或工作区，不从历史意见顺序推断覆盖。读取不支持或损坏的 Quality 时明确诊断，不推定通过。
      - name: Key Examples
        body: |-
          以下组合 SHALL 验证推进状态与事实独立。

          #### 待办修正与历史意见并存

          G1 至 G3 已完成，R1 仍待办，同一提交上有两组目标评价、尚无整体评价。`state` 为 `ready`，仍显示 R1 待办与两组已导入事实。完成 R1 及必要复审后仍为 `ready`，此时仍无整体评价。对修正后提交的整体评价导入后，状态不变，各份意见分别显示实际受审提交。

          #### 只有两个修正

          其余制品齐全，`tasks.md` 以 `## Goals: none` 开头，只跟踪 R1 和 R2，二者均待办，状态 ready，Goals 为 0/0/0/0，修正的总数、完成、跳过、待办为 2/0/0/2。完成 R1、由用户跳过 R2 后保持 ready，修正进度为 2/1/1/0。缺少 R2 的 Skip 原因则 blocked。

          #### 跳过理由不完整

          目标完成 2、跳过 1，修正完成 1、跳过 1。合法跳过时默认查询与 `--no-quality` 均为 `ready`。删除父级必要的 Skip 后两者均为 `blocked`，已有独立评价不能弥补该缺口。
  element:quality-cli-gate:
    declaration:
      identity: quality-cli-gate
      kind: capability-specification
      parent: quality
      title: Quality CLI
      definition: Quality CLI 是以实施基线、Git 与委派上下文为依据的确定性操作能力。它记录基线，核实交付所对应的项目状态，导入原始意见并查询实际进展。独立判断属于受托者，是否推进与如何处置由主 Agent 决定。
    sections:
      - name: 统一输出与诊断结构
        body: '`xirang quality` 各子命令 SHALL 在默认模式将必要结果写入 stdout，警告和错误写入 stderr。无必要返回值且无诊断的成功写入默认静默，JSON 仅返回 `{"success":true}`。调用失败保留稳定 code，结构非法使用 `INPUT_INVALID` 并以 2 退出，关联不符或操作失败以 1 退出。字段诊断在适用时以 `scope` 指出字段位置，并给出 expected、actual 和 suggestion。`--json` 将请求结果放入 `data`，诊断和处置建议放入同一对象的 `diagnostics`。默认可直接取得基线与未提交路径、状态中的委派事实和显式请求的历史。成功查询如实呈现缺失的事实。'
      - name: 协议说明的单一来源与投影
        body: CLI 帮助与工作面 SHALL 从实现使用的同一份命令和字段定义生成对应协议。命令帮助说明用法、选项、必填输入、最小合法示例、确定性关联、退出码和诊断。主 Agent 的 Quality CLI reference 提供命令和委派输入形状，Reviewer 与 Optimizer 各自取得适用的交付 schema。阶段和角色指导承载执行时机与处置。归档工作面只消费所需查询和归档结果。
      - name: Scope and Non-goals
        body: "`quality baseline`、`import`、`skip-opt` 和 `status` SHALL 围绕活动 Change 的单一 Quality 记录提供确定性操作；委派的建立、打开与改动路径查询由 [Assignment Commands](element:assignment-commands) 承担。CLI 校验当前操作涉及的格式、所属委派、检出与提交关联。任务处置、证据评价、是否进入下一活动或交付由 Agent 判断。"
      - name: Business Logic
        body: |-
          **实施基线**

          `xirang quality baseline <change>` SHALL 在首次记录时保存 `baseCommit`、`branchName` 和绝对 `checkoutRoot`。默认取当前 HEAD，指定 `--base <commit>` 时解析该提交并要求它是当前 HEAD 的 Git 祖先，适用于实现已提交的 Snack。CLI 不推断实现从何时开始。首次记录时列出并拒绝本 Change 目录与绑定 Record 以外的未提交改动，显式 `--include-dirty` 可纳入工作，文件保持原样。

          当当前 checkout 是尚无 Change 隔离记录的 linked worktree 时，`quality baseline` SHALL 要求 `--exchange-root <absolute-root>`，用它定位并初始化 Exchange；路径必须为同一 repository 的 Git checkout 根。隔离记录存在时，CLI 从记录定位 Exchange root；如果同时提供 `--exchange-root`，该路径 SHALL 与隔离记录一致。参数只决定 Exchange 所属项目根，不改变记录的 `checkoutRoot`。CLI SHALL 在创建 identity 或 owner 前完成路径核验。已有基线时只核对当前分支和检出根，一致则返回原基线，不因 HEAD 推进或未提交工作而改变。不同则报告两组值。

          **按委派导入**

          主 Agent 在记录的实施检出运行 `xirang quality import <change> --assignment <id>`，委派类型由该委派决定。CLI 从原始工作区定位相应 Exchange。首次导入时在写入锁内核对实际写入根和分支、所属仓库和基线、委派类型与工作位置，按上下文读取 `opinion.json`，只检查相应结构、必填内容和可确定的关联。由 CLI 绑定能从上下文或 Git 确定的事实，调用方只指定 Change 和委派编号。每份交付按委派原子写入，重复请求按原委派和交付内容核对，已记录的提交不随之后的 HEAD 重新绑定。

          **Review**

          首次导入 SHALL 在上下文指定的受审检出复核委派条件，要求该处 HEAD 仍是上下文中的受审提交。还 SHALL 核对上下文 UUID 与实施 Change 的 identity；提前局部 Review 另外核对 detached Review Change 的 identity。Context、owner 与各参与 Change identity 任一缺失或冲突时，发布、打开、接续或首次导入均失败，不写入正式 Quality 评价。仅实施检出可有本 Change 的 `.quality.json` 未提交。提前局部审查核对独立检出，实施分支在此期间可继续推进，但身份必须保持相同。评价文件自身不填受审提交。

          - `full/change` 评价提案中各项改进并交付整体结论，`full/group` 按非空的改进名称评价指定组，`early-partial` 评价指定的已完成实施目标。三者均交付非空 `targets`。每项有 `target`、`completeness`、`correctness`、`coherence`、`risk`、`evidence`、`recommendation`，可附 `notes`。
          - 承担整体评价时交付 `overall`，含 `conclusion` 和 `recommendation`。同一人一次负责目标与整体时两部分齐备。分组后另行委派的整体汇总只交付 `overall`，以引用定位相关分组及复审意见。这次汇总与所引用的评价各用独立编号，分别绑定各自的受审提交，引用不要求提交相同。
          - `reviewKind` 为 `follow-up` 的复审交付 `followUp`，含 `subject`、`conclusion` 和 `recommendation`。

          所需评价字段为非空自然语言。CLI 不要求结果标记、等级或发现清单，也不从文字推断覆盖或结论。

          **OPT**

          CLI SHALL 从 Opt Context 取得起点，从实施检出当前 HEAD 取得结果，核实结果可由起点沿 Git 历史到达。中断接续仍从原委派的起点计算。首次导入时只允许本 Change 的 `.quality.json` 未提交。无保留改动可以是同一提交，只读检查要求起点与结果相同。改进交付含 `changes`、`verification` 与 `recommendation`，保留的各项以 `commit` 注明自身提交，并说明收益依据、文件和行为影响，可附 `attempts`、`unresolved`。各项提交须可解析、各不相同，位于原起点之后且为结果提交或其祖先。CLI 只核对这些提交关系与字段，不解释收益或据此判定工作归属。只读交付含 `opportunities` 与 `recommendation`。没有保留改动或可取机会时允许相应集合为空，仍须说明实际结果与建议。交付文件不填起止提交。

          `xirang quality skip-opt <change> --reason <text>` 记录确未执行的非空简短理由，持久化取值为 `not-performed`。已经执行的只读检查和无改动工作按实际交付导入。创建或导入 OPT 不要求先有特定 Review 记录。

          **只读查询**

          `xirang quality status <change>` SHALL 联合本地委派与正式历史，按编号报告类型、范围、适用提交和状态，并给出基线、OPT 交付概况或未执行理由。有效上下文已发布为已创建，出现交付文件为已交付，正式记录已经保存为已导入。已交付只表示文件已到达，已导入以正式记录为准，不表示评价结论。`--history` 在摘要之后追加完整正式历史，不重复摘要。

          JSON 的 `data` 为 `{change, record, baseline, review, opt, assignments, outstanding, gaps}`：

          - `record` 为 `absent` 或 `present`。
          - `baseline.status` 为 `missing` 或 `recorded`，后者带基线提交与分支；尚未记录基线是正常初始状态，不作为错误，并提示下一步运行 `xirang quality baseline`。
          - `review.full` 为 `absent` 或 `imported`，表示是否已导入覆盖整个 Change 的评价，`review.latest` 给出最近一次导入的编号、范围与提交。
          - `opt.status` 为 `absent`、`delivered` 或 `not-performed`（带未执行理由）。
          - `assignments` 是唯一的委派列表，每项 `{id, role, kind?, scope?, commit, status}`，`status` 为 `created`、`delivered` 或 `imported`；不另设与之重复的评价列表，也不以与 `scope` 同名的布尔字段表达是否含整体评价。
          - `outstanding` 列出尚未导入的委派编号。
          - `gaps` 每项 `{code, message, assignmentId?}`。

          枚举一律为小写连字符形式。默认文本分行给出 Quality 记录与基线、review、opt、outstanding 与 gaps，不输出单行 JSON。
      - name: Edge Cases and Exception Handling
        body: |-
          首次建立基线时，非 Git、detached HEAD、指定提交不存在或祖先关系无法确认均 SHALL 失败，保留原件。linked worktree 尚无 Change 隔离记录而未提供 `--exchange-root`，路径不是绝对 checkout 根、属于另一 repository，或与既有隔离记录不一致时，CLI SHALL 在写入 identity、owner 或基线前失败。首次建立 legacy owner 时，只接受可确定的原始与实施根历史，以及空的可识别回执标记；任一根的历史未决、标记目录非空、或 Exchange 与 Change/Context identity 不一致均失败。提前 Review 在实施 identity 缺失或冲突时不发布、不打开、不导入，原始 opinion 与 Quality 记录保持不变。无可用上下文、缺交付文件、角色不符、必填字段为空、检出或提交不符均不得首次导入。读取到不支持的活动记录时明确报告版本错误。查询发现缺失或损坏的本地资料时，标出可确定的事实和具体缺口，不推测成功，也不消除已有正式记录。仅有空目录时保留占号，不视为有效委派。

          委派上下文和意见 SHALL 依当前协议对应的类型和字段核验，不接受旧复审类型、旧交付字段或与当前格式混用的交付。校验失败保留已有记录和交付原件，不推断已导入。
      - name: Key Examples
        body: |-
          以下案例 SHALL 以实际检出、记录与状态输出判定，Windows 和 POSIX 结果一致。

          #### 基线首次记录与恢复核对

          分支 `feat-x` 的 `/repo` 仅有 `.xirang/changes/feat-x/` 与其绑定 Record 未提交，首次记录当前 HEAD、`feat-x` 与 `/repo`。随后切到 `main` 再运行，失败并给出两者。切回并推进 HEAD 后重跑，原基线不变。

          #### linked worktree 尚无隔离记录的首次基线

          实施 checkout 为同 repository 的 linked worktree `/work/impl`，原始 Exchange 根为 `/repo`，Change 尚无 `.git-isolation.json`。`quality baseline demo --exchange-root /repo` 保存 `/work/impl` 的 `checkoutRoot`，但把 legacy UUID owner 放在 `/repo`；遗漏参数、传入相对路径、其他 repository 的 checkout，或隔离记录存在后传入不同根时，均在写入身份与基线前失败。

          #### 其他未提交改动需要确认

          首次运行 baseline 时另有未提交的 `src/a.ts`，拒绝并列出该路径。带 `--include-dirty` 重跑后记录基线，文件内容不变。

          #### Snack 指定实现前的提交

          A → B → C，B 和 C 已包含实现。首次以 `--base A` 记录时保存 A。另一首次记录指定不存在的提交或与 C 分叉的 D 均被拒绝。

          #### 同一提交的两组与整体评价

          实施检出 M 在 A 上，委派 1、2 分别评价提案中的“统一判定”和“改进更新提示”。先导入 2 留下未提交 `.quality.json`，仍能导入 1。单独的整体委派 3 引用两组，只有完整 `overall` 即可导入。三条记录都关联 A。若 1 缺少 `risk` 或 3 缺少 `conclusion`，对应导入失败。

          #### 跨提交引用与导入

          委派 1、2 对 C1 的意见均已导入。修正后在 C2 创建整体委派 3 并引用 1、2。首次导入 3 时受审检出仍在 C2，结果关联 C2，1、2 仍关联 C1；若首次导入前已推进到 C3，则拒绝导入 3，保留已有历史。

          #### 提前意见只写入实施检出

          独立 detached 检出仍在 A，实施检出 M 已前进到 B，A 尚未合入。从 M 的基线分支可导入并绑定 A。从独立检出、另一工作树或 M 的其他分支写入均失败。首次导入前若受审检出换到 C 或有未提交 Delta，则原记录不变。

          #### 提前 Review 的实施身份

          提前 Review 的 Context 与 detached checkout 记录 UUID A，实施 checkout 也记录 A，且 Exchange owner 为 A；允许实施 HEAD 前进后创建、打开和首次导入。若实施 identity 缺失或变为 B，则创建与打开失败，首次导入不写正式意见；恢复 A 后原 delivery 可正常导入。

          #### 复审及 OPT 交付

          修正复审提交非空 `subject`、`conclusion`、`recommendation` 组成的 `followUp` 即可导入。从 A 开始 OPT，两项改进依次提交 B、C，导入记录 A 至 C。切到与 A 分叉的 D 时首次导入失败。在 C 上只读检查未发现机会，导入 C 至 C 的实际交付，不能用未执行理由覆盖。

          #### 接续后的分项提交

          委派 7 的历史为 C0 → C1 → C2。中断前提交 A 为 C1，恢复后提交 B 为 C2。各项分别注明 C1、C2，导入一次，正式起止为 C0 与 C2。若两项填同一提交、某项填 C0 或不在这段历史上的提交、检出尚有未提交的实现改动，均拒绝首次导入，保留原文件和历史。

          #### 中断与状态

          委派 7 发布上下文后显示已创建。交付文件到达后为已交付，导入成功后为已导入。Exchange 丢失后仍能在 `--history` 中取得 7 号原始评价。

          #### 分类失败与成功导入

          结构非法的质量输入以 2 退出，JSON 结果 success 为 false，诊断保留 INPUT_INVALID 和适用字段信息。关联不符退出 1。正常导入且无额外结果或诊断时不回显意见，JSON 仅返回成功。

          #### 复审交付不接受旧字段

          当前复审上下文的 `reviewKind` 为 `follow-up`。交付 `reassessment` 对象，或在 `followUp` 中以 `assessment` 代替 `conclusion`，均拒绝导入。已经提供 `conclusion` 再附旧字段也拒绝。委派仍可追溯，原交付和已有历史不变。合法意见成功导入后即使丢失本地交付，仍能查到原结论、建议及受审提交。
  element:quality-writeback:
    declaration:
      identity: quality-writeback
      kind: capability-specification
      parent: quality
      title: Quality Writeback
      definition: Quality Writeback 是每个 Change 的正式质量历史存储能力。它负责在单一受管记录中关联基线、委派、原始交付与提交，处理并发和重复写入。委派中的工作材料留在本地 Exchange，进度由任务记录。
    sections:
      - name: Scope and Non-goals
        body: Quality SHALL 仅通过 CLI 原子维护每个 Change 的单一 Git 跟踪文件 .xirang/changes/<change>/.quality.json。实现历史与恢复由 Git 承担，不保存代码快照、manifest、执行进度、原始测试输出或平行日志。
      - name: Business Logic
        body: |-
          正式记录的格式为 `schemaVersion: 8`。记录 SHALL 保留 Change 身份、实施基线、逐次 Review 评价与 OPT 交付或确未执行的简短原因。每次导入保留原始评价或交付内容、委派编号、类型与实际范围，Review 绑定受审提交，OPT 绑定起止提交。独立意见均可追溯，包括后到的意见、不同的判断和优化中放弃的尝试。历史只记录这些事实，执行日志、主 Agent 每轮综合判断和完成声明均不属于记录。

          写入按 Change 互斥，在锁内重读、复核、追加，用同目录临时文件和原子替换发布结果。以 Change 和 `assignmentId` 关联交付。已导入相同委派和相同内容的重试保留原条目，内容或关联不同则报告冲突。比较 JSON 内容时忽略对象键顺序和排版，保留数组次序及评价原文。不同委派即使同提交、同内容也各自保留。Windows、macOS、Linux 采用平台路径 API 和相同的写入保护。
      - name: Edge Cases and Exception Handling
        body: |-
          缺少 `.quality.json` 表示无正式记录。读取到不支持的格式 SHALL 明确报告 `QUALITY_RECORD_VERSION_UNSUPPORTED`，损坏或 Change 身份错误时报告相应诊断。保留文件原始字节，由用户决定如何处理。锁冲突、复核不符或替换失败时原记录保持不变，重试以锁内重读结果为准。确未执行的声明不得覆盖已有 OPT 交付。仅缺少 Exchange 文件不影响已导入历史。

          保留历史归档和既有忽略规则，不读写、迁移或清理 `.quality-state.json`、`.quality-log.jsonl`、`.quality-lock` 或 `.quality-evidence/`。
      - name: Key Examples
        body: |-
          以下场景 SHALL 以正式文件内容和可读历史为准。

          #### 分组意见与重试

          同一提交的委派 1、2 逆序交付，导入后两条原文均在。重复导入 1 的同一 JSON，历史仍为两条。只改对象键顺序结果相同，改动一句建议则报冲突，文件保持原字节。另一次委派 3 交付与 1 相同的评价，导入后共三条。

          #### 互斥保护

          Windows 和 POSIX 各有两个写入者竞争，成功操作不丢失。冲突方重读后仍可追加独立有效意见，原子替换失败不留下半条意见。

          #### 文件交付后中断

          委派 4 写完 `opinion.json`，首次导入写入失败。Quality 未出现该条，原文件仍可重试。导入成功后丢失 Exchange，历史仍有完整评价和受审提交。

          #### 旧活动记录

          活动 Change 的 `.quality.json` 为版本 7，只有实施基线或已有审查意见。读取或尝试写入均报告 `QUALITY_RECORD_VERSION_UNSUPPORTED`，不转换、不重置，原件逐字节不变。版本 6 同样不支持。没有记录的新 Change 建立基线时写入版本 8。历史归档不受影响。
  element:realization:
    declaration:
      identity: realization
      kind: perspective
      parent: project.root
      title: Realization
      definition: Realization 是将项目意图落实为项目状态的 Perspective。推进过程说明如何构建或重建 Semantic Model、形成、实施和收束 Change。协作结构说明参与者的职责、决策依据的维护、交互界面、扩展知识与本地交接空间。两个角度共同解释如何落实用户授权的工作，目标语义由 Semantic Model 与 Change 表达。
    sections:
      - name: 通过 Semantic Model Build 构建模型
        body: |-
          Realization SHALL 通过 Semantic Model Build 构建或重建 Semantic Model。

          - **项目需要建立模型**

            - 用户授权模型构建范围与依据
            - Realization 进入 Semantic Model Build
      - name: 通过 Change Realization 落实变更
        body: |-
          Realization SHALL 通过 Change Realization 将已授权 Change 落实为项目新状态并完成收束。

          - **Change 获得授权**

            - 完整 Change 可进入实现
            - Realization 推进 Change Implementation 与 Closure
      - name: Participants 承担协作职责
        body: |-
          Realization SHALL 由 Participants 承担授权、判断与编排。

          - **推进需要语义判断**

            - 确定性操作不足以完成决策
            - 适用 Participant 承担判断
      - name: Interaction Surfaces 提供操作支撑
        body: |-
          Realization SHALL 由 Interaction Surfaces 提供配置、呈现与确定性操作。

          - **推进需要模型操作**

            - Agent 需要查询、校验或状态转换
            - 它通过适用 Interaction Surface 完成操作
      - name: 以两个维度完整描述落实
        body: |-
          Realization SHALL 由推进过程完整描述 Activity 或 Stage 的入口、推进、约束与结果，并由协作结构完整描述 Participant 或 Agent 工作身份的授权、责任、判断、操作、协调与交付。

          - **理解同一落实工作**

            - 用户或 Agent 查看一个 Realization 工作
            - 推进过程说明工作如何成立且协作结构说明主体承担什么职责
      - name: 允许跨维度语义覆盖
        body: |-
          推进过程与协作结构 MAY 在各自维度表达相互覆盖的规范语义，且任一维度 SHALL NOT 被表达为另一维度的差量。

          - **Role 承担 Activity**

            - Agent 工作身份描述其承担 Activity 的相关职责
            - Activity 与 Role Contracts 分别保持各自维度的完整语义
      - name: Extensions 注入阶段知识
        body: |-
          Realization SHALL 允许 Extensions 在框架声明的 hook 点为阶段、内部角色与制品编写追加知识。注入只增加指导，不改变推进过程的门禁、用户授权与协议格式；去掉某个扩展时推进过程仍按核心规则运行。

          - **项目关闭 Git 扩展**

            - 项目的 `extensions` 不含 `git`
            - Apply 在当前分支工作，归档后不合并、不清理，其余门禁不变
      - name: 在授权范围内协作
        body: Realization 中的 Agent SHALL 依据整体目标调查履职所需的上下文，在各自职责和授权内行动。有价值的职责外发现连同依据、影响和建议交给责任方，主 Agent 判断后续安排。只有受正确性、可行性或授权问题影响的工作暂停。
      - name: 共享本地交接资料
        body: 同一 Change 的 Agents SHALL 经原始工作区的 Exchange 跨检出、跨会话交接委派与工作资料。它只在本地留存，随交付或放弃独立归档。已导入的独立意见由 Change 的正式 Quality 记录保留。
      - name: 跨阶段的决策依据
        body: 构建模型与形成、修订 Change 时，参与者 SHALL 通过 [Decision Recording](element:design-record) 传递意图、决定、理由及适用范围。记录服务于确认与核对，不独立确定项目目标。
  element:realization-process:
    declaration:
      identity: realization-process
      kind: perspective
      parent: realization
      title: 推进过程
      definition: 推进过程是按落实工作如何发生的过程角度组织 Semantic Model Build 与 Change Realization 的 Perspective。它包含各阶段和活动的入口、顺序、约束与结果，不包含承担这些工作的 Participants、Agent 工作身份或 Interaction Surfaces。
    sections:
      - name: 推进过程维度组织
        body: |-
          realization-process SHALL 从过程推进角度组织 Realization 的落实活动：Semantic Model Build 构建或重建 Semantic Model，Change Realization 将已授权 Change 落实为项目新状态并收束。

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
      kind: capability-specification
      parent: agent-workbench-projection
      title: 共享 Reference 交付
      definition: 共享 Reference 交付是息壤完整专项指导的项目级交付契约。它按 Agent 正在做的事分组组织唯一内容来源，承载语义写作与质量协作等独立指导，维护项目根引用、文件唯一性、工具中立、按需加载和用户模板路由；公共基础与阶段流程由 skills 承担，物理同步由工作面整体执行。
    sections:
      - name: Scope and Non-goals
        body: 共享 Reference 交付 SHALL 在项目级提供工具中立、按主题唯一维护的完整专项指导，并支持按需读取和用户模板路由。公共基础与阶段流程由 skills 承担，实际角色执行由 Agent 承担。
      - name: Business Logic
        body: |-
          三分区差量的 Definition、Guidance、Template SHALL 从 semantic-delta 制品的写作指导源文件投影到项目根 `.xirang/references/artifacts/semantic-delta.md`，文件名与工作面入口一致，Windows、macOS、Linux 上均可按项目根定位。

          内置 reference SHALL 唯一物化于项目根 `.xirang/references/<组>/<名>.md`，源文件为安装包内 `guidance/references/<组>/<名>.md`，两者一一对应；各工具 skill 目录不保存副本。内置文件按组放在对应子目录，目录名不证明其中每个文件都归 Xirang 管理，文件名不带 `xirang-` 前缀；名称与所在组及职责一致，而不是沿用旧文件名。reference 按 Agent 当下正在做的事组织：阶段专属内容按阶段分组，跨阶段内容按动作分组，共 38 份：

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

          生成入口标明 project-root file，以项目根解析路径；skill、内部 Agent 制品、reference 与共享片段中的引用使用 POSIX 记法的 `.xirang/references/<组>/<名>.md`，物理定位经 Node.js path API 完成，Windows、macOS、Linux 上交付相同的子目录结构。内容与规范生成源一致，同一完整规则只在一个位置维护。

          同步 SHALL 逐文件覆盖清单内的受管文件，按需创建组子目录，不做目录级删除；清理只作用于显式登记及受管依据可确认的对象，不按名称模式猜测所有权。用户修改的受管文件按源模板重新交付，自定义方法和模板使用独立文件，留在 `.xirang/references/` 顶层或用户自选位置。

          此前平铺交付的 31 个 `.xirang/references/xirang-*.md` 文件名 SHALL 作为显式清理清单登记在同步器中。update 时，清单内文件仅在带有 Xirang 托管标记或内容与已登记的已知版本一致时删除；清单外文件、不满足受管依据的同名文件以及 `.xirang/references/` 顶层的用户文件一律保留。

          完整专项指导 SHALL 覆盖模型导航、语义写作及业务规格、结构分解及方法编写、证据与测试质量、配置修改、Decision Recording、Quality 与恢复。Decision Recording 指导 SHALL 按动作分为三份：`records/use.md` 承载使用记录（读取、面向用户呈现、记录决定与 Summary 门禁），开始使用记录时以及 Propose、Build 进入时读取；`records/write.md` 承载写入记录（确认即记录、条目写入标准、写入协议），需要写入或修订记录时读取；`records/compile.md` 承载编译记录（Change 记录选择与绑定、写作规则），选择、绑定记录或把记录编入 Change 或 Candidate 时读取。Explore 不读取编译指导。把记录原名复制到 Candidate 的 `records/` 的规则仅 Build 使用，由 `build/review.md` 承载。共享语义写作指导规定当前状态、Declaration/Contract 边界、Section、示例与源意图忠实性；质量协作指导衔接独立取证、委派、评价处置、复审、优化和交付，恢复入口在 Apply。common 承载配置使用核心（context 读取与 hook 作用范围）；写制品才需要的配置规则由 `configuration/use.md` 承载，主 Agent 编写或修订受工作流管理的文档前读取；用户修改请求按需读取 `configuration/edit.md`。

          `apply/implementation.md` 提供实施、修正、验证与提前局部 Review 的判断依据。`quality/review.md` 承载各类 Review 的委派和委派前自查。`quality/review-findings.md` 承载整轮调查、同因问题处理、复发、修正及复审安排。`quality/optimization.md` 承载优化委派、结果处置和后续判断。中断的优化委派由 Apply 的 Resume 指导接续。`apply/output.md` 承载实施完成判断、完成指导、报告与交接。`quality/cli.md` 投影命令与委派输入格式。各入口按决策需要获取指导，委派步骤不重复各类审查的进入条件。

          `model/expected.md` SHALL 统一承载目标语义读取协议：以 `xirang expected <change>` 列出改动对象，按 identity 读取当前问题需要的目标内容，仅需完整改动目标时用 `--all`。协议由使用方触发，与通用模型导航分开交付。

          `implementation/coding.md` SHALL 是 Apply、Reviewer 与 Optimizer 共享的 [实施与证据判断指导](element:agent-prompt-guidance) 的唯一交付来源，承载 Verification and Validation（含可信证据与测试质量）和 Code design（含可测试性）。按实施或评价成果及其证据的需要读取。代码设计优先删除、标准库、平台原生能力、已安装依赖和直接表达，保持职责与控制流清晰、改动易局部化、各部分内聚、依赖显式且最小，不强行拆开相互依赖的部分，只为当前实现的具体收益增加结构。

          `experiments/routing.md` SHALL 承载主 Agent 的实验路由：需要用户实时参与的实验由主 Agent 亲自执行，输出无论大小写入文件、只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 与 Apply 在需要实验时读取。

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

          `cli/use.md` SHALL 集中说明 CLI 默认结果供直接阅读，程序处理时可考虑对支持的命令加 `--json`。由公共工作面提供按需入口，其他指导按各自任务给出具体调用，不重复维护完整规则。
      - name: Edge Cases and Exception Handling
        body: |-
          写入前 SHALL 校验全部 reference 文件名全局唯一及内容工具中立。文件名冲突须报告文件与来源且不写入；包含需专门转换的工具语法时报告 reference 与匹配内容，不写入该 reference。未登记用户文件保持原样，受管前缀本身不证明可删除。

          提交说明由 `git.commitGuide` 指定；未配置时没有附加格式要求，不可用时按项目配置读取规则告警并按未配置处理。配置选中的分解或复审指导无效或不可读时报告具体缺口，停止依赖该项的工作，不以另一份指导代替。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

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

          #### Decision Recording 指导按用途载入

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

          项目的 `quality/seal.md` 有托管标记，`apply/partial-review.md` 由用户独立编写且无受管依据，另有 `quality/my-review.md` 作为项目复审指导。update 清除前者、保留后两者及项目选择。新工作面从实施指导得到提前审查条件，无需读取旧路径。

          #### 配置未指定提交格式

          项目未设置 `git.commitGuide`，Apply、Optimizer 与交付后的 Archive 均能按实际改动编写简洁说明。指导文件不可读时报告告警，不寻找内置模板。

          #### 指导退役与用户文件同在

          Windows 与 POSIX 项目中，`quality/reach.md` 与 `quality/open-ended-reach.md` 带托管标记，另有用户自定义 `docs/custom.md`。update 清理两个登记的受管文件，保留用户文件与配置原件；若其中一个同名文件缺少受管依据，则保留它。新装和更新后的工作面均不交付或依赖这两份指导。

          #### 按文件名和归属更新

          Windows 的 `C:\work space\demo` 与 POSIX 的 `/work space/demo` 上更新已选工具，均能从使用处取得 `model/expected.md`；移除有托管依据的 `implementation/external-systems.md`。同名但无归属依据的用户文件和相邻自定义文件保留，不因路径相近而删除。

          #### 按精确相对名退役测试指导

          Windows 项目根 `C:\work\demo` 与 POSIX 项目根 `/work/demo` 下各有受管的 `.xirang/references/testing/test-quality.md`，同目录还有用户的 `custom.md`。更新后旧受管文件和读取它的入口消失，用户文件原样保留。再次更新不重建旧文件。若同名文件无受管标记也不匹配登记版本，则保留它；新安装不生成该文件。

          #### 复审文件更新的所有权边界

          旧项目有受管的 `quality/reassessment.md`，同目录的 `opt-reassessment.md` 已由用户自建，不含受管标记且不匹配登记版本。更新后两份新默认指导可用，仅清理前一份受管旧文件，用户文件保留，不因仍存在同名旧文件而改用它。
  element:reviewer:
    declaration:
      identity: reviewer
      kind: element
      parent: internal-agents
      title: Reviewer
      definition: Reviewer 是独立于实施判断、对受托范围提供基于证据的实现评价的 Internal Agent。它评估改进目标、集成效果或指定改动及影响，并对评价的依据与范围负责。它只读项目，交付意见与建议，处置和最终交付判断由主 Agent 承担。
    sections:
      - name: 独立取得 Review 证据
        body: |-
          Reviewer SHALL 从 CLI 核实的委派定位实际检出，读取 Change、目标语义、受审提交及相关项目证据，依据提案改进、约定方案和模型承诺独立判断结果、现实风险与受影响行为，核实未跳过的实施目标和修正，不重查跳过项历史。根据累计差异追踪必要的调用关系、依赖和测试，包括未修改的入口。独立核查修正是否掩盖症状、应退役的旧职责是否仍生效、数据处置是否越权。复用客观证据前独立核实其内容、覆盖、提交和结果。证据不足、结论可疑或风险重大时主动深入调查。

          分组后受托整体评价时，Reviewer 直接读取指定的原始意见，对照各自受审提交与后续修正，独立核实当前提交的组合效果。主 Agent 提供的补充背景可用于定位，判断依据仍由 Reviewer 核实。受托复审时依据原评价所审提交至当前 HEAD 的实际变化复核问题及其影响。
      - name: 交付结构化 Review 结论
        body: |-
          Reviewer SHALL 在受托范围内给出有依据的自然语言评价和建议。承担目标评价时，对每个受托目标分别说明达成度、正确性、一致性、风险与影响以及验证充分性；负责整体时判断是否解决用户原始问题、端到端效果、跨目标冲突与遗漏、重要风险及证据缺口。针对性复审重点回答指定改动有何效果、是否引入回归、先前结论是否仍成立及证据是否充分。

          Reviewer 负责按机制归并发现，分别说明已证实的偏差、已核实仍成立的情形与未核实范围。歧义影响结论时，指出具体依据和各合理读法的后果，交主 Agent 处理。对现行目标的符合性评价与语义修订建议分开交付。完整评价写入 Exchange，向主 Agent 返回文件位置与简短摘要，突出判断、值得关注的发现、相关目标和建议。由主 Agent 导入并决定处置。
      - name: 保持只读且不修改项目与任务
        body: Reviewer SHALL 只写本次 Exchange 中自己的意见与工作资料。对项目实现、Change 制品、任务、Quality 和 Git 历史只读。可自主使用环境工具运行无外部副作用的检查；涉及真实副作用的操作只审阅已有证据。发现职责外的重要问题时报告影响与依据，继续不受影响的工作。输入无效、受审对象不清或发现 HEAD 改变时，向主 Agent 报告委派问题，不出具意见。
  element:semantic-delta:
    declaration:
      identity: semantic-delta
      kind: element
      parent: change
      title: Semantic Delta
      definition: Semantic Delta 是 Change 中相对于当前 Semantic Model 表达本次演进所引起模型变化的条目集合。它与当前模型共同唯一确定 Expected Semantic Model，区别于对本次实施的安排。
    sections:
      - name: 唯一确定目标模型
        body: |-
          Semantic Delta SHALL 由一组 Semantic Delta Entries 构成，并与当前 Semantic Model 共同唯一确定 Expected Semantic Model。

          - **应用完整 Delta**
            - 同一 Change 的全部 Entries 一并应用
            - 结果是唯一的 Expected Semantic Model

          已初始化工作区没有语义内容时，首个 Change SHALL 以有效的空实体集作为运算基准。全部 Entries 的应用结果仍须满足完整模型的规则。

          目标模型 SHALL 表达演进后持续成立的项目要求。已有承诺满足要求时无需条目。没有模型变化时集合为空，目标即当前模型；空差量的完成标记不属于 Entries。分区按实际变化使用，仅有关系变化时不制造 Element 差量。
      - name: 与 Model 同构存储
        body: |-
          Semantic Delta SHALL 持久化于 `.xirang/changes/<change>/` 的三个模型分区，并在 Model 单元字段基础上为每个 Entry 携带 operation。

          - **加载 Change Delta**
            - CLI 读取一个活动 Change
            - CLI 从三分区联合加载全部 Entries 而不从 Plan 推断缺失语义

          - **创建结构 delta**
            - change 修改 Metamodel、elements、containment 或 semantic relationships
            - SHALL 在 `.xirang/changes/<name>/` 对应分区（`metamodel/`、`elements/` Declaration Entry、`relationships/`）写入 delta 单元
            - 使用与 Model 同构的单元记法并携带 operation 字段

          - **结构模块与 Contract 同属一个 delta**
            - change 同时修改结构与 Element Contracts
            - Metamodel、Element Declaration 与 Relationship operations SHALL 写入对应分区单元
            - Section operations SHALL 写入对应 change-local `elements/` 单元正文
            - 系统 SHALL 共同 materialize 一个 Target Semantic Model
      - name: 不污染目标状态
        body: |-
          Delta operation 与变更历史 SHALL 只属于 Change，SHALL NOT 成为 Expected Semantic Model 或同步后 Semantic Model 的组成。

          - **同步 Delta**
            - Semantic Delta 成功应用到 current Semantic Model
            - 结果只保留目标语义内容而不保留修改语
      - name: 使用统一修改语
        body: |-
          Semantic Delta 的修改语 SHALL 只有 ADDED、MODIFIED 与 REMOVED；ADDED 与 MODIFIED 携带对应实体的完整目标内容，REMOVED 只声明需要移除实体的 identity。

          - **修改现有实体**
            - 一个现有实体在目标状态中内容变化
            - MODIFIED Entry 直接声明其完整目标态而不叙述变化过程

          - **改变 kind 使用 MODIFIED Declaration**
            - element 的 kind、Definition、title 或 parent 在相同稳定 identity 下发生变化
            - delta SHALL 使用携带完整目标态的 `MODIFIED` Element Declaration
            - 该 Element 的稳定 identity SHALL 保持不变

          - **identity 变化使用 REMOVED + ADDED**
            - element 的稳定 identity 本身发生变化
            - delta SHALL 使用 `REMOVED` old element 与一个完整 `ADDED` new element
            - MUST NOT 使用 `MODIFIED` 改变 identity

          - **禁止 raw extend reconciliation**
            - skill 指导 delta authoring
            - MUST NOT 将 raw LikeC4 `extend` 描述为 canonical operation
            - SHALL 指引使用 identity-level 单元记法
      - name: 在 Entry 粒度表达 operation
        body: |-
          Delta 中的 Metamodel 与 Element Declaration Entry SHALL 在 frontmatter 携带 `operation`；Element Contract 的 Section Entries SHALL 通过 `## ADDED Sections`、`## MODIFIED Sections` 与 `## REMOVED Sections` 分节获得修改语；Relationship entries SHALL 各自携带 operation（仅 ADDED 或 REMOVED，endpoint/kind 变化以 REMOVED 旧 tuple 与 ADDED 新 tuple 表达）。

          - **仅修改 Element Contract**
            - Delta 只改变一个 Element 的 Sections
            - Element frontmatter 只用于定位且不声明 Declaration operation
      - name: 支持 Element 单元内独立 Entries
        body: |-
          一个 Element Delta 单元 SHALL 能独立表达 Declaration Entry 与零到多个 Section Entries；仅修改 Declaration 时正文 SHALL 为空。

          - **同时修改声明和契约**
            - 一个 Element 的 parent 与多个 Sections 均需改变
            - 同一单元分别以 frontmatter operation 和 Sections 分节表达完整目标 Entries
      - name: 禁止冲突操作
        body: |-
          同一 identity 在一个 Semantic Delta 中 SHALL NOT 出现冲突操作；`ADDED` identity 已存在、`MODIFIED`/`REMOVED` identity 不存在、声明 MODIFIED 无有效变化 SHALL 被验证拒绝。

          - **检测身份前置条件**
            - `ADDED` identity 已存在于当前模型，或 `MODIFIED`/`REMOVED` identity 不存在
            - validation SHALL 返回包含 operation、identity 与 source location 的 error

          - **声明 MODIFIED 无有效变化**
            - `MODIFIED` payload 与当前模型聚合相同
            - validation SHALL 返回 operation reconciliation error

          - **Operation identity precondition**
            - `ADDED` identity 已存在，或 `MODIFIED`/`REMOVED` identity 不存在
            - SHALL 返回包含 operation、identity 与 source location 的 error

          - **Declared MODIFIED 无 effective change**
            - `MODIFIED` payload 与 current Semantic Model aggregate 相同
            - validation SHALL 返回 operation reconciliation error

          - **同一 identity operation 冲突**
            - 同一 identity 出现多个不构成合法 structural replacement 的 operations
            - validation SHALL 返回 conflict error
            - MUST NOT 依赖 source order 选择 operation
      - name: 联合验证 Kind 目标
        body: |-
          Metamodel Entry 以 Element Kinds 与 Relationship Kinds 的稳定 identity 识别对象；Kind 变化 SHALL 与 Expected Semantic Model 中的 Element Declarations 与 Relationships 联合理解。

          - **修改 Kind 约束**
            - delta `MODIFIED` element kind 或 relationship kind
            - payload SHALL 包含该 identity 的完整目标 constraints
            - Expected Model 中全部 elements 与 relationships SHALL 重新验证
  element:semantic-model:
    declaration:
      identity: semantic-model
      kind: element
      parent: semantic-objects
      title: Semantic Model
      definition: Semantic Model 是项目用户意图的完整结构化规范表达，独立建模以统一声明项目是什么。它服务两个目标：让用户以更少的注意力在不同抽象层级理解、讨论和决策项目；让 Agent 据此导航、验证、实现和演进项目，使最终产品与模型保持一致。它包含 Metamodel、Hierarchical Elements 与 Relationships，不包含单次演进的 Semantic Delta、Change Plan 或落实这些意图的 Realization 过程。
    sections:
      - name: 完整表达项目语义
        body: |-
          Semantic Model SHALL 在可扩展 Metamodel 约束下，以按项目需要逐层精化的 Hierarchical Elements 与显式 Relationships 完整表达项目用户意图。用户与 Agent 无须猜测模型层级、契约与关系，在各自关注的抽象层级都能判断 Elements 如何关联、各自承担什么职责、在何种条件和约束下必须保证什么结果，包括影响判断的重要例外。完整性不要求穷举满足同一承诺的内部实现步骤。

          遵循明确的实现约束。保持目标语义的常规、稳定、低影响细节可按项目惯例推导并说明依据。合理选择会导致实质不同的用户可观察结果、用户义务、风险或架构取舍时，须先请用户裁决，将结论按性质落实到相应语义或设计制品。

          从模型整体看，各层局部内容的归属、详略与主次 SHALL 符合该层对整体的贡献。项目长期遵守的约束由模型表达；仅对一次演进有效的决定由 [Change Plan](element:change-plan) 承载。维护者在演进完成后可以改变而不违背持续意图的实现选择，本身不构成项目规范。
      - name: 使用稳定 identity
        body: |-
          Semantic Model SHALL 只以稳定 identity 引用语义对象，且文件路径、目录结构与语法位置 SHALL NOT 构成 identity 或层级语义。

          - **移动存储单元**

            - 一个语义实体的文件被移动但 identity 与内容不变
            - 模型语义保持不变
      - name: 使用 Element 存储单元
        body: |-
          `elements` 中每个 Markdown 单元 SHALL 表达一个 Element Declaration 及其至多一个 Element Contract。

          - **加载 Element 单元**

            - CLI 读取 `elements` 分区中的 Markdown 单元
            - 它联合 frontmatter Declaration 与正文 Contract 构建一个 Element
      - name: 使用 Metamodel 存储单元
        body: |-
          `metamodel` 中每个 Markdown 单元 SHALL 表达一个 Element Kind 或 Relationship Kind。

          - **加载 Kind 单元**

            - CLI 读取 `metamodel` 分区中的 Markdown 单元
            - 它依据 entity 加载一个 Kind
      - name: 使用 Relationship 列表容器
        body: |-
          `relationships` 文件 SHALL 仅作为任意多条 Relationship 的结构化列表容器。

          - **重组 Relationship 文件**

            - Relationship entries 在容器文件之间重新分组但三元组集合不变
            - 模型语义保持不变
      - name: 自声明实体类型
        body: |-
          除 Relationship 容器文件外，每个 Markdown 单元 SHALL 在 frontmatter 以 `entity` 声明自身类型；分区 SHALL NOT 决定 entity type，错置单元 SHALL 按自声明解析并产生 `UNIT_PARTITION_MISMATCH` warning。

          - **Element 单元位于错误分区**

            - 一个自声明 `element-declaration` 的单元出现在非 `elements` 分区
            - 加载器按 Element 解析、报告 warning，且不因该 warning 判定模型无效
      - name: 约束 Identity 语法
        body: |-
          持久 identity SHALL 匹配 `[A-Za-z0-9._-]+`，SHALL NOT 包含路径分隔符或文件系统保留字符。

          - **Identity 含路径分隔符**

            - 一个模型实体声明不合法 identity
            - CLI 拒绝该模型
      - name: 保持 Kind Identity 全局唯一
        body: |-
          Element Kind 与 Relationship Kind identities 在 Metamodel 内 SHALL 全局唯一。

          - **两类 Kind 使用相同 Identity**

            - Metamodel 声明重复 Kind identity
            - CLI 拒绝该模型
      - name: 不回写生成期结构
        body: |-
          生成期局部名与嵌套结构 SHALL NOT 回写 Semantic Model。

          - **派生局部名**

            - 生成器为当前输出分配局部名
            - 该名称不成为持久 identity
      - name: 只以 Identity 建立引用
        body: |-
          `parent`、Relationship endpoints、Kind 的 `parents`、`children`、`sourceKinds`、`targetKinds` SHALL 只引用对应语义对象的 identity。

          - **被引用单元改名**

            - 一个存储文件改名但其中实体 identity 不变
            - 全部语义引用仍解析到同一实体
      - name: 建立 Identity Source Index
        body: |-
          加载器 SHALL 以 entity type 与 identity 共同建立 `(entity type, identity) → source module` 索引；同一 identity 在不同实体类型下 SHALL 分别定位到各自的存储单元。

          - **定位语义实体来源**

            - CLI 需要读取或重写一个实体
            - 它 SHALL 按该实体的 entity type 与 identity 通过索引定位对应存储单元

          - **跨类型同名单元各自定位**

            - 模型同时包含同名 element 与 element-kind
            - CLI 通过索引定位其中任一实体
            - SHALL 定位到该实体所属类型的存储单元
            - MUST NOT 定位到另一类型实体的存储单元
      - name: 保持文件组织非规范
        body: |-
          目录内文件名与位置 SHALL 只作为组织约定；默认可使用 `elements/<identity>.md`、`metamodel/<kind identity>.md` 并按 Relationship Kind 分组容器，但偏离默认 SHALL NOT 改变模型语义。

          已初始化工作区按三个逻辑分区的语义内容读取。不存在的分区目录 SHALL 按该分区没有语义对象处理；整个 Semantic Model 目录不存在、分区全空或只剩 `.gitkeep` 时，都是可继续建模的有效空模型。占位文件不参与语义，Build 与 Change 不为保留空目录生成 `.gitkeep`，已有占位无需清理。受管路径不安全、内容不可读取或解析失败须报告实际错误，不得当作零对象。

          - **使用非默认文件名**

            - 有效单元使用不同文件名
            - 加载与模型比较依据 entity 和 identity 正常处理该单元

          - **Git 检出不要求空分区目录**

            - 已有合法根 Element 和 Kind，Git 检出后没有 `relationships/`：模型有效，读作零条关系，不必补目录。
            - 若实际存在一条指向不存在 Element 的关系，校验须报告端点错误；不能用空分区规则跳过该关系。
      - name: 保持 Section Name 唯一
        body: |-
          同一 Element Contract 内的 Section names SHALL 唯一。

          - **Contract 包含重名 Sections**

            - Validator 发现同一 Element Contract 中两个 Sections 使用相同 name
            - Validator 返回 `SECTION_NAME_DUPLICATE` error
      - name: 验证 Element Kind 引用
        body: |-
          每个 Element Declaration 的 `kind` SHALL 引用已声明的 Element Kind。

          - **Element 使用未声明 Kind**

            - Validator 无法在 Metamodel 中解析 Element 的 kind
            - Validator 返回 `ELEMENT_KIND_UNKNOWN` error
      - name: 验证 Relationship Kind 引用
        body: |-
          每个 Relationship 的 `kind` SHALL 引用已声明的 Relationship Kind。

          - **Relationship 使用未声明 Kind**

            - Validator 无法在 Metamodel 中解析 Relationship 的 kind
            - Validator 返回 `RELATIONSHIP_KIND_UNKNOWN` error
      - name: 验证 Kind Constraint 引用
        body: |-
          Element Kind 的 `parents`、`children` 与 Relationship Kind 的 `sourceKinds`、`targetKinds` SHALL 只引用已声明的 Element Kinds；该引用闭包 SHALL NOT 要求 `parents` 与 `children` 机械对称。

          - **Constraint 引用未声明 Kind**

            - Validator 在任一 Kind constraint 字段发现无法解析的 identity
            - Validator 返回 `KIND_REFERENCE_UNKNOWN` error
      - name: 保持 Identity 命名空间独立
        body: |-
          Semantic Model SHALL 将 identity 唯一性约束在各自的实体类型命名空间内：Element identity、Metamodel Kind identity（Element Kind 与 Relationship Kind 共用）SHALL 各自独立；不同命名空间使用相同 identity SHALL 合法，MUST NOT 被报告为冲突，且引用 SHALL 按字段的实体类型解析。

          - **Element 与 Element Kind 跨类型同名**

            - 模型同时包含 element-declaration `implementation` 与 element-kind `implementation`
            - CLI 加载该模型
            - 两个实体 SHALL 各自独立存在且 MUST NOT 产生冲突诊断
            - Element 的 `kind` 引用 SHALL 解析到 element-kind，引用 MUST NOT 因同名而解析到另一类型的实体
      - name: 正文中的 Element 引用
        body: |-
          复用另一 Element 的语义时，作者 SHALL 在 Definition 或 Section 正文（包括示例）中以 `[label](element:<identity>)` 表达引用，由上下文说明具体适用内容。仅提及概念可按阅读需要链接。引用只指向 Element，不指向 Section，不自动继承整个 Contract 或建立类型化关系。

          按 Markdown 链接目的地直接解析稳定 identity。标题不承载引用；文档路径、外部链接及代码或注释中的示范文本不参与。目标不必有 Contract，移动文件、拆分其 Section 或在 Change 中使用同一引用均不改变所指。
      - name: 用户元数据
        body: Element Declaration 与 Element Kind 的顶层 frontmatter 中，框架不认识的字段 SHALL 作为用户元数据保留在存储中，不构成模型语义。current Semantic Model、Candidate、Delta 的新增和修改均忽略其语义，不因有这些字段拒绝输入。框架已识别的字段仍按其定义、类型和适用限制处理。
      - name: 完整三分区持久化
        body: |-
          Semantic Model SHALL 完整持久化于 `.xirang/model/` 的 `metamodel`、`elements` 与 `relationships` 三个逻辑分区。只按存在的模型单元持久化语义，不要求为零对象的分区保留物理目录。`.xirang/model/` 中三个分区以外的目录与文件（包括早期版本的 `views/`）不属于 Semantic Model，CLI 不读取、不报错，也不删除。

          - **加载 current Semantic Model**

            - CLI 读取 `.xirang/model/`
            - CLI 联合三个分区构建完整模型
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
            - clean Candidate 只有空的三个语义分区，不预设根身份、Kind 或项目定义；首次 Build 同样可从此起点编写。当前 Semantic Model MAY 作为选定证据但不被复制到 Candidate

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
          完整 Candidate 通过 `candidate check` 后，Semantic Model Build SHALL 启动一个新的 read-only clean-context 通用 subagent，要求其自行读取 `candidate.yaml`、`build.md`、三分区、权威来源、必要证据与 validation 结果并审查授权完整性和语义正确性；审查范围包括按机制划分的 Section 边界，以及规则正文不插例、示例仅在 Key Examples 中且具有信息增量且与 Contract 其余承诺一致。这两项判据只适用于本次 Build 新写或修改的 Contract；与 current Semantic Model 一致、原样沿用的 Contract 不因这两项单独构成阻塞问题。

          - **Candidate 结构有效**

            - deterministic validation 没有 error
            - Build 在向用户呈现 digest 前执行独立 semantic review

          - **可选 subagent 加速探索**

            - 并行探索有助于 Agent 理解用户批准的项目范围
            - Agent MAY 使用 task-specific prompts 调用 subagents
            - Candidate validation 与 promotion SHALL NOT 依赖 subagent availability 或固定 subagent role
      - name: 只以阻塞语义问题拒绝审查
        body: |-
          Candidate semantic review SHALL 只以 `BLOCKER` 或 `HIGH` findings 判定 FAIL，SHALL NOT 将措辞偏好或非阻塞样式意见送入修正循环。

          - **Review 只有样式意见**

            - Subagent 未发现授权、完整性或语义正确性问题
            - Semantic review 返回 PASS
      - name: Candidate 修改后重新审查
        body: |-
          任何 Candidate 修改 SHALL 使先前 semantic review 结论失效；Build SHALL 重新运行 deterministic validation，并启动另一个新的 clean-context subagent。

          - **修正 Review Finding**

            - Agent 修改 Candidate source
            - Build 不恢复或复用原 subagent 上下文
      - name: 缺少 Clean Context 时 Fail Closed
        body: |-
          当前工具无法提供 clean-context subagent 时，Semantic Model Build SHALL 暂停并报告缺失能力，SHALL NOT 退化为 authoring Agent 自审。

          - **工具不支持隔离委托**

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
          Semantic Model Build SHALL 结合 Element 的 parent、children 与 siblings 编写完整 Definition，使 Agent 可仅从 Declaration 与相邻层级上下文识别该 Element 的概念身份、独立理由和范围边界。

          - **Definition 只是标题换写**

            - Candidate Declaration 未完整表达 Element 的概念身份或边界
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
      - name: 从 legacy 文档恢复语义需 agent 选择归属
        body: |-
          Semantic Model Build 从 legacy 文档或 current Semantic Model 恢复仍适用的行为时，SHALL 由 Agent 确定每段内容归属于哪个 Element、哪个层级、哪个 Contract Section。内容归属是语义选择，需要 model 理解能力，不得由文件名称、标题匹配或程序化映射自动决定。

          - **纯复制可直接做**

            - 恢复内容可直接复制且无需改写
            - Agent MAY 直接复制

          - **非复制改写必须通过 subagent**

            - 恢复内容需要改写或词汇迁移（如 `spec` → `contract`、`architecture-delta.c4` → 三分区 Semantic Delta、`.opsx` → `.xirang`）
            - Agent SHALL 通过 subagent 完成（有 subagent 时）
            - SHALL 使用初始阶段用户选择的模型

          - **已覆盖内容不重复添加**

            - Candidate 已有内容覆盖 legacy 文档的同义行为
            - Agent SHALL 跳过该内容

          - **退役行为不复活**

            - legacy 文档包含已明确排除的退役行为（如 architecture-delta.c4 持久化、Spec store/registry/frontmatter、`xirang change/spec/diff` 命令组、独立 `xirang sync` 或 `--no-sync`、impact-sweeper、operation label 接受）
            - Agent SHALL NOT 将该行为写入 Candidate
            - SHALL 在 `build.md` 中记录 covered、added 与 retired 的 sources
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
      - name: 复用确认记录形成 Candidate
        body: Build SHALL 使用独立的 Build Record，按共享的写作与确认规则维护设计。对照完整最新 Record 直接核对适用的已确认承诺，保留条件、数值、时序、例外和正反例的具体验收结果。先解决影响目标的 pending 决策、遗漏和矛盾，不适用或无影响项说明理由。excluded 和 informative 只保留必要依据。CLI 比对已确认结构，Agent 判断语义忠实性。不存在来源时须在 `build.md` 写明用户豁免或无规范性确认，不创建空记录。
      - name: 复制记录来源后确认精确 Candidate
        body: |-
          有来源时，Build SHALL 将唯一适用活动记录的精确原始字节复制到 Candidate 的 `records/<原始文件名>`，保留文件名大小写和换行。首次和恢复复制都先核对来源、祖先目录、受控目录与目的文件。目录必须真实，目标仅可缺失或为同名普通文件，拒绝符号链接、路径逃逸与额外来源。若已有来源与选定身份不同，先调和，不能擅自替换。只在已核实目录中独占创建临时文件后重命名发布，不通过目的文件写入，不从命令输出复写。失败或中断保留活动来源，未取得所需快照时不得将预检结果交付审阅。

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
  element:semantic-objects:
    declaration:
      identity: semantic-objects
      kind: perspective
      parent: project.root
      title: 语义对象
      definition: 语义对象是从项目规范语义构成角度组织 Semantic Model 与 Change 的 Perspective。它独立建模以将项目应该是什么及应该如何变化，与负责落实这些意图的 Realization 区分开；包含 Semantic Model 与 Change，不包含落实过程、参与者或交互界面。
    sections:
      - name: 语义对象维度组织
        body: |-
          semantic-objects SHALL 从语义角度组织 Semantic Model 与 Change：Semantic Model 表达项目当前状态下的结构化语义，Change 表达一次项目演进的意图、方案、落实安排及其对模型的影响。两个维度在自身层级完整描述，跨维度语义覆盖是允许的。

          - **语义对象容纳模型与变更**

            - 浏览 semantic-objects 的 descendants
            - 同时呈现 Semantic Model 的组成（Metamodel、Hierarchical Elements、Relationships）与 Change 的组成（Semantic Delta、Change Plan）

          - **维度独立演进**

            - Change Plan 明确改进，Semantic Delta 表达相应的模型变化，可为空
            - Semantic Model 与 Change 各自作为独立语义对象演进
            - 语义对象的组织不引入新的规范性语义
  element:show-command:
    declaration:
      identity: show-command
      kind: capability-specification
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
  element:skill-generation:
    declaration:
      identity: skill-generation
      kind: capability-specification
      parent: agent-workbench-projection
      title: 公共与阶段 Skill 交付
      definition: 公共与阶段 Skill 交付是息壤工作指导面向用户 Agent 的投影契约。它独立承载 common 与六个阶段的入口、内容分工、配置和语义读取、按需指导、阶段行为及合法 frontmatter；共享生成与同步由工作面整体负责，内部角色和专项 reference 的完整内容由各自交付能力承担。
    sections:
      - name: Scope and Non-goals
        body: 公共与阶段 Skill 交付 SHALL 提供 common 及六个用户阶段的合法 skill 制品、入口和工作指导，组织公共依赖、阶段行为及按需协议。内部角色完整定义和专项 reference 内容由对应交付能力承担；共享同步与工具适配由工作面整体负责。
      - name: Business Logic
        body: |-
          Propose、Snack 及共享差量写作入口 SHALL 以 `semantic-delta` 标识完整 Semantic Delta，读取项目根 `.xirang/references/artifacts/semantic-delta.md`；该文件固定交付 `semantic-delta.before` 读取指令。制品依赖及完成状态使用同一身份。

          Skill 交付 SHALL 联合组织公共入口、阶段动作和按需指导，使独立入口获得所需依据并保留适用工作边界。

          #### 入口、公共内容与复用

          common SHALL 由两部分组成：公共基础承载 Philosophy、Semantic foundation、Validation、Change goals、Process guidance、Load and reuse（含缺少必需 skill 或 reference 即为具体阻碍）、Large output、配置使用核心（context 读取与 hook 作用范围）；主 Agent 部分承载阶段路由、用户权限与回合推进、阶段切换时的规则选择与按受托角色的 description 提供委派信息和适用的项目约束、写制品前读取 `.xirang/references/configuration/use.md` 的触发，以及配置修改与分解方法编写入口。主 Agent 的 common 交付两部分；Reviewer、Optimizer 制品在生成时内联公共基础，不含主 Agent 部分，也不加载 common。common 只保留进入即需要的内容：按步骤或条件才需要的内容由 reference 承载并在阶段或步骤的触发处读取；已由阶段、共享片段或 reference 触发的入口不在 common 重复登记。

          common SHALL 以英文陈述四项 Philosophy：结构化表达人类意图，使用户用更少注意力理解和决策，Agent 能据此编译产品；[Change](element:change) 的 Plan 约束本次约定、Delta 和当前模型确定目标，两者共同忠实表达确认意图，实质冲突阻塞实施；完整模型在各抽象层级表达关联与适用条件下的保证；Agent 协助用户澄清意图，在 Semantic Model 和每个 Change 中忠实表达意图，在授权范围内落实，并区分项目现状与用户期望。此处不使用第二人称，不承载存储或阶段步骤，不受 proseLanguage 覆盖。

          Semantic foundation SHALL 明确现有实现是项目如何运作的证据，不能授权 Agent 覆盖已确认意图或 Semantic Model。评估既有实现和历史决定时，以当前意图和目标状态判断适用性。仍然适用的确认决定和约束继续有效。

          公共基础 SHALL 提供 Validation 的判断依据。对模型或 Change，按各自范围核实表达的准确性与完整性，识别遗漏、矛盾和非预期约束；对拟议方案或实际成果，依据适合该对象和判断的证据，评价能否或是否已经在预期使用场景下满足用户的实际需要。

          用户只加载 common 并表达阶段意图时，Agent SHALL 读取相应阶段 skill；直接加载阶段时补齐缺失 common，保留已选阶段。用户调用阶段 skill 即进入该阶段；Agent 自行加载阶段 skill（按描述匹配自动加载或只为查看规则）不改变当前阶段。阶段正文保留职责、动作、输入权威、停止/确认条件及输出交接，完整规则仅在负责的 common/reference 维护，入口保留触发和必要提醒。common 的阶段路由只给出阶段到 skill 的对应表、各阶段用途与定位规则，不以示例句列举意图说法；意图不能确定有后果的阶段选择时先澄清。

          skill 与 reference 中读取或加载 reference 的指令，含义为具备其完整当前内容，而不是重读；各入口不重复复用限定。同 Agent、同项目且指导仍有效可用时跨阶段复用；新 Agent、必要正文丢失或指导变化时取得所需内容。Reviewer、Optimizer 的公共依据来自其制品内联的公共基础，按同一复用规则判断所需 reference 是否可用，保留受托角色及权限，不选择用户阶段。主 Agent 已读不等于子 Agent 已读。缺少必需的 skill 或 reference 时报告为具体阻碍，不在缺少其指导时继续。

          #### 目标、流程与大输出

          公共基础 SHALL 用 Change goals 区分 Proposal 的改进成果和 Tasks 中按需安排的实施工作。其后的 Process guidance 允许说明具体理由后调整推荐流程，但必须遵循确认意图、用户授权、角色写入权限、适用门禁与协议格式。

          common 主 Agent 部分的 Decisions 小节 SHALL 定义 Decision tiers，所有阶段在让用户参与前先对每个待决事项分级；各阶段引用该分级，不另行维护判定标准或问法：

          1. 用户裁决：会改变用户已确认的意图（无论在 Semantic Model、Record 还是本次对话中），或第 2、3 类都无法确定。Agent 以用户熟悉的说法依次说明它涉及什么、为何出现、所涉现有约束为何被引入、当前状态（有助时举例）、各选项及后果与推荐，其中包含经工具、子代理或 Review 获知而用户尚未看到的信息、省略已说过的内容，一次只问一个聚焦问题；同一决定影响多项发现时一并说明；用户回答前不把该选择当作已定。
          2. 可推导默认值：能从用户已表达的内容（含最初请求）、已确认约束或常见做法明确得出。Agent 自行决定，并在推导出后的下一次回复中连同推导依据呈现；可多条一并呈现，存在下一个用户裁决问题时与其一起呈现，不为此单独停下等待，也不留到 Design Summary 统一说明。用户回复时未对某条提出异议即视为接受，记录为 Agent 推导而非用户确认；用户可随时推翻。用户已表达的偏好与要求不再重复询问；已确认意图能确定答案时，不请用户修正 Agent 自身的错误。呈现不替代第 1 类所需的确认。
          3. 事实：项目证据或实验能得出，包括现有内容是什么，以及在决定依赖它时，它为何被引入、该理由是否仍成立。引入理由说明当时有什么需要，以及引入这项内容如何满足该需要。建议去留时须能指出支持当时需要及满足方式的证据；证据不足时说明缺哪项事实，不据此推荐。先查证或实验，仍无法确定时才询问用户，并指出缺少的事实。

          common SHALL 规定：预计命令输出很大时（如完整测试套件、日志、页面 dump 或整个文件），先写入文件，再只读取所需部分（如失败项、汇总统计或相关片段）。该规则在公共基础中，适用于所有阶段及内联公共基础的 Reviewer、Optimizer；Experimenter 不加载 common，由其角色内容直接规定同一规则。


          #### 配置与模型读取

          common 公共基础 SHALL 包含配置使用核心和 `xirang config project --select context` 入口：加载后读取项目背景并原样遵循其含义、Markdown 与多行内容，同项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读；不重解 raw YAML；hook 内容只在其点生效，每个点的位置给出自身读取指令，CLI 结果携带 hooks 内容时按该点的指导遵循，作为内置指导的附加要求。写制品才需要的 proseLanguage 与 canonical tokens、配置与指导不写入制品由 `.xirang/references/configuration/use.md` 承载；主 Agent 在编写或修订 Change 制品、Record、Candidate 单元或其他受工作流管理的文档前读取它，Propose、Snack、Build 在写作入口保留读取提醒。Apply、受托改进的 Optimizer 与 Archive 在撰写提交说明前以 `config project --read git.commitGuide` 取得指导；隔离与合并配置由 Git 扩展内容自行读取。生成指导中的 `xirang config project --select` 查询一律不带 `--json`；`--read decomposition`、`--read correctionReview`、`--read optimizationReview` 与 `--read git.commitGuide` 分别读取指向文件。

          用户请求修改配置时 SHALL 按需加载项目根 `.xirang/references/configuration/edit.md`，取得授权范围、长期/本次、字段选择、内容保留、重读校验与简短报告规则；此入口不授予只读角色写权限。

          模型导航 SHALL 按有限 search 候选、outline 整体层级、impact 局部影响和显式 identities 的 query/query --contract 展开。读取仅涵盖当前决策需要的对象，完整 Declaration/Contract 不摘要、不截断、不从名字或代码猜测。不批量 query 全部 impact 结果；snapshot 保留给必要全局诊断，默认 onboarding 不使用它。整体理解丢失时先恢复 outline，具体语义缺失时查询其 identity。各阶段与内联公共基础的角色在导航或解读 Semantic Model 前读取 `model/context.md`，由各自入口给出触发；Build 在概括已有模型与选择基线前同样读取。目标语义读取用 `model/expected.md` 的独立协议。Propose 在已有信息不足时按需取得，包括普通修订；Apply 实施准备、Reviewer 独立审查和 Optimizer 获取目标语义时固定触发。按需选读目标，不自行合并原文与差量。

          公共基础 SHALL 提供 `.xirang/references/cli/use.md` 的按需入口。面向 Agent 直接阅读的日常 CLI 示例省略 `--json`，保留 `--history` 等决定范围的参数；需要程序处理时可选支持的 JSON 模式，不假定两种呈现逐字段相同。扩大读取前说明具体问题。并发只用于独立小查询，不输出过量原始嵌套 JSON。

          #### 分解与阶段工作

          Build/Explore/Propose/Snack 仅在形成或重组 hierarchy 时，按 `config project --read decomposition` 的输出取得有效方法；普通 Contract-only 工作不加载它。框架父子精化、同层单一维度、按需精化和用户授权纪律由 semantic-authoring 承载，项目方法决定具体分解维度；不要求每层机械等待确认。

          创建或修改项目方法时，common SHALL 路由到 decomposition-authoring 指导；方法是项目维护的独立 Markdown，通过 decomposition 选择。日常使用方法不预加载编写指南，不修改受管默认文件替代自定义方法。

          Build SHALL 确定探索范围与权威依据，编写 build.md 和三分区 Candidate，使用 candidate check 并经用户确认提升；不依赖内部 Agent 可用性。Propose 对照当前意图审视已有承诺和实现，查清可能妨碍目标的约束及后果。Apply 按约定方案、目标模型及实际工作落实改进；有实施目标时依据其交付引用和 Verify 对齐，跳过项保留历史处置，修正按实际跟踪需要写入，具体测试工作由 Apply 决定。按需读取语义写作指导并复用有效内容。实施与证据评价的共享读取条件交付给 Apply、Reviewer 和 Optimizer；Explore、Propose、Build 和 Snack 不以形成、建模或核实意图为由加载实施方法。

          实验路由 SHALL 由 `.xirang/references/experiments/routing.md` 承载：主 Agent 亲自执行需要用户实时参与的实验，输出无论大小都写入文件，只读取并报告所需摘要；其余需要反复尝试或产生大量输出的实验委派 Experimenter，只取回结论与证据路径。Explore 在运行或委派实验前读取它，Apply 在可行性问题需要实验解决时读取它；common 不包含实验路由。

          Snack SHALL 明确从既有实现创建或更新 Change。证据涵盖对话、工作树、暂存、HEAD 与指定提交或范围。对照完整意图与模型按需调和 Plan 与 Delta，保留准确内容和既有任务处置。说明未完成工作；完成且无目标时明确无目标。形成后校验并审阅，交接继续开发、先审查或直接归档的选择，先审查时一并交接覆盖已有实现的基线起点。

          #### 用户权限与回合推进

          common 主 Agent 部分 SHALL 以 `User authority and turn flow` 一节统一承载用户授权与行动规则，分为 Decisions、Authorization 与 Continuing and stopping 三个小节，各回答一个问题，不编号为顺序流程。阶段 skill 与 reference 删除被其覆盖的授权句，只保留本阶段特有的门禁与动作处的必要提醒（如 Build 的替换询问与 digest 确认）；Reviewer 也读取的 reference 中的授权句（代码退役的数据处置）保留在原处。

          Authorization SHALL 以原则判断，不逐条登记动作：超出用户授权范围的动作及独立授权动作——任何模式的归档、提升 Candidate——以及在当前工作内无法撤回或影响超出当前工作的动作——替换或丢弃已有成果、触及用户数据、带外部副作用的真实操作、终止受托子 Agent——须先取得用户的明确同意。点名或已同意的阶段计划，或明确规定该操作的 Change，授权其点名的动作。用户进入某阶段——调用该阶段 skill 或明确要求进入——即授权该阶段的正常工作直到其完成点；同一消息中的限制优先，阶段内部既有确认保留（Build 提升前的 digest 确认、交付缺口须获知情批准、放弃须用户明确选择）。Agent 自行加载阶段 skill 不改变当前阶段。只为动作做准备、使其可行或提出它的情形不构成授权：确认设计、完成上一步、呈现选项。

          用户 SHALL 可随时以自然语言切换阶段，不要求当前阶段完成或产出被接受。遵循当前阶段的规则与职责。common 的 Stage entry SHALL 指导主 Agent 依据整体目标调查履职所需情况，按当前阶段职责和权限行动，将有价值的职责外发现交相应阶段或按 Decisions 提请用户处理，继续不受影响的工作。common 的 Continuing and stopping 统一指导主 Agent 在恢复工作或情况变化时，根据整体目标和当前证据决定复用、修订或重做哪些工作；请另一位 Agent 接续委派时，说明进展和下一步。各阶段保留适用的触发、准备、确认、校验与授权门禁。Authorization 只规定授权范围与边界，设计修改的决定权由 Decisions 与相应阶段的确认规则规定。对于同一个 Change，按 Explore → Propose → Apply → Archive 的顺序授权至用户指定阶段。范围内按需自由往返，超出范围先取得明确授权。多阶段计划按用户指定顺序执行，满足中间审阅与开始实施的阶段授权。限制和撤回优先，不延伸到其他 Change、Build 或 Snack。阶段转变和 Apply 内转入实验随下一项工作告知，不为告知单独停顿。

          common 不设受托子代理默认等待预算；没有明确提醒约定时，经过时间或一次等待读取超时不触发用户询问；明确约定时按约提醒。Continuing and stopping SHALL 适用于所有阶段：已授权工作做到其范围终点，包括完成该范围内用户要求的调整之后；进度随下一项动作报告，不单独发出只报进度的回复，没有工具调用的回复即结束回合；仅在需要用户裁决、门禁阻塞、等待会唤醒本会话的受托子 Agent，或已授权范围的输出完成时结束回合。

          #### 生成与验证

          skill 的 name、description、license、compatibility、metadata SHALL 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

          上下文优化 SHALL 先取消无必要调用和读取，再删无用回执与重复内容，再缩小范围，最后选择紧凑表示。相同任务目的和场景比较 stdout/stderr、文件读取及累计开销，未运行 tokenizer 不报告 token 节省；不把同量内容从 CLI 搬到文件当收益。行为比较控制模型和设置，覆盖重复及不同场景，检查产物、加载、暂停、返工、耗时与可得 token；必要语义或确认缺失属于回归。

          #### hook 读取指令

          生成工作面 SHALL 在 hook 表登记的每个显式读取位置写入一行 `Follow the output of \`xirang hooks --read <point>\`.`；空点也保留指令，读取结果为空。阶段 `.before` 与角色 `.before` 位于各 skill 与角色说明的入口位置；自查、Opt、主动读取的阶段 `.after` 与制品 `.before` 位于 hook 表登记的位置。仅因补齐 common 不重新选阶段，也不预读其他点的内容；同一点在同项目且内容仍可用未变时复用，读取失败报告，不伪称已加载。

          公共配置指导 SHALL 表述为：“Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes `guidance`, follow each entry as its point's guidance. Hook guidance adds to built-in guidance rather than replacing it.”
      - name: Edge Cases and Exception Handling
        body: |-
          指导 SHALL 对实际缺口采用下列边界：缺少 context 不制造要求，查询失败报告且不伪称成功，不引入监听；无法读取配置选中的分解方法时停止结构工作，不替换方法。阶段按 CLI 在当前入口报告的状态与可用来源行动。常驻指导不分阶段铺陈首建流程，不要求为判别首建额外运行检查或加载专项说明；已有对象按需读其 current Semantic Model 原文，新增对象的目标取自已确认设计和 Change，不向 current Semantic Model 索取不存在的原文。已有模型损坏时，只读探索可声明限制并使用部分证据，编译或写入语义的工作不得视为空基准。

          来源或目标变化、相关 drift、状态未知及上下文丢失 SHALL 触发所需当前依据重读；普通阶段复用不取消 Record、模型、配置、Git 或 Quality 检查。读取输出被截断时缩小或分批取得缺失内容，不能当作完整证据。缺少实质用户决策时停在适用确认点，已进入阶段不代表获得决定授权。生成 frontmatter 含特殊字符时必须仍可解析，不能以表面无引号文本假定正确。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 受托任务的提醒由用户约定

          用户明确要求「十分钟后告诉我」时，主 Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。

          #### 双向入口不循环

          只加载 common 后说“进入 Explore”：加载 Explore。直接加载 Explore 且 common 缺失：补读 common 后继续 Explore，不重新路由或要求用户手动补调。

          #### 阶段复用与新 Agent

          同项目从 Explore 到 Propose，公共指导仍有效则只补新增需求；新委派的 Reviewer 从其制品内联的公共基础取得公共依据，不加载 common，保持只读角色。

          #### 配置按需消费

          进入 Explore 后读取 context，不无条件加载 Git 扩展内容、提交说明指导或 `configuration/use.md`；首次编写受工作流管理的文档前读取 `configuration/use.md`；用户请求修改配置才加载 edit reference。

          #### 分解方法与缺口

          Contract-only 修改不读分解方法；结构工作取得配置路径后文件不可读，则停止该工作；用户创建方法时加载编写指南并保存独立项目文件。

          #### 渐进模型读取

          impact 返回多个身份时，只 query 当前判断需要的完整语义；整体上下文丢失时恢复 outline，输出截断时取得缺失内容，不用旧摘要补猜。

          #### Snack 证据和条件调和

          仅有 staged 变更时也能定位影响；制品与实现、模型一致时不重写，缺失语义时形成 Delta；保留任务处置，工作已完成且没有目标时声明 `## Goals: none`。

          #### 合法 Frontmatter

          description 含 sync:、双引号或换行，在 setup/update 交付的 YAML 中可解析，字段值与原模板语义一致。

          #### 直接入口与跨阶段隔离

          `propose.before` 与 `apply.before` 有内容时，直接进入 Propose 读取 `propose.before`；从 Explore 切换 Apply 时读取 `apply.before`，不沿用 Explore 执行规则。common 的 context 可以复用，已确认的设计决定继续交接。内部 Reviewer/Optimizer 保持受托角色，不读取 `apply.before`。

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

          工作面区分改进与实施目标。两个改进对应三个实施目标，即使目标全部勾选，若一项改进未达成仍不能判断完成。

          #### 大输出写入文件

          运行完整测试套件时，主 Agent 将输出写入文件，只读取失败项与汇总统计；Reviewer 运行测试、Experimenter 保存页面 dump 时同样先写入文件，只读取相关片段，不把完整输出读入上下文。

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

          在一个刚完成 setup 的项目，Agent 从正常模型查询取得继续探索的依据，在用户确认后记录设计；Propose 相对空基准形成完整 Change。新会话中用户加载 Apply 恢复时，经 `xirang expected` 取得经校验的目标后继续实现，不要求先 Build 或额外查阅首建文档。在另一个已有有效非空模型的项目执行相同阶段，Agent 不为识别首建多跑检查，日常输出和必读工作面不增加首建教程。

          #### 内部角色只取公共基础

          setup 后的 Reviewer 与 Optimizer 制品包含 Philosophy、Change goals、Process guidance、Large output 与 context 读取，不含阶段路由与 `User authority and turn flow`，也不含加载 xirang-common 的指令；主 Agent 的 common 同时包含两部分。

          #### 迁出内容按需读取

          主 Agent 在 Explore 中只做讨论时不读取 `experiments/routing.md`、`configuration/use.md` 或 `implementation/coding.md`；需要委派可行性实验时先读取 `experiments/routing.md`；Apply 中可行性问题需要实验时同样读取该文件。同一会话中 Explore 与 Propose 先后需要仍然有效且已完整读取的共享语义写作指导时，直接复用。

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

          Reviewer 指出验收案例“超过设定的等待预算就询问用户”与工作面不一致，是否保留它取决于它为何存在。Agent 先查到该规则由旧 Verify 提交 186485199 改写而来，来源是外部工具 `TaskOutput` 单次最多阻塞 10 分钟的读取上限，超时后任务仍可能正常运行，来源规则只要求终止任务须询问用户；然后才提出选择。第一次提问即区分并说明后果：单次等待读取超时不代表任务失败；终止受托任务须用户同意。未约定提醒时，首次提问可以省略另约提醒的选项。已有明确约定时按约提醒。用户无须追问“为什么要设置这个等待时间”。来历不影响去留判断的约束不追溯历史。

          #### 建议精简委派前核对原字段的引入场景

          审视历史协议时发现主 Agent 两次漏传 Optimizer 的 `changeDir`。提出精简建议前，先查清工作树隔离为何需要这个字段，再核实仅有原始 `projectRoot`、Change 名和编号时，是否能从委派上下文定位实际实施目录。判断是否保留“测试须足够快”的门禁时同样先查清来历。

          #### 履职所需的调查与行动

          Apply 在处理导出缺陷时发现目标中两条承诺冲突。查实影响后，需裁决的取舍交用户，设计修订交 Propose。独立的导入修正仍可继续。Propose 返回时复核整个 Change，就绪后再恢复相关实施。

          #### 无实施目标的审查

          Snack 形成的 Change 明确无实施目标，用户选择先审查。通过计划与目标模型核实累计范围和实际改进后进入委派，无需起草虚构目标。直接从委派步骤恢复时也能取得共享的 Verification 与 Validation 指导。

          #### 恢复后仅评价证据

          仅调整指令的 Change 已完成编辑，重开会话后直接处理 Review 意见、核实 Opt 交付或判断能否完成。主 Agent 在作出依赖实现证据的判断前取得共享实施指导；无须先编辑代码。独立启动的 Reviewer、Optimizer 分别能从自己的入口取得同一依据。
      - name: 阶段指导渐进开放
        body: |-
          阶段指导 SHALL 按“何时需要”渐进开放，而不只看“终将读取”：只有进入该阶段即需要、且仅该阶段使用的内容并入阶段 skill 正文，避免先读 skill 再为必读正文另读一次；同一阶段内后续步骤（包括每次必经的固定线性步骤）或特定条件才需要的内容拆为 reference，进入阶段时不读入当前步骤用不到的规则，skill 在该步骤或条件的触发处说明读取哪份 reference，处于前一步骤时不读取后续步骤的 reference；多个阶段共用的内容保留为 reference，不并入任何一个 skill。规则长短或是否详细本身不决定拆分，同一完整规则不在 skill 与 reference 两处维护。执行者所需的规则放在执行者实际读取的位置，不要求其翻阅其他阶段的写作指导推断自身职责；执行侧已有的规则不再复制。

          | 阶段 | skill 正文 | 按步骤或条件读取的 reference |
          |---|---|---|
          | Explore | 入口与边界、设计循环（Design loop）、已有 Change 的捕获 | 准备输出 Design Summary 时读 `explore/summary.md`（总结关口与交接）；运行或委派实验前读 `experiments/routing.md` |
          | Propose | 读写权限、决策分流、准备和 Change 身份 | 信息不足时按 `model/expected.md` 读取目标。已有 Change 读取 `propose/revision.md`。新建或复杂修订在准备通过后读 `propose/drafting.md`，完整草稿完成后读 `propose/closing.md`。需要返回探索时读 `explore/return.md` |
          | Build | 准备：开头说明、设计输入、Guardrails，以及第 1–6 步（查找记录、检查已有 Candidate、选择探索范围、选择子 Agent 模型、初始化、写 build.md） | 编写读 `build/authoring.md`（第 7–10 步，含模型记法）；校验与审阅读 `build/review.md`（第 11–13 步，含复制记录到 Candidate）；用户确认后读 `build/promotion.md`（第 14–15 步） |
          | Snack | 确定 Change、核对实现与确认目标、结合模型判断影响 | 确定影响范围后读 `snack/reconcile.md`，调和制品、自检与交接 |
          | Apply | 准备与恢复、基线、实施和整体 Review 的进入条件、受托角色定位及流程交接 | 需返回探索时读 `explore/return.md`。进入实施步骤时读 `apply/implementation.md`，由此取得提前局部审查的条件；使用任务文件时读 `artifacts/tasks.md`。实施或评价实施成果及其证据前按需读 `implementation/coding.md`，包括从审查、优化或完成步骤直接恢复时，实验前读 `experiments/routing.md`。实际委派读 `quality/review.md`，处理评价或自查发现同一保证再次失守时读 `quality/review-findings.md`。优化读 `quality/optimization.md`。处理评价和优化的步骤分别在判断修正或优化后复审时读取 `correctionReview` 或 `optimizationReview`。委派输入与导入操作按需读 `quality/cli.md`。判断完成、总结与交接读 `apply/output.md`。 |
          | Archive | 选择 Change 与模式、核对交付缺口和审查情况、取得知情授权、运行归档、按实际成功结果处理提交及报告 | 用户明确要求放弃时读 `archive/abandon.md` |

          Propose 准备阶段因决策缺口停止时 SHALL NOT 读取起草或收尾 reference。Build 常跨会话续做：续做时 skill SHALL 先判断当前所处阶段，只读取该阶段的 reference；审阅发现问题回到编写，等待用户确认前不读取提升 reference。Apply 续做从首个尚未完成的适用步骤开始，可直接进入审查、处置、优化或完成判断，Review and Opt subagents 因 Review 与 Opt 共用而留在 skill 正文，授权后推进至输出步骤由 common 的回合推进规则提供，使任一入口都具备这些规则；实施纪律只在实施循环中需要，不留在 skill 正文。common 只保留进入即需要的公共内容，其余按步骤或条件迁出为 reference；Reviewer、Optimizer、Experimenter 内部 Agent 制品各保持整份，其中 Reviewer、Optimizer 内联公共基础，并按工作条件读取共享 reference。

          Apply 在核对现有行为与计划和模型承诺后、选择实现方案前，在同一决策点分别判定诊断与代码退役的触发条件。只读取当前证据满足条件的指引；两项都不满足时不读，出现改变当前任务判断的新证据时重新判定。

          已有缺陷报告、观察到需调查的缺陷或出现意外操作失败才读取 `debugging/diagnosis.md`。为尚未实现的目标写出的预期红灯不触发诊断，包括验证 v1 应被拒绝的测试。若退役开始时没有诊断触发条件，则不读取诊断指引；途中出现意外故障时再读取。

          现有职责全部或部分不再属于其当前实现位置、需要判断旧位置还剩什么时，在选择实现前读取 `implementation/code-retirement.md`。委派前按共享的 Verification 与 Validation 指导自查实际受审工作。Reviewer 有独立的退役指导入口。

          阶段转换处 SHALL 有明确的读取指引；skill、内部 Agent 制品与 reference 中出现的每个 `.xirang/references/` 路径都指向交付集合中存在的文件，且每份交付 reference 至少被一处引用。可达性按每个阶段与内部角色入口分别判断：入口所需的 reference 须能从该入口自身的指导及其读取的 reference 到达，不以其他阶段的引用代替。
  element:status-command:
    declaration:
      identity: status-command
      kind: capability-specification
      parent: deterministic-operations
      title: Status Command
      definition: Status Command 是活动 Change 的只读查询，展示制品状态、Goals 与 Required Corrections 分组进度、绑定记录和适用的质量概况，区分空结果、缺口和调用错误。
    sections:
      - name: Scope and Non-goals
        body: status SHALL 只读展示活动 Change 的制品、两组顶层任务、绑定记录与适用的质量概况，不修改任务或审查历史。
      - name: Business Logic
        body: |-
          `status` SHALL 先给出可确定的状态与阻塞项，再给出明细，分为以下几块，文本与 JSON 使用同一结构与枚举：

          - **formation**：`status` 为 `ready` 或 `blocked`，`applyRequires` 与各制品的 `{id, status}`（`done`、`ready` 或 `blocked`）。
          - **implementation**：`status` 由 Goals 与 Required Corrections 共同决定，取 `not-started`、`in-progress`、`resolved`、`complete` 或 `invalid`；`goals` 与 `corrections` 各为 `{total, done, skipped, pending, pendingIds}`，`done` 为 [x]、`skipped` 为 [-]、`pending` 为 [ ]；`skipped` 另列每个跳过项的 `{id, reason}`。Goals 全部完成而仍有待办修正时为 `in-progress`。子项不独立计数，无修正时计数为零。tasks.md 结构非法时为 `invalid` 并在 blockers 中报告，不给出半解析的计数。
          - **quality**：`status` 取 `skipped`（`--no-quality`）、`absent`、`present` 或 `unreadable`（另附诊断），存在时给出可确定的已导入 Review 与 OPT 事实；详情由 `quality status` 查询。不以字段缺失表达这些情形。
          - **records**：绑定记录的精确文件名列表，无绑定时为空列表；`--no-records` 时省略该块。清单不参与推进判定，隔离前后可据此核对。
          - **blockers**：每项 `{code, path?, line?, message, owner}`，`owner` 由 code 确定（如任务结构问题为 `propose`）。阻塞项只在此处给出，不在 `diagnostics` 或文本 stderr 中重复。

          文本首行为 Change 名与工作流名，随后按 formation、implementation、quality、records、blockers、artifacts 逐行呈现；制品状态用 `done`、`ready`、`blocked` 字样，不使用与任务勾选冲突的符号。semantic-delta 只给出各分区文件数，逐文件路径在 `--files` 中给出。

          `status` SHALL 区分适用制品的就绪情况与质量进展。缺 `tasks.md` 为制品缺口。声明 `## Goals: none` 时 Goals 计数均为零，修正及其跳过按实际状态展示。即使任务待办或制品不齐，默认仍报告可确定的已导入 Review 与 OPT 事实及独立诊断。`--no-quality` 保留制品、两组进度、非质量诊断及适用记录清单，跳过 Quality 读取。两项查询开关均不改变 `formation.status` 的判定。状态为 blocked 时查询本身成功，退出码为 0。
      - name: Edge Cases and Exception Handling
        body: 未选目标且无活动 Change 时 SHALL 以 0 返回有效空查询，文本明确无活动 Change，不带创建指令或成功回执，JSON 的 data 为 {"changes":[]}。已有活动 Change 但未选时非零退出，诊断报告缺少必需的 Change 名及可选项；显式不存在时报 Change '<name>' not found 并非零退出；JSON 失败以 success 为 false 和 diagnostics 表达，不冒充空查询。
      - name: Key Examples
        body: |-
          以下场景 SHALL 以Status Command 的实际输入与结果判定。

          #### 双组分开

          G1 完成且子项已跳过，G2 待办；R1 完成，R2 整项合法跳过。文本和 JSON 两组按总、完成、跳过、待办分别为 2/1/0/1、2/1/1/0，goals 的 `pendingIds` 为 ["G2"]，跳过项列出 R2 及理由，不列正文；`implementation.status` 为 `in-progress`。

          #### 空与错误

          无活动 Change 的空查询不是空 stdout；显式 `status missing` 仍失败。

          #### 独立选项

          Quality 损坏，绑定 r.md。默认 `quality.status` 为 `unreadable` 并附诊断。--no-quality 时 `quality.status` 为 `skipped`，仍显示 r.md 和两组进度，无质量诊断；再加 --no-records 才省略清单。

          #### 待办修正不被目标完成遮蔽

          G1、G2 均已完成，R1 未勾选。`implementation.status` 为 `in-progress`，corrections 的 `pendingIds` 为 ["R1"]；文本在 implementation 下写明 1 项待办修正 R1，不呈现为已完成。
  element:subagent-self-read:
    declaration:
      identity: subagent-self-read
      kind: element
      parent: internal-agents
      title: Subagent Self-Read
      definition: Subagent Self-Read 是 Reviewer 与 Optimizer 自行取得项目证据的共同约束。它区分检索、验证和受托修改所需的工具能力与实际行动权限。受托者对证据负责，委派及最终风险判断归主 Agent。
    sections:
      - name: Subagent 工具权限定义
        body: Reviewer SHALL 拥有与主 Agent 相同的正常工具范围，包括环境提供的检索和编辑工具。Optimizer SHALL 实际具备授权范围所需的读取、搜索、修改实现与测试、运行局部测试和提交改进的能力。两者均自行取得判断依据，按委派使用能力。
      - name: Subagent Bash 允许命令范围
        body: Reviewer SHALL 自主选择可用的检索和取证手段，不按 Bash 命令类别设白名单。无论使用何种工具，Reviewer 只写 Exchange 中的意见和自己的工作资料，不修改项目、Change、任务、正式质量记录或 Git 历史。Optimizer 在只读委派中保持实现不变；受托改进时可执行所需的文件操作、测试、分项提交和局部恢复，保护不属于本次授权的工作。
      - name: Subagent 测试策略（L1）
        body: 主 Agent SHALL 在委派 Review 前运行本次所需测试并核实全部通过。Reviewer 依据共享证据标准独立核实已有结果是否适用、是否能暴露实际行为回归，自行决定需要重跑或补充的检查。缺乏可信证据与已证实违约分别报告。Optimizer 实施前先建立当前行为的可信证据，实施后运行相关局部测试，只读检查如实报告依据与建议。主 Agent 判断累计风险、必要验证和复审，自测不能替代需要的独立评价。
  element:tool-invocation-references:
    declaration:
      identity: tool-invocation-references
      kind: capability-specification
      parent: agent-tool-integration
      title: Tool Invocation References
      definition: Tool Invocation References 定义 workflow 引用在不同工具表面上的渲染规则：通过显式工具表面元数据渲染用户可调用 workflow 引用，缺少精确语法时使用中性 skill invocation 文案，不通过字符串猜测生成引用。
    sections:
      - name: Scope and Non-goals
        body: 工作流调用引用 SHALL 按已登记的阶段、工具能力与实际交付名称呈现可用的 skill 入口和参数。引用只给出定位与调用方法；阶段授权和设计裁决由 common 与相应阶段处理。
      - name: Business Logic
        body: |-
          生成器 SHALL 只转换 skill 源中显式标记且已登记的阶段引用，按 `workflowId` 查同一清单中的 `skillDirName`，区分入口引用和附带实参的调用。使用工具元数据指定的语法：Codex 为 `$<skillDirName>`，Claude Code 为 `/<skillDirName>`，Pi 为 `/skill:<skillDirName>`；没有明确语法时使用含实际 skill 名的中性表述。参数在 Markdown 渲染后仍可见。阶段 identity 和交付名称各有唯一来源，不从标题或阶段名拼接。

          common 按显式映射定位阶段 skill，阶段入口以已登记的 common 标识补足依赖，通过所在工具按名称发现 skill，保留已选阶段。Windows、macOS、Linux 按工具路径元数据通过 Node.js 路径 API 定位；内置 reference 仍从项目根定位。用户以自然语言表达意图时不需再输入调用语法。

          同一工作面的引用和完整交接指令 SHALL 在触发条件、动作、实参与权限上相符。工具中立的 Apply 归档交接只在 `.xirang/references/apply/output.md` 维护：实施完成且用户已请求归档时进入 Archive，未授权时末句给出实际的 `xirang-archive-change` skill 名称和当前 Change 名，不列工具专属快捷命令。Propose 的设计问题交接只由其阶段 skill 说明：可直接裁决的留在本阶段，需要探索时在同一 Change 已授权范围内返回 Explore，解决后继续；未决时暂停依赖该决定的写入。用户保留设计修改的决定权。交接均用句子表达，所需授权按 common 判断。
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
  element:validation-commands:
    declaration:
      identity: validation-commands
      kind: capability-specification
      parent: deterministic-operations
      title: Check Command
      definition: Check Command 是顶层 check 的确定性校验能力。它支持单个活动 Change 与批量校验，批量全部校验时另包含 current Semantic Model。对 Change 联合校验完整目标模型、绑定记录的确认结构与任务结构，不呈现改动，不修改来源或生成持久审阅制品。
    sections:
      - name: Scope and Non-goals
        body: 顶层 `check` SHALL 只校验活动 Change，支持单项与批量；`--all` 另包含 current Semantic Model。单独校验 current Semantic Model 由 [Arch Check](element:arch-validate) 承担，改动由 [Expected Command](element:expected-command) 呈现。校验成功或失败均不写 current Semantic Model、Delta 或审阅制品；不提供 `--artifacts` 或制品级校验。它不解释 HTML 标签语义。
      - name: Business Logic
        body: |-
          Change 校验 SHALL 先识别三分区的记法、操作及 identity 前置条件，再在同一基线上物化完整目标：已初始化且无语义内容时使用有效空基准，分区目录缺失等同该分区没有对象；非空模型无有效唯一根、来源不安全或不可读时不得当作空基准，联合检查 Metamodel、层级、引用、Contract 与任务结构。不能将源文件作为附加模块复制。声明与 Section 可在同一单元共同生效；仅有 Contract 操作时不要求结构操作。Contract 与结构源分别诊断，合并判定。

          Section 输入只接受 ADDED、MODIFIED、REMOVED；按宿主与 trim 后区分大小写的标题映射。ADDED 要求该 Section 尚不存在（新 Element 可以新增 Section）；MODIFIED、REMOVED 要求它存在。映射后只检查本次 ADDED、MODIFIED 的完整目标 Section，不只检查修改行。REMOVED 没有目标正文；未改动的旧 Section 不因正文规则阻塞本次 Change。此范围不缩小完整目标的结构与引用校验。

          current Semantic Model、Delta、改动投影、校验与交付 SHALL 按同一 Markdown 边界区分操作、Section 和字面示例；结构标记须出现在可承载该结构的位置。Section 正文不能完全为空：去掉 HTML 注释后只剩空白的 Section 报 `SECTION_EMPTY`；段落、列表、表格、代码围栏、非注释的原始 HTML 块与小标题都算内容，不按规范关键词判定。LF、CRLF、CR 不改变判断。Markdown 认出的 HTML 块整体保留，不解释标签，也不跨节点追踪 script、template 或注释状态。校验不改变 current Semantic Model 或归档中的 Markdown 原文。

          单项与批量中的 Change 校验 SHALL 对同一份成功编译的 Expected Semantic Model 逐份核对本 Change 绑定记录的 `structure`。按 identity 定位 Element、Kind 或有向 Relationship。已声明存在的对象必须存在，只比较明确指定的字段，显式 `parent: null` 也须相符，`removed: true` 要求对象不存在。未提及对象和未指定字段不受记录约束。无绑定时跳过此项。记录不参与合成目标，current Semantic Model 的校验不读取 Change 记录。

          Section 的划分以可独立演进的机制为依据。单项与批量校验 SHALL 不因正文长度产生拆分建议或任何诊断；结构和正文规则仍独立适用。
      - name: Edge Cases and Exception Handling
        body: |-
          任一源模块失败，整体 SHALL 失败，报告出错模块和位置，其余可解析内容仍可用。Error、warning、info 指向源文件和结构化位置；错误给出可执行的修正指引（期望结构、示例标题和适用命令）。缺必要章节给出最小规范骨架并指向共享写作 reference。Section 为空时，说明该 Section 需要正文并给出合规示例。

          - 重复新增建议用 MODIFIED；修改不存在的 Section 报其名并建议 ADDED；宿主不存在时说明不能修改。删除不存在的 Section 报错。非法 RENAMED Sections 报 `DELTA_OPERATION_UNSUPPORTED`，提示先 REMOVED 旧标题再 ADDED 新标题。
          - 显式 Change 不存在或已归档时报告 unknown active change，不校验其他 Change。引用未知 Element 时指出 Delta 路径和语义错误，不改 current Semantic Model。
          - 三分区没有 Semantic Delta 源单元时，有 `.delta-noop` 才豁免无差量错误；无标记则报告 `No deltas found` 类错误并说明允许的 Section 操作。仅含导航占位的 Element 单元须与 current Semantic Model 声明一致；该单元可通过校验但不产生语义操作，无需 `.delta-noop`。

          已绑定记录无法安全读取、格式非法或结构不一致时，对应 Change SHALL 校验失败，诊断标明来源。结构冲突给出对象 identity、字段及预期与实际差异。无有效目标时不得以局部编译结果证明一致。不得写回来源或结果。
      - name: 任务目标校验
        body: |-
          存在 `tasks.md` 时，CLI SHALL 按 [Tasks](element:tasks-document) 的布局检查目标声明、引用、处置与验证方向。`## Goals` 后至少一个实施目标，或独立声明 `## Goals: none`。二者互斥。任一布局均可附加非空修正组；空 Goals、仅修正或缺少目标声明均不合法，不从形成路径推断。

          实施目标有具体描述、一项或多项交付对象引用、恰一条非空 Verify。Proposal、Design 与 Contract 可重复或组合。计划引用逐条检查非空，不解析提案或设计匹配名称；语义由 Agent 核实。Contract 使用 ``- Contract: `<identity>` / Section "<title>"``，未跳过项的每条 Contract 引用均须解析到目标或 current Semantic Model 的相应 Section。校验不要求文件、命令、案例锚点或逐项 Check，不从排列推断执行次序。

          CLI SHALL 按任务与处置规则校验整份文件的分组、编号、描述、字段、层级和状态，修正的引用和 Verify 分别可选，有引用时同样校验。跳过的目标和修正保留原字段和 Skip 原因，仍检查字段结构、必填性及引用语法，引用不查所指 Section 是否存在，也不用于覆盖。无编号的分类修正、过深嵌套、关闭父项含待办、缺非空 Skip 且不能继承均定位报错，不兼容、不跳过或迁移。父项跳过时子项可继承；CLI 不推断授权、实际完成或证据。合法待办不报格式错误。修正与子项不补足目标的覆盖义务。

          声明 `## Goals: none` 时仍独立检查修正，不产生未引用 Section 或被移除 Element 的覆盖警告。

          有实际实施目标时，校验 SHALL 以本 Change Semantic Delta 的 Section 条目与全部未跳过目标的 Contract 引用做显式比对。只有这些引用可用于目标覆盖：

          - ADDED、MODIFIED 或 REMOVED Section 缺少有效目标引用时，逐条报 warning，写明 Element identity 与 Section 标题。
          - Element Declaration 为 REMOVED、该 Element 在 current Semantic Model 中有 Contract，且没有有效目标引用其任一 当前 Semantic Model 中的 Section 时，只报一条 warning，写明该 Element；被移除 Element 没有 Contract 时不报。Delta 同时声明移除该 Element 的 Section 时，覆盖仍按整个 Element 判断，不额外报 Section warning。
          - Section 匹配沿用引用校验的宿主 identity 与 trim 后区分大小写的标题。

          没有 `tasks.md` 时不做任务校验，也不报这些 warning。警告 SHALL 指明没有未跳过的 Goal 提供所需引用，引导对照当前承诺和已记录的跳过决定核实是否遗漏工作，不断言从未被引用，不判断是否需要实现或授权是否成立；不使默认校验失败，也不阻止依赖 Change 校验的目标模型写回，仅在 `--strict` 下视为 error。

          单项与批量校验以及目标模型微调写回使用相同的布局与引用规则。微调时针对写回候选目标和 current Semantic Model 核对引用，错误阻止写回并保留原 Delta。
      - name: Key Examples
        body: |-
          以下用例 SHALL 以实际目标结构、诊断、读回内容及写入前后的状态为准。

          #### 注释不产生结构

          以下有效 Element Delta 只新增 Real rule；注释中的 Section 不进入模型结构；注释保留原文，不算作 Section 正文。
          ```markdown
          ## ADDED Sections

          ### Section: Real rule

          Root SHALL keep the record.

          <!--
          ### Section: Commented example
          Root SHALL NOT be installed.
          -->
          ```

          预览与交付后 current Semantic Model 回读均只有 Real rule；current Semantic Model 正文与封存的 Delta 保留注释原文。

          #### 块后真实操作

          以下 HTML 块里的反引号不是 Markdown 围栏；换成含反引号的 HTML 注释同理。随后的 RENAMED Sections 必须报 DELTA_OPERATION_UNSUPPORTED；预览与交付均应拒绝，不写 current Semantic Model、不移动活动目录。
          ````markdown
          ## ADDED Sections

          ### Section: Real rule

          Root SHALL keep the record.

          <div>
          ```
          </div>

          ## RENAMED Sections

          ### Section: Old rule
          Root SHALL keep the old rule.
          ````

          #### 空 Section 的判定

          ```markdown
          ### Section: Only comment

          <!-- 待补充 -->
          ```
          该 Section 去掉注释后只剩空白，报 `SECTION_EMPTY`。只含代码围栏、只含表格、只含 `<div>` 等非注释原始 HTML 块，或只有不含 SHALL、MUST 的普通段落的 Section 都通过。`<span title="<!--">保留记录。</span>` 中属性里的 `<!--` 不开启注释，该 Section 不为空。

          #### 只查本次目标正文

          旧 B 为空，只修改合法 A 时不因 B 失败。同时修改 B 则核对 B 的完整目标正文；B 若仍为空即拒绝。删除 B 只核对操作是否合法，不查已删除的正文。

          #### 验证入口与输出保持独立

          无交互且未选项时退出 1。仅有 warning 时默认不失败，严格模式失败。`--json` 不输出改动；`check sample --preview` 与 `check --change sample` 均按未知选项退出 1。

          #### 目标格式与无差量声明

          引用有效 Section 且有验证方向的目标不因没有文件或命令而失败；目标缺少验证方向时报错。三分区为空时有 .delta-noop 不报无差量，缺少该标记则报错。

          #### 一个目标引用多个 Section

          G1 有两条 Contract 行，分别指向存在的 `A` / Section "S1" 与 `B` / Section "S2"，并有一条验证方向：任务校验通过。把第二条改为不存在的 `B` / Section "Missing"：报错并指出这条引用。只有一条有效引用的目标仍然通过。

          #### 未被引用的 Delta Section 报警告

          Delta 对 `A` 新增 S1、修改 S2、移除 S3；tasks 只有 G1 引用 `A` / Section "S1"。默认校验退出 0，并有两条 warning，分别写明 `A` 的 S2 与 S3。为 G1 补引用 S2，并新增 G2 引用 S3（S3 仍在 当前 Semantic Model 中的 Contract 中）后，这两条 warning 不再出现。存在任一此类 warning 时，`--strict` 使校验失败。

          #### 移除整个 Element 只报一条

          Delta 只有 `B` 的 Declaration REMOVED，`B` 在 current Semantic Model 中有 S1、S2、S3；tasks 没有引用 `B`：只报一条写明 `B` 的 warning，不按 S1、S2、S3 各报一条。任一未跳过目标引用 `B` / Section "S2" 后不再报。若 Delta 同时列出 `B` 的 S1、S3 为 REMOVED，仍只报一条写明 `B` 的 warning；引用未显式列出的 S2 也不再报。被移除的 `C` 在 current Semantic Model 中没有 Contract：不报。

          #### 没有 tasks.md 不检查覆盖

          形成中的 Change 尚无 `tasks.md`，Delta 修改了 `A` 的 S1：校验不报未被引用的 warning。

          #### 无目标与独立修正

          修改 A 的 S1 并移除有 Contract 的 B，任务文件为 `## Goals: none` 加合法 R1、R2。无其他问题时 `--strict` 通过，无目标覆盖警告。删去声明、只留空修正标题、前置空 Goals 或为待办 R1 引用不存在的 Section，分别报错。改列 G1 时实际检查覆盖。

          #### 历史引用与当前覆盖

          用户取消配置导出，新增的「配置导出」Section 随修订撤掉。G2 为 `[-]`，保留原引用、Verify 与 Skip，仍合法。跳过的 R1 保留同一引用也合法。引用的 identity 语法非法，或 G2 缺少全部引用、Verify 或必要的原因，分别报错。改为待办或已完成并去掉 Skip，仍引用不存在的 Section，报引用错误。

          若另一项仍需交付的 S2 只被已跳过的 G2 引用，报告 S2 的覆盖警告；已移除且在当前 Semantic Model 中有 Contract 的 B 也仅被跳过目标引用时，仍对 B 报一次警告。另有未跳过的目标提供相应引用后，警告消失。

          #### 微调与任务引用

          当前 Delta 另有有效修改。编辑目标时撤掉仅由已跳过 G2 引用的新增 Section，其他内容均合法，写回成功，G2 的依据原样保留。同一初始内容中 G2 仍为待办或已完成时，写回因引用失效被拒绝，原 Delta 不变。换为明确无实施目标且跟踪合法 R1 的 Change，允许写回。

          #### 结构声明与目标不一致

          绑定记录确认 payment 的 parent 为 order，完整目标为 account，即使两种结构分别都合法，`xirang check <change>` 和批量校验中该 Change 均失败并指出记录、payment、parent、order 与 account。未确认的 title 不作比较。

          #### 多份来源和删除

          绑定两份记录，第一份已满足，第二份确认删除的 Kind 仍存在，校验失败。移除该对象且完整目标合法时通过。未绑定及其他 Change 的记录不施加结构约束。

          #### 不识别旧式修正

          `- [ ] [code_fix] 描述` 和 `- [ ] [artifact_fix] 描述` 各自触发指向 tasks.md 对应行的格式诊断，附简短提示和当前模板的获取方式。Agent 可据此读取原行。合法 R1 无 Contract 或 Verify 仍通过格式检查。

          #### 单项校验成功与大段正文

          合法业务规格的 Business Logic 超过 500 字符，其他结构、正文与案例均有效。单查与批量都不因长度输出 info 或拆分建议。普通单查退出 0 且两条流为空，JSON 单查返回 `success: true` 与 `data.valid: true`。仅将 Business Logic 改为自定标题仍通过；清空 Section 自身正文则报结构错误。

          #### 批量统计与发现失败

          100 项全部通过时 success 为 true，total/passed/failed 为 100/100/0；其中一项失败时为 false 和 100/99/1，诊断定位该项。已校验的 99 个 Change 全部通过、另一个 Change 目录不可读时为 false 和 99/99/0，诊断定位目录。成功的空批次为 true 和 0/0/0。

          #### 任务读取失败

          指定 `check sample --json`，Delta 可编译但 tasks.md 不可读。退出 1，success 为 false，`data.valid` 为 false，`checks.target` 为 `ok` 而 `checks.tasks` 为 `failed`，diagnostics 指出任务读取失败，不交付改动。

          #### 仅跳过目标引用

          只有已跳过的 G1 引用了目标 Section，另有一项 Required Correction 引用它。普通和严格模式均说明没有未跳过目标覆盖并指向承诺与跳过决定；仅此警告时普通模式退出 0，严格模式退出 1，JSON 的 success 分别为 true、false。

          #### 引用核对的职责

          G1 只引用 Proposal「消除重复判定」或只引用 Design「共享判定」，均有一条 Verify，格式通过。增加一条非空的另一方案名，即使写错也不做文本匹配；空白引用、只有 Verify、两条 Verify 或另附失效的当前 Contract 引用均失败。R1 可无字段、仅有引用、仅有一条 Verify 或两者都有。

          #### 目标不完整

          指定 `check sample --json`，Delta 中一个单元 REMOVED 了不存在的 Element，其余单元可编译。退出 1，`data.valid` 为 false、`checks.target` 为 `failed`，诊断指出该单元与 identity。

          #### 全部校验包含当前模型

          current Semantic Model 中一个既有 Section 的正文为空，两个活动 Change 均未触及它且其余校验通过。`check --changes --json` 退出 0，total/passed/failed 为 2/2/0；`check --all --json` 退出 1，计数为 3/2/1，`SECTION_EMPTY` 与 `arch check` 定位同一 Section。

          若改为 current Semantic Model 中 `root uses missing` 的目标不存在，两个 Change 的完整目标也继承该错误，则 `check --changes --json` 和 `check --all --json` 都退出 1，计数分别为 2/0/2 和 3/0/3。诊断分别归属相应 Change 或 current Semantic Model，定位 `relationships/uses.yaml` 并给出 Relationship 三元组。

          #### 无效的空操作块

          活动 Change 中声明了操作块却没有条目，`check <change>` 报告结构错误，提示省略空操作块。不把明确的 `.delta-noop` 无差量声明当作空操作块。

          #### Partial target 失败

          MODIFIED Element 缺少必填的完整目标字段时，`check <change>` 返回包含 identity、字段与来源位置的错误。

          #### Raw extend delta 被拒绝

          Delta 使用 raw LikeC4 `extend` 作为调和操作时，`check <change>` 返回不支持的 Delta 记法错误，不把追加合并当作目标替换。
      - name: 选择与输出
        body: |-
          `check` SHALL 在允许交互的终端无参数时提示选择一个活动 Change 或全部。JSON 模式、非 TTY、`--no-interactive` 或 `XIRANG_INTERACTIVE=0` 禁止交互；无选择时打印可用命令或 flags 并退出 1。位置参数是活动 Change 名；未知名称报告 not-found、给出可用的近似建议并退出 1。

          `check <change>` 校验一个活动 Change。`--changes` 批量检查全部活动 Change；`--all` 另将 current Semantic Model 作为一项一并校验，范围与 `arch check` 相同；均不包含 archive。`--change`、`--contracts`、`--type` 与 `--preview` 不是 `check` 的选项，按未知选项非零退出。批量有界并发（默认约 6）。非 JSON 模式无问题时两条流均为空，问题写 stderr。JSON 将各对象的 id、type、具体问题、可用位置和适用行动汇入 `diagnostics`，保持对象归属，不输出逐项通过回执或 durationMs。失败退出 1；非 strict 的 warning 不单独导致失败，显式 `--strict` 下所有 warning 均计为失败，不为授权跳过自动豁免。非交互不显示过程计数、当前项或 spinner。

          批量 JSON SHALL 在同一结果的 `data` 返回实际完成判定的对象数 `total`、按本次校验模式通过的 `passed` 和失败的 `failed`，各对象仅计一次，current Semantic Model 计为一项，total = passed + failed。空集合三项均为 0。发现来源失败时不虚构对象或把未检查者计为通过；能确定的统计照常交付，整体失败，具体诊断指明不完整的范围。单项校验作为检查类命令，JSON 在 `data` 返回结论 `{change, valid, checks}`，`checks` 分别给出 delta、target、tasks、records 的 `ok`、`failed` 或 `skipped`。发现问题时以 1 退出并仍返回 `valid: false` 与适用的 `checks`。

          `check` 不呈现改动；Change 的对象级改动及计数由 `xirang expected <change>` 呈现。`--json` 不返回完整 before/after。不创建 effective-change.md 等展示制品。
  element:workspace-init:
    declaration:
      identity: workspace-init
      kind: capability-specification
      parent: workspace-init-update
      title: Workspace Init
      definition: Workspace Init 是 setup 建立或扩展息壤工作区的能力。它建立项目配置、活动与归档空间、本地 Exchange、references 和所选工具工作面，支持交互、非交互及跨平台安装。首次建模由后续 Build 或 Change 完成。
    sections:
      - name: Scope and Non-goals
        body: Workspace Init SHALL 通过 setup 创建可用工作区骨架、带说明的项目配置及所选工具工作面，并保留已有用户内容。安装成功只表示工作区就绪；setup 不收集项目定义，也不创建 current Semantic Model。
      - name: Business Logic
        body: |-
          新工作区 SHALL 建立项目配置、changes、changes/archive、references、内置扩展目录 `.xirang/extensions/git/`、由 hook 表生成的 `.xirang/hooks.md` 及所选工具工作面，不创建 `.xirang/model/`。交互和非交互安装都不询问或要求 Project Definition，不生成 `project.root` 或其他根、占位契约或任何 Kind，包括 `project`、`element`、`perspective`。首次项目语义由后续 Build 或 Change 写入。

          新安装和对已有工作区运行 setup 时 SHALL 建立 `.xirang/exchange/`，使该目录及其历史在本地保留并由 Git 忽略。已有资料和用户的忽略规则保持有效。

          setup SHALL 为显式选择的工具交付 common、六个阶段 skills 和适用内部角色/共享 references。Project Build 使用 xirang-build，调用指导由工具适配按需提供，不在无必要结果的回执中重复整套 onboarding。所有路径使用平台 API，非交互场景要求显式合法 --tools。

          setup SHALL 按显式选择先核对共享登记及目标祖先目录，再做可能创建路径的权限探测。项目共享指导按批次交付一次；无工具时仅交付公共指导。显式选择的工具须完整交付适用入口。

          setup SHALL 创建带完整字段说明、功能性默认值和可选注释示例的项目配置，无 configVersion，definitionDepth 为 2，decomposition 为 .xirang/references/model/decomposition.md，extensions 为 [git]，git.isolation 为 ask；可选项不为介绍而启用。仅 setup 创建项目配置，其他命令不恢复缺失或损坏文件。

          已有工作区 SHALL 保留模型、配置及用户内容；有 .yml 时沿用，不另造 .yaml。保留用户明确 decomposition（包括 c4 或自定义路径），只在用户明确选择工具后刷新受管工作面，不把重跑 setup 当隐式配置迁移。

          完成后 SHALL 给出简短配置引导：实际位置、文档语言、项目背景与 hooks、已启用扩展、分解指导、实现隔离、Git 合并策略与归档后分支保留、提交说明指导，以及 config/config project/config check 入口。项目不是 Git 仓库时 SHALL 提示 Apply、Quality 与交付归档需要 Git，安装照常完成。可用英文；必要引导、警告与错误默认写 stderr，无其他请求结果时默认 stdout 为空。JSON 模式在 `diagnostics` 中交付这些信息，不发起工具选择，不输出泛化成功装饰或全部生成路径。
      - name: Edge Cases and Exception Handling
        body: |-
          `setup` 不接受 `--force` 或 `--yes`；传入任一选项时，在写入工作区前按未知选项非零退出。

          非法或缺少必需的非交互 tools 选择 SHALL 给出可操作诊断，不能猜测安装对象。已有模型与用户文件不因初始化被覆盖；配置文件存在时保留原内容，损坏文件交由用户或授权 Agent 处理。`--project-definition` 不是可接受的安装参数；显式传入时 SHALL 在任何工作区写入前非零退出，提示移除参数即可安装、项目定义留给 Build 或 Change，不忽略输入继续安装或声称定义已保存。路径分隔符不改变这些边界。发现需要迁移的非活动 workspace 时遵循明确名单和用户确认边界，不未经确认删除或部分移动。

          登记冲突或共享目录祖先为链接时 SHALL 在写入前拒绝。用户对象挡住必需入口时，保留对象并报告未能完整安装的工具和路径；不得用其他工具的成功代替。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 新项目骨架

          用户尚未确定如何表达项目，选择工具但未提供项目定义：完成安装，配置、changes/archive、references 和工作面可用，`.xirang/model/` 不存在。用户即使已有定义，setup 也不是写入它的入口。

          #### 新配置与发现入口

          新 YAML 无 configVersion，含 definitionDepth 2、默认分解文件 .xirang/references/model/decomposition.md、extensions [git]、git.isolation ask 及完整说明，可选内容（含 hooks 与 git.commitGuide）为注释示例；`.xirang/extensions/git/` 与 `.xirang/hooks.md` 存在；完成提示含实际路径、代表性能力和三个配置入口。

          #### 保留已有配置

          已有 .yml 及 decomposition: c4 或 .pi/skills/xirang-project-decomposition/SKILL.md：原样保留，不另造 .yaml、不覆盖为默认方法。

          #### 工具选择与调用

          合法非交互 --tools 交付固定六阶段和 common，Build invocation 使用工具适配的 xirang-build；非法值有可操作错误。

          #### 跨平台及输出通道

          Windows、macOS、Linux 获得等价逻辑骨架与默认值。必要配置引导默认进入 stderr，无请求数据时 stdout 空；JSON 以成功对象和诊断交付，不混入成功装饰。TTY 上 `setup --json` 缺少必需的 --tools 时不选择、不安装，非零退出。

          #### 旧脚本携带项目定义

          在新项目或已有项目中显式传 `--project-definition`：退出码非零，提示移除参数并在 Build 或 Change 中定义项目；不创建工作区，也不修改已有模型、配置或工具文件。

          #### 本地交接资料不随 Git 提交

          对已存在工作区的 Windows、macOS 或 Linux 项目运行 setup，在 Exchange 中写入 `demo/1/context.json` 和本地归档资料。Git 均忽略这两处资料，再次 setup 保留原件和用户的忽略规则。

          #### 嵌套目标受阻

          对尚不存在的多层项目目标，登记中同名 reference 来自两个来源，setup 指出冲突且不因权限探测创建父目录。已有项目的共享分组目录是链接时拒绝写入，链接与指向内容不变。
  element:workspace-init-update:
    declaration:
      identity: workspace-init-update
      kind: capability-specification
      parent: project-tooling-configuration
      title: 工作区初始化与更新
      definition: 工作区初始化与更新是 CLI 中初始化和更新息壤工作区的能力。它通过 `xirang setup` 与 `xirang update` 创建或保留 `.xirang` durable workspace、安装固定 Agent workflow 集合、刷新受管 Agent surfaces，并维护配置默认值与退役 workspace 的迁移。
    sections:
      - name: Scope and Non-goals
        body: 工作区初始化与更新 SHALL 建立并维护 durable workspace、项目配置及所选工具的受管工作面，区分首次创建和已有工作区维护。它不从项目证据推断 Candidate 语义，也不将初始化声明为 Project Build 完成。
      - name: Business Logic
        body: |-
          setup SHALL 创建或保留 .xirang durable core、changes、references 和项目配置；在原始工作区建立 Git 忽略的本地 Exchange，保留已有资料。新配置含现行默认值及字段说明。首次安装不要求项目定义，不创建 current Semantic Model；已有模型、配置和用户内容保持，用户明确选择工具后刷新对应工作面。

          setup/update SHALL 交付固定六阶段 skills：propose、explore、apply、archive、build、snack，连同 common、适用内部角色及 references。工具检测和适配以显式元数据与受管 skills 为依据。非交互 setup 使用明确 supported --tools；跨平台操作使用路径 API。

          同一次 setup 或 update SHALL 按项目统一规划、校验并同步一份适用的共享指导，无工具时提供公共部分，有工具时完整交付；各工具分别刷新自身工作面。后续调用依据当前内容重新判断，普通更新能恢复缺失与同版本漂移。

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

          受管工作面按当前模板同步，默认将必要数据写 stdout，具体警告、错误和必要生效引导写 stderr，无结果和诊断的成功操作静默。JSON 模式不交互，以单个对象交付结果与诊断，缺少工具选择或必要确认时明确失败，不执行相应安装或迁移。受管清理按明确名单与所有权依据保留用户内容。对明确支持迁移的非活动 workspace，用户确认后完整移动到 .xirang/history/legacy-<timestamp>/ 并以 manifest 记录原始相对路径，运行时使用当前活动路径。
      - name: Edge Cases and Exception Handling
        body: |-
          无工作区的 update SHALL 失败并指引 setup，不创建部分 workspace。非交互 setup 缺少合法 tools 选择时报告可操作错误。项目配置缺失、损坏或不兼容时诊断，不自动恢复。用户拒绝非活动 workspace 迁移时 setup/update 失败，不删除或部分移动该目录。文件权限/写入错误须定位路径；用户文件不因名字相同而成为清理对象。

          登记冲突 SHALL 在写入前报告。共享交付受阻不得继续依赖它的刷新；逐工具失败须区分实际成功与失败，不能提前清理仍需保留的旧指导。解除阻碍后重跑可补齐受管内容。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 首次与已有项目

          新项目 setup 创建配置、changes/references 和所选工作面，不创建 current Semantic Model；已有项目再次 setup 保留模型及用户配置，不推断项目 Elements 或 Contracts。

          #### 非交互与跨平台

          无 prompts 环境显式传 supported --tools 可完成初始化；无效工具值失败。Windows/POSIX 的逻辑目录与生成内容一致。

          #### 重复刷新

          含旧规则的 .yml 在重复 update 后字节不变，不生成 .yaml，不自动转换旧规则。

          #### 缺失配置与重复更新

          删除配置后 update 不创建文件；已有配置成功更新后再次 update 无重复清理或无意义成功回执。

          #### 非活动工作区确认

          支持迁移的 workspace 在用户确认后完整进入 history 且 manifest 记录原路径；用户拒绝时命令失败、原目录完整不变。
  element:workspace-update:
    declaration:
      identity: workspace-update
      kind: capability-specification
      parent: workspace-init-update
      title: Workspace Update
      definition: Workspace Update 是 xirang update 对现有息壤工作区的维护能力。它刷新已配置工具的受管工作面、保留已有项目配置并报告陈旧内容清理，处理固定工作流集合和受管历史；它不创建或修理缺失、损坏的项目配置，也不承担用户语义判断。
    sections:
      - name: Scope and Non-goals
        body: Workspace Update SHALL 维护已有工作区的受管工具工作面，保留既有项目配置及用户内容并报告实际变化。它不创建缺失工作区或项目配置，不修复损坏配置，不改写根级 AGENTS stub。
      - name: Business Logic
        body: |-
          update SHALL 在已有工作区内维护受管工作面，并按确认和所有权边界处理非活动内容。

          #### 工具工作面维护

          update SHALL 要求 .xirang workspace，根据全局工具设置、显式元数据和已生成 skills 识别配置工具，为其刷新 common、固定六阶段及适用角色/references，并刷新静态 `.xirang/hooks.md`。update 不安装、刷新或验证扩展；工作面中的读取指令按框架登记位置固定生成，不取决于扩展的当前状态。精确 skill 集合为 xirang-propose、xirang-explore、xirang-apply-change、xirang-archive-change、xirang-build、xirang-snack，不使用全局 workflow-selection 设置选择子集。

          工作面 SHALL 由共享生成流程按当前模板同步；不属于固定集合的受管技能仅按明确清理名单及所有权依据处理，保留用户 skills。全局 profile、workflows、delivery 输入按明确名单清理保存，按所选模式报告实际字段。全局字段清理不承担缺失/损坏项目文件恢复。

          update SHALL 每次独立核对项目共享指导并按项目同步一次。普通更新对各已配置工具按登记逐文件核对 skill 和角色制品，只写缺失、版本或内容不符的受管文件。同一工具内已同步的文件不重写，无需其写权限。`--force` 刷新所有已配置工具的全部适用受管文件。工具所需发布完成且有文件写入时提示重启，后续清理失败仍保留提示；必要写入失败不将该工具报为已就绪。仅剩受管 common 时仍能识别并补齐工作面；仅有同名用户对象不构成配置，也不触发反复刷新。没有工具时只同步公共指导。

          即使没有正文漂移，仍按已登记对象及所有权完成适用清理。工具本地清理以该工具交付状态为准。仅对已配置工具按显式历史路径清理工作流残留，历史目录与当前目录分别定位。批次中有工具交付失败时，不启动依赖整批成功的历史工作流及旧共享指导清理。

          工具已有 command 文件但无 skills 时，不据此认定已配置，不刷新或删除那些 command 文件。发现支持的工具目录但无受管 skills 时，报告并引导 setup，不静默安装。

          无精确 invocation 元数据的工具使用中性 skill 文案并标明 skillDirName；Codex 引导使用精确的 $xirang-propose、$xirang-explore、$xirang-apply-change、$xirang-archive-change、$xirang-build、$xirang-snack。必要重启提示说明 skills/workflow files 的生效，不使用 slash-command 语义。默认无必要结果及诊断的成功静默，实际修改、警告和必要生效提示默认经 stderr、JSON 模式经统一结果交付，后者不得交互索取迁移确认。

          #### 项目配置保护

          只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。 选择 .yaml 优先，缺失时用 .yml，不新建第二份。旧分解路径不作兼容别名，不为用户合并新旧键。不转换 Change、.apply-isolation.json 或原 Record。Windows、macOS、Linux 语义一致。

          #### 非活动工作区

          对明确支持迁移的非活动 workspace，setup/update SHALL 在用户确认后完整移动到 .xirang/history/legacy-<timestamp>/，manifest 记录原始相对路径；运行时使用当前活动目录。物理定位使用平台路径 API，不按目录名模式猜测清理对象。
      - name: Edge Cases and Exception Handling
        body: |-
          update SHALL 按以下情况保护原状态并给出具体诊断。

          | 条件 | 结果 |
          |---|---|
          | .xirang 不存在 | 非零退出并指引 setup，不创建部分 workspace |
          | 项目配置缺失、不可读或 YAML 损坏 | 报告并跳过配置修改，不创建或修复；可独立刷新受管工具工作面 |
          | 不兼容旧字段 | 保留原文件并给出格式诊断，不转换或中转 |
          | 文件权限/写入失败 | 错误携带可定位路径；清理历史工作流残留中断时说明已发生的删除，不把残留报为已清理 |
          | 工具刷新中断或部分失败 | 报告失败工具，保留成功结果与仍需的旧指导；后续普通更新按实际状态补齐和清理 |
          | AI 工具的用户配置文件不存在 | 不创建该用户配置文件，跳过对应更新 |
          | 用户拒绝非活动 workspace 迁移 | setup/update 失败，不删除或部分移动原目录 |
          | 同名但非受管的用户文件 | 不覆盖或清理 |
          | 配置可读但引用失效，decomposition 仍为 `xirang-semantic-refinement.md`，旧平铺文件已按受管依据清理 | 不保留旧文件或别名；结构工作因指导不可读而停止，config check 报告该引用不可用 |
          | 配置 YAML 解析或转换失败 | 不推断字段，不改写项目配置；旧平铺文件仍按受管所有权规则处理，config check 只报告配置不可读 |

          工作区使用已定义的默认目录布局，不由 update 推测自定义目录名。必要诊断不以工具列表、版本或无变化成功摘要替代。
      - name: Key Examples
        body: |-
          以下 Acceptance Cases SHALL 验证本 Contract 的机制、边界及可观察结果。

          #### 缺失工作区或配置

          项目外运行 update 失败并提示 setup，不留下部分目录；工作区存在但项目配置被删除时不重建，可独立刷新受管 skills。

          #### 工具发现边界

          仅有 command 文件的工具不视为已配置；支持目录存在但无 managed skills 时，提示 setup，未静默安装或删 command 文件。

          #### 固定工作流与引导

          已配置 Codex 刷新六个精确 skill 名称，必要引导使用 $xirang-apply-change 等名称；未登记用户 skill 原样保留。

          #### 修复提示

          格式错误报告实际文件、原因、已有可靠位置、简短提示和当前模板获取方式。文件字节不变。

          #### Yml 内容保护

          只有 .yml 含自定义 context、hooks、方法与注释，重复 update 保留全部字节且不新增 .yaml。

          #### 非活动 workspace 确认

          确认后原目录完整迁入 history 并可由 manifest 找到原路径；拒绝时命令失败，原目录未部分移动。

          #### 损坏配置不迁移

          已有工作区中，项目配置 YAML 解析或转换失败且旧平铺参考具有受管所有权时，update 报告配置不可读、不迁移并保留原始字节；可按原有所有权规则清理旧参考，不保留旧名别名。随后 config check 报告配置不可读，不推断旧引用。

          #### 原路径不改

          旧 decomposition: xirang-semantic-refinement.md 不自动改为新路径，引用缺失由 check 报告。

          #### 不转换旧键

          旧 stageRules.explore、rules.design、apply.defaultIsolation: worktree 仍在原件，不合并到 hooks 或 git，不自动补 extensions。

          #### 混合刷新与重跑

          一项工具仅剩受管 common，另一项清单完整且内容已同步。普通更新补齐前者，不重写后者；强制更新刷新两者。随后在版本不变时改动一份受管正文，普通更新能修复，再次普通更新不重写，无其他必要诊断时静默成功。

          #### 同一工具内只有部分文件需要写入

          Pi 仅 Apply skill 正文漂移，角色文件均已同步且可读，角色目录不可写。普通更新修复 Apply，不重写 Reviewer 等已同步文件，成功并提示重启。若 Reviewer 正文也漂移且无法写入，普通更新报告 Pi 和受阻路径，非零退出，不提示该工具已就绪；恢复权限后重跑只补齐仍有漂移的文件并提示重启。

          #### 只剩清理与用户对象

          已配置工具受管正文已同步，但旧登记文件仍在，同名用户目录占据另一目标。普通更新保留该目录、完成适用清理；不重写已同步工作面，重跑不会因用户目录反复刷新。

          #### 历史路径及中途失败

          Claude、Cursor、Windsurf、Codex、Gemini、Continue、Cline 的受管旧入口按各自登记清理，Cline 当前 `.cline` 与历史 `.clinerules` 分开定位；未配置工具对应的旧入口保持。已删一项后因权限无法删除下一项时，报告已删数量与失败路径，未删项仍在，权限恢复后重跑完成清理。
  identity:archive: null
  identity:capability: null
  identity:decision-record: null
  identity:decision-record-mechanism: null
  identity:decision-record-operations: null
  identity:subagent-generation: null
  identity:subagents: null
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
    body: "`responsible-for` 从 Participant 或工作身份指向其承担职责的 Activity 或 Stage。该关系表示职责关联，不表示 source 独占或独自执行 target，也不转移用户、CLI 或其他 Participants 在该过程中的职责。"
  relationship-kind:validates:
    identity: validates
    body: ""
  "relationship:agent\0invokes\0deterministic-operations":
    source: agent
    kind: invokes
    target: deterministic-operations
  "relationship:apply\0consumes\0semantic-delta":
    source: apply
    kind: consumes
    target: semantic-delta
  "relationship:archive-role\0responsible-for\0change-closure":
    source: archive-role
    kind: responsible-for
    target: change-closure
  "relationship:assignment-commands\0consumes\0agent-exchange":
    source: assignment-commands
    kind: consumes
    target: agent-exchange
  "relationship:change-closure\0consumes\0agent-exchange":
    source: change-closure
    kind: consumes
    target: agent-exchange
  "relationship:change-closure\0consumes\0semantic-delta":
    source: change-closure
    kind: consumes
    target: semantic-delta
  "relationship:change-closure\0invokes\0deterministic-operations":
    source: change-closure
    kind: invokes
    target: deterministic-operations
  "relationship:change-closure\0produces\0semantic-model":
    source: change-closure
    kind: produces
    target: semantic-model
  "relationship:change-formation\0consumes\0semantic-model":
    source: change-formation
    kind: consumes
    target: semantic-model
  "relationship:change-formation\0precedes\0change-implementation":
    source: change-formation
    kind: precedes
    target: change-implementation
  "relationship:change-implementation\0consumes\0change":
    source: change-implementation
    kind: consumes
    target: change
  "relationship:change-implementation\0precedes\0change-closure":
    source: change-implementation
    kind: precedes
    target: change-closure
  "relationship:change-realization\0consumes\0change":
    source: change-realization
    kind: consumes
    target: change
  "relationship:delivery-validation\0validates\0framework-identity":
    source: delivery-validation
    kind: validates
    target: framework-identity
  "relationship:design-exploration\0consumes\0confirmed-design-record":
    source: design-exploration
    kind: consumes
    target: confirmed-design-record
  "relationship:design-record\0produces\0confirmed-design-record":
    source: design-record
    kind: produces
    target: confirmed-design-record
  "relationship:deterministic-operations\0consumes\0change":
    source: deterministic-operations
    kind: consumes
    target: change
  "relationship:deterministic-operations\0consumes\0confirmed-design-record":
    source: deterministic-operations
    kind: consumes
    target: confirmed-design-record
  "relationship:deterministic-operations\0consumes\0semantic-model":
    source: deterministic-operations
    kind: consumes
    target: semantic-model
  "relationship:deterministic-operations\0produces\0confirmed-design-record":
    source: deterministic-operations
    kind: produces
    target: confirmed-design-record
  "relationship:deterministic-operations\0validates\0semantic-delta":
    source: deterministic-operations
    kind: validates
    target: semantic-delta
  "relationship:deterministic-operations\0validates\0semantic-model":
    source: deterministic-operations
    kind: validates
    target: semantic-model
  "relationship:explore\0invokes\0design-record":
    source: explore
    kind: invokes
    target: design-record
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
  "relationship:framework-identity\0constrains\0workspace-init-update":
    source: framework-identity
    kind: constrains
    target: workspace-init-update
  "relationship:git-adapter\0extends\0apply":
    source: git-adapter
    kind: extends
    target: apply
  "relationship:git-adapter\0extends\0change-closure":
    source: git-adapter
    kind: extends
    target: change-closure
  "relationship:neovim\0consumes\0cli":
    source: neovim
    kind: consumes
    target: cli
  "relationship:optimization\0consumes\0agent-exchange":
    source: optimization
    kind: consumes
    target: agent-exchange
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
  "relationship:propose\0consumes\0confirmed-design-record":
    source: propose
    kind: consumes
    target: confirmed-design-record
  "relationship:propose\0invokes\0design-record":
    source: propose
    kind: invokes
    target: design-record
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
  "relationship:quality-cli-gate\0consumes\0agent-exchange":
    source: quality-cli-gate
    kind: consumes
    target: agent-exchange
  "relationship:review\0consumes\0agent-exchange":
    source: review
    kind: consumes
    target: agent-exchange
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
  "relationship:semantic-model-build\0consumes\0confirmed-design-record":
    source: semantic-model-build
    kind: consumes
    target: confirmed-design-record
  "relationship:semantic-model-build\0invokes\0design-record":
    source: semantic-model-build
    kind: invokes
    target: design-record
  "relationship:semantic-model-build\0produces\0semantic-model":
    source: semantic-model-build
    kind: produces
    target: semantic-model
  "relationship:snack\0invokes\0deterministic-operations":
    source: snack
    kind: invokes
    target: deterministic-operations
  "relationship:user\0constrains\0agent":
    source: user
    kind: constrains
    target: agent
  "relationship:validation-commands\0consumes\0confirmed-design-record":
    source: validation-commands
    kind: consumes
    target: confirmed-design-record
  "relationship:workspace-init\0produces\0agent-exchange":
    source: workspace-init
    kind: produces
    target: agent-exchange
reached:
  element-kind:project:
    identity: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    root: b5bea41b6c623f7c09f1bf24dcae58ebab3c0cdd90ad966bc43a45b44867e12b
    body: 9228549fcba6fb49110cb0cfb820fecf9b01b5675dcd876916a078d285b93f53
  element:agent-prompt-guidance:
    identity: 62bf6ecfb80ff56772e548c10b3b054310fd9c24bfea6ab9f867693bc6335d8c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 348f3748f8fd98ae9746067d1f911aaec1e0df75869c6cce8128b69c991ce3d3
    definition: 230d9f1062ec355174ef200bb06be1868152ede06d6409c1eebeb176777cf1e6
    sections: f4413478bf1da211a9734b65c3f9d16f63da713b6c2f9c61ba4fe0f7075e9ef6
  element:apply-role:
    identity: fa9b7ee342cdaf2ceee230b7787c22057947d0861679566524853aa89bb470a8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 656c41de4a7abf365a6e9a3c33ab7fc12c26069a1cd0448442c20cb4f54e273a
    definition: 011a59f3f31549605d83cffd62179bf68f69b23a6f7fb4d77209e069b9236ef8
    sections: c0ef8d06d3be7872226b30cee47b3c7c8cdd5b13b306ac282c7536ca407d12f8
  element:apply-workflow:
    identity: 5a356230cad55254a6d462284b700a018a86a15c779462718ca9fecd15906a57
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 53fe65fe9eb2970a85cf63355e262ee65c15e027393753872f5d5aac00f0132f
    definition: 7fbe024bda3f8bcdd2fe2467fb2e2c830d5c628aa0893dacb57efdb82be06f51
    sections: 501fa9082569f53206c47dda2acd753a80de95b9cae83862c58e8a1206442845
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
  element:authoring-conventions:
    identity: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 3807562bebb9c6d8304f8b67c6a1091b533ab61a1b0543cec61869509493f446
    definition: 06c5b6594f3552aef7fda685323d2d441bb0bfd4620a173db3e3d86e3f49b4e1
    sections: a98458f8c67aee0d79a55044afd17346ff4546a76236b2e3dc885273da859c76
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
  element:change-formation:
    identity: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 84cb0440d34dbaaea2cc3901a87cf8a7167bb48c5716d564a26b0387546874eb
    definition: f9eaabcddf0f3ff71d56e9c8f792f10cb04da7193bf73e7cc22c7d4588329530
    sections: c0f2b97880e82c1b12ca1791c88d451419638a6ef354125c34f7a9840c132771
  element:change-plan:
    identity: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 8f9db307efd65815895b439ec910cb2765e097c7d45b30177ce86b48900cdf44
    definition: 8f8067a1c7b95ec2371187ccb4d6fe4a8ead5523b412d15f5fbcc1c00d27d3d7
    sections: 4991ba7e0543300194a57db2c06b8c438ef6ec3faecab06dfbb45b3c0782ebf6
  element:command-reference-consistency:
    identity: d8dd3d75e92234d7803b636a53ddf5880a896e7822d7c358fc01167a56bfdfa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a2f78953ecba4e27f68ad2628167007d998b59a0fb0404eaeeb3643e6e81637f
    definition: f2af96cc4c09567defdd7e379c3ea681a12e36f707647bdfb501e3da2078f4de
    sections: d14ba48c7626f189ad83a935e33dc5b59f3dd64e2ec2b6aff2ab40300b866e25
  element:completion-introspect:
    identity: 1374009876bb4122a0b95d9e89b58a3c59462bb7a9c571e01c0121300b9ff78c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ec008c1a8836b31f9e5230de7cd7d87992e254be18aa2574dd3ca3058b9e3510
    definition: e486977c94c363b476b46091dcec6d326f4fac10eb58a15c21f9cdd1d592e0ee
    sections: 81950513eac92b09f39ffc470eddb7edabcc7122c59dc80ba04f636aa99b1b69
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
    definition: 2079f85dd73fb01f757c616d75cdf2665bd84e9e7e7628c6e0c1e1a53081f701
    sections: 827c5827b3d2275fe8f278c1a1a75f580a577aef56824cf83d2288851af21e71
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
  element:explore-brainstorming:
    identity: 183bd0d2382233e40d4b0b3a64f8d6e788329a9b110ad5f6749bbc0be4726186
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    title: bafab4d00dd045c46dc85530df2b92c7300b77e6d5cdb5318a303fcb68da0339
    definition: 2bf10072456405ab3af3b85551ef70063ee253f1ab8d4c0ed1d01eeff0919322
    sections: 23b2e8b4d558f0d730831db836aac773085d516afac3375f264f2562a0ead519
  element:explore-role:
    identity: 48aca3b2253a00feb85af263f2afdc140498a18b2398162197a08a420b4a5a87
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 1a7fa1b41f8ac15976bfd880124312c8c2719c9b0cccbbd64daf1e7f3fab3af7
    definition: 1d5d4c202c7fd77dba6d192a8b1102a8ca80123e9871129558e7e6c0a76039ae
    sections: 2079d027ff8a855220c9f3ee6a83a889552d1ae83b9091ef7e3ca1d50415b402
  element:framework-identity:
    identity: 38657ce1b18267c82f5024c491729a5857c4bb7f0df4c99ac0362bd7f9cd1327
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 9beb0010a496ed24db7195fc9c50e0d36fff7e0d7096e8da2baf2652bf3f6422
    definition: 5c564235eb0d8086a50190e0eede647b7cfa386807b58b52acd1806bcc40c576
    sections: 717bd5f96bc4647744b30400aa24f02355fafeaedd1d18e94f43cb97a3167567
  element:hierarchical-elements:
    identity: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: e5db0a0edb17504e5d7672d4ee11d8c92121002eff63560bc2f5c139188be413
    definition: 3ddfcb7b91ec270a3d8751d793f8cee9f8a451606ef3aaa4940733720201ae48
    sections: 1c9afa045768bb83967785982779eb79fd90b33874289206cb5ca4fc26b4d4e9
  element:implementation-first-path:
    identity: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 5b5fee6214f25bdc6919dab48ff3bb2edf0eecf2c7c45256d72980770d68eb75
    definition: de177f70080b652ef13bf4d792ab80214b7a3e8e1ddf56fbcaf38e925f1975f3
    sections: 0290652840618ed377640ed2e91af64696e6b9ba5bde39bf6d43ee3839ca962d
  element:instruction-loader:
    identity: e8ef7763659d2ad1103f8f13214a3827382deda7c42b2e32c067f3f3af3f581f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: bef08875f2d5b572b5b77908d63b0e0b63fcb08e3da33f88fd474c88221dc32e
    definition: 54ec37569eccbf38e3959cd00e3080618f98bc4a4f61cd50613f9c9286966af9
    sections: 0d8ba8302b765f658e3c942f2468d5ba10895a588ffa0d00d560053efbd0389f
  element:mechanism-expression-authoring:
    identity: b93127e33add47fc0994f0bc428b8ba90b70347bc192054838a815343ff1f035
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: 81842e479140a9ec42c99f6e6b953da2b0bf0bf41eef31597506009511f30f29
    definition: f32942624448484f6e0171d869d7c19977a687592e70bd02345ca91bfdc293f9
    sections: 593e8dd0b2e5cabe9e9d7a2b7090792944dcaabdcbd422cb1e33efec072f5383
  element:metamodel:
    identity: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 1e7f0570a1c76d18977e022d8ff4d689eb27c9974ac9d270d039c689abce150b
    definition: 6cbea66c4488bf956bbe55cd7773b1ae30dee2b5988d068da463d7b49e708d16
    sections: d4e8cf9433ed797179da49560727ac5d467973bc45a2d4a26f3ef53ab1e2b4f4
  element:optimization:
    identity: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 7822a13c86af94a328998e5d55ea508af0d6f87e7c337d8ebbac02fa9d952f9e
    definition: c8b96999a30f9b097a132c169abaabab837f88310216e2405e9389ed8b9350fc
    sections: 402798de3ee1c7e85acba07840e20699bbc7a36fe070b54feb26229d04db8fed
  element:optimization-execution:
    identity: b61746a667cd2a7d2e6876da6e7cde79f6ba6a78873e4774a33c833b0d1c1a20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: c630d9512aaa63817bb8c75191c8a06c9873cc897166836c52a8143b3d8c60c1
    definition: a42ecec73295d1579501f6d33a44f80150c70e794da409c61ecbb35728c03ea8
    sections: a61f3d6e785cbf9d78e78cb6a229ce5423abc6faafad86918eb19eead900703f
  element:optimizer-findings:
    identity: 7f4c82aa510eba4735afc393ee7efead54a4788349d323f3921d5e6cc00bbdc7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 359ef1e5427700070bedcc2588cded3f517f968fa0f0d5cb1584b33df4873f2b
    definition: 2a5b39129428499b926ffca2c300bf8c4c161a604c3ec808a139dc26d81176f3
    sections: 2746f28ee234d631796048f56b7fa74ee044cf3032d62e860f8a84934febcfe6
  element:optimizer-protocol:
    identity: 80b7f64bd3a88746456715ae8fafd8c570e72564d196e9feaa0b11027748cd9a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 85e3e20442ca2f809f9f0ffa1b9775470cac2f563afa0b833dbbd58fc14c7147
    definition: fa2f8eb49a4c2087942d53f1a3e167ba97d40eb5cd06cd2a6f803ff2bb2fdb7f
    sections: f8e14ff470d411748f4f25a091d1bbac1d1280bdefe765b8c953f8f721016e55
  element:optimizer-smells:
    identity: e16250db14760d53dba894fa70e9624dfbb833a66a57c9b6cc5763e765199b7a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 9a448a779d102293f3c36ac659fa999c8fc05ece5aee288cb5a20a93a0fa5172
    definition: 1bce3b1da560f368d6404334310248c89e64a4c43b74cef9a5f311a3b3d124a4
    sections: 3bebb6d4aa97e3cbe534f6b1df62c186bd6280a072ad765ef852bb1afe7f5ee0
  element:post-propose-validation:
    identity: bc06a1d2bb8565fd989e0e7dd6bf2e82812d50264ead707f276c89143a71153c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 28648d23325cd9c9917c6d262b939e51f3e67ce37ab3707fb72c12877efa1a3b
    definition: dbe1dbc13ff41438bd6861a2a862d52719613e3a4f6c621a3758f1edb2d70617
    sections: 70347b714842d5199c6c50c031b07ca4569818cc41c3bddfebff1bdc1c102b24
  element:project-build-role:
    identity: a83cf71f743b26e362a1750f00d5e09a6d395070f34b9700dc0e3eecfa4cb423
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 210a9ee9fd800181be408285acbed8791006e5edc9139b2b4443b7a06473e997
    definition: a69f1f7fa8a863922ae87352c2d2135e3acff4c7c41dd352979fef8f2e94e82a
    sections: 5a4138083e43e759bcb28e8c2ba7b8357d94a84e31ffe70928db43f0c7cb78b5
  element:project.root:
    identity: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    kind: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    parent: 74234e98afe7498fb5daf1f36ac2d78acc339464f950703b8c019892f982b90b
    title: 3d275a760b7854fcfa8506d12261693b8490cec12e3e38d155781db83888e7de
    definition: 0cf6ee9e76a10df62518af09db9330ca6c839c15b31b076683851940773aea3f
    sections: b276443a09a9672aee36686d50307266046fd2174d09967882d379374cf20dc9
  element:proposal-document:
    identity: eee93097cb25d87c8f39236f2e439064a1b0cbaa3223b40e1b6bf0e7476a50f3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 00c063f76f0bddf495f4301c3bf53e9825ce8a6378b7ca65f34ade1ecb3da71d
    definition: 54c3ec5c9c3722cbe9dfad983d6a7afe5d767d6aae0a8bbbe83f97a2cb14d195
    sections: 27eb901366e85753659d7e1065265126b7f7f750f5aff4bdd1ca703b47c15a4d
  element:propose-role:
    identity: bdfb15a27b19f22203d2a994e42dc552c0b96a5a12092bcc7fa7f29f9569b285
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 370d07974fbc0308f49734f29e2754c8baea9e3fab81cc4caf4c4d5009d41371
    definition: 12251a5884646d363bd7ae2ab5abc9b5dcf84543b91e7d554b302ab2369d7288
    sections: 8d2550b96a6399c525ac20ebdfa462ff052f82a20aec3d001fb2d72ca454c2a5
  element:propose-workflow:
    identity: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    title: e88408199703a497abfd691c279a7338245375440a416880ab31838d322f4c5b
    definition: 8df984a790565e8f6dc98987c077a0ec639f8f5e38930cc0bc9ca7401ad27dee
    sections: 32a04b0b29ca240d79e238c65cb7a092249b03eb6516263587a24c6076ec864d
  element:quality-execution-model:
    identity: 337ad23304834e246da6a6a82b51a160fd43918b8007df69a26a181df27180f0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: e12cdabd86213052a488f125050ecbc8fb8bd600ddc4066b333a8e06428e9fa1
    definition: 0852278dbab175459d854653650c4d19d51176fa5d9ac17a7f92e83745e68b3f
    sections: d8fcf9d2404e4477826c5bb11474c58d1a11356c3a81efbb25012ac29334475d
  element:quality-orchestration:
    identity: 5189a47ae101effef39301bc8f25880c726b7cd0f9771d3af27bf77101590d51
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: eba95ec2f43d9e0374ff0c7f358a2dbef653835567b3f162ec388df4701139cd
    definition: 1453e5aca49b1db0fbd0dbcb7e53c027297bb792b29e61bac85c7123856fc7e3
    sections: 062043583290717acc289f58426d22729f1a4559c6ee85a4af970da98629f223
  element:recovery-protocol:
    identity: 314d6a2218afe0bae40aa0de7e1500c09b7b62cbdbd794502ba8c0a7b75906a9
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 5cf0717ee17672fff4ca81bc8f62f767b6f93e9e860b2bcb022a6ec2aece93c1
    definition: 38679204d4b2e5e7142705d5468c20e6e9952b6f12dca08b61d8c93e840ff7e1
    sections: ddb02877ece5ce98bb615fd7662cfe25135fb2a6c7e2c97547c1e8398615b931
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
    definition: c1a12a6a93cc6bee6620e70353b1f1853e7eadf709b22c012bb92db9a4aa08e9
    sections: 4c252774eb451ba2ef4aef564e255abfb410706cc4dfe1c8c0d2e44aefe923a5
  element:reviewer-protocol:
    identity: 11d94b3f45bddd6c8edb39971e51c4d7e9aa2ee5f512816d1f30b60cdb32544e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    title: 2ba1190a120287733ff42ecc9dc5b276eec0f559394c08c4a8d15a00225a420d
    definition: db89ed667c87bfce50f1ddc1b7a260e233e569d05ec0c6f4e843a3aa5cb5301b
    sections: efbbf57be7b6de1edc7071b7a064eaf430122e46bf0b774b90f5a7b48942fa76
  element:section:
    identity: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    title: dba6a7b56cf7083fa449cf5ebf367dc47556f7fc8e450685383e031fe19c3c26
    definition: 436f73b5ef83035469d0ce29b8a2b484733ef93322112c8c691dc1e7df17d502
    sections: efca2ad0cb08bc5142019d19075c0c8885e562ee14a2a9bd989699f60af84d38
  element:semantic-delta-entry:
    identity: 9f4aba02561b618b97c3ebe9026736a1e8f022e04a9a728a5d0fbf6cb486c840
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    title: d88ab7e14968b638a122375f37457616dc061e762c920b40454315236ca2466a
    definition: e604afbd5de60a102d9f898acec5d87ffc3b86fa57fddb430f811b6ad0abd8ed
    sections: 805358e9c974827b0bc65fb50152f94cff47b1fe8496e611da107beed4bc4012
  element:semantic-validation:
    identity: 0f92578bf8c1a00a99b9e39d2418831cb7faf3cb2c2a0c95cd5a555e8965289f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 0abdf819752fc80d8ad8fbdc0ecbf19d4a5430c8add6ddffd6d7ae5ee7ca6529
    definition: 16b949ad3b9eced5daf7b7b5cdd042a6fedaf7d6614a1bf8a68de92fb34a1e63
    sections: 31507fefb95e57bd0d056034ea963b4ec6d1920b9a0f239293a2578b283ad929
  element:snack:
    identity: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    title: 89bdc73ad29e6901b6576207b8831bc6f9ca9fcbb318de62fae7054625fed79e
    definition: 250e962bfd3406b94d530524a79d3831f2a5da2c9488ef1e5bfb5b6484e9136c
    sections: 3b640f3a2a35c078a07379ac97de25a02cf89f4cf4e60339a1736bd8a2b8656c
  element:snack-role:
    identity: 02a3f94a6bac58e2d2e436165b903792f53d1dc71217084be8350fe538ee31f1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: b04071cbe1c1b533e80347c25012742aced6a7f282d42b847d1ee9e37d10affc
    definition: 640b93048591ac345e043e2fad252fcef7cc6915c67c9b503e793b224fd0d66e
    sections: 73c126af51a159708ede6f390a5dfedf5f0cf72f5c1d3b48627751f6c80d2d94
  element:snack-workflow:
    identity: 301e19f2187381838253cefad8dd02ca81fa0f8e1ffcdc215c6e8fcb3314bd1f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    title: f777e78628762f79b25cacf21e612731a495f965d0dee14c44e9f4fc1b71ac2a
    definition: 89f6beee31a7a91a32e562ac118f2d0793d42f462e164476f958e73b55669778
    sections: d6c016f04457f54616ecb24d9ceb6e3b610066d92095c326ef97eefeebb4e3ab
  element:task-decomposition:
    identity: af4c7845e2e0d4c272b6e05635b813b3684cc24103fd58d5377edb88126b9c3a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 61014f38edb0fb219c2901ef3c87b296c17d760fdf4b94c182d14294f2bd1815
    definition: 365d817c942e6b857b062a73a91828ca2c349f45ff9ff914a0798091e66c1f3e
    sections: a8123fd0453b90dab96f8e317d608f5fe66e3802027c83d55ec034edb9ebe08b
  element:tasks-document:
    identity: 9a2bd4973f992690db946a2667ab6fd548b8fe710170f4e071461cfe61eb52ec
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 624b598f19ddf234489891174b73af316b76e198ed8b9ef9fc3d25881ec85cd1
    definition: ec442466ab57d573fcd70a8761348fad24a6bcfdf39a24783fd9576ecbcf9a83
    sections: d7fc08d8bdcaec6676b80e655d58a24e7237013245a488c24e9fb840946cfeb7
  element:tool-paths:
    identity: dd81b99e2b85f789ad68f6e07ac514c19a050a01c239d9657c00040f7ff97ce8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 3472c2450b6f7b0240eba0573e473f13f8970dd20a68ad1857dad069502f0600
    definition: cdc409faf9f6ae74d07a1f543a15ff4f6638c21502ad74672c7e0695477fe4c6
    sections: eac3f9b4b27f6e211a29aa330e680395a17d006a2befb8ba4ab47efdd7461b40
  element:user:
    identity: 3190d261d186aeead3a8deec202737c7775af5c8d455a9e5ba958c48b5fd3f59
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 3ff564cde918a018d17ffe15357b04fcfd8ae7d238e011ea841b43535546a20f
    definition: ede867d61480df716a2ce23b1ad8042dc9d44c7092d726bce628f49840872c13
    sections: 24ab519c4c94700ebcee9148890e9002c1f048dc3372207869c52ee6710de9dd
  "relationship:apply\0consumes\0change-plan": {}
  "relationship:apply\0precedes\0review": {}
  "relationship:apply-role\0responsible-for\0apply": {}
  "relationship:change-formation\0produces\0change": {}
  "relationship:change-plan\0constrains\0apply": {}
  "relationship:metamodel\0constrains\0hierarchical-elements": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:optimization\0consumes\0change": {}
  "relationship:review\0consumes\0change": {}
  "relationship:review\0precedes\0optimization": {}
  "relationship:snack\0precedes\0quality": {}
  "relationship:snack-role\0responsible-for\0snack": {}
-->
