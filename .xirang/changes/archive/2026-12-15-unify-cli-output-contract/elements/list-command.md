---
entity: element-declaration
identity: list-command
kind: capability-specification
parent: deterministic-operations
title: "List Command"
definition: "List Command 定义 `xirang list` 的行为：扫描活动 changes，统计任务完成度，并支持 `--json`（含 qualityStatus）、`--long` 与 `--sort` 输出；它只表达当前 active-change 表面，不提供 Contract 扫描或 Contract JSON listing。"
---

## MODIFIED Sections

### Section: Business Logic

默认表格 SHALL 展示名称与任务进度，--long 含标题、差量数量和任务状态。默认最近修改排序，--sort name 按名称，结果确定。沿用顶层 Goals 口径，不把修正或子项加入分母。totalTasks 包含跳过，completedTasks 仅统计 [x]，跳过单列 skippedTasks；有目标且无待办即处置完毕，不能声称跳过已完成；无任务仍为 No tasks。仅列修正的 Snack 以无普通目标呈现，JSON 的 `status` 为 `no-goals`，不误报没有工作或已经完成。两组详情由 status 提供。

JSON 的 `data.changes` 各项中的 `qualityStatus` SHALL 仅表示活动 Quality 记录是否存在且可读。缺记录为 `MISSING`，存在且有效为 `PRESENT`。不读取 Exchange，不以提交与工作区比较得出质量结论。记录版本不符或损坏时明确诊断，不能当作缺失。
