---
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
title: "Apply Workflow"
definition: "Apply Workflow 是主 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及受托者的工作协议各由相应指导承担。"
---

## MODIFIED Sections

### Section: 记录 Change 基线

Apply SHALL 在准备后、实施前于选定的实际实施检出运行 `xirang quality baseline "<name>"`，在任何转移提交前记录基线。首次记录默认取 HEAD；交接已指定实现起点时以 `--base` 保留该起点。在没有 Change 隔离记录的 linked worktree 中，须同时以 `--exchange-root <sourceRoot>` 指定经核验的 Exchange 所属 checkout 根。若未提交的修改仅涉及本 Change 目录和绑定 Record，可直接记录。若列出其他未提交路径，询问用户纳入或停止，只有用户选择纳入时才保留原起点并带 `--include-dirty` 重试。建立基线时保持原件。已有基线时只核对实际检出与分支，不因 HEAD 推进而改写。恢复时在当前检出核对；位置不符则暂停，在记录的实施检出与分支恢复。

### Section: 准备与恢复

`xirang-apply-change` SHALL 先确定并告知实际 Change，通过 `xirang status --change "<name>"` 取得制品路径和进度。`blocked` 或缺少必要制品时，指出形成制品或清单的具体缺口并交 Propose。加载共享模型上下文，读取适用的 Plan 文件，再从 `xirang expected` 索引选择需要的目标语义。核对全 Change 与已确认设计，不能把 `ready` 直接当作语义就绪。任务进度只描述任务本身，Dashboard 以 “Tasks Done” 标示任务全部完成的分类。

恢复时以实施基线、适用的任务文件、Git、Quality 与本次 Exchange 判断已完成的工作。缺少判断所需的评价细节时读取正式历史，对照已确认决定及其实际落实情况。从第一个尚未完成的适用步骤继续。接续中断且未交付的 OPT 时，向原执行者或接手者明示恢复原委派，交代进展与下一步；已有交付文件时先核实并处理原件。用户明确要求从头验证时保留已有历史，针对当前已提交状态重新取得独立整体评价。
