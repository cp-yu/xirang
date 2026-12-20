---
entity: element-declaration
identity: project.root
kind: project
parent: null
title: 息壤（Xirang）
definition: 面向 Agent、以结构化用户意图驱动项目构建与持续演进的开发框架。它包含表达项目应该是什么的 Semantic Model、承载新的演进意图的 Change，以及负责落实这些意图的 Realization；三者共同使 Agent 能够基于统一的项目认知完成需求探索、方案形成、代码实现、独立审查和变更收束。
---

## MODIFIED Sections

### Section: 独立产品与持久工作区

息壤 SHALL 通过唯一 `xirang` CLI 与 `.xirang` workspace 独立运行。Setup、Project Build、Candidate、current Semantic Model 与 history SHALL 具有明确边界，且不得存在 migration 或 history fallback semantic stores。

- **项目 setup 或 build**
  - 息壤创建 setup skeleton 或 Agent 构建 Candidate
  - generated workflows SHALL 使用当前 Xirang identity 和统一 Semantic Model
  - retired bootstrap/migration workspaces SHALL 仅归档为 history evidence
  - runtime SHALL NOT 消费这些 retired inputs

### Section: 证据门禁的源提升

Candidate 模型与本次用户要求 SHALL 在 `.xirang/candidate/` 中保持隔离，直到记法、identities、policies、relationships、平台行为与 rollback path 通过 validation，且用户明确授权当前 `reviewDigest`。

- **Candidate 有未解决缺口**
  - required validation 或 human decision 缺失
  - `.xirang/model/` SHALL 保持不变

- **用户确认后 Candidate 改变**
  - `build.md` 或 Candidate source 在用户确认后发生变化
  - prior authorization SHALL 失效
  - promotion SHALL 要求新的 valid `reviewDigest`

- **Promotion 成功**
  - confirmed digest 仍新鲜且原子转换完成
  - `.xirang/model/` SHALL 被完整替换
  - previous Semantic Model SHALL 保存在 `.xirang/history/`
