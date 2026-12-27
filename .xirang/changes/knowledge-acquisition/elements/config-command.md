---
entity: element-declaration
identity: config-command
---

## MODIFIED Sections

### Section: 发现项目配置

`xirang setup` 完成后，按[诊断](element:results-and-diagnostics)返回必要的配置引导，指出项目配置的路径和以下三个入口。`xirang --help` 区分项目配置与[全局配置的管理](element:global-config)，`xirang config --help` 进一步区分各个入口。

- `xirang config` 说明这三个入口、项目配置路径、全部支持的字段、用途、默认值、合法值或示例以及作用范围。无需初始化项目就能查看。
- `xirang config project` 查询当前项目的有效值，或按字段读取指导文件。
- `xirang config check` 详细校验当前项目的配置，解释结果和处理方法。

三个入口都不创建、修改、恢复或修理项目配置。怎样选择文件、各字段在哪里生效、谁可以修改，见[项目配置](element:project-config)。说明可使用英文，与 YAML 模板依据相同的字段定义。

- 说明和模板给出 `modelMaintenance` 的用途、默认路径和用项目文件替换默认维护策略的方法，说明它和 `decomposition` 独立选择、在[动态维护](element:model-maintenance)时一起使用。
- 说明和模板分别给出 `correctionReview`、`optimizationReview` 的适用范围与默认路径，说明怎样复制相应的默认文件、修改后用绝对路径或相对项目根目录的路径选用。两项只决定[何时需要独立复审](element:project-config)，不配置协议格式。
- 说明、注释示例与校验采用同一份[挂接点表](element:extensions)，说明各项只在对应的挂接点生效、空数组不增加要求。各点的时机见配置说明指向的 `.xirang/hooks.md`；Subagent 只取得自身挂接点的内容。

### Section: 查询有效值

`xirang config project` 按[项目配置](element:project-config)的规则从当前磁盘内容取得有效值。完整查询包含适用的 `schema`、`proseLanguage`、`context`、`decomposition`、`modelMaintenance`、`correctionReview`、`optimizationReview`、`architecture`、`extensions`、`hooks`、`git` 和有明确归属的扩展配置。

重复使用 `--select <路径>` 可以一次选择多个字段。只返回所选数据，保留原有的嵌套结构，不附静态指导或拼装后的提示词。`context` 和 Hook 的原文、换行与特殊字符在解码后保持不变。

- 路径以点号分段。`--select hooks` 取得有效的内联映射。选择单个挂接点时，`hooks.` 后面是完整点名，包括其中的点号，如 `hooks.apply.self-review.before`。
- 何时读取扩展声明，按[字段归属规则](element:project-config)判断。查询扩展值不改变核心字段的选择规则。扩展路径首段须精确匹配完整的声明名；只写名称选择整个扩展，其余各段定位其中的字段。
- 无法唯一确定归属的扩展值在完整查询中略去，显式选择其路径则按非法选择处理。选择路径非法时以非零退出，诊断以结构化列表给出合法字段路径。
- 合法可选字段未配置且没有默认值时略去。没有任何字段可返回时，成功返回空映射。

完整查询包含 `hooks` 时，附一条 info，说明这里只含项目内联的追加内容，并指引 Agent 用 `xirang hooks --read <point>` 取得某个挂接点合并后的完整有效指导。

### Section: 读取指导文件

`xirang config project --read <字段>` 一次只读一项，单独使用，不与 `--select` 或 `--json` 合用。只支持 `decomposition`、`modelMaintenance`、`correctionReview`、`optimizationReview` 和 `git.commitGuide`，其他参数值以非零退出并列出支持的字段。

对这些字段，`--select` 只查询路径，不要求所指文件可读。`--read` 读到文件时，先标明来源字段和路径，再给出全文，以 0 退出。

- 分解、动态维护或任一复审指导的文件不存在或不可读时，以非零退出，指明路径和来源字段，要求 Agent 告知用户、停止依赖该项指导的工作，不改用其他指导。若填写的值不含路径分隔符，另提示这里要填文件路径而非方法名。未配置该字段且默认文件缺失时，提示运行 `xirang update` 恢复。
- 查询或读取复审指导时，[不兼容的复审字段](element:project-config)引起的诊断关联到对应的现行字段。存在对应的不兼容输入时，读取该项指导失败，不输出默认文件正文。不兼容的名称也不能用作选择或读取参数。
- `git.commitGuide` 未配置时不输出内容，以 0 退出。文件不存在或不可读时，只发出警告，stdout 为空，仍以 0 退出。

### Section: 校验范围与结论

`xirang config check` 提供详细文本和 `--json` 两种完整结果，不提供精简或专用筛选模式。Agent 可自行筛选 JSON。校验范围包括：

- 项目与配置的可用性、YAML 解析和转换、各层字段名、类型、取值及挂接点名称。
- 有效的分解、动态维护与复审指导路径所指文件是否存在且可读，以及已配置的 `git.commitGuide` 是否可读。
- 已启用扩展的名称、目录、`extension.yaml` 和声明中的指导文件。单独校验扩展使用 [`xirang extensions check`](element:extensions)，两条命令各自校验自己的范围。

完成全部能独立进行的校验，汇总每个问题，包括重复标识及各处引用、每个不可读的声明和指导文件。指出位置、原因和修正建议；未知名称提示可能的拼写错误。不能解析的部分标明无法校验，不推断引用或伪造有效值。

| 条件 | 校验结论 |
|---|---|
| 当前目录没有工作区 | 按[项目根目录规则](element:workspace)在配置校验前以 1 退出，只返回诊断，不生成校验报告 |
| 项目配置缺失或不可读、YAML 解析或转换失败 | 错误。已有 `.xirang/` 但缺少项目配置时，报告 `CONFIG_FILE_MISSING`，不显示底层文件系统错误 |
| 无扩展归属的普通未知顶层字段、未知嵌套字段（不含明确忽略的键）、未知挂接点、非法值或不兼容输入 | 错误，即使普通读取能回退或保留其他合法值 |
| 分解、动态维护或复审指导缺失或不可读、已启用扩展无效或引用不可用 | 错误，逐项指出有问题的引用 |
| `git.commitGuide` 所指文件缺失或不可读 | 只警告 |
| [项目配置明确忽略的键](element:project-config) | 逐项警告并建议删除，不计入有效值 |
| 可选字段缺失 | 说明默认行为或没有附加要求，不视为错误 |

有错误时退出 1，没有错误时退出 0，包括只有忽略项警告的情况。校验结论只涉及[配置本身](element:project-config)，不证明 Agent 已执行自然语言要求。
