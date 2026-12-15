---
entity: element-declaration
identity: snack-workflow
kind: element
parent: snack
title: Snack Workflow
definition: Snack Workflow 是实现先行的 Change 调和协议。它规定如何选择 Change、识别证据与影响、维护形成信息和适用制品、自检并交接用户选择。后续独立审查与归档各自遵循相应流程。
---

## Specification

### Section: Snack 条件式 reconcile artifacts

Snack SHALL 默认创建新的 Change，并 SHALL 仅在用户明确要求修改当前或已有 Change 时更新已有 Change。Snack SHALL 将 `proposal.md`、`design.md`、delta Contracts 与 Semantic Delta 分类为 missing、stale、inconsistent 或 current，仅修改 missing、stale 或 inconsistent 内容。

- **默认创建新 Change**

  - 用户调用 Snack 且未明确要求修改当前或已有 Change
  - Snack SHALL 从 implementation evidence 拟定新的 kebab-case Change ID
  - SHALL 使用 `xirang list` 确认该 ID 未被占用
  - SHALL 执行 `xirang new change "<name>"`
  - SHALL 只创建 evidence 需要的 artifacts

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

### Section: Snack 收集多源代码证据

Snack SHALL 将 conversation context、working-tree diff、staged diff、HEAD diff 与用户指定 commit/range 组成 evidence union。`git diff` MUST NOT 被视为唯一 evidence。

- **自然语言 range**

  - 用户用自然语言指定 commit、branch 或 range
  - snack SHALL 将其解析为 evidence selector
  - SHALL NOT 将其当作 CLI flag

### Section: Snack 定位当前架构上下文

Snack SHALL 使用 Formal Semantic Model 的 Project Root、stable elements、abstraction/refinement hierarchy、Element Contracts 与 semantic relationships 定位 context。CodeGraph 或 `rg`/`read` 仅提供 current implementation evidence。

- **Mechanical evidence 不创建 semantic facts**

  - code 出现 file、symbol、export、import 或 call change
  - SHALL 作为 implementation evidence
  - MUST NOT 直接创建 element、containment 或 relationship

- **不确定 mapping**

  - code 无法唯一映射到 stable elementId 或 Contract owner
  - SHALL 标记 `[REVIEW NEEDED]`
  - MUST NOT 按文件名或固定层级 pattern 猜测

### Section: Snack 独立判断 Behavior Source impact

Snack SHALL 独立判断 Element Contract impact。Element 的 Contract 由该 Element 的稳定 identity 定位（Contract 正文承载于宿主 Element 的 `elements/` 单元，一个 Element 至多一个 Contract）；optional element 没有 Contract 不构成 coverage gap。

- **新 contract module**

  - target element 的 contract 需要独立新 Contract
  - SHALL 在 change `elements/` 分区为该 Element 创建或更新 delta 单元
  - SHALL 使用该 Element 的稳定 identity 定位宿主单元

- **Behavior-preserving refactor**

  - code 只重构 implementation 且 Element Contract 不变
  - SHALL NOT 创建 delta Contract
  - later verification SHALL 对照该 formal Contract Section 给出可观察验证方向

- **Required contract 缺失**

  - Metamodel 要求 contract 且宿主 Element 没有 Contract
  - SHALL 报 source completeness gap
  - MUST NOT 在 owner 未确认时自动创建 Contract 单元

### Section: Snack 独立判断 Architecture Source impact

Snack SHALL 仅在 Metamodel、Project Root、element identity/definition、containment、semantic relationship 或 view 发生 durable change 时声明 graph scope。Implementation-only movement MUST NOT 单独产生 graph operations。新增或修改的 Contract 建立或取消与另一 Element 的联系时，SHALL 将其作为 semantic relationship 的 durable change 声明并写入对应 Relationship。

- **Durable graph change**

  - evidence 与 authorized decision 证明 graph fact 改变
  - proposal SHALL 声明 affected elementIds
  - Semantic Delta SHALL 定义 exact graph reconciliation

- **Graph 不变**

  - graph facts 保持不变
  - Architecture Source SHALL 为 `None`
  - SHALL 省略 graph delta

- **未解决 impact**

  - graph impact 无法确定
  - SHALL 停止写入并询问 focused question
  - MUST NOT 以 no-op 隐藏 uncertainty

### Section: Snack 使用 Source Impact reconcile Proposal

Snack SHALL 按需读取共享 proposal 制品定义与指导，并使用 canonical `## Source Impact` 独立记录 Behavior Source 与 Architecture Source。Behavior Source 使用 Element 稳定 identity（全局寻址 `<element identity>#<Section name>`），与 graph 使用的 identity 属于同一 identity 空间。

- **Current proposal 保持不变**

  - proposal 已与 evidence 和 source impact 一致
  - snack SHALL 不修改该 artifact

- **Behavior Source 驱动 Specs**

  - snack reconcile proposal
  - New/Modified Contracts SHALL 使用宿主 Element 的稳定 identity 声明
  - 同一列表 SHALL 驱动后续 delta Contracts
  - MUST NOT 使用 Xirang capability ID 作为 Contract 目录名

### Section: Snack 始终生成 reconciliation result

Snack SHALL 始终报告一个 Semantic Model reconciliation result：有 graph change 时生成 real Semantic Delta，只有 contract changes 时省略 graph delta，未解决 decision 时停止。

- **Contract-only reconciliation**

  - Architecture Source 为 `None` 且 elements/ 单元中的 Element Contracts 改变
  - SHALL 只 reconcile proposal、design 与 Contracts
  - SHALL NOT 创建 canonical no-op graph 单元

- **Real graph delta**

  - Architecture Source 声明 graph change
  - SHALL 基于 formal model、authorized design、Contracts 与 code evidence 生成最小 graph operations

### Section: Snack 不生成 tasks

由 Snack 形成的 Change SHALL 在 Change 目录的 `.xirang.yaml` 中标明 `formation: implementation-first`。Snack 维护这一字段，保留已有无关字段。仅调和已有的意图先行 Change 时保持其原形成方式。标记已正确时不改写。元数据无法可靠读取或与已知形成方式冲突时，保留原件，查明并解决差异后再写。Snack 不生成 `tasks.md`；再次调和时保留已存在的任务及处置。

### Section: Snack 执行一次自检

Snack SHALL 运行 `xirang validate --change "<name>" --preview` 校验整个 Change。依据实现证据与用户决定判断警告的实际影响。确需修正且属于本职责的问题按制品指导修复一轮、复检一次。保留已有任务及处置；超出职责的问题报告给责任方，不为消除警告生成或修改任务。

无 ERROR 时对照实现证据和已授权意图审阅最终生效差异。若出现依据不支持的操作，修正相应的提案、设计或差量来源，不编辑只读预览。汇总实际 Contract 与结构操作，说明最终校验结果、代码推导和未解决问题。影响目标的决定未解决或校验仍有错误时，报告缺口，不把调和当作已经完成。

### Section: 仅对已授权结构 reconciliation 应用拆分指导

Snack Workflow SHALL 仅当 conversation context、Formal Semantic Model 与 implementation evidence 共同证明本次已发生实现需要新增或重组 durable hierarchy 时消费 normalized `decomposition`。拆分指导 SHALL 帮助形成目标结构，SHALL NOT 将文件、symbol、import 或 call 变化直接提升为 Element 或 containment。

- **已发生实现包含结构变化**

  - 授权证据明确要求新增 Element 或改变 hierarchy
  - Snack 使用配置的方法或调用配置的 skill 形成目标 sibling set
  - 仍以 Formal Semantic Model 与用户意图确定 stable identity 和边界

- **实现移动但结构语义不变**

  - code 只发生文件移动、重命名、import 或调用重排且 durable graph facts 不变
  - Snack 不调用 decomposition skill
  - Architecture Source 保持 `None`

- **拆分结果无法由证据授权**

  - 方法或 skill 建议的结构超出已发生实现和用户授权
  - Snack 不写入该结构
  - 标记需要用户确认而不借机重排 Formal 模型

- **custom skill 不可用**

  - 已确认需要结构 reconciliation 但配置的 skill 找不到或调用失败
  - Snack fail closed 并报告逻辑名称
  - 不生成猜测性的 hierarchy Delta

### Section: Snack 使用制品定义先行写作

每个 artifact 写入前，snack SHALL 读取 resolved `definition`，按内容归属判断，遵守 write policy，再执行 `instruction` 并填充 `template`。Projection、context、rules 与 reasoning MUST NOT 被复制进 artifact。

- **Design 保持 template**

  - snack reconcile `design.md`
  - SHALL 保持 Context、Goals / Non-Goals、Decisions、Risks / Trade-offs
  - inferred content SHALL 标记 `[INFERRED FROM CODE]`

### Section: 已有实现的交接

调和完成后，Snack SHALL 询问是否跳过独立 Review 通过 `xirang-archive-change` 直接交付。用户明确选择此项即已要求跳过并授权归档；交付前仍须核实其他需确认的情况。也可选择先经 `xirang-apply-change` 取得整体 Review，或继续开发后再调和。

先审查时，Snack SHALL 依据实际实现范围确定起点并交给 Apply。首次记录基线在实际实施检出选定后、转移提交之前完成。已有提交包含实现时，使用 `xirang quality baseline "<change-name>" --base <commit>` 指向实现开始前的提交。只有未提交实现时，沿用提交前的 HEAD。在尚未写隔离记录的 linked worktree 中还须传入 `--exchange-root <sourceRoot>`，以便 Exchange owner 写入原始项目根，而 identity 保留在实施检出的 Change 目录。另有待纳入的未提交工作时须经用户同意，保留选定起点并使用 `--include-dirty`。无法确定实现起点时先查证，必要时请用户裁决。

送审的提交须包含适用制品及实际实现。由 Snack 形成时还须包含实现先行标记。Review 从该提交识别形成方式，无正式 Goal 时由 Reviewer 从提案、设计与差量识别各项改进。需要持续跟踪的修正由 Apply 按任务规则处理。

### Section: Key Acceptance Cases

以下场景 SHALL 区分实际形成方式、授权和实施范围。

#### Acceptance Case: 创建与再次调和

新建 `demo` 后由 Snack 写入 `formation: implementation-first`，形成提案、设计与差量，不创建任务文件。再次受托调和时，保留已有的 `created`、`schema` 和仅含 R1 的任务文件。相同目录只有 `created`、`schema` 而没有形成标记时，查询不能仅凭没有任务文件认定实现先行。若用户明确要求用 Snack 调和一个原由 Propose 形成的 Change，不为它改写形成方式或已有 Goals。

#### Acceptance Case: 选择直接交付

用户在 Snack 结束时选择跳过独立审查并直接归档。Archive 按已获授权继续，报告按用户要求跳过。若已有待办修正，仍须列明并就待办取得确认。用户只选继续开发时，不开始归档或委派 Review。

#### Acceptance Case: 已提交实现再转移

A → B → C，B 和 C 已包含实现，另有用户确认纳入的未提交修改。用户选择先审查并使用 worktree。实际工作树在 C 上，转移提交 D 前以 `--base A` 和 `--include-dirty` 记录基线。D 含标记、制品与转移的实现。转移后写入的隔离记录尚未提交时不能送审；该记录随 E 提交后，审查覆盖 A 到 E 的累计结果，不从 C 或 D 开始，也不把基线绑定到源检出。

#### Acceptance Case: 实现尚未提交

当前分支的 HEAD 为 A，全部实现尚未提交。用户选择先审查并同意纳入这些改动，基线记录 A。提交实现与带标记的 Change 后，Review 可覆盖这些改进，无须补写 Goals。用户选择停止时保留现场，不委派。

#### Acceptance Case: 调和已有的跳过目标

已有意图先行 Change 的某 Section 只被已跳过的 G1 引用。Snack 核对实现证据与用户决定，保留 G1 的处置，不为消除警告改写 tasks。若另有职责内的差量格式错误，修复一轮并复检，说明实际预览和剩余问题；目标仍未确定时不宣称完成。
