---
operation: MODIFIED
entity: element-declaration
identity: status-command
kind: element
parent: deterministic-operations
title: "Status Command"
definition: "Status Command 定义 xirang status 对 Change 制品、任务目标、绑定记录清单与默认 Quality 状态的查询，以及空查询和错误的结果。"
---

## ADDED Sections

### Section: 报告绑定 Record 清单

`xirang status --change "<name>"` SHALL 只读列出当前绑定记录的精确文件名。JSON `records` 每项仅含 `filename`，无绑定时省略。文本模式逐项给出名称。该清单独立于 `--no-quality`，不影响制品、任务和 Quality 的状态。`--no-records` 只跳过清单，可用于 Archive 制品预检。Git worktree 隔离转移前后可据此核对同一组绑定文件。

## REMOVED Sections

### Section: 报告绑定 Record 的覆盖状态
