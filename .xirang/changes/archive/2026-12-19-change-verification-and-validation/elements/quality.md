---
entity: element-declaration
identity: quality
kind: element
parent: change-implementation
title: Quality
definition: Quality 是 Change Implementation 中独立评估实现并按需改进实现的阶段。它协调整体 Review、发现处置、可选 Optimization 与适用复审，向主 Agent 提供判断完成所需的独立意见和交付事实。项目修改历史由 Git 承载，交付或放弃由 Change Closure 负责。
---

## MODIFIED Sections

### Section: 按阶段与证据缺口推进

主 Agent SHALL 在受审工作已经提交、所需测试通过时，依据实现和适用证据组织独立 Review。核实各项改进与共同效果，检查本次约定及适用模型承诺，依据适用要求与风险决定取证范围和深度。与项目约定的核查范围一致时，可复用仍适用的客观证据。关键证据暂不可取时，可带着明确缺口先审，继续调查和补证。

主 Agent SHALL 在整轮评价的基础上查证发现与同机制影响，处理已证实的偏差。主 Agent 按项目的修正复审指导判断是否需要独立复审。采用分组审查时，并行各组构成一轮；处理该轮发现并完成修正与必要复审后，再独立评价当前提交的整体效果。整体 Review 处理后可委派 OPT。首次覆盖整个 Change，后续可缩小。Optimizer 独立验证并分项提交保留的改进，原有缺陷交主 Agent 处理。中断续做保留原委派、范围和起点，按现场核实进展。主 Agent 依据实际交付决定后续投入，OPT 结束时按独立的优化后复审指导评估累计保留改动。两类复审均按实际影响、风险与证据判断。核实原结论的适用性。默认对重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据依赖的机制时也应独立复审。其他影响明确、低风险且证据充分的改动可依靠已有验证。复审覆盖改动及其实际影响。
