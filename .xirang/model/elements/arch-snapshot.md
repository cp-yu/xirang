---
entity: element-declaration
identity: arch-snapshot
kind: element
parent: deterministic-operations
title: Arch Snapshot
definition: Arch Snapshot 定义 `xirang arch snapshot` 的完整模型导出行为：一次性输出全部 Element Declarations 及其完整 Definitions、全部 Relationships 与 Metamodel Kinds（含定义），不含 Element Contract；它以 text、markdown 与 json 三格式服务于完整检查、调试和离线处理，只读取 Formal Semantic Model，不承担 Agent workflow 的默认模型认知加载职责。
---

## Specification

### Section: snapshot SHALL 输出完整模型骨架

`xirang arch snapshot` SHALL 一次性输出 Formal Semantic Model 的全部 Element Declarations、全部 Relationships 与 Metamodel 声明的 Element Kinds 与 Relationship Kinds，且 SHALL NOT 包含任何 Element Contract 内容。输出 SHALL 提供确定性排序，repeated execution 在模型不变时产生相同结果。

- **输出全部 Element Declarations**

  - 运行 `xirang arch snapshot`
  - 输出 SHALL 包含模型中的每个 Element Declaration
  - 每个元素 SHALL 携带 identity、kind 与完整 definition
  - SHALL NOT 包含任何 Sections

- **输出全部 Relationships**

  - 运行 `xirang arch snapshot`
  - 输出 SHALL 包含模型中的全部持久化 Relationships（不按 focus 裁剪）
  - 每条 SHALL 保留 canonical `source`、`kind`、`target`

- **输出 Metamodel Kinds**

  - 运行 `xirang arch snapshot`
  - 输出 SHALL 包含全部 Element Kinds（含 contract 策略）与 Relationship Kinds
  - 每个 Kind SHALL 携带其定义正文（存在时）

- **输出确定性可重复**

  - Formal Semantic Model 未变化且 repeated execution 使用相同参数
  - 输出集合与顺序 SHALL 相同

### Section: snapshot SHALL 以嵌套树表达层级

Element Declarations SHALL 以嵌套树呈现：缩进表达 parent/children 层级，parent 字段不重复出现。每个节点 SHALL 显示 identity、kind 与 definition；title 与 parent 字段 SHALL NOT 出现在节点行中。

- **嵌套隐含 parent**

  - 一个 Element 具有 children
  - children SHALL 作为其树节点下的缩进后代出现
  - 节点行 SHALL NOT 重复父 identity

- **根元素作为树根**

  - 模型包含唯一 Project Root
  - 树 SHALL 以该 Root 为根
  - 无 parent 的非根 Element SHALL 不出现（模型不完整时按错误处理）

### Section: snapshot SHALL 支持 text / markdown / json 三格式

命令 SHALL 通过 `--format` 选择输出格式：`text`（默认，box-drawing 树）、`markdown`（嵌套列表）与 `json`（结构化对象）。三格式 SHALL 从同一模型投影生成，语义一致。

- **默认 text 格式**

  - 省略 `--format`
  - 输出 SHALL 为 box-drawing 文本树（`└──` / `├──` 分支）
  - 关系与 Metamodel 部分 SHALL 以文本段落呈现

- **markdown 格式**

  - `--format markdown`
  - 元素树 SHALL 为缩进嵌套列表（`- ` 前缀）
  - 关系与 Metamodel 部分 SHALL 以 Markdown 呈现

- **json 格式**

  - `--format json`
  - 输出 SHALL 为有效 JSON，包含元素树、关系、Metamodel 与规模统计
  - 所有 identity SHALL 使用稳定 identity

### Section: snapshot SHALL 只处理 Formal Semantic Model

命令 SHALL 只读取 Formal Semantic Model，SHALL NOT 提供 `--change` 或 `--code`，SHALL NOT 读取 Change artifacts、Semantic Delta 或实现代码，也 SHALL NOT 输出 Agent judgments。已 setup 且无语义内容时 SHALL 成功输出空模型骨架；未 setup、不可读或校验失败时 SHALL 以非零状态退出并报告。

- **命令保持只读**

  - `xirang arch snapshot` 成功或失败
  - 命令 SHALL NOT 创建 report、cache 或其他项目文件

- **无可读基准或模型损坏**

  - 未初始化工作区、来源不安全或已存内容校验失败
  - 命令 SHALL 非零退出
  - SHALL 报告模型不可用或具体校验错误
