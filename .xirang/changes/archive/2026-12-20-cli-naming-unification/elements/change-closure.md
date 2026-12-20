---
operation: MODIFIED
entity: element-declaration
identity: change-closure
kind: element
parent: change-realization
title: Change Closure
definition: Change Closure 是按用户授权结束活动 Change 的阶段。交付应用通过校验的目标并封存，放弃只留档。本阶段协调 current Semantic Model 与制品的共同失败处理、独立的本地资料归档和交付后的交接，不代替实施判断或提供历史撤销。
---

## MODIFIED Sections

### Section: 原样归档 Change 制品

Change Closure SHALL 原样封存活动 Change 和当时仍绑定的活动 Record。只核对移动所需的绑定和路径，不复核记录落实情况；未绑定记录保留活动。封存不创建、重算或覆盖其他制品，目录内已有文件随目录原样移动。

### Section: 交付与失败边界

交付 SHALL 在一次调用内核实 Delta、完整目标和写入基准，应用实际模型差异并完成正式封存。归档范围外的未提交改动阻止交付。预览和交付使用相同的 Section 解释，仅检查本次新增和修改的目标 Section 正文是否为空；保留作者的 Markdown。非法操作在写入前拒绝。尚未建模时只有完整合法的首个目标可建立模型，放弃不创建 current Semantic Model 目录。

发生可捕获的正式移动失败时，撤回本次模型写入和移动，保留活动 Change、绑定 Record 和非本次创建的目录。不承诺跨进程恢复。交付或放弃正式封存成功后，在同一次调用内以同一日期和名称在原始工作区独立归档本次 Exchange，报告容量提醒；本地失败保留原件、给出警告，不撤回正式封存。仅查询已有归档不重做收束。

归档命令不执行 Git 提交。新交付由 Archive Agent 单独提交本次模型同步、Change 与绑定 Record 的归档及活动路径删除，排除无关工作。提交成功后才按实际回执和提交继续合并与清理；失败保留归档并报告已归档、未提交。成功交付后的业务修改须另起 Change，即使恢复旧行为也保留期间其他改动与归档历史，不提供撤销归档命令。
