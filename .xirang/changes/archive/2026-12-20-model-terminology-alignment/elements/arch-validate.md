---
operation: MODIFIED
entity: element-declaration
identity: arch-validate
kind: capability
parent: deterministic-operations
title: Arch Check
definition: Arch Check 是对 current Semantic Model 进行只读记法与语义校验的命令。它判定完整模型是否有效，不校验 Change，不承担任务进度判断或模型写回。
---

## MODIFIED Sections

### Section: Edge Cases and Exception Handling

不接受 Delta 路径或 Change 选择选项；`--delta`、`--change` SHALL 按未知选项非零退出，不读取所指路径或 Change。参数、来源、记法或语义错误 SHALL 非零退出，保留适用的来源、标识、字段与位置及修正指导。无效操作不得解释为追加合并。诊断默认写 stderr，JSON 经统一对象交付。仅有警告不阻止成功。
