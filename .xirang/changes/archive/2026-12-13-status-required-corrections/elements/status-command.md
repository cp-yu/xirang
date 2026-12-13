---
entity: element-declaration
identity: status-command
operation: MODIFIED
kind: capability-specification
parent: deterministic-operations
title: "Status Command"
definition: "Status Command 是活动 Change 的只读查询，展示制品状态、Goals 与 Required Corrections 分组进度、绑定记录和适用的质量概况，区分空结果、缺口和调用错误。"
---

## ADDED Sections

### Section: Scope and Non-goals

status SHALL 只读展示活动 Change 的制品、两组顶层任务、绑定记录与适用的质量概况，不修改任务或审查历史。

### Section: Business Logic

文本和 JSON SHALL 分别给出 Goals（goals）、Required Corrections（requiredCorrections）的 total、completed [x]、skipped [-]、remaining [ ]，不重复任务正文；子项不独立计数，无修正时四项为零。结构非法时报告缺口，不将部分解析当成成功。文本逐项列出精确绑定文件名，JSON records 每项仅 filename，无绑定省略；--no-records 只跳过清单，清单不参与推进判定，隔离前后可据此核对。

--no-quality 独立保留制品、两组进度、非质量诊断及适用记录清单，不读取或评估 Quality、不输出其诊断，只返回 blocked 或 ready。默认按推进判定给出概况，历史用 quality status 查询。

### Section: Edge Cases and Exception Handling

未选目标且无活动 Change 时 SHALL 以 0 返回有效空查询，文本明确无活动 Change，不带创建指令或成功回执，JSON 为 {"changes":[]}。已有活动 Change 但未选时非零退出，stderr 报 Missing required option --change 及可选项；显式不存在时报 Change '<name>' not found 并非零退出；--json 诊断结构化。

### Section: Key Acceptance Cases

以下场景 SHALL 以Status Command 的实际输入与结果判定。

#### Acceptance Case: 双组分开

G1 完成且子项已跳过，G2 待办；R1 完成，R2 整项合法跳过。文本和 JSON 两组按总、完成、跳过、待办分别为 2/1/0/1、2/1/1/0，不列正文。

#### Acceptance Case: 空与错误

无活动 Change 的空查询不是空 stdout；显式 --change missing 仍失败。

#### Acceptance Case: 独立选项

Quality 损坏，绑定 r.md。--no-quality 仍显示 r.md 和两组进度，无质量诊断；再加 --no-records 才省略清单。

## REMOVED Sections

### Section: Status command exits gracefully when no changes exist

### Section: Existing status validation behavior is preserved

### Section: 不读取 Quality 的制品状态

### Section: 报告绑定 Record 清单
