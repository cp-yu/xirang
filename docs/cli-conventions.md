# CLI 文本与对外命名约定

本文规定息壤 CLI 的命令与选项、帮助、消息、诊断文本，以及结果的格式、JSON 字段、枚举值和错误码的写法。所有命令共同的行为要求见 Semantic Model 的 `results-and-diagnostics`，本文规定这些要求在输出中的具体写法。新增或修改 CLI 时遵循本文。用词以 [术语表](glossary.md) 为准。

这些名称没有固定的外部消费者，不符合本文的现有写法可以直接修改，不需要保留兼容。

## 命令与选项命名

名称要说明作用，让人看到名字就知道命令会做什么、选项会改变什么。

1. **形式**：命令名与选项名用小写 kebab-case。命令组名是对象（名词），子命令是动作（动词），如 `record create`、`candidate check`。Change 的常用操作例外，动作在前：`new change`、`list`、`show`、`check`。
2. **动作词一词一义**：同一个动作词在所有命令中含义相同。`check` 只读校验并报告问题，不创建、不修改；`show` 读取一个对象，`list` 列出多个对象，`status` 报告进展或状态。
3. **同名选项一词一义**：同名选项在所有命令中含义和取值类型都相同，如 `--change <name>` 总是选择一个活动 Change，`--json` 总是输出 JSON。
4. **一种效果一个选项**：两个选项产生完全相同的结果时只保留一个。例如，`arch outline` 输出 JSON 只用 `--json`，`--format` 只用于选择 `text` 或 `markdown`。
5. **不留空选项**：只有一个可用取值或等同默认行为的选项不提供。
6. **开关写法**：布尔开关用肯定形式；关闭默认开启的行为用 `--no-<x>`，如 `--no-quality`。

## 语言

CLI 的帮助、消息和诊断全部使用英文。

## 大小写

- 专名首字母大写，例如 Change、Element、Section、Candidate、Decision Record。
- 小写只用于普通名词，以及标识符和命令本身。

## 字面值引用

所有字面值一律加反引号，包括：

- 命令、选项、路径、配置键、枚举值、identity；
- Change 名、Section 标题等由用户提供的名称。

## 错误消息

- `message` 只用一句话说明出了什么问题。出错的值加反引号。句首大写，句末加句号。
- `message` 中不加前缀（如 `Error:`、`✗`），也不重复错误码。级别和错误码由各自的字段承载。
- 必要的处理建议写进 `suggestion`，不写进 `message`。是否需要提供建议，遵循 Semantic Model 的 `results-and-diagnostics`。
- 枚举值出错时，列出所有可选值。
- 操作失败统一以 `Cannot …` 开头，不使用 `Failed to`、`Could not`、`Unable to`。`Invalid`、`Unknown`、`Unsupported`、`Missing` 按含义选用。

## 结果的格式

JSON 与默认文本是同一数据的两种呈现，信息相同。校验没有发现问题，也没有必须返回的结果或另外请求的数据时，默认文本可以不输出。

### JSON 外层

JSON 模式的整个 stdout 是一个对象 `{success, data?, diagnostics?, guidance?}`，不含版本标识：

- `success`：当且仅当退出码为 0 时为 `true`。
- `data`：所请求的结果，可以是对象、数组、标量或空集合。没有结果时省略。
- `diagnostics`：没有诊断时省略。
- `guidance`：随成功结果附带的追加指导，按挂接点与来源分组，不放入 `data`。

检查类命令在 `data` 中返回结论。批量 `xirang check` 返回 `total`、`passed` 和 `failed`，其余返回 `valid`。没有 `data` 表示调用本身未能完成。

### 信息放在哪里

同一字段名在同一命令中只有一种含义。

| 信息 | 位置 |
|---|---|
| 当前或目标的状态与内容 | `data` 中按对象组织，每段正文只出现一次 |
| 变化 | `change`，只写变化了什么，只有变化的部分带 `before` |
| 导航（parent、children 等） | `hierarchy`，注明依据，如 `basis: "expected"`。它只供导航，不表示这些对象发生了变化 |
| 实际范围与截断 | `scope`，以及 `result: {total, returned, limit, truncated}` |
| 流程中的阻塞项 | `data.blockers`，每项为 `{code, message, ids?, owner}`，`owner` 由 `code` 确定 |
| 调用本身的问题，或使 `data` 不可靠的情况 | `diagnostics` |

### 对象与状态

- 对象类型为 `entity`，标识为 `identity`，需要消歧时写作 `<entity>:<identity>`。`kind` 只表示 Element Kind 或 Relationship Kind。Section 标题为 `title`，计数为 `counts`。选项、JSON、交互选项、补全和诊断中都以 `contract` 指 Element Contract。
- Relationship 写作 `{source, kind, target}`，文本写作 `source --kind--> target`，反向遍历写作 `target <--kind-- source`。不用控制字符或前缀拼接标识。
- 改动写作 `ADDED`、`MODIFIED`、`REMOVED`，选中但未改动的对象写作 `UNCHANGED`。

### 缺失与截断

- 集合字段恒在，没有内容时为空列表。
- 对象中存在但本次没有输出的内容，以 `included: false` 标明。由选项控制的整块输出，未带选项时省略。
- 截断的片段标明 `truncated` 与原长。
- 汇总待办或未完成项时，同时给出它们的 id。

### 诊断字段

每项诊断为 `{code, level, message, scope, affects?, suggestion?, cause?}`：

- `code` 表示发生了什么，由诊断码注册表统一管理。无法归类的意外异常使用 `INTERNAL_ERROR`。
- `level` 表示它对本次调用的影响。同一事实在不同命令中可以有不同的 `level`。
- `scope` 为 `{kind, ref, file?, line?}`。
- `affects` 列出受影响的 `data` 路径。
- `suggestion` 是字符串。
- `cause` 指向根因，不并列堆叠由它引出的错误。
- 修复模板的路径与修复提示在一次调用中只出现一次。

### 默认文本

- 首行说明结果是什么，有结论时同时给出结论。标签与 JSON 字段一致。
- 多行值缩进成块，不内嵌 JSON，不出现 YAML 锚点。
- 诊断影响 `data` 时，stdout 末尾加一行 `# <N> <level>(s) affect <path> (see stderr)`。
- 追加指导以分隔行标明不属于命令结果。

## 对外命名

| 对象 | 规则 | 例外 |
|---|---|---|
| JSON 键 | camelCase | — |
| 枚举值 | 小写 kebab-case。在文案中引用时写原值并加反引号，例如 `early-partial` | 语法 token 保持大写：`ADDED`、`MODIFIED`、`REMOVED` |
| 诊断级别 | 字段名为 `level`，取值为 `error`、`warning`、`info` | — |
| 错误码 | 全大写下划线，按“领域 + 对象 + 状况”的顺序构成，例如 `CONFIG_VALUE_INVALID`、`RECORD_WRITE_BUSY` | `yaml` 库透传的错误码保持原样 |

错误码的领域用具体对象，不额外添加大领域前缀。按实际状况选词：

- `MISSING`：必需的东西不存在；`UNKNOWN`：给出的名字找不到对应对象（不用 `NOT_FOUND`）；`REQUIRED`：操作有尚未满足的前置要求。
- `INVALID`：值违反规则；`MALFORMED`：结构无法解析；`UNSUPPORTED`：输入或操作可以识别，但不受支持。
- `MISMATCH`：应一致的值不匹配；`CONFLICT`：多个声明或操作不能并存；`DUPLICATE`：要求唯一的条目重复；`AMBIGUOUS`：给定输入有多个合理匹配；`ALREADY_EXISTS`：要创建的对象已存在。
- `BUSY`：资源正被占用；`FAILED`：操作未能完成；`UNREADABLE`：文件或数据无法读取；`UNSAFE`：路径或操作不满足安全约束。
