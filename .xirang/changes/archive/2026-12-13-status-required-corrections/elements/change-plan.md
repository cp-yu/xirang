---
entity: element-declaration
identity: change-plan
kind: element
parent: change
title: "Change Plan"
definition: "Change Plan 是 Change 的辅助性组成。它通过 `proposal.md`、`design.md` 与 `tasks.md` 共同解释该 Change 的意图与路径；它帮助用户审查 Change，并帮助 Agent 生产与执行 Semantic Delta，但不独立定义目标语义。"
---

## MODIFIED Sections

### Section: Tasks 安排待执行工作

当实现尚未发生时，`tasks.md` SHALL 与用户对齐待完成的实施目标及需要覆盖的验证方向，以目标 Semantic Delta 为依据，不预先列举实施文件、测试命令或一般技术依赖和子任务；Apply SHALL 根据当时项目状态决定具体实施与验证方式。用户明确要求的先后次序 SHALL 保留，未明确要求的任务顺序不构成执行约束。

在实施中，Goals 与 Required Corrections 分别记录目标和修正，均可细化一层并区分待办、完成和用户明确跳过；细化不取代目标验收或成为执行日志。

- **Intent-first Change 进入实现**
  - 项目改动尚待落实
  - tasks 提供目标、验证方向与适用的用户指定次序
