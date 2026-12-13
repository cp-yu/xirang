---
entity: element-declaration
identity: list-command
operation: MODIFIED
kind: capability-specification
parent: deterministic-operations
title: "List Command"
definition: "List Command 定义 `xirang list` 的行为：扫描活动 changes，统计任务完成度，并支持 `--json`（含 qualityStatus）、`--long` 与 `--sort` 输出；它只表达当前 active-change 表面，不提供 Contract 扫描或 Contract JSON listing。"
---

## ADDED Sections

### Section: Scope and Non-goals

list SHALL 仅扫描 .xirang/changes/ 活动目录，排除 archive/，默认与 --changes 等价，不扫描 Contract。

### Section: Business Logic

默认表格 SHALL 展示名称与任务进度，--long 含标题、差量数量和任务状态。默认最近修改排序，--sort name 按名称，结果确定。沿用顶层 Goals 口径，不把修正或子项加入分母。totalTasks 包含跳过，completedTasks 仅统计 [x]，跳过单列 skippedTasks；有目标且无待办即处置完毕，不能声称跳过已完成；无任务仍为 No tasks。两组详情由 status 提供。

JSON 的 qualityStatus 仅反映 Quality 记录与 Seal：缺记录 MISSING，记录存在但 Seal 缺失或提交不可解析为 dirty，有效为 clean；不比较 HEAD、工作区或采用旧快照。可唯一确定适用澄清时附 qualityClarification: {commit, basedOn}，否则省略，不按意见到达次序推断。

### Section: Edge Cases and Exception Handling

活动列表为空 SHALL 显示 No active changes found.；缺 changes 目录退出 1 并指引 setup。缺 tasks.md 仍列该 Change；格式错误明确诊断，不能按缺文件处理。

### Section: Key Acceptance Cases

以下场景 SHALL 以List Command 的实际输入与结果判定。

#### Acceptance Case: 目标进度和质量分离

G1 完成、G2 合法跳过、有待办 R1，目标总数 2、完成 1、跳过 1；无 Quality 时 qualityStatus 为 MISSING，status 查询仍能看到待办修正。

#### Acceptance Case: 仅归档

只有 archive/ 时列表为空；缺 tasks.md 的活动项仍显示 No tasks。

## REMOVED Sections

### Section: Command Execution

### Section: Task Counting

### Section: Output Format

### Section: Empty State

### Section: Error Handling

### Section: 排序保持确定性

### Section: list --json 输出包含 quality 状态
