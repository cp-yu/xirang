---
entity: element-declaration
identity: completion-introspect
kind: element
parent: cli
title: Completion Introspect
definition: Completion Introspect 定义从 Commander.js 命令树运行时反射生成 `CommandDefinition[]` 的行为：命令元数据提取、集中式 `POSITIONAL_TYPE_MAP` 注入、与补全脚本生成器接口兼容，以及防漏测试确保 positionalType 完整性。
---

## MODIFIED Sections

### Section: 从 Commander.js 命令树反射生成 CommandDefinition 数组

系统 SHALL 提供 `introspectCommands(program)` 函数，通过遍历 Commander.js 的 `program` 实例运行时提取所有命令元数据。

- **提取顶层命令基本信息**

  - 调用 `introspectCommands(program)`
  - 返回的每个 `CommandDefinition` 的 `name` 与 `description` SHALL 等于对应 `Command` 实例的返回值

- **提取命令 flags**

  - 一个 Commander.js 命令注册了 `.option('--json', 'Output as JSON')`
  - 对应 `CommandDefinition.flags` 中 SHALL 包含 `{ name: 'json', description: 'Output as JSON', takesValue: false }`
  - `option.negate === true` 与 `option.hidden === true` 的条目 SHALL 被排除

- **递归提取子命令**

  - 一个命令注册了子命令
  - 对应 `CommandDefinition.subcommands` SHALL 递归包含所有子命令的 `CommandDefinition`

- **排除自动生成的 help 和 version options**

  - Commander.js 自动添加 `--help` 和 `--version` options
  - 这些 options SHALL 不出现在提取的 `flags` 数组中

- **提取短标志**

  - 一个 Commander.js 命令注册了 `.option('-y, --yes', 'Skip confirmation')`
  - 对应 flag 条目 SHALL 包含 `short: 'y'`

- **提取带参数值的 flags**

  - 一个命令注册了 `.option('--type <type>', ...)` 并通过 `.choices([...])` 限定值
  - flag 条目 SHALL 包含 `takesValue: true` 与 `values: [...]`

- **提取位置参数**

  - 命令通过 `.command('check [item-name]')` 声明位置参数
  - `acceptsPositional` SHALL 为 `true`

- **排除 hidden 命令**

  - Commander.js 命令以 `{ hidden: true }` 注册
  - introspect 结果 SHALL NOT 包含该命令
