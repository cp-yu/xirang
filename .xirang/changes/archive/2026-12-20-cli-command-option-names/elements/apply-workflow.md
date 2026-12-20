---
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
title: Apply Workflow
definition: Apply Workflow 是主 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及受托者的工作协议各由相应指导承担。
---

## MODIFIED Sections

### Section: 准备与恢复

`xirang-apply-change` SHALL 先确定并告知实际 Change，通过 `xirang status "<name>"` 取得制品路径和进度。`blocked` 或缺少必要制品时，指出形成制品或清单的具体缺口并交 Propose。加载共享模型上下文，先读完整 Plan，再按 `model/expected.md` 结合 `xirang expected` 索引与设计指向的对象读取改动及不变的依赖。核对全 Change 与已确认设计，不能把 `ready` 直接当作语义就绪。任务进度只描述任务本身，Dashboard 以 “Tasks Done” 标示任务全部完成的分类。

恢复时以实施基线、`tasks.md`、Git、Quality 与本次 Exchange 判断已完成的工作。缺少判断所需的评价细节时读取正式历史，对照已确认决定及其实际落实情况。从第一个尚未完成的适用步骤继续。接续中断且未交付的 OPT 时，向原执行者或接手者明示恢复原委派，交代进展与下一步；已有交付文件时先核实并处理原件。用户明确要求从头验证时保留已有历史，针对当前已提交状态重新取得独立整体评价。
