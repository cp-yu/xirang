---
entity: element-declaration
identity: explore
kind: element
parent: intent-first-path
definition: Explore 是 Intent-first Path 中基于 Semantic Model 与项目证据澄清意图、范围、影响和设计的活动。它随用户确认维护中间设计，独立探索交付 Design Summary，受已有设计问题触发时交付该问题及相关决定的解决结果，不编写完整 Change 或实现项目。
---

## MODIFIED Sections

### Section: 分段确认复杂变更设计

复杂变更按设计决策分段确认。单次确认不足以审阅时，Explore 逐段呈现适用的行为、职责边界、实现方案、数据流、技术、验收标准与风险。是否讨论某个 Element 的具体修改取决于用户要求和当前决策，不以受影响的 Element 为单位逐项请求确认。

### Section: 澄清 Element Definition 影响

Explore 在概念内涵或范围变化时澄清影响目标、范围或方案的重要选择，在 Design Summary 中保留已确认的边界与 Definition。用户要求或解决设计问题需要时，讨论具体的 Semantic Model 修改。其余由 [Propose](element:propose) 将决定展开为完整的目标 Definition、Contract 和必要的局部模型组织。交接不以预先完成层级设计或逐条审阅 Contract 为条件。

用户确认的 Element Declaration 字段通过 [Decision Record 机制](element:decision-record-mechanism) 写入结构部分，只含已确认字段。仅改变规范行为时不制造声明变化。

- 已确定目标、范围与方案，尚需选择等价的局部层级表达时，交给 Propose 组织。
- 不同概念边界会改变目标、范围或方案时，先取得用户选择。
- 用户仅确认 `parent` 与 `kind` 时，立即记录这两个字段；仍在讨论的 `definition` 不算已确认。
