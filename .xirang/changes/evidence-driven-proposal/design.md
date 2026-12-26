## Solution

### 同一个判断标准

Explore、Propose 和返回 Explore 时使用同一段指导，标题为 `Ground the solution in evidence`。它按三步判断：

1. **方案靠什么成立。** 找出一旦不成立就须改变方案或承诺的假设，包括看似简单的和起草时自己补入的。
2. **凭什么相信。** 项目里已有同样的做法在运行就够了。否则用探索性实验（exploratory spike）试拟议的做法本身，或使用代价更低、同样能证明它可行的依据，如真实数据、他人经验。
3. **承诺到哪里。** 只承诺有依据支持、用户也需要的内容。守不住的情形，推荐最小的够用承诺，把不覆盖的情形写进 Contract，说明扩大覆盖要付出什么。用户和项目都没有要求的保障不算可推导的默认值，逐条列为选项。

不成立时只需改代码的疑问留给 Apply，因此简单的 Change 不会增加负担。

这段文字直接写进 Explore 和 Propose 的 skill 正文，不放进另一份参考指导。试跑中把「试拟议的做法本身」移到实验指导后，从 Propose 开始的案例没有去读，只复现了旧代码的问题就写下新承诺。

`guidance` 原来要求多个阶段共用的知识都放进专项指导，以便按需读取、避免重复，前提是 Agent 知道何时该去读。判断标准在整个阶段随时要用，没有明确的读取时机，因此为这类标准补充例外：以同一份共享片段写进各阶段正文，仍只维护一份。

### 怎样求证

- **先观察。** Explore 第 1 步增加：尽可能在运行中的产品或真实数据里观察问题，有助于形成方案时参考他人的做法。观察和实验仍遵守现有的授权规则，不因此放宽。
- **实验方法。** 实验指导增加方法要求：假设可以被推翻，用真实的反例和阴性对照检验，做法改变后再试改后的做法。标题相应改为 `Experiments`，文件路径不变。Experimenter 不读这份指导，因此方法那句也写进它的提示词，两处共用一份源文字；做法改变后是否再试由 Agent 判断，只写在实验指导中。
- **由谁执行。** 长实验（包括需要反复尝试或会产生大量输出的）和成批的短实验委派 Experimenter，单个短实验由 Agent 视情况自行执行或委派，需要用户在场的由 Agent 自己执行。分工只写在实验指导中，删去 Explore 和返回 Explore 指导中与它冲突的说法。
- **Propose 发现需要实验时返回 Explore 完成。** Propose 不能编写项目代码，因此在判断标准之后说明去哪里做实验。这句单独写在 Propose 中，不并入已有的转回条目：试跑中合并写法的两次需要实验时都没有返回 Explore，单独写的五次都返回了；合并写法的那一轮还同时改了别处，不能全归因于位置。

### 向用户交代

呈现 Design Summary 时，以及 Propose 呈现完整 Change 时，列出关键假设、各自的依据、尚未试到或不覆盖的情形，以及需要用户决定的事项。没有关键假设时用一句话说明。Design Summary 已说明的内容，Propose 不再重复。只在对话中说明，不新增文件或校验。

### 询问的时机

- **前置。** Propose 收尾检查增加一项：列出实施和验证还需要用户做的决定、授权和亲自核对，交接前向用户提出，把结果写进 Change。Change 明确写明的操作已有相应授权，Apply 不必再问。
- **Apply 中的次序。** 遇到需要用户裁决的问题时，暂停依赖它的工作，先完成不受影响的部分，再把积累的问题逐个询问。处理审查意见时也一样。原来的「优先推动」容易使 Agent 一遇到问题就停下来问，反而中断本可继续的工作。
- **不变。** 一次只问一个问题。进入 Apply 时仍按项目配置询问 Git 隔离方式。

### 改动的指导

逐字文字以绑定记录 `commitment-basis-and-boundary.md` 的下列条目为准。记录中早期说法与后来决定不一致时，以条目 `superseded-statements` 的说明为准。

| 源文件（位于 `guidance/`） | 改动 | 记录条目 |
|---|---|---|
| `fragments.md` | 新增共享片段：判断标准 | `solution-evidence-wording` |
| `fragments.md` | 新增共享片段：列出关键假设 | `assumption-disclosure-wording` |
| `fragments.md` 的 `propose-plan-check` | 增加需要用户做的事项 | `propose-user-needs-wording` |
| `skills/explore.md` | 开头的权限说明 | `explore-permission-wording` |
| `skills/explore.md` | Design loop 第 1 步 | `explore-investigation-wording` |
| `skills/explore.md` | Design loop 第 6 步 | `explore-step6-wording` |
| `skills/explore.md` | 整个 Design loop 之后引入判断标准 | `solution-evidence-wording` |
| `skills/propose.md` | Documentation and gap handling 末尾引入判断标准，并说明返回 Explore 做实验 | `propose-experiment-handoff-wording` |
| `skills/apply-change.md` | Design questions throughout Apply 第一段 | `apply-question-wording` |
| `references/explore/return.md` | 「Verify facts and feasibility」一条，末尾引入判断标准 | `return-evidence-wording` |
| `references/explore/summary.md` | 引入列出关键假设的片段 | `assumption-disclosure-wording` |
| `references/propose/closing.md` | 引入同一片段，另加不重复 Design Summary 的说明 | `assumption-disclosure-wording` |
| `references/experiments/routing.md` | 标题与实验方法 | `experiment-method-wording` |
| `references/experiments/routing.md` | 实验分工 | `experiment-routing-wording` |
| `agents/experimenter.md` | Design and execute 第 1 步，与实验指导共用方法片段 | `experimenter-method-wording` |
| `references/quality/review-findings.md` | 先完成独立修正，再合并相关选择请用户决定 | `review-findings-order-wording` |

新片段在 `src/core/templates/guidance-templates.ts` 的共享片段清单中登记。片段占位符必须独占一行，多段内容不能放在列表项中间，因此判断标准作为独立小节引入。

本仓库内生成的 Agent 工作台随源文件重新生成。改动只涉及文本，没有平台差异。

### 涉及的 Element

- `change-lifecycle`：Explore 与 Propose 共同遵守的判断标准、承诺的限定和对用户的说明，都写在「判断拟议方案能否满足需要、是否可行」中；另说明询问用户的时机。
- `explore`：观察问题、实验方法、Design Summary 列出关键假设。
- `propose`：收尾检查列出需要用户做的事项，呈现时说明关键假设。
- `agent`：实验分工。
- `experimenter`：委派的实验采用同样的方法。
- `apply`、`review`：先完成不受影响的工作，再请用户裁决。
- `guidance`：实验指导的内容；几个阶段随时要用的判断标准写进各自正文。

方案还依赖以下 Element，内容不变：`design-document` 保存方案的依据，`context-design-principles` 规定指导的详略。

`model-authoring` 不改。它的写作指导由 Build 和 Snack 共用，加入依据要求会让两者把用户意图收窄到现有实现。

### 取舍与风险

- **没有采用：默认先做可丢弃的原型。** 它能暴露更多意外情形，但多数 Change 差不多要做两遍，模型也容易变成对原型的描述。现在只在关键假设缺少依据时才试。
- **没有采用：以「是不是新做法」决定是否实验。** 它只是一个维度。录制内容脱敏看似简单，没有人起疑，后来 18 次 Delta 修改中有 13 次涉及它。
- **没有采用：恢复 2026-12-18 删除的外部系统指导。** 它只覆盖外部系统。`ls-session-status` 的 Agent 读过它，仍只查了源码和日志。
- **试跑能说明的有限。** 用五轮历史案例重放比较过措辞，每轮每个案例只运行一次。写明「试拟议的做法本身」的三轮中，需要求证且没有被故障打断的案例都试了新做法。这三轮的草稿同时写明观察现状只是起点，不能确定是哪一句起作用。有几次试过之后又改了做法，最后写进 Delta 的版本没有再试。同一案例的新旧指导对照受装置限制，不能说明新指导更好。
- **Agent 曾一再把自己想到的保障并入推荐方案。** 微信 `/new` 案例连续三轮都加入切换期间拦截消息，没有告诉用户可以不要，也没有说明代价。逐条列为选项的要求针对这一点，尚未试跑。
- **提前问清需要用户做的事，试跑中效果不明显。** 第三轮起的草稿已含这一条，8 次完成 Propose 的运行都读到了，呈现时却没有向用户提出。其中两次明显需要用户：`ls-session-status` 要 `/retry` 脚本的副本，`/new` 要在真实微信中验收。原句只写「现在就确定」，没有说要向用户提出，因此改为交接前向用户提出；改后没有试跑。
- **委派的实验没有行为证据。** 重放中的 29 次委派都由预置文字应答，没有真正由 Experimenter 做实验，因此新的分工和委派后实验的质量没有验证。
- **定稿文字没有试跑。** 试跑用的是较长的草稿。之后按 `context-design-principles` 压缩为专业术语，用户决定不再试跑。完整审查后补齐的几处也没有试跑。实施完成时如实说明这一点。
- **承诺会弱一些。** 用户通过「不覆盖什么」和可选的保障判断是否够用，需要时可以要求加强。

## Acceptance Criteria

提示词的含义和措辞由 Agent 与 Reviewer 阅读生成后的 Agent 工作台来判断，不写成持久测试。

### 方案有依据才写进模型

- 生成的 Explore skill、Propose skill 和返回 Explore 的指导各含一份 `Ground the solution in evidence`，与记录条目逐字一致。
- 从 Propose 发现需要实验时，沿指导能依次到达返回 Explore 的指导和实验指导。
- 实验指导同时说明方法和分工，Experimenter 的提示词含同样的方法。模型与指导中不再有「实验一律委派」及同义说法。

### 承诺只到依据和需要所及

- 只读 Explore 或 Propose 指导的 Agent 能据此知道：守不住的情形推荐最小的够用承诺并写明不覆盖什么，用户没有要求的保障逐条列为选项。
- 呈现 Design Summary 的指导和 Propose 的收尾指导都要求列出关键假设。Propose 不要求重复 Design Summary 已说明的内容。

### Apply 少打断用户

- 新建和修订 Change 的收尾检查都包含需要用户做的事项。
- Apply 和处理审查意见的指导都要求先完成不受影响的工作，再逐个询问。模型与指导中不再有「优先推动裁决」及同义说法。

### 整体

- 表中各处的文字与记录条目逐字一致，生成后也一致。没有列出的指导内容保持不变。
- 新安装和更新后的项目都取得新指导，其中引用的路径都能到达。
- 模型与指导在同一要求上没有矛盾。
- 项目要求的测试通过。
- 完成总结说明定稿文字没有试跑过，返工是否减少尚无证据。
