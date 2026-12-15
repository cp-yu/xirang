---
entity: element-declaration
identity: post-propose-validation
kind: element
parent: propose-workflow
title: "Post-propose Validation"
definition: "Post-propose Validation 在 Propose 交接前核对设计依据、目标语义和计划的一致性，按修订影响确定复核范围。普通修订校验完整目标及任务，新建或复杂修订还审阅完整生效差异。报错阻塞就绪，警告按影响披露。"
---

## MODIFIED Sections

### Section: 计划一致性复核

Post-propose Validation SHALL 在确定性校验前按适用范围将 change-local Contracts、`proposal.md`、`design.md`、Semantic Delta 与存在的 `tasks.md` 联合对照各阶段取得的用户确认；不得仅以制品互相一致代替来源忠实性。复核 SHALL 检查修订决定在目标态中的每一处出现，包括 Delta 未改动的 Contract 文字；只有 Plan 保留准确的历史描述。已确认来源能确定修正方式时 SHALL 自行修正；属于共享决策分级中的用户裁决时 SHALL 呈现全部发现，一次请求一个决策并等待确认。既定范围内细节 MAY 在完成时披露，但不得借此大量扩写设计。新确认的行为及推导补充的可观察保证 SHALL 贯穿 Delta 与 Plan，不只藏于 design 或 tasks。复核 SHALL 确认 design.md 写明关键路径保证及各自的验证方式，缺失时补写。

复核 SHALL 检查两段覆盖：已采纳且适用的记录内容到目标语义，以及采用 Goals 时需实施的目标语义到 `tasks.md` 的目标归属。第一段 SHALL 按性质、决策状态与适用性筛选规范内容，直接核对条件、数值、例子、反例、时序与例外的目标语义；影响目标的 pending 决策先解决，excluded 与 informative 不强造 Contract。第二段 SHALL 检查本 Change Semantic Delta 中需要实现的每个 Section 都由交付它的未跳过目标引用，且未跳过任务的 Verify 与适用的 Contract 一致，不比它更窄、更宽或与之矛盾；不逐项假设单个结果出错再要求 Verify 单独判出，也不提前要求文件、命令、测试动作或逐项 executable Check。确定性校验报出未被引用的 Delta Section 或被移除 Element 时，SHALL 视为 tasks 覆盖缺口：按 tasks 的写作要求补齐引用，或在审阅中向用户说明该 Section 为何无需实现。引用存在不证明归属正确或 Verify 一致；双方共同遗漏的确认细节仍阻塞完成。缺失行为先补 Contract，再调整 Plan；未决意图交由用户裁决。

修订时 SHALL 核对取消决定、保留的历史依据与修订后的目标是否一致。跳过项的原引用和 Verify 描述取消前的工作，不按现行承诺改写或计入覆盖。对没有 Goals 的 `implementation-first` Change，核对实际改进与仍需处理的修正，不要求当前目标归属到任务。

- **检测到矛盾时自行修正**
  - 当前任务目标或 Verify 与 change-local 目标语义冲突，或比所引 Contract 更窄、更宽
  - 来源能确定修正方式时 SHALL 修正后继续复核，否则询问用户

- **矛盾反映用户意图不对齐**
  - 已确认来源不足以裁决
  - SHALL 呈现发现并等待用户决定，不自行新增目标行为

- **复核干净时无声继续**
  - 未发现矛盾或覆盖缺口
  - SHALL 进入确定性校验，不要求用户确认每一个制品

- **复核由 Propose 完成**
  - Apply 启动实施
  - Apply SHALL NOT 重新执行 Formation 的计划一致性复核

- **引用落在不交付该 Section 的目标上**
  - 所需 Section 只由不交付它的目标引用，或只有跳过任务的历史引用
  - SHALL 让交付它的未跳过目标引用，保留跳过项的历史依据

- **目标到任务存在遗漏**
  - 采用 Goals 时，需要实现的 Section 没有交付它的未跳过目标
  - SHALL 新增或调整目标并引用该 Section，不在任务内另造规范语义

- **未被引用的 Delta Section**
  - 确定性校验报出某个 MODIFIED Section 没有未跳过的目标引用
  - 该 Section 需要实现时，SHALL 由交付它的目标引用，没有这样的目标时新增目标；只澄清措辞时，SHALL 在审阅中说明无需实现的原因
