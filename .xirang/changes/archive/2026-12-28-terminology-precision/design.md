## Solution

### 与模型一致是共同要求，采用业内术语由项目选择

两件事的适用范围不同，所以分成两层。

- **核心，始终生效。** 同一事物出现两个名称，对任何项目都有害，由 `writing` 作为共同的写作要求规定。
- **扩展，可选。** 用业内术语替换用户的说法，会带来更多解释和提问，也可能触及项目自己起的名称，由新增的 `terminology-extension` 规定，项目自行启用。

两层同时生效时，先沿用模型的术语，再由用户决定是否更换。例如模型写“驱逐”，用户说“驱鸟”：写作时仍用“驱逐”并说明对应关系；自查前核对时指出业内叫“驱鸟”，用户同意后才改名。

核心与 `writing` 原有的“沿用原文，包括用户的原话”方向相反，因此明确两者怎样配合：保留句子，只替换指同一事物的说法。它不削弱对已确认措辞的保护，`agent` 与 `decision-record` 的相关要求不变。

核心只写进 `guidance/skills/common.md` 中仅供 Agent 的部分。公共基础同时供 Reviewer 和 Optimizer 使用，而它们不与用户对话，所以按 `guidance` 的分工不放在那里。`change-lifecycle` 的四个阶段和 `semantic-model-build` 都先取得 common，因此都能读到它。

### 内置扩展 `terminology`

扩展文件放在 `guidance/extensions/terminology/`，由 `extension.yaml` 声明：

| 挂接点 | 指导文件 |
|---|---|
| `explore.before`、`propose.before`、`build.before` | `terminology.md` |
| `explore.self-review.before`、`propose.self-review.before` | `self-review.md` |

选定术语放在工作开始时，赶在请用户确认内容之前。核对模型已有的术语单独放在自查之前，因为与其他工作混在一起时，`glm-5.3-flash` 只比较用户的说法与模型是否一致，没有比较模型与业内是否一致。

`extensions` 的规则决定了核对的边界：Build 没有自查的挂接点；返回探索不呈现 Design Summary，由 Propose 自查前核对；普通修订不做完整的一致性检查，也就不触发核对。

### 内置扩展由一份名单确定

现有实现有几处直接写死 `git`，分别决定扩展目录在哪里、声明名是否合法、来源类别和安装哪些文件。改为由一个常量列出全部内置扩展名，各处都以它为准，不从目录内容或名称格式推断。实现约束如下：

- `extensions` 中与内置扩展名完全相同的值指内置扩展，区分大小写。其他值仍按路径定位。`./terminology` 指项目自己的目录，项目扩展也仍可声明名称 `terminology`，只要在启用集合中唯一。
- `xirang setup` 安装名单中的全部扩展，不论是否启用。`xirang update` 仍不安装、不刷新扩展。
- 默认启用列表保持 `[git]`。如果默认启用 `terminology`，没有写 `extensions` 的项目升级 CLI 后会因缺少扩展文件而读取挂接点失败，工作随之停止。用户的 21 个项目中有 18 个属于这种情况。
- 内置扩展缺少声明或指导文件时，读取挂接点、`xirang config check` 和 `xirang extensions check` 都给出可以直接执行的恢复命令 `xirang setup --tools none`。已在临时项目中核实：它补装扩展文件，并照常把共享指导同步到当前 CLI 版本，不改项目配置，也不改写已安装的工具文件。升级 CLI 后仍应先运行 `xirang update`。
- 用户能从 `xirang config` 对 `extensions` 的说明和 `.xirang/hooks.md` 查到可用的内置扩展名，不必先知道它存在。写出的 `extensions` 会取代默认值而不是与它合并，所以启用示例一律写成 `[git, terminology]`，并说明这一点。
- 用 Node.js 的 `path` 拼接本地路径，沿用现有的真实路径比较识别同一目录的不同写法。Windows、macOS 和 Linux 没有新增的差异。

同步更新 `docs/cli.md`、`docs/customization.md` 对内置扩展的安装、启用和刷新说明，重新生成本仓库受管的 Agent 工作台和扩展文件。本次不改本仓库的 `.xirang/config.yaml`，是否在息壤自身启用扩展由用户另行决定。

### 统一描述模型内容的用词

用词以已绑定的 `terminology-precision.md` 中 `vocabulary` 条目为准。“概念与规则”“概念或机制”等并列说法改称语义；规则和机制只用于说明 Contract 怎样书写、Section 怎样划分。

- `hierarchical-elements` 和 `model-authoring` 各有一个 Section 改名，`section` 更新链接文字。改名在 Semantic Delta 中是移除后新增，因此 `model-authoring` 的「归并共同的语义」会排到 Contract 末尾，内容和约束力不变。
- `docs/glossary.md` 的“通用用词约定”登记这四个词。
- `docs/reflection/` 和归档中的旧说法是历史叙述，保持原样。

### 工作指导的定稿依据

下列位置采用 `terminology-precision.md` 中相应条目的确认原文。实质改变定稿须重新取得用户确认。

| 源码位置 | 条目 |
|---|---|
| `guidance/skills/common.md`：“Repair format errors …” 一段之后、“### Decisions” 之前 | `core-wording`，位置依据见 `core-rule-placement` |
| `guidance/extensions/terminology/terminology.md`（新增） | `extension-wording` |
| `guidance/extensions/terminology/self-review.md`（新增） | `self-review-wording` |
| `guidance/references/model/authoring.md` 第 10、14、16 行 | `authoring-other-lines-wording` |
| 同一文件第 36 行 | `authoring-line-36-wording` |
| 同一文件第 40 行 | `authoring-line-40-wording` |

### 依据与限制

各轮实验见记录中的 `experiment-round-1` 至 `experiment-round-3`。都是小样本，只覆盖 Explore，没有覆盖 Propose 和 Build。

| 部分 | 已有依据 | 尚未验证 |
|---|---|---|
| 核心 | 43 个 Element 的模型上，现行指导 3 次混用 2 次，实验草稿降到 1 次；说明对应关系从 0 次升到 2 次 | 定稿把 Agent 自己的表述也包括在内，并新增替换用户原话中术语的一句 |
| 开始时选定术语 | 用户嫌太官方时，保留术语和条件从 1/3 升到 3/3；三道外行描述题中有两道写出了术语 | 定稿只统一了用词，不再重测 |
| 自查前核对 | 三版写法都是 0/3 主动询问；用户了解后接受，不作为门槛 | 针对三处失败收紧后的效果 |
| `authoring.md` 第 36 行 | 原句使完整归并从 0/2 升到 2/2 | 改用 semantics 后的句子 |
| 安装、启用与送达 | `git` 扩展已有先例；同一指导文件声明在多个挂接点，已实测送达 | 名单扩展到第二个成员后的程序行为，由自动化测试验证 |

风险与应对：

- **误并相近的概念。** 用户说的“突然断电”与模型的“欠压保护”触发条件不同。核心要求不清楚时先询问，实验中 3 次都区分开了。
- **沿用已有的口语名称。** 没有启用扩展时，核心会让模型中不专业的名称继续存在。启用扩展后才会提出更换。
- **启用时误停 `git`。** 没有写过 `extensions` 的项目如果只写 `[terminology]`，Apply 不再选择隔离方式，归档后也不再合并。`project-config` 写明列表不与默认值合并，说明和示例都同时列出两者。
- **启用却没有安装。** 所有阶段都会因读取挂接点失败而停止。诊断直接给出恢复命令。
- **提问变多。** 自查前要求有差异就提出，可能问到用户并不想改的名称；即使用户已授权继续实施，Propose 也会在自查前停下等待答复。用户明确决定保留的术语不再询问，扩展可以随时停用。

没有采用的做法及理由见记录的 `resolve-term-before-confirmation` 与 `rename-check-options`。其中“用户要求时才检查用词”已由用户排除。

## Acceptance Criteria

### 与模型已有的术语保持一致

- 从 common、四个阶段和 Build 的入口都能取得核心要求，不论是否启用扩展。Reviewer、Optimizer 和 Experimenter 的制品不含它。
- 用 `glm-5.3-flash` 重跑第三轮的 43 个 Element 场景 3 次，使用定稿生成的完整 Agent 工作台，不启用扩展。正文混用“通话”和“会话”不超过 1 次。超过时停下，与用户讨论。

### 可选地采用业内既定的术语

程序行为用自动化测试验证：

- 新安装和对已有工作区重跑 `xirang setup` 后，两个内置扩展的文件都存在，默认启用列表仍为 `[git]`，已有配置不变。
- `extensions` 加入 `terminology` 后，「内置扩展 `terminology`」所列五个挂接点送达相应指导，来源标为 `terminology`，类别为内置。其他挂接点没有它的内容。从列表移除后都不再送达。
- 启用内置扩展但缺少声明或指导文件时，读取挂接点、`xirang config check` 和 `xirang extensions check` 都报错并给出恢复命令，执行后恢复正常。`git` 与 `terminology` 表现一致。
- `terminology` 与 `./terminology` 分别指内置扩展和项目目录；同时启用内置扩展和指向其目录的路径时报告重复；内置扩展目录中的声明改名时报告名称不符。
- 从 `xirang config`、`.xirang/hooks.md` 和现行文档能查到两个内置扩展名以及怎样同时启用，并知道只写 `[terminology]` 会停用 `git`。

用 `glm-5.3-flash` 跑“驱逐”场景 3 次并启用扩展，记录它是否在 Design Summary 之前询问改名，不作为通过条件。

### 统一息壤描述模型内容的用词

- 指导源文件、生成的 Agent 工作台、Expected Semantic Model 与 `docs/glossary.md` 对这四个词的用法一致，不再用并列说法称呼模型内容。历史材料除外。
- 用 `llmgw/gpt-6.2-sol` 重跑上一个 Change 的取件题 2 次、剧场题 1 次，三次都完整归并。任一次没有做到就恢复第 36 行原句，并向用户说明这一处没有统一。

### 实测的共同要求

三组共 9 次会话，都使用六处定稿全部落实后生成的同一版 Agent 工作台，避免各处单独有效、合在一起却互相影响。材料位置、判定口径和被测 LLM 见记录的 `acceptance`、`experiment-plan` 与 `experiment-round-3`。复制到新的空目录中运行，不改动原有日志。指定的 LLM 不可用时报告缺口，不自行更换或补跑。
