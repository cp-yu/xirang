---
entity: element-declaration
identity: acceptance-case
kind: element
parent: section
title: Acceptance Case
definition: Acceptance Case 是承载关键验收用例的 Section 内部的结构子单元，以具体条件、动作和明确的预期结果判定实现是否符合本 Contract 的适用规则，并只补充机制未钉住的信息，可直接交付测试团队转化为自动化测试契约。它是承载验收用例的专属形式，不构成通用结构要求——其它 Sections 内部不受其约束。
---

## Specification

### Section: 仅在关键验收案例大点内使用

Acceptance Case SHALL 仅写在 `Key Acceptance Cases` 中。业务规格必须有此区；普通 Contract 可按需设置此区，收纳一个或多个 Acceptance Case，也可以不设。不得另设自由形式的 Cases Section，也不要求每个机制都提供案例。

### Section: 从属于 Section 差量

Acceptance Case SHALL NOT 作为独立 Semantic Delta Entry；其变化 SHALL 作为宿主 Section 的完整目标内容变化表达。

- 目标状态为现有验收大点增加案例时，Delta 使用 MODIFIED Section 携带该 Section 的全部目标内容。

### Section: 由机制推出并具有信息增量

Acceptance Case SHALL 具体化本 Contract 机制已定义的承诺。预期结果可以由一项或多项适用规则共同决定，不要求直接推出，也不以规则所在的 Section 为限；机制推不出的案例是需要解决的矛盾，SHALL NOT 作为案例保留。每个案例 SHALL 至少补充一项机制未钉住的信息：用户确认的原样例子（保留其数值、例外与时序）、歧义规则的一种读法，或关键路径、边界值；只对显然规则作实例化的案例不写。案例数量以足够指导验收为准，不按正向、边界、冲突等类型配额，也不要求逐一覆盖 Contract 中的每个细节。

业务规格写不出有信息增量的案例时依次判断：机制缺少可观察结果时补全结果；内容本质是概念、组织或指导时改用非业务规格 Kind；本层没有独立可观察行为、只是子节点的汇总或碎片时并入父或兄弟 Element。该诊断是撰写指导，不作为 CLI 规则。

### Section: 规范约束与测试契约

每个 Acceptance Case SHALL 是所在 Contract 中具有规范约束力的组成：实现进入案例声明的条件时，SHALL 满足其规范结果。案例 SHALL 以便于测试团队直接转化为自动化测试的条件、动作与可观察结果书写，SHALL NOT 承载实现设计。

- `tasks.md` 的目标通过引用承载案例的 Section 建立验证关系。
- 业务规格 Contract SHALL 包含 Key Acceptance Cases 及至少一个非空案例，作为 TDD 的规范依据；测试的预期结果 SHALL 来自已确认意图与规范承诺，不得由实现自行定义。

### Section: Key Acceptance Cases

评估候选验收场景时 SHALL 分别核对规范依据和信息增量。

#### Acceptance Case: 候选案例与机制冲突

Business Logic 写的是计算器，案例却描述「输入一段文字后输出下一个文字」（LLM 功能）：机制推不出该案例，二者冲突。

#### Acceptance Case: 显然规则的实例化

计算器的案例写「必须 1+100=101」：只是显然规则的实例化，没有信息增量，不写。

#### Acceptance Case: 边界与例外共同决定结果

离取货还有 55 分钟，但已经开始备货。若普通时间规则允许取消，而异常规则规定备货后不得取消，则请求应被拒绝，预约状态保持不变。这个验收案例有依据，不要求把备货规则再抄到 Business Logic。若 Contract 尚未决定备货后的结果，应先讨论并确认规则，而不是由案例擅定结果。
