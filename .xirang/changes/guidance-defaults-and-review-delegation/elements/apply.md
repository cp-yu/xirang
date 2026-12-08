---
entity: element-declaration
identity: apply
kind: element
parent: change-implementation
title: Apply
definition: Apply 是 Change Implementation 中落实 Change 项目改动的活动，独立承载按 Expected Semantic Model、Change Plan 与当前状态实施普通项目工作及处理相应修正。存在 tasks.md 时按执行与验证安排推进，并将结果交给 Verify；优化阶段集成受托 Opt 的实施与主 Agent 的最终验证编排，不承担逐方向选择协议或模型同步归档。
---

## MODIFIED Sections

### Section: 提供可复现证据

Apply SHALL 为当前项目状态提供可复现证据。真实环境证据 SHALL 绑定其取得时的 commit 并存放在 Git 之外，记录所用命令、环境与输出文件位置，在 Review 委托与最终汇报中以文件路径和 commit 引用，不写入 Change 目录或 Quality 记录。

- **状态交给 Verify**
  - Apply 声明当前实现可评估
  - Verify 可取得证明目标行为的证据
