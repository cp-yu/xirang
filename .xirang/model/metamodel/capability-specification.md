---
entity: element-kind
identity: capability-specification
contract: required
contractFormat: business-specification
---

`capability-specification` SHALL 标识具有明确职责边界、处理机制、适用的边界与异常行为和可观察结果的能力规格。每个实例 SHALL 在自身层级完整表达这些承诺，按值得独立维护的机制组织 Contract。

父能力在自身抽象层级可独立判断，子能力进一步精化。层级由语义精化关系决定，不按实现文件或固定深度划分。概念定义、工作身份和规范指导不因具有 Contract 而适用此 Kind。
