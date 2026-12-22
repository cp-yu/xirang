## Goals

- [x] G1: Review 证据以原始项目根为基准解析，结果返回绝对路径
  - Proposal: 证据路径以原始项目根为基准
  - Design: 证据路径的登记与返回
  - Contract: `assignment-commands` / Section "Business Logic"
  - Contract: `assignment-commands` / Section "Key Examples"
  - Verify: 按 Acceptance Criteria 中证据登记、返回、关联 worktree 读取、证据被移走与 POSIX/Windows 一致的各项检查创建、打开与导入，并确认 `context.json` 保留原始登记、`quality/cli.md` 的登记说明与新基准一致。
- [x] G2: Review 委派结果不再含 `related`，Reviewer 从正式历史读取已有意见
  - Proposal: Reviewer 从正式历史读取已有意见
  - Design: Review 历史意见的来源
  - Contract: `assignment-commands` / Section "Business Logic"
  - Contract: `reviewer-protocol` / Section "Reviewer 输入合约"
  - Contract: `reviewer-protocol` / Section "审查取证与判断"
  - Verify: 确认 Review 的 assign/open 结果无 `related`、OPT 结果的 `related` 不变、`references` 校验照旧，并确认生成的 Reviewer 入口给出 `quality status --history` 与 `assignment.references` 的读取方式。
- [x] G3: Reviewer 与 Explore 入口措辞及 CLI 文档同步
  - Proposal: 精简 Reviewer 与 Explore 的入口措辞
  - Design: 入口措辞
  - Verify: 确认 Reviewer 入口不再检查角色而 Optimizer 保留，Explore 入口写全 Change Plan 与 Semantic Delta，重新生成的工作台与 `guidance/` 源一致，`docs/cli.md` 的 Quality 字段说明与实际结果一致。

## Required Corrections

- [x] R1: 将无效证据路径的异常归为 `EVIDENCE_INVALID`，并澄清 `quality status` 的 `gaps` 范围
  - Verify: 核对创建、打开和首次导入对中间组件为普通文件、路径含 NUL 的拒绝行为，保留真实系统故障的诊断；对照状态查询的实际检查范围核实文档。
