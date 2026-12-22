---
entity: element-declaration
identity: post-propose-validation
kind: element
parent: propose-workflow
title: Propose Review
definition: Propose Review 是 Propose 阶段对所形成或修订的 Change 的审查。它依据用户意图核对设计依据、计划与目标模型，按修订影响确定复核范围，并在最终制品上执行确定性校验。
---

## MODIFIED Sections

### Section: 计划一致性复核

以全部适用的确认依据为准，新建和复杂修订审查整个 Change，普通修订审查改动和可能因此不准确或不完整的内容。核实 Change Plan 是否准确、完整地描述约定改进及其落实方式；核实 Expected Semantic Model 是否在各相关抽象层级准确表达意图，包括仍然生效的未修改内容。概念退役、改名或重新定义时，还须对照完整的 Expected Semantic Model 查找不再成立的内容，不限于本次改动的对象和 Section。检查遗漏、矛盾和无意放宽或收紧的要求，不能以文件间一致代替忠实性判断。

检查方案能否实现每项改进，验收标准和证据能否揭示单项及组合失败，是否遗漏必要工作，包括声明 `## Goals: none` 时。按 [任务依据](element:tasks-document) 核对各未跳过目标的引用及 `Verify:` 是否与交付相符。单独核对跳过决定、剩余证据及已移除宿主的覆盖；历史引用只供追溯，不代表已落实。

按已有依据修正错误，实质取舍说明影响并逐项请用户裁决。最终校验前按 [Decision Record 机制](element:decision-record-mechanism) 核对每份适用记录的完整最新内容。影响目标的未决问题阻止交接。无需逐件批准；Apply 核实就绪，不重复形成过程。
