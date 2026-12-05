---
entity: element-declaration
identity: apply
kind: element
parent: change-implementation
title: Apply
definition: Apply 是 Change Implementation 中落实 Change 项目改动的活动，独立承载按 Expected Semantic Model、Change Plan 与当前状态实施普通项目工作及处理相应修正。存在 tasks.md 时按执行与验证安排推进，并将结果交给 Verify；优化阶段集成受托 Opt 的实施与主 Agent 的最终验证编排，不承担逐方向选择协议或模型同步归档。
---

## MODIFIED Sections

### Section: 以 Expected Semantic Model 为目标

Apply SHALL 以 Expected Semantic Model 为项目目标状态。

- **开始 Change Implementation**
  - 当前模型与 Delta 可推导 Expected Model
  - Apply 依据该目标判断实现工作

Apply SHALL 从首次实现和首次修正起，按完整用户承诺而非已有实现或测试确定预期。从用户起点追到可观察结果；对契约要求不同结果的入口，分别核对区分条件及其结果。

首次进入或恢复 Apply 时，若 CLI 指出当前 Change 是目标读源，Apply SHALL 在检查绑定记录覆盖、相关 drift、整个 Change 就绪性和实施授权的前提下，依据经校验的当前 Change 读取所需目标语义，不用未发布的 Formal 补足目标。缺少授权时可做只读检查，不改项目；校验失败不得把预览或未经校验的 Delta 当作可实施的目标。基准已有语义内容的 Apply 不因首建增加前置检查。
