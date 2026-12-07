## Why

最近两次 Apply（`setup-without-model`、pinpane `dev-testing`）各用了 27 小时以上，Review 分别失败 27 次和 31 次。主要原因有三：Reviewer 按“列举每个入口、输入形式、状态”的方式审查，追出大量需要人为篡改或刻意构造才出现的反例；向用户提问时缺少用户没看到的上下文，用户需要反复追问；“required tests”没有定义，Agent 每次修正都跑全量测试。

## What Changes

- 新增“保证边界”（reach）：config 的 `reach` 字段指向一份可整份替换的指导文件，框架提供默认文件 `.xirang/references/quality/reach.md`。Contract 与 design 写明的覆盖与排除优先，策略文件只补充未写明的部分；Reviewer 与 Apply 不主动搜索边界外的情况，顺带发现的至多报告 WARNING。Explore、Propose 在边界内讨论和写明保证。
- CLI：`xirang config project --read <decomposition|reach>` 输出来源路径与文件全文，文件不可用时非零退出并要求 Agent 告知用户。**BREAKING**：`decomposition` 不再接受裸名称（如 `c4` 不再映射到 `.xirang/references/c4.md`），只接受绝对路径或项目根相对路径。
- `stageRules` 新增 `reviewer`、`optimizer`、`experimenter` 三个内部角色键，由各角色自行读取。
- 提问上下文：common 的用户裁决规则要求给出用户未见过的工具、子代理与 Review 结果，并省略已告知且未变化的内容；从 Review 提出的问题说明关键路径状态与问题类别。
- 删除收敛检查（连续两轮阻断都在关键路径外即停下交用户三选一）。
- 每次 Review 前的“所需测试”定义为覆盖被审改动及其影响范围的测试，无法界定时才跑全量。
- Propose 收尾自查确认 design.md 写明关键路径保证。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `agent-prompt-guidance`: 共享保证检查改为按保证边界选择情况，不搜索边界外情况；修正审查 reference 不再含收敛检查。
- `reviewer-protocol`: 边界外情况不作为阻塞问题，至多 WARNING；术语改为保证边界。
- `reviewer`: 开放式保证边界的范围问题措辞。
- `recovery-protocol`: 反复失守时在保证边界内重列情况清单。
- `apply`: Review 问题交用户时说明关键路径状态与问题类别；删除收敛检查。
- `apply-quality-integration`: 删除收敛检查的异常处理与验收案例。
- `apply-role`: 删除收敛检查。
- `agent`: 用户裁决提问给出用户未见的上下文；删除收敛检查。
- `quality`: 删除收敛检查。
- `quality-orchestration`: 删除收敛检查 Section；定义每次 Review 前的所需测试。
- `skill-generation`: common 用户裁决的提问上下文；decomposition 通过 `--read` 读取；stageRules 内部角色键。
- `design-exploration`: 在保证边界内暴露异常、竞争与时序决策点。
- `propose`: 对新增或修改的保证按保证边界写明覆盖与排除，偏离须有已确认设计依据。
- `post-propose-validation`: 机制自查限于保证边界；复核 design.md 写明关键路径保证。
- `design-document`: Intent-first Path 形成的 Change 必须写明关键路径保证。
- `project-config-loading`: reach 字段、指导文件路径形式（去掉裸名称）、stageRules 内部角色键。
- `config-command`: `--read`、reach 查询与检查、stageRules 内部角色键。
- `project-config-management`: stageRules 内部角色键与 reach 的配置职责。
- `project-tooling-configuration`: 内部角色工作面读取自身 stageRules。
- `agent-workbench-projection`: 内部角色制品查询自身 stageRules；保留显式 reach 值。
- `internal-agents`: 内部角色各自读取自身 stageRules。
- `references-home`: 交付默认保证边界指导；修正审查 reference 不含收敛检查。

### Architecture Source

#### Added Elements

None

#### Modified Elements

None

#### Removed Elements

None

#### Architecture Relations

None

## Impact

- 代码：`src/core/project-config.ts`（字段解析与路径形式）、`src/core/config-fields.ts`（字段说明与 stageRules 键）、`src/commands/config.ts`（`--read`）、生成清单与 reference 交付。
- 指导源：`guidance/fragments.md`、`guidance/skills/{common,explore,propose}.md`、`guidance/references/{quality,propose,apply}/*`、`guidance/agents/{reviewer,optimizer,experimenter}.md`，新增 `guidance/references/quality/reach.md`。
- 测试：config 相关单元测试；decomposition 裸名称相关测试需修改或删除。
- 用户：使用 decomposition 裸名称的项目需改为路径。
