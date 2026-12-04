## Context

- 提前部分审查由 `apply-review-convergence` 引入：意见只作提示，不写入 Quality，委派与返回使用独立的 `partial` reviewKind。当时不写入的理由是 Seal 要求“每类 reviewKind 的最新意见均为 PASS”，早期 FAIL 会扭曲门禁。
- 现行实现：`src/core/quality/engine.ts` 的 `recordQualitySeal` 与 `readQualityRecordStatus` 用 `latestReviewsByKind` 检查每类最新意见；`recordQualityOpt` 只检查最新 full-change 为 PASS。
- 提前审查派发前，`references/apply/partial-review.md` 比较实现 checkout 与独立检出中经 CLI 读取的正式意见历史，不一致即延后。
- 设计记录：`mega-change-quality.md`（已绑定本 Change）。

## Goals / Non-Goals

**Goals:**
- 提前部分审查只服务于 key-path 保证，意见写入 Quality，可被恢复与 `Recurs:` 引用。
- 简化 Seal 门禁，使早期 incremental FAIL 由其后的 full-change PASS 覆盖。
- 在 Apply 与 Optimizer 中写明高内聚、低耦合。
- `change` 定义表达交付单元与 key path；Xirang 自身的提示词编写规则移出框架 common。

**Non-Goals:**
- 不为 Mega Change 新增专门机制，不缓解其收尾时的上下文成本；用户可自行拆分 Change。
- 不在 Apply 中途引入 Opt；Opt 仍只在 full-change PASS 后进行，Opt 起点与 Optimizer 进场校验不变。
- 不同步修改根目录 `AGENTS.md` 中的项目定义。
- 不新增 reviewKind、不改变 Quality JSON schemaVersion。

## Decisions

### D1 `change` 定义

Declaration 的 definition 使用用户确认原文。每项改进均由关键路径保证承载；设计未点名时 Apply 也要识别，不能按零项处理。这不使提前部分审查成为必需。原定义末尾“不包含应用后的稳定 Semantic Model 或负责落实变更的 Realization 过程”随之移除。由此推出的拆分判据（是否必须共同交付/共同放弃，而非能否独立实现）只作为理由，不写成 Contract 义务。

### D2 提前部分审查：key path 触发、以 incremental 记录

- 触发条件三项同时成立：一组已完成并提交的目标建立或影响 key-path 保证（design.md Decisions 点名者，否则按 common 的 Key path 定义）；该组行为不依赖其余目标即可验证；仍有大量目标未完成，尤其将复用同一机制的目标。只剩最后一部分工作时直接 full-change。仅属风险高、但不在 key path 上的保证不单独触发。
- 委派与返回都使用 `incremental`；委派指明所选目标并标明为 Apply 中途的提前部分审查，不传保证清单。Reviewer 仅对这类 incremental 接受固定在本 Change 分支某一提交上的独立检出（HEAD 为 `baseCommit` 后代且为 `branchName` 祖先）。
- 主 Agent 以 `xirang quality review` 记录有效意见于实际受审提交；QUESTION 与 FAIL 照常处理。
- 概念名“提前部分审查”与 reference 文件 `apply/partial-review.md` 保留：partial 描述的是“审查部分目标”，退役的只是 reviewKind 协议 token。
- 已否决：新增 `partial` reviewKind 并在门禁中排除（多一个 kind 与额外排除规则）；委派用 `partial`、记录用 `incremental`（同一审查两个 kind）。

### D3 门禁

| 门禁 | 条件 |
|---|---|
| 进入 Opt | 最新 full-change 为 PASS（不变） |
| Seal | 最新 full-change 为 PASS；写入顺序中最新一条 Review（不含 clarification）为 PASS；Opt 后补审关联不变 |
| Status needs_review | 与 Seal 的 Review 条件一致 |

- 取消“每类最新 Review 均须 PASS”。该规则只放宽一种情形：较早的 incremental FAIL 之后又有 full-change PASS。full-change 审查完整累计 Change，覆盖该 incremental 的对象。
- full-change PASS 之后的 incremental FAIL（Opt 后补审、基线缺陷修复审查）在其后出现 PASS 前仍阻塞 Seal。
- Seal 不要求最近一条为 full-change：Opt 要求保持目标语义与行为不变，主 Agent 按累计影响选择 full-change 或 incremental。强制 full-change 会让每次保留的 Opt 改动或缺陷修复重跑最昂贵的审查，并可能诱发跳过 Opt。
- 已否决：Opt 也改为“最近一条 Review 为 full-change PASS”——会在两批 Opt 之间的提前 incremental 之后拒绝后续 Opt 交付。

### D4 记录与派发的衔接

- 记录提前审查意见会修改 Git 跟踪的 `.quality.json`。下一次提前审查的受审提交须包含该更新，否则派发前的历史比对不一致，按现有规则延后。
- full-change 已派发后才返回的提前审查意见不记录：其提交已由 full-change 覆盖；若误记，CLI 按写入顺序把它视为最新意见，FAIL 会保守地阻塞 Seal。

### D5 高内聚、低耦合

- Apply 与 Optimizer 各自完整写入，主体措辞已在 Explore 确认（Apply 可按实现调整措辞，不改变行为意图）：
  - `guidance/references/apply/implementation.md` 实现取舍一句改为：“Choose abstractions and code organization that make responsibilities and control flow clear and changes easier to localize: keep each part cohesive, and route dependencies between parts of the Change through explicit, minimal shared mechanisms rather than scattered edits to the same code.”
  - `guidance/agents/optimizer.md` 在 “Useful extraction, consolidation or deletion may clarify responsibilities, control flow and change locality.” 之后插入：“Assess cohesion within each part of the Change and coupling between parts: duplicated implementations or scattered edits to the same code across parts may indicate a missing shared mechanism. Route necessary dependencies between parts through explicit, minimal shared mechanisms; do not force dependent parts apart.” 不改该文件的巡检维度清单。
- 边界：不强求相互依赖的部分彼此独立；跨部分重复实现或零散修改同一代码是缺少共享机制的信号，仍须有收益证据才修改。

### D6 common 的单处规则

- 从 `guidance/skills/common.md` 删除 “Keep each complete rule in its single skill or reference; consumers retain only triggers and necessary short reminders.”。
- 在 `.xirang/config.yaml` 的 `context` 中写入：编写或修改 Xirang 生成提示词时，同一提示词系统内每条完整规则只在负责的 skill 或 reference 中维护，其他入口保留触发与必要提醒；主 Agent 的 skills 与 references 为一个系统，Reviewer、Optimizer、Experimenter 的制品各为独立系统，可完整包含其角色所需规则。
- 模型 `skill-generation` 的“完整规则仅在负责的 common/reference 维护”只约束主 Agent 入口，与此一致，该规则不修改。

### 关键路径保证

1. Seal/Status 门禁：较早的 incremental FAIL 后跟 full-change PASS 时可 Seal；full-change PASS 之后的 incremental FAIL 阻塞 Seal；Opt 门禁在中间穿插 incremental 时仍接受交付。验证：Quality engine 持久测试，经 CLI 入口。
2. 提前部分审查以 incremental 写入后，下一次提前审查仍可派发：受审提交包含更新后的 `.quality.json` 时历史比对一致。验证：现有派发脚本测试夹具。
3. Reviewer 只对提前部分审查的 incremental 接受独立检出，其余 incremental 仍要求隔离元数据记录的 checkout。验证：Reviewer 检出准入测试。

4. 所有改进均有关键路径保证，未点名时由 Apply 识别；提前审查仍可选。核对 common 和 Apply 生成入口。
5. Apply 与 Optimizer 的投影都传达部分内聚、必要依赖显式且最小；单处维护规则限于本项目同一提示词系统。核对两个角色的生成内容及项目有效配置。

## Risks / Trade-offs

- [同类 incremental 的无关 PASS 可清除 CLI 层的 FAIL：CLI 不记录审查对象，一次 incremental FAIL 后若只对另一批改动取得 incremental PASS，Seal 门禁会放行] → 现行“每类最新”规则同样存在此情形，本 Change 不放宽它；`review` 要求主 Agent 以覆盖该失败对象的 Review 解决 FAIL。
- [提前审查意见记录跨越 Quality CLI 写入、Git 提交与派发历史比对三种机制：主 Agent 未把 `.quality.json` 提交进下一组受审提交时，之后的提前审查都会被延后，key-path 保证的早期发现失效，但不影响正确性] → D4 写入 `partial-review.md` 与 `apply-quality-integration`，作为验收案例。
- [Seal 门禁放宽后，早期 FAIL 的发现可能未被修正就被 full-change PASS 覆盖] → full-change 审查完整累计 Change，未修正的同一缺陷会再次被报出；提前审查发现仍须在实施循环内修正。

## Test Maintenance

- 退役绑定 `partial` reviewKind 与 “Never record a partial opinion in Quality.” 的精确文本断言（reviewer 输入准入、Reviewer 输出 schema 的 partial 对应项、apply 模板）；按项目规则，只为协议 token（`incremental` 的独立检出准入条件）、fail-closed 门禁与明确退役的 token 保留精确文本测试。
- 保留并改写提前审查派发与输入快照测试，使其覆盖记录意见后的历史比对。
- Quality engine 新增门禁案例，删除依赖“每类最新 Review 均 PASS”的断言。
- 重新生成受管工作面后，生成面与源模板一致。
