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

CLI SHALL 提供独立的结构化操作，将 Neovim 提交的完整 Expected Semantic Model 文件文本转换为对应 Change Delta。该操作 SHALL 只应用 Element Declaration 的 `definition` 与其 Contract Sections 的变化；其它 Declaration 字段及其它实体的编辑 SHALL 被忽略，并在结构化结果中逐项列出被忽略内容。CLI SHALL 保留同一 Delta 源文件中未受支持编辑影响的既有 entries，不得将模型投影原文直接覆盖 Delta 文件，也不得修改 Formal Semantic Model。

写回 SHALL 在内存中生成候选 Delta 并编译、完整校验 Change；只有目标内容通过校验后才可原子替换对应 Delta 源文件。输入、解析、语义校验或写入失败时，原 Delta 文件 SHALL 保持不变，并返回结构化诊断。操作 SHALL 不执行并发版本冲突检查；多个成功写入以最后一次写入的受支持目标内容为准。

- **写入 Element Definition**

  - Neovim 提交一个 Element 的 Expected 文件，且只改变 `definition`
  - CLI 写入携带完整目标 Declaration 的 `MODIFIED` Entry
  - 用户提交的 `identity`、`title`、`kind`、`parent` 等不支持字段 SHALL NOT 覆盖既有 Expected 值

- **微调、增加或移除 Section**

  - Section 名称不变而正文（包括示例）改变，包括删除其中一部分内容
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
