---
entity: element-declaration
identity: optimizer-findings
kind: element
parent: quality
title: "Optimizer Findings"
definition: "Optimizer Findings 是 Quality 中优化实际结果与证据的交付合约，独立承载保留改动、行为保持依据、验证结果、未完成事项及后续建议。它以委托交付为组织单位，不维护逐方向队列或优先级；执行和恢复由 Optimization Execution 定义，机械关联和输入校验由 Quality CLI Gate 定义。"
---

## MODIFIED Sections

### Section: 证据分工与机械关联

基线独立 Review、Opt opinion 与主 Agent Seal SHALL 可区分，不要求分别三个文件，也不维护重复机器台账和人类报告。CLI 生成 opinion identity，并校验 Git commit identity；Opt 不手工维护哈希。测试结果与证据位置可以写入 opinion 的说明，但原始测试输出不存入 Quality JSON。Seal 是主 Agent 判断，不伪装成 Review 或实际测试记录。
