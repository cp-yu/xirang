---
entity: element-declaration
identity: framework-identity
kind: element
parent: semantic-objects
definition: Framework Identity 定义息壤开发框架的统一产品身份：唯一 `xirang` CLI 可执行入口、隐藏 `.xirang` durable workspace 与无兼容层合同。它是项目级身份不变量，可直接在 Project Root 下独立演进，不依赖实现结构。
---

## ADDED Sections

### Section: 跨平台路径处理

息壤 SHALL 在 Windows、macOS 与 Linux 上按平台规则构造和定位文件系统路径，使用 `path.join()` 或 `path.resolve()`，不硬编码分隔符，也不假定分隔符为正斜杠。定位和比较路径时须考虑文件系统大小写敏感性的差异。测试中的预期文件系统路径使用 `path.join()` 构造。明确规定为 POSIX 记法的逻辑引用按其约定呈现。

### Section: Key Examples

#### Setup 新项目

用户运行 `xirang setup`，系统创建 `.xirang/` 工作区，不创建非隐藏的旧工作区。

#### 跨平台定位工作区

在 Windows、macOS 或 Linux 的含空格项目根下，CLI 按平台路径规则定位 `.xirang`，测试以 `path.join()` 构造期望路径。不同分隔符不改变工作区位置；在区分大小写的文件系统上，不能把 `.Xirang` 当成 `.xirang`。

## MODIFIED Sections

### Section: 项目工作区 SHALL 为 .xirang

目标项目的息壤 durable workspace SHALL 位于项目根目录 `.xirang/`。Project Setup、Candidate 与 history 均 SHALL 使用该唯一 workspace，且 SHALL NOT 回退或双写其他目录。
