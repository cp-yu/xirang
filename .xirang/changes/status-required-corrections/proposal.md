## Why

目标全勾选并不代表修正已经落实，分支上的 PASS 也不能说明集成结果已通过审查。任务、意见与实际提交之间缺少可核实的对应关系，旧格式的静默处理还可能掩盖原有意图。

## What Changes

- **BREAKING**：目标与修正统一编号、处置与细化，分别展示进度；送审检查约束实际受审快照，支持合入前的提前部分审查。CLI 限定原始意见只能写入基线记录的实施工作树与分支。
- **BREAKING**：委派传递结构化上下文，独立意见逐条保留；以 Git 提交与范围代替 Quality 业务修订号。主 Agent 对覆盖、修正和最终交付判断负责。
- **BREAKING**：按现行格式读取制品和配置，不自动迁移。CLI 提供可信诊断和按需获取模板的方式，运行时 Agent 根据上下文修复。损坏 Record 经受控替换修复。
- 在本次 Apply 检验独立工作树并行实施与集成，不引入通用并行工作流。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `project.root`: 设计、实现和验证中 CLI 与运行时 Agent 的分工
- `tasks-document`: 任务格式、跳过和按需细化
- `change-plan`: 形成目标与实施进度的分工
- `apply`: 送审责任和任务处置
- `task-decomposition`: 验证与进度恢复
- `validation-commands`: 校验两类任务与引用
- `status-command`: 双组进度查询
- `artifact-workflow-commands`: 制品依赖及进度接口
- `quality-aware-instructions`: 状态优先级与质量概况
- `list-command`: 活动 Change 的目标统计
- `change-closure`: 任务完成度无法判断时的交付授权
- `change-archive`: 区分合法跳过、待办和无效清单，交付前保留确认
- `workspace-commands`: 生成与核对 Review 和 Opt 上下文
- `review`: 固定受审提交与范围
- `reviewer`: 审查输入和有效意见
- `reviewer-protocol`: 独立复核与返回结构
- `apply-quality-integration`: 提前审查、独立记录和收齐意见
- `apply-role`: 送审和交付判断责任
- `apply-workflow`: 实施、进度、恢复与审查切换
- `quality-orchestration`: 委派、等待和逐条处置
- `agent-prompt-guidance`: 修正复审指导
- `quality-writeback`: 原子追加与留存边界
- `quality-cli-gate`: 提交关联、记录与必要条件
- `quality`: 分离机械门禁和完整审查判断
- `change-implementation`: 累计验证与收口条件
- `optimizer`: 优化入口和提交责任
- `optimizer-protocol`: Opt Context 与受托入口
- `optimizer-findings`: 真实交付关联
- `optimization`: 优化起点和独立检查
- `cli`: 可靠定位、模板获取、制品修复诊断与结果通道
- `agent`: 修复权限、证据判断和委派责任
- `deterministic-operations`: 受控修复与操作边界
- `design-record-operations`: 损坏记录的完整候选替换
- `confirmed-design-record`: 格式修复保留确认和基准
- `project-tooling-configuration`: 配置与工具维护职责
- `project-config-management`: 现行配置和保护边界
- `project-config-loading`: 有效值与不兼容输入
- `config-command`: 检查及失败指导
- `workspace-init-update`: 初始化与刷新边界
- `workspace-init`: 现行项目模板
- `workspace-update`: 保留已有配置与刷新工作面

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `status-command`: 采用 capability-specification，双组进度查询
- `artifact-workflow-commands`: 采用 capability-specification，制品依赖及进度接口
- `quality-aware-instructions`: 采用 capability-specification，状态优先级与质量概况
- `list-command`: 采用 capability-specification，活动 Change 的目标统计
- `workspace-commands`: 更新职责概要，生成与核对 Review 和 Opt 上下文
- `apply-workflow`: 更新职责概要，实施、进度、恢复与审查切换
- `quality-writeback`: 采用 capability-specification，原子追加与留存边界
- `quality-cli-gate`: 更新职责概要，提交关联、记录与必要条件
- `quality`: 更新职责概要，分离机械门禁和完整审查判断
- `design-record-operations`: 采用 capability-specification，损坏记录的完整候选替换
- `project-config-management`: 更新职责概要，现行配置和保护边界
- `project-config-loading`: 更新职责概要，有效值与不兼容输入
- `workspace-update`: 更新职责概要，保留已有配置与刷新工作面

#### Removed Elements

None

#### Architecture Relations

None

## Impact

涉及 CLI、生成的工作面及其使用者、任务与质量记录格式、配置读取与更新、Record 受控写入及相关验证。沿用既有 Kind、身份、层级和关系；不批量改写已有 Change、归档或用户配置。
