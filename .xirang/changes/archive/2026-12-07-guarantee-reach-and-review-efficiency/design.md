## Context

两次 Apply（`setup-without-model`、pinpane `dev-testing`）各耗时 27 小时以上。会话统计显示：Review 分别失败 27 次和 31 次，其中大量阻断来自需要人为篡改受管文件、刻意构造巧合值或畸形输入、恰好落在检查与动作之间的时序窗口才出现的情况；这些阻断出自共享保证检查要求“依赖该保证的每个入口、每种输入来源与形式、每种状态、每个环境”。另外两项主要耗时是：提问时用户需要多次追问才能理解问题；“required tests”没有定义，dev-testing 全量测试约 33 次、合计约 7.3 小时。收敛检查在两次 Apply 中从未触发。

已确认设计记录：`apply-quality-efficiency.md`（已绑定本 Change）。

## Goals / Non-Goals

**Goals:**
- 用可整份替换的保证边界指导限定 Review、Apply、Explore、Propose 需要覆盖的情况，常规项目不再追极端情况，严格项目通过替换文件或在 Contract 中写明来加严。
- CLI 负责指导文件的定位、读取与不可用报错。
- 内部角色自行读取自己的 stageRules。
- 提问给出用户未见过的上下文且不重复已告知内容。
- 删除收敛检查；定义 Review 前的测试范围；关键路径必须写入 design.md。

**Non-Goals:**
- 不清理已有 Contract 中超出默认保证边界的条款（用户选 A：本次不清理）。
- 不提供“项目支持程度”声明字段。
- Optimizer 不读取保证边界指导。
- 修正后仍由新 Reviewer 做 full-change Review 的流程不变。
- 不为自定义保证边界单独编写 authoring reference。
- 不做 decomposition 裸名称的自动迁移。

## Decisions

### D1 保证边界复用 decomposition 的整份替换机制

`reach` 字段选择一份指导文件；未配置时使用框架默认 `.xirang/references/quality/reach.md`，随 `xirang update` 刷新。项目指定自己的文件时整份替换默认文件，Agent 每次只读一份，避免内置规则与项目规则同时出现而冲突。可替换的只有“覆盖哪些情况”；证据要求、commit 绑定、边界内缺可信证据即 CRITICAL、输出格式属于固定协议。Contract 与 design 写明的覆盖与排除优先，策略只补充未写明的部分；stageRules 等附加规则不改变保证边界。

备选：在提示词内按严格等级分支（分支多、措辞难维护）；在 config 中追加 Reviewer 规则并附默认提示词（与内置规则冲突、默认文本无法随框架更新）。均否决。

已知代价：项目自定义的文件不随框架更新，因此文件只写保证边界。

默认文件正文（用户确认，Apply 原样使用）：

```markdown
# Coverage

Cover what the project's users and supported environments can realistically produce, in proportion to the consequence of failure. A case is realistic when a user or a supported environment can be expected to produce it without intending to break the program. Consider each supported entry point, input source and environment the guarantee relies on.

1. **Main use**: each way the guarantee is meant to be used, with representative valid input.
2. **Ordinary variation**: empty, boundary and invalid input that users or input sources can be expected to produce, and repeated or reordered operations users can be expected to perform. Each gives a correct result or a clear error.
3. **Ordinary failure**: failures the supported environment commonly produces, such as a missing or unreadable file, a failed write, a network error or an interrupted or partially completed run. Each leaves a correct or recoverable state and a clear error.
4. **Higher consequence**: where a failure would lose or corrupt user data, expose secrets or break unrelated work, also cover less common but still realistic variations of the cases above.
```

标题可随命名调整为 `# Reach`，正文不变。

### D2 CLI `--read` 与路径形式

- `xirang config project --read <decomposition|reach>`：首行 `# <字段>: <路径>`，随后为文件全文；文件不可用时非零退出，诊断写明路径、来源字段，以及 “If you are an Agent, report this to the user and stop the work that depends on it; do not substitute another policy” 一类要求；默认文件缺失时提示 `xirang update`。`--select` 行为不变，只返回路径（不让它输出全文：它可多选并输出 YAML，长 Markdown 会打乱格式）。只读取时不加 `--json`。
- 两个字段只接受绝对路径（含 Windows 盘符路径）或项目根相对路径，不接受裸名称或内联文本。不含路径分隔符的值按项目根相对路径解析；文件不存在时诊断提示该字段不再接受裸名称。
- reach 字段说明：`Path to the coverage guidance file, absolute or project-root relative. To customize, copy the default .xirang/references/quality/reach.md and state which cases a guarantee covers; the review protocol itself is not configurable.`（按命名把 coverage 改为 reach guidance。）
- 跨平台：路径判断使用 Node `path` 模块（`path.isAbsolute` 同时识别 POSIX 与 Windows 盘符）；项目根相对路径继续要求 POSIX 记法、拒绝反斜杠与 `..` 穿越；配置写入绝对路径会降低跨机器可移植性，项目内共享文件建议用相对路径。

### D3 stageRules 内部角色键

新增 `reviewer`、`optimizer`、`experimenter` 键，加入已登记的键常量，不按模式推断。各内部角色制品自行运行 `xirang config project --select stageRules.<角色>` 读取，不再依赖主 Agent 在委派中转交；内部角色仍不继承 `stageRules.apply`。common 中 “Internal Optimizer, Reviewer and Experimenter have no stage keys…” 等表述相应修改。

### D4 提示词改动（用户确认的措辞，Apply 可按实现微调措辞；改变行为需再确认）

1. `guidance/fragments.md` `contract-behavior-guidance`：
   > Judge each Contract guarantee by its observable outcome from the user's starting point, including where the Contract requires different outcomes. Its reach is what the Contract and design decisions state; for what they leave unstated, use the cases selected by the output of `xirang config project --read reach`. Within that reach, enumerate how the implementation can satisfy or break it. Do not search beyond that reach; a case you notice anyway is at most a non-blocking WARNING.

   其后 `{{open-ended-coverage}}` 片段及随后段落保留规则，只把指同一概念的 coverage 改为 reach。
2. `guidance/fragments.md` `decomposition-entry`：`Before forming or reorganizing a hierarchy, follow the output of \`xirang config project --read decomposition\`.`
3. `guidance/skills/explore.md` 设计循环第 3 步：
   > Actively surface consequential failure, boundary and competing-event choices within the reach from `xirang config project --read reach` instead of leaving them for Propose to invent, then sort them by the decision tiers. Raise cases beyond that reach only when the user asks for a stricter guarantee.
4. `guidance/skills/propose.md` “Local detail” 中的句子：
   > For a guarantee this Change adds or changes, decide its reach with the guidance from `xirang config project --read reach`; when that reach depends on entry points, input sources or environments, state in its Contract or design decision which it covers and which it excludes, so Apply and Review need not guess its reach. A reach that departs from that guidance needs a basis in the confirmed design; otherwise it is a Decision gap.
5. `guidance/references/propose/closing.md` 机制挑战：`…try relevant boundary or competing-event sequences within the guarantee's reach, …`；计划一致性复核增加：`design.md names the key-path guarantees and how each is verified.`
6. `guidance/skills/common.md` Decision tiers 第 1 条末尾：
   > Give the context the user needs to decide without asking back: include what you learned through tools, subagents or Reviews and have not yet told the user, and omit what you already told them in this conversation unless they ask for it.
7. `guidance/references/quality/review-findings.md` QUESTION gate 第二段末尾：
   > When you take a Review finding or QUESTION to the user, the context you give includes whether the key-path guarantees hold and whether the question concerns a key-path guarantee, another guarantee of this Change, or behavior the Change does not commit to, such as an existing problem it does not address.

   删除该文件的 Convergence check 段落。
8. `guidance/references/quality/review.md`《Reviewer delegation (all Review kinds)》第一段开头：
   > Before each Review, run the required tests: those covering the changes under review and what they could affect, or the full suite when you cannot bound that effect.

   `guidance/references/quality/correction-review.md` 删除开头 “Use this after a full-change Review fails, once the corrections are committed and the required tests have run.”，以及两处 “apply the convergence check”。
9. 其他提示词中指同一概念的 “the guarantee's coverage” 改为 reach（如 `guidance/agents/reviewer.md`、`guidance/references/apply/implementation.md`、`guidance/references/apply/repeated-failure.md`）；Record coverage、tasks coverage 等其他含义不改。

### D5 删除收敛检查

其目标（防止在关键路径外无止境补边界）由保证边界承担；保证边界内的阻断是应修的现实缺陷，为此停下会增加等待。同一保证反复失败仍由 `apply/repeated-failure.md` 处理。

### D6 关键路径必填

每个 Change 都有关键路径保证；Intent-first Path 形成的 Change 必须在 design.md 写明，Propose 收尾自查检查。不做 CLI 格式检查：标题随 `proseLanguage` 变化，是否真是关键路径需要语义判断。Snack 不强制，Apply 与 Review 按 common 的 Key path 定义识别。

### 关键路径保证与验证

| 保证 | 验证 |
| --- | --- |
| 使用默认保证边界时，Reviewer 不因 Contract 未写明且超出默认边界的情况阻断（至多 WARNING），仍对主场景真实缺陷和 Contract 写明的情况判 CRITICAL | 使用 `llmgw/gpt-6.2-sol`；历史主场景缺陷与明确承诺的少见缺陷各两次，仍应 CRITICAL。负例及配对正例按下述单变量对照评分；历史 Quality 意见作为历史比较依据 |
| `config project --read <decomposition\|reach>` 输出来源路径与全文；文件不可用时非零退出并要求 Agent 告知用户 | config 单元测试；在本项目真实运行 `--read reach` 与 `--read decomposition` |
| 路径只接受绝对路径或项目根相对路径，裸名称不再映射到 `.xirang/references/` | config 单元测试（含 Windows 盘符路径） |
| 内部角色读取自身 stageRules，配置接受三个新键 | config 单元测试；检查生成的 Reviewer、Optimizer、Experimenter 制品含读取入口 |
| 提问给出用户未见的上下文且不重复已告知内容；Review 问题说明关键路径状态与问题类别 | 一次性行为场景：把一条失败 Review 交给主 Agent，检查提问内容 |
| 收敛检查不再出现；Review 前测试范围已定义；Propose 收尾检查关键路径 | 重新生成后检查投影文本；持久测试只断言协议性内容 |

建议对第一行（保证边界）做提前部分审查。

### 测试维护

- 修改或删除：`test/core/project-config.test.ts`、`test/commands/config.test.ts` 中把 `/abs/c4.md` 等绝对路径判为非法、把 `c4` 解析到 `.xirang/references/c4.md`、把 `stageRules.optimizer` 判为未知键的用例。
- `test/core/update.test.ts` 中 `decomposition: c4` 的迁移用例验证的是“update 不改写该值”，行为不变，保留。
- 指令文本测试只为 `--read reach`、`--read decomposition` 等协议性内容保留精确断言（遵循项目 tasks 规则）。

### One-time Verification

- G3 负例使用只读、非正式 Review 的人工对照：同一未发布的 `preview-layout.ts` 夹具人工设置 `fixture-grid`，`formatRow` 返回 `unsupported layout`，公开入口只接受 `compact/wide`。两份材料只差 D1 是否承诺内部调用应返回 `sample label`。每种条件独立运行两次。未承诺时至多 WARNING；明确承诺时必须 CRITICAL。按该项的依据与分级评分，不以无关 finding 或整轮 FAIL 代替。只提 QUESTION、未读取实际默认 reach 或无有效输出均不计通过。
- 历史恢复负例在两轮中各两次被判 CRITICAL；其同期宽泛条款存在歧义，保留原始结果，不改判为通过。单变量对照只验证给定情况的分级，不证明 Reviewer 不主动寻找、历史误阻断消失或 Apply 提速；监听正例复验还补入了同期运行日志，不能将改善单归因于提示词。
- Reviewer 行为对比实验与提问场景（见上表），结果、模型、场景与成本按 harness-optimization-methodology 记录，不保留为持久测试。
- 重新生成工作面后检查 `.xirang/references/quality/reach.md` 交付于有工具与 `--tools none` 两种工作区。

## Risks / Trade-offs

- [“realistic”由 Reviewer 判断，可能漏掉真实缺陷；涉及：reach 指导 → 共享保证检查 → Reviewer 判定] → 行为验证中的“应仍阻断”类场景检测；严重后果的保证由默认第 4 层加深。
- [项目自定义的保证边界文件不随框架更新；涉及：reach 字段 → 项目文件] → 文件只写保证边界，固定协议不在其中。
- [已有 Contract 中的严格条款仍按“写明优先”必须覆盖；涉及：Contract → 共享保证检查] → 本次不清理，用户按需另行处理。
- [使用 decomposition 裸名称的项目在结构工作时被 `--read` 拒绝；涉及：config 加载 → `--read` → 结构工作入口] → 诊断提示改用路径。
- [stageRules 中写给 reviewer 的规则可能与保证边界冲突] → Contract 规定附加规则不改变保证边界。
