---
entity: element-declaration
identity: quality-orchestration
operation: MODIFIED
kind: element
parent: quality
title: "Quality Orchestration"
definition: "Quality Orchestration 是主 Agent 安排独立审查、受托优化和质量交接的协作协议。它约束委派、等待、结果归属与后续判断；评价方法属于受托角色，操作核验与历史存储属于 CLI。"
---

## MODIFIED Sections

### Section: Coordinator 角色声明

主 Agent SHALL 选择工作范围，确保受审实现已提交并通过所需测试，组织独立评价、查证整轮发现、安排修正和适用复审，判断优化投入与最终验证。Reviewer、Optimizer 各自取得 Change、目标语义、证据与角色规则，对受托工作独立负责。CLI 提供上下文、导入、事实查询与诊断。主 Agent 的判断和 Optimizer 的自测不能替代必要的独立评价。

### Section: 显式 subagent delegation 指令

主 Agent SHALL 在实际工作检出使用 CLI 创建委派，提供原始项目根、Change 名和 `assignmentId`。向 Reviewer 按需补充背景。新 OPT 委派只传上述三项；接续中断的 OPT 时，主 Agent 明示恢复并交代进展和下一步，沿用原编号、范围和起点。审查对象、是否兼任整体评价、参考意见、仓库外证据和已知缺口由 Review Context 提供；优化模式、范围和约束由 Opt Context 提供。主 Agent 核实交付的对象和范围，在实施检出逐份导入原件，按需取得完整依据。

默认一位 Reviewer 评价改进目标与集成结果。分组时以相对独立的业务目标为界，同一目标不拆维度。各组意见随交付逐份导入，收齐后作为一轮处理。完成修正和必要复审后，另建引用相关意见的整体委派，由一位 Reviewer 对当前提交独立综合。提前审查允许继续实施；其他 Review 期间保持实施检出的受审状态，直到仍使用该检出的有效委派全部导入。需要复审时明确修正或优化对象与影响，依据复审目的选择续用或新的 Reviewer，每次独立编号。

### Section: Subagent 超时和等待规则

受托子代理的等待 SHALL 由 common 的回合与授权规则承担，quality 提示词不另行重复：等待会唤醒本会话的受托子代理时结束回合，终止受托子代理须先取得用户同意；记录一份有效意见不等同于整轮完成，缺失或无效意见不能充当独立评价。息壤不设子代理默认等待预算；一次工具等待超时或仅经过一段时间，不构成失败，也不触发询问。有用户明确约定的提醒则遵守该约定。

- **Subagent 未及时返回**

  - subagent 在预期时间内没有返回
  - coordinator SHALL NOT 将其视为失败
  - SHALL 继续等待
  - SHALL NOT 在收到结果前进入 payload 校验

- **用户约定的提醒**

  - 用户明确要求「十分钟后告诉我」时，主 Agent 按约定提醒；该提醒不授权终止，也不成为其他审查的默认时限。

### Section: 语言一致性

质量指导 SHALL 使用与现有模板一致的语言，面向当前执行者用直接祈使或第二人称。内部角色指向协调者时明确区分身份。阶段入口按当前行动和所需依据组织。

## ADDED Sections

### Section: 评价处置与后续投入

主 Agent SHALL 结合已导入的独立评价、用户意图、目标模型、实际实现、证据、风险和修正成本判断后续工作。无效委派或缺失的必要意见须处理，未取得实际依据时不推定问题解决。整轮查证并处理后按修正复审策略判断。独立整体评价处理后才启动可选的 OPT，导入实际交付并按其结果决定是否继续或停止。OPT 结束时单独判断累计保留改动的复审需要。

恢复时依据 Git、任务、正式历史及当前 Exchange 对照实际工作和未竟委派。既有评价、修正及其证据仍适用时复用；已交付未导入的文件按原委派核验。主 Agent 在取得独立整体评价或用户明确要求跳过、已请求的审查全部收回、发现解决且必要验证充分有效后，结合任务处置与用户授权判断完成。

## REMOVED Sections

### Section: 阶段模式标签

### Section: Checkpoint 协议使用有序执行步骤

### Section: Git recovery 与 Seal 顺序

### Section: 失败 full-change Review 后的修正审查
