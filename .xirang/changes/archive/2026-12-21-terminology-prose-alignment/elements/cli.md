---
entity: element-declaration
identity: cli
kind: element
parent: interaction-surfaces
title: CLI
definition: CLI 是息壤的配置与确定性操作界面。它建立和维护息壤工作区、项目配置与所选 Agent 工具集成，提供模型与 Change 查询、状态管理、程序化校验、验证证据持久化及原子状态转换，并投影供 Agent 按需读取的工作指导、模板与 references。它负责可复现的操作和明确的结果与诊断，不替代用户授权或 Agent 的语义判断。
---

## MODIFIED Sections

### Section: 写回 Neovim 的目标模型微调

CLI 将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change 的语义差量。只应用 Element Declaration 的 `definition` 与其 Contract 中 Section 的变化。忽略其他声明字段和其他实体的编辑，在结构化结果中逐项列出。保留同一源文件中未受支持编辑影响的既有条目，不得用投影原文直接覆盖 Delta 文件，也不得修改当前 Semantic Model。

写回前，CLI 根据候选 Delta 完整编译并校验 Change。只有校验通过后，才可原子替换对应的 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件保持不变，并返回结构化诊断。写回不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

- 只修改 `definition` 时，写入完整的 `MODIFIED` 声明，`identity`、`title`、`kind`、`parent` 等字段仍以原目标为准。
- 同名 Section 的正文或示例改变（包括部分删除）时写入 `MODIFIED`。新增或删除整个 Section 时，分别写入 `ADDED` 或 `REMOVED`。改名表示为移除旧标题并新增完整的新 Section。
- 同时修改支持和不支持的内容时，只应用前者并逐项报告后者。不涉及受支持的语义变化时，不改写文件，仍报告忽略项，返回 `changed: false`。
- 候选无法形成完整有效的目标模型或替换中断时，原文件逐字节不变，不留下可解析为活动差量的部分内容。

CLI 将源文件标识解析到指定 Change 目录下的受控源文件。Windows、macOS 和 Linux 上的路径分隔符差异不影响目录包含关系的判定及文件定位结果。

写回成功以 0 退出。JSON 成功时 `data` 为 `{change, source, changed, ignored}`：`changed` 表示本次是否实际改写 Delta 源文件，`ignored` 为 `{scope, name, reason}` 列表，`scope` 取 `field`（被忽略的 Declaration 字段）或 `source`（整个非 Element 源文件的编辑），无忽略项时为空列表。默认文本在没有忽略项时静默，有忽略项时逐条列出。失败非零退出并通过相应模式交付诊断，原有原子写入及无效输入保护保持。

### Section: 统一结果与诊断通道

一次性命令按单次调用交付结果，退出码 0 表示调用成功，非零表示调用失败，保留各命令的退出码分类。业务对象是否有效、就绪或本次已变更，按命令结果判断。默认模式以 stdout 提供请求数据和必要结果，以 stderr 提供诊断及必要引导；无结果、无诊断且无需引导时成功静默。默认输出足以直接完成对应工作流。

**项目根。** 需要项目的命令只以当前工作目录为项目根。当前目录没有 `.xirang/` 时，报 `PROJECT_DIRECTORY_MISSING` 并非零退出，不以默认值或空结果继续。若上级目录中存在 `.xirang/`，仅在诊断中提示最近的所在目录，不切换根。全局工具配置（`xirang config path`、`xirang config list`、`xirang config get`、`xirang config set`、`xirang config unset`、`xirang config reset`、`xirang config edit`）、`xirang setup`、`xirang completion`、`--help` 和 `--version` 不受此检查。Windows、macOS 和 Linux 的判定与提示一致。`xirang update` 只刷新当前项目根；可省略路径或传入 `.` 等规范化后仍为当前根的路径。显式路径指向其他目录时，在任何刷新前报 `ARGUMENT_INVALID`，提示切换到目标项目根后运行。

**JSON 外层。** JSON 模式（支持的 `--json` 及等价 JSON 格式选项）将整个 stdout 编码为单个可直接解析的对象，CLI 诊断不另写 stderr。命令行中出现 `--json` 即按 JSON 模式交付，包括它位于需要取值的选项之后、参数解析失败或提前失败的情形；选项缺少取值时报 `ARGUMENT_INVALID`，不把 `--json` 当作取值。对象为 `{success, data?, diagnostics?, guidance?}`，不含版本标识：

- `success` 为布尔值，当且仅当退出码为 0 时为 true。
- 有业务结果时以 `data` 承载所请求的完整范围与类型，包括数组、标量和有效空集合；无结果时省略。不能以通用回执替代实际数据。
- 有诊断时以 `diagnostics` 一次交付，无诊断时省略。
- 命令随成功结果附带的追加指导（如 hook 点内容）以 `guidance` 交付，每项注明所属点与各来源内容，不放入 `data`。
- 检查类命令（`xirang check`、`xirang arch check`、`xirang record check`、`xirang extensions check`、`xirang candidate check`）在 JSON 中按各自命令与模式在 `data` 中返回校验结论。批量 `xirang check` 返回 `total`、`passed` 和 `failed`；其余校验返回 `valid`，并按各自协议提供检查范围、计数或分项结果。校验不通过时非零退出，仍返回相应的汇总或 `valid: false` 及适用结果。没有 `data` 只表示调用本身未能完成。

**信息分层。** 结果中的每类信息放在固定位置，同一字段名在同一命令中只有一种含义：

| 性质 | 位置 |
|---|---|
| 当前或目标状态与内容 | `data` 中按对象组织，每段正文只出现一次 |
| 变化 | `change`，只描述变化了什么，只有变化部分带 `before` |
| 导航（parent、children 等） | `hierarchy`，注明依据（如 `basis: "expected"`），不表示变化 |
| 实际生效范围与截断 | `scope`，以及 `result: {total, returned, limit, truncated}` |
| 流程中的阻塞项（blocked、漂移、待办） | `data.blockers`，每项 `{code, message, ids?, owner}`，`owner` 由 code 确定 |
| 调用本身的问题或使 `data` 不可靠的情况 | `diagnostics` |

**用词。** 输出沿用模型源文件的词汇：对象类型为 `entity`，标识为 `identity`，需消歧时写作 `<entity>:<identity>`；`kind` 只表示 Element Kind 或 Relationship Kind；Section 标题为 `title`，计数为 `counts`。Relationship 一律以 `{source, kind, target}` 表达，文本写作 `source --kind--> target`，箭头为真实方向；反向遍历写作 `target <--kind-- source`；不得以控制字符或前缀拼接标识串。Delta 操作保持 `ADDED`、`MODIFIED`、`REMOVED`（选中而未改动的对象为 `UNCHANGED`），其他状态枚举用小写连字符形式。

**缺失、截断与部分结果。** 集合字段恒在，没有内容时为空列表。对象内可存在但本次未输出的内容以 `included: false` 显式标明，不以字段缺失表达；由命令选项控制的整块输出（如逐文件路径、`--inventory` 清单）在未带选项时省略。截断的片段标明 `truncated` 与原长。调用失败时不得交付看似完整的数据；命令允许交付的可计算局部结果须显式标明不完整。给出待办或未完成项的汇总时同时给出这些项的 id。

**诊断。** 每项诊断为 `{code, level, message, scope, affects?, suggestion?, cause?}`：

- `code` 由统一的诊断码注册表显式管理，按“领域 + 对象 + 状况”构成（如 `CONFIG_VALUE_INVALID`），不使用 `COMMAND_ERROR` 等泛化代码；无法归类的意外异常使用 `INTERNAL_ERROR`。
- `code` 表示发生的事实，`level`（`error`、`warning` 或 `info`）表示它对本次调用的影响；同一事实在不同命令中可以有不同 `level`。
- `scope` 为 `{kind, ref, file?, line?}`，定位诊断所指对象与可靠位置。
- `affects` 列出受影响的 `data` 路径。
- `suggestion` 是可选的字符串。
- 由同一根因引出的诊断以 `cause` 指向根因，不并列堆叠派生错误。
- 修复模板路径与给 Agent 的修复提示在一次调用中只出现一次。

**语言与写法。** 帮助、消息与诊断使用英文。消息说明实际问题与影响，不以内部实现名称代替问题描述。保留公开字段、配置键、命令、路径及排查所需的准确名称。遵循 `docs/cli-conventions.md` 的文本、对外命名以及命令与选项命名约定：命令组名是对象、子命令是动作；同一动作词、同名选项在各命令中含义相同；效果相同的写法只保留一种；不提供只有一个取值或等同默认行为的选项；名称说明其作用。

**文本呈现。** 默认文本与 JSON 是同一数据的两种呈现，标签与 JSON 字段逐字对应，任一方不多出或缺少信息。首行说明结果是什么，有结论时同时给出结论。多行值缩进成块，不内嵌 JSON，不出现 YAML 锚点。诊断影响 `data` 时，stdout 末尾加一行 `# <N> <level>(s) affect <path> (see stderr)`；追加指导以分隔行标明不属于命令结果。

查询返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新标识、委派上下文与 Candidate 的 `reviewDigest` 作为必要结果返回。完整 Contract、快照与审阅投影的请求范围完整保留，不自动摘要或截断。导出位置与补全脚本等必要结果按命令的实际交付职责返回。

CLI 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate 的 `reviewDigest` 的精确内容绑定，不以输出精简移除这些机制。

### Section: 诊断与下一步行动

每条警告或错误在诊断本身说明发生的问题与已知影响。只有当这些信息不足以让使用者判断如何处理时，才通过 `suggestion` 提供必要的补充指导。默认文本与 JSON 表达相同的处置边界。

能确定的制品格式问题引导在授权内修复并复检；缺少前提指出如何满足；缺少授权指出由谁确认及确认后如何继续；项目配置问题指向用户决定。保留业务专用修复信息与可靠定位，不虚构事实、不泄露无关正文、不授权绕过保护。诊断为判断提供依据，不替用户裁决或代替 Agent 判断进度。
