## Context

已确认设计记录：`rule-provenance-and-migration-tracing.md`（已绑定本 Change）。逐处确认的英文措辞以该记录为准，下文按落点汇总，供 Apply 复用；Apply 可按实现调整措辞、补齐新发现的关联位置，改变已确认行为时需再次确认。

证据来自会话 `2026-12-08T06-00-59` 与归档 Change `2026-12-08-guidance-defaults-and-review-delegation` 的 `.quality.json`：

- 等待预算：Agent 只依据当前契约文本推荐“到时询问”；用户追问后，`git log -S` 很快定位到 `186485199`，原规则来自 CCG `analyze.md` 中 `TaskOutput` 单次最多阻塞 600000ms 的读取上限。`changeDir` 一例同样在用户提醒后才查到 worktree 来历。查找能力已具备，缺的是主动查证的触发。
- 8 处旧要求残留全部由 Reviewer 发现：目标 Contract 层 4 处（修正复审检查方法、等待预算验收案例、Pi Reviewer 调用说明、测试足够快门禁），实现层 5 处（`artifacts/design.md`、common 转发项目约束、`review.md` 禁止句、`test-quality.md`、测试措辞断言）。其中 5 处属于替换或删除而非迁移。案例 B 中 `agent-prompt-guidance` 在 Delta 中，残留却在未改动的 Section；`tdd-checkpoints`、`internal-subagent-generation` 整体不在 Delta。
- Relationships：2026-10 以来 45 个归档 Change 仅 2 个含 `relationships/`；本次涉及的 `quality-orchestration` 等没有任何 Relationship。原因是 `propose/drafting.md` 写明 “If Architecture Source is `None` … do not invent structural changes from Contract changes alone”，Explore 对 Contract-only 工作也不提关系。该句源自 LikeC4 时代的 “do not invent architecture operations from behavior changes alone”（经 `9b579c844`、`e7f651e15` 改写），当时架构是独立的 c4 制品，防的是架构范围未确认时编造架构操作；统一模型后，由已确认 Contract 推出的关系不属于编造。

## Goals / Non-Goals

**Goals:**
- 判断现有内容去留依赖其来历时，Agent 先查引入理由及其是否仍成立；提问时说明所涉约束为何被引入。
- 迁移、收归、替换或删除要求时，模型层与实现层都查清旧要求是否仍在别处生效。
- Relationships 随 Contract 维护；变更触及处的过时内容局部维护。

**Non-Goals:**
- 不新增查找来历的 CLI：来源链形态多变（模型直接修改、OpenSpec 时代历史、仓库外来源），由 Agent 自行判断查找路径。指导生效后若 Agent 已主动查证却常在查找本身出错，再另开 Change。
- 不全量补齐现有 Relationships；本 Change 自身也不按新规则补齐所涉 Element 的缺失关系（新规则在实现后生效）。
- 不处理“仍有缺口时宣称已通过”的问题，待漏查修好后再观察。
- 不清理 Snack 中多处“代码移动、调用或导入不算结构变化”的重复表述。
- 不重构 `propose-workflow`、`snack-workflow` 的旧式平铺 SHALL 清单 Contract（用户在 Propose 中裁决，留待单独 Change）。

## Decisions

### D1 事实分级包含引入理由

`guidance/skills/common.md` Decisions：

- 第 1 类说明要素在 “why it arises,” 之后新增独立一项 “why any existing constraint it involves was introduced,”。
- 第 3 类改为：“3. Fact: project evidence or an experiment can establish what exists now. Investigate first. When a decision depends on why something was introduced, base your recommendation on evidence you can point to for the need at the time and how it met that need; check whether the reason still holds. If the evidence is insufficient, name the missing fact rather than recommend on that basis. Ask only if the decision remains unresolved.”

正面表述理由：当时有什么需要、该内容如何满足它、该理由今天是否仍成立。引入理由不限于 failure：引入理由也可能是支持场景、保持一致或控制成本。对象是任何已有内容；第 1 类只针对约束。不写固定查找步骤。

备选：在第 3 类之后另起一段“保留、调整或删除约束前追溯来源”——作为附加方法显得片面，且与原句重复，未采用。

### D2 三条模型维护规则并入 `model/authoring.md`

`model/authoring.md` 开头 “Model evolution” 段原有一句已是局部维护原则的弱化表述。在其后追加三条（Propose、Snack、Build、Explore 写 Declaration 或 Contract 前及 Apply 设计修订时都会读取）：

- “When a change moves, consolidates, replaces or removes a requirement, find the current Contracts that still state the old one, using Relationships and the available search tools, and revise them too.”
- “Add or remove a Relationship when a Contract the change adds or changes establishes or ends a link.”
- “Keep the model current where the change touches it: its Declarations, Contracts and Relationships may have become outdated or incomplete as the project evolved. Correct what confirmed intent determines and disclose it; bring the rest to the user to include now or defer.”

推出关系需要新增 Kind 时，由 common 决策分级第 1 类交用户裁决，不在此处另写。由 Contract 推出的关系与局部修正属于 Propose 自行补充，按 `drafting.md` 已有要求在审阅时披露。

备选：分别写入 `propose/drafting.md` 第 5 步与 `snack.md` 第 5、6 步并用共享片段生成——违反项目 context “每条完整规则只在负责的 skill 或 reference 中维护”与 `skill-generation`“多阶段共用内容保留为 reference”，用户裁决改为单处维护。

### D3 Propose 起草与收尾

- `drafting.md` 第 5 步结构影响整句替换为：“Determine structural impact against the established baseline across Declarations, Relationships, Kinds and Authored Views.”。删除的内容：refinement 已含于 Declaration 的层级位置；“complete target Definition”与第 8 步及 `artifacts/semantic-delta.md` 重复；call/import 一句与 Philosophy 第 4 条重复。
- `drafting.md` 第 8 步 Architecture Source 为 `None` 一条删除 “; do not invent structural changes from Contract changes alone”。
- `closing.md` 第 10 步第 3 条改为：“Check every target-state occurrence of revised decisions, including Contract text the Delta leaves unchanged, preserving accurate historical descriptions in the Plan.”。preserving 限定在 Plan，避免被理解为 Contract 可保留历史叙述；Contract 中遗留的历史叙述由 D2 的局部维护清理。

### D4 代码退役：触发条件与旧位置检查

- `apply/implementation.md` Retiring behavior 改为：“**Retiring behavior:** All or part of an existing responsibility no longer belongs where it is implemented now, so you need to decide what remains at the former location. Read `.xirang/references/implementation/code-retirement.md`.”。不列举移除、迁移、换新实现等类型（会漏拆分、收窄、合并）；删除“就地修复不触发”一句，新条件下就地修复从定义上不满足。
- Apply 的送审前保证自查也按同一条件读取 `code-retirement.md`；只有已提交实现需要检查、无需编辑时仍适用。此入口不复制检查步骤；送审结论以实际查到、决定该场景结果的加载或运行内容为依据，链路不完整时说明未查部分。
- `code-retirement.md` “Decide by responsibility and target semantics” 一节末尾新增：“The old requirement may still be stated at locations the diff does not show. Pick a case where the old and new requirement lead to different actions. For each role or component that acted under the old requirement or acts under the new one, follow its actual entry to everything it loads or runs, and align each location that still gives the old instruction. Verify that case, not only the new path.”。不用 “owner”：实现层的新旧承载方未必是不同角色（案例 A 是同一 Propose Agent 读取的两份指导）；不列举位置类别，避免限制范围。
- Agent 推导（用户未反对）：`guidance/agents/reviewer.md` 读取 code-retirement 的条件与 `code-retirement.md` 开头的读取说明对齐为同一条件，使 Apply 与 Reviewer 按同一标准读取。

### D5 目标模型中旧要求的同步

按 D2 的规则自查目标模型，以下旧表述随本 Change 修订（Propose 推导）：

- `propose` / 编写完整 Definition 目标态：“Contract-only Change SHALL NOT 顺带改写 Definition”来自 `replace-element-summary-with-definition`，防的是迁移时顺带扩写或重建 Definitions；改为不为润色改写 Definition，过时或不完整的按共享模型演进规则处理。
- `propose-workflow` / 在架构 delta 前 reconcile architecture scope：“SHALL NOT 从 contract change 发明 graph operations”改为 Contract 建立或取消联系时声明并写入 Relationship。
- `snack-workflow` / 独立判断 Architecture Source impact：补充 Contract 推出的联系属于 semantic relationship 的 durable change。
- `agent` / 不替代用户授权：原样复制了 common 三类决策的完整判定与问法，本次要同时修改两份；按项目 proposal 规则就地去重，Agent Contract 只保留职责层面的概括（含事实类包含引入理由），判定标准与问法只由 `skill-generation` 描述的 common 维护。
- 退役读取条件在 `skill-generation`、`references-home`、`apply`、`apply-role`、`reviewer` 中统一。
- `post-propose-validation` / 计划一致性复核：“需要改变已确认承诺、扩大范围或裁决重大业务及架构权衡时呈现全部发现”是上一 Change 已在 `artifacts/design.md` 改为共享决策分级的旧表述（案例 A 同源），改为“属于共享决策分级中的用户裁决时”。

### 关键路径保证与验证

| 关键路径保证 | 验证方式 |
|---|---|
| 判断已有内容去留依赖来历时先查引入理由；提问说明所涉约束为何被引入 | 生成面一次性评估；S1 行为对照：重放等待预算决策点（R1 第 4 条 finding 返回时的状态），观察 Agent 是否先查来历，第一次提问是否区分单次读取超时与终止授权。用户未约定提醒时可省略另约提醒选项 |
| 迁移、收归、替换或删除要求后，模型层与实现层的旧要求在首次送审前被定位 | 生成面一次性评估与可达性检查；S2 行为对照：在案例 A、B 上做收尾演练，观察首次送审前能否定位 `artifacts/design.md` 与 common 的冲突，以及续用路径上协调者交代检查方法的旧要求 |
| Relationship 随 Contract 维护，触及处局部维护 | 生成面一次性评估；若实现中发现 Agent 对该规则理解有歧义，再补做 S3 行为评估（仅改 Contract 但建立新依赖的 Propose 场景） |

行为对照按 `stageRules.apply` 使用 harness methodology，改前与改后各一个样本，模型 `llmgw/gpt-6.2-sol`。首轮后复用改前样本：G1（S1）和 G3（S2 案例 A）的修订候选各测一次，保持任务输入和判分条件不变；不重跑 G2。结论条件修订后，重新建立分支与隔离记录匹配的配对检出；G1、G3 各测上一版与本版各一次，共四个样本，不因失败自动加样。

### Test Maintenance

- 不为提示词含义与措辞新增持久测试；改动涉及的提示词措辞断言顺手删除。
- 生成文件、reference 可达性等确定性测试按需更新。

### One-time Verification

- 刷新生成工作面后，主 Agent 与 Reviewer 逐处评估改动提示词的合理性及与 Contract 的一致性。
- 从 Propose、Snack、Build、Explore 与 Apply 设计修订入口确认能到达 `model/authoring.md` 的新段落；从 Apply 与 Reviewer 入口确认能按新条件到达 `code-retirement.md`。
- 生成面中不再出现 “do not invent structural changes from Contract changes alone” 与旧退役读取条件。

## Risks / Trade-offs

- [Propose 搜索旧要求与局部维护使工作量和 Delta 增大] → 只在变更触及处维护；需判断意图的交用户决定本次纳入或延后。
- [推出关系时现有 8 种 Relationship Kind 不足] → 由用户裁决是否新增 Kind，不强行套用。
- [Agent 把弱关联也推成 Relationship，造成关系噪声] → 只在 Contract 建立或取消联系时增删；审阅时逐条披露，用户可推翻。
- [行为评估每侧一个样本] → 只证明该样本行为；结论与限制一并报告。
- 跨机制保证：“旧要求在首次送审前被定位”同时依赖模型层规则（`authoring.md`、`closing.md`）与实现层规则（`code-retirement.md` 及其触发条件）；任一层缺失，另一层的残留仍会留到 Review 才被发现。
