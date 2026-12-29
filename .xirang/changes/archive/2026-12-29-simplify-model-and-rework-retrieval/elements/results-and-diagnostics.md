---
identity: results-and-diagnostics
---

## MODIFIED Sections

### Section: 命令帮助

命令名称表达操作及其对象，优先让 Agent 准确判断何时调用，不以命令最短为目标。[工作指导](element:guidance)补充不能从名称与帮助直接判断的工作要求和决策依据。

命令帮助统一通过 `--help` 取得，没有单独的 `help` 命令。`xirang --help` 显示命令名 `xirang` 并列出顶层命令，命令组的 `--help` 列出子命令，具体命令的 `--help` 给出用法、选项与输入要求。帮助只说明命令本身的用法、输入要求、CLI 会校验的条件和结果约定，包括适用的退出码与诊断。何时执行某项工作、怎样处理用户裁定和失败，由[工作指导](element:guidance)说明。

### Section: Key Examples

#### 没有数据的写入

用户保存合法配置，或成功导入审查意见，没有警告。默认模式两条流都为空，JSON 模式只返回成功，两者都以 0 退出，不重复已提交的内容。

#### 有效数据伴随配置警告

用户只查询 `proseLanguage`，值为中文，另有一个无关的不兼容字段。默认模式给出该值，stderr 只有一条 info，说明另有 1 个配置问题并指向 `xirang config check`；JSON 模式在一个对象中同时返回该值和这条 info，以 0 退出。另一次查询，项目配置只有 `proseLanguage: 23`。单选 `proseLanguage` 时略去该字段，返回空映射和一条指明受影响字段的 warning。单选有默认值的字段时，如 `git.isolation` 取值非法而回退到 `ask`，则返回回退值和指明受影响字段的 warning。

#### 参数错误后再次调用

命令同时带 `--json` 和未知选项时，以非零退出，stdout 只有一个标明失败的对象，说明具体错误和合法用法。随后一次正常的空查询成功，返回空集合，不带前一次的诊断。

#### `--json` 位于取值选项之后

用户运行 `xirang config project --select --json`。stdout 是一个标明失败的对象，诊断为 `ARGUMENT_INVALID`，指出 `--select` 缺少取值。

#### 缺少确认

用户在交互终端以 JSON 模式执行需要确认的写入，没有提供确认。命令不询问、不执行，返回失败。授权齐备并通过管道提交合法内容时，正常处理，不等待人工输入。

#### 只能确定大致位置

解析器只报告配置第 15 行附近出错。诊断保留该位置、原因、简短的修复提示和模板的取得方式，Agent 可以自行查看第 10～20 行或完整文件。未闭合的 `hooks: [bad` 之后的无关注释不会被当作错误来源；空文件不虚构内容；Record 条目的 `decision` 非法时，不回显同一条目的其他正文。

#### 以别名作键

配置的 `context` 用 `&policy` 锚定两行正文 `PRIVATE` 和 `second line`，`hooks` 下写 `*policy : [one]`。文本和 JSON 都报告未知的挂接点，不包含所引的正文。直接写 `bad.hook` 时，保留完整的键名。

#### 提交内容无法解码

Agent 通过 stdin 提交的内容含非法字节。诊断指明来源是 stdin 和已有的可靠位置，已有数据不变。提交者从自己保留的副本修复后重试；没有副本时重新生成。

#### 查看命令帮助

`xirang model --help` 列出 `model` 的子命令。`xirang quality import --help` 给出用法、所需的委派编号和导入条件；何时发起审查、如何处理发现，由工作指导说明。

#### 校验类命令

`xirang model check --json` 在有效模型上返回成功和有效的结论，以及检查范围和错误、警告的数量。Change 由 `xirang check demo` 校验。
