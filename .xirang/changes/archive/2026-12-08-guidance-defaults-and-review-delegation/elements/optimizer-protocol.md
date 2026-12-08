---
entity: element-declaration
identity: optimizer-protocol
kind: element
parent: optimization
title: Optimizer Protocol
definition: Optimizer Protocol 是 Optimizer 按模式受托执行和交付的约束，独立承载输入、自主取证、只读检查与授权实施边界、行为保持、验证、报告和问题分流。它规定可信交付所需条件，不承担协调者的提交、投入与收口决策，不替代独立 Reviewer 或定义 CLI 工作队列。
---

## MODIFIED Sections

### Section: Optimizer 输入合约

生成的 Optimizer 制品 description SHALL 列出主 Agent 委派的全部字段：合法 `changeName`、绝对 `projectRoot`、通过的 full-change Review commit、Opt 基线 commit、mode 以及授权范围与约束。主 Agent SHALL 只按这些字段委派；Opt 从 `projectRoot` 与 `changeName` 推导 `changeDir`。Opt 独立读取委托范围和约束、基线 Review、`.apply-isolation.json.baseCommit`（仅用于当前 Change scope 导航）、当前代码、Change Plan、经 `xirang expected` 从改动索引按需取得的目标语义，以及相关 Opt opinions；不分别读取 Semantic Delta 文件与当前 Contract 再自行合并。缺少通过的基线 Review 或不可解析的 scope baseCommit 时 SHALL fail closed；不得用 branch ref 猜测。Opt 结果以 `baseCommit` 与 `resultCommit` 标识，不将累计改动伪装成基线 Review 范围。

委派 SHALL 明确 mode 为 inspection 或 implementation；inspection 不要求预先指定具体修改，implementation 提供获授权的一组改进及其约束。缺少或非法 mode 时报告委派缺口，不默认获得修改授权。
