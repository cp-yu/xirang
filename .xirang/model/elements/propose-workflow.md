---
entity: element-declaration
identity: propose-workflow
kind: element
parent: propose
title: Propose Workflow
definition: Propose Workflow 定义创建与修订 Change 的指导入口、语义准备、影响分析、制品编写与收尾。它依据决策和实际影响选择相应的探索、修订与审阅方式。
---

## Specification

### Section: Propose 创建完整 change 制品

系统 SHALL 提供 propose workflow，在不实施代码的前提下创建或更新 change，并生成 `proposal.md`、delta Contracts、`design.md`、适用的 `tasks.md` 与架构变化所需的结构目标制品。Workflow SHALL 在 semantic readiness 通过或用户明确 override 后才创建新 change，并 SHALL 将 graph 与 contract impacts 解释为同一 Semantic Model 的 module scopes。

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
  - SHALL 原地更新，保持其形成路径与任务制品的适用性
  - SHALL 合并现有 artifacts、当前输入、Design Summary、formal model 与 implementation evidence 判断 readiness

- **Workflow stage 边界**

  - 生成 propose skill
  - 声明 PROPOSE 只写目标 Change 制品，禁止修改 implementation 或正式模型
  - 允许通过 CLI 维护共享设计记录，pending 可主动维护，accepted、excluded 及确认内容的实质修改须用户允许；允许将适用记录绑定到所选 Change 。除此之外不得任意写入 Change 目录外文件，不将记录权限视为正式实现权限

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
  - change directory 与适用的 planning artifact set SHALL 完整创建

### Section: Propose smart routing

Propose SHALL 优先复用 conversation 中已确认的 `Design Summary`，忠实文档化已确认设计。它 MAY 依据已确认意图和建模规则完成局部模型组织，并在既定范围内自主处理细枝末节、组织案例和目标及修正表达或推导错误，不得自主大量扩写实质设计；新发现的待决事项 SHALL 按共享决策分级处理，属于用户裁决的重大决策点先说明选项与推荐，再一次一问等待用户确认。读法和后果明确时就地请用户裁决。若需要设计探索，发起处读取 `.xirang/references/explore/return.md`，问题解决后恢复 Propose。披露不能代替确认。没有有效 Summary 时 SHALL 通过项目证据与针对性提问建立对问题、期望结果、约束、影响范围、方案和验证方式的理解，不把用户给出的路线视为完整意图；解决影响目标且需要用户裁决的缺口及未决 Source decisions 后判断 semantic readiness，不得使用输入长度或技术关键词评分。Readiness 与 override 结果 SHALL 只存在于对话状态，不得写入 artifacts。

Propose SHALL 复用已确认决定及仍适用的证据，在推荐方案或认定方案就绪前，独立判断方案是否可行、能否在约束下达成预期结果。SHALL 主动获取缺失证据并检查其可靠性与适用性，不限定证据来源，并向用户表达自己的判断和关键理由。

在 Documentation and gap handling 的证据判断之后、决定影响面与编写目标前，Propose SHALL 对照当前意图检查受影响的旧语义和实现。对可能妨碍目标的既有约束，即使没有字面冲突也调查引入目的、现有必要性及保留或调整的后果。依 common 的 Decisions 分流，直接修订确认依据已决定的偏差并披露；原承诺与当前方向之间尚有实质选择时交用户裁决。

- **复用 Design Summary**
  - conversation 包含已确认的 Design Summary
  - Propose 说明正在复用，向 proposal、Delta、design 与适用的 tasks 分发确认内容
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
  - 问题、期望结果、约束、影响范围、方案与验证方式均明确且不存在影响 Source 的未决决策
  - Propose 说明就绪并继续，不因涉及多个 subsystem 就强制返回 Explore

- **测试安排分发**
  - 已确认测试策略含过时测试原因或一次性验证
  - 过时原因写入 design；tasks 只记录对应目标与要验证的结果，包括删除后的缺失结果，不预定测试文件、动作或一次性命令
  - Apply 在实施时判断具体测试更新、删除与一次性验证，不制造多余持久测试

- **Routing decision 不污染 artifacts**
  - Propose 报告 readiness、缺失项或 override
  - 这些运行过程信息 SHALL 只保留在对话，不写入 Change 制品

- **已有充分上下文**：复用已明确内容，继续成文，不为完成流程重复提问。

可按已确认意图与框架规则完成的局部组织 SHALL NOT 作为独立的就绪阻塞；真正待裁决的承诺、范围或重大方案选择仍阻塞相关写入，显式 override 不提供缺失决策。

### Section: Proposal 分离 behavior 与 architecture source impact

Proposal SHALL 保留 canonical `## Source Impact` 兼容结构，并分别声明 behavior source scope 与 architecture source scope。两部分 SHALL 明确属于同一个 Semantic Model；Element 的 Contract 由该 Element 的稳定 identity 定位（Section 全局寻址为 `<element identity>#<Section name>`），不存在独立 Spec ID 或 Contract 绑定 registry。

- **Contract scope 使用 Element identity**

  - Element Contract behavior 或 guarantee 变化
  - Behavior Source SHALL 使用受影响 Element 的稳定 identity
  - change-local delta SHALL 只为这些 Elements 在 change `elements/` 分区创建或修改对应单元

- **Graph scope 使用 elementId**

  - Metamodel、element、containment、definition、relationship 或 view 变化
  - Architecture Source SHALL 使用稳定 identity 或明确的新 element identity
  - exact graph operations SHALL 定义在四分区 Semantic Delta 中

- **Source module 不变化**

  - 某 module scope 确认不变
  - 对应 section SHALL 写 `None`
  - unresolved impact MUST NOT 表示为 `None`

- **Proposal 分离 source impact**

  - Agent 获取 proposal definition
  - Behavior Source SHALL 使用 Element 稳定 identity
  - Architecture Source SHALL 使用 stable element identities

- **Optional contract 缺失不创建 Spec**

  - optional element 没有 Contract
  - propose MUST NOT 仅凭该状态创建 Contract 单元
  - required element 缺失 contract SHALL 作为 source completeness gap 处理

### Section: Propose 在架构 delta 前 reconcile architecture scope

Contracts 与 `design.md` 完成后，propose SHALL 重新读取 proposal graph scope、design decisions、formal Semantic Model 与 implementation evidence，再生成结构目标。Workflow SHALL 在完整 Target Semantic Model 上联合检查 Element Declarations、Relationships 与 Element Contracts。

- **Design 改变 graph scope**

  - 已确认决定或允许自主完成的局部模型组织使结构影响及相关 Contract 归属与 proposal 初稿不同；写入 design 本身不构成确认
  - SHALL 更新 proposal 中受影响的源范围，并同步调和 Delta 与 Plan
  - exact target graph SHALL 写入 Semantic Delta

- **Contract 建立或取消联系**

  - 新增或修改的 Contract 建立或取消与另一 Element 的联系
  - SHALL 在 Architecture Source 声明相关 identity，并在 `relationships/` 写入对应 ADDED 或 REMOVED Relationship
  - 推出的 Relationship 作为 Propose 自行补充的内容在审阅时披露

- **无 graph change**

  - Declaration、Relationship、Kind 与 View 均无变化，包括新增或修改的 Contract 没有建立或取消联系
  - Architecture Source 为 `None`
  - SHALL 省略结构目标

- **指导生成 Semantic Delta**

  - change 影响 Architecture semantics
  - skill SHALL 指导在对应分区创建顶层 ADDED、MODIFIED、REMOVED sections
  - SHALL 要求 MODIFIED entity 使用完整 target payload

- **Binding 指向同一 delta 新 element**

  - Contract 的宿主 Element 只存在于同一 delta 中新增
  - propose SHALL 在 Target Semantic Model 上联合验证
  - MUST NOT 将其误报为 formal model missing element

- **Graph no-op**

  - Architecture Source 为 None
  - SHALL 省略 `metamodel/`、`relationships/` 与 `views/` delta 单元
  - SHALL NOT 创建空 model 单元

### Section: Propose 状态输出保持收敛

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

### Section: 仅在 Propose 形成结构目标时应用拆分指导

Propose Workflow SHALL 仅在形成或重组 hierarchy 时读取 normalized decomposition 指向的完整方法，并在框架约束内组织结构；已经确认的记录或 Summary 结构决定 SHALL 复用，不静默重做。局部组织与实质选择的处理 SHALL 使用本阶段的统一决策规则，不因记录部分确认、答案不唯一或 BF 逐层推进自动暂停。

- **记录只确认部分结构**：保留已确认字段，对其余部分依据当前模型、意图和配置方法继续组织；需要改变确认决定或作出实质选择时，先请求用户裁决。
- **Contract-only**：没有 hierarchy 形成或重组需求时，不加载分解方法，不因存在默认方法制造结构变化。
- **指导不可读**：停止相关结构形成，不替换为另一个方法或从实现目录猜测目标。
- **方法存在语义疑点**：按本阶段决策规则取证和判断；需要用户裁决时等待，不能以方法内的笼统逐层确认要求替代该判断。

### Section: Propose 按 TDD 闭环划分 Tasks

Propose 生成 `tasks.md` 时 SHALL 按用户能审阅的目标行为而非代码文件、组件或规范条目数量组织任务。编写目标前，Propose SHALL 从本 Change Semantic Delta 确定每个需要实现的 Section 由哪个目标交付；每个未跳过目标 SHALL 引用它交付的 Contract Section（可为多条），并按 Tasks Document 的定位写一条 Verify，而不复制完整规范或提前选择测试边界、动作、文件与命令。相关提示词、受管生成面及实现由 Apply 在同一目标下形成可验证闭环。Propose SHALL 对照已确认来源和目标 Contract 检查当前交付目标的 Section 归属与 Verify 的一致性，不能仅核对引用存在；缺少目标行为时先修正 Contract。只有用户指定的实施次序 SHALL 排列为任务先后并在 design 或 proposal 至少一处说明；普通技术依赖由 Apply 在现场判断。

修订时按 Tasks Document 核对任务布局、细化和取消决定。跳过项保留历史依据，复核其对当前承诺的实际影响。`implementation-first` 没有 Goals 时，直接核对实际改进及已有修正，不起草普通目标。

- **跨组件目标**
  - 多个实现面交付同一行为
  - Propose SHALL 作为同一目标与验证方向呈现，不按文件类型拆分

- **用户指定先后次序**
  - 用户要求 A 完成后才能推进 B
  - tasks SHALL 把 A 放在 B 前，design 或 proposal 至少一处说明依据；业务时序或数据状态约束 SHALL 由 Delta Contract 表达

- **就绪复核**
  - 目标语义已确定，Propose 准备交付包含 Goals 的 Change
  - SHALL 检查每个待实现目标有可理解的任务与验证方向，未规定普通任务必须预先达成独立 GREEN 或列出全部实际依赖

### Section: Propose 使用制品定义先行写作

每个 artifact 写入前，workflow SHALL 读取 resolved definition，按 content boundaries 路由语义，再执行 artifact instruction 与 template。Delta Contracts SHALL 只包含 target-state 的 Sections 与 Acceptance Cases；Acceptance Case SHALL 描述特定条件下的可观察行为，SHALL NOT 规定实现结构、文档排版、说明性措辞、标题顺序或测试拆分，除非该精确表示本身就是可观察契约；完成 artifacts 后 SHALL 使用统一 change compiler 审阅 effective changes。

- **Acceptance Case operations 通过 diff 审阅**

  - Agent 已完成 delta Contracts、design、结构目标与 combined validation
  - SHALL 通过 validate --change <name> --preview 显式请求并审阅 concise preview
  - 非预期 operation SHALL 阻塞 ready-for-apply 并要求修正 source

- **Sections 按 Behavior Source 生成**

  - propose 创建 change-local Contracts
  - SHALL 只消费 proposal Behavior Source 中的 Element identities
  - SHALL 读取 Formal Contract 的 exact Section titles 后 author delta

- **Specs boundary 不重复定义**

  - workflow 生成 Contracts
  - SHALL 按需读取共享制品 reference 中的 resolved definition 与 Element-owned Contract delta authoring 指导
  - SHALL NOT 在 workflow template 维护竞争的 behavior boundary

- **Acceptance Case 写行为而非排版**

  - Propose 编写或修改 Acceptance Case
  - Acceptance Case SHALL 描述条件与可观察结果
  - SHALL NOT 把生成文档标题、段落顺序或完整例句当作行为，除非该精确 token 本身是对外协议

### Section: 按复杂度组织交互审阅

创建或复杂修订时，工作流 SHALL 在影响目标的决定已明确后完成适用的完整起草、一致性检查和校验，再集中审阅。用户要求交互时按机制或相关组呈现实际草稿、目标及验证方向，收取反馈后继续，分段讨论仍须完成整单收尾。需要裁决时不猜测。已授权继续实施时披露补充、依据、警告与影响后即交回 Apply，不要求另行接受整单。记录在此期间保持活动。

已有 Change 从 Flow 入口读取 `.xirang/references/propose/revision.md`。目标及后果明确时直接修订，并复核受影响的 Contract、验收、决定、目标与验证方向。普通修订执行 `xirang validate --change "<name>" --json`。发现关联影响或未解依赖时扩大复核。复杂修订走完整适用流程，不按文件、Element 或 Section 数量分流。

起草指导 SHALL 在征求反馈前检查跨机制风险。审阅中指出保证失守对用户的实际后果，包括已知各组的交互；新发现或实质变化的风险在后续反馈或就绪前提出。设计保留关键路径及验证、实际风险及其应对。多步骤的允许状态、可观察结果和必须拒绝的状态写入 Contract，不另建保证清单。
