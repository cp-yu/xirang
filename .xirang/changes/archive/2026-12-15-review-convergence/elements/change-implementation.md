---
entity: element-declaration
identity: change-implementation
operation: MODIFIED
kind: element
parent: change-realization
title: "Change Implementation"
definition: "Change Implementation 是依据完整 Change 落实项目、验证结果并处理发现的阶段。Apply 与 Quality 提供实际实现、独立意见和验证依据，主 Agent 据此判断完成并交接。将目标语义写入正式模型和封存 Change 属于 Change Closure。"
---

## MODIFIED Sections

### Section: 实现并独立验证目标状态

Change Implementation SHALL 以 Expected Semantic Model 为目标，结合 Change Plan 和当前实现推进。Apply 先从实际入口核实每项改进的关键路径，按实际风险核查其他保证。受审工作先提交，所需测试通过后进行独立 Review。关键证据暂不可得时可以先审，明确缺口并继续补证。已完成目标可提前独立审查，但局部评价不代替对累计结果与集成效果的判断。

主 Agent SHALL 收齐并核实请求的评价，按整轮调查发现及同机制影响，解决已证实的偏差。整体 Review 处理后可委派 OPT，在保持行为的前提下独立改进、验证并分项提交。修正和累计保留的优化分别依据各自的项目指导、实际影响、风险和证据决定是否独立复审。Quality 按委派保留与提交及范围关联的原始评价、优化交付或确未执行的理由，Git 承载实际修改和恢复。

主 Agent SHALL 在适用目标与 Required Corrections 均已完成或经用户明确跳过、已取得至少一次独立整体 Review 或用户明确要求跳过、所有已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时，判断实施完成。OPT 可选。完成后在总结前遵循 `apply.after`，按授权交接。

### Section: 不在本阶段更新正式模型

Change Implementation SHALL NOT 将 Semantic Delta 应用于正式 Semantic Model，也 SHALL NOT 关闭 Change。完成实施后，Change 仍为活动状态，直至用户授权的归档成功。
