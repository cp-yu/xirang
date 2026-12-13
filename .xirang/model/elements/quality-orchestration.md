---
entity: element-declaration
identity: quality-orchestration
kind: element
parent: quality
title: Quality Orchestration
definition: Quality Orchestration 是 Quality 的 Review、Opt 检查与授权实施及 Seal 提示协议，独立承载协调者的范围、等待、后续投入、Git 恢复、提交与最终声明编排。它区分实现、独立审查和确定性记录责任，供 Apply 与 Archive 共用；不替 Reviewer 作结论，不让 CLI 自主选择优化工作。
---

## Specification

### Section: Coordinator 角色声明

Quality 提示词 SHALL 区分主 Agent、Optimizer、Reviewer 与 CLI：主 Agent 在委派前确保待审实现已提交且受托工作所需测试已运行通过，选择 `reviewKind` 与非冲突质量维度、处理输入错误和修正、核实委派对应、逐条记录并综合独立结论、决定 Opt 和最终 Seal；Reviewer 与 Optimizer 是携带完整息壤协议的 Xirang 子代理，自行取得所需的 Change、目标语义、证据与规则，其行为由各自协议规定，主 Agent 只按其制品 description 所列字段委派；CLI 只负责 上下文、opinion、Opt disposition、Seal 的确定性记录和门禁。主 Agent 和 Opt 的判断不能代替必需独立 Review。每次 Review 前所需测试指覆盖被审改动及其可能影响范围的测试；无法界定该影响时运行全量测试。

面向当前执行者的提示词 SHALL 使用直接祈使或 you，不用 The main Agent 含混自指；内部角色指向另一协调角色时保留明确角色区别，不机械全局替换。

### Section: 阶段模式标签

quality 工作流提示词 SHALL 使用 mode label 标记主要阶段切换，以提示认知上下文切换。Mode label SHALL NOT 应用于 checkpoint 子状态；这些只是单一 `[Mode: Checkpoint]` 认知模式内的实现分支。

- **主要阶段切换带有 mode label**

  - 工作流从证据准备切换到 reviewer 委派
  - step header SHALL 包含 `[Mode: Delegate Review]`
  - mode label SHALL 作为 step number 的前缀

- **Checkpoint 子状态不单独使用 mode label**

  - 工作流处于 checkpoint 管理阶段
  - 单个 checkpoint 状态 SHALL NOT 获得独立 mode label
  - SHALL 在 `[Mode: Checkpoint]` section 内描述

### Section: 显式 subagent delegation 指令

主 Agent SHALL 只按 Reviewer、Optimizer 制品 description 所列字段委派，字段即委派的全部内容；保证清单、字段之外的审查或优化指示，以及主 Agent 对证据的结论不进入委派。`incremental` 委派的审查对象为 Opt 后的累计工作、基线缺陷的修复、失败 Review 后的修正，或 Apply 中途提前部分审查所选的已完成目标。可并行委派多个维度，但同轮委派 SHALL 分工不冲突、每个 `full-change` 维度覆盖整个累计 Change；委派前先通过实际受审检出的 review-check，委派持其上下文。主 Agent 将逐条记录指导集中在 Review reference；收到后核对原委派并原样独立写入，不合并或另传初始上下文。任何必需维度失败、缺失或未解决时不得据其他 PASS 进入 Opt。错误委派或 HEAD 变化交回重新委派，不写 FAIL opinion。

### Section: Subagent 超时和等待规则

受托子代理的等待 SHALL 由 common 的回合与授权规则承担，quality 提示词不另行重复：等待会唤醒本会话的受托子代理时结束回合，终止受托子代理须先取得用户同意；记录有效意见不等同于整轮完成，缺失或无效意见既不算 PASS 也不算 FAIL。息壤不设子代理默认等待预算；一次工具等待超时或仅经过一段时间，不构成失败，也不触发询问。有用户明确约定的提醒则遵守该约定。

- **Subagent 未及时返回**

  - subagent 在预期时间内没有返回
  - coordinator SHALL NOT 将其视为失败
  - SHALL 继续等待
  - SHALL NOT 在收到结果前进入 payload 校验

- **用户约定的提醒**

  - 用户明确要求「十分钟后告诉我」时，主 Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。

### Section: Checkpoint 协议使用有序执行步骤

共享 reference SHALL 说明优化前独立 Review 和可恢复基线、按需中间保存、所需验证全部通过后的最终成功状态。失败可局部修正或撤销并保留可靠工作，不要求每方向 commit 或失败整批 reset/clean。恢复 SHALL 保留代码、commits/checkpoints、当前记录及全部历史；不能确认局部恢复则恢复可确认基线，再不能确认则停止。优化中断后 SHALL 在主 Agent 确认旧写入者已停止后核对原委托、最近进度与磁盘差异，默认继续同一委托；意外中断可能没有最终保存。记录 A 已完成而磁盘有半成品 B 时，检查 B 和相互影响后继续、修正或撤销，不直接判 B 完成或自动丢弃 A/B。未记录、未验证或过期证据需补查；归属或恢复可靠性不明时停止并交回主 Agent。只有主 Agent 主动开始新探索才建新委托。

### Section: 语言一致性

quality 工作流中新增或修改的 prompt text SHALL 使用与现有模板一致的语言。Mode label SHALL 使用 `[Mode: ...]` 形式。

- **Mode label 使用固定形式**

  - quality prompt 被组装
  - 所有 mode label SHALL 以 `[Mode: <Label>]` 形式出现

### Section: Git recovery 与 Seal 顺序

通过基线 full-change Review 后，协调 Agent SHALL 默认委托干净上下文的 Optimizer 执行一次只读 inspection，再依据证据、项目目标、约束、预期收益、成本和风险授权一组相关改进或说明停止理由；无需先找到具体改法才委托检查。每批 implementation 交付后，协调者核对实际改动与验证证据，决定继续当前 Opt、请求新的干净上下文 inspection 或停止；后续实施保持明确授权范围，以实际进展和预期价值判断继续，不强制每轮重启或固定轮数。

实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

Seal 前，所有保留且尚未独立审查的累计优化改动 SHALL 通过 full-change 或 incremental Review；协调者按累计影响选择范围，风险决定审查范围而非是否审查。允许多批后累计审查或提前审查；通过后继续修改，新增改动及其影响须再次独立审查。无变更交付不新增义务，也不取消先前未完成的审查或已确认缺陷修复义务。

失败 Review 的修正 SHALL 形成新 Git commit，并按修正审查流程复审；基线缺陷修复必须经针对修复及影响的 incremental Review。每次 Opt 委派用 opt-check 产生上下文，不按写入次序选基线。Seal 前收齐所有仍有效的委派，记录全部有效意见并确认发现处理、修正、验证和复审完成。仅 Quality 记录提交推进 HEAD 不改变受评实现。通常 Seal 绑定满足验证与提交关联的受审 commit。纯措辞裁定满足 `apply-quality-integration` 定义的条件时，协调 Agent 提交 B 并写入 `basedOn` 为 A 的 clarification，再以 B 为首次 Opt 基线默认 inspection；原 full-change PASS 仍绑定 A，clarification 不计作独立审查。恢复或直接进入 Opt、Seal 时，以已记录的 clarification 与 Git 中的 B 及当前证据为据，不以理由文字或受审 A 替代；无法确定 B 或证据不适用时返回核验或审查，不写 Seal。Seal 不比较 HEAD/工作区或执行测试，Archive 只检查有效记录的 Seal commit 存在。

### Section: 失败 full-change Review 后的修正审查

full-change Review 失败、修正已提交且所需测试已运行后，主 Agent SHALL 先取得针对修正的 incremental Review，再取得 full-change Review：

1. 续用给出失败意见的 Reviewer（每个失败维度各一）做 incremental Review，不新建 Reviewer，按其制品 description 所列字段委派，审查对象为所处理的 findings 及其所在 commit。Reviewer 按自身协议重读该 commit 到 HEAD 的差异，确认每条 finding 已解决且修正未破坏受影响行为；同一机制可达的其他情况按共享保证检查判断。
2. 各独立意见以 `incremental` 记录在实际受审 commit 上。意见为 FAIL 时，修正后再次续用同一 Reviewer。
3. incremental Review 通过后，委派新的 Reviewer 做 full-change Review，SHALL NOT 续用此前的 Reviewer。Seal 仍要求修正后新的 full-change Review 通过。
4. 该 full-change Review 失败时，从第 1 步重复。
