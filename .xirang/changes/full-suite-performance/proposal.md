## Why

根套件把大量时间花在重复启动进程、建库和逐工具处理共享文件上，而一些通过的检查根本没有到达目标分支。单纯增加并发会放大内存与文件系统竞争，也不能解决职责变化后旧测试继续累积的问题。

## What Changes

- 让贡献者按功能验证改动，全量验证按资源分档，使用当前源码的产物；通用写回留在默认套件，Neovim 适配器单独选择。以相同条件下的全量相对提速和有效覆盖共同验收。
- 按实际失效方式重组重型回归保护，保留必要的进程、真实存储、竞争与恢复证据。框架以完整语义为实现目标，按机制选择证据，并随职责变化维护已有测试。
- **BREAKING**：启用列表中的重复扩展身份成为错误。原先依赖同名拼接或重复加载的项目须消除重复引用，或为不同扩展使用不同名称及配置根。
- 安装和更新按项目批量交付共享指导，普通更新只修复缺失或漂移的工具文件，保留独立同步、用户内容保护和失败恢复。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `delivery-validation`：根套件选择、构建、并发、成功条件与交付配置一致性，调和已退役的 identity audit。
- `semantic-model`：本层语义完整性与推导界限。
- `element-contract`：适用条件、保证和重要例外。
- `acceptance-case`：案例的约束力及其与测试的关系。
- `authoring-conventions`：验收案例的写作目的。
- `skill-generation`：公共完整性定义、导航和阶段读取入口。
- `references-home`：共享测试质量指导的内容与触发。
- `agent-prompt-guidance`：按失效方式取证和维护受影响的测试。
- `task-decomposition`：Apply 的实现调查与验证选择。
- `tdd-checkpoints`：检查测试有效性与独立价值。
- `extension-mechanism`：有序发现与启用身份唯一性。
- `project-config-loading`：扩展字段的唯一归属。
- `config-command`：按需投影与冲突诊断。
- `workspace-init-update`：项目批次的交付和失败边界。
- `workspace-init`：安装前置检查与交付受阻。
- `workspace-update`：实际漂移、强制刷新及恢复收敛。
- `agent-workbench-projection`：项目共享与工具专属同步分工。
- `internal-subagent-generation`：用户模型值的保留和中断恢复。

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `delivery-validation`：保留 `realization-process` 下的仓库交付职责，改用 `capability-specification`，涵盖根套件执行。
- `acceptance-case`：以判定规范结果界定案例，不以自动化测试形式界定。

#### Removed Elements

None

#### Architecture Relations

None

## Impact

影响根测试脚本、Vitest 与测试构建准备、相关使用说明和显式选测入口，扩展声明、hooks 与配置消费者，工作面安装同步、指导源及正常生成面。Record、Quality、归档、View 和写回仅调整验证，不改变产品协议。排除 `validate --json` 改造、Playwright 与 vendored LikeC4 性能调优、Nix 构建改动及已交付的层级深度与 `reach` 变更。
