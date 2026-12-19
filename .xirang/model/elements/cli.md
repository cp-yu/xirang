---
entity: element-declaration
identity: cli
kind: element
parent: interaction-surfaces
title: CLI
definition: CLI 是息壤的配置与确定性操作界面。它建立和维护息壤工作区、项目配置与所选 Agent 工具集成，提供模型与 Change 查询、状态管理、程序化校验、验证证据持久化及原子状态转换，并投影供 Agent 按需读取的工作指导、模板与 references。它负责可复现的操作和明确的结果与诊断，不替代用户授权或 Agent 的语义判断。
---

## Specification

### Section: 提供一致可复现的操作

CLI SHALL 管理工作区、项目配置与 Agent 工具集成，并为 Realization 提供结构化查询、状态管理、静态工作指导与模板的文件投影、程序化校验、验证证据持久化和原子状态转换。有效配置、Change 制品及推进状态、Quality 详情 SHALL 分别可由 config project、status --change 与 quality status 查询；CLI 以原始项目根定位共享 Exchange，支持在实际检出创建和读取委派、导入绑定提交的评价与交付，分开报告形成缺口、任务进度和质量事实。静态写作与推进指导 SHALL 由按需读取的 skill/reference 承载。

Agent 需要查询、校验、同步、提升或归档时，CLI SHALL 对相同有效输入产生一致结果，并以明确失败语义拒绝无效操作。

### Section: 保持 Agent 与 CLI 职责分离

CLI SHALL 负责可确定性复现的操作，SHALL NOT 替代用户授权或 Agent、Reviewer、Optimizer 的语义判断。

- **操作需要目标语义决策**

  - 输入不足以唯一决定目标层级或行为
  - CLI 报告问题而不创作或规范化语义

### Section: 从已安装运行时启动嵌入式 LikeC4

`xirang view` SHALL 在缺少 LikeC4 workspace 源码的部署安装中从随包发布的 LikeC4 dist 启动嵌入式浏览器服务，且 SHALL NOT 因缺少 workspace 源码或 tsx 而失败；在包含 LikeC4 workspace 源码的开发环境中，CLI SHALL 在任一 CLI runtime 包的源码新于其 dist 产物时以 tsx 从源码运行，否则 SHALL 使用 dist。

- **生产安装后启动浏览器服务**

  - 用户通过 `scripts/build_and_install.sh` 全局安装 xirang 后运行 `xirang view`
  - CLI 从随包部署的 LikeC4 dist 启动嵌入式浏览器服务
  - 不因缺少 workspace 源码或 tsx 而失败

- **开发环境 dist 陈旧回退源码**

  - 开发环境中任一 CLI runtime 包的源码新于其 dist 产物
  - CLI 以 tsx 从源码运行
  - 输出重建生产构建的提示

- **开发环境 dist 同步使用构建产物**

  - 开发环境中所有 CLI runtime 包的 dist 产物均不陈旧
  - CLI 使用 dist 运行

### Section: 配置 Web 监听地址

`xirang view` SHALL 接受可选 `--listen <address>` 并将该地址传递给嵌入式 LikeC4 服务；未提供该参数时 SHALL 保持 LikeC4 的默认本地监听策略。

- **从 Windows 访问 WSL 浏览服务**

  - 用户在 WSL 中运行 `xirang view --listen 0.0.0.0 --port 61000`
  - CLI 在启动前重新生成 LikeC4 缓存，并使服务监听 `0.0.0.0:61000` 以供 Windows 通过转发地址访问

- **未显式开放网络接口**

  - 用户运行 `xirang view` 且未提供 `--listen`
  - CLI 不注入监听地址并保留 LikeC4 默认绑定行为

- **自定义端口**

  - 用户运行 `xirang view --port 8080`
  - CLI 在端口 8080 启动浏览器服务
  - 输出服务器地址 `http://localhost:8080`

### Section: 提供 Neovim Change 审阅投影

`xirang show <change> --review --json` SHALL 只读编译当前 Semantic Model 与指定活动 Change，返回供 Neovim 审阅的结构化投影。有效 Change 的投影 SHALL 包含该 Change 四分区中实际存在的全部 Delta 源文件；每个源文件 SHALL 恰有一份对应的完整当前模型文件文本与一份完整 Expected Semantic Model 文件文本，并保留该模型文件中未参与变化的内容。源文件条目 SHALL 保留 entity、identity 与 operation 信息；Relationship 条目以 `source`、`kind`、`target` 三元组表达，不使用控制字符或前缀拼接的身份串。投影 SHALL 包含 Change 中实际存在的 `proposal.md`、`design.md`、`tasks.md` 文本。模型两侧文本 SHALL 使用同一确定性序列化方式；Relationship Delta 文件对应完整关系容器。该模式 SHALL 返回有效性，警告与错误进入 `diagnostics`，且 SHALL NOT 写入模型、Change 或临时文件。`--review` 是编辑器投影，只与 `--json` 一同使用；单独使用时 SHALL 非零退出并说明须同时指定 `--json`，不静默退回普通 Show。

- **读取有效 Change 投影**

  - 用户或插件运行 `xirang show sample --review --json`
  - JSON 的 `data` 按 Delta 源文件返回一组 source，每组包含该文件的 entries、单份完整 `before` 文本与单份完整 `after` 文本，以及存在的 Plan 文件内容、valid 状态；警告和错误进入 `diagnostics`
  - 同一 Delta 源文件中有多个 entries 时，仍只返回一份 `before` 与一份 `after`
  - 未变更的 Section 与其它文件内容继续包含在完整模型文件文本中
  - ADDED 对象在当前侧以空内容表示，REMOVED 对象在目标侧以空内容表示
  - 不存在的 Plan 文件不出现在 Plan 文件集合中

- **Relationship Delta 文件含多条操作**

  - 一个 `relationships/<kind>.yaml` 包含同一关系容器中的多条 Delta 操作
  - 当前侧与目标侧分别返回完整关系容器内容，不只返回 Delta 中的关系条目

- **Change 无效**

  - Change 编译不能形成有效 Expected Semantic Model
  - 以非零退出码和 `diagnostics` 报告无效，且 SHALL NOT 将部分模型内容作为可审阅的有效目标返回

- **保持普通 Show 输出不变**

  - 用户运行 `xirang show sample --json` 而未指定 `--review`
  - CLI 返回普通 Show 的概况、对象级改动列表与 proposal，警告和错误遵循统一 JSON 诊断规则

- **未带 JSON 的审阅请求**

  - 用户运行 `xirang show sample --review`
  - 非零退出并说明 `--review` 须与 `--json` 一同使用，stdout 不输出 proposal

- **审阅投影不改变持久状态**

  - 用户或插件请求审阅投影
  - Semantic Model、Change 与 Plan 文件保持不变
  - CLI 不创建审阅 artifact 或临时文件

### Section: 写回 Neovim 的目标模型微调

CLI SHALL 提供独立的结构化操作，将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change Delta。该操作 SHALL 只应用 Element Declaration 的 `definition` 与其 Contract Sections 的变化；其它 Declaration 字段及其它实体的编辑 SHALL 被忽略，并在结构化结果中逐项列出被忽略内容。CLI SHALL 保留同一 Delta 源文件中未受支持编辑影响的既有 entries，不得将模型投影原文直接覆盖 Delta 文件，也不得修改 Formal Semantic Model。

写回 SHALL 在内存中生成候选 Delta 并编译、完整校验 Change；只有目标内容通过校验后才可原子替换对应 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件 SHALL 保持不变，并返回结构化诊断。操作 SHALL 不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

- **写入 Element Definition**

  - Neovim 提交一个 Element 的 Expected 文件，且只改变 `definition`
  - CLI 写入携带完整目标 Declaration 的 `MODIFIED` Entry
  - 用户提交的 `identity`、`title`、`kind`、`parent` 等不支持字段 SHALL NOT 覆盖既有 Expected 值

- **微调、增加或移除 Section**

  - Section 名称不变而正文或 Acceptance Cases 改变，包括删除其中一部分内容
  - CLI 写入该 Section 的 `MODIFIED` Entry
  - 用户新增一个 Section
  - CLI 写入 `ADDED` Section Entry
  - 用户删除整个 Section
  - CLI 写入 `REMOVED` Section Entry
  - 用户修改 Section 标题
  - CLI 写入旧标题的 `REMOVED` 与新标题的完整 `ADDED` Section Entries

- **忽略不支持字段并保留受支持编辑**

  - 同一次提交同时修改 `definition` 或 Contract Sections，以及 `identity`、`title`、`kind`、`parent` 或其它不支持内容
  - CLI 只应用受支持的修改，并在 JSON 结果的 `ignored` 中逐项报告被忽略的字段；不支持字段对应的 Expected 值保持原样
  - 若没有受支持的语义变化，Delta 保持不变，结果为 `changed: false` 且仍报告被忽略内容

- **拒绝无效目标**

  - 候选 Delta 无法形成完整有效的 Expected Semantic Model
  - CLI 返回错误诊断且原 Delta 文件逐字节保持不变

- **避免部分写入**

  - 候选通过完整 Change 校验后执行 Delta 文件替换
  - 替换失败或过程中发生写入错误
  - 原 Delta 文件保持完整，且不留下可被解析为活动 Delta 的部分内容

- **跨平台定位与写入源文件**

  - Neovim 回传审阅投影给出的 Delta 源文件标识
  - CLI 通过 Node.js path API 将其解析到指定 Change 目录下的受控源文件；Windows、macOS 与 Linux 均不得因路径分隔符差异改变 containment 或定位结果

写回成功 SHALL 以 0 退出。JSON 成功时 `data` 为 `{change, source, changed, ignored}`：`changed` 表示本次是否实际改写 Delta 源文件，`ignored` 为 `{scope, name, reason}` 列表，`scope` 取 `field`（被忽略的 Declaration 字段）或 `source`（整个非 Element 源文件的编辑），无忽略项时为空列表。默认文本在没有忽略项时静默，有忽略项时逐条列出。失败 SHALL 非零退出并通过相应模式交付诊断，原有原子写入及无效输入保护保持。

### Section: 统一结果与诊断通道

一次性命令 SHALL 按单次调用交付结果，退出码 0 表示调用成功，非零表示调用失败，保留各命令的退出码分类。业务对象是否有效、就绪或本次已变更，按命令结果判断。默认模式以 stdout 提供请求数据和必要结果，以 stderr 提供诊断及必要引导；无结果、无诊断且无需引导时成功静默。默认输出 SHALL 足以直接完成对应工作流。

**项目根。** 需要项目的命令 SHALL 以当前工作目录为项目根，不向上查找。当前目录没有 `.xirang/` 时 SHALL 报 `PROJECT_ROOT_NOT_FOUND` 并非零退出，不以默认值或空结果继续；通过 Node.js `path` API 逐级向上找到最近的 `.xirang/` 时，诊断给出其所在目录作为提示，但不切换根。全局工具配置（`config path/list/get/set/unset/reset/edit`）、`setup`、`completion`、`--help` 与 `--version` 不受此检查。Windows、macOS 与 Linux 的判定与提示一致。`xirang update` 只刷新当前项目根；可省略路径或传入 `.` 等规范化后仍为当前根的路径。显式路径指向其他目录时 SHALL 在任何刷新前报 `INVALID_ARGUMENT`，提示切换到目标项目根后运行。

**JSON 外层。** JSON 模式（支持的 `--json` 及等价 JSON 格式选项）SHALL 将整个 stdout 编码为单个可直接解析的对象，CLI 诊断不另写 stderr。命令行中出现 `--json` 即按 JSON 模式交付，包括它位于需要取值的选项之后、参数解析失败或提前失败的情形；选项缺少取值时报 `INVALID_ARGUMENT`，不把 `--json` 当作取值。对象为 `{success, data?, diagnostics?, guidance?}`，不含版本标识：

- `success` 为布尔值，当且仅当退出码为 0 时为 true。
- 有业务结果时以 `data` 承载所请求的完整范围与类型，包括数组、标量和有效空集合；无结果时省略。不能以通用回执替代实际数据。
- 有诊断时以 `diagnostics` 一次交付，无诊断时省略。
- 命令随成功结果附带的追加指导（如 hook 点内容）以 `guidance` 交付，每项注明所属点与各来源内容，不放入 `data`。
- 检查类命令（`check`、`arch check`、`record check`、`extensions check`、`candidate check`）在 JSON 中 SHALL 按各自命令与模式在 `data` 中返回校验结论。批量 `check` 返回 `total`、`passed` 和 `failed`；其余校验返回 `valid`，并按各自协议提供检查范围、计数或分项结果。校验不通过时非零退出，仍返回相应的汇总或 `valid: false` 及适用结果。没有 `data` 只表示调用本身未能完成。

**信息分层。** 结果中的每类信息 SHALL 放在固定位置，同一字段名在同一命令中只有一种含义：

| 性质 | 位置 |
|---|---|
| 当前或目标状态与内容 | `data` 中按对象组织，每段正文只出现一次 |
| 变化 | `change`，只描述变化了什么，只有变化部分带 `before` |
| 导航（parent、children 等） | `hierarchy`，注明依据（如 `basis: "expected"`），不表示变化 |
| 实际生效范围与截断 | `scope`，以及 `result: {total, returned, limit, truncated}` |
| 流程中的阻塞项（blocked、漂移、待办） | `data.blockers`，每项 `{code, message, ids?, owner}`，`owner` 由 code 确定 |
| 调用本身的问题或使 `data` 不可靠的情况 | `diagnostics` |

**用词。** 输出 SHALL 沿用模型源文件的词汇：对象类型为 `entity`，身份为 `identity`，需消歧时写作 `<entity>:<identity>`；`kind` 只表示 Element Kind 或 Relationship Kind；Section 标题为 `title`，计数为 `counts`。Relationship 一律以 `{source, kind, target}` 表达，文本写作 `source --kind--> target`，箭头为真实方向；反向遍历写作 `target <--kind-- source`；不得以控制字符或前缀拼接身份串。Delta 操作保持 `ADDED`、`MODIFIED`、`REMOVED`（选中而未改动的对象为 `UNCHANGED`），其他状态枚举用小写连字符形式。

**缺失、截断与部分结果。** 集合字段 SHALL 恒在，没有内容时为空列表。对象内可存在但本次未输出的内容 SHALL 以 `included: false` 显式标明，不以字段缺失表达；由命令选项控制的整块输出（如预览、路径、`--details` 明细）在未带选项时省略。截断的片段 SHALL 标明 `truncated` 与原长。调用失败时 SHALL NOT 交付看似完整的数据；命令允许交付的可计算局部结果须显式标明不完整。给出待办或未完成项的汇总时 SHALL 同时给出这些项的 id。

**诊断。** 每项诊断为 `{code, level, message, scope, affects?, suggestion?, cause?}`：

- `code` SHALL 取自一张显式登记的注册表，不使用 `COMMAND_ERROR` 等泛化代码；无法归类的意外异常使用 `INTERNAL_ERROR`。
- `code` 表示发生的事实，`level`（`error`、`warning` 或 `info`）表示它对本次调用的影响；同一事实在不同命令中可以有不同 `level`。
- `scope` 为 `{kind, ref, file?, line?}`，定位诊断所指对象与可靠位置。
- `affects` 列出受影响的 `data` 路径。
- `suggestion` 是字符串，只在有针对该问题的具体处理时给出；不以与问题无关的通用建议填充。
- 由同一根因引出的诊断以 `cause` 指向根因，不并列堆叠派生错误。
- 修复模板路径与给 Agent 的修复提示在一次调用中只出现一次。

**文本呈现。** 默认文本与 JSON SHALL 是同一数据的两种呈现，标签与 JSON 字段逐字对应，任一方不多出或缺少信息。首行说明结果是什么，有结论时同时给出结论。多行值缩进成块，不内嵌 JSON，不出现 YAML 锚点。诊断影响 `data` 时，stdout 末尾 SHALL 加一行 `# <N> <level>(s) affect <path> (see stderr)`；追加指导以分隔行标明不属于命令结果。

查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新身份、委派上下文与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置与 completion script 等必要结果 SHALL 按命令的实际交付职责返回。

CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。

长驻的 `xirang view` 不适用一次性结果封装；在服务就绪时立即交付实际地址，JSON 直接返回 `{urls}`，运行时诊断实时送往 stderr，不等进程结束，不追加一次性回执。

### Section: 保持非交互输出简洁

非交互调用 SHALL 不输出 spinner、加载进度、颜色装饰或成功装饰文本。真实警告、错误、必要后续凭据及显式请求的完整数据 SHALL 保留。显式请求详细信息时，输出 SHALL 仅展开该命令请求的范围，不因 --json 自动增加额外内容。

JSON 模式 SHALL 在选择、确认、读取人工输入或启动交互式编辑器之前确定非交互策略，即使是 TTY 也不询问。缺少必要参数、确认或非交互输入时非零退出，指明缺项及取得授权后的合法重试方法，不执行待确认操作，不隐含同意或强制覆盖。命令约定的文件和管道负载不属于人工交互。默认模式按环境与命令选项决定是否交互。

### Section: 配置发现与只读检查

CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；默认在 stderr 提供，JSON 模式纳入 `diagnostics`。影响所请求数据的项目配置错误及普通加载警告 SHALL 在该条诊断中直接要求 Agent 在用户尚未决定时询问处理方式，不能以回退或检查结果代替授权；与本次请求无关的配置问题合并为一条 info 诊断，给出数量并指向 `xirang config check`。

### Section: Semantic Delta 制品身份

CLI SHALL 以 semantic-delta 统一标识内置 Change 制品定义中的四分区语义差量制品；状态、依赖与 hook 点名使用同一身份。`xirang hooks --read semantic-delta.before` SHALL 取得该点内容；只读查询不改写模型、Change 或配置。

### Section: 命令帮助

CLI SHALL 统一通过目标命令的 `--help` 提供命令帮助：`xirang --help` 显示顶层命令，命令组的 `--help` 显示其子命令，具体命令的 `--help` 显示用法、选项与输入要求。顶层与各命令组 SHALL NOT 注册 `help` 子命令，也不提供 authoring 等专用帮助入口。

命令帮助 SHALL 只说明如何调用命令及其接受的输入，包括 CLI 会校验的条件；SHALL NOT 包含 Agent 何时执行某项工作、如何处理用户裁定或失败后恢复等工作流程指导，这些由 skill 与 reference 交付。

- 用户运行 `xirang help` 或 `xirang help authoring semantic-delta`：报告未知命令，非零退出。
- 用户运行 `xirang arch --help`：列出 arch 的子命令，不含 `help` 子命令。
- 用户运行 `xirang quality review --help`：显示用法、所需委派编号及导入条件。何时发起 Review、如何处理发现由工作指导说明。

### Section: 命令执行与使用隐私

CLI SHALL 不提供命令使用遥测：不采集或发送使用事件（包括 PostHog 的 `command_executed`），不显示遥测提示，也不提供开启遥测的开关或可选集成。CLI 的运行与安装不依赖遥测模块或 PostHog SDK。该约束适用于全部命令，无论是否首次执行、是否在交互终端或是否设置环境变量。

### Section: Key Acceptance Cases

以下案例 SHALL 以命令本身的可观察结果判定输出、交互、使用隐私和格式诊断。

#### Acceptance Case: 首次在交互终端投影

用户全局配置不存在，未设置遥测退出选项，也非 CI。用户首次在交互终端对有效 Change 执行 `xirang expected`，得到正常投影；没有遥测提示，不生成匿名标识，不创建全局配置，不向 PostHog 发起 `command_executed` 请求。

#### Acceptance Case: 定位与原文分开取得

解析器只报告配置第 15 行附近出错时，CLI 保留该位置、原因、简短修复提示和模板获取方式。Agent 可按需查看第 10～20 行或完整文件。未闭合的 `hooks: [bad` 后的无关注释不充当错误来源。空文件或仅有空白时不虚构内容。Record 合并字段 decision 非法时不回显同一条目的无关 content。

#### Acceptance Case: YAML 键的来源

配置的 `context` 用 `&policy` 锚定两行正文 `PRIVATE` 和 `second line`，`hooks` 下写 `*policy : [one]`。文本和 JSON 均报告未知 hook，消息和 `repair.field` 均不包含所引正文。直接写 `bad.hook` 时保留该完整键段。Record 和模型中同类未知键遵循相同规则。

#### Acceptance Case: 提交者保留写回输入

Agent 提交 stdin 或 Neovim 发送写回草稿，非法字节导致解码失败时，诊断指明 stdin 和已有可靠位置，原有持久化数据不变。调用者可从所留副本或草稿修复后重试。一次性管道未留副本时由调用者重新生成输入。

#### Acceptance Case: 无数据的写入

保存合法配置或成功导入 Quality 意见，无警告且无需返回数据。默认两条流为空，JSON 的 stdout 仅为 `{"success":true}`，两者退出 0，均不重复已提交内容。

#### Acceptance Case: 有效数据伴随配置警告

配置只选 proseLanguage，值为中文，另有一个与之无关的不兼容字段。默认给出所选值，stderr 只有一条 info 指出另有 1 个配置问题并指向 `xirang config check`；JSON 一次交付 `success:true`、`data.proseLanguage` 为中文及该 info，退出 0。若 proseLanguage 自身取值非法而回退，则给出回退值、带 `affects: ["proseLanguage"]` 的 warning，stdout 末尾提示该警告影响 proseLanguage。

#### Acceptance Case: 参数失败与连续调用

命令带 --json 和未知选项，非零退出，stdout 只有一个 success 为 false、带具体错误与合法用法的对象。随后正常空查询成功，data 表示有效空集合，不带前一次诊断。

#### Acceptance Case: 缺授权与合法输入

在交互终端执行需要确认的 JSON 写入，未提供确认时不提示、不执行、返回失败。通过管道提交合法写回负载且授权齐备时正常处理，不等待人工输入。

#### Acceptance Case: 带路径的诊断

Windows 中含空格的项目路径与 Linux、macOS 对应路径上，制品格式错误均定位到实际来源和可用坐标，给出授权内修复与复检方向。路径经 JSON 解码后仍按命令约定可用。

#### Acceptance Case: 在子目录运行

项目根为 `/p`，用户在 `/p/src` 运行 `xirang config project --select proseLanguage`。命令非零退出，报 `PROJECT_ROOT_NOT_FOUND` 并提示 `/p` 含有 `.xirang/`，不返回 `{}`。在 Windows 含空格路径下提示的目录同样正确。在任意目录运行 `xirang config path` 不受影响。

#### Acceptance Case: 刷新限于当前项目

项目 A 与 B 均已初始化。用户在 A 根执行 `xirang update` 或 `xirang update .` 时 SHALL 刷新 A；传入 B 的绝对或相对路径时 SHALL 非零退出，两个项目均不写入。Windows 含空格路径、macOS 和 Linux 遵循同一规则。`setup` 仍可显式指定目标。

#### Acceptance Case: JSON 位于取值选项之后

用户运行 `xirang config project --select --json`。stdout 为单个 `success: false` 对象，诊断为 `INVALID_ARGUMENT` 并指出 `--select` 缺少取值，不把 `--json` 当作字段路径。

#### Acceptance Case: 检查类命令的 JSON 结论

`xirang arch check --json` 在有效模型上返回 `success: true` 与 `data.valid: true`、检查范围及错误与警告计数；`xirang arch check --change nochange --json` 因 Change 不存在非零退出，诊断为 `UNKNOWN_CHANGE` 并列出可用 Change，不返回 `valid: true`。

#### Acceptance Case: 校验结果与入口名称

对同一活动 Change，`xirang check --change demo --preview --json` 返回校验结论并在可计算时提供预览；有校验错误时即使能预览也非零退出。顶层、`arch`、`candidate` 和 `record` 下的 `validate` 均按未知命令处理，不执行校验。`config check` 和 `extensions check` 仍各自校验原有范围。

### Section: 按现行格式诊断制品

CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、四分区 Delta、正式及候选模型源、设计记录、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，CLI SHALL 给出实际来源、原因、解析器已有的可靠位置、取得对应现行模板的方式及以下简短提示。诊断不内联完整模板，不另写 Expected 格式说明。

项目配置按配置裁决规则处理。对其他可由 Agent 修复的制品，提示在授权内对照现行模板保留原意、修正并复检；意图无法可靠确定时先询问用户。

CLI SHALL 保留已有的可靠行列、字段路径或字节偏移等定位信息。没有可靠位置时报告实际错误，不猜测字段或伪造位置。诊断无需推导或回显最小原文片段，不得泄露无关内容。YAML 诊断以解析器可确认的原始输入结构为界。直接书写的字段名保留原始键段。别名用作键时，消息和字段路径等只展示可核实的来源位置、别名或所属字段，不展开所引正文。受控写入附合法入口用法。文件原件按权限读取，受管 Record 提供受控原件读取。stdin 原文由提交者保留，CLI 无须回显、暂存或提供重取能力。解码失败不得用替换字符冒充原文，写入失败保持既有数据不变。

CLI SHALL 统一维护与当前格式同源的模板，允许按需获取。无法可靠判定具体类型时，给出可选模板的获取途径，不声称已确定类型。未发生解析的纯列举不新增解析。成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不开放对 Quality 等内部文件的手改权限。

全局工具配置无法解析时，按所选模式明示问题、修复提示和全局 JSON 模板获取方式，读取时提供安全默认值，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。

### Section: 诊断与下一步行动

每条警告或错误 SHALL 在诊断本身说明发生的问题与已知影响；存在针对该问题的可执行处理时在 `suggestion` 中给出，不以与问题无关的通用建议填充。默认文本与 JSON 表达相同处置边界。能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
