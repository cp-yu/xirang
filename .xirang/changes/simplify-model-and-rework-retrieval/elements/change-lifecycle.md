---
identity: change-lifecycle
---

## MODIFIED Sections

### Section: 查询活动 Change 的状态

`xirang status <name>` 只读查询一个活动 Change，不修改任务或审查历史。命令帮助标明 `experimental`。

- 未指定名称且没有活动 Change 时，查询成功，返回空清单。文本明确说明没有活动 Change，不提示创建，也不附成功回执。
- 已有活动 Change 却未指定名称时，查询失败，指出缺少必需的名称并列出可选项。
- 显式指定的 Change 不存在时，查询失败，指出该名称不存在。失败按[结果与诊断](element:results-and-diagnostics)返回，不当作空查询。

结果先标明 Change 名和有效项目模式（默认为 `semantic-model`），给出可确定的状态与阻塞项，再给出制品明细。文本与 JSON 按同样的分类和状态值，分别表示制品是否齐备、两组任务的进度、质量概况和绑定的记录。查询得出 `blocked` 时仍以 0 退出。

每个阻塞项给出诊断码、说明、已有的路径和行号，以及由诊断码确定的处理方。例如任务结构问题由 `propose` 处理。阻塞项集中列出，不在诊断或 stderr 中重复。

制品状态只报告输出是否存在、路径、标记等信息，不嵌入制品文件正文。实际状态由磁盘上的输出决定，不由模板、静态定义或配置代替。

要查看目标语义，按[模型读取](element:model-reading)指定 `--change <name>`；要取得当前有效配置，用 [`xirang config project`](element:config-command)。制品写作所需的定义、指导和模板由[工作指导](element:guidance)按需提供。

### Section: 制品的依赖与齐备条件

查询依据 [Change 的内置制品定义](element:change)判定依赖与完成情况，`xirang status` 只列出尚缺的依赖。定义损坏时，查询失败，按该定义的诊断要求说明原因。

查询按依赖次序报告 `proposal`、`design`、`semantic-delta` 与 `tasks`。Apply 所要求的制品为 `tasks`。每项制品列出标识、预期输出路径或路径模式、实际存在的规范路径、尚缺的依赖和状态。状态分为：

- `done`：已有相应输出或完成标记。全部制品完成时，各项均为 `done`。
- `ready`：尚未完成，但已可创建。没有前置依赖，或所依赖的制品都已完成。
- `blocked`：尚未完成且有依赖未满足。列出全部尚缺的依赖，不把这项制品列为可创建。

定义了完成标记的制品，总是列出标记的预期路径并注明是否存在。`semantic-delta` 按 [Change 的完成判定](element:change)检查两个分区和 `.delta-noop`。默认只列各分区的文件数，加 `--files` 才列出逐文件路径。

文本直接用上述字样表示状态，不用任务勾选符号。只有支持颜色的交互终端可以另用颜色区分。使用 `--no-color`、设置 `NO_COLOR`、以 JSON 输出或非交互调用时，不使用 ANSI 颜色。

**整体是否齐备**只有两种结果：缺少任何必需制品（包括 `tasks.md`）、缺少合法的实施目标声明、已有任务清单不合法或无法可靠读取时为 `blocked`，并指出具体缺口。其余为 `ready`，包括合法的待办、跳过，以及明确声明没有实施目标且 Required Corrections 缺省或合法的情形。这里的 `ready` 只说明必需输入齐备，不是对语义完整性或实施完成的判断。
