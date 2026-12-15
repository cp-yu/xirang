---
entity: element-declaration
identity: quality
operation: MODIFIED
kind: element
parent: change-implementation
title: "Quality"
definition: "Quality 是 Change Implementation 中独立评估实现并按需改进实现的阶段。它协调整体 Review、发现处置、可选 Optimization 与适用复审，向主 Agent 提供判断完成所需的独立意见和交付事实。项目修改历史由 Git 承载，交付或放弃由 Change Closure 负责。"
---

## MODIFIED Sections

### Section: 活动 Change 的显式重新验证

用户明确要求对活动 Change 从头验证时，主 Agent SHALL 保留已有实现、提交和历史，安排独立的新评价。旧意见供追溯，不能充当本次结果。恢复已有工作时，结合 Git、任务、Quality 与 Exchange 核实已完成的工作和可复用的依据，避免与尚在执行的写入冲突。

### Section: 按阶段与证据缺口推进

主 Agent SHALL 在受审工作已经提交、所需测试通过时，依据实现和适用证据组织独立 Review。每项改进都核实关键路径，对有现实依据的严重风险和重要回归风险深入调查，其他保证按风险投入。与项目约定的核查范围一致时，可复用仍适用的客观证据。关键证据暂不可取时，可带着明确缺口先审，继续调查和补证。

主 Agent SHALL 在整轮评价的基础上查证发现与同机制影响，处理已证实的偏差。主 Agent 按项目的修正复审指导判断是否需要独立复审。采用分组审查时，并行各组构成一轮；处理该轮发现并完成修正与必要复审后，再独立评价当前提交的整体效果。整体 Review 处理后可委派 OPT。首次覆盖整个 Change，后续可缩小。Optimizer 独立验证并分项提交保留的改进，原有缺陷交主 Agent 处理。中断续做保留原委派、范围和起点，按现场核实进展。主 Agent 依据实际交付决定后续投入，OPT 结束时按独立的优化后复审指导评估累计保留改动。两类复审均按实际影响、风险与证据判断。默认对关键路径、重大风险或仍有较大不确定性的改动独立复审。优化改变多个入口或持久数据依赖的机制时也应独立复审。其他影响明确、低风险且证据充分的改动可依靠已有验证。复审覆盖改动及其实际影响。

## ADDED Sections

### Section: 实施完成的判断

每个通过 Apply 完成的 Change SHALL 至少取得一次覆盖改进目标和集成结果的独立整体 Review，只有用户明确要求跳过时可免去。提前局部审查不能代替整体评价。所有适用目标与 Required Corrections 已完成或由用户明确跳过、所请求的 Review 均已收回且发现得到解决、必要验证证据充分时，主 Agent 依据实际工作判断实施完成。跟踪的工作被跳过时仍须保持目标语义与实现一致。

OPT 可选。实际执行的工作交付原始结果，未执行时记录简短原因。主 Agent 判断独立意见是否仍适用、是否需要进一步工作及能否完成。归档授权由用户掌握。

### Section: 质量事实与历史

Quality SHALL 在每个 Change 的单一 Git 跟踪 JSON 中互斥、原子地保留实施基线、按委派关联提交和范围的 Reviewer 原始评价、OPT 原始交付或未执行原因。正式历史按实际交付逐条保留，独立于本地 Exchange 的可用性。任务记录进度，Git 记录实现及恢复。CLI 核实操作依据，不根据意见内容、数量、编号或到达顺序宣告通过或规定下一步。

### Section: Key Acceptance Cases

以下结果 SHALL 由主 Agent 依实际证据判断。

#### Acceptance Case: 证据待补

实现已提交，关键路径的真实环境暂不可用。Reviewer 已独立审查可得证据并交付整体评价，缺口仍在。主 Agent 继续处理其他发现，补齐必要证据前保持相应任务待办、实施未完成。

#### Acceptance Case: 新的独立判断

用户因旧证据不可信要求对同一提交重新整体审查。新委派交付后可分别读取两条评价，主 Agent 依据本次结果判断。

## REMOVED Sections

### Section: Review 通过后建立 Baseline

### Section: 成功优化推进 Checkpoint

### Section: 失败优化恢复 Checkpoint

### Section: 保留失败方向与优化历史

### Section: 仅以最新成功状态完成

### Section: 收口后确认可进入 Change Closure

### Section: 单一 Quality Record 承载意见与 Seal
