## Why

common 约 13.4k 字符，所有主阶段与 Reviewer、Optimizer 每次都完整读取，其中多数内容只在特定步骤或特定角色才需要；编码共享规则内联在多份制品中，同一会话重复读到；Apply、Reviewer、Optimizer 都要分别读 Delta 文件与当前 Contract 再自行合并目标；授权规则随功能与修复逐次补入，散落在十余份指导中。现在整理可以同时降低每次进入的读取量和授权判断的维护成本。

## What Changes

- common 拆为公共基础（A）与主 Agent 专属部分（B）：主 Agent 读取 A+B；生成时把 A 直接内联进 Reviewer、Optimizer 制品，二者不再加载 common。按步骤或按条件才需要的内容迁出为 reference：写制品的配置规则（`configuration/use.md`）、实验路由（`experiments/routing.md`）、编码共享规则（`implementation/coding.md`）、开放式保证边界判据（`quality/open-ended-reach.md`）。
- 授权与推进规则统一由 common B 的 `User authority and turn flow` 承担：Decisions（原决策分级）、Authorization（以原则判断需用户授权的动作及不构成授权的情形）与 Stage moves、Continuing and stopping（适用所有阶段）；各阶段与 reference 删除被覆盖的授权句，两张交接决策表改为句子。
- 新增一级只读命令 `xirang expected <change> [identities...] [--all] [--json]`：默认只输出 Change 改动索引；按 identity 输出期望状态内容，改动部分带标记，MODIFIED 以相对当前模型的 unified diff 呈现。Apply、Reviewer、Optimizer 改用它读取目标语义；**BREAKING**：`xirang status` 不再输出 `targetSource`。
- 生成指导中的 `xirang config project --select` 统一不带 `--json`。
- 用户进入某阶段（调用其 skill 或明确要求进入）即授权该阶段正常工作直到完成点；Agent 自行加载阶段 skill 不改变阶段。
- Review 前审查 checkout 必须干净；主 Agent 审查期间继续修改项目时，Reviewer 在 detached 检出中审查。
- `expected` 索引不输出计数，文本差异保留仅空白不同的改动；只读承诺限定为命令自身的行为。
- 不改变 Propose、Snack 的目标语义读取方式；不改变其他命令的 `--json` 使用。

## Source Impact

### Behavior Source

#### New Specs

- `expected-command`: `xirang expected` 的索引（不含计数）、按 identity 投影、`--all`、保留空白差异的 diff 呈现、无效 Change 与 identity 解析行为及只读范围

#### Modified Specs

- `skill-generation`: common 的 A/B 组成、迁出内容与触发、授权与推进规则的位置、配置查询格式、阶段指导渐进开放表
- `agent-workbench-projection`: common 内容分工、内部角色内联公共基础、共享片段组装（只以登记片段名分隔）
- `internal-subagent-generation`: Reviewer、Optimizer 制品内联公共基础而不加载 common
- `references-home`: 新增四份 reference 及交付数量、配置规则的承载位置
- `agent-prompt-guidance`: 保证检查与开放式判据改由共享 reference 交付，Optimizer 同样读取
- `status-command`: 移除首个 Change 的目标读源提示
- `artifact-workflow-commands`: status 不再指出目标语义读源
- `apply`: 先读 Plan 再经 `xirang expected` 读取目标语义；进入 Apply 即授权实现
- `intent-first-path`: 区分用户进入阶段的授权与阶段内仍须完成的准备、校验及确认
- `apply-workflow`: 归档指引以句子交付，不使用交接决策表
- `review`: 审查 checkout 干净、继续开发时使用 detached 检出、记录前复核
- `reviewer`: 审查 checkout 不干净时委派无效
- `reviewer-protocol`: 目标语义经 `xirang expected` 读取，以索引判断有无语义 Delta；checkout 不干净时报告委派错误
- `optimizer-protocol`: 目标语义经 `xirang expected` 读取
- `deterministic-operations`: 完整语义的显式读取入口包含 `expected`，与 validation 预览的分工
- `tool-invocation-references`: 交接规则来源不再是决策表，授权由 common 承担
- `project-config-loading`: context 查询格式与配置规则的交付位置
- `agent`: 以原则判断需授权动作，进入阶段即授权该阶段工作，已授权工作推进到范围终点；大输出规则的取得途径

### Architecture Source

#### Added Elements

- `expected-command`: 投影活动 Change 的 Expected Semantic Model 的只读命令

#### Modified Elements

- None

#### Removed Elements

- None

#### Architecture Relations

- None

## Impact

- 指导源：`guidance/skills/*.md`、`guidance/agents/reviewer.md`、`guidance/agents/optimizer.md`、`guidance/fragments.md`、`guidance/references/**`（新增 4 份）。
- 生成代码：`src/core/templates/guidance-templates.ts`、`src/core/templates/manifest/registry.ts`、reference 登记与同步。
- CLI：新增 `src/commands/expected.ts` 并在 `src/cli/index.ts` 注册；`src/commands/workflow/status.ts` 移除 `targetSource`；shell 补全的位置参数类型。
- 测试：`test/commands/`、`test/core/templates/` 相关用例。
