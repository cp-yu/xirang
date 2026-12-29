---
identity: model-snapshot
operation: ADDED
parent: model-reading
definition: 模型快照是从一份有效的 Semantic Model 一次导出的完整文件树，供需要文件的外部工具使用。它保留所选时刻的模型内容，不是原文件的逐字备份，也不会随模型变化而更新。
---

## ADDED Sections

### Section: 完整内容与来源

`xirang model export-snapshot <directory> [--change <name>] [--json]` 按[模型读取](element:model-reading)选取来源，默认 current Semantic Model，也可导出活动 Change 的完整 Expected Semantic Model。所选模型无效则失败，不回退。

按[完整模型记法](element:model-structure)写出 `elements/` 和 `relationships/`，包含全部声明、Contract、辅助字段、关系定义与实例。预期来源包括未改动的对象和 Section，不混入已移除的对象和被替换的旧文。不导出未知用户元数据。只有成功才代表快照完整；返回来源、适用的 Change 名和导出目录的绝对路径。

### Section: 目标目录与写入失败

遵循[共用路径规则](element:results-and-diagnostics)。相对路径按调用时的当前目录解析。以解析符号链接后的实际位置判断，目录必须在当前检出的项目根目录之外。Windows 上与项目分处不同盘符就属于项目外。目录已存在时必须为空；不存在时连同缺少的上级目录一起创建。

拒绝不可移植或彼此冲突的目标文件名。只有完整模型、文件名和目录检查都通过后才开始写入，不覆盖已有内容。路径位于项目内、非空、不是目录或无法访问时，指出路径和原因，非零退出，不写任何文件。调用方负责保持目录及其上级路径稳定；命令不保证抵御其他进程并发替换目录，发现路径已被替换时停止并报错。

写入中途失败时，非零退出，报告原因，逐一移除本次创建的文件和目录，不触及其他内容。移除失败时，诊断列出残留路径。进程被强制终止时可能留下不完整的内容；目录非空时不能直接用于再次导出。

### Section: Key Examples

#### 区分两种来源

`xirang model export-snapshot /tmp/current-model` 导出当前内容，`xirang model export-snapshot /tmp/expected-model --change my-change` 导出 `my-change` 的预期内容。两次成功均报告实际来源与各自的绝对路径。

#### 导出没有改动的整个分支

`demo` 只修改 `apply` 的一个 Section 并移除另一个 Element，`agent` 未变。`xirang model export-snapshot ../demo-model --change demo` 成功后，`elements/agent.md` 和 `elements/apply.md` 都有完整正文，修改的 Section 只有新内容，被移除的 Element 没有文件。命令返回目录的绝对路径，项目内文件不变。

#### 新建目录后磁盘空间不足

导出目录原本不存在。写出几个文件后磁盘空间不足，命令非零退出，报告原因，移除已写出的文件和新建的目录，不报告导出成功。

#### 导出路径的实际位置

项目根目录为 `/work/app`，`/tmp/link` 指向 `/work/app/docs`，`/tmp/used` 中已有文件。分别导出到 `/work/app/out`、`/tmp/link/out` 和 `/tmp/used`，三次都失败，原文件保留，没有新增文件。Windows 上项目根目录为 `C:\work\app` 时，`C:\work\app\out` 被拒绝，不存在的 `D:\out` 可以使用。
