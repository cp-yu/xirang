---
entity: element-declaration
identity: quality-aware-instructions
kind: capability-specification
parent: deterministic-operations
title: Change 进度与质量概况
definition: Change 进度与质量概况是 status 汇集制品就绪情况、两组任务进度和质量事实的能力。它区分可继续处理的输入与需要补齐的形成制品，向 Agent 提供判断依据。实施完成和归档授权由参与者决定。
---

## Specification

### Section: Scope and Non-goals

推进状态 SHALL 反映当前形成路径的必需输入是否齐备。独立评估和质量活动的安排由 Agent 结合工作进度与证据判断。

### Section: Business Logic

`state` SHALL 只有 `blocked` 与 `ready`。缺少必需制品、该形成路径要求 Goals 却缺失或为空、已有任务清单不合法或无法可靠读取时，返回 `blocked` 和具体缺口。其余为 `ready`，包括合法待办、合法跳过，以及无任务文件或只列合法修正的 `implementation-first` Change。

默认查询 SHALL 同时提供已导入 Review 的类型、受审提交、目标范围及是否已导入整体评价，以及实际 OPT 交付或未执行原因的概况。既有待办和任务完成度不影响这些事实的可见性。Quality 缺失、内容或顺序均不决定 `state`。

### Section: Edge Cases and Exception Handling

状态 SHALL 不比较 HEAD 或工作区，不从历史意见顺序推断覆盖。读取不支持或损坏的 Quality 时明确诊断，不推定通过。

### Section: Key Acceptance Cases

以下组合 SHALL 验证推进状态与事实独立。

#### Acceptance Case: 待办修正与历史意见并存

G1 至 G3 已完成，R1 仍待办，同一提交上有两组目标评价、尚无整体评价。`state` 为 `ready`，仍显示 R1 待办与两组已导入事实。完成 R1 及必要复审后仍为 `ready`，此时仍无整体评价。对修正后提交的整体评价导入后，状态不变，各份意见分别显示实际受审提交。

#### Acceptance Case: 只有两个修正

Snack 的形成标记和其余制品齐全。只跟踪 R1 和 R2，二者均待办，状态 ready，Goals 为 0/0/0/0，修正的总数、完成、跳过、待办为 2/0/0/2。完成 R1、由用户跳过 R2 后保持 ready，修正进度为 2/1/1/0。缺少 R2 的 Skip 原因则 blocked。

#### Acceptance Case: 跳过理由不完整

目标完成 2、跳过 1，修正完成 1、跳过 1。合法跳过时默认查询与 `--no-quality` 均为 `ready`。删除父级必要的 Skip 后两者均为 `blocked`，已有独立评价不能弥补该缺口。
