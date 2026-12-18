---
entity: element-declaration
identity: status-command
kind: capability-specification
parent: deterministic-operations
title: Status Command
definition: Status Command 是活动 Change 的只读查询，展示制品状态、Goals 与 Required Corrections 分组进度、绑定记录和适用的质量概况，区分空结果、缺口和调用错误。
---

## Specification

### Section: Scope and Non-goals

status SHALL 只读展示活动 Change 的制品、两组顶层任务、绑定记录与适用的质量概况，不修改任务或审查历史。

### Section: Business Logic

`status` SHALL 先给出可确定的状态与阻塞项，再给出明细，分为以下几块，文本与 JSON 使用同一结构与枚举：

- **formation**：`status` 为 `ready` 或 `blocked`，`applyRequires` 与各制品的 `{id, status}`（`done`、`ready` 或 `blocked`）。
- **implementation**：`status` 由 Goals 与 Required Corrections 共同决定，取 `not-started`、`in-progress`、`resolved`、`complete` 或 `invalid`；`goals` 与 `corrections` 各为 `{total, done, skipped, pending, pendingIds}`，`done` 为 [x]、`skipped` 为 [-]、`pending` 为 [ ]；`skipped` 另列每个跳过项的 `{id, reason}`。Goals 全部完成而仍有待办修正时为 `in-progress`。子项不独立计数，无修正时计数为零。tasks.md 结构非法时为 `invalid` 并在 blockers 中报告，不给出半解析的计数。
- **quality**：`status` 取 `skipped`（`--no-quality`）、`absent`、`present` 或 `unreadable`（另附诊断），存在时给出可确定的已导入 Review 与 OPT 事实；详情由 `quality status` 查询。不以字段缺失表达这些情形。
- **records**：绑定记录的精确文件名列表，无绑定时为空列表；`--no-records` 时省略该块。清单不参与推进判定，隔离前后可据此核对。
- **blockers**：每项 `{code, path?, line?, message, owner}`，`owner` 由 code 确定（如任务结构问题为 `propose`）。阻塞项只在此处给出，不在 `diagnostics` 或文本 stderr 中重复。

文本首行为 Change 名与工作流名，随后按 formation、implementation、quality、records、blockers、artifacts 逐行呈现；制品状态用 `done`、`ready`、`blocked` 字样，不使用与任务勾选冲突的符号。semantic-delta 只给出各分区文件数，逐文件路径在 `--details` 中给出。

`status` SHALL 区分适用制品的就绪情况与质量进展。缺 `tasks.md` 为制品缺口。声明 `## Goals: none` 时 Goals 计数均为零，修正及其跳过按实际状态展示。即使任务待办或制品不齐，默认仍报告可确定的已导入 Review 与 OPT 事实及独立诊断。`--no-quality` 保留制品、两组进度、非质量诊断及适用记录清单，跳过 Quality 读取。两项查询开关均不改变 `formation.status` 的判定。状态为 blocked 时查询本身成功，退出码为 0。

### Section: Edge Cases and Exception Handling

未选目标且无活动 Change 时 SHALL 以 0 返回有效空查询，文本明确无活动 Change，不带创建指令或成功回执，JSON 的 data 为 {"changes":[]}。已有活动 Change 但未选时非零退出，诊断报告缺少必需的 --change 及可选项；显式不存在时报 Change '<name>' not found 并非零退出；JSON 失败以 success 为 false 和 diagnostics 表达，不冒充空查询。

### Section: Key Acceptance Cases

以下场景 SHALL 以Status Command 的实际输入与结果判定。

#### Acceptance Case: 双组分开

G1 完成且子项已跳过，G2 待办；R1 完成，R2 整项合法跳过。文本和 JSON 两组按总、完成、跳过、待办分别为 2/1/0/1、2/1/1/0，goals 的 `pendingIds` 为 ["G2"]，跳过项列出 R2 及理由，不列正文；`implementation.status` 为 `in-progress`。

#### Acceptance Case: 空与错误

无活动 Change 的空查询不是空 stdout；显式 --change missing 仍失败。

#### Acceptance Case: 独立选项

Quality 损坏，绑定 r.md。默认 `quality.status` 为 `unreadable` 并附诊断。--no-quality 时 `quality.status` 为 `skipped`，仍显示 r.md 和两组进度，无质量诊断；再加 --no-records 才省略清单。

#### Acceptance Case: 待办修正不被目标完成遮蔽

G1、G2 均已完成，R1 未勾选。`implementation.status` 为 `in-progress`，corrections 的 `pendingIds` 为 ["R1"]；文本在 implementation 下写明 1 项待办修正 R1，不呈现为已完成。
