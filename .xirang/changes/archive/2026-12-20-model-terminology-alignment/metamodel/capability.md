---
operation: ADDED
entity: element-kind
identity: capability
contract: required
---

`capability` 标识具有明确职责边界、处理机制和可观察结果的能力。每个实例在自身层级用 Contract 完整表达这些承诺，包括适用的边界条件与异常行为，按值得独立维护的机制组织内容。

父能力在自身抽象层级可独立判断，子能力进一步精化。层级由语义精化关系决定，不按实现文件或固定深度划分。概念定义、Agent role 和规范指导不因具有 Contract 而成为能力。
