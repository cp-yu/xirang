---
entity: element-declaration
identity: agent-workbench
kind: capability
parent: guidance
definition: "Agent 工作台是息壤为项目所选 Agent 工具生成和同步的 skill、Subagent 制品与共享 reference。它让各工具用自己的调用方式和文件格式提供同一套工作指导，维护项目内的入口、依赖和受管文件。工作台提供指导，不代替用户、Agent 或 Subagent 作判断或执行工作。"
---

## Contract

### Section: 固定的入口与成员

`xirang setup` 和 `xirang update` 使用同一份登记。每个支持 skill 的工具都有公共入口 `xirang-common` 和以下六个[阶段与 Build 入口](element:skill-generation)。每个入口只登记一次，skill 名称也是目录名。

| 入口 | 标识 | skill |
|---|---|---|
| Explore | `explore` | `xirang-explore` |
| Propose | `propose` | `xirang-propose` |
| Snack | `snack` | `xirang-snack` |
| Apply | `apply` | `xirang-apply-change` |
| Archive | `archive` | `xirang-archive-change` |
| Semantic Model Build | `build` | `xirang-build` |

公共入口和 Subagent 不增加阶段。入口只通过 skill 提供，不能按偏好选取其中一部分。支持原生 Subagent 的工具另有 Reviewer、Optimizer 和 Experimenter 的[角色文件](element:subagent-generation)。未登记角色位置的工具跳过角色，不因此失败，仍可用 skill 和 [共享 Reference](element:shared-references) 完成 Candidate 编写、校验、确认与提升。是否只提供公共 reference，按[共享 Reference 的安装范围](element:shared-references)判断，不取决于工具自身的文件是否需要更新。

各入口传达什么、何时读取，见[工作指导](element:guidance)。安装指导不表示进入阶段或接受委派时就要预读。Agent 负责整体推进，按[决策分级](element:agent)把需要用户决定的设计取舍交用户裁决。Agent 与 Subagent 按各自职责和授权行动。

### Section: 项目内的安装位置

按 Agent 工具标识查明其能力、安装位置和格式。所有位置均相对项目根目录，按[共同的路径规则](element:results-and-diagnostics)定位，不向项目外的工具主目录安装。安装说明列出实际路径。

- 支持 skill 的工具登记基础目录，skill 安装在其中的 `skills/` 下。Claude Code、Cursor、Windsurf 和 Codex 的基础目录依次为 `.claude`、`.cursor`、`.windsurf` 和 `.codex`。
- 支持原生 Subagent 的工具另登记角色文件的安装目录、文件名和格式。Claude Code、Pi 和 OpenCode 使用 Markdown，分别安装到 `.claude/agents/<name>.md`、`.pi/agents/<name>.md` 和 `.opencode/agents/<name>.md`。Codex 使用 TOML，安装到 `.codex/agents/<name>.toml`，字符串经转义后仍能解析出原文。

工具配置与能力不符时，报告具体问题和处理办法。无法确定所选工具的 skill 目录时，该工具的 skill 生成失败，指出无法确定的目录，不猜测路径或改装到全局目录。

### Section: 定位和调用 Skill

调用提示只介绍全新安装后可用的入口。公共入口按上表定位所选 skill，直接进入某个 skill 时按已登记的公共名称补足依赖。工具按名称发现所需 skill，保留已选的阶段。通用文档使用实际名称或自然语言请求。用户用自然语言表达意图后，不必再输入调用语法。

只转换 skill 中按约定明确标记且已登记的阶段引用。按标识查表，不从标题或阶段名拼接。`[[skill:标识]]` 指向入口，`[[invoke:标识 实参]]` 表示调用，实参在 Markdown 渲染后仍可见。名称为 `<name>` 时：

| Agent 工具 | 引用方式 |
|---|---|
| Codex | `$<name>` |
| Claude Code | `/<name>` |
| Pi | `/skill:<name>` |
| OpenCode 及其他没有明确快捷语法的工具 | 指明名为 `<name>` 的 skill |

这些写法不依赖单独的命令文件。未登记的标识、误带参数的 `skill` 标记和普通文本原样保留。只按显式标记处理，不从任意 Markdown 代码、转义或嵌套示例中推断意图。

### Section: 交接与授权

调用引用只说明怎样找到和调用入口。完整交接指令用句子表达，与引用在触发条件、动作、实参和权限上相符。能找到入口不表示有权执行，按 [Agent 的授权规则](element:agent)和相应阶段的要求判断。

- [Propose](element:propose) 中设计问题的交接只写在该 skill 中。可直接裁决的留在本阶段，需要探索时在同一 Change 已授权的范围内返回 Explore，解决后继续。未决时暂停依赖该决定的写入，是否修改设计由用户决定。
- [Apply](element:apply) 向 Archive 的交接只写在 `.xirang/references/apply/output.md`。实施完成后，若用户已请求归档则进入 Archive。未授权时，末句给出 `xirang-archive-change` 和当前 Change 名，不列工具专属快捷命令。

### Section: 不同工具取得等价的指导

同一输入和工具定义生成相同内容。只按制品、适用条件、阶段和优先级应用明确登记的工具专属写法，只影响匹配的工具。源指导与各工具取得的内容同步，行为等价。阶段表、Quality 命令和委派输入、各角色交付格式与实际入口和协议一致。

各工具按明确登记的分工提供 Quality 指导：由 Agent 编排 Subagent 的工作。common 在阶段入口处说明 Agent 的职责。[Subagent 制品](element:subagent-generation)说明委派双方的职责。多个角色共用的较长规则，如共同的编码要求，放在 reference 中，各制品用一行说明何时读取。

公共入口说明 Hook 的使用方式。各阶段和 Build 的入口、角色制品及共享 reference 按[挂接点表和读取规则](element:extensions)在登记的位置生成指令，不取决于扩展是否启用或该处是否有内容。不把 Hook 正文复制进工作台或模型。阶段和 Build 只读各自的挂接点，三个 Subagent 只读各自的角色挂接点。

### Section: 指导内容完整可用

每份指导与安装包中相应的 Markdown 指导源文件一一对应。源文件缺失或不可读时，报告其路径，不以空内容代替。

- 引用未登记的占位名时，生成失败，报告源文件和占位名，不提供含未解析占位的正文。登记后没有任何指导源使用的名称也在一致性检查中报告。
- 登记的共享片段缺失或同名重复时，生成失败并指出片段名。只有登记的片段名分隔内容。片段中的其他标题及其后正文完整保留。
- 新装或更新后，每个 skill 和适用的角色从自己的入口都能取得所需指导。正文引用未提供的 `.xirang/references/` 路径，或完整工作台中有未被任何 skill、角色制品或 reference 引用的 reference 时，报告具体路径。通过 `config project --read` 取得的默认指导，按实际字段和登记路径核实。仅有文件或登记不能证明入口可达。

一致性检查核对登记、目录、对外提供的文件和入口、公共依赖、读取路径、停止条件、权限和交接。普通措辞或标题顺序不能证明行为等价。入口和指导可用不保证每个 LLM 在所有客户端和会话中必然遵循。

### Section: 同步、保护用户文件与失败恢复

每次安装或更新都重新核对当前来源和项目内的实际文件。一个项目的完整批次按公共入口、阶段和适用角色确定所需的 [reference](element:shared-references)，包括命令使用指导。写入前统一核对每份 reference 的来源，并按[共享 Reference 的检查规则](element:shared-references)检查相对路径和工具中立性。共享文件的确定、校验和内容同步每批各一次，不随工具数量增加。单独同步某个工具或只执行局部操作时，也要备齐它所需的引用，不依赖另一工具先安装。

共享目录不经符号链接写入。共享文件无法提供时，不发布依赖它的工作台。随后各工具只处理自己的 skill、适用角色和受管清理。

按明确登记的名称和受管依据决定新增、覆盖、替换与删除。名称相同、前缀相同或符合某种模式都不能证明文件归属。保留未登记或没有受管依据的用户文件，以及项目方法和显式的 `decomposition`、`correctionReview`、`optimizationReview` 选择。

所选工具完整同步后，项目内实际可发现的息壤受管入口与该工具的现行登记完全一致。`update` 跳过被用户内容占用的位置，不表示相应入口已经同步。批次部分失败时逐工具报告；`setup` 和 `update` 按[工作区的恢复规则](element:workspace)保留已成功的结果，其他批次也可保留已成功的写入。替代内容尚未就绪时，保留仍有用的原指导。重跑时按实际状态补齐。执行者遇到不可用或已失效的指导，按[读取失败与复用规则](element:guidance)处理。

### Section: 单个文件的长度

每个 `SKILL.md` 最多 20,000 个字符，每份 reference 最多 12,500 个字符。按 Unicode 码点计数，逐文件检查所有已定义的工具变体。

超限时按实际字符数降序，列出文件、变体、实际字符数、限值和超出量。同一文件长度相同的变体合并，长度不同的分别列出。拆分或精简后仍要保留协议和可达的入口；符合长度限制不证明行为改善。

### Section: Key Examples

#### 不同工具单独安装

在各自的空项目中分别安装 Claude Code、Pi、Codex、OpenCode 和只支持 skill 的 Cursor。前四者都有三个角色，Cursor 没有角色，各自都能独立取得所需指导。Claude Code 的 Reviewer 位于 `.claude/agents/xirang-reviewer.md`，不占用 skill 目录。Codex 的 Reviewer 和 Optimizer 位于 `.codex/agents/xirang-reviewer.toml` 和 `.codex/agents/xirang-optimizer.toml`，项目外空的 `CODEX_HOME` 仍为空。随后普通更新和强制更新都保持这些边界。

#### 标记和渲染后的实参

`[[skill:explore]]` 在 Pi、Codex、Claude Code 上分别显示 `/skill:xirang-explore`、`$xirang-explore`、`/xirang-explore`，OpenCode 提示使用名为 `xirang-explore` 的 skill。`[[skill:explore-extra]]`、`[[skill:explore demo]]`、`[[invoke:archive-preview <change-name>]]` 原样保留。

`[[invoke:archive <change-name>]]` 使用实际名称 `xirang-archive-change`，渲染后可见 `<change-name>`。同一工具上，用户只授权实施 `demo` 时，完成后末句只用通用写法提示 `xirang-archive-change` 和 `demo`，不自行归档。

#### 返回探索不扩大授权

OpenCode 中用户已授权 `demo` 的 Propose。为判断可行性返回 Explore 无需再请求阶段切换授权，改变已确认的设计前仍须取得用户授权。反过来，只授权 Explore 时，即使能找到 Propose，也不开始起草。

#### 片段中的二级标题

公共基础中有一个未登记为片段名的 `## reuse`，后面还有大输出、共同背景查询和 Hook 作用范围的规则。common 和 [Reviewer 与 Optimizer 的角色文件](element:subagent-generation)都完整包含该标题和后文。修改公共基础后，更新使三者同步变化，Experimenter 不因此取得公共基础。

#### 两个工具补齐相同的依赖

直接进入 Apply 时，Windows 和 POSIX 下的 Agent 工具分别按自己的安装位置找到 common。补齐后继续 Apply，都能从项目根目录读取同一份 `.xirang/references/apply/output.md`。普通项目配置查询直接按 [common 的指导](element:guidance)进行。用户要求修改配置时，各工具才读同一份 `.xirang/references/configuration/edit.md`，工具目录中没有副本。

#### 两份复审指导都已安装

修正后用 `--read correctionReview` 能取得默认文件，优化后却误用了同一个字段。即使两份文件都在，一致性检查也报告优化后复审指导不可达。项目分别指定其他两份文件后更新，路径与文件都保留，两个正确的入口各自读到所选内容。

#### 文件限值与变体分组

一个 skill 正好 20,000 个字符，一份只有一行的 reference 正好 12,500 个字符，两者均通过。后者再加一个字符，只报告该 reference 超限 1 个字符。

Propose 的 claude、codex 变体各有 20,404 个字符，default 有 20,380 个；Explore 的 default、claude、codex 各有 20,341 个。依次报告 Propose 两组超限 404 和 380 个字符，再报告 Explore 一组超限 341 个字符。
