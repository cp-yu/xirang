---
operation: MODIFIED
entity: element-declaration
identity: agent-workbench-projection
kind: capability
parent: project-tooling-configuration
title: Agent 工作台投影与同步
definition: Agent 工作台投影与同步是息壤按所选 Agent 工具的能力生成和维护工作指导的能力。Agent 工作台包括公共与阶段 skill、Subagent 制品和共享 reference。该能力负责统一登记、工具适配、确定性生成、受管同步与一致性验证；具体角色执行和用户意图判断由相应参与者承担。
---

## MODIFIED Sections

### Section: Scope and Non-goals

Agent 工作台投影与同步 SHALL 按 tools 能力交付公共/阶段 skills、Subagent 制品和共享 references，并承担跨制品的登记、确定性生成、受管同步及一致性验证。用户负责需要其裁决的设计决定。Agent 负责整体推进，Agent 与 Subagent 按各自职责和授权执行具体工作；工作台只提供指导，不代替参与者判断或执行。

### Section: Business Logic

Agent 工作台 SHALL 从统一登记按工具能力生成各类指导，并在同步中保持内容一致性、用户边界及文件长度约束。

#### 统一登记与交付

setup/update SHALL 使用同一清单和共享生成流程交付 common、六个阶段 skills、适用 Subagent 制品及 references。阶段 ID 与 skill 名称/目录对应为 propose→xirang-propose、explore→xirang-explore、apply→xirang-apply-change、archive→xirang-archive-change、build→xirang-build、snack→xirang-snack，每个阶段登记一次。common 是公共入口，Reviewer/Optimizer/Experimenter 是 Subagent，不形成额外阶段；成员不由 profile 选子集，不另生成与其并列的命令入口。

完整批次 SHALL 按项目从公共、阶段及适用角色的登记取得所需 references，写入前统一校验名称、来源和工具中立性，一次同步实际内容。无工具只交付公共集合。各工具按显式元数据使用其调用语法与角色格式。工具阶段只处理自身 skills、适用角色和受管清理。产物只落在项目登记位置，不向外部工具主目录发布。各入口应能独立取得依赖，完整的 Agent 工作台不交付孤立的共享指导。单工具独立同步或局部工作流须自行保证其所需引用齐备，不依赖其他工具先安装。每次调用重新核对当前来源和目标，不沿用上次成功状态。

受管新增、覆盖、替换和删除 SHALL 按显式登记名称及受管依据定位，保留用户文件，不按前缀、glob 或名称模式猜所有权。工具能力、安装路径和格式由显式元数据提供；跨平台通过路径 API 定位逻辑等价的文件。

工具特有改写 SHALL 在共享管线按制品类型、适用条件、阶段和优先级确定性执行。支持 skills 的工具直接生成 skills，skill 变换不调用 command adapter；生成入口不独立实现隐式改写。

#### 内容分工与一致性

common SHALL 由公共基础与 Agent 部分组成：公共基础提供 Philosophy、统一语义依据、identity 基本约束、改进与实施目标的区分、流程裁量边界、加载复用、大输出处理、配置使用核心、context 查询；Agent 部分提供阶段选择、当前阶段的行动与反馈边界、用户权限与回合推进（决策分级、授权原则、阶段计划确认、已有工作的复用、修订或重做、委派接续、推进与停止）、写制品前的配置规则入口及配置修改入口。Agent 读取完整 common；Reviewer、Optimizer 制品在生成时内联公共基础，不加载 common。用户可从 common 选择阶段，也可直接进入阶段并补齐 common；保留已选阶段，不循环加载。阶段 skills 承担各自入口和推进，Subagent 制品承担完整角色定义，references 承担完整专项指导。

内置 references SHALL 唯一交付于项目根 `.xirang/references/<组>/<名>.md`，各工具目录不复制内容。为所选工具生成的 Agent 工作台使 Apply 与适用的 Reviewer 制品按工作条件指向同一项目根的诊断和代码退役 reference；Propose、Apply、Reviewer 与 Optimizer 可从各自的使用处取得统一的期望模型读取指导。受管交付不表示在阶段或角色入口预读。语义写作、默认分解方法、方法编写、实施与证据评价的共享指导（含测试质量和代码设计）、制品写作配置规则、配置修改、实验路由、Decision Record 机制和 Quality 指导各有唯一来源。动态数据分别通过 config project、status、quality status 查询；Agent 工作台按决策点通过 `config project --read` 取得普通修正复审与优化后复审指导；同一字段的默认文件虽由公共清单交付，不在 common 预读。静态复用不取消模型、Record、配置、Git 或 Quality 的适用状态检查。

同一执行者在同一项目中可复用仍然有效且可用的指导。更换执行者、上下文丢失或指导变化时，重新取得所需内容，不无条件预加载全部指导。配置修改 reference 为 `.xirang/references/configuration/edit.md`，common 在用户修改请求时引导加载。更新保留项目方法、用户文件及显式 decomposition、correctionReview 与 optimizationReview 值。

同一规范内容的工具投影 SHALL 行为等价，源模板与生成面同步。验证检查工作流登记、目录、导出、入口、公共依赖、读取路由、停止条件、权限和交接；普通散文或标题顺序不替代行为依据。

#### 文件长度

生成的每个 workflow SKILL.md SHALL 不超过 20,000 个字符，每个 reference 不超过 12,500 个字符。字符按 Unicode 码点计数，逐文件计算、覆盖所有已定义工具变体。超限诊断按文件与变体报告实际字符数、限值和超出量，按字符数降序；同文件同长度变体合并，不同长度分别列出。拆分/精简保持协议及可达入口，长度通过不证明行为改善。

公共、阶段和 Subagent 制品 SHALL 从 hook 表交付各点的读取指令：每个显式读取点都在登记位置生成读取指令，与扩展是否启用、该点是否有内容无关，阶段只读取本阶段的点，Reviewer、Optimizer、Experimenter 制品只读取自身角色点，不把内容复制进 Agent 工作台或模型。受管生成继续按显式名称登记替换，在 Windows、macOS、Linux 上保持相同语义。

公共入口 SHALL 使使用 CLI 的 Agent 能按需取得同一份命令使用指导。日常操作采用可直接阅读的调用，显式保留决定信息范围的选项；需要程序消费时可选 JSON。安装与更新按相同登记交付。

### Section: Edge Cases and Exception Handling

生成与同步 SHALL 对工具配置和能力定义不匹配给出可操作错误。不支持 Subagent 制品的工具不生成该类型，但仍交付支持的 skills/references，Project Build 不因缺少 Subagent 制品受阻。未登记或缺少受管依据的用户文件不得删除或覆盖；同名不构成所有权。不可用或失效指导不能凭已加载的历史记录替代，应重新取得所需内容。超限文件须明确报告，不能以目录总字符数掩盖单文件问题。

登记冲突 SHALL 在写入前指出来源。共享目录不得经链接写入；共享交付受阻时不发布依赖它的 Agent 工作台。批次允许保留已成功的写入，工具级失败分别报告；所需替代内容未就绪时保留仍有用的旧指导。重跑以实际状态补齐。

### Section: Key Examples

#### 统一 Agent 工作台的固定成员

对同一工具配置执行 setup/update，得到 common 和六个精确 skill 名称，包括 xirang-apply-change、xirang-archive-change；支持 Subagent 制品的工具另有三个角色，入口均可解析。

#### 工具变换与用户文件

同输入及工具定义生成同内容；匹配变换不影响其他工具。目录中同名非受管用户文件保持原样，自定义 decomposition 值不变。

#### Reference 唯一与按需加载

普通读取配置直接使用 common；用户要求修改时加载项目根 edit reference。各工具均定位同一个可读 reference，不产生目录内副本。

#### 独立文件限值

skill 为 20,000 个字符，reference 为一行 12,500 个字符时均通过；在该 reference 末尾再加一个字符，只报告 reference 超限 1 个字符，不把两文件相加。

#### 变体分组

Explore 的 default/claude/codex 均为 20,341 个字符时合并报告，超限 341 个字符；Propose 的 claude/codex 为 20,404、default 为 20,380 个字符时分别报告超限 404 与 380 个字符。

#### 不支持 Subagent 制品的工具

工具只支持 skills：仍交付公共和阶段指导，Build 可通过 Candidate 编写、校验、确认与提升推进。

#### 跨平台 hook 读取指令

Windows 与 POSIX 的工具目录分隔符不同，但六个阶段的 `.before` 均有内容时，生成的六个阶段入口各自读取本阶段的点；Agent 工作台按平台路径 API 定位，用户自定义未登记文件不受修改。

#### 公共基础内联到 Reviewer 与 Optimizer 制品

对支持 Subagent 制品的工具执行 setup/update：xirang-reviewer 与 xirang-optimizer 制品包含与 common 公共基础相同的规则内容，不含加载 xirang-common 的指令，也不含阶段路由或用户权限与回合推进；修改公共基础源后 update，common 与两个角色制品同步变化。Experimenter 制品不含公共基础。

#### 读取命令构成可达入口

修正指导能通过 `--read correctionReview` 取得默认文件。若优化步骤误用同一字段，虽然两份文件都已安装，优化后复审指导仍不可达，验证须报告缺口。项目单独指定两份其他文件后执行 update，路径与文件保留，各入口读到自己的内容。

#### 刷新同一 Agent 工作台

用户选择的工具上已有受管的 Apply、Reviewer 和 Optimizer。刷新后从实施、处置和优化分别能取得相应指导，角色交付格式与 CLI 一致，现行 Agent 工作台不依赖受管旧指导。用户设置的角色模型、同目录未登记的参考文件不变。

#### 全工具与独立交付

Windows 与 POSIX 上对全部支持工具依次安装、普通更新、强制更新。每次共享规划、登记校验与内容同步各一次，不随刷新工具数增长。项目内实际入口与各工具登记完全一致，无已退役入口；外部空 `CODEX_HOME` 仍为空。每个 skill 和适用角色分别可取得其依赖，完整集合无孤立指导，工具内无副本。

在各自的空项目单独安装 Claude、Pi、Codex、OpenCode 或仅支持 skills 的 Cursor，分别得到 `/`、`/skill:`、`$`、中性和中性调用方式，前四者角色分别为 Markdown、Markdown、TOML、Markdown，最后一种不产生角色；每次都能独立取得所需指导。

### Section: 指导源文件与组装

息壤交付的静态指导正文 SHALL 以随安装包发布的 Markdown + YAML frontmatter 源文件维护，代码只负责读取与组装，不内嵌正文。源文件位于安装包 `guidance/` 下：`skills/<skill>.md` 对应 common 与各阶段 SKILL.md，`agents/<agent>.md` 对应 Subagent 制品，`references/<组>/<名>.md` 一一对应交付的 `.xirang/references/<组>/<名>.md`（含 `artifacts/` 下各制品写作指导），`fragments.md` 集中多处复用的短片段并按名称区分。一份交付文件对应一份源文件；只用一次的内容直接写入使用它的源文件；frontmatter 承载名称、描述等结构化信息。

正文 SHALL 以单独成行的命名占位（如 `{{model-context-entry}}`）引入共享片段或程序生成内容，名称经代码中的显式清单解析为 `fragments.md` 中的片段或生成函数；不使用 HTML 注释或路径 include 表示引用。必须与代码保持一致的内容（如 Quality 命令及委派输入、各角色交付形状、阶段表）SHALL 由程序生成，不另建源文件。common 公共基础作为 `fragments.md` 中的共享片段维护，由 common 源与 Reviewer、Optimizer 源以占位引入，同一内容只维护一份。Reviewer、Optimizer 和 Experimenter 通过同一个 `delegated-responsibility` 片段取得委派职责：即使上下文中没有项目术语表，每个角色也能从自己的入口辨认自己是接受委派的 Subagent，Agent 是委派方。角色行动与反馈遵循 [Subagents](element:subagents) 的职责边界。Agent 的阶段职责在 common 的 Stage entry 处交付。跨角色共用的较长规则（如编码共享规则）交付为 reference，由片段给出一行读取触发，而不是把正文内联进多个制品。源文件 SHALL 以 Node.js path API 相对安装包根定位，在 Windows、macOS、Linux 上一致。

- 源文件引用清单中不存在的占位名：生成失败，报告源文件与占位名，不交付含未解析占位的内容。
- 清单中某条目未被任何源文件使用：一致性验证报告该条目。
- 交付正文引用的 `.xirang/references/` 路径不在交付集合中，或完整的 Agent 工作台的某份交付 reference 未被任何 skill、Subagent 制品或 reference 引用：一致性验证报告该路径或 reference。对通过 `config project --read` 取得的默认指导，按实际字段和其登记路径核实引用；文件存在或登记在交付清单内本身不能证明入口可达。
- 源文件缺失或不可读：报告该源文件路径，不以空内容代替。
- `fragments.md` 中只有显式清单登记的片段名构成片段分隔；片段正文中的其他标题（包括形如片段名的小写二级标题）原样属于该片段，不截断片段。登记的片段缺失或同名片段重复时生成失败并报告片段名。

- **片段内部标题不截断内容**
  - 公共基础片段内有一个未登记为片段名的二级标题 `## reuse`，其后还有大输出、context 查询与 Hook 作用域规则
  - common、Reviewer 与 Optimizer 制品都完整包含该标题及其后的全部规则
