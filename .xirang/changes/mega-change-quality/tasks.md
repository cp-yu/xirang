## Goals

- [ ] G1: Seal 与 Status 门禁改为最新 full-change PASS 且写入顺序中最新一条 Review 为 PASS
  - Contract: `quality-cli-gate` / Section "Business Logic"
  - Contract: `quality-cli-gate` / Section "Key Acceptance Cases"
  - Contract: `quality` / Section "收口后确认可进入 Change Closure"
  - Contract: `review` / Section "修改后重新 Review"
  - Verify: 经 CLI 入口验证；进入 Opt 的门禁、Opt 起点承接、同类 FAIL 后 PASS 须换 commit 的写入规则、clarification 与 Opt 后补审关联保持不变。

- [ ] G2: 提前部分审查只针对关键路径保证，以 incremental 委派并写入 Quality，退役 `partial` reviewKind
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
  - Contract: `reviewer-protocol` / Section "Reviewer 输入合约"
  - Contract: `reviewer-protocol` / Section "6 步验证协议"
  - Contract: `propose` / Section "标识跨机制的高风险保证"
  - Contract: `design-document` / Section "Decisions 写明关键路径保证"
  - Verify: 生成工作面不再接受或输出 `partial` reviewKind，也不再声明提前审查意见不写入 Quality；独立检出只对提前部分审查的 incremental 放行；记录意见并把 Quality JSON 提交进下一组受审提交后，派发前历史比对仍一致；概念名与 `apply/partial-review.md` 路径保持不变。

- [ ] G3: Apply 实现取舍与 Optimizer 优化原则写明部分内聚、部分间依赖经显式最小共享机制
  - Contract: `apply` / Section "实现取舍与维护质量"
  - Contract: `optimizer-protocol` / Section "优化原则与禁止项"
  - Verify: 采用 design D5 的已确认措辞，仅改写 Apply 实现取舍一句并在 Optimizer 选择改动标准处插入一段；两处其余内容不变。

- [ ] G4: 从框架 common 移除 Xirang 自身的单处规则，写入本项目配置 context
  - Contract: `agent-workbench-projection` / Section "Business Logic"
  - Verify: 生成的 common 不再含 “Keep each complete rule in its single skill or reference” 一句，其余加载复用内容不变；`.xirang/config.yaml` 的 `context` 含 design D6 的限定于同一提示词系统的规则，经 `xirang config project --select context` 可读到。
