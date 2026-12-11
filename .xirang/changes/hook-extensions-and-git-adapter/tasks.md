## Goals

- [x] G1: hook 表驱动的追加机制：扩展启用、独立验证、内容合并、固定读取指令与完成后内容随 CLI 成功输出送达
  - Contract: `extension-mechanism` / Section "Scope and Non-goals"
  - Contract: `extension-mechanism` / Section "Business Logic"
  - Contract: `extension-mechanism` / Section "Edge Cases and Exception Handling"
  - Contract: `extension-mechanism` / Section "Key Acceptance Cases"
  - Contract: `agent-workbench-projection` / Section "Business Logic"
  - Contract: `agent-workbench-projection` / Section "Key Acceptance Cases"
  - Contract: `project-tooling-configuration` / Section "Business Logic"
  - Contract: `project-tooling-configuration` / Section "Key Acceptance Cases"
  - Contract: `cli` / Section "Semantic Delta 制品身份"
  - Contract: `instruction-loader` / Section "向工作面交付静态制品指导"
  - Contract: `change-artifacts` / Section "制品定义先行写作"
  - Verify: hook 表是生成、`xirang hooks`、`.xirang/hooks.md` 与扩展验证的唯一来源；指定未启用扩展也能只读验证，不指定时只查启用项；update 不受损坏扩展阻断，实际读取受影响点报错并提示告知用户；旧 `stage-rule-entry`、`role-rules` 片段及其 `config project --select stageRules.*` 查询不再出现在任何生成工作面；`quality seal`、`candidate promote`、`archive` 失败或只查询既有归档时输出不含完成后内容。

- [x] G2: 项目配置改用 extensions、hooks、git.isolation 与 git.commitGuide，并由 configVersion 3 迁移旧键
  - Contract: `project-config-loading` / Section "Business Logic"
  - Contract: `project-config-loading` / Section "Edge Cases and Exception Handling"
  - Contract: `project-config-loading` / Section "Key Acceptance Cases"
  - Contract: `project-config-management` / Section "Business Logic"
  - Contract: `project-config-management` / Section "Key Acceptance Cases"
  - Contract: `config-command` / Section "Business Logic"
  - Contract: `config-command` / Section "Edge Cases and Exception Handling"
  - Contract: `config-command` / Section "Key Acceptance Cases"
  - Contract: `workspace-init` / Section "Business Logic"
  - Contract: `workspace-init` / Section "Key Acceptance Cases"
  - Contract: `workspace-update` / Section "Business Logic"
  - Contract: `workspace-update` / Section "Key Acceptance Cases"
  - Contract: `agent` / Section "按用户意图修改项目配置"
  - Verify: `stageRules`、`rules`、`apply.defaultIsolation`、`git.commitMessage.*` 与 `config project --artifact` 不再是有效配置或选项；迁移受影响键的行尾注释转为独立行，保留原文及无关排版；config check 汇总多个坏扩展与缺失文件且重复 update 不再修改；`~/` 开头的 commitGuide 在 Windows 与 POSIX 上都定位到用户主目录。

- [x] G3: `xirang quality baseline` 记录并核对 Change 基线
  - Contract: `quality-cli-gate` / Section "Scope and Non-goals"
  - Contract: `quality-cli-gate` / Section "Business Logic"
  - Contract: `quality-cli-gate` / Section "Edge Cases and Exception Handling"
  - Contract: `quality-cli-gate` / Section "Key Acceptance Cases"
  - Verify: 交付本 Section 中的基线部分；review、opt、seal、status 的既有门禁结果不变；不读取 `.apply-isolation.json` 推断基线。

- [x] G4: `xirang workspace review-check` 与 `changed-files` 承担 Reviewer、Optimizer 的确定性检查与改动定位
  - Contract: `workspace-commands` / Section "Scope and Non-goals"
  - Contract: `workspace-commands` / Section "Business Logic"
  - Contract: `workspace-commands` / Section "Edge Cases and Exception Handling"
  - Contract: `workspace-commands` / Section "Key Acceptance Cases"
  - Verify: 两个命令均不写任何文件；验证 early partial 的 detached 检出；本次不做 Windows 专项验证。

- [x] G5: CLI 校验并封存，Agent 单独用 Git 提交归档路径
  - Contract: `change-archive` / Section "Scope and Non-goals"
  - Contract: `change-archive` / Section "Business Logic"
  - Contract: `change-archive` / Section "Edge Cases and Exception Handling"
  - Contract: `change-archive` / Section "Key Acceptance Cases"
  - Contract: `change-archive` / Section "Agent 在归档后继续 git 流程"
  - Contract: `change-archive` / Section "Boundary commit SHALL 覆盖完整 diff 清单与承载 commits"
  - Contract: `change-archive` / Section "Archive 消费 Apply isolation metadata"
  - Contract: `change-archive` / Section "归档提交保留 Record 移动结果"
  - Contract: `change-archive` / Section "Archive 通过有效配置消费 git 配置"
  - Contract: `change-closure` / Section "交付与失败边界"
  - Contract: `archive-quality-gate` / Section "Business Logic"
  - Contract: `archive-quality-gate` / Section "Key Acceptance Cases"
  - Verify: CLI 不接受提交说明或修改 HEAD/index，Agent 提交失败保留归档且不重跑；Agent 侧的 semantic boundary commit、归档 Record 正文核对、已删除 Record 归属识别与读取 `.apply-isolation.json` 的 Git 流程不再发生，归档不再读取 `git.commitMessage.*`；放弃归档不需要 Git、不提交；Seal 门禁结果不随工作区是否 clean 变化。

- [x] G6: 内置 Git 扩展承担隔离方式选择与归档后的合并清理，旧隔离、交接与提交模板 reference 退役
  - Contract: `git-adapter` / Section "Scope and Non-goals"
  - Contract: `git-adapter` / Section "Business Logic"
  - Contract: `git-adapter` / Section "Edge Cases and Exception Handling"
  - Contract: `git-adapter` / Section "Key Acceptance Cases"
  - Contract: `branch-isolation` / Section "Branch 方法"
  - Contract: `branch-isolation` / Section "Worktree 方法"
  - Contract: `branch-isolation` / Section "Apply SHALL 路由到唯一隔离方法"
  - Contract: `branch-isolation` / Section "非 worktree 初始 dirty state SHALL 经过 router 门禁"
  - Contract: `branch-isolation` / Section "Branch isolation SHALL 使用原生 Git"
  - Contract: `branch-isolation` / Section "Worktree isolation SHALL 迁移改动文件集"
  - Contract: `branch-isolation` / Section "Worktree 迁移 SHALL 验证后清理源状态"
  - Contract: `branch-isolation` / Section "源工作区清理 SHALL 区分 tracked 与 untracked 状态"
  - Contract: `branch-isolation` / Section "迁移成功后 Apply 在 worktree 内执行全部阶段"
  - Contract: `branch-isolation` / Section "混合修改文件 SHALL 由用户决定"
  - Contract: `branch-isolation` / Section "隔离元数据 SHALL 分离导航与证据基线"
  - Contract: `branch-isolation` / Section "未提交路径 SHALL 补充到证据 scope"
  - Contract: `branch-isolation` / Section "Apply SHALL 将 cleanup 交给 Archive"
  - Contract: `branch-isolation` / Section "路径处理 SHALL 跨平台"
  - Contract: `references-home` / Section "Business Logic"
  - Contract: `references-home` / Section "Key Acceptance Cases"
  - Verify: 核心 Apply 不再路由隔离方法，不再写入含 baseCommit 的隔离元数据，worktree 转移不再做字节与临时检出核验；在仓库外的临时仓库按 branch 与 worktree 各真实走一遍：准备通过后选择实现 checkout，worktree 基线早于转移提交，累计改动清单包含转移与后续实现，归档后按 no-ff 合并并按配置清理；`.apply-isolation.json`、`isolation-current-branch.md`、`git-handoff.md`、`commit-*.md` 与 `optimizationBaselineCommit` 不再被写入或引用；证据存放在仓库外。

- [x] G7: 阶段与角色指导改用 hook 读取指令、基线、workspace 命令与 commitGuide
  - Contract: `apply-workflow` / Section "记录 Change 基线"
  - Contract: `apply-workflow` / Section "提交说明按用户指导"
  - Contract: `apply-workflow` / Section "Worktree 隔离保留绑定记录"
  - Contract: `task-decomposition` / Section "Apply Phase 0 SHALL 依据 task-level TDD 处理 pending task"
  - Contract: `review` / Section "结论绑定被评估状态"
  - Contract: `reviewer` / Section "独立取得 Review 证据"
  - Contract: `reviewer-protocol` / Section "Reviewer 输入合约"
  - Contract: `optimizer-protocol` / Section "Optimizer scope 从改动路径导航"
  - Contract: `optimizer-protocol` / Section "Optimizer 输入合约"
  - Contract: `optimizer-protocol` / Section "Optimizer scope 导航 SHALL 使用不可变证据基线"
  - Contract: `internal-agents` / Section "独立读取判断依据"
  - Contract: `archive-role` / Section "通过 CLI 编排 Closure"
  - Contract: `archive-role` / Section "限定 Closure 制品处理范围"
  - Contract: `skill-generation` / Section "Business Logic"
  - Contract: `skill-generation` / Section "Key Acceptance Cases"
  - Contract: `skill-generation` / Section "阶段指导渐进开放"
  - Contract: `agent-prompt-guidance` / Section "从契约出发的行为检查"
  - Contract: `propose` / Section "Apply 中的定点修订"
  - Verify: Optimizer 不再从 `.apply-isolation.json` 读取基线或以 `git status` 自行并集导航，Apply 不再执行 worktree 转移；措辞按 design D10 引用的 `wording-*` 条目落实，由主 Agent 与 Reviewer 阅读生成工作面一次性评估；Reviewer 检出资格脚本、`reviewer-kind-check` 片段及其执行提示词代码的测试已删除；受影响测试中的措辞断言已删除；每个交付 reference 仍被引用且引用路径都存在。

- [x] G8: 模型与项目定义纳入 Extensions，本仓库配置启用新结构
  - Contract: `realization` / Section "Extensions 注入阶段知识"
  - Contract: `collaboration-structure` / Section "协作结构维度组织"
  - Verify: `AGENTS.md` 的 Definition Hierarchy 与 Realization 段落含 Extensions；本仓库 `.xirang/config.yaml` 为 configVersion 3，反思规则位于 `hooks["apply.after"]` 并采用 design D10 措辞，`git.commitGuide` 指向 `~/.codex/skills/git-commit-reasons/SKILL.md`；`xirang update --force` 后所有登记的显式读取入口都有指令。

## Required Corrections

- [x] [artifact_fix] 明确所有登记点可随时预览，自动交付仍遵循各点约定。
- [x] [code_fix] 迁移保留说明、无关字段布局及退役提交配置；无法安全迁移时保留原文件。
- [x] [code_fix] 使启用扩展的配置命名空间可检查、可投影，安装回执和生成配置准确说明配置入口。
- [x] [code_fix] 由登记位置生成读取指令并说明阶段与可选委派的先后关系，在恢复和自查入口核对基线与改动范围。
- [x] [code_fix] 在非 Git 交付创建锁前拒绝，扩展检查和成功状态转换按约定输出。
- [x] [code_fix] 迁移依据有效 YAML 值验证目标，保留继承的扩展选择并处理受影响标量键的注释。
- [x] [code_fix] 按查询范围读取扩展声明，详细检查报告扩展配置来源和作用范围，退役字段保持忽略。
