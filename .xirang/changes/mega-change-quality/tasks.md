## Goals

- [x] G1: Seal 与 Status 门禁改为最新 full-change PASS 且写入顺序中最新一条 Review 为 PASS
  - Contract: `quality-cli-gate` / Section "Business Logic"
  - Contract: `quality-cli-gate` / Section "Key Acceptance Cases"
  - Contract: `quality` / Section "收口后确认可进入 Change Closure"
  - Contract: `review` / Section "修改后重新 Review"
  - Verify: 经 CLI 入口验证；进入 Opt 的门禁、Opt 起点承接、同类 FAIL 后 PASS 须换 commit 的写入规则、clarification 与 Opt 后补审关联保持不变。

- [x] G2: 提前部分审查只针对关键路径保证，以 incremental 委派并写入 Quality，退役 `partial` reviewKind
  - Contract: `apply-quality-integration` / Section "Business Logic"
  - Contract: `apply-quality-integration` / Section "Edge Cases and Exception Handling"
  - Contract: `apply-quality-integration` / Section "Key Acceptance Cases"
  - Contract: `apply-workflow` / Section "Apply 完成全部 Tasks 后统一进入 Change 级 Review"
  - Contract: `review` / Section "在每次 Apply 修改后执行"
  - Contract: `review` / Section "评估目标实现质量"
  - Contract: `review` / Section "结论绑定被评估状态"
  - Contract: `reviewer` / Section "独立取得 Review 证据"
  - Contract: `reviewer` / Section "交付结构化 Review 结论"
  - Contract: `reviewer-protocol` / Section "Reviewer 角色与硬约束"
  - Contract: `quality-orchestration` / Section "显式 subagent delegation 指令"
  - Contract: `reviewer-protocol` / Section "Reviewer 输入合约"
  - Contract: `reviewer-protocol` / Section "6 步验证协议"
  - Contract: `propose` / Section "标识跨机制的高风险保证"
  - Contract: `design-document` / Section "Decisions 写明关键路径保证"
  - Verify: 生成工作面不再接受或输出 `partial` reviewKind，也不再声明提前审查意见不写入 Quality；独立检出只对提前部分审查的 incremental 放行；记录意见并把 Quality JSON 提交进下一组受审提交后，派发前历史比对仍一致；概念名与 `apply/partial-review.md` 路径保持不变。

- [x] G3: Apply 实现取舍与 Optimizer 优化原则写明部分内聚、部分间依赖经显式最小共享机制
  - Contract: `apply` / Section "实现取舍与维护质量"
  - Contract: `optimizer-protocol` / Section "优化原则与禁止项"
  - Verify: 采用 design D5 的已确认措辞，仅改写 Apply 实现取舍一句并在 Optimizer 选择改动标准处插入一段；两处其余内容不变。

- [x] G4: 从框架 common 移除 Xirang 自身的单处规则，写入本项目配置 context
  - Contract: `agent-workbench-projection` / Section "Business Logic"
  - Verify: 生成的 common 不再含 “Keep each complete rule in its single skill or reference” 一句，其余加载复用内容不变；`.xirang/config.yaml` 的 `context` 含 design D6 的限定于同一提示词系统的规则，经 `xirang config project --select context` 可读到。

- [x] G5: 每项改进都有关键路径保证，设计未点名时 Apply 仍识别保证
  - Contract: `skill-generation` / Section "Business Logic"
  - Contract: `apply` / Section "关键路径证据先行"
  - Verify: common 不允许有改进而无关键路径保证；Apply 的识别责任不改变提前部分审查的可选条件。

## Required Corrections

- [x] [code_fix] 受审提交缺少已记录的提前意见时不得派发，即使两个工作区都含有相同未提交意见。
- [x] [code_fix] 派发测试按实际 CLI 参数与返回结果验证历史，不依赖等义选项的顺序。
- [x] [artifact_fix] 协调者的 incremental 对象包含提前部分审查所选目标，与 Reviewer 协议一致。
- [x] [code_fix] Reviewer Role 的第二段投影使用角色协议中确认的字面指令。
- [x] [code_fix] 提前审查在实施循环内复用完整 Reviewer 委派指令，不进入 Change-level Review。
- [x] [code_fix] 提前审查入口测试仅检查共享委派引用，不把后台调度的普通英文措辞当作协议。
- [x] [code_fix] 提前审查按轮收齐并合并必需维度的有效意见，按迟到门禁决定是否记录，所有 Reviewer 用毕且不再重试才清理检出。
