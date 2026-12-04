## Why

原 TODO 担心一个包含多个可拆分部分的 Mega Change 难以逐部分完成并审查。Key path 提出后，一个 Change 可承载多项改进并按 key-path 保证区分主次，配合已有的提前部分审查，这一需求已基本覆盖；剩下的问题是提前部分审查不写入 Quality，长时间 Apply 发生上下文压缩后其发现会丢失，`Recurs:` 也无法引用。同时 Seal 门禁要求每类 reviewKind 的最新意见均为 PASS，直接把提前审查写入 Quality 会让已被后续 full-change 覆盖的早期 FAIL 阻塞 Seal。

## What Changes

- `change` 的定义改为：作为一个整体交付或放弃的项目演进单元，以一项或多项由 key-path 保证承载的改进为目的。
- 提前部分审查只在一组已完成目标建立或影响 key-path 保证时发起；以 `incremental` 委派并写入 Quality，退役 `partial` reviewKind 协议 token。
- Seal 门禁简化：最新 full-change 为 PASS，且写入顺序中最新一条 Review（不含 clarification）为 PASS；保留 Opt 后补审关联。取消“每类最新 Review 均须 PASS”。进入 Opt 的门禁不变。
- Apply 实现取舍与 Optimizer 优化原则写入高内聚、低耦合：各部分自身内聚，部分间依赖经显式、最小的共享机制，不强求相互依赖的部分彼此独立。
- Propose 不再在 `design.md` Risks 中为跨机制保证建议提前审查目标；建议改随 Decisions 中点名的 key-path 保证给出。
- 从框架 common 删除 “Keep each complete rule in its single skill or reference…” 这条 Xirang 自身的提示词编写规则，移入本项目 `.xirang/config.yaml` 的 `context`，并限定在同一提示词系统内。
- 不新增 Mega Change 专门机制，不在 Apply 中途引入 Opt；收尾时上下文大是 Mega Change 的代价，用户可自行拆分 Change。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `review`: 提前部分审查以 incremental 委派与记录且只针对 key-path 保证；较早的 incremental FAIL 由其后的 full-change PASS 覆盖。
- `reviewer`: 不再接受 `partial`；对 Apply 中途提前部分审查的 incremental 接受固定提交的独立检出。
- `reviewer-protocol`: 输入合约、角色起始说明与 6 步协议改用 incremental 表达提前部分审查。
- `apply-quality-integration`: 提前部分审查触发条件改为 key-path 保证，意见写入 Quality；相应异常与验收案例更新。
- `apply-workflow`: 提前部分审查写入 Quality，仍不切换阶段、不替代 Change-level Review。
- `skill-generation`: common 定义每项改进都由关键路径保证承载。
- `quality-orchestration`: incremental 委派对象包括提前部分审查所选的已完成目标。
- `apply`: 设计未点名时仍须识别每项改进的关键路径保证；实现取舍写明各部分内聚、部分间依赖经显式最小共享机制。
- `optimizer-protocol`: 优化原则写明评估部分内聚与部分间耦合。
- `propose`: Risks 不再建议提前审查目标。
- `design-document`: Decisions 点名 key-path 保证时可建议提前部分审查的目标。
- `quality`: 收口条件改为最新 full-change 与最新 Review 均为 PASS。
- `quality-cli-gate`: Seal 与 Status 门禁改为最新 full-change PASS 且最新 Review PASS。

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `change`: 定义改为作为整体交付或放弃、由 key-path 保证承载改进的演进单元。
- `reviewer`: 定义去掉 partial 委托。

#### Removed Elements

None

#### Architecture Relations

None

## Impact

- `src/core/quality/engine.ts`：Seal 与 Status 门禁判定。
- 生成源 `guidance/`：common、`apply-change`、`references/apply/partial-review.md`、`references/apply/implementation.md`、`references/quality/review.md`、`references/propose/drafting.md`、`references/artifacts/design.md`、`agents/reviewer.md`、`agents/optimizer.md`；重新生成受管工作面。
- `.xirang/config.yaml` 的 `context`。
- 相关测试：Quality engine 门禁、Reviewer 与 Apply 模板中的 `partial` 协议 token 断言、提前审查输入快照辅助。
