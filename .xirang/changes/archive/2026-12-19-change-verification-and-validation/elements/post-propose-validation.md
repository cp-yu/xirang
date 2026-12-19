---
entity: element-declaration
operation: MODIFIED
identity: post-propose-validation
kind: element
parent: propose-workflow
title: Propose Review
definition: Propose Review 是 Propose 阶段对所形成或修订的 Change 的审查。它依据用户意图核对设计依据、计划与目标模型，按修订影响确定复核范围，并在最终制品上执行确定性校验。
---

## MODIFIED Sections

### Section: 计划一致性复核

Propose SHALL 在 Propose Review 中执行 Validation，分别核实实际 Change Plan 对本次演进和 Expected Semantic Model 对目标项目的表达是否忠实、完整地反映已确认的用户意图，检查遗漏、矛盾与无意增加的约束。新建与复杂修订对照完整最新 Decision Records、确认的 Design Summary 和后续裁决检查整个 Change；普通修订按实际影响复核。核对相关层级及未改动的承诺原文，不能以文件间相符代替忠实性。

检查方案能否实现每项改进、验收标准及证据要求能否揭露单项或组合失败，以及是否遗漏工作，包括声明 `## Goals: none` 时。按 [任务依据](element:tasks-document) 核对未跳过目标实际交付的引用与验证方向，单独复核跳过决定及剩余证据。识别需落实的 Section 或被移除宿主的覆盖缺口；实质遗漏补齐并复核，纯模型调整引起的警告在审阅中列名说明理由。历史引用只供追溯。

能按来源确定的错误直接修订，实质取舍呈现影响并逐项请用户裁决。校验错误或计划检查失败阻塞就绪；无误继续，无须逐件批准。Apply 核实就绪，不重复形成过程。

### Section: 收尾确定性校验门禁

Propose Review SHALL 在计划一致性复核与用户裁决后的最终制品上执行确定性校验作为收尾门禁：普通修订运行 `xirang check --change "<name>"`，联合校验整个目标、绑定记录的已确认结构和任务。新建及复杂修订运行 `xirang check --change "<name>" --preview` 并审阅生效差异；报错阻塞 Apply 就绪声明，最多修复一轮、复检一次，警告本身不阻塞。普通修订和完整收尾均 SHALL 对照当前目标语义、项目证据与用户决定判断每条警告；妨碍兑现承诺的问题须在交接前解决，说明新增或变化的决策影响。格式修复 SHALL 仅重述已有承诺，不得为了满足校验器而新增限制或行为；修复后 SHALL 重新核对受影响的语义结论。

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

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、处置与结果判定。

#### Acceptance Case: 跳过与真实遗漏并存

G1 取消导出，保留历史引用；S2 仍需实现且仅 G1 引用。按取消范围修订目标，为 S2 补齐实际负责的目标及引用，不能以跳过代替交付。若另有无需实施的 S3，审阅时列名说明理由。

#### Acceptance Case: 只跳过部分验证

用户只跳过一项验证，原业务承诺仍然有效。核对剩余依据，不能把跳过当成取消业务要求；对是否仍须交付存在实质歧义时请用户裁决。

#### Acceptance Case: 遗漏与矛盾

重试上限已从 3 次裁决为 2 次，记录和 Delta 均为 2 次，提案仍要求 3 次，修订提案；若只在历史背景中准确提及 3 次则无冲突。即使 Goals 声明为 none，仍需独立落实的验证目标被漏掉也阻塞就绪。

#### Acceptance Case: 一致的遗漏

用户明确要求断开连接后保留未提交内容，Plan 与目标模型却仅说明在线保存。即使两者一致且确定性校验成功，仍须补齐各自范围内遗漏的承诺并复核，不能把校验通过当作就绪。
