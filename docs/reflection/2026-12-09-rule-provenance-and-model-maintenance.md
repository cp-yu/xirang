# rule-provenance-and-model-maintenance

- 验收案例比目标多要求一步（未约定提醒也要主动提出另约提醒），G1 因此多轮调词与实验；Propose 复核时未识别。证据：`.quality.json` reviews[0]、[2] 的 G1 说明。
- Apply 中用户已确认设计修订并允许直接修改，仍被要求再回复一次“局部 Propose 后继续 Apply”。证据：会话 `2026-12-09T03-08-44` 用户消息 #34–#36；`guidance/references/apply/design-revision.md`。
- 跨阶段保证只从常规入口验证：行为样本主动读了实施指导，漏掉“已提交、直接送审”入口跳过退役检查；初轮 Review 才发现（CRITICAL）。证据：`.quality.json` reviews[0]。
- `xirang status` 不统计 Required Corrections：目标 3/3 完成时仍有修正项未勾选，靠 Reviewer 人工指出。证据：`.quality.json` reviews[2] WARNING；`src/commands/workflow/status.ts`、`src/core/parsers/task-structure.ts`。
- `stageRules.propose` 禁止 tasks 中的 CI 验证，多个 Change 积累的 Windows/macOS 测试问题拖到发布才暴露。证据：提交 `fbb41a3b8`、`1c2cbc2ee`、`a1a42c3f6`、`4cf4a6f7c`。
- 发布流程漏刷生成面 `generatedBy`，发布后补提交。证据：`5bab101af` → `d91fa1ba5`；`.pi/skills/context2skill-created/xirang-release/SKILL.md`。
- 行为实验在结论条件修订后，需重建与隔离记录匹配的配对检出才能复测。证据：归档 `design.md`「关键路径保证与验证」末段。
