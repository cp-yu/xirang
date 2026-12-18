---
entity: element-declaration
identity: change-closure
kind: element
parent: change-realization
title: Change Closure
definition: |-
  Change Closure 是按用户授权结束活动 Change 的阶段。交付应用通过校验的目标并封存，放弃只留档。本阶段协调正式模型与制品的共同失败处理、独立的本地资料归档和交付后的交接，不代替实施判断或提供历史撤销。
---

## MODIFIED Sections

### Section: 收束模式与授权

Change Closure SHALL 通过同一归档入口响应用户明确授权的交付或放弃。交付前按 [Change 制品边界](element:change) 核对完整性、两组任务及子项、整体 Review 情况。说明不完整的制品、待办与已知原因、合法跳过及其原因，以及既未取得也未经用户要求跳过的整体 Review。清单无效或不可读时说明无法可靠判断。有上述缺口时须在用户知情后取得继续交付的确认；已授权的跳过不需再次批准。未获授权不写模型或移动制品。归档本身不以独立审查或优化为条件。

交付校验并应用 Delta，封存至 archive 的日期目录。放弃在任意进度下均可选择，只提示可核实的已勾选目标进度，确认后封存至 archive/abandoned 的日期目录，不应用 Delta、不回退实现、不触发合并或清理。需要 CLI 确认时默认不继续，`--yes` 可代替交互但保留提示。
