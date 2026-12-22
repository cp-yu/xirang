---
operation: MODIFIED
entity: element-declaration
identity: semantic-model
kind: element
parent: semantic-objects
definition: 'Semantic Model 是项目用户意图的完整结构化规范表达。它在不同抽象层级表达项目应该是什么，包括项目的设计原则、概念、职责、关系、行为与约束。


  它让用户以更少的注意力理解、讨论和决策项目，让 Agent 据此理解项目、形成和判断方案、实现、验证和演进项目，使最终产品与用户意图保持一致。'
---

## ADDED Sections

### Section: Key Examples

#### 具体设计与它所依据的原则

- 一条面向 Agent 的命令默认只展开前三层，并保留继续展开的线索，这是一项具体设计
- 设计另一条面向 Agent 的命令时，仍依据执行者当前判断所需的信息和注意力投入取舍内容，不从前一条命令推出它也应当展示三层

## MODIFIED Sections

### Section: 完整表达项目语义

Semantic Model SHALL 在可扩展 Metamodel 约束下，以按项目需要逐层精化的 Hierarchical Elements 与显式 Relationships 完整表达项目用户意图。用户与 Agent 无须猜测模型层级、契约与关系，在各自关注的抽象层级都能判断 Elements 如何关联、各自承担什么职责、在何种条件和约束下必须保证什么结果，包括影响判断的重要例外。完整性不要求穷举满足同一承诺的内部实现步骤。

遵循明确的实现约束。保持目标语义的常规、稳定、低影响细节可按项目惯例推导并说明依据。合理选择会导致实质不同的用户可观察结果、用户义务、风险或架构取舍时，须先请用户裁决，将结论按性质落实到相应语义或设计制品。

从模型整体看，各层局部内容的归属、详略与主次 SHALL 符合该层对整体的贡献。项目长期遵守的约束由模型表达；仅对一次演进有效的决定由 [Change Plan](element:change-plan) 承载。维护者在演进完成后可以改变而不违背持续意图的实现选择，本身不构成项目规范。

Semantic Model SHALL 既描述已经确定的产品设计，也为尚未确定的产品设计提供依据。影响多处设计、需要持续遵守的上层意图由模型表达，即使它不直接呈现给产品使用者。判断一项意图是否属于模型时，看未来再次面对不同的设计问题时，用户是否仍然希望 Agent 依据它作出判断：是则由模型表达；只解释本次选择、换一种方案仍完全符合用户意图的理由，由 Change Plan 承载。某个做法将来可能被复用，本身不使它成为规范。不要求项目建立专门的设计原则 Element 或采用固定结构。

单次演进的 Semantic Delta、Change Plan 与落实意图的 Realization 过程不属于 Semantic Model。
