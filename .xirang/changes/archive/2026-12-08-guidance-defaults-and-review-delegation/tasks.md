## Goals

- [x] G1: common 交付五条 Philosophy 与新的用户裁决判定和提问结构
  - Contract: `skill-generation` / Section "Business Logic"
  - Contract: `skill-generation` / Section "Key Acceptance Cases"
  - Contract: `agent` / Section "不替代用户授权"
  - Contract: `propose` / Section "查缺补漏与决策确认"
  - Verify: Reviewer、Optimizer 内联的公共基础同样含五条 Philosophy；Semantic foundation 不再含“实现是证据而非权威”的重复句；“不要提问不能代替决定”一句与对应验收案例不再出现；措辞由主 Agent 与 Reviewer 一次性评估。

- [x] G2: 证据与测试指导去掉 TDD 默认仪式，提示词改由一次性评估验证
  - Contract: `tdd-checkpoints` / Section "测试质量标准验证"
  - Contract: `agent-prompt-guidance` / Section "可信证据与持久测试取舍"
  - Contract: `references-home` / Section "Business Logic"
  - Contract: `references-home` / Section "Key Acceptance Cases"
  - Contract: `apply-workflow` / Section "Apply Phase 0 SHALL 执行 pending Checks"
  - Contract: `recovery-protocol` / Section "诊断优先于修复"
  - Contract: `apply` / Section "提供可复现证据"
  - Contract: `review` / Section "先证据后结论"
  - Contract: `reviewer-protocol` / Section "严重性阈值与证据标准"
  - Contract: `acceptance-case` / Section "规范约束与测试契约"
  - Contract: `section` / Section "业务规格覆盖的必备大点"
  - Contract: `business-specification-standard` / Section "验收案例作为 TDD 依据"
  - Verify: 旧证据复用规则、先写失败测试与提示词措辞示例不再出现在任何生成工作面；`.xirang/config.yaml` 的 `stageRules.apply` 第二条与新增 `stageRules.reviewer` 按设计记录措辞生效；`AGENTS.md` 与 `model/business-specification.md` 不再把验收案例称为 TDD 依据；本 Change 改到的提示词所对应的措辞断言已删除。

- [x] G3: 保证检查要求为主要用法之外的情况写出现实来源
  - Contract: `agent-prompt-guidance` / Section "从契约出发的行为检查"
  - Verify: 规则只在共享的 `implementation/coding.md` 中出现一次，Apply、Reviewer、Optimizer 都能从各自入口读到。

- [x] G4: 主 Agent 只按子代理制品 description 所列字段委派 Reviewer 与 Optimizer
  - Contract: `internal-subagent-generation` / Section "Business Logic"
  - Contract: `agent-prompt-guidance` / Section "修正审查 reference"
  - Contract: `skill-generation` / Section "阶段指导渐进开放"
  - Contract: `reviewer-protocol` / Section "Reviewer 角色与硬约束"
  - Contract: `reviewer-protocol` / Section "Reviewer 输入合约"
  - Contract: `optimizer-protocol` / Section "Optimizer 输入合约"
  - Contract: `quality-orchestration` / Section "Coordinator 角色声明"
  - Contract: `quality-orchestration` / Section "显式 subagent delegation 指令"
  - Contract: `quality-orchestration` / Section "Subagent 超时和等待规则"
  - Contract: `quality-orchestration` / Section "失败 full-change Review 后的修正审查"
  - Contract: `apply-quality-integration` / Section "Business Logic"
  - Verify: 四个支持子代理的工具生成的 Reviewer、Optimizer 制品 description 均含委派字段；review、optimization、correction-review reference 不再列字段或“不要发送”禁止项，也不再含 Pi 后台运行说明；Optimizer 不再要求外部传入 `changeDir`；Codex 主 Agent 能否看到 description 有一次性实测结论；一次固定 `llmgw/gpt-6.2-sol` 的改前改后成对实验显示主 Agent 实际发出的 Reviewer 委派只含 description 字段。

- [x] G5: early partial Review 改为四步流程
  - Contract: `apply-quality-integration` / Section "Business Logic"
  - Verify: 快照比对与 `partial-input-snapshot`、`partial-review-dispatch` 代码块及其测试辅助不再存在；发起条件段落不变。

## Required Corrections

- [x] [code_fix] 对齐 common 的委派与等待指导，保留用户约定的提醒、完整意见及终止授权边界；Review reference 不再重复禁止项。
- [x] [code_fix] 清理本次触及的角色与片段的措辞断言，保留协议和确定性生成验证。
- [x] [artifact_fix] 复核修正复审职责、Pi 调用模式、等待与持久测试成本在修订后的目标及生成面一致。
