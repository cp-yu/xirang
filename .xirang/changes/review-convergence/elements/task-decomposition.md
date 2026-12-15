---
entity: element-declaration
identity: task-decomposition
operation: MODIFIED
kind: element
parent: apply
title: "Task Decomposition"
definition: "Task Decomposition 是 Apply 按需安排与细化目标和修正的实施纪律。它使每项待做工作有可检查的完成边界，区分实际验证与进度标记；不预定执行主体、调度方式或具体实现方法。"
---

## MODIFIED Sections

### Section: 任务执行失败处理

验证失败或缺少必要证据时，Apply SHALL 保持相应目标或修正待办。先查明实际失败或缺证的原因，按需诊断、修正和补证，只有实现与适用证据充分后才更新为完成。

补充上下文时，Apply SHALL 使用 Change artifacts、formal Contracts、Semantic Model navigation 与当前 code evidence；MUST NOT 读取或要求 code-map，也 MUST NOT 使用已移除的 query navigation options。

- **目标或验证方向不明确**
  - Apply 发现目标含糊
  - SHALL 先读取 proposal、design、目标语义、相关正式 Contract 与项目代码；使用 `xirang arch impact` 和针对性 `xirang arch query --contract` 查明语义，不因首次模糊立即询问用户

- **项目上下文不足**
  - Apply 无法找到相关现有代码或测试
  - SHALL 使用 CodeGraph 或 `rg`/`read` 获取实现证据，将探索转为当前目标的可验证步骤，不从模型猜 code paths

## ADDED Sections

### Section: 实施目标与验证方向

Apply SHALL 结合目标语义、计划、项目约束和代码证据安排文件、顺序与实际验证。优先处理可推进的待办修正，再继续普通目标。安排目标时遵守用户明确要求的次序，无指定次序时依据实际依赖选择。每个未跳过的目标以所引承诺及 Verify 确定完成边界。修正未附 Contract 或 Verify 时，以适用承诺和实际故障确定验证范围。

修改前对照行为和已有断言，追踪从用户入口到决定结果的机制，识别其他调用方和需要保持的相邻行为，明确能区分预期结果的观察。按风险选择复用、调整、增加、删除测试或一次性核实，以能暴露行为失守的结果判断是否达成。

### Section: 修正与进度维护

主 Agent SHALL 随实施维护任务。需要持续跟踪、跨步骤或可能跨会话的修正写入 Required Corrections，简单修正直接验证并提交。同因问题可作为一项处理。明确标记 `implementation-first` 的 Change 没有任务文件时，Review 后按需创建仅含修正的文件，保留修正的进度、子项和跳过原因。实际修正和已有实现的改进目标分开判断。

目标和修正可按需细化，父项是否完成根据实现及证据独立判断。经用户决定跳过的工作保留原因和历史依据；跳过影响目标语义时须由 Propose 修订。进度由任务记录，原始评价由 Quality 保存。

### Section: Key Acceptance Cases

以下场景 SHALL 区分业务目标、任务细化与已获得证据。

#### Acceptance Case: 用户未指定次序

G1、G2、G3 依次列出，代码表明 G3 是 G1 的前置。没有指定次序时可先做 G3；用户明确要求 G1 先做时遵守其要求。

#### Acceptance Case: 同因修正与一次处理

两条发现源自同一解析器，涉及两个入口且需要跨步骤验证。主 Agent 可用 R1 跟踪两处，不为每条发现建任务。另一处仅需直接改正一个诊断字段且可以当场核实，直接修正、验证和提交即可。

## REMOVED Sections

### Section: Apply Phase 0 SHALL 依据 task-level TDD 处理 pending task

### Section: Checks 是任务进度源
