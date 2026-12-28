---
entity: element-declaration
identity: extensions
---

## MODIFIED Sections

### Section: 声明与启用扩展

内置扩展随 CLI 发布，现有 [`git`](element:git-extension) 和 [`terminology`](element:terminology-extension)。`xirang setup` 把它们全部安装到 `.xirang/extensions/<name>/`，安装不等于启用。两类扩展的引用方式、启用顺序和默认启用的扩展见[项目配置的 `extensions` 字段](element:project-config)。

扩展目录中的 `extension.yaml` 声明：

- `name`：扩展稳定且唯一的 identity，直接用作扩展配置的顶层键。标识与配置命名空间不能分别声明。名称不含 `.`。
- `hooks`：从挂接点名称到指导文件的对应关系。

项目扩展不能以息壤保留的配置顶层键命名。保留范围包括 `correctionReview`、`optimizationReview` 等现行配置键，也包括已不支持的旧配置键（如 `reassessment`、`optReassessment`）和 `configVersion`。冲突时，声明校验指出扩展名与冲突的前缀。

项目配置中的 `hooks` 则从挂接点名称指向字符串数组，内容就是项目自己的指导。

### Section: 识别扩展与配置归属

对同一启用集合，查询完整配置、显式查询项目扩展字段、运行 `xirang config check`、校验扩展和加载 Hook 都按以下规则识别扩展：

1. 按启用顺序定位目录并校验声明，保留每项的来源与问题。与内置扩展名完全相同的值指内置扩展，即使项目根目录下有同名目录；其他值按[路径规则](element:results-and-diagnostics)定位。以声明名识别扩展，不以目录名或引用写法为准。内置扩展的目录只接受与它同名的声明。
2. 只有在整个启用集合中合法且唯一的声明名，才能使用对应的非保留配置顶层键。重复同一引用、不同引用指向同一声明、不同目录声明同一名称，都使集合校验失败。指出重复名称和各引用位置，不按顺序取舍，不合并冲突的配置或指导，也不重复加载。
3. 扩展配置不能遮蔽核心字段。混合查询时按各自归属返回。例如，[Git 扩展](element:git-extension)使用 `git.*`，其中的核心字段仍归框架。

指导文件另按各项操作需要的范围读取。

### Section: 校验扩展

`xirang extensions check [内置扩展名或项目扩展目录]` 只读校验扩展。指定对象时只校验该扩展，无须启用它。项目扩展始终按目录定位，声明名不是目录别名。省略参数时校验项目启用的扩展。这项校验不是 `update` 的步骤，读取 Hook 前也不必先运行它。

与[项目配置校验](element:config-command)使用相同的扩展校验规则：检查声明格式、挂接点名称、identity 冲突和全部声明的指导文件是否可读，不执行文件内容，一次报告全部问题。未知的内置扩展名、缺失的项目目录、无效的声明、缺失或不可读的指导文件都会使 `xirang config check` 报错。指出扩展、原因和相关路径；内置扩展缺少声明或指导文件时，还提示用 `xirang setup` 恢复。读取挂接点时，在该次读取的校验范围内遇到这些问题也按读取失败处理，给出同样的指引，不能跳过该扩展。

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

#### 内置扩展与项目的同名目录

项目根目录下有自己的扩展目录 `terminology/`。`extensions: [terminology]` 启用内置的术语扩展，`extensions: [./terminology]` 启用项目的扩展。

#### 在默认的扩展之外再启用一个

项目没有配置 `extensions`，生效的是 `[git]`。要同时使用术语扩展，写 `[git, terminology]`。只写 `[terminology]` 时，`git` 不再启用。

#### 启用后才发现没有安装

已有项目升级 CLI 后写入 `extensions: [git, terminology]`，但没有重跑 `xirang setup`。读取 `explore.before` 以非零退出，指出缺少的 `extension.yaml`，提示用 `xirang setup` 恢复。安装后再次读取，得到术语扩展的指导。
