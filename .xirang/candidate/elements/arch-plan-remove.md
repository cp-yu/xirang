---
entity: element-declaration
identity: arch-plan-remove
kind: capability
parent: model-reading
definition: "arch plan-remove 是删除一个 Element 前的只读依赖分析。它说明在不级联删除的前提下，哪些后代、关系和正文引用需要显式处理，也能对照一个活动 Change 区分已经处理与尚未解决的依赖。计划本身既不执行删除，也不证明模型有效。"
---

## Contract

### Section: 一个 Element 的删除依赖

`xirang arch plan-remove <element-id>` 按稳定 identity 定位要删除的 Element，不修改模型或 Change。删除不级联，以下依赖分别列出：

- 所有后代，逐个列出稳定 identity。
- 以该 Element 为来源或目标的 Relationship，逐条给出来源、Kind 和目标。
- 按[正文引用](element:model-structure)确定的其他直接引用，逐项给出引用方的 identity 和所在的 Definition 或 Section。

父级只作为上下文单列，不算依赖。Element 自己的 Contract 随它一起删除，无须另行处理。

### Section: 对照活动 Change 判断处理进度

结果注明主体、分析模式和所选的 Change（如有），按依赖种类列出未解决项及其总数，另给出已处理项的分析情况。

- 不带 `--change` 时为 `current-only`。只列 current Semantic Model 中要处理的依赖，明确标明已处理项未分析，区别于分析后没有已处理项。
- 带 `--change <active-change>` 时为 `against-change`。对照 current Semantic Model 与该 Change 的 [Expected Semantic Model](element:expected-semantic-model)，按同样的种类分列两组。仍然存在的依赖列为未解决，current Semantic Model 中由该 Change 显式解决的依赖列为已处理。即使 Change 只改了 Contract，没有结构改动，也照常分析。

`REMOVED` 只声明移除该 identity，不自动迁移或解除任何依赖。引用方被删除或相应的引用被清除，该引用才算已处理。

### Section: 计划与诊断

发现未解决的依赖本身不导致调用失败。只有警告而没有错误时，调用成功，随可用的计划一起返回警告。能算出计划不证明模型有效。

调用失败时，按[结果与诊断](element:results-and-diagnostics)保留可核实的归属、路径、诊断码和原因。不能形成计划时不虚构依赖或数量。

- identity 未知时，明确指出找不到该标识，调用失败，不猜测其他 Element。
- 指定的 Change 不存在或不是活动 Change 时，以 `CHANGE_UNKNOWN` 失败，列出可用的 Change，不返回计划。
- 读取模型或编译 Change 出错时，调用失败。

### Section: Key Examples

#### 只解决了一类依赖

活动 Change 保留 A 和它的子级 B，只移除了一条与 A 关联的 Relationship。对照这个 Change 分析删除 A 的依赖，计划把这条关系列为已处理，把 B 列为未解决的后代。没有其他依赖，也没有读取或编译错误，未解决数为 1，命令以 0 退出。

如果这个 Change 还声明删除 A，却保留 B 的 `parent: A`，计划仍列出 B 这项未解决的依赖，但编译报告 `ELEMENT_PARENT_UNKNOWN`，命令以非零退出。

#### 合并后仍有正文指向原处

把 A 的职责并入 B，已声明删除 A，但另一份 Contract 的 Section 仍以链接引用 A 的规则。计划指出该 Section 中的未解决引用。改引承接规则的 B 后，原引用才列为已处理。

#### 未选 Change 与选错 Change

不带 `--change` 查询 `arch-search`，文本说明已处理项未分析，JSON 为 `handled: null`。加 `--change nochange` 而该 Change 不存在时，命令非零退出，报告 `CHANGE_UNKNOWN` 并列出可用的 Change，不输出“需处理 0 项”。

#### 定位失败时已有来源警告

current Semantic Model 有分区警告，要删除的 identity 也不存在。命令非零退出，JSON 同时保留来源警告和未找到错误，不返回虚构计划。
