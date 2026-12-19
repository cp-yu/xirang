# CLI 文本与对外命名约定

本文规定息壤 CLI 的帮助、消息、诊断文本，以及 JSON 字段、枚举值和错误码的写法。新增或修改 CLI 输出时遵循本文。用词以 [术语表](glossary.md) 为准。

这些名称没有固定的外部消费者，不符合本文的现有写法可以直接修改，不需要保留兼容。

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
- 下一步该怎么做写进 `suggestion`，不写进 `message`。
- 枚举值出错时，列出所有可选值。
- 操作失败统一以 `Cannot …` 开头，不使用 `Failed to`、`Could not`、`Unable to`。`Invalid`、`Unknown`、`Unsupported`、`Missing` 按含义选用。

## 对外命名

| 对象 | 规则 | 例外 |
|---|---|---|
| JSON 键 | camelCase | — |
| 枚举值 | 小写 kebab-case。在文案中引用时写原值并加反引号，例如 `early-partial` | 语法 token 保持大写：`ADDED`、`MODIFIED`、`REMOVED` |
| 诊断级别 | 字段名为 `level`，取值为 `error`、`warning`、`info` | — |
| 错误码 | 全大写下划线，按“领域 + 对象 + 状况”的顺序构成，例如 `CONFIG_VALUE_INVALID`、`RECORD_WRITE_BUSY` | — |
