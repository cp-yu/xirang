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

- [x] G3: 从已有查询继续首次 Explore 并保存设计，不给日常流程增加负担
  - Contract: `deterministic-operations` / Section "对模型和 Change 提供结构化操作"
  - Contract: `arch-search` / Section "arch search SHALL 返回可解释的统一结果"
  - Contract: `confirmed-design-record` / Section "保存相关 Semantic Model 基准快照"
  - Contract: `design-record-operations` / Section "校验记录结构与上下文"
  - Contract: `deterministic-operations` / Section "返回记录校验与上下文变化"
  - Contract: `explore` / Section "识别语义影响面"
  - Contract: `skill-generation` / Section "Edge Cases and Exception Handling"
  - Contract: `skill-generation` / Section "Key Acceptance Cases"
  - Verify: 首建从正常诊断继续，确认记录可重读、绑定和核对；损坏不走首建，有效模型无匹配仍是空结果，日常使用不多读首建说明、不多跑检查。

- [x] G4: 让首个 Change 从空基准形成、恢复实施并安全交付完整模型
  - Contract: `artifact-workflow-commands` / Section "Status Command"
  - Contract: `status-command` / Section "指出首个 Change 的目标读源"
  - Contract: `apply` / Section "以 Expected Semantic Model 为目标"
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
  - Verify: 首次或恢复时从状态所指的当前 Change 读取经校验的目标，记录过期、相关 drift 或缺少实施授权时不开工；只读审阅不建正式目录，合法目标可完成交付，非法目标、基准变化或可捕获的归档失败不会把半成品当成正式模型；重新检出后空分区仍在。

## Required Corrections

- [x] [code_fix] 首次 Build 提升失败后恢复到未建模状态，并允许用同一 Candidate 重试。
- [x] [code_fix] 统一已有查询、`current` Candidate、Change 创建与覆盖签发对正式基准的有效性判定；损坏报告实际缺口而不产生新制品。
- [x] [code_fix] 让实际打包安装入口不再传旧参数，保护已有工作区不被旧调用刷新。
- [x] [code_fix] 在已有 CLI 入口按需交付首建指引，保留恢复门禁；损坏基准不得绕过；正常项目不增加预检或常驻首建流程。
- [x] [code_fix] 在 Formal 不可用时仍启动和刷新 Browser，并保留可用的独立读源。
