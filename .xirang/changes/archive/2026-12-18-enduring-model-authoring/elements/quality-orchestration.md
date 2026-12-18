---
entity: element-declaration
identity: quality-orchestration
kind: element
parent: quality
title: Quality Orchestration
definition: |-
  Quality Orchestration 是主 Agent 安排独立审查、受托优化和质量交接的协作协议。它约束委派、等待、结果归属与后续判断；评价方法属于受托角色，操作核验与历史存储属于 CLI。
---

## MODIFIED Sections

### Section: 显式 subagent delegation 指令

主 Agent SHALL 在实际工作检出使用 CLI 创建委派，提供原始项目根、Change 名和 `assignmentId`。向 Reviewer 按需补充背景。新 OPT 委派只传上述三项；接续中断的 OPT 时，主 Agent 明示恢复并交代进展和下一步，沿用原编号、范围和起点。审查对象、是否兼任整体评价、参考意见、仓库外证据和已知缺口由 Review Context 提供；优化模式、范围和约束由 Opt Context 提供。主 Agent 核实交付的对象和范围，在实施检出逐份导入原件，按需取得完整依据。

默认一位 Reviewer 评价改进目标与集成结果。大型 Change 按相对独立的改进分组时，主 Agent 用提案中的改进目标名称指定各组范围，同一目标不拆维度。各组意见随交付逐份导入，收齐后作为一轮处理。完成修正和必要复审后，另建引用相关意见的整体委派，由一位 Reviewer 对当前提交独立综合。提前审查允许继续实施；其他 Review 期间保持实施检出的受审状态，直到仍使用该检出的有效委派全部导入。需要复审时明确修正或优化对象与影响，依据复审目的选择续用或新的 Reviewer，每次独立编号。

### Section: 评价处置与后续投入

主 Agent SHALL 结合已导入的独立评价、用户意图、Change Plan、目标模型、实际实现、证据、风险和修正成本判断后续工作。无效委派或缺失的必要意见须处理，未取得实际依据时不推定问题解决。整轮查证并处理后按修正复审策略判断。独立整体评价处理后才启动可选的 OPT，导入实际交付并按其结果决定是否继续或停止。OPT 结束时单独判断累计保留改动的复审需要。

恢复时依据 Git、任务、正式历史及当前 Exchange 对照实际工作和未竟委派。既有评价、修正及其证据仍适用时复用；已交付未导入的文件按原委派核验。主 Agent 在取得独立整体评价或用户明确要求跳过、已请求的审查全部收回、发现解决且必要验证充分有效后，按[实施完成条件](element:quality)核实改进及组合效果、约定要求与任务处置，结合用户授权判断完成。
