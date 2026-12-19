---
entity: element-declaration
identity: explore
kind: element
parent: intent-first-path
title: Explore
definition: Explore 是 Intent-first Path 中基于 Semantic Model 与项目证据澄清意图、范围、影响和设计的活动。它随用户确认维护中间设计，独立探索交付 Design Summary，受已有设计问题触发时交付该问题及相关决定的解决结果，不编写完整 Change 或实现项目。
---

## MODIFIED Sections

### Section: 分段确认复杂变更设计

对复杂变更，Explore SHALL 分段确认适用的行为、Element Contracts、Authored Views、implementation approach、data flow、technology、验收标准与风险。

- **变更跨越多个设计维度**

  - 单次确认不足以审查设计
  - Explore 逐段呈现并确认适用维度

### Section: 确认窄变更最低设计集

独立探索窄变更时，Explore SHALL 至少确认 问题、影响范围、方案与验收标准，包括如何判定目标达成。

- **变更范围有限**

  - 完整复杂设计分段不适用
  - Explore 仍确认最低设计集
