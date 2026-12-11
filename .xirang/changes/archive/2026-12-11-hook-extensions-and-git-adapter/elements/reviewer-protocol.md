---
entity: element-declaration
identity: reviewer-protocol
kind: element
parent: review
title: Reviewer Protocol
definition: Reviewer Protocol 定义 Reviewer 角色与只读约束、commit-bound 输入合约、6 步验证协议、严重性阈值与证据标准、验证维度、结构化 Review opinion 输出合约及跨工具 skill 路径兼容。
---

## MODIFIED Sections

### Section: Reviewer 输入合约

生成的 Reviewer 制品 description SHALL 列出主 Agent 委派的全部字段：`changeName`、所审 checkout 的绝对 `projectRoot`、`reviewKind`、可选的质量维度、`incremental` 的审查对象、限定本次 Review 的用户裁决，以及 Reviewer 无法自行复现的证据（文件路径与 commit）。主 Agent SHALL 只按这些字段委派；`changeDir` 由 Reviewer 从 `projectRoot` 与 `changeName` 推导，目标 commit 从 HEAD 确定。`reviewKind` 只接受 `full-change` 或 `incremental`。Reviewer 在切换目录或读取审查输入前，从启动目录运行 `xirang workspace review-check "<changeName>" --kind <reviewKind> --project-root "<projectRoot>"`，以其返回的 `baseCommit` 与 `head` 作为基线与目标 commit，用两棵提交树的累计差异导航，以已提交 HEAD 内容作为实现证据；意见绑定该 `head`，返回前再次运行并要求 `head` 不变。委派字段、启动目录与 `projectRoot`、Change 基线、checkout 干净状态与检出资格均由该命令判定，任一不满足即为委派错误。无效位置、无效 `reviewKind`、缺失/无效基线或 HEAD、`full-change` 委派仅覆盖部分 Change 时 SHALL 停止并报告委派错误，不提交 FAIL opinion；一个质量维度内覆盖整个 Change 的 `full-change` 委派有效。审查开始与结束的 HEAD 不同也 SHALL 停止并报告，由主 Agent 对新 HEAD 重新委派。除本 Change 的 `.quality.json` 外存在任何未提交改动（包括正式模型、Change 制品、实现或测试）时，报告委派错误，不返回意见。

Apply 中途提前部分审查的 `incremental` 委派 SHALL 指明需审查的目标并标明为提前部分审查。此时 Reviewer 以 `--early-partial` 运行该检查，接受 HEAD 为基线 `baseCommit` 的后代、且为基线 `branchName` 最新 commit 祖先的 detached 独立检出；不满足时报告委派错误。其他委派不带 `--early-partial`，只接受分支与目录均与基线一致的 checkout。Reviewer 审查指定目标及其影响的行为，以相同结构返回 `reviewKind` 为 `incremental` 的意见。启动目录与 `projectRoot` 一致、审查 checkout 干净、审查期间 HEAD 不变等其他输入规则同样适用。

`incremental` 委派 SHALL 指明审查对象：所选的累计 Opt 工作、所审修复对应的基线缺陷、失败 Review 后的修正，或提前部分审查所选的目标。主 Agent 用已有标识或简短行为描述区分同一 HEAD 上的不同对象；Reviewer 自行定位提交中的实现并追踪影响。审查失败 Review 后的修正时，主 Agent 续用给出该失败意见的 Reviewer，审查对象为所处理的 findings 及其所在 commit；Reviewer 重新读取该 commit 到 HEAD 的差异，以已提交的 HEAD 内容判断，不凭对早先代码的记忆，确认每条 finding 已解决且修正未破坏受影响行为。定向委派缺少对象或所指不清时，报告委派错误，请主 Agent 澄清，暂不返回意见。

- **同一提交含两项基线缺陷的修复**
  - 同一 HEAD 修复 A、B 两项缺陷，主 Agent 仅指定 A 的修复作 incremental 审查
  - Reviewer 从该 HEAD 独立审查 A 的修复及其影响；只给出审查类别和质量维度而无法区分 A、B 时，请主 Agent 澄清

- **Windows 上的独立审查检出**
  - 在 Windows 上以 `git worktree add --detach` 建立提前部分审查检出
  - `projectRoot` 使用该检出在本平台上的原生绝对路径，`xirang workspace review-check` 以规范化路径比较启动目录与 `projectRoot`

- **委派时 checkout 不干净**
  - 实际 checkout 的 HEAD 与委派一致，但本 Change 的 `elements/` 下有未提交改动
  - Reviewer 报告委派错误并指出未提交路径，不运行 `xirang expected` 作为目标依据，也不返回 Review opinion

- **只有 Quality 记录未提交**
  - 上一轮意见写入后，`.quality.json` 是唯一未提交文件
  - Reviewer 正常审查

生成的输入检查只含以下 CLI 指令、增量对象定位与 `git diff <baseCommit> HEAD --name-only` 导航；不再交付检出资格脚本、路径比对或另一份 kind 检查。

Before changing directories or reading Review inputs, run `xirang workspace review-check "<changeName>" --kind <reviewKind> --project-root "<projectRoot>"` from the launch working directory. Add `--early-partial` only for an incremental assignment explicitly identified as early partial Review during Apply and naming the selected goals. Use the returned baseCommit and head, and bind your opinion to that head. Run it again before returning and require the same head. A failed check is a delegation error: report it to the main Agent and return no Review opinion.
