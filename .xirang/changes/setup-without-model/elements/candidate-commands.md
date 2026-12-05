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

### Section: Candidate promotion SHALL 保留 history 并原子替换 formal source

Promotion 在替换 formal source 前 SHALL 创建包含 `build.md`、存在时的已确认设计来源快照与覆盖结果、promotion metadata 与完整 previous model 的 immutable `.xirang/history/builds/<build-id>/` entry，然后以一个可恢复 transaction 替换完整 formal 分区。promotion 全部成功后，若覆盖结果所指的活动 Build Record 字节与已提升的来源快照完全一致，SHALL 删除该活动 Record；不一致、缺失或 promotion 失败时 SHALL 保留活动 Record 并报告其状态。字节核对与删除须保护其他 Xirang CLI 写操作，不处理非 CLI 进程的并发写入。

- **Promotion 成功**

  - digest 与 revalidation gates 通过
  - history SHALL 包含完整 previous formal source 与 project-relative promotion metadata
  - 正式模型的语义单元 SHALL 与 Candidate target 完全一致，删除 Candidate 中不存在的 stale formal 单元；正式四分区 SHALL 各保留由提升交付的 `.gitkeep`，包括已有语义单元的分区。占位不属于 Candidate digest 或模型语义。
  - post-write formal validation SHALL 通过
  - 只有所有前置步骤成功后才 SHALL 删除 active Candidate

- **Backup 无法完成**

  - 无法将完整 previous formal source 写入 history
  - promotion SHALL 在替换 formal source 前失败
  - SHALL NOT 留下 partial successful history entry

- **Replacement 期间 promotion 失败**

  - staging、directory replacement 或 post-write validation 失败
  - transaction SHALL 恢复 previous formal model
  - SHALL 保留 active Candidate
  - SHALL 删除 incomplete transaction/history state

- **History 保留**

  - promotion 重复成功
  - 息壤 SHALL 保留全部 build history entries，直到用户删除
  - formal readers SHALL NOT 将 history 用作 runtime fallback semantic source

- **来源只进入 history**

  - 带确认记录来源的 Candidate 成功 promotion
  - history 保留该精确来源与覆盖结果，formal target 仍仅由四个规范分区组成，不把二者作为运行时语义。

- **提升后清理一致的活动记录**

  - 活动 Build Record 与已提升快照字节完全一致
  - promotion 成功后删除该活动 Record。

- **活动记录在复制后变化**

  - 用户在复制后修订了活动 Build Record
  - promotion 成功但保留该 Record，并报告其与快照不同。

- **全部已审文件被删除**

  - Candidate 目录仍在，仅留下 `candidate.yaml`
  - 使用旧摘要请求提升时，同时报告 digest 不符与 Candidate 不完整，不写入正式模型或历史。
