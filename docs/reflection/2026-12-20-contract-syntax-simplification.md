# 自举语法变更：评审者在实现检出中执行了归档

`contract-syntax-simplification` 把 Contract 容器标题从 `## Specification` 改为 `## Contract`。全局安装的 `xirang` 0.3.1 来自 main，读不了本分支的模型。生成的 skill 与 Reviewer 协议都直接写 `xirang`，这次只能在委派时另行说明，所有命令改用仓库内的 `node bin/xirang.js`。第一次分配 Review 时，主 Agent 也用了全局 CLI，`review-check` 把全部 Contract 引用报成 `TASKS_CONTRACT_UNRESOLVED`，诊断却让 Agent 回 Propose，指向错误的修复方向。凡是改动模型语法的 Change，都会让工作面里的命令和被测代码分属两个版本。下次遇到这类自举 Change，应在 Apply 准备阶段就明确用哪个 CLI，并在 Review Context 中记录；也可以考虑让 CLI 在读到无法识别的容器标题时，先提示可能是版本不匹配。

Reviewer 想在副本中试 `xirang archive`，但 `git clone --local` 因跨设备硬链接失败。后续命令没有用 `&&` 连接，`archive` 实际在实现检出中执行了：Delta 被应用到正式模型，Change 被移入归档，Exchange 也被移动。Reviewer 自己用 `git checkout` 还原，主 Agent 随后核对了 HEAD、reflog、被跟踪的 Change 文件与 Exchange，没有发现损失。Reviewer 协议只要求“只写 Exchange”，CLI 却没有阻止评审期间在实现检出中执行有破坏性的操作。下次可以考虑让 `archive` 在存在未导入的 Review assignment、且当前检出就是被评审检出时拒绝执行；Reviewer 需要试运行时，在协议中写明使用 `git worktree add --detach` 或 `git archive` 导出的副本。

Propose 阶段的 design 写的是“Formal、Delta、Candidate、预期模型回写使用同一条规则”，当时没有核对旧的关键词检查实际覆盖了哪些路径。实施时才发现 Candidate 从来没有这项检查，只能在 Apply 中补上共用判定。若 Propose 在写“各路径一致”这类断言前，先列出现行规则在每条路径上的调用点，这个缺口可以提前暴露。

证据：Review assignment 1 的意见与 Reviewer 的自述（本 Change 的 Exchange `1/opinion.json`）；Candidate 补丁及其先失败后通过的测试见提交 `b72e503f2`；第一次 `review-check` 的诊断来自主 Agent 会话（全局 CLI，HEAD `ab57cbccc`）。
