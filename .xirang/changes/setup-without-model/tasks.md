## Goals

- [x] G1: 安装工作区而不预写正式模型
  - Contract: `workspace-init` / Section "Scope and Non-goals"
  - Contract: `workspace-init` / Section "Business Logic"
  - Contract: `workspace-init` / Section "Edge Cases and Exception Handling"
  - Contract: `workspace-init` / Section "Key Acceptance Cases"
  - Contract: `workspace-init-update` / Section "Business Logic"
  - Contract: `workspace-init-update` / Section "Key Acceptance Cases"
  - Contract: `project-tooling-configuration` / Section "Business Logic"
  - Contract: `project-tooling-configuration` / Section "Key Acceptance Cases"
  - Verify: 新安装不需要项目定义；旧调用失败时无安装副作用，已有工作区的模型与用户文件保持原状态。

- [x] G2: 使 clean Candidate 成为可自由编写的空起点
  - Contract: `candidate-commands` / Section "Candidate initialization SHALL 创建一个隔离 workspace"
  - Contract: `candidate-commands` / Section "Candidate promotion SHALL 保留 history 并原子替换 formal source"
  - Contract: `semantic-model-build` / Section "选择探索范围与 Candidate 起点"
  - Verify: 空 Candidate 能继续编写但不能提升，按项目身份补全后可提升为首个模型；current 起点不丢已有身份和内容。

- [x] G3: 让首次 Explore 在无模型工作区形成可继续使用的确认记录
  - Contract: `confirmed-design-record` / Section "保存相关 Semantic Model 基准快照"
  - Contract: `design-record-operations` / Section "校验记录结构与上下文"
  - Contract: `deterministic-operations` / Section "返回记录校验与上下文变化"
  - Contract: `explore` / Section "识别语义影响面"
  - Contract: `skill-generation` / Section "Edge Cases and Exception Handling"
  - Verify: 确认内容在首次写入和重新读取后保持一致，记录可绑定和核对覆盖；既有模型损坏不被接受为合法缺失。

- [x] G4: 让首个 Change 从空基准形成、验证并安全交付完整模型
  - Contract: `deterministic-operations` / Section "在 Sync 前完整验证"
  - Contract: `propose` / Section "编写完整 Semantic Delta"
  - Contract: `semantic-model` / Section "保持文件组织非规范"
  - Contract: `semantic-delta` / Section "唯一确定目标模型"
  - Contract: `validation-commands` / Section "Business Logic"
  - Contract: `change-sync` / Section "Business Logic"
  - Contract: `change-sync` / Section "Edge Cases and Exception Handling"
  - Contract: `change-sync` / Section "Key Acceptance Cases"
  - Contract: `change-closure` / Section "交付与失败边界"
  - Contract: `change-archive` / Section "Business Logic"
  - Verify: 只读审阅不建正式目录；合法目标可完成交付，非法目标、基准变化或可捕获的归档失败不会把半成品当成正式模型；重新检出后空分区仍在。
