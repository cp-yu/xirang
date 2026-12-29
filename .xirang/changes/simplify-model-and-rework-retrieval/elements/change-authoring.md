---
identity: change-authoring
---

## MODIFIED Sections

### Section: 完整表达 Expected Semantic Model

Semantic Delta 完整表达本次对模型的改变，使 Expected Semantic Model 符合已确认的意图和适用的项目要求；没有改变时声明为空。在既定范围内合理补全必要的细节，超出依据的能力先由用户决定。

- 复用已有的标识。修改或移除 Section 前，在 current Semantic Model 中核对它的标题与原文；新增的内容来自已确认的设计。
- 模型为空时，第一个 Change 以空集为基准；需要建模时，写出 Expected Semantic Model 所需的全部内容，包括所用的 Relationship Kind 声明和唯一的 Project Root。已有的模型损坏时，不能当作空模型处理。
- 已有的上下文不足以确定改动后的语义时，按[模型读取指导](element:model-reading)取得所需的 [Expected Semantic Model](element:expected-semantic-model)。Expected Semantic Model 不依赖任务文件就能理解。
- 新建或复杂修订的全部制品写成并通过校验后，用 `xirang model show-diff --change <name> --summary` 核对[差异摘要](element:model-diff)与计数。概念退役、改名或重新定义时，核对包括未改动内容在内的全部 Element、Relationship Kind 声明与 Relationship，查明是否仍有失效的内容。出现非预期的改动时修正来源，解决前不能宣布就绪。

形成 Change 时不写入 current Semantic Model。
