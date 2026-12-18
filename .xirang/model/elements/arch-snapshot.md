---
entity: element-declaration
identity: arch-snapshot
kind: capability-specification
parent: deterministic-operations
title: Arch Snapshot
definition: Arch Snapshot 定义 `xirang arch snapshot` 的完整模型导出行为：一次性输出全部 Element Declarations 及其完整 Definitions、全部 Relationships 与 Metamodel Kinds（含定义），不含 Element Contract；它是 outline 全展开的简写，与之共用 text、markdown 与 json 格式，服务于完整检查、调试和离线处理，只读取 Formal Semantic Model，不承担 Agent workflow 的默认模型认知加载职责。
---

## Specification

### Section: Scope and Non-goals

`arch snapshot` SHALL 只读输出 Formal 完整骨架，不提供 `--change` 或 `--code`，不读取 Change、Delta、实现或输出 Agent 判断，不生成报告、缓存和其他项目文件。

### Section: Business Logic

`xirang arch snapshot` SHALL 一次性输出 Formal Semantic Model 的全部 Element Declarations（含完整 Definitions）、全部 Relationships 与 Metamodel 声明的 Element Kinds 与 Relationship Kinds，且 SHALL NOT 包含任何 Element Contract 内容。它是 [Arch Outline](element:arch-outline) 选择全部 Definitions（不限深度）、Relationships 与 Metamodel 时的简写：text、markdown 与 json 的输出 SHALL 与该 outline 调用逐项相同，不维护另一种格式。输出 SHALL 提供确定性排序，repeated execution 在模型不变时产生相同结果。

树以唯一 Project Root 为根。所有 identity 使用稳定值，Definition 保持完整；关系保留 source、kind、target 原方向，Kinds 含其定义和适用的 Contract 策略。`--format json`、`--format=json` 与 `--json` SHALL 在 `data` 中交付与 outline 相同的结构与计数。

### Section: Edge Cases and Exception Handling

已初始化且无语义内容时 SHALL 成功返回空骨架与零计数，并与 outline 一样以 info 诊断 `MODEL_EMPTY` 说明模型为空。工作区未初始化、来源不安全、不可读、缺少必要父节点或其他校验失败时非零退出并报告实际问题，不伪造空结果。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 输出全部 Element Declarations

- 运行 `xirang arch snapshot`
- 输出 SHALL 包含模型中的每个 Element Declaration
- 每个元素 SHALL 携带 identity、kind、title 与完整 definition
- SHALL NOT 包含任何 Sections

#### Acceptance Case: 输出全部 Relationships

- 运行 `xirang arch snapshot`
- 输出 SHALL 包含模型中的全部持久化 Relationships（不按 focus 裁剪）
- 每条 SHALL 保留 canonical `source`、`kind`、`target`

#### Acceptance Case: 输出 Metamodel Kinds

- 运行 `xirang arch snapshot`
- 输出 SHALL 包含全部 Element Kinds（含 contract 策略）与 Relationship Kinds
- 每个 Kind SHALL 携带其定义正文（存在时）

#### Acceptance Case: 输出确定性可重复

- Formal Semantic Model 未变化且 repeated execution 使用相同参数
- 输出集合与顺序 SHALL 相同

#### Acceptance Case: 嵌套隐含 parent

- 一个 Element 具有 children
- children SHALL 作为其树节点下的缩进后代出现
- 文本与 markdown 节点行 SHALL NOT 重复父 identity；JSON 每项以 `parent` 与先序位置表达层级

#### Acceptance Case: 根元素作为树根

- 模型包含唯一 Project Root
- 树 SHALL 以该 Root 为根
- 无 parent 的非根 Element SHALL 不出现（模型不完整时按错误处理）

#### Acceptance Case: 默认 text 格式

- 省略 `--format`
- 输出 SHALL 与 `xirang arch outline` 在同等选择下的文本输出相同
- 关系一行一条，Metamodel 按 Kind 分块，不内嵌 JSON

#### Acceptance Case: markdown 格式

- `--format markdown`
- 输出 SHALL 与 `xirang arch outline --format markdown` 在同等选择下相同

#### Acceptance Case: json 格式

- `--format json`
- 输出 SHALL 为有效 JSON，`data` 与 outline 在同等选择下相同：先序元素、关系、Metamodel 与计数
- 所有 identity SHALL 使用稳定 identity

#### Acceptance Case: 命令保持只读

- `xirang arch snapshot` 成功或失败
- 命令 SHALL NOT 创建 report、cache 或其他项目文件

#### Acceptance Case: 无可读基准或模型损坏

- 未初始化工作区、来源不安全或已存内容校验失败
- 命令 SHALL 非零退出
- SHALL 报告模型不可用或具体校验错误
