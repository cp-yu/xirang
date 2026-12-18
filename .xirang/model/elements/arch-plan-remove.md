---
entity: element-declaration
identity: arch-plan-remove
kind: capability-specification
parent: deterministic-operations
title: Arch Plan Remove
definition: Arch Plan Remove 定义 `xirang arch plan-remove` 的删除影响规划行为：分析严格非级联删除一个 Element 所需显式处理的 containment、semantic relationships 与其他语义引用（Element 的 Contract 随宿主单元一并删除），并在选中 change 时按已处理/未处理分类。
---

## Specification

### Section: Scope and Non-goals

系统 SHALL 提供只读命令 `xirang arch plan-remove <element-id>`，分析严格非级联删除一个 element 所需显式处理的 containment、semantic relationships 与其他语义引用。Element 的 Contract 随宿主单元一并删除，不构成需要显式处理的独立 binding。

### Section: Business Logic

按稳定 identity 定位主体，读取其后代、关联关系、父级上下文与其他显式引用。

`--change <active-change>` SHALL 基于该 change materialized target 分析删除影响，并将依赖按 change 已显式处理与仍未处理进行分类。

目标中仍存在的依赖列为 Unresolved，Formal 中已显式解决的列为 Handled。依赖保留类型和规范身份，requiredCount 等于未解决数量。默认按组呈现，JSON 在 `data` 中提供 subject、change、context、handled、unresolved、requiredCount。发现依赖本身是成功结果，警告不吞掉可用计划。Windows、macOS 与 Linux 使用 Node.js 路径 API 解析工作区和 Change，按规定输出规范项目相对路径。

其他显式引用 SHALL 按 [模型正文引用](element:semantic-model) 的同一规则定位直接引用方及其 Definition 或 Section。即使目标已声明删除，仍存续的引用也列为未解决；来源已删除或引用已清除才算该依赖已处理。

### Section: Edge Cases and Exception Handling

未知 identity（包括只匹配 FQN 的输入）、读取或编译错误 SHALL 非零退出，保留可核实的归属、路径、代码及原因。若不能形成计划则不给出虚构依赖；已有可计算的计划不证明模型有效。不得将移除声明解释为自动处理引用。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 分析 formal element

- 用户对 Formal Semantic Model 中存在的 element 运行 `xirang arch plan-remove`
- 命令 SHALL 以稳定 identity 输出 descendants、incident relationships、parent context 与其他显式引用
- SHALL NOT 修改模型或 change artifacts

#### Acceptance Case: 仅匹配派生 FQN

输入是当前 FQN 但不是任何稳定 identity。命令非零退出并要求使用稳定 identity，不选择同名派生节点。

#### Acceptance Case: Element 不存在

- 用户传入不存在的 element identity
- 命令 SHALL 输出明确 not-found error
- exit code SHALL 非零

#### Acceptance Case: 区分 Handled 与 Unresolved

- selected change 已移除一条 incident relationship，但仍保留一个 child
- output SHALL 在 `Handled` 中列出已移除 relationship
- SHALL 在 `Unresolved` 中列出 child
- SHALL 输出 `Required before target can validate` 数量

#### Acceptance Case: Replacement hint 不自动处理引用

- selected change 声明 REMOVED Element 但旧 element 的 relationship 或 descendants 未被显式 reconcile
- 这些依赖 SHALL 保持 `Unresolved`
- REMOVED 仅声明 identity，不替用户迁移引用

#### Acceptance Case: Contract-only change

- selected active change 没有结构单元 delta
- command SHALL 基于 Formal model 与 change target 的 Element 单元分析
- SHALL NOT 要求存在结构单元 delta

#### Acceptance Case: Human-readable dependencies

- element 有 unresolved dependencies
- text output SHALL 分组显示 `Handled`、`Unresolved` 与 required reconciliation count
- exit code SHALL 为 0

#### Acceptance Case: JSON dependencies

- 用户运行带 `--change` 的 `xirang arch plan-remove`
- JSON 的 `data` SHALL 包含 subject、change、context、handled、unresolved 与 requiredCount
- 每个 dependency SHALL 包含 type 与 canonical identity
- 编译诊断进入同一对象的 `diagnostics`，不在计划内重复

#### Acceptance Case: 警告与计划同时交付

- 读取模型或编译 Change 得到警告且删除计划可用
- 默认输出保留计划，stderr 提供警告；JSON 以 data 和 diagnostics 同时交付，退出码均为 0
- 无问题时 stderr SHALL 为空

#### Acceptance Case: 跨平台 change path

- command 在 Windows、macOS 或 Linux 定位 change 与 Formal source
- SHALL 使用 Node.js path API 与 normalized project-relative paths
- SHALL NOT 假设路径分隔符

#### Acceptance Case: 定位失败仍能看到来源问题

目标 identity 不存在且 Formal 有分区警告时非零退出。JSON 包含来源警告和未找到错误，不返回虚构计划。

#### Acceptance Case: 声明删除后仍有引用

将 `change-creation` 合入 `artifact-workflow-commands`，删除声明后仍有其他 Section 以 `element:change-creation` 链接使用旧规则。计划指出该未解决位置，改引保留能力的对象后原依赖已处理。
