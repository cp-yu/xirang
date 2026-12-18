---
entity: element-declaration
identity: arch-validate
kind: capability-specification
parent: deterministic-operations
title: Arch Validate
definition: Arch Validate 是对当前正式模型或活动 Change 的期望模型进行只读记法与语义校验的命令。它判定完整模型是否有效，不承担任务进度判断或模型写回。
---

## Specification

### Section: Scope and Non-goals

`arch validate` SHALL 只读检查正式模型或指定活动 Change 的完整目标模型，不应用差量，不生成持久输出，不承担任务校验。

### Section: Business Logic

无选择时 SHALL 校验 Formal 四分区的记法与语义。`--change <name>` 使用 Change 编译器在同一只读基准上联合应用四分区的声明，检查操作、身份前置条件、完整目标及严格移除。校验覆盖唯一根、非根唯一父节点、无环包含、precedes 无环、Metamodel、关系端点、适用契约及其结构。正常无诊断时退出 0，默认静默；JSON 在 `data` 返回 `{scope, valid, counts}`，`scope` 为 `{model: "formal"}` 或 `{model: "expected", change}`，`counts` 给出 errors 与 warnings 数。发现错误时非零退出，JSON 仍返回 `valid: false` 与计数。诊断以 `identity` 字段指明所涉对象。

完整校验 SHALL 按 [语义验证](element:semantic-validation) 核对正文中的 Element 引用；目标不存在时失败，普通链接不受影响。

### Section: Edge Cases and Exception Handling

不接受独立 Delta 路径选项。`--change` 指向不存在或非活动的 Change 时 SHALL 报 `UNKNOWN_CHANGE` 并非零退出，列出可用 Change，不按空 Delta 判为有效。参数、来源、记法或语义错误 SHALL 非零退出，保留适用的来源、身份、字段与位置及修正指导。无效操作不得解释为追加合并。诊断默认写 stderr，JSON 经统一对象交付。仅有警告不阻止成功。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 验证语法正确的模型

- 模型四分区语法正确
- 运行 `xirang arch validate`
- 成功且无问题时默认两条流为空，JSON 返回 `success: true` 与 `data: {scope: {model: "formal"}, valid: true, counts: {errors: 0, warnings: 0}}`
- 退出码 SHALL 为 0

#### Acceptance Case: 验证失败时显示错误

- 模型语法错误
- 运行 `xirang arch validate`
- 默认在 stderr 显示具体错误，JSON 对象的 success 为 false，diagnostics 给出原因和下一步
- 退出码 SHALL 为非零

#### Acceptance Case: 检查 precedes cycle

- 模型包含 precedes cycle: A → B → C → A
- 运行 `xirang arch validate`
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
- 运行 `xirang arch validate --change sample`
- SHALL 验证 operations、identity preconditions、完整 target payloads、containment、Metamodel、relationships 与 strict removals
- validation 成功时 exit code SHALL 为 0

#### Acceptance Case: 无效的空操作块

活动 Change 中声明了操作块却没有条目，报告结构错误，提示省略空操作块。不把明确的 `.delta-noop` 无差量声明当作空操作块。

#### Acceptance Case: Partial target 失败

- MODIFIED element 缺少必填完整 target fields
- SHALL 返回包含 identity、field 与 source location 的 ERROR

#### Acceptance Case: Formal snapshot 不被修改

- 执行任意 `arch validate --change sample`
- command SHALL NOT 写入 Formal model、Contracts 或 change artifacts

#### Acceptance Case: Raw extend delta 被拒绝

- delta 使用 raw LikeC4 `extend` 作为 reconciliation operation
- SHALL 返回 unsupported delta syntax ERROR
- SHALL NOT 将 additive merge 当作 target replacement

#### Acceptance Case: 仅接受活动 Change 选择目标

`arch validate --delta anything.c4 --json` 非零退出，返回一个带诊断的失败对象，不读取该路径或写入模型。

#### Acceptance Case: 不存在的 Change

运行 `xirang arch validate --change nochange --json`，或以已归档 Change 名运行。非零退出，诊断为 `UNKNOWN_CHANGE` 并列出可用 Change，不返回 `valid: true`。
