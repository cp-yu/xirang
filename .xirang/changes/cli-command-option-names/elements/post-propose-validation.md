---
entity: element-declaration
identity: post-propose-validation
kind: element
parent: propose-workflow
title: Propose Review
definition: Propose Review 是 Propose 阶段对所形成或修订的 Change 的审查。它依据用户意图核对设计依据、计划与目标模型，按修订影响确定复核范围，并在最终制品上执行确定性校验。
---

## MODIFIED Sections

### Section: 收尾确定性校验门禁

Propose Review SHALL 在计划一致性复核与用户裁决后的最终制品上执行确定性校验作为收尾门禁：普通修订运行 `xirang check "<name>"`，联合校验整个目标、绑定记录的已确认结构和任务。新建及复杂修订运行 `xirang check "<name>"`，并以 `xirang expected "<name>"` 审阅生效的改动；报错阻塞 Apply 就绪声明，最多修复一轮、复检一次，警告本身不阻塞。普通修订和完整收尾均 SHALL 对照当前目标语义、项目证据与用户决定判断每条警告；妨碍兑现承诺的问题须在交接前解决，说明新增或变化的决策影响。格式修复 SHALL 仅重述已有承诺，不得为了满足校验器而新增限制或行为；修复后 SHALL 重新核对受影响的语义结论。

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

Propose 的工作流提示 SHALL 只引导只读预览，不调用归档或写入 current Semantic Model。
