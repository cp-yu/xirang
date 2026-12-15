---
entity: element-declaration
identity: status-command
kind: capability-specification
parent: deterministic-operations
title: "Status Command"
definition: "Status Command 是活动 Change 的只读查询，展示制品状态、Goals 与 Required Corrections 分组进度、绑定记录和适用的质量概况，区分空结果、缺口和调用错误。"
---

## MODIFIED Sections

### Section: Business Logic

文本和 JSON SHALL 分别给出 Goals（goals）、Required Corrections（requiredCorrections）的 total、completed [x]、skipped [-]、remaining [ ]，不重复任务正文。子项不独立计数，无修正时四项为零。结构非法时报告缺口，不将部分解析当成成功。文本逐项列出精确绑定文件名，JSON records 每项仅 filename，无绑定省略。`--no-records` 只跳过清单，清单不参与推进判定，隔离前后可据此核对。

`status` SHALL 区分适用制品的就绪情况与质量进展。在 `implementation-first` 下允许省略 `tasks.md`，也允许只列 Required Corrections。仅有修正时 Goals 四项均为零，修正及其跳过按实际状态展示。即使任务待办或制品不齐，默认仍报告可确定的已导入 Review 与 OPT 事实及独立诊断，详情由 `quality status` 查询。`--no-quality` 保留制品、两组进度、非质量诊断及适用记录清单，跳过 Quality 读取及相关输出。两项查询开关均不改变 `blocked` 或 `ready` 的判定。
