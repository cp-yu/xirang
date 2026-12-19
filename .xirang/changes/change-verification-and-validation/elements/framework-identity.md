---
entity: element-declaration
identity: framework-identity
kind: element
parent: semantic-objects
title: Framework Identity
definition: Framework Identity 定义息壤开发框架的统一产品身份：唯一 `xirang` CLI 可执行入口、隐藏 `.xirang` durable workspace 与无兼容层合同。它是项目级身份不变量，可直接在 Project Root 下独立演进，不依赖实现结构。
---

## MODIFIED Sections

### Section: CLI 命令引用 SHALL 一致

所有 active user-facing documentation、generated workflow templates、Agent instructions、skills、prompts 和 active Element Contracts SHALL 仅引用当前 `xirang --help` 暴露的命令与当前 managed skill names。

- **Project Build command references**

  - active surface 描述 setup 或 Project Build
  - SHALL 使用 `xirang setup`、`xirang candidate init|status|check|promote` 与 `xirang-build`
  - SHALL NOT 使用退役命令名或 bootstrap 工作流名称

- **Archive history 残留**

  - stale references 仅存在于 `.xirang/changes/archive/**` 或 `.xirang/history/**`
  - MAY 将其保留为历史证据
  - active surfaces SHALL NOT 从这些文件生成 guidance
