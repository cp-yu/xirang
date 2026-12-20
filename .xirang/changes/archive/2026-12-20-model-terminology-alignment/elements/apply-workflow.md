---
operation: MODIFIED
entity: element-declaration
identity: apply-workflow
kind: element
parent: apply
title: Apply Workflow
definition: Apply Workflow 是 Agent 进入或恢复 Apply 时的工作流程。它依据用户授权、制品、实际提交、进度和证据衔接实施、独立审查、可选优化与完成交接。具体修法、任务细化及 Subagent 的工作协议各由相应指导承担。
---

## MODIFIED Sections

### Section: Apply 完成时输出 archive 指引

Agent SHALL 在各项改进及其共同效果已有可信依据、计划的实施要求与目标模型的适用承诺已兑现、全部实施目标与 Required Corrections 完成或经用户明确跳过、已取得独立整体 Review 或用户明确要求跳过、已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时判断实施完成。随后在总结前主动读取并遵循 `xirang hooks --read apply.after`。

总结只提供用户尚未获知或发生变化的信息：两组进度、实际审查与跳过情况、发现如何解决、优化结果或未执行原因、仍有的问题和证据缺口、最终验证依据。继续使用同一实施工作区和分支，工作树由后续授权的 Git 操作处理。已获归档授权时进入 Archive，否则在末句用实际 Change 名提示 `xirang-archive-change`，由 Archive 负责后续交付检查。

### Section: 提交说明按用户指导

Apply 期间 Agent 的每次提交 SHALL 按 `xirang config project --read git.commitGuide` 输出的指导编写提交说明；该配置未设置或文件不可读时按常规约定撰写简洁说明。框架不规定提交说明的格式。Optimizer 按同一项目指导为自己保留的改进分项提交。

### Section: Key Examples

以下场景 SHALL 核对实际恢复位置与后续动作。

#### 初次进入与恢复位置

仅 Change 自身制品与绑定 Record 未提交时，记录基线不询问用户。另有无关文件时，用户选择停止则不纳入。已在工作树记录基线却从原始目录恢复时，核对失败，不能用原始目录重记基线。

#### 继续已提交的审查工作

G1 已完成、G2 仍需实现，G1 早审正在进行，继续 G2。之后整体评价已导入、修正 R1 待办时中断。恢复后先从原始意见和实现核对 R1，继续未完成的修正，不因已经有整体评价而直接完成。

#### 完成判断与交接

用户只授权 Apply。目标完成、必要证据充分、各项审查及处理完成，Agent 未运行 OPT 并记录原因。此时先读取完成 Hook 再总结，末句提示实际 Change 的归档方式，工作区与分支保持不变。用户已授权 Archive 时从同一位置进入归档。

#### 任务进度不等于实施完成

所有任务已完成，整体评价尚未返回。只报告任务已完成，不触发完成 Hook。Dashboard 按任务分类时使用 “Tasks Done”，不把它标成 “Completed Changes”。
