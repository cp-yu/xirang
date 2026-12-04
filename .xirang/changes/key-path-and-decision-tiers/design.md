## Context

来源是 pinpane OPPO 自动登录会话的复盘（设计记录 `main-path-first-and-explore-efficiency.md` 中的 `source-session-evidence`）：Explore 阶段 16 个提问点约 10 个可由 Agent 推导；Apply 以合成站点和 CDP 伪自动填充通过，真实页面多次失败；12 次 Reviewer 派发中 R5–R11 七轮 FAIL 全是时点、竞态或边界问题；主 Agent 禁止 Reviewer 接触真实环境；沿用早先 commit 的实站验收结论；“可以继续了”被当作 Propose 与 Apply 的授权；大输出导致 7 次上下文压缩。

现状规则链：`contract-behavior-guidance` 要求每个枚举用例有“would fail”的证据，Reviewer 把“可测而无测试”判 CRITICAL，测试质量指导禁止持久测试依赖外部可变来源——三者叠加使外部系统只能以自造夹具进入测试；open-ended coverage 只按“外部格式或自然语言组合”定义，外部状态时点交错不触发设界；`design-revision.md` 规定裁定后先改后报；common 的多阶段规则只被执行了“按序推进”的前半句。

## Goals / Non-Goals

**Goals:**
- 修正审查收敛：full-change 失败后先续用原 Reviewer 做 incremental，再由新 Reviewer 做 full-change；reviewKind 只保留 `full-change` 与 `incremental`。
- 证据原则取代形式化 TDD，并成为唯一出处（Evidence and Test Quality Guidance）。
- 关键路径先行与外部系统真实环境证据。
- 决策分级、阶段计划确认与阶段转变告知、大输出写文件，集中在 common。

**Non-Goals:**
- pi harness 的 `mark_distillable` 触发问题；pinpane 项目内的凭证丢失、Windows 测试假绿与手测交接说明（`excluded-from-change`）。
- 新增“用户裁决约束后续 Review”机制（现有 QUESTION gate 与定点修订已覆盖，`g1-user-rulings-bind-review`）。
- 新增“完成声明晚于验证”规则（现有勾选规则与本 Change 的关键路径、证据原则覆盖，`g1-claims-after-verification`）。
- 控制框架文档重复加载的规则（重读由压缩导致，已由大输出写文件处理，`g2-guidance-reload-cost`）。
- 普遍把非 Acceptance Case 边界用例缺测试降为 WARNING（B 方案，`g1-tdd-weight`）；修改 Apply Preparation 第 5 步（`wording-w16-apply-authorization`）。

## Decisions

### D1 关键路径保证与验证方式（本 Change 自身）

| 关键路径保证 | 验证方式 |
|---|---|
| K1 full-change 失败后：续用失败维度的 Reviewer 做 incremental，通过后新 Reviewer 做 full-change；Seal 仍要求最新 full-change PASS | 生成工作面最终状态检查；行为对比场景 R5–R11 |
| K2 缺可信证据为 CRITICAL，仅缺持久测试至多 WARNING；不为形式先写失败测试 | 生成工作面最终状态检查；行为对比场景 R5–R11 |
| K3 Apply 先在用户实际入口取得关键路径证据，Reviewer 先判关键路径 | 生成工作面最终状态检查；行为对比场景 R5–R11 |
| K4 可推导默认值由 Agent 决定并及时报告，已表达内容不再询问 | 生成工作面最终状态检查；行为对比场景 #L188 |
| K5 隐含或 Agent 判断的跨阶段先取得用户同意；模糊的继续不越阶段 | 生成工作面最终状态检查；行为对比场景 #L748 |
| K6 CLI 只接受写入 `full-change`/`incremental`，已存在的 `supplemental` 按 `incremental` 读取（含门禁） | 修改现有 quality 持久测试 |

行为对比按 `harness-optimization-methodology`，在改动前后版本上各运行上述 3 个场景，不全量重跑（`verification-method`）。

### D2 修正审查续用原 Reviewer

修正后的非全量审查续用给出失败意见的 Reviewer：它已加载模型与 Change，最清楚自己的发现，判断“处理干净”最准且节省重新加载成本。最终 full-change 必须派新 Reviewer，以新视角覆盖锚定盲区。Reviewer 无法控制自己的上下文，续用及“重新读取失败 commit 到 HEAD 的 diff、不凭记忆判断”的要求写在 Apply 的委派指导（新 reference `quality/correction-review.md`），Reviewer 角色文件只删除 clean-context 描述并保留“不依赖实现会话结论与主 Agent 判断”。假设所用工具支持续用，不设计退路（`targeted-review-context-reuse`）。首轮 full-change、Opt 后 incremental、漏检修复 incremental 仍派新 Reviewer。

备选：修正复审通过即不再 full-change——需改 Seal 门禁且失去新鲜全量视角，未采用（`correction-review-before-full`）。

### D3 合并 `supplemental` 进 `incremental`

三类审查对象（Opt 后累计改动、漏检缺陷修复、失败后的修正）本质都是“审指定改动及其影响”，由委派写明对象。代价：CLI schema、诊断与测试修改；失去“漏检修复复审不能满足 Opt 后复审义务”的区分，但 CLI 本就无法核对审查实际范围（`targeted-review-kind`）。已存在的 `supplemental` 意见在状态、历史与全部门禁中按 `incremental` 读取，否则进行中的记录里一条旧 FAIL 将永远无法清除；只读命令不改写文件。`reviewer-kind-check` 片段由 schema 生成，随 CLI 同步。

### D4 证据原则的唯一出处

证据规则写入 `references/testing/test-quality.md`，标题改为 Evidence and Test Quality Guidance，路径不变以复用 Explore、Propose、Apply、Reviewer 现有的加载入口与 common 按需表（`evidence-guidance-home`）。`contract-behavior-guidance` 末句、Reviewer 严重度、Optimizer、implementation.md 只引用它。新建独立 reference 需在各消费方新增入口且总与测试质量同场景读取，未采用。

### D5 open-ended coverage 按性质定义

判断标准从“是否属于列出的类型”改为“用例是否由实现无法控制、能持续产生新变体的来源生成”，原两类与外部状态时点只作例子，并给出识别信号“每发现或修掉一个用例就暴露同类更细的变体”。仅追加“时序”类型会在第四种情况再次漏判（`g1-open-ended-definition`）。

### D6 收敛检查按发现类型触发

连续两轮失败 Review（不区分 full-change 与 incremental）的阻塞发现全部不在关键路径上时停止修正，一次性交用户三个选项。它补 repeated-failure（同一保证再坏）与 open-ended（同类变体细化）都覆盖不到的情况：每轮发现分属不同保证、各自有限可修但轮轮有新发现（pinpane R3 四项分属四个保证，修完后 R9、R10 又出现）。按类型而非失败次数触发，与“失败次数本身不是询问用户的理由”一致（`g1-boundary-fail-convergence`）。

### D7 外部系统规则独立成共享 reference

外部系统内容泛用性弱，独立为 `references/implementation/external-systems.md`，由 Explore、Propose、Apply、Reviewer 经 common 按需表一行加载，并纳入 common 的随附 reference（配置工具 `--tools none` 时交付数由 15 变 16）。路径与已跨阶段共用的 `code-retirement.md` 同目录（`external-reference-path`、`external-reference-trigger`）。夹具只验证项目控制的判断且来自真实样本；不为未观察到的外部行为造夹具，按 open-ended 设界；关键路径依赖外部系统时必须有绑定 commit、存于 Git 之外的真实环境证据；只有需要用户本人身份、凭证或在场的步骤才请用户配合。

### D8 证据沿用按影响判断

证据绑定取得时的 commit；之后 diff 触及其覆盖路径时重跑，未触及时沿用，Apply 写明判断依据，Reviewer 对照 diff 核对。严格要求证据对应被审 commit 会让需用户配合的真实 E2E 每轮重跑，未采用（`g1-evidence-commit-binding`）。Reviewer 只重跑无副作用的检查，审查 Apply 提供的证据；Reviewer 自行到真实环境执行有副作用、打扰用户且成本随轮次放大，未采用（`g1-real-env-evidence-in-review`）。

### D9 common 承载跨阶段概念

关键路径定义、决策分级、阶段计划与阶段转变告知、大输出写文件放入 common；各阶段只写自己的动作，避免同一概念多套说法（`main-path-in-common`、`question-tiers-in-common`）。Propose 原有 Decision gap 的判断标准、问法与“直接 propose 或不要提问不能替代缺失决定”迁入 common 第 1 类，Local detail 中“不要让用户修 Agent 写作错误”与“披露不替代重大决策的事先确认”迁入第 2 类；保留 Decision gap 名称以维持 Propose 内引用。名称用 key path 而非 main path（Change 可含多项改进）或 critical path（项目管理固定术语）（`key-path-rename`）。

### D10 阶段计划与转变

隐含跨阶段或 Agent 判断需换阶段时先说明阶段并取得同意；同意后中间审阅与开工不再单独确认，但第 1 类决策与 Apply 中途设计变更仍需用户；Propose 结束时的 Change 摘要照常披露自行补充与警告。Apply 内转入实验或设计讨论只需告知；切换到其他阶段（含转回 Propose 或 Explore）需用户同意。告知随后续工作一并发出，避免纯文字回复结束回合（`g2-continue-authorization`、`g2-summary-hard-stop`）。

### D11 Apply 中途设计变更先确认

`design-revision.md` 原规定“用户裁定即授权修订与继续，不再追问”，导致先改后报。改为修订前呈现变更摘要并等待确认；对已呈现读法的裁决（如 Review QUESTION）不重复确认。转回 Propose 的情况由 Propose 呈现与阶段转变同意覆盖，不另写（`wording-w10-design-revision`）。

### D12 推导记录方式

设计记录允许把用户未反对的第 2 类推导记为 `accepted`，内容标明“Agent 推导、用户未反对”，不标为用户确认（`g2-derived-presentation-mode`、`design-record`）。

### D13 Experimenter 委托与大输出规则

需要反复尝试或输出量大、且不需要用户实时参与的实验委托 Experimenter；需要用户实时参与的由主 Agent 执行并把输出写文件（`g2-experimenter-delegation`）。Experimenter 不加载 common，大输出规则直接写在其角色提示词中；仅为这一条规则加载整份 common 不值得（`experimenter-large-output`）。

### D14 措辞

16 处提示词措辞已在 Explore 逐处确认（记录中 `wording-*` 条目，W16 不改），Apply 复用并可按实现微调措辞、补齐新发现的关联位置；改变已确认行为时需再次确认。提示词中避免加入 such as 示例。机械同步：`quality/cli.md`、`seal.md`、`optimization.md`、`apply/output.md` 中的 supplemental，main path→key path，reviewer.md QUESTION 段 combinatorial 表述与 missing or weak test 表述。项目定义 `AGENTS.md` 与 `xirang-definition.md` 中 Review、Reviewer、Optimization、Optimizer 段落同步。

### Test Maintenance

措辞改动会使仓库中与措辞耦合的长句 `toContain` 断言失配。按证据原则与 tasks 规则（仅为协议 token、fail-closed 门禁、禁止操作与显式退役 token 保留精确文本测试），这些断言改为最终状态检查或删除，不以修改断言文字迁就新措辞（`model-impact-and-wording-tests`）。quality CLI 的 reviewKind 测试随 D3 修改；`test/core/workflow-installation.test.ts` 中 `--tools none` 交付数随 D7 修改。

## Risks / Trade-offs

- [K1 跨 Apply 委派指导、Reviewer 角色、Quality CLI 三处：若续用消息未要求重新读取 diff，Reviewer 可能凭旧代码判断修正已完成，导致未修干净的问题进入最终 full-change 或被漏过] → correction-review.md 明确续用消息内容；最终 full-change 由新 Reviewer 兜底；行为对比场景 R5–R11。
- [K2 跨证据指导、Reviewer 严重度、Optimizer、tdd-checkpoints：若某处仍保留“可测而无测试即 CRITICAL”或“先补测试”，Agent 会继续为形式写测试，或 Reviewer 继续以缺测试判 FAIL] → 证据规则单一出处，其他位置只引用；残留扫描已覆盖模型，Apply 需对生成工作面做同样检查。
- [K3/K6 门禁放宽后，若 Agent 把一次性检查当作证据但检查本身无区分力，缺陷可能通过] → 证据定义保留“该情况坏掉时证据会显示出来”，弱检查不算证据，仍判 CRITICAL。
- [K5 跨 common、Explore、Propose、Apply：阶段计划同意后中间不停，若 Propose 产生了用户未预期的实质内容而未归为第 1 类，可能未经审阅就进入实现] → 第 1 类决策仍须停下；Propose 结束摘要照常披露自行补充与警告，用户可随时叫停。
- [D3 旧 `supplemental` 按 `incremental` 读取后，一条只审了漏检修复的旧 PASS 可能被视为满足 Opt 后复审义务] → 接受：CLI 本就无法核对审查范围，原区分只靠 Agent 自觉。
- [行为改善未经验证] → Apply 按 D1 做行为对比；在此之前不宣称改进有效。

## Migration Plan

- `supplemental` 不再接受写入；已存在的 Quality 文档无需迁移，按 `incremental` 读取。
- 生成工作面随 `xirang update` 刷新；本仓库 Pi 投影与 `.xirang/references/` 同步刷新。

## Open Questions

None
