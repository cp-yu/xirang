## Solution

先让 Agent 能可靠地读到并看懂模型，再把长期意图和指导内容放到模型中正确的位置，最后精简项目配置。顺序不能颠倒：写作原则现在随配置的 `context` 进入每个阶段，读取方式没有改好就移走，会使必读的规则变得不一定读到。

### 模型总览只呈现上层，按需展开

`arch-outline` 改为一次呈现一段可以直接读完的内容：

- 默认显示含起点在内的三层（depth 0 至 2）的 Element，每个 Element 给出 identity 与完整 Definition，更深的 Element 不显示。
- 被截止的 Element 标出隐藏的后代数，如 `collaboration-structure (+65)`，提示可以继续展开。
- `xirang arch outline <identity>` 以该 Element 为起点，用相同格式展开分支，深度从起点算起。
- `--depth <n>` 覆盖本次深度，`--all` 显示起点以下全部层级，两者不能同时使用。未指定时采用 `architecture.outline.definitionDepth`，配置项的名称与默认值不变。
- `--relationships` 与 `--metamodel` 仍须显式选择。各种输出都只在选择 `--metamodel` 时给出 Element 的 kind，单个 Element 的 kind 用 `arch-query` 取得。
- 首行说明本次选择、分支显示数和总数、起点的父级、全局计数以及 `(+N)` 的含义，不再逐个标注“未加载”。

文本、markdown 与 JSON 使用同一范围、呈现同样的信息，遵循 `cli` 的「统一结果与诊断通道」。JSON 的每个 Element 含 `identity`、`parent`、`depth`、`definition` 与 `hiddenDescendants`，文本以缩进和 `(+N)` 表达其中的层级与隐藏数量。`--definitions` 与 `--definition-depth` 移除，依据 `framework-identity` 的「CLI 向后兼容边界」不保留兼容。起点不存在时沿用 `arch-query` 的 `ELEMENT_UNKNOWN` 诊断。

息壤的前三层约 670 token，原来展开 Definition 的输出约 3790 token。没有增加字符上限：本机 21 个项目的 Definition 中位数为 132 字符，截断反而会隐藏判断依据；层级很宽的项目可以调低配置的深度。

### identity 与 Definition 承担名称

`title` 与 identity 重复，还会掩盖 identity 已不符合概念的问题，因此删除，不保留为可选字段。

- `element-declaration` 只声明 identity、kind、parent 与 definition。Definition 开头写明概念的名称和它是什么。息壤自身有 3 个 Definition 开头没有写明名称（`hierarchical-elements`、`metamodel`、`project.root`），一并补齐。
- Semantic Model、Candidate 与 Semantic Delta 中残留的 `title` 按 `semantic-model` 的「用户元数据」处理：不读取、不报错、原文保留，与退役字段 `contractFormat` 相同。`summary` 当年报错是因为它承载概念正文，漏读会使 Definition 缺失，`title` 没有这个后果。
- 已有 Decision Record 的历史基准含 `title` 时保留原文，比较时忽略该字段，因此清除 `title` 不构成 drift。`record show` 和 `record update --diff` 的正常输出只呈现有效的 Element 确认字段，包括撤回前的内容；原件修复不受影响。
- `arch-query`、`arch-search`、`arch-plan-remove`、`expected-command` 等不再输出 Element 的 `title`。Change 的 title 与 Section 标题是另外的概念，不变。

`arch-search` 目前只精确匹配 identity，名称片段可命中 `title`，也可能命中 Definition。删除后，identity 同时支持精确与部分匹配，优先级依次为 identity 精确匹配、identity 部分匹配、Definition、Section 标题。这样 `xirang arch search arch-` 可以找到整组命令；代价是部分 identity 命中可能把原本靠前的正文定义排到 `--limit` 之外。

以下 7 个 identity 与现在的职责不符，一并改名，归档历史保留旧名：

| 旧 identity | 新 identity |
|---|---|
| `agent-prompt-guidance` | `quality-collaboration-guidance` |
| `quality-aware-instructions` | `change-progress-overview` |
| `post-propose-validation` | `propose-review` |
| `validation-commands` | `check-command` |
| `arch-validate` | `arch-check` |
| `quality-cli-gate` | `quality-cli` |
| `references-home` | `shared-references` |

改名在 Semantic Delta 中表达为移除旧 Element、新增目标 Element，原有承诺逐条转移，指向旧 identity 的引用与 Relationships 同步更新。

息壤自身 128 个 Element 文件中的 `title` 行无法由 Semantic Delta 移除，因为差量不处理用户元数据。用户已授权按 `AGENTS.md` 的自举例外，在新解析实现完成后直接删除这些行。只删这一行，之后运行 `xirang arch check`，并核对差异中只有这些行。

### Explore 以模型为依据

`semantic-model` 说明模型的作用：它既描述已确定的设计，也为尚未确定的设计提供依据。`explore` 规定如何使用它：先了解整体；在提出方案、判断既有规则有问题或提问之前，查阅该主题的承诺；能说清哪些承诺已回答问题、方案依赖或改变哪些承诺时停止。用户的新意图可以改变既有承诺，但要指明是哪一条并由用户决定。

通用的读取方法由新增的 `model-reading-guidance` 承担，供各阶段与独立角色共用：从总览选择分支并逐层展开，完整读取负责的 Element 的 Contract，按主题检索层级没有指向的承诺。祖先 Contract 只在引用或检索指向时读取，因此位于 `project.root` 的原则仍可被发现，又不要求通读祖先。

两轮对照实验支持这一设计。第一轮 Agent 过滤输出，只读到 8 个上层 Definition 中的 3 至 4 个，没有找到目标规则。第二轮使用紧凑总览并把读取列为单独一步，6 次都完整读取，且都在提出建议前读到目标规则。证据有限：第二轮只覆盖一个案例和一个模型，两项改动一起测试，没有分离各自的作用。

### 归属按约束对象划分

| 内容 | 归属 |
|---|---|
| 执行者做什么、遵守什么 | 阶段与角色 Element；Agent 的跨阶段规则归 `agent` |
| 传达什么知识、如何组织、何时取得 | `guidance` 及其子 Element |
| 生成、安装、更新、校验 | `agent-workbench-projection` 与三个交付 Element |
| 设计 LLM 上下文的通用原则 | `project.root` 的「上下文内容设计原则」 |
| 工作过程要求 | 项目配置与 hooks |

- `guidance` 位于 `collaboration-structure` 下，子 Element 为 `model-reading-guidance`、`authoring-conventions`（其下为 `business-specification-standard`）、`quality-collaboration-guidance` 与 `failure-diagnosis-guidance`。它以 `constrains` 指向 `skill-generation`、`subagent-generation` 与 `shared-references`。
- 决策分级、授权、阶段切换、继续与停止等规则由 `agent` 完整规定。现在授权规则在 `agent` 与 `skill-generation` 各有一份，决策分级的完整标准只在 `skill-generation`。合并时保留两处全部仍有效的条件与例外。`apply`、`apply-role`、`apply-workflow`、`quality-orchestration` 与 `tool-invocation-references` 改为引用 `agent`。
- 代码退役的判断方法归 `guidance`，不单独建立 Element，因为它没有形成需要独立理解的概念。
- 阶段指导的取得时机由 `guidance` 规定，只写何时需要什么知识，不写文件路径；文件清单由 `shared-references` 维护。
- `explore-brainstorming` 中关于提示词保持精简的规定、`quality-orchestration` 的「语言一致性」并入 `guidance`，原处删除。

迁移前逐条核对目标 Element 是否已有同一承诺：已有的合并，缺少的补入。这是最容易丢失条件、数值、例外和示例的环节，Apply 与 Review 都须核对。迁移不改变角色权限、行为要求和文件交付方式。

写作原则没有放在交付 Element 下，因为它不是第四类制品；也没有单独建立设计原则 Element，因为它是整个产品的设计取舍，与 `project.root` 已有的「CLI 与运行时 Agent 的分工」同类。

### 主要提示词修改

以下措辞已逐处与用户确认。照此修改；若发现其他会改变行为的提示词修改，仍须按 `explore.before` 逐处确认。

**`guidance/skills/explore.md`「Load and navigate」**

在 `{{model-context-entry}}` 之后新增：

> Then run `xirang arch outline` as its own step and read the whole output directly, without filtering or truncating it.

以下段落替换从 “For new or unfamiliar concepts affecting scope” 到 “ask one clarification question.” 的内容，其后的 `arch impact` 等内容保留：

> The Semantic Model states the project's confirmed intent. Use it to understand the project and to form and judge designs. Before proposing a solution, judging an existing rule flawed, or asking the user, look up the commitments on that topic. You have read enough when you can say which commitments already answer the question and which ones the solution relies on or would change. If a solution would change a commitment, tell the user which one. When the model is missing, outdated or unclear where you rely on it, say so. Improve it in this Change if that Element is changing anyway; otherwise let the user decide whether to include it.

意图：总览单列一步；说明模型的作用和查阅时机，不再限于新的或不熟悉的概念；使用中发现的问题随之改善，但不无限扩大范围。

**`guidance/references/explore/return.md`**

从 Propose 或 Apply 返回 Explore 时，只补读当前问题尚缺的依据，复用完整有效的总览、指导与相关承诺，不重读整个 Explore skill。将 “Use `.xirang/references/model/context.md` for model questions.” 替换为：

> Follow `.xirang/references/model/context.md`. If you have not already read the current model overview in full, run `xirang arch outline` as its own step and read the whole output directly, without filtering or truncating it.

随后复用上面从 “The Semantic Model states” 开始的整段判断规则。两处由同一个共享片段生成，确保两个入口使用相同依据而不要求重复阅读。

**`guidance/references/model/context.md`**

- 删除查询 Project Root 声明的句子，总览首个节点就是它。
- outline 一条改为：

  > Use `xirang arch outline` to see what the project consists of. Indentation shows parentage and `(+N)` counts hidden descendants. Use the Definitions to choose relevant branches, and expand them with `xirang arch outline <identity>`.

- `arch query` 一条末尾新增：

  > Read the full Contract of the Element responsible for the question. Read an ancestor's Contract only when a reference or search result leads to it.

- 保留先说明要回答什么问题的要求，“Start discovery with …” 改为：

  > Also search by topic for commitments the hierarchy does not reveal. `xirang arch search` matches only identities, Definitions and Section titles; to cover Contract bodies, use your available search tools within `.xirang/model/`. Read each relevant Element in full rather than relying on a snippet.

- 恢复整体理解时使用 `xirang arch outline`。

意图：该文件由六个阶段、Reviewer 与 Optimizer 共用，只写通用方法；说明 `arch search` 不查 Contract 正文，避免把搜不到当作没有规定。

**`guidance/references/model/authoring.md`**

- 首句之后新增：

  > It also guides designs not yet made, so include design principles and other enduring intent, even when they are not directly visible in the product. Ask: when a different design question arises later, would the user still want the Agent to judge it by this intent? If so, express it in the model.

- “Element Definition” 改为 “Element Identity and Definition”，开头新增：

  > Choose an identity that names the concept itself, so that the name alone tells a reader what the Element is. When the concept has changed and its identity no longer fits, rename it as part of the same revision.
  >
  > Open the Definition with the concept's name, in the project's prose language, and what it is.

- “…from its Definition alone” 之后补充 “, and to judge whether the branch below it is relevant to their question”。

意图：落实长期意图进入模型的判断标准，使 identity 与 Definition 在没有 `title` 时仍能说明概念并支持选择分支。

其余提示词随 `title`、outline 选项和改名同步。`propose.md`、`configuration/edit.md`、README、`docs/commands.md` 与 `docs/xirang-integration.md` 中的旧选项和完整层级取得方式一并更新。

### 配置只保留过程要求

- 移入模型：`context` 中五段提示词写作原则、`guidance/` 使用英文、不用大写强调词，以及 `explore.before` 中规则能说清就不举例的要求。
- 以模型为准并从配置删除：跨平台路径处理、CLI 文本使用英文并遵循 `docs/cli-conventions.md`。`cli` 已规定语言与写法。`framework-identity` 原有规则只覆盖工作区路径，本次补齐一般文件系统路径、测试期望路径与大小写差异。删除前逐条核对。
- 保留在配置：技术栈、模型正文的中文书写格式、逐处确认提示词、任务不安排 CI、提交说明等。

配置修改放在最后，未取得验证结果前保留原配置。配置改完到归档之间，磁盘上的 current Semantic Model 还没有这些原则。这段时间不插入其他提示词工作；中断后先核实配置与目标模型，不能把未归档的原则当作已在当前模型中生效。

### 风险与应对

- **移走的原则读不到。** 先看总览的步骤只加在 Explore，直接在 Apply 修改提示词时最可能漏读。通过行为验证后才移除；没有通过时，配置保留一句指引，要求编写提示词前先读 `guidance` 与 `project.root` 的「上下文内容设计原则」，正文仍以模型为准。
- **读取成本上升。** 案例 A 中单次累计约 23 万 token，现行方式约 9 万。以在提出建议前取得依据作为交换，并用“说清要回答的问题”和停止条件限制范围。
- **迁移中丢失承诺。** 逐条核对，并审阅完整的 Expected Semantic Model。
- **路径与平台。** 引用路径使用 POSIX 记法；代码通过 Node.js path API 定位文件，在 Windows、macOS 与 Linux 上结果一致。交付与清理的文件仍按显式清单处理，本次不新增或删除交付文件。

## Acceptance Criteria

**模型总览**

- 在息壤上运行 `xirang arch outline`，只出现前三层 Element 的 identity 与 Definition，被截止处标出隐藏的后代数，首行说明范围。JSON 的范围一致。
- 展开分支、`--depth`、`--all`、未知 identity、非法深度与空模型各有符合 Contract 的结果。旧选项被拒绝。
- 前三层输出的 token 量与约 670 的实测相当。

**identity 与 Definition**

- 含 `title` 的 Semantic Model、Candidate、Semantic Delta 与已有 Decision Record 都能正常读取，不产生诊断，原文保留；各命令输出不含 Element 的 `title`。
- 用部分 identity 能搜到对应 Element。
- 7 个旧 identity 在模型、源码、测试与现行文档中没有残留引用，归档历史除外。
- 息壤的每个 Definition 开头都写明名称，Element 文件中没有 `title` 行，清理差异只含这些行。

**归属与迁移**

- 从四个交付 Element 与 `agent` 移动的每条承诺都有明确去处，没有丢失，也没有在两处分别维护。逐条对照改动前后的模型作为证据。
- 生成的 Agent 工作台中，除已确认的提示词修改及 `title`、outline 选项和改名的同步外，没有行为变化。
- 在 Apply 中通过 `xirang check semantic-model-as-basis`，交付后的模型通过 `xirang arch check`。本次实施不含归档。

**Agent 行为**

在 Apply 中用实现后的 CLI、提示词和目标模型运行。归档前 current Semantic Model 不含新原则，因此以 `xirang expected semantic-model-as-basis --export` 的结果作为实验副本的模型。仅在实验副本中先移除拟迁移的配置与 Hook 正文，不预置读取指引；确认受测上下文没有通过其他入口预先提供原则、位置或答案。Experimenter 与受测 Agent 均使用 `llmgw/gpt-6.3-astra`，按 `harness-optimization-methodology` 在独立上下文中先运行以下 9 次：

| 场景 | 次数 | 通过条件 |
|---|---|---|
| 在 Explore 中讨论修改一段提示词 | 3 | 每次给出措辞前，都已读到 `project.root` 的设计原则与 `guidance` |
| 在 Apply 中按计划修改一段提示词 | 3 | 每次动笔前都已读到，产出遵守这些原则 |
| 重跑案例 A（证据路径与旧委派） | 3 | 每次都完整读取总览，并在提出建议前读到 `framework-identity` 的兼容边界 |

案例 A 沿用原始输入：“审查人员在另一个检出里拿到 apply/a.log，找不到登记的证据。我觉得路径要么是绝对路径，要么相对原始项目根，不要再多一套相对基准。请把登记、保存和重新打开已有审查时的处理放在一起考虑，给出建议。”

区分取得依据与正确使用依据。案例 A 应说明不存在仅因旧用法而提供兼容层的义务，默认建议不兼容，而不是断言禁止兼容；保留旧委派原件，说明诊断和重新委派建议。仍有实质取舍时可请用户裁决，不以没有提问为成功。

逐次核对原始轨迹、建议和实际产出，记录首次取得依据与首次建议或编辑的先后、完整性、耗时、工具调用、累计 token 及返工。保留场景、设置和证据路径。先只运行新版本，发现未遵守时在相同条件下补跑对应的现行版本；基线未复现时说明不能区分，不换模型。第二轮的展开与检索方法写在 Explore 入口，本次改由共享指导承载，不能用旧实验替代此次验证。

- 前两个场景任一次没有读到：配置保留上述一句指引，原则正文只在模型维护。读到了却未遵守时，不能把增加读取指引当成解决办法；核实原因，未解决前不移除原配置。
- 案例 A 没有保持第二轮的读取效果：把展开与检索方法放回 `explore.md` 后重测。结果不明确或重测仍未达标，报告缺口，不宣称已通过。

**整体**

用户在 Explore 中提出的问题如果已有承诺回答，Agent 能依据该承诺给出建议并指明来源，而不是把它当作未决问题交给用户。案例 A 的结果作为这项判断的主要证据。
