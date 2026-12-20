---
operation: MODIFIED
entity: element-declaration
identity: optimization
kind: element
parent: quality
title: Optimization
definition: Optimization 是 Quality 中可选的实现改进活动。在保持目标语义和项目行为的前提下，独立发现有实际收益的机会，按委派只读评估或实施、验证并交付改进。是否继续投入及是否复审由 Agent 判断，纠正已有行为偏差属于实施工作。
---

## ADDED Sections

### Section: 委派范围内的执行与局部验证

默认一次委派由 Optimizer 自主发现、评估、选择、实施和验证改进，按独立改进分别提交后在 Exchange 统一交付。实施前 SHALL 建立当前行为的可信证据，实施后验证实际结果及受影响的调用方和组合行为。只读委派评估机会并给出建议，保持实施检出不变。

## MODIFIED Sections

### Section: 读取完整优化依据

整体 Review 的发现处理后，Agent 可委派 OPT。委派前，Agent SHALL 确认发现已按性质和实际影响处置、必要的独立复审已完成，且复用的 Review 证据仍适用于当前实现。复审范围由实际影响决定；单有修正提交不机械要求新的 full-change Review。Optimizer SHALL 从实施检出的代码、Change Plan 和目标语义独立判断，结合项目证据与相关的既有 OPT 交付评估当前实现，不读取 Review 评价或原始 `.quality.json`。该混合正式记录可能出现在 `changed-files` 中；Optimizer 只从 Opt Context 的 `related` 读取既有优化交付。首次覆盖整个 Change，后续可缩小范围。每次以当前实际状态为准，既往结论须核实是否仍适用。

### Section: 语义变化形成新 Change

改变目标语义的改进建议 SHALL 交回 Agent，采纳时形成新的 Change。当前实现已经偏离本次意图或目标承诺时，按本次 Change 的发现处理。

### Section: 无需继续优化时完成

Agent SHALL 导入每次实际交付，按结果、风险与预期价值决定继续或结束。确未执行时记录简短理由。只读或没有保留改动的工作仍有实际交付。优化结束时，Agent 对累计保留改动判断验证及独立复审需要。核对原独立评价的适用性。默认改变多个入口或持久数据依赖的机制、风险重大或行为保持仍有明显不确定性时独立复审；影响明确、风险低且验证充分时可依靠已有证据。

### Section: 按证据处理问题

优化引入的问题 SHALL 依据 Git 和实际故障局部修正或撤销，验证恢复结果，保留其他可靠工作。优化前已存在的缺陷由 Optimizer 提供证据，Agent 按普通发现处理。中断时依据原委派、Git 和实际工作区恢复，不能把已提交但未交付的工作当作完整结果。归属或恢复不可靠时暂停受影响的工作，交 Agent 处理；仍无法确定时由用户裁决。

### Section: 按实际影响确定文件范围

Opt SHALL 以当前 Change 目标和证据化影响为界，按需追踪调用、依赖及其他调用方，允许必要的实现/测试文件新增、删除或移动，不固定为原文件列表或一层依赖。

- **公共辅助函数**：优化当前 Change 新增的查询逻辑需要调整其调用的公共辅助函数，可以纳入，但必须检查其他调用方；顺便重构另一套无关查询系统超出本次委派。

### Section: Key Examples

下列场景 SHALL 核对优化对目标行为的影响及其职责边界。

#### 一次委派覆盖完整改进

G1 的解析和 G2 的查询均可简化。首次委派未指定候选，Optimizer 自行取得两处现有行为的证据，验证改进与组合效果，分别提交两项独立改进，一次交付。Agent 可只针对 G2 继续委派。

#### 行为变化与现有缺陷

去除重复输入能降低开销，但目标要求保留重复项。Optimizer 保持原有输入语义，把改变这一约定的建议交回 Agent。另一入口在优化前已经丢失重复项，须作为当前缺陷交回处理，不能以放弃优化结案。

## REMOVED Sections

### Section: 委托内执行与局部验证
