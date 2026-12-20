---
entity: element-declaration
identity: framework-identity
kind: element
parent: semantic-objects
title: Framework Identity
definition: Framework Identity 定义息壤开发框架的统一产品身份：唯一 `xirang` CLI 可执行入口、隐藏 `.xirang` durable workspace 与无兼容层合同。它是项目级身份不变量，可直接在 Project Root 下独立演进，不依赖实现结构。
---

## MODIFIED Sections

### Section: 工作区目录结构 SHALL 完整

`.xirang/` SHALL 包含 current Semantic Model、change-local deltas、Agent references 和配置，并 MAY 按操作需要物化一个 active Candidate 与 durable history。

- **标准工作区结构**

  - 初始化息壤项目
  - durable core SHALL 包含三分区模型、`changes/`、`references/` 和 `config.yaml`
  - Project Build MAY 物化 `.xirang/candidate/`
  - promotion 和 retired workspace cleanup MAY 物化 `.xirang/history/`
  - SHALL NOT 物化 active bootstrap 或 migration workspaces

- **History 不是 fallback source**

  - CLI 读取 current Semantic Model
  - SHALL 只读取 `.xirang/model/`
  - SHALL NOT 从 `.xirang/history/` 自动恢复或补全 source
