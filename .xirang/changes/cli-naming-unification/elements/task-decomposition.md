---
entity: element-declaration
identity: task-decomposition
kind: element
parent: apply
title: Task Decomposition
definition: Task Decomposition 是 Apply 按需安排与细化目标和修正的实施纪律。它使每项待做工作有可检查的完成边界，区分实际验证与进度标记；不预定执行主体、调度方式或具体实现方法。
---

## MODIFIED Sections

### Section: 任务执行失败处理

验证失败或缺少必要证据时，Apply SHALL 保持相应目标或修正待办。先查明实际失败或缺证的原因，按需诊断、修正和补证，只有实现与适用证据充分后才更新为完成。

补充上下文时，Apply SHALL 使用 Change artifacts、当前 Semantic Model 中的 Contracts、Semantic Model navigation 与当前 code evidence；MUST NOT 读取或要求 code-map，也 MUST NOT 使用已移除的 query navigation options。

- **目标或验证方向不明确**
  - Apply 发现目标含糊
  - SHALL 先读取 proposal、design、目标语义、当前 Semantic Model 中的相关 Contract 与项目代码；使用 `xirang arch impact` 和针对性 `xirang arch query --contract` 查明语义，不因首次模糊立即询问用户

- **项目上下文不足**
  - Apply 无法找到相关现有代码或测试
  - SHALL 获取实现证据，将探索转为当前目标的可验证步骤，不从模型猜 code paths
