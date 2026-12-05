---
entity: element-declaration
identity: candidate-commands
kind: element
parent: deterministic-operations
title: Candidate Commands
definition: Candidate Commands 定义 `xirang candidate` 命令面的生命周期行为：`init` 创建隔离 workspace、`status` 只读报告状态、`validate` 确定性只读校验并生成 reviewDigest、`promote` 在 digest 门禁与历史保留下原子替换 formal source。
---

## MODIFIED Sections

### Section: Candidate initialization SHALL 创建一个隔离 workspace

`xirang candidate init` SHALL 根据一个明确的起点创建唯一 active `.xirang/candidate/` workspace：current formal model、clean skeleton 或用户指定路径。

- **初始化 clean Candidate**

  - command 使用 clean starting point
  - 创建 candidate.yaml、build.md，以及 metamodel、elements、relationships、views 四个空分区。不预写任何 Kind、根 Element、占位定义、契约或其他语义对象
  - 不推断业务 Elements 或 Contracts，不修改 .xirang/model/

- **初始化 current Candidate**

  - command 使用 current model starting point
  - SHALL 将当前 `.xirang/model/` 完整复制到 Candidate
  - SHALL 保留 source bytes 和稳定 identities

- **Active Candidate 已存在**

  - `.xirang/candidate/` 已存在
  - initialization SHALL 失败且不得覆盖该 workspace
  - status SHALL 提供 resume 或显式 restart 指引

- **Windows Candidate path**

  - initialization 在 Windows 上运行
  - filesystem paths SHALL 使用 Node.js path APIs 构建
  - `candidate.yaml` SHALL 只保存 canonical project-relative path representation

- **从空白编写第一个根**

  - clean 初始化后直接校验：缺少唯一根，不获得可用于提升的 digest，不能提升；Candidate 可继续编写。
  - 用户选用 identity `usbipd-auto`、`parent: null`，自行声明合法根 Kind 并补齐模型。完整校验通过后可依既有确认门禁提升，不需要先删除或覆盖 `project.root`。
