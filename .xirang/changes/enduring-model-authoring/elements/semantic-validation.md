---
entity: element-declaration
identity: semantic-validation
kind: element
parent: semantic-model
title: Semantic Validation
definition: |-
  Semantic Validation 定义 Semantic Model 语义验证器的检查契约：ownership cardinality、precedes DAG、metadata 完整性、结构化错误输出与 Kind 约束执行。它以当前四分区 Semantic Model 为对象，不依赖 LikeC4 nesting 或 legacy spec registry。
---

## ADDED Sections

### Section: 完整目标中的引用闭包

验证器 SHALL 按 [正文引用](element:semantic-model) 的承载位置和身份检查所校验完整模型的全部显式引用。目标 Element 不存在时报 ERROR，指出引用方及所缺身份。Formal、Candidate 与 Expected 分别在自身状态检查，后者联合应用全部 Entries 后检查，包含未修改的宿主。是否准确使用目标语义由 Agent 判断。

### Section: Key Acceptance Cases

完整性 SHALL 按所在模型状态判定。

#### Acceptance Case: 同批新增与残留

同一 Delta 添加没有 Contract 的合法 Element D，并在 A 的 Definition 和 B 的验收案例引用 D，存在性检查通过。移除 D 时，即使只剩未改动的 B 仍引用 D，也报错；有同名 Kind 或普通文档链接均不能补足该目标。

#### Acceptance Case: 写作判断与语法门槛

Kind 要求 Contract，只有一个自命名的完整机制且无案例可通过；缺失 Contract 仍失败。其余结构合法时，案例在其他 Section、验收区只有自身正文或有名案例正文为空，均不单独报错；无标题或同区同名案例仍失败。

### Section: 通用契约结构

验证器 SHALL 按 Kind 的契约策略、通用 Section 和案例结构校验，不从业务标题或 `contractFormat` 选择检查。没有固定的业务标题清单或最低案例数。保留 Section 自身正文、规范关键词、标题和同一 Section 内案例名唯一性等通用检查。案例的组织位置、验收区是否有案例、单个案例正文是否充分由作者与审查者负责，解析、查询、差异与写回按实际所属 Section 保留。
