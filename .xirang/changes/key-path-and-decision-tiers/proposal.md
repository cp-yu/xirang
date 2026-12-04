## Why

pinpane OPPO 自动登录会话（约 14 小时、7 次上下文压缩、12 次 Reviewer 派发）暴露出框架指导的系统性低效：主功能未在真实环境闭环就进入边界加固；Reviewer 以自造夹具不断制造时点反例，每次修正都重跑完整 full-change Review；“可测而无测试即 CRITICAL”推动为形式而写测试；Explore 把可推导的默认值与可实验得出的事实反复交给用户；跨阶段推进时把模糊的继续视为越阶段授权。最终用户手测自动登录仍然失败。

## What Changes

- 引入关键路径（key path）：承载 Change 所做改进的保证；Propose 在 design.md 中写明，Apply 先在用户实际入口取得其证据再加固其他情况和进入 change-level Review，Reviewer 先判关键路径。
- 证据原则取代形式化 TDD：每个情况需要可信证据，测试只是证据形式之一；缺证据为 CRITICAL，仅缺持久测试至多 WARNING；早先 commit 的证据仅在其后 diff 未触及其覆盖路径时沿用。
- 修正审查：full-change Review 失败后，续用原 Reviewer 做 incremental 复审修正，通过后由新 Reviewer 做 full-change；Reviewer 不再描述为 clean-context。
- **BREAKING**：reviewKind `supplemental` 并入 `incremental`；CLI 不再接受写入 `supplemental`，不兼容含 `supplemental` 的旧记录。
- open-ended coverage 改为按性质定义；连续两轮失败 Review 的阻塞发现全部不在关键路径上时停止修正并交用户裁决。
- 外部系统共享 reference：设计前实测摸底与采集真实样本、夹具只验证项目控制的判断且来自真实样本、关键路径依赖外部系统时须有真实环境证据。
- Apply 中途设计变更先呈现摘要并等待确认。
- common 承载关键路径定义、三类决策分级（用户裁决 / 可推导默认值 / 事实）、阶段计划确认与阶段转变告知、大输出写文件；Propose 原有的决策缺口通用规则迁入 common；Experimenter 委托按实验性质区分。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `review`、`reviewer`、`reviewer-protocol`、`reviewer-cleanliness`、`internal-agents`：Reviewer 独立性表述、incremental 合并后的审查对象、修正审查续用、证据判定与关键路径优先、不执行有副作用的真实操作。
- `quality`、`quality-cli-gate`、`quality-orchestration`、`optimization-execution`、`apply-quality-integration`：修正审查顺序、reviewKind 合并、收敛检查。
- `agent`、`agent-prompt-guidance`：主 Agent 的审查委派、证据与开放覆盖判定、修正审查 reference、决策分级与阶段计划。
- `tdd-checkpoints`、`optimizer`、`optimizer-protocol`、`optimization`、`subagent-self-read`：证据原则取代测试先行。
- `apply`、`apply-role`、`apply-workflow`、`change-implementation`、`design-document`、`references-home`：关键路径证据先行、设计变更先确认、外部系统与修正审查 reference、证据与测试质量指导。
- `explore`、`explore-role`、`design-exploration`、`explore-brainstorming`、`propose`、`propose-workflow`、`skill-generation`、`experimenter`、`agent-workbench-projection`、`design-record`、`confirmed-design-record`：决策分级、复用已表达偏好、推导及时呈现、阶段计划与阶段转变告知、Experimenter 委托条件、大输出写文件。

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `review`：Definition 不再以 clean-context 描述 Reviewer，改为独立于实现过程与主 Agent 结论。
- `reviewer`：Definition 不再以 clean-context 描述，保持独立于实现会话结论与主 Agent 判断。
- `tdd-checkpoints`：Definition 改为约束所选测试的写法，是否需要持久测试由证据与测试质量指导决定。
- `apply-workflow`：Definition 以任务级行为证据与独立 Review 入口取代 task-level TDD 与 clean-context 验证入口。

#### Removed Elements

None

#### Architecture Relations

None

## Impact

- 指导源：`guidance/fragments.md`、`guidance/skills/{common,explore,propose}.md`、`guidance/agents/{reviewer,optimizer,experimenter}.md`、`guidance/references/testing/test-quality.md`、`guidance/references/apply/{implementation,design-revision}.md`、`guidance/references/quality/{review,review-findings,cli,seal,optimization}.md`、`guidance/references/apply/output.md`、`guidance/references/artifacts/design.md`；新增 `guidance/references/quality/correction-review.md`、`guidance/references/implementation/external-systems.md`。
- CLI：`src/core/quality/` reviewKind schema、诊断与 Seal 判定。
- 生成与投影：reference 交付清单、common 依赖、本仓库 Pi 投影与 `.xirang/references/`。
- 文档：`AGENTS.md`、`xirang-definition.md` 项目定义中的 Review、Reviewer、Optimization、Optimizer 段落。
- 测试：quality CLI 测试；与改动措辞耦合的模板文本断言。
