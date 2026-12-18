---
entity: element-declaration
identity: list-command
kind: capability-specification
parent: deterministic-operations
title: List Command
definition: List Command 定义 `xirang list` 的行为：扫描活动 changes，统计 Goals 与 Required Corrections 的进度和对象级改动数，并支持 `--json`（含 Quality 记录可用性）、`--long` 与 `--sort` 输出；它只表达当前 active-change 表面，不提供 Contract 扫描或 Contract JSON listing。
---

## Specification

### Section: Scope and Non-goals

list SHALL 仅扫描 .xirang/changes/ 活动目录，排除 archive/，默认与 --changes 等价，不扫描 Contract。

### Section: Business Logic

默认表格 SHALL 展示名称、`status` 与 Goals 进度，--long 另含标题、改动对象数及 Goals、Required Corrections 的完成情况；无标题时不重复输出名称。默认最近修改排序，--sort name 按名称，`--sort` 取其他值时以 `INVALID_ARGUMENT` 非零退出，结果确定。日期一律为 ISO 8601（文本为 `YYYY-MM-DD`），不随系统区域变化。

JSON 的 `data.changes` 各项为 `{name, title, valid, status, goals, corrections, changedObjects, quality, lastModified}`，`valid` 表示该 Change 能否编译为有效目标。`goals` 与 `corrections` 各为 `{total, done, skipped, pending, pendingIds}`：Goals 沿用顶层口径，不把修正或子项加入分母；`done` 仅统计 [x]，`skipped` 统计 [-]，`total` 包含跳过；Required Corrections 单独计数。`changedObjects` 为该 Change 编译结果的对象级改动数。文本与 JSON 使用同一 `status` 枚举与计数。

`status` SHALL 由 Goals 与 Required Corrections 共同决定，使用与 `xirang status` 相同的进度计算：任一项待办为 `in-progress`（有 Goals 且全部项待办为 `not-started`），全部完成为 `complete`，全部处置完毕且含跳过为 `resolved`；Goals 全部完成而仍有待办修正时 SHALL NOT 显示完成或 resolved。缺失任务文件为 `no-tasks`，明确 `## Goals: none` 且无待办修正时为 `no-goals`，任务格式非法为 `invalid`，不能声称跳过已完成。

`quality` SHALL 仅表示活动 Quality 记录是否存在且可读：缺记录为 `absent`，存在且有效为 `present`。不读取 Exchange，不以提交与工作区比较得出质量结论。记录版本不符或损坏时明确诊断，不能当作缺失。某个 Change 无法编译时该项 `valid: false`、`changedObjects: null` 并附诊断，其余字段照常。

### Section: Edge Cases and Exception Handling

活动列表为空 SHALL 显示 No active changes found.；缺 changes 目录退出 1 并指引 setup。缺 tasks.md 仍列该 Change；格式错误明确诊断，不能按缺文件处理。

### Section: Key Acceptance Cases

以下场景 SHALL 以List Command 的实际输入与结果判定。

#### Acceptance Case: 目标进度和质量分离

G1 完成、G2 合法跳过、有待办 R1：goals 为总数 2、完成 1、跳过 1、待办 0，corrections 待办 1；`status` 为 `in-progress`，不显示完成或 resolved；无 Quality 时 `quality` 为 `absent`。

#### Acceptance Case: 仅归档

只有 archive/ 时列表为空；缺 tasks.md 的活动项仍显示 No tasks。

#### Acceptance Case: 仅有修正

声明 `## Goals: none` 后只列待办 R1。goals 各项均为零，corrections 待办 1，`status` 为 `in-progress`；R1 完成后为 `no-goals`。

#### Acceptance Case: 仅有实施基线

有合法基线且尚无独立评价，`list --json` 报 `quality: present`。导入评价、实施 HEAD 前进后仍为 `present`。记录损坏时报告具体问题。

#### Acceptance Case: 改动对象数与日期

某 Change 修改一个 Element 的声明与两个 Section，并移除一条 Relationship：`changedObjects` 为 2，与 `show` 的 `counts.objects` 相同。最后修改时间早于 30 天时，文本日期仍为 `YYYY-MM-DD`。`--sort size` 非零退出。
