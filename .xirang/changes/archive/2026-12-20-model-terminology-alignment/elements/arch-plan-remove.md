---
operation: MODIFIED
entity: element-declaration
identity: arch-plan-remove
kind: capability
parent: deterministic-operations
title: Arch Plan Remove
definition: Arch Plan Remove 定义 `xirang arch plan-remove` 的删除影响规划行为：分析严格非级联删除一个 Element 所需显式处理的 containment、semantic relationships 与其他语义引用（Element 的 Contract 随宿主单元一并删除），并在选中 change 时按已处理/未处理分类。
---

## MODIFIED Sections

### Section: Business Logic

按稳定 identity 定位主体，读取其后代、关联关系、父级上下文与其他显式引用。

`--change <active-change>` SHALL 基于该 change materialized target 分析删除影响，并将依赖按 change 已显式处理与仍未处理进行分类。

目标中仍存在的依赖列为 unresolved，current Semantic Model 中已显式解决的列为 handled。结果 SHALL 标明分析模式：未带 `--change` 为 `current-only`，此时 handled 未分析（JSON 为 null，文本写明未分析），不与"分析后无已处理项"混同；带 `--change` 为 `against-change`。JSON 的 `data` 为 `{subject: {identity, title}, analysis: {mode, change?}, unresolved, handled, parent}`。`unresolved` 与 `handled` 按依赖类型分组：`relationships` 每项为 `{source, kind, target}`，`references` 每项为 `{source, at}`，`descendants` 列出每个后代的稳定 identity，不以前缀拼接标识串；`unresolved.count` 等于未解决依赖数。父级是上下文而非依赖，单独以 `parent` 给出。文本首行写明主体与分析模式，随后按类型分组列出未解决依赖及数量，再给出 handled 与 `context (not a dependency): parent=…`。发现依赖本身是成功结果，警告不吞掉可用计划。Windows、macOS 与 Linux 使用 Node.js 路径 API 解析工作区和 Change，按规定输出规范项目相对路径。

其他显式引用 SHALL 按 [模型正文引用](element:semantic-model) 的同一规则定位直接引用方及其 Definition 或 Section。即使目标已声明删除，仍存续的引用也列为未解决；来源已删除或引用已清除才算该依赖已处理。
