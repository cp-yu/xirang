## Goals

- [x] G1: `xirang expected` 能把完整的 Expected Semantic Model 安全导出到项目外
  - Proposal: 完整检索 Expected Semantic Model
  - Design: 导出完整快照
  - Contract: `expected-command` / Section "Scope and Non-goals"
  - Contract: `expected-command` / Section "Business Logic"
  - Contract: `expected-command` / Section "Edge Cases and Exception Handling"
  - Contract: `expected-command` / Section "Key Examples"
  - Contract: `deterministic-operations` / Section "对模型和 Change 提供结构化操作"
  - Verify: 按验收标准第 1、2 项核对导出内容与保护规则，包括相对路径、自动创建目录、选项互斥、中途失败后的清理，以及文本与 JSON 报告的路径；确认现有的索引与详情读取不受影响。
- [x] G2: 默认改动索引直接说明父节点变化，或说明层级没变
  - Proposal: 一次看清变化范围和层级
  - Design: 索引给出父节点变化
  - Contract: `expected-command` / Section "Business Logic"
  - Contract: `expected-command` / Section "Key Examples"
  - Contract: `show-command` / Section "Business Logic"
  - Verify: 按验收标准第 3 项核对历史样本；确认新增、移除、改挂、根元素和空 Delta 的结果，`xirang show` 与 `xirang expected` 的索引一致，原有字段与含义不变。
- [x] G3: Agent 从自己的入口取得新的读取方式和完整核对的时机
  - Proposal: 在需要时用上这些读法
  - Design: 指导
  - Contract: `references-home` / Section "Business Logic"
  - Contract: `post-propose-validation` / Section "计划一致性复核"
  - Verify: 阅读生成后的 Agent 工作台，确认两处措辞与设计一致、Propose 新建与修订两条路径都能取得；再按验收标准第 4 项用全新会话检验实际表现，记录结果与限制。
- [x] G4: 用户文档准确说明新的索引信息与导出方式
  - Proposal: 完整检索 Expected Semantic Model
  - Proposal: 一次看清变化范围和层级
  - Design: 模型与文档
  - Verify: 对照实际命令输出核对 `docs/cli.md` 与 `docs/xirang-integration.md` 中的选项、字段、计数和示例。

## Required Corrections

- [x] R1: 明确导出以目录路径稳定为前提，发现路径已被替换时不报告成功
  - Verify: 核对目录稳定前提、实际位置检查与失败诊断，保留静态符号链接和不覆盖保护；不要求防御其他进程的并发目录替换。
- [x] R2: 合法 identity 不适合作为文件名时，快照仍能完整表达其语义
  - Verify: 覆盖长 identity、特殊文件名与文件名冲突，重新读取三个分区并核对声明与关系原值。
