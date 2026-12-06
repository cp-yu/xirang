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
  - Contract: `candidate-commands` / Section "Candidate validation SHALL 确定性且只读"
  - Contract: `semantic-model-build` / Section "Promotion 后验证 Build 后置条件"
  - Contract: `deterministic-operations` / Section "Formal 存在时生成 Promotion Diff"
  - Contract: `deterministic-operations` / Section "Formal 缺失时报告 Diff 不可用"
  - Verify: clean 不预置项目语义，按项目身份编写后按普通校验与确认流程提升；current 保留已有身份和内容，显式请求的比较不再仅因正式目录不存在就报告差异不可用。

- [x] G3: 从已有查询继续首次 Explore 并保存设计，不给日常流程增加负担
  - Contract: `deterministic-operations` / Section "对模型和 Change 提供结构化操作"
  - Contract: `arch-search` / Section "arch search SHALL 返回可解释的统一结果"
  - Contract: `confirmed-design-record` / Section "保存相关 Semantic Model 基准快照"
  - Contract: `design-record-operations` / Section "校验记录结构与上下文"
  - Contract: `deterministic-operations` / Section "返回记录校验与上下文变化"
  - Contract: `explore` / Section "识别语义影响面"
  - Contract: `skill-generation` / Section "Edge Cases and Exception Handling"
  - Contract: `skill-generation` / Section "Key Acceptance Cases"
  - Contract: `semantic-model` / Section "完整四分区持久化"
  - Contract: `hierarchical-elements` / Section "以父子层级精化语义"
  - Contract: `semantic-validation` / Section "语义验证器 SHALL 检查 ownership cardinality"
  - Contract: `project.root` / Section "维护全局语义不变量"
  - Contract: `arch-outline` / Section "Edge Cases and Exception Handling"
  - Contract: `arch-outline` / Section "Key Acceptance Cases"
  - Contract: `arch-snapshot` / Section "snapshot SHALL 只处理 Formal Semantic Model"
  - Contract: `web` / Section "启动边界：项目根发现与无项目失败"
  - Contract: `web` / Section "支持分层语义浏览"
  - Contract: `xirang-projection-service` / Section "原子刷新基础 LikeC4 缓存"
  - Verify: 空模型查询成功且可继续首建，确认记录可重读、绑定和核对；损坏不走首建，有效模型无匹配仍是空结果，日常使用不多读首建说明、不多跑检查；浏览器在缓存构建或发布失败后从文本重建，且区分会话内旧图与当前结果；从首屏、各模型选择和比较模式观察，未验证或未发布的内容不会显示为当前结果，独立有效的 Candidate 仍可浏览。缓存发布失败不改变 hash 或已接纳的比较结果；禁用 HMR 时拒绝跨版本导出响应，刷新整份清单后才渲染；面板收起时仍显示所选 Change 的 Section 错误。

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
  - Contract: `design-record-operations` / Section "记录覆盖检查结果"
  - Verify: 首次或恢复时从状态所指的当前 Change 读取经校验的目标，记录过期、相关 drift 或缺少实施授权时不开工；只读审阅不建正式目录，合法目标可完成交付，非法目标、基准变化或可捕获的归档失败不会把半成品当成正式模型；仅出现安全空目录不阻塞写入或误删目录，重新检出时没有空分区目录不影响模型有效性。

## Required Corrections

- [x] [code_fix] 首次 Build 提升失败后恢复到未建模状态，并允许用同一 Candidate 重试。
- [x] [code_fix] 统一已有查询、`current` Candidate、Change 创建与覆盖签发对正式基准的有效性判定；损坏报告实际缺口而不产生新制品。
- [x] [code_fix] 让实际打包安装入口不再传旧参数，保护已有工作区不被旧调用刷新。
- [x] [code_fix] 在已有 CLI 入口按需交付首建指引，保留恢复门禁；损坏基准不得绕过；正常项目不增加预检或常驻首建流程。
- [x] [code_fix] Browser 区分合法空态和损坏刷新，保护有效缓存、投影指纹和冷启动 Candidate 读源，受管工作区为符号链接时不启动，不向其目标写缓存。
- [x] [code_fix] Delta 应用有冲突时，即使诊断预览仍能读到旧声明，也不签发或替换 Change 覆盖。
- [x] [code_fix] 统一在受管读写前确认已 setup；模型目录、占位或实际内容不得绕过。拒绝时不执行 Candidate 恢复、不签发覆盖、不返回 Formal Contract 补全。
- [x] [code_fix] Formal 损坏时仅只读展示可确定且完整有效的活动 Change 目标，报告比较不可用；确定移除受损 Contract 的宿主时无需推断坏文本。其余目标报告原因且不降级为 Formal 旧图。
- [x] [code_fix] Browser 缓存失败后不恢复或保留旧磁盘备份；同一有效文本重试可完整发布，首屏与各浏览模式均不显示半成品。
- [x] [code_fix] Candidate、Change 及比较只呈现通过验证的已发布来源；Formal 发布失败不污染比较，仍可独立浏览可发布的 Candidate 目标。
- [x] [code_fix] Browser 显示实际生成验证和清单发布错误，而非只在 CLI 报错或显示退出码。
- [x] [code_fix] 暂停首页或 Contract 读取，在两次成功发布之间验证不会混用旧图、旧比较与新版正文；Candidate 或 Change 独立变化同样触发快照更新。
- [x] [code_fix] 窄屏及桌面收起面板时，具体构建错误和比较不可用的 Formal 原因仍可读。
- [x] [code_fix] Formal 修好后即时更新比较可用性；仍无效的 Delta 只报告当前问题。
- [x] [code_fix] 补全拒绝不安全或不可读取的 Formal 源，不把被跳过的错误当成正常候选。
