---
entity: element-declaration
identity: quality-aware-instructions
operation: MODIFIED
kind: capability-specification
parent: deterministic-operations
title: "Quality-aware Instructions"
definition: "Quality-aware Instructions 是 status 联合两组任务处置与确定性 Quality 门禁判定推进状态的能力。它辅助选择后续活动，不替代实际审查、证据判断或交付声明。"
---

## ADDED Sections

### Section: Scope and Non-goals

推进状态 SHALL 描述仍需实施、核实或进入质量阶段的可能性，不宣告获准送审或全部维度通过。

### Section: Business Logic

status SHALL 顺序判定：必需制品缺失、任务文件缺失、无目标或结构非法时 blocked；否则任一组有待办或指定 --no-quality 时 ready。只有两组均已处置且启用 Quality 时复用确定性门禁：缺 full-change PASS 或变更 Opt 缺少提交关联有效的非提前完整或增量 PASS 为 needs_review；具备这些条件但缺有效 Opt 处置或 Seal 为 needs_optimize；门禁和 Seal 提交均有效为 all_done。只读 Opt 不引入审查义务。

### Section: Edge Cases and Exception Handling

状态 SHALL 不比较 HEAD 或工作区，不从历史意见顺序推断覆盖。读取不支持或损坏的 Quality 时明确诊断，不推定通过。

### Section: Key Acceptance Cases

以下场景 SHALL 以Quality-aware Instructions 的实际输入与结果判定。

#### Acceptance Case: 遗漏修正

Goals 3/3，`- [ ] R1: 修复直接送审时遗漏的检查` 未处理，即使 Review 通过仍 ready；修正 1/1 后无审查为 needs_review，有有效 Seal 则 all_done。

#### Acceptance Case: 跳过不冒充完成

目标完成 2、跳过 1，修正完成 1、跳过 1，跳过合法且有有效 Seal 为 all_done；--no-quality 为 ready；删除父级必要 Skip 后均 blocked。

## REMOVED Sections

### Section: 联合目标与 Quality 判定推进状态
