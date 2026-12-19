---
entity: element-declaration
operation: MODIFIED
identity: arch-validate
kind: capability-specification
parent: deterministic-operations
title: Arch Check
definition: Arch Check 是对当前正式模型或活动 Change 的期望模型进行只读记法与语义校验的命令。它判定完整模型是否有效，不承担任务进度判断或模型写回。
---

## MODIFIED Sections

### Section: Scope and Non-goals

`arch check` SHALL 只读检查正式模型或指定活动 Change 的完整目标模型，不应用差量，不生成持久输出，不承担任务校验。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 验证语法正确的模型

- 模型四分区语法正确
- 运行 `xirang arch check`
- 成功且无问题时默认两条流为空，JSON 返回 `success: true` 与 `data: {scope: {model: "formal"}, valid: true, counts: {errors: 0, warnings: 0}}`
- 退出码 SHALL 为 0

#### Acceptance Case: 验证失败时显示错误

- 模型语法错误
- 运行 `xirang arch check`
- 默认在 stderr 显示具体错误，JSON 对象的 success 为 false，diagnostics 给出原因和下一步
- 退出码 SHALL 为非零

#### Acceptance Case: 检查 precedes cycle

- 模型包含 precedes cycle: A → B → C → A
- 运行 `xirang arch check`
- SHALL 检测到 cycle
- SHALL 输出错误 "Precedes cycle detected: A → B → C → A"
- precedes relations MUST 形成 DAG

#### Acceptance Case: 检查 containment cycle

- 一个非根 Element 的 parent chain 形成 cycle
- SHALL 检测到 containment cycle 并输出错误

#### Acceptance Case: 检查非根 Element 恰有一个 parent

- 一个非根 Element 没有 parent
- SHALL 输出 "Element <id> has no parent" 类错误

#### Acceptance Case: 校验有效的 Change 目标

- change 包含四分区 Semantic Delta
- 运行 `xirang arch check --change sample`
- SHALL 验证 operations、identity preconditions、完整 target payloads、containment、Metamodel、relationships 与 strict removals
- 校验成功时 exit code SHALL 为 0

#### Acceptance Case: 无效的空操作块

活动 Change 中声明了操作块却没有条目，报告结构错误，提示省略空操作块。不把明确的 `.delta-noop` 无差量声明当作空操作块。

#### Acceptance Case: Partial target 失败

- MODIFIED element 缺少必填完整 target fields
- SHALL 返回包含 identity、field 与 source location 的 ERROR

#### Acceptance Case: Formal snapshot 不被修改

- 执行任意 `arch check --change sample`
- command SHALL NOT 写入 Formal model、Contracts 或 change artifacts

#### Acceptance Case: Raw extend delta 被拒绝

- delta 使用 raw LikeC4 `extend` 作为 reconciliation operation
- SHALL 返回 unsupported delta syntax ERROR
- SHALL NOT 将 additive merge 当作 target replacement

#### Acceptance Case: 仅接受活动 Change 选择目标

`arch check --delta anything.c4 --json` 非零退出，返回一个带诊断的失败对象，不读取该路径或写入模型。

#### Acceptance Case: 不存在的 Change

运行 `xirang arch check --change nochange --json`，或以已归档 Change 名运行。非零退出，诊断为 `UNKNOWN_CHANGE` 并列出可用 Change，不返回 `valid: true`。
