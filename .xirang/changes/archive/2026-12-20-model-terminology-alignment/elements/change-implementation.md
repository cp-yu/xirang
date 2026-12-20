---
operation: MODIFIED
entity: element-declaration
identity: change-implementation
kind: element
parent: change-realization
title: Change Implementation
definition: Change Implementation 是依据完整 Change 落实项目、验证结果并处理发现的阶段。Apply 与 Quality 提供实际实现、独立意见和验证依据，Agent 据此判断完成并交接。将目标语义写入 current Semantic Model 和归档 Change 属于 Archive。
---

## MODIFIED Sections

### Section: 实现并独立验证目标状态

Change Implementation SHALL 结合当前实现落实约定方案、Change Plan 的本次要求和 Expected Semantic Model 的全部适用承诺。Apply 负责实施与测试，遵循适用的验证要求，按风险选择方法、范围与深度，核实各项改进及共同效果是否在预期使用场景下满足用户意图。验证投入不改变实现目标。遇到待决设计问题，优先推动解决，暂停依赖该决定的实施和追加验证，继续不受影响的工作。受审工作先提交，所需测试通过后进行独立 Review。必要证据暂不可得时可以先审，明确缺口并继续补证。已完成且可独立验证的实施目标可按收益提前独立审查，但局部评价不代替对累计结果与集成效果的判断。

Agent SHALL 收齐并核实请求的评价，按整轮调查发现及同机制影响，解决已证实的偏差。整体 Review 处理后可委派 OPT，在保持行为的前提下独立改进、验证并分项提交。修正和累计保留的优化分别依据各自的项目指导、实际影响、风险和证据决定是否独立复审。Quality 按委派保留与提交及范围关联的原始评价、优化交付或确未执行的理由，Git 承载实际修改和恢复。

Agent SHALL 在约定成果及组合效果已有可信依据、计划与模型要求均已满足、实施目标与 Required Corrections 均已完成或经用户明确跳过、已取得至少一次独立整体 Review 或用户明确要求跳过、所有已请求的 Review 均已返回且发现已解决、必要验证通过且证据仍适用时，判断实施完成。OPT 可选。完成后在总结前遵循 `apply.after`，按授权交接。

### Section: 不在本阶段更新 current Semantic Model

Change Implementation SHALL NOT 将 Semantic Delta 应用于 current Semantic Model，也 SHALL NOT 归档 Change。完成实施后，Change 仍为活动状态，直至用户授权的归档成功。
