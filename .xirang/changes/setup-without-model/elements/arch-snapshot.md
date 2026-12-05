---
entity: element-declaration
identity: arch-snapshot
kind: element
parent: deterministic-operations
title: Arch Snapshot
definition: Arch Snapshot 定义 `xirang arch snapshot` 的完整模型导出行为：一次性输出全部 Element Declarations 及其完整 Definitions、全部 Relationships 与 Metamodel Kinds（含定义），不含 Element Contract；它以 text、markdown 与 json 三格式服务于完整检查、调试和离线处理，只读取 Formal Semantic Model，不承担 Agent workflow 的默认模型认知加载职责。
---

## MODIFIED Sections

### Section: snapshot SHALL 只处理 Formal Semantic Model

命令 SHALL 只读取 Formal Semantic Model，SHALL NOT 提供 `--change` 或 `--code`，SHALL NOT 读取 Change artifacts、Semantic Delta 或实现代码，也 SHALL NOT 输出 Agent judgments。已 setup 且无语义内容时 SHALL 成功输出空模型骨架；未 setup、不可读或校验失败时 SHALL 以非零状态退出并报告。

- **命令保持只读**

  - `xirang arch snapshot` 成功或失败
  - 命令 SHALL NOT 创建 report、cache 或其他项目文件

- **无可读基准或模型损坏**

  - 未初始化工作区、来源不安全或已存内容校验失败
  - 命令 SHALL 非零退出
  - SHALL 报告模型不可用或具体校验错误
