---
entity: element-declaration
identity: extensions
---

## MODIFIED Sections

### Section: 读取与预览指导

每个显式读取位置都固定生成一行 ``Follow the output of `xirang hooks --read <point>`.``，即使该点没有追加内容。指令不内嵌正文，`.xirang/hooks/` 下也不写副本。新增、改写或清空内容都在下次读取时生效，指令不变，无须运行 `xirang update`。

用户与 Agent 可以随时用 `xirang hooks --read <point>` 预览任何挂接点，包括在实施完成、提升 Candidate 或归档之前读取相应的 `.after`。预览只显示指导，不执行操作，不证明操作完成，也不改变指导的适用和自动送达时机。

读取时按以下规则处理：

- 未登记的名称以非零退出，`HOOK_POINT_UNKNOWN` 列出可供程序读取的全部有效挂接点。
- 以后会让工作停下的配置问题，在读取时就报错，不等用到有问题的内容。除项目配置[不可解析或含不兼容输入](element:project-config)外，还校验所有启用扩展的声明、它们声明的全部指导文件和配置值，以及[分解与复审指导](element:project-config)。[`extensions`](element:project-config) 没写成列表或某项不是非空字符串时，要启用的扩展无法加载，同样按读取失败处理。其他非法值和未知字段按普通读取的规则警告，不妨碍读取。
- 归档和提升 Candidate 时工作已经完成，不因用不到的指导受阻。读取 `archive.before`、`archive.after` 和 `build.after` 时，只校验项目配置能否使用、所有启用扩展的声明和本点引用的指导文件。
- 校验失败以非零退出，不返回部分指导，项目内联内容也不例外。一次列出能独立查出的全部问题，要求 Agent 告知用户，解决前不继续相应的工作。扩展的声明或指导文件有问题时，`HOOK_EXTENSION_INVALID` 指出实际出错的扩展、文件、挂接点和原因，不把其他点的问题归咎于所请求的点。配置值和分解、复审指导的问题使用与[配置校验](element:config-command)相同的诊断码；默认指导文件缺失时，提示运行 `xirang update` 恢复。
- 校验通过时，先按 `extensions` 顺序拼接各扩展在该点的指导，再追加项目 `hooks` 的内联内容。每段前标明来源，即扩展名或项目内联的 `hooks`。

默认输出是合并后的 Markdown，没有生成标记注释。JSON 给出挂接点、送达方式和按合并顺序排列的各段，逐段注明来源、类别（扩展或内联）及内容。合法的空点以 0 退出，文本为空，JSON 中的内容列表为空。

### Section: 校验扩展

`xirang extensions check [内置扩展名或项目扩展目录]` 只读校验扩展。指定对象时只校验该扩展，无须启用它。项目扩展始终按目录定位，声明名不是目录别名。省略参数时校验项目启用的扩展。这项校验不是 `update` 的步骤，读取 Hook 前也不必先运行它。

与[项目配置校验](element:config-command)使用相同的扩展校验规则：检查声明格式、挂接点名称、identity 冲突和全部声明的指导文件是否可读，不执行文件内容，一次报告全部问题。未知的内置扩展名、缺失的项目目录、无效的声明、缺失或不可读的指导文件都会使 `xirang config check` 报错。指出扩展、原因和相关路径。读取挂接点时，在该次读取的校验范围内遇到这些问题也按读取失败处理，不能跳过该扩展。

JSON 给出校验结论和受检扩展清单，逐项列出名称、类别、目录、挂接点和文件。

- 通过时以 0 退出，无诊断时默认静默。无参数且没有启用任何扩展时，清单为空，附 `info` 级提示 `EXTENSION_NONE_ENABLED`。
- 失败时以非零退出。按问题分别以 `EXTENSION_MANIFEST_INVALID`、`EXTENSION_HOOK_UNKNOWN`、`EXTENSION_GUIDANCE_UNREADABLE` 或 `EXTENSION_IDENTITY_CONFLICT` 指出扩展、相关路径和原因。

### Section: Key Examples

#### 同一点有两种来源

项目设置 `extensions: [git]`，在 `hooks` 的 `apply.before` 下写入 `["先读实现边界"]`。`xirang hooks --read apply.before` 先给出标明来自 `git` 的隔离指导，再给出标明来自项目 `hooks` 的「先读实现边界」。JSON 分别标明两段来自扩展和项目配置。`xirang hooks` 为该点列出这两个来源，默认输出为 `design.before` 写明只有内置指导。

#### 各次自查只取本次指导

项目要求 Explore 自查时委派 Subagent 做一项检查，Propose 自查时检查项目特有的约束，Apply 送审前由 `exploratory-tester` 从用户入口做端到端探索，或执行完整的类型检查和 lint。这些要求不成为其他阶段的入口条件。

提前局部审查、分组审查、单独的整体审查，以及修正或优化后的复审，每次委派的自查前都在 `apply/self-review.md` 中读取 `apply.self-review.before`。进入优化步骤时读取 `opt.before`，只有接受委派的 Optimizer 按角色说明读取并遵循 `optimizer.before`。

#### 已勾选全部实施目标

`apply.after` 要求反思。实施目标都已勾选，但提前审查尚未收回或关键证据仍缺时，不执行反思。提前预览只能看到要求，导入评价也不返回它。实施完成后，即使没有优化、尚未授权归档，Agent 仍在总结前读取并遵循它。

#### 在 Explore 开始时发现后续阶段的问题

启用的扩展为 `apply.before` 声明的指导文件不存在，项目的 `correctionReview` 指向不存在的 `docs/review.md`。读取 `explore.before` 即以非零退出，不返回任何指导，同时指出两个文件。`experimenter.before` 也读取失败。恢复两个文件后，读取成功。

`extensions` 写成 `[git, {path: ./demo}]` 或 `./demo` 时，读取 `explore.before` 失败，读取 `archive.before` 只警告。

只有 `git.isolation: maybe` 和未知字段时，读取 `explore.before` 警告并返回指导。`git.commitGuide` 所指的文件不存在时，读取不受影响。

Apply 完成后，`docs/review.md` 被删除。读取 `archive.before` 和归档都不受影响。扩展为 `archive.after` 声明的文件缺失时，归档在写入前失败。

#### 单独校验未启用的目录

项目没有启用 `./demo`。指定该目录校验成功，受检扩展清单中只有 `demo`，不启用它。删除其声明的两个指导文件再校验，一次指出两个路径，以非零退出。不带参数时不检查该目录。

#### 不存在的挂接点与保留的配置名

读取 `review.before` 或 `seal.before` 时，以非零退出，列出的合法名称包括 `apply.self-review.before`，不含前两者。项目扩展声明 `name: optimizationReview` 或 `name: optReassessment` 时，均报告与息壤保留的配置顶层键冲突，项目的复审路径不被当作扩展配置。

#### 单独合法的两个扩展重名

`./one` 与 `./two` 都声明 `name: demo`，各有不同的 `apply.before`，项目也写了该点的指导。指定 `./one` 单独校验通过。一起启用时，不论顺序，无参数校验都失败，指出 `demo` 与两处引用。默认模式读取该点也失败，stdout 为空。改为两次引用 `./one`，仍指出列表中的两个冲突位置。

#### 内置扩展的两种引用

在 Windows 上同时启用 `git` 和指向项目 `.xirang\extensions\git` 的绝对路径，与在 POSIX 上使用对应路径一样，报告重复的 `git`。把该目录中的声明名改为 `demo` 后单独校验，报告内置扩展的名称不符，不将其作为项目扩展加载。
