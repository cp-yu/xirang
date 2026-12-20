---
operation: MODIFIED
entity: element-declaration
identity: arch-validate
kind: capability-specification
parent: deterministic-operations
title: Arch Check
definition: Arch Check 是对 current Semantic Model 进行只读记法与语义校验的命令。它判定完整模型是否有效，不校验 Change，不承担任务进度判断或模型写回。
---

## MODIFIED Sections

### Section: Scope and Non-goals

`arch check` SHALL 只读检查 current Semantic Model；Change 的完整校验由 [Check Command](element:validation-commands) 承担。它不应用差量，不生成持久输出，不承担任务校验。

### Section: Business Logic

`arch check` SHALL 校验 current Semantic Model 三分区的记法与语义。校验覆盖唯一根、非根唯一父节点、无环包含、precedes 无环、Metamodel、关系端点、适用契约及其结构。完整模型中任一 Section 的正文为空时，报告 `SECTION_EMPTY` 并定位该 Section。正常无诊断时退出 0，默认静默；JSON 在 `data` 返回 `{scope, valid, counts}`，`scope` 为 `{model: "current"}`，`counts` 给出 errors 与 warnings 数。发现错误时非零退出，JSON 仍返回 `valid: false` 与计数。诊断以 `identity` 字段指明所涉对象。

完整校验 SHALL 按 [语义验证](element:semantic-validation) 核对正文中的 Element 引用；目标不存在时失败，普通链接不受影响。

### Section: Edge Cases and Exception Handling

不接受 Delta 路径或 Change 选择选项；`--delta`、`--change` SHALL 按未知选项非零退出，不读取所指路径或 Change。参数、来源、记法或语义错误 SHALL 非零退出，保留适用的来源、身份、字段与位置及修正指导。无效操作不得解释为追加合并。诊断默认写 stderr，JSON 经统一对象交付。仅有警告不阻止成功。

### Section: Key Examples

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### 验证语法正确的模型

- 模型三分区语法正确
- 运行 `xirang arch check`
- 成功且无问题时默认两条流为空，JSON 返回 `success: true` 与 `data: {scope: {model: "current"}, valid: true, counts: {errors: 0, warnings: 0}}`
- 退出码 SHALL 为 0

#### 验证失败时显示错误

- 模型语法错误
- 运行 `xirang arch check`
- 默认在 stderr 显示具体错误，JSON 对象的 success 为 false，diagnostics 给出原因和下一步
- 退出码 SHALL 为非零

#### 检查 precedes cycle

- 模型包含 precedes cycle: A → B → C → A
- 运行 `xirang arch check`
- SHALL 检测到 cycle
- SHALL 输出错误 "Precedes cycle detected: A → B → C → A"
- precedes relations MUST 形成 DAG

#### 检查 containment cycle

- 一个非根 Element 的 parent chain 形成 cycle
- SHALL 检测到 containment cycle 并输出错误

#### 检查非根 Element 恰有一个 parent

- 一个非根 Element 没有 parent
- SHALL 输出 "Element <id> has no parent" 类错误

#### Semantic Model snapshot 不被修改

- 执行任意 `arch check`
- command SHALL NOT 写入 current Semantic Model、Contracts 或 change artifacts

#### 不接受 Change 或 Delta 选择

`arch check --delta anything.c4 --json` 与 `arch check --change sample --json` 均非零退出，返回一个带诊断的失败对象，不读取所指路径或 Change，不写入模型。
