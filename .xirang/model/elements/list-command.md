---
entity: element-declaration
identity: list-command
kind: capability-specification
parent: deterministic-operations
title: List Command
definition: List Command 定义 `xirang list` 的行为：扫描活动 changes，统计任务完成度，并支持 `--json`（含 qualityStatus）、`--long` 与 `--sort` 输出；它只表达当前 active-change 表面，不提供 Contract 扫描或 Contract JSON listing。
---

## Specification

### Section: Scope and Non-goals

list SHALL 仅扫描 .xirang/changes/ 活动目录，排除 archive/，默认与 --changes 等价，不扫描 Contract。

### Section: Business Logic

默认表格 SHALL 展示名称与任务进度，--long 含标题、差量数量和任务状态。默认最近修改排序，--sort name 按名称，结果确定。沿用顶层 Goals 口径，不把修正或子项加入分母。totalTasks 包含跳过，completedTasks 仅统计 [x]，跳过单列 skippedTasks；有目标且无待办即处置完毕，不能声称跳过已完成；缺失任务文件仍为 No tasks。明确 `## Goals: none` 时无论有无修正均以无实施目标呈现，JSON 的 `status` 为 `no-goals`，不误报没有工作或已经完成。两组详情由 status 提供。

JSON 的 `data.changes` 各项中的 `qualityStatus` SHALL 仅表示活动 Quality 记录是否存在且可读。缺记录为 `MISSING`，存在且有效为 `PRESENT`。不读取 Exchange，不以提交与工作区比较得出质量结论。记录版本不符或损坏时明确诊断，不能当作缺失。

### Section: Edge Cases and Exception Handling

活动列表为空 SHALL 显示 No active changes found.；缺 changes 目录退出 1 并指引 setup。缺 tasks.md 仍列该 Change；格式错误明确诊断，不能按缺文件处理。

### Section: Key Acceptance Cases

以下场景 SHALL 以List Command 的实际输入与结果判定。

#### Acceptance Case: 目标进度和质量分离

G1 完成、G2 合法跳过、有待办 R1，目标总数 2、完成 1、跳过 1；无 Quality 时 qualityStatus 为 MISSING，status 查询仍能看到待办修正。

#### Acceptance Case: 仅归档

只有 archive/ 时列表为空；缺 tasks.md 的活动项仍显示 No tasks。

#### Acceptance Case: 仅有修正

声明 `## Goals: none` 后只列待办 R1。列表显示没有普通目标，目标总数、已完成与已跳过均为零，任务格式合法；`status` 仍报告一项待办修正。

#### Acceptance Case: 仅有实施基线

有合法基线且尚无独立评价，`list --json` 报 `qualityStatus: PRESENT`。导入评价、实施 HEAD 前进后仍为 `PRESENT`。记录损坏时报告具体问题。
