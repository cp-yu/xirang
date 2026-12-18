---
entity: element-declaration
identity: semantic-validation
kind: element
parent: semantic-model
title: Semantic Validation
definition: Semantic Validation 定义 Semantic Model 语义验证器的检查契约：ownership cardinality、precedes DAG、metadata 完整性、结构化错误输出与 Kind 约束执行。它以当前四分区 Semantic Model 为对象，不依赖 LikeC4 nesting 或 legacy spec registry。
---

## Specification

### Section: 语义验证器 SHALL 检查 ownership cardinality

语义验证器 SHALL 将层级 containment 解释为 abstraction/refinement，而非 domain ownership。语义内容为空时校验通过；非空模型 SHALL 恰有一个 Project Root；每个非 root element SHALL 恰有一个 parent，containment SHALL 无环，并 SHALL 遵守 Metamodel 中显式声明的 parent/child constraints。

- **检测缺失 Project Root**
  - 模型已有语义内容（例如仅声明根 Kind `hello-project`），但没有 Project Root Element 实例
  - SHALL 返回 `MISSING_PROJECT_ROOT` ERROR

- **检测多个 Project Roots**
  - 新版 model 包含多个 root elements
  - SHALL 返回 `MULTIPLE_PROJECT_ROOTS` ERROR
  - SHALL 列出 root element IDs

- **检测 containment cycle**
  - parent chain 形成 cycle
  - SHALL 返回 `CONTAINMENT_CYCLE` ERROR
  - SHALL 展示 cycle path

- **默认开放与显式约束**
  - Metamodel 未声明 kind pair constraint
  - nesting SHALL 通过
  - Metamodel 明确禁止该 parent/child pair
  - SHALL 返回 `INVALID_CONTAINMENT` ERROR

- **Root 缺失或重复**
  - 非空模型不包含 Project Root 或包含多个 Project Roots
  - validation SHALL 返回 ERROR
  - SHALL 列出检测到的 root element IDs

### Section: 验证器 SHALL 检测 precedes cycle

验证器 SHALL 确保 `precedes` relations 形成有向无环图，并 SHALL 对任意 element kinds 使用 canonical identity 报告 path。

- **检测简单 cycle**
  - `precedes` relations 为 A → B、B → C、C → A
  - 运行语义验证
  - SHALL 返回包含 A → B → C → A 的 ERROR

- **检测自环**
  - element 声明 A `precedes` A
  - SHALL 返回 self-loop ERROR

- **DAG 通过验证**
  - `precedes` relations 形成 DAG
  - cycle validation SHALL 通过

### Section: 验证器 SHALL 检查 metadata 完整性

验证器 SHALL 检查每个新版 element 包含唯一、非空 identity 与完整 Definition，并通过 identity source index 检查 contract completeness。

- **缺失 identity**
  - 新版 element 未声明合法 identity
  - SHALL 返回 `MISSING_IDENTITY` ERROR

- **重复 identity**
  - 多个 elements 声明相同 identity
  - SHALL 返回 `DUPLICATE_IDENTITY` ERROR
  - SHALL 列出冲突 identities

- **Required contract 缺失**
  - element kind 的 `contractPolicy` 为 `required` 且该 element 没有 Contract
  - SHALL 返回 `MISSING_REQUIRED_CONTRACT` ERROR

- **Optional contract 缺失**
  - element kind 的 `contractPolicy` 为 `optional` 且该 element 没有 Contract
  - SHALL NOT 产生 issue

- **重复 elementId**
  - 多个 elements 声明相同 `identity`
  - SHALL 返回 `DUPLICATE_ELEMENT_ID` ERROR
  - SHALL 列出冲突 FQNs

- **重复 elementId 被拒绝**
  - 两个 elements 声明同一 `identity`
  - validation SHALL 返回 ERROR
  - SHALL 报告两个 elements 的 FQN

- **Required contract 完整**
  - required element 在其宿主 `elements/` 单元正文中携带 Contract（Sections 非空）
  - contract completeness SHALL 通过

- **Required contract 缺失（kind policy）**
  - required element 没有任何对应 Contract
  - validation SHALL 返回 source completeness ERROR

- **Optional contract 缺失（kind policy）**
  - optional element 没有对应 Contract
  - validation SHALL 通过且 MUST NOT 报缺失 contract warning

### Section: 验证器 SHALL 提供结构化错误输出

验证结果 SHALL 区分 errors 与 warnings，并为 root、element identity、containment、contracts 与 relations 提供稳定 code、message 和可选 element ID。

- **结构化验证结果**
  - 运行完整 validation
  - SHALL 返回 errors 与 warnings 数组，errors SHALL 阻止验证通过，warnings SHALL NOT 阻止通过

- **验证通过时无 errors**
  - root、identity、containment、contracts 与 relations 全部合法
  - result SHALL 为 success 且 errors 为空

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
