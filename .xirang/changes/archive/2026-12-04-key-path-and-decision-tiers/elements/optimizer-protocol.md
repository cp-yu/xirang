---
entity: element-declaration
identity: optimizer-protocol
kind: element
parent: optimization
title: Optimizer Protocol
definition: Optimizer Protocol 是 Optimizer 按模式受托执行和交付的约束，独立承载输入、自主取证、只读检查与授权实施边界、行为保持、验证、报告和问题分流。它规定可信交付所需条件，不承担协调者的提交、投入与收口决策，不替代独立 Reviewer 或定义 CLI 工作队列。
---

## ADDED Sections

### Section: 先建立行为证据再修改实现

implementation 模式的 Opt SHALL 先检查行为现有的证据，包括行为所属的现有测试；已有可信证据时复用，行为覆盖缺失时在实现改动前按证据与测试质量指导建立当前行为的可信证据，然后修改实现并运行相关局部测试。持久测试只在其回归保护值得持续维护时补充或扩展，否则可用一次性检查等其他可信证据。行为保持证据在原实现上即应成立，不人为制造 RED，不为形式先写失败测试。多项小优化可共享测试或证据，公共调用方或组合影响按实际需要验证，并将扩大验证建议与证据交给主 Agent。

## REMOVED Sections

### Section: 先补测试再修改实现
