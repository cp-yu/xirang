---
entity: element-declaration
identity: task-decomposition
kind: element
parent: apply
title: Task Decomposition
definition: Task Decomposition 是 Apply 按需安排与细化目标和修正的实施纪律。它使每项待做工作有可检查的完成边界，区分实际验证与进度标记；不预定执行主体、调度方式或具体实现方法。
---

## MODIFIED Sections

### Section: 修正与进度维护

Agent SHALL 随实施维护任务。需要持续跟踪、跨步骤或可能跨会话的修正写入 Required Corrections，简单修正直接验证并提交。同因问题可作为一项处理。没有实施目标时在明确无目标声明后按需追加修正组，保留修正的进度、子项和跳过原因。实际修正和已有实现的改进目标分开判断。

目标和修正可按需细化，父项是否完成根据实现及证据独立判断。经用户决定跳过的工作保留原因和历史依据；若跳过影响改进或约束须请用户裁决并按需经 Propose 修订。进度由任务记录，原始评价由 Quality 保存。

### Section: Key Examples

以下场景 SHALL 区分实施目标、任务细化与已获得证据。

#### 用户未指定次序

G1、G2、G3 依次列出，代码表明 G3 是 G1 的前置。没有指定次序时可先做 G3；用户明确要求 G1 先做时遵守其要求。

#### 同因修正与一次处理

两条发现源自同一解析器，涉及两个入口且需要跨步骤验证。Agent 可用 R1 跟踪两处，不为每条发现建任务。另一处仅需直接改正一个诊断字段且可以当场核实，直接修正、验证和提交即可。
