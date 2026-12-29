## Solution

### 先确定模型表达和交付边界

按一个 Change 交付 `semantic-model` 的表达与读取。延续项目使用的 TypeScript、Node.js、ESM、Commander.js 和 pnpm。先统一完整模型与 Semantic Delta 的解析、合成、比较、校验和写回，再让查询及使用它们的工具共享同一份有效结果。无需在两次交付之间保留一套临时查询。

`model-structure` 用两个分区区分 Markdown 和 YAML。`hierarchical-elements`、`element-declaration`、`element-contract`、`section` 和 `example` 分别规定层级、声明和规范内容。去掉 Element Kind 后，每个 Element 都有自己的 Contract，Project Root 不需要额外标记。`model-authoring` 把多视角分析与实际分解分开：`change` 由 Change Plan 和 Semantic Delta 构成，`change-lifecycle` 虽然也是它的子级，却不是第三个组成部分。共同的行为要求放进合适的 Contract，不把类别要求转嫁给标签。依 `model-maintenance` 复核受影响的整体语义和仍在别处生效的引用。

`relationships` 同时说明关系词汇和实例。文件按 Kind 归组，标识仍来自内容。声明可以独立存在；`semantic-delta` 分别表达声明操作和实例操作，避免删 Kind 时连带删除另一 Change 新增的实例。对照完整图校验而非只看动过的文件。相反，标签没有独立标识，按普通可选字段整体修改。查询、比较、指纹、记录核对和写回共享无序、忽略大小写的标签相等规则；仅大小写或排列变化不导致改写。不要把用于表达空查询结果的空列表规则套在缺省的 `tags` 上。不同 Change 整体替换同一集合时，较早写出的列表可能覆盖后来增加的标签。核对时要看当前基准和完整预期值，不另建逐项合并协议。

在 `change`、`change-lifecycle`、`semantic-delta`、`expected-semantic-model` 和 `semantic-delta-application` 之间统一分区、文件归属、操作前提和结果校验。同步 `definitions/change-artifacts.yaml`、状态、Hook、写作模板、修复示例及来源定位。完整模型检查全部 Section，允许由 Change 补齐或去掉基准中的空正文，不放宽基准的结构与引用校验。隔离样本中，旧校验允许删除唯一有效正文而只留下 HTML 注释；不能再让这样的结果通过。另一个样本中，把声明修改移到未识别目录后，校验仍通过而改动从两项变成一项。因此主动诊断退役分区内的模型来源、旧字段及错置记法，不把它们当作无关元数据。

`semantic-model-build` 先解决关键决定，按声明和层级、全部 Contract、关系声明与实例三步编写。分步检查、必要时回溯，最后完整校验和独立审查。`candidate` 对两个分区保留隔离、来源快照、精确版本确认、整体替换与失败恢复。`archive` 仍只交付选定 Change 的实际差异，写前核实基准与路径、写后回读，无关内容不变；声明与实例共用文件不能导致漏写、误删或回滚时丢失其他实例。

### 让读者按问题选择入口

`model-reading` 统一来源选择、充分性判断和无状态要求。沿用现有活动 Change 定位及编译能力，`--change` 每次明确指定，不从差异拼出模型。文本、Markdown（总览）和 JSON 使用同一语义投影；遵循 `results-and-diagnostics`。不把临时计算结构、遍历实现或差异库规定为长期约束。

1. 先使 `direct-connections` 的 Relationship 和 Relationship Kind 都能独立查询，再从总览移除 `--relationships`、`--metamodel`，不增加 `--kinds`。同时支持正反向正文引用，复用删除规划的引用识别规则，不从备注或关系定义推断依赖。
2. `model-outline` 给出祖先链和按需展开的层级；`element-retrieval` 从完整字段逐行找线索，按标识返回完整 Element。调用方可二次筛选，不让输出预算暗中限制检索范围。`project-config`、`workspace-and-configuration` 和 `workspace` 统一使用 `model.outline.depth`。保留 `config-command` 的未知键和无效值处理。
3. `model-neighborhood` 先限定可用连接，再按方向和跳数确定可达集合，返回最近距离与集合内的完整连接。基准模型中 `apply` 出向只有 5 条关系，沿出向发现的 5 个邻居与起点之间却有 9 条。不能拿子图代替直接查询，也不能按遍历方向裁掉子图中的反向关系。双向正文引用投影中，65 个起点里有 49 个两跳内可达至少 50 个其他 Element；默认只展开一跳、只沿 Relationship。相连不足以判定实际影响，且一条任意选取的最短路径可能掩盖其他依据，不提供专门路径算法。`element-removal-plan` 仍对照依赖的处理情况，不等于切换模型来源。
4. `model-diff` 只比较实际变化，按对象筛选与详略选择独立。`xirang show` 共用差异摘要和计数，`xirang check` 负责校验。`model-snapshot` 为确需文件的外部工具导出完整模型，不要求所有核对都落盘。`expected-semantic-model` 负责完整结果及其成立条件，不再组织检索用法。

七项检索都在 `xirang model` 下独立调用，默认读当前模型，换用预期模型给出 `--change <name>`。迁移调用方时，按实际要回答的问题选择，不做一对一改名：

| 需要的依据 | 新入口 |
|---|---|
| 层级位置、展开范围与根 Contract | `xirang model show-outline` |
| 文字或标签命中、指定 Element 的完整语义 | `xirang model search-elements`、`xirang model get-elements` |
| 有向实例、正文引用位置、项目的关系词汇 | `xirang model list-relationships`、`xirang model list-references`、`xirang model list-relationship-kinds` |
| 多跳可达范围和范围内的完整连接 | `xirang model show-neighborhood` |

`xirang model show-diff --change <name>` 比较两份模型，按需加 `--summary`。`xirang model export-snapshot <directory>` 导出一份模型。`xirang model check` 和 `xirang model plan-remove` 分别负责校验与删除规划。原 `arch-outline`、`arch-query`、`arch-search`、`arch-impact`、`arch-plan-remove` 的适用承诺按上述职责承接，移除这五个 Element，不沿用原有命令分组。

命令名称表达操作和对象，帮助说明参数、结果与约束，提示词只补充工作要求和判断依据。删除旧命令、旧选项及其调用；同步注册、帮助、诊断、文档、术语表和 `completion-command`。四种 Shell 只做基础补全，不为补全编译 Change。沿用 `project.root` 的跨平台与不采集使用数据要求；路径用 Node.js 路径工具处理，不拼接分隔符。快照按实际路径判定项目外位置，兼顾 Windows 跨盘、空格、大小写冲突与不可移植文件名，不覆盖已有文件。优先复用已有的常量、清单和显式查找；生成物逐名登记，不靠猜测文件名判断是否受管。

### 让各使用方保留同一份语义

- `decision-record`、`decision-record-operations`：第 6 版只比较明确确认的完整字段值；旧版自动补出的空 `elementKinds` 也不能迫使所有现存记录立即升级。只有列表有限识别旧版本；文件头或路径不可靠时仍报错。常规读写和绑定核对不能把未读正文当成已通过。真正需要时逐份受控修复，处理旧结构时核对仍有效的字段，保留原始依据，不能可靠映射就保留原件交用户裁决。
- 外部工具从完整前后文件微调，`semantic-delta` 负责从完整预期值恢复部分声明操作。`xirang show <change> --editor --json` 和 `xirang delta writeback <change> --source <path>` 同步两分区路径、条目定位、完整文件与可写字段。合并文件中未编辑的内容不能消失。保持最后一次成功写入生效，旧缓冲区可能覆盖后来的修改。同步 `integrations/nvim/`、`docs/cli.md` 和 `docs/cli-conventions.md`，不在模型中绑定编辑器实现。
- `guidance` 按 `context-design-principles` 组织。在 `guidance/` 源和项目分解方法中落实绑定的 `arch-relationship-metamodel-queries.md` 确认的 18 处修改。按其中的定稿原文与详略处理，特别是 `guidance-hierarchy-formation` 的合并版本、`build-model-notation-wording` 中允许空集合、`model-guidance-query-wording` 中的 diff summary，以及 `meta-guidance-specialist-knowledge` 的中文原文。CLI 引起的必要适配不改变角色职责。`agent-workbench`、`shared-references`、`skill-generation`、`subagent-generation` 统一生成和同步；旧 `model/expected.md` 只清理有受管依据的副本，保留同名用户文件。
- `explore`、`propose`、`change-authoring`、`apply`、`reviewer` 和 `optimizer` 从各自入口取得适用指导。完整预期总览不能被当前总览或差异摘要替代；保留各自的取数时机和范围。概念退役、改名或重定义还要查未改内容、关系定义及实例，不能仅凭 Element 命中判定完整。`tasks-document` 继续对已变更的 Section 和整项删除提供可定位的实施依据。

### 本仓库的自举顺序和限制

按绑定记录 `repository-model-format-bootstrap` 适用 `AGENTS.md` 的自举例外。旧 CLI 会因缺少 `entity` 拒绝新 Delta；隔离实测仍可取得状态、绑定与实施基线。状态可读不代表语义有效。让新工具配旧模型直至归档会阻断独立审查，延后生成工作台又与生成一致性冲突。因此不维护两套格式、临时兼容命令或旧版读取指导。

1. Propose 直接写新格式。旧 CLI 不能完成的项目先核对源文、操作前提、完整结果和结构；受阻校验移至新实现可用时。Apply 保留正常的实施基线和隔离要求，在实际实施检出中工作。允许中间提交暂时不能通过完整校验；中断后核实实际检出、工具和迁移进度再继续，不能把局部状态当成可交付结果。
2. Apply 建立可读的新格式基准。以迁移前的模型为依据，核实全部声明、层级、Section 和有向三元组。探索时 65 个 Element 已有 484 个 Section，32 条关系按 6 种 Kind 分组可以完整还原。移除退役字段与分类，保留原 `extends` 含义；按 `xirang-relationship-kind-meanings` 补齐 `constrains`、`consumes`、`produces`、`invokes`、`precedes` 的定义。调用不等于每次必调，顺序不等于禁止返回。将 `capability` 等仍适用的职责边界、处理机制、可观察结果和异常要求保留在相应 Contract，避免与本次 Delta 的完整 Section 替换冲突。上述操作仅改变记法和原有语义的载体。新读取层级、模型规则、工作指导规范、两条关系移除等仍由本次 Delta 表达，不提前应用。
3. 本仓库配置保留原深度。仅本次绑定记录适配第 6 版，保留决定、状态、有效结构、绑定、指纹和原提交标识，不用新基准掩盖偏移。另更新活动示例 `test-change-derived-view` 的计划与 Delta：保留新增 `test-entity`、伪代码、修改 `semantic-delta` 的 Definition、移除 `git-extension` 到 `apply` 的 `extends`，去掉新增分类，合写 `test-references` 及从 `test-entity` 到 `semantic-delta` 的实例。给新 Element 加「示例」标签和备注，让读者在预期模型中能按该标签找到它、读全内容，并将结果与同一 Change 的差异摘要和具体差异对照。核对示例在本次演进前后的适用性，保持活动、待办，不实施、不归档。其他既有记录、历史不改。
4. 在实施检出中构建并使用新的 CLI 和配套工作台，补齐延后的全部必要校验。仓库入口依赖构建输出，不能以源码已更新推定实际命令已切换。核实主执行者和独立执行者各自解析到的命令与受审版本一致。受审提交包含生成物与适配后的基准；独立审查按 `review` 和 `delegation` 核实实际提交，不能依赖主会话或日常安装的旧版。交付仍须另获授权，由新 CLI 正常归档，不安排归档后转换。

## Acceptance Criteria

### 简化 Semantic Model

- 用自动化测试与实际 CLI 操作证明，完整模型、Candidate、活动 Change 的两分区记法、校验和回读一致。能区分合法空模型、错置或退役来源、缺失 Contract、空正文与语义质量问题。补齐或删除空正文可以得到合法结果；保留空正文不能通过。核实标签缺省、空集合、删除和等价重排，关系声明与实例独立增删及新增依赖阻止不安全删除。
- 对照原始依据和完整预期结果，证明自举不漏失仍适用的语义、结构、引用或关系。核实 Candidate 审阅与保护、记录列举和逐份修复、确认字段核对、编辑器前后文件与微调、交付写入和失败恢复。无效输入、竞争修改和部分失败不得被当作成功，按各操作规则核实原件、残留及诊断。需要真实写入和交付验证的情形在隔离项目完成，不交付本次 Change。

### 重构模型检索体系

- 用同一问题分别核对两种来源的文本和结构化结果，覆盖未改动、新增、移除、同名、空结果和无效来源。能区分层级与构成、完整 Element 与命中行、直接参与与完整子图、真实方向与遍历方向、仅一种连接与混合遍历、完整规范与差异摘要。范围、内容、计数、顺序和错误符合相应 Contract，失败不回退。
- 核对局部上下文、空白、完整前后原文、快照内容及目录保护。实际调用与帮助、四种 Shell 补全、配置及示例相符。核实项目外路径与各平台适用的保护；无法直接验证的环境如实列明。

### 共同效果

- 用配套的新 CLI 核实本仓库 current Semantic Model、本 Change 完整 Expected Semantic Model、差异摘要和具体差异、绑定记录、示例、配置及全部活动 Change。检查从正常入口生成和更新的工作指导、受管清理及用户文件保护。分别核对现行文档、模板、工作台、帮助与补全、预期模型中的退役入口，历史证据单列。取得正常的完整独立审查，不能以静态核对或本次自举例外替代。
- 仅用新版，受测 LLM 固定为 `llmgw/gpt-6.2-sol`。两类真实任务各独立试跑 2 次，共 4 次，对照各自预期结果，不另跑旧版。第一类判断一次 Change 的实际影响，区分当前与预期、直接关系与间接关联，发现未改内容中仍适用的约束；第二类核对演进完整性，识别遗漏和多余修改，包括仅凭差异摘要不能发现的问题。
- 先依据完整意图和规范确定预期，固定设置和可比条件，独立会话及副本，不给检索命令、操作路径或答案。保留每次实际入口、工具可见结果、首次判断和最终成果，区分发现、取得、辨识与使用，核实漏报、误报和实际后果。按 `model-reading`、`guidance`、`evidence-and-diagnosis` 报告全任务调用、可取得的用量、耗时、补查、返工、用户投入及波动。历史已有工具两次返回原句而 Agent 仍漏报的反例，不能以返回成功推定任务有效。缺失或不可比的证据标为未验证，指定 LLM 不可用时不擅自替换。按任务判断能否以合理成本自主取得充分依据并正确完成工作，不要求 token 净降、统计优势或优于旧版。
