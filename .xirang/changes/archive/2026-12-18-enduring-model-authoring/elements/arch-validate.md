---
entity: element-declaration
identity: arch-validate
kind: capability-specification
parent: deterministic-operations
title: Arch Validate
definition: |-
  Arch Validate 是对当前正式模型或活动 Change 的期望模型进行只读记法与语义校验的命令。它判定完整模型是否有效，不承担任务进度判断或模型写回。
---

## MODIFIED Sections

### Section: Business Logic

无选择时 SHALL 校验 Formal 四分区的记法与语义。`--change <name>` 使用 Change 编译器在同一只读基准上联合应用四分区的声明，检查操作、身份前置条件、完整目标及严格移除。校验覆盖唯一根、非根唯一父节点、无环包含、precedes 无环、Metamodel、关系端点、适用契约及其结构。正常无诊断时退出 0，默认静默，JSON 仅交付成功。

完整校验 SHALL 按 [语义验证](element:semantic-validation) 核对正文中的 Element 引用；目标不存在时失败，普通链接不受影响。
