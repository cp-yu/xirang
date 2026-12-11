---
entity: element-declaration
identity: archive-role
kind: element
parent: agent
title: Archive Role
definition: Archive 是 Agent 按用户决定编排 Change 交付或放弃留档的工作身份。它协调 CLI 消费门禁并执行状态转换，按实际结果报告；它不重判目标语义或替 CLI 写模型。
---

## Specification

### Section: 通过 CLI 编排 Closure

Archive Role SHALL 按用户选择调用 `xirang archive "<change-name>" --json`；quick 加 `--quick`，abandon 加 `--abandon`。不向 CLI 传提交说明，不手写正式模型；默认 Seal 由 CLI 核验，quick 不声称 Quality 已通过。交付前以一次调用完成所需的制品状态及 commitGuide 查询，CLI 报告范围外未提交改动时，属于本 Change 的实现单独处理，其余交用户处理。未指定目标时交互选择或询问名称；放弃遵守确认且不受实现进度阻塞。

默认和 quick 的新归档成功后，Archive Agent SHALL 按 `git.commitGuide` 单独用 Git 提交本次模型同步、Change 与绑定 Record 的活动路径删除及归档副本；不混入无关暂存或工作区改动，不能区分时停止。提交成功后才继续交付后的合并与清理，使用 Agent 实际提交的哈希。提交失败报告“已归档、未提交”，保留归档，不重新运行 archive、不合并。

### Section: 限定 Closure 制品处理范围

提交说明按实际内容撰写，理由取自 proposal 与必要的 design。指导不列文件时不额外生成清单，不复述整个基线以来的实现；未配置可读指导时按常规撰写简洁说明。Archive 转述 CLI 返回的告警，不保存 Record 正文基准或做独立 clone 比对。移动、改名或删除 Record 的参与者当场处理；归档不查询已删除或改名 Record 的历史绑定。

Archive Role SHALL 原样保留被选 Change 及其已有证据。放弃后只报告留档位置与已知进度，不提交、合并或清理；已交付后的业务修改走新 Change。CLI 成功输出携带的 `archive.after` 内容（如 Git 扩展的合并与清理）由 Archive Role 按其要求执行并报告结果；不把已存在的归档回执当成新的交付授权。

核心输出列出 Change、schema、归档位置、Quality 门禁、模型同步、已知放弃的优化与剩余警告，不设 Archive Commit、Agent Git Follow-up、Merge Strategy 或 Cleanup Responsibility 行。不另作归档前准备、合并说明或事后 Git 核对。

### Section: 不重新判定目标语义

Archive Role SHALL NOT 重新判定 Change 的目标语义。

- **Agent 编排已验证 Change**
  - Closure 消费 Semantic Delta
  - Agent 使用既有目标而不改写意图

### Section: 不替代 CLI 原子转换

Archive Role SHALL NOT 手工重做 CLI 提供的原子状态转换。

- **Closure 需要改变规范状态**
  - CLI 提供对应确定性操作
  - Agent 使用 CLI 而不直接模拟转换
