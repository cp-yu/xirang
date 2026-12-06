## Goals

- [x] G1: 用 `reach` 字段与 `config project --read` 定位和读取指导文件，路径只接受绝对路径或项目根相对路径
  - Contract: `project-config-loading` / Section "Business Logic"
  - Contract: `project-config-loading` / Section "Edge Cases and Exception Handling"
  - Contract: `project-config-loading` / Section "Key Acceptance Cases"
  - Contract: `config-command` / Section "Business Logic"
  - Contract: `config-command` / Section "Edge Cases and Exception Handling"
  - Contract: `config-command` / Section "Key Acceptance Cases"
  - Contract: `project-config-management` / Section "Business Logic"
  - Verify: decomposition 与 reach 共用同一套解析与读取；c4 不再解析到 `.xirang/references/c4.md`；`--select` 输出保持不变；`decomposition: c4` 的 update 迁移结果不变。

- [x] G2: 内部角色自行读取自身 stageRules
  - Contract: `project-config-loading` / Section "Business Logic"
  - Contract: `skill-generation` / Section "Business Logic"
  - Contract: `project-tooling-configuration` / Section "Business Logic"
  - Contract: `agent-workbench-projection` / Section "Business Logic"
  - Contract: `internal-agents` / Section "独立读取判断依据"
  - Verify: 生成的 Reviewer、Optimizer、Experimenter 制品各自查询自身键；六个阶段的查询行为不变；配置接受三个新键，未知键仍报错。

- [ ] G3: 交付默认保证边界指导，Reviewer、Apply、Explore、Propose 按保证边界选择情况
  - Contract: `references-home` / Section "Business Logic"
  - Contract: `references-home` / Section "Key Acceptance Cases"
  - Contract: `agent-prompt-guidance` / Section "从契约出发的行为检查"
  - Contract: `reviewer-protocol` / Section "严重性阈值与证据标准"
  - Contract: `reviewer` / Section "交付结构化 Review 结论"
  - Contract: `recovery-protocol` / Section "修正后承诺再次失守"
  - Contract: `design-exploration` / Section "确认适用设计"
  - Contract: `propose` / Section "写明保证的适用边界"
  - Contract: `post-propose-validation` / Section "完整机制自查"
  - Verify: 默认指导在有工具与 `--tools none` 工作区都交付；用 `llmgw/gpt-6.2-sol` 重审历史提交，未写明且超出默认边界的情况至多 WARNING，主场景真实缺陷与 Contract 写明的情况仍为 CRITICAL；Record、tasks、测试等其他含义的 coverage 措辞不变。

- [ ] G4: 向用户提问时给出未见过的上下文，Review 问题说明关键路径状态与问题类别
  - Contract: `agent` / Section "不替代用户授权"
  - Contract: `skill-generation` / Section "Business Logic"
  - Contract: `apply` / Section "处理 Required Corrections"
  - Verify: 一次性场景中，主 Agent 处理失败 Review 时提问包含 Reviewer 结论中的触发场景、关键路径状态与问题类别，且不重复本次会话已告知且未变化的内容。

- [x] G5: 删除收敛检查，并定义每次 Review 前的所需测试
  - Contract: `quality-orchestration` / Section "边界发现的收敛检查"
  - Contract: `quality-orchestration` / Section "失败 full-change Review 后的修正审查"
  - Contract: `quality-orchestration` / Section "Coordinator 角色声明"
  - Contract: `quality` / Section "按阶段与证据缺口推进"
  - Contract: `agent` / Section "负责优化范围与最终验证"
  - Contract: `apply-role` / Section "接收 Verify 返回事项"
  - Contract: `apply` / Section "处理 Required Corrections"
  - Contract: `apply-quality-integration` / Section "Edge Cases and Exception Handling"
  - Contract: `apply-quality-integration` / Section "Key Acceptance Cases"
  - Contract: `agent-prompt-guidance` / Section "修正审查 reference"
  - Contract: `references-home` / Section "Business Logic"
  - Verify: 生成的指导中不再出现收敛检查的触发与三选一交接；同一保证反复失败的处理不变；测试范围只在 Review 委派指导中定义一次。

- [x] G6: Intent-first Path 的 Change 必须在 design.md 写明关键路径保证
  - Contract: `design-document` / Section "Decisions 写明关键路径保证"
  - Contract: `post-propose-validation` / Section "计划一致性复核"
  - Verify: Propose 收尾自查包含该检查；Snack 指导不新增该要求。
