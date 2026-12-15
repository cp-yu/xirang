# 在 worktree 审查中定位 Exchange 证据

## 观察

`unify-cli-output-contract` 的两次委派审查同一提交 `97888f21f`。委派 1 登记了 8 个相对路径，例如 `apply-97888f21f/vit5.json`。Reviewer 报告文件全部缺失。主 Agent 在原项目根的 Change Exchange 中逐项确认文件存在；委派 2 以绝对路径交接同一批文件，Reviewer 成功读取并更正了判断。没有重跑测试或修改实现。两份原始意见随提交 `dc062cc0a` 保存，可用 `xirang quality status unify-cli-output-contract --history` 在活动期查阅。

## 可改进的交接

`src/core/quality/assignments.ts:87` 创建委派时已经按 Change Exchange 解析证据路径。读取委派时，Reviewer 还需要区分实施检出、原项目根、Change Exchange 和编号目录。建议 `workspace review-check --assignment` 在返回时直接提供可读取的证据绝对路径，不改写原始登记，也不让调用方从编号目录猜测基准。无法读取时报告实际路径及系统错误，区分定位错误与文件丢失。

验证方式：从 linked worktree 读取同一证据的相对和绝对登记，两者应定位同一文件；移走文件后应明确指出不可读的路径。路径可读不代表证据充分：本次测量只执行了当前版本，不能证明版本间的成本变化。
