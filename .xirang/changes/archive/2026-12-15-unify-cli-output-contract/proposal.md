## Why

一次成功校验可能没有任何可解析的输出，带警告的查询又要分别解析两个流。Agent 为补足信息而固定请求 JSON，仍难从诊断判断应自行修复、请用户裁决还是保留已授权的跳过。

## What Changes

- **BREAKING**：统一一次性 CLI 命令的 JSON 结果和非交互行为；保留默认成功静默、必要输出和既有退出码语义。长驻的 `xirang view` 单独处理。
- 让默认输出足以支持工作流，诊断直接说明下一步；消除以正文长度判断 Section 拆分的噪声。由 Agent 结合承诺、证据与用户决定判断覆盖警告。
- 同步调整内置指导、程序消费方和命令说明；将下列 11 项具体能力归整为业务规格，保留其余业务行为。
- 校正规格中的旧命令、FQN、补全确认与 Build 后置校验约定，不增加兼容入口。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `cli`：一次性命令的双模式输出、非交互、操作结果及可行动诊断。
- `deterministic-operations`：查询、预览与记录的共同交付语义。
- `validation-commands`：批量计数、失败时的可用预览、覆盖提示与 Section 校验边界。
- `design-record-operations`：区分无数据写操作与显式读取、差异及漂移诊断。
- `quality-cli-gate`：保留分类退出码、必要凭据与定位信息。
- `workspace-commands`：路径集合与委派输入、输出的边界。
- `artifact-workflow-commands`：默认可读的制品状态和依赖。
- `status-command`：空查询与无效选择的区分。
- `list-command`：活动 Change 列表与质量记录状态。
- `change-archive`：非交互授权与实际封存回执。
- `project-tooling-configuration`：配置问题及工具引导的交付。
- `workspace-init-update`：非交互选择、确认与生效提示。
- `workspace-init`：安装时必要信息与失败保护。
- `workspace-update`：更新结果和警告。
- `project-config-management`：项目配置问题的裁决边界。
- `project-config-loading`：配置警告与错误的就地指引。
- `config-command`：查询、检查、写入和编辑的交互边界。
- `global-config`：损坏文件的回退与告警。
- `arch-outline`：层级投影的 JSON 格式。
- `show-command`：活动 Change 与审阅投影。
- `expected-command`：目标索引、选择读取与失败语义。
- `arch-search`：搜索结果与空匹配。
- `arch-query`：完整声明、契约格式和批量查询。
- `arch-impact`：有界影响分析和诊断。
- `arch-snapshot`：完整骨架的多格式交付。
- `arch-validate`：模型及目标校验。
- `arch-plan-remove`：区分依赖事实和执行问题。
- `candidate-commands`：Candidate 生命周期、摘要及详细比较。
- `completion-command`：脚本、安装与卸载的结果和诊断。
- `neovim`：选择、刷新与写回消费统一结果。
- `agent`：配置问题主动询问与授权内修复。
- `agent-workbench-projection`：工作面交付与 CLI 用法入口。
- `skill-generation`：阶段指导默认使用可读结果。
- `references-home`：集中维护 CLI 使用规则。
- `explore`：记录发现的默认读取。
- `propose`：记录选择与读取。
- `propose-workflow`：修订校验入口。
- `post-propose-validation`：以当前承诺判断警告与就绪。
- `snack-workflow`：按职责处理警告并复检。
- `apply-workflow`：实施基线和恢复查询。
- `archive-role`：交付前检查与回执消费。
- `branch-isolation`：转移集合与绑定核对。
- `semantic-model-build`：提升后的模型校验。
- `command-reference-consistency`：提升后验证的入口与警告处置。

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `show-command`：以 `capability-specification` 承载 Show Command 的完整 4+N 规格，概要区分两种呈现与诊断。
- `expected-command`：以 `capability-specification` 承载 Expected Command 的完整 4+N 规格。
- `arch-search`：以 `capability-specification` 承载 Arch Search 的完整 4+N 规格，概要按实际检索字段界定范围。
- `arch-query`：以 `capability-specification` 承载 Arch Query 的完整 4+N 规格。
- `arch-impact`：以 `capability-specification` 承载 Arch Impact 的完整 4+N 规格。
- `arch-snapshot`：以 `capability-specification` 承载 Arch Snapshot 的完整 4+N 规格。
- `arch-validate`：以 `capability-specification` 承载 Arch Validate 的完整 4+N 规格，概要按活动 Change 指定目标。
- `arch-plan-remove`：以 `capability-specification` 承载 Arch Plan Remove 的完整 4+N 规格。
- `candidate-commands`：以 `capability-specification` 承载 Candidate Commands 的完整 4+N 规格。
- `completion-command`：以 `capability-specification` 承载 Completion Command 的完整 4+N 规格。
- `neovim`：以 `capability-specification` 承载 Neovim 的完整 4+N 规格。

#### Removed Elements

None

#### Architecture Relations

None

## Impact

影响命令分派、命令及共享读取路径、终端呈现、Agent 指导源及其生成面、Neovim、仓库脚本、文档和现有测试。外部程序需同步适配。复用现有 Kind，不改变身份、父子关系、关系、视图、持久数据格式或授权边界；不引入运行时依赖。
