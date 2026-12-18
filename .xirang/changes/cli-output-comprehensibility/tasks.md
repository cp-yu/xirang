## Goals

- [x] G1: 建立统一输出层：结果外层、诊断注册表、`--json` 识别与项目根判定
  - Proposal: 统一输出约定
  - Design: 总体结构；信息分层与通用规则；平台
  - Contract: `cli` / Section "统一结果与诊断通道"
  - Contract: `cli` / Section "诊断与下一步行动"
  - Contract: `cli` / Section "Key Acceptance Cases"
  - Verify: 共享输出层测试覆盖以下行为：外层只含 `success`、`data`、`diagnostics`、`guidance`；输出路径不出现未登记 code 或 `COMMAND_ERROR`；无具体建议时不输出 `suggestion`；派生诊断带 `cause`；`--select --json` 等情形以 JSON 报 `INVALID_ARGUMENT`；子目录执行报 `PROJECT_ROOT_NOT_FOUND` 并提示上层 `.xirang/`，全局配置命令不受影响（期望路径用 `path.join` 构造）。cli 的各 Acceptance Case 均成立。

- [x] G2: 变化范围输出按对象表达变化、目标内容与导航，并修复相关缺陷
  - Proposal: 变化范围输出
  - Proposal: 行为缺陷修复
  - Design: 各命令组；关键取舍
  - Contract: `expected-command` / Section "Business Logic"
  - Contract: `expected-command` / Section "Edge Cases and Exception Handling"
  - Contract: `expected-command` / Section "Key Acceptance Cases"
  - Contract: `show-command` / Section "Business Logic"
  - Contract: `show-command` / Section "Key Acceptance Cases"
  - Contract: `validation-commands` / Section "Edge Cases and Exception Handling"
  - Contract: `validation-commands` / Section "选择、输出与预览"
  - Contract: `validation-commands` / Section "Key Acceptance Cases"
  - Contract: `arch-validate` / Section "Business Logic"
  - Contract: `arch-validate` / Section "Edge Cases and Exception Handling"
  - Contract: `arch-validate` / Section "Key Acceptance Cases"
  - Contract: `list-command` / Section "Business Logic"
  - Contract: `list-command` / Section "Key Acceptance Cases"
  - Contract: `deterministic-operations` / Section "对模型和 Change 提供结构化操作"
  - Contract: `deterministic-operations` / Section "通过 Validation 呈现 Change 差异"
  - Contract: `deterministic-operations` / Section "通过 Show 与 List 呈现 Change 编译结果"
  - Contract: `cli` / Section "提供 Neovim Change 审阅投影"
  - Contract: `cli` / Section "写回 Neovim 的目标模型微调"
  - Contract: `neovim` / Section "Business Logic"
  - Verify: 上述 Contract 的 Acceptance Cases 均成立；`expected`、`show`、`validate --preview` 共用同一改动索引且文本与 JSON 内容等价；`validate --preview` 在编译失败时为 `complete:false` 并带可计算对象，仅 tasks 失败时为 `complete:true` 且 `checks.tasks:"failed"`；`list`、`status`、`archive --abandon` 对"Goals 全部完成而 R1 待办"给出一致的 `in-progress` 与 `pendingIds`；nvim 测试覆盖 `--review` 的新标识与写回的 `ignored`。

- [x] G3: 模型阅读输出声明范围、截断与未包含内容，并分开不同性质的邻接
  - Proposal: 模型阅读输出
  - Proposal: 行为缺陷修复
  - Design: 各命令组
  - Contract: `arch-query` / Section "Business Logic"
  - Contract: `arch-query` / Section "Edge Cases and Exception Handling"
  - Contract: `arch-query` / Section "Key Acceptance Cases"
  - Contract: `arch-search` / Section "Business Logic"
  - Contract: `arch-search` / Section "Edge Cases and Exception Handling"
  - Contract: `arch-search` / Section "Key Acceptance Cases"
  - Contract: `arch-impact` / Section "Business Logic"
  - Contract: `arch-impact` / Section "Key Acceptance Cases"
  - Contract: `arch-outline` / Section "Business Logic"
  - Contract: `arch-outline` / Section "Edge Cases and Exception Handling"
  - Contract: `arch-outline` / Section "Key Acceptance Cases"
  - Contract: `hierarchical-elements` / Section "Key Acceptance Cases"
  - Contract: `arch-snapshot` / Section "Business Logic"
  - Contract: `arch-snapshot` / Section "Edge Cases and Exception Handling"
  - Contract: `arch-snapshot` / Section "Key Acceptance Cases"
  - Contract: `arch-plan-remove` / Section "Business Logic"
  - Contract: `arch-plan-remove` / Section "Edge Cases and Exception Handling"
  - Contract: `arch-plan-remove` / Section "Key Acceptance Cases"
  - Verify: 上述 Contract 的 Acceptance Cases 均成立；`impact --paths` 文本中入向关系写作 `target <--kind-- source`（单独断言该行）；`snapshot` 与全展开 `outline` 的三种格式逐项相同；`plan-remove --change nochange` 报 `UNKNOWN_CHANGE`；断言旧字段（`refinementContext`、`focusElements`、`totalMatches`、`hasContract`、`Element identities:` 等）的测试已改写或删除。

- [x] G4: 工作流状态输出先给事实与阻塞项，汇总不遮蔽未完成项，record 漂移收窄到相关范围
  - Proposal: 工作流状态输出
  - Proposal: 行为缺陷修复
  - Design: 各命令组；record 漂移范围
  - Contract: `status-command` / Section "Business Logic"
  - Contract: `status-command` / Section "Key Acceptance Cases"
  - Contract: `artifact-workflow-commands` / Section "Business Logic"
  - Contract: `design-record-operations` / Section "Business Logic"
  - Contract: `design-record-operations` / Section "Key Acceptance Cases"
  - Contract: `deterministic-operations` / Section "提供稳定 Record JSON Contract"
  - Contract: `quality-cli-gate` / Section "Business Logic"
  - Contract: `candidate-commands` / Section "Business Logic"
  - Contract: `candidate-commands` / Section "Key Acceptance Cases"
  - Contract: `workspace-commands` / Section "Business Logic"
  - Contract: `workspace-commands` / Section "Edge Cases and Exception Handling"
  - Contract: `workspace-commands` / Section "Key Acceptance Cases"
  - Verify: 上述 Contract 的 Acceptance Cases 均成立。漂移测试覆盖四种情况：直接相关对象变化为 `relevant`；其 parent 或 Kind 变化为 `relevant`；两跳外变化为 `unrelated` 且不阻塞；按旧递归范围保存的基准不因范围外对象被误判。此外：`changed-files` 标出已删除文件（Windows 与 POSIX 路径一致）；`*-check` 三种调用结构相同且带 `operation`；断言 `isComplete`、`relevant-drift`、`qualityStatus`、`[x]` 制品标识等旧输出的测试已改写或删除。

- [x] G5: 配置、指导与扩展输出让回退值、追加指导来源与检查范围可见
  - Proposal: 配置与指导输出
  - Proposal: 行为缺陷修复
  - Design: 各命令组
  - Contract: `cli` / Section "配置发现与只读检查"
  - Contract: `config-command` / Section "Business Logic"
  - Contract: `config-command` / Section "Edge Cases and Exception Handling"
  - Contract: `config-command` / Section "Key Acceptance Cases"
  - Contract: `extension-mechanism` / Section "Business Logic"
  - Contract: `extension-mechanism` / Section "Edge Cases and Exception Handling"
  - Contract: `extension-mechanism` / Section "Key Acceptance Cases"
  - Verify: 上述 Contract 的 Acceptance Cases 均成立；`archive` 与 `candidate promote` 成功时追加指导位于顶层 `guidance`，失败时不出现；`test/commands/output.test.ts` 中把"无关配置警告随 `--select` 输出"固定为预期的用例已按新行为改写；`extensions check` 与 `config check` 对同一组扩展问题报告相同的全部条目。

- [x] G6: 生成的 Agent 指导、文档与新输出一致
  - Proposal: 统一输出约定
  - Design: 迁移
  - Contract: `skill-generation` / Section "Business Logic"
  - Verify: `guidance/` 中读取 CLI 结果的指导与新字段一致，包括 `cli/use.md`、`model/expected.md`、`model/context.md`、各阶段 skill、Reviewer 与 Optimizer 制品、`fragments.md`；采用设计记录中确认的措辞，每条完整规则只在负责的 skill 或 reference 中维护；`xirang update` 后生成面与源一致；`docs/cli.md`、`docs/commands.md` 对应部分已更新；持久测试只保护协议记号与退役记号，不锁说明措辞。

- [x] G7: 以一次性 Agent 行为样本确认新输出降低读取成本且不掩盖真实遗漏
  - Proposal: 统一输出约定
  - Proposal: 变化范围输出
  - Proposal: 工作流状态输出
  - Design: Verification
  - Verify: 按 design 的三个样本（重放原案例、埋入"漏改"与"多改"两处遗漏、恢复 Apply 时有待办修正）在隔离副本中运行，并记录可复现的观察。重放样本中 Agent 不再试探字段含义、重复查询同一信息或自写脚本核对；埋入的两处遗漏都被 Agent 通过 `expected` 找出；待办修正 R1 被 Agent 通过 `status` 发现并向用户报告。

## Required Corrections

- [ ] R1: 让递归配置、扩展和 Candidate 的 YAML 警告、父级选项缺值都通过统一诊断通道交付，避免重复报告根因。
- [ ] R2: 按真实命名空间冲突说明扩展值为何不可用，保留字段选择边界。
- [ ] R3: 标明删除计划不完整及原因，按原值展示字段的行差异，核对层级投影的一致性。
- [ ] R4: 普通归档要求确认时列出待办目标和修正的编号。
