---
entity: element-declaration
identity: post-propose-validation
kind: element
parent: propose-workflow
title: "Post-propose Validation"
definition: "Post-propose Validation 在 Propose 交接前核对设计依据、目标语义和计划的一致性，按修订影响确定复核范围。普通修订校验完整目标及任务，新建或复杂修订还审阅完整生效差异。报错阻塞就绪，警告按影响披露。"
---

## ADDED Sections

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、处置与结果判定。

#### Acceptance Case: 跳过与真实遗漏并存

G1 取消导出，保留历史引用；S2 仍需实现且仅 G1 引用。按取消范围修订目标，为 S2 补齐实际负责的目标及引用，不能以跳过代替交付。若另有无需实施的 S3，审阅时列名说明理由。

#### Acceptance Case: 只跳过部分验证

用户只跳过一项验证，原业务承诺仍然有效。核对剩余依据，不能把跳过当成取消业务要求；对是否仍须交付存在实质歧义时请用户裁决。

## MODIFIED Sections

### Section: 收尾确定性校验门禁

Post-propose Validation SHALL 在计划一致性复核与用户裁决后的最终制品上执行确定性校验作为收尾门禁：普通修订运行 `xirang validate --change "<name>"`，联合校验整个目标、绑定记录的已确认结构和任务。新建及复杂修订运行 `xirang validate --change "<name>" --preview` 并审阅生效差异；报错阻塞 Apply 就绪声明，最多修复一轮、复检一次，警告本身不阻塞。普通修订和完整收尾均 SHALL 对照当前目标语义、项目证据与用户决定判断每条警告；妨碍兑现承诺的问题须在交接前解决，说明新增或变化的决策影响。格式修复 SHALL 仅重述已有承诺，不得为了满足校验器而新增限制或行为；修复后 SHALL 重新核对受影响的语义结论。

- **报错阻塞 Apply 就绪声明**

  - 确定性校验返回报错
  - SHALL 阻塞 Apply 就绪声明
  - SHALL 最多修复一轮并复检一次

- **修复后报错残留**

  - 修复一轮并复检后仍有报错
  - SHALL 保持阻塞并报告残留报错

- **仅警告不阻塞**

  - 确定性校验仅有警告且语义就绪已满足
  - 警告本身 SHALL 不阻塞 Apply 就绪声明
  - SHALL 说明警告对用户判断的影响；已审过且影响未变的警告不重复说明

Propose 的工作流提示 SHALL 只引导只读预览，不调用归档或写入正式模型。

### Section: 计划一致性复核

Post-propose Validation SHALL 在确定性校验前按适用范围将 change-local Contracts、`proposal.md`、`design.md`、Semantic Delta 与存在的 `tasks.md` 联合对照各阶段取得的用户确认；不得仅以制品互相一致代替来源忠实性。复核 SHALL 检查修订决定在目标态中的每一处出现，包括 Delta 未改动的 Contract 文字；只有 Plan 保留准确的历史描述。已确认来源能确定修正方式时 SHALL 自行修正；属于共享决策分级中的用户裁决时 SHALL 呈现全部发现，一次请求一个决策并等待确认。既定范围内细节 MAY 在完成时披露，但不得借此大量扩写设计。新确认的行为及推导补充的可观察保证 SHALL 贯穿 Delta 与 Plan，不只藏于 design 或 tasks。复核 SHALL 确认 design.md 写明关键路径保证及各自的验证方式，缺失时补写。

复核 SHALL 检查两段覆盖：已采纳且适用的记录内容到目标语义，以及采用 Goals 时需实施的目标语义到 `tasks.md` 的目标归属。第一段 SHALL 按性质、决策状态与适用性筛选规范内容，直接核对条件、数值、例子、反例、时序与例外的目标语义；影响目标的 pending 决策先解决，excluded 与 informative 不强造 Contract。第二段 SHALL 检查本 Change Semantic Delta 中需要实现的每个 Section 都由交付它的未跳过目标引用，且未跳过任务的 Verify 与适用的 Contract 一致，不比它更窄、更宽或与之矛盾；不逐项假设单个结果出错再要求 Verify 单独判出，也不提前要求文件、命令、测试动作或逐项 executable Check。对覆盖警告 SHALL 依据任务指导核实当前是否缺少必要工作。真实遗漏补齐任务与引用；无需实施的未引用 Section 逐项列名并在审阅时说明原因。用户取消目标时核对取消范围与目标语义；仅跳过部分验证时核对剩余依据。无法确定承诺是否继续时须请用户裁决。引用存在不证明归属正确或 Verify 一致；双方共同遗漏的确认细节仍阻塞完成。缺失行为先补 Contract，再调整 Plan；未决意图交由用户裁决。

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
