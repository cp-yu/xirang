---
entity: element-declaration
identity: quality-orchestration
kind: element
parent: quality
title: Quality Orchestration
definition: Quality Orchestration 是 Quality 的 Review、Opt 检查与授权实施及 Seal 提示协议，独立承载协调者的范围、等待、后续投入、Git 恢复、提交与最终声明编排。它区分实现、独立审查和确定性记录责任，供 Apply 与 Archive 共用；不替 Reviewer 作结论，不让 CLI 自主选择优化工作。
---

## MODIFIED Sections

### Section: Coordinator 角色声明

Quality 提示词 SHALL 区分主 Agent、Optimizer、Reviewer 与 CLI：主 Agent 在委派前确保待审实现已提交且受托工作所需测试已运行通过，选择 `reviewKind` 与非冲突质量维度、处理输入错误和修正、等待并合并 Reviewer 结论、决定 Opt 和最终 Seal；Reviewer 与 Optimizer 是携带完整息壤协议的 Xirang 子代理，自行取得所需的 Change、目标语义、证据与规则，其行为由各自协议规定，主 Agent 只按其制品 description 所列字段委派；CLI 只负责 v5 opinion、Opt disposition、Seal 的确定性记录和门禁。主 Agent 和 Opt 的判断不能代替必需独立 Review。每次 Review 前所需测试指覆盖被审改动及其可能影响范围的测试；无法界定该影响时运行全量测试。

面向当前执行者的提示词 SHALL 使用直接祈使或 you，不用 The main Agent 含混自指；内部角色指向另一协调角色时保留明确角色区别，不机械全局替换。

### Section: 显式 subagent delegation 指令

主 Agent SHALL 只按 Reviewer、Optimizer 制品 description 所列字段委派，字段即委派的全部内容；保证清单、字段之外的审查或优化指示，以及主 Agent 对证据的结论不进入委派。`incremental` 委派的审查对象为 Opt 后的累计工作、基线缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的已完成目标。可并行委派多个维度，但同轮委派 SHALL 分工不冲突、每个 `full-change` 维度覆盖整个累计 Change；收齐有效结果后由主 Agent 合并为一条 Review opinion，保留重要结论与修正，任一必需维度失败或未解决时不能 PASS。错误委派或 HEAD 变化交回重新委派，不写 FAIL opinion。

### Section: Subagent 超时和等待规则

受托子代理的等待 SHALL 由 common 的回合与授权规则承担，quality 提示词不另行重复：等待会唤醒本会话的受托子代理时结束回合，终止受托子代理须先取得用户同意；Review 一轮在收齐各必需维度的有效意见前不记录，缺失或无效意见既不算 PASS 也不算 FAIL。息壤不设子代理默认等待预算；一次工具等待超时或仅经过一段时间，不构成失败，也不触发询问。有用户明确约定的提醒则遵守该约定。

- **Subagent 未及时返回**

  - subagent 在预期时间内没有返回
  - coordinator SHALL NOT 将其视为失败
  - SHALL 继续等待
  - SHALL NOT 在收到结果前进入 payload 校验

- **用户约定的提醒**

  - 用户明确要求「十分钟后告诉我」时，主 Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。

### Section: 失败 full-change Review 后的修正审查

full-change Review 失败、修正已提交且所需测试已运行后，主 Agent SHALL 先取得针对修正的 incremental Review，再取得 full-change Review：

1. 续用给出失败意见的 Reviewer（每个失败维度各一）做 incremental Review，不新建 Reviewer，按其制品 description 所列字段委派，审查对象为所处理的 findings 及其所在 commit。Reviewer 按自身协议重读该 commit 到 HEAD 的差异，确认每条 finding 已解决且修正未破坏受影响行为；同一机制可达的其他情况按共享保证检查判断。
2. 合并后的意见以 `incremental` 记录在实际受审 commit 上。意见为 FAIL 时，修正后再次续用同一 Reviewer。
3. incremental Review 通过后，委派新的 Reviewer 做 full-change Review，SHALL NOT 续用此前的 Reviewer。Seal 仍要求最新 full-change Review 通过。
4. 该 full-change Review 失败时，从第 1 步重复。
