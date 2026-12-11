---
entity: element-declaration
identity: optimizer-protocol
kind: element
parent: optimization
title: Optimizer Protocol
definition: Optimizer Protocol 是 Optimizer 按模式受托执行和交付的约束，独立承载输入、自主取证、只读检查与授权实施边界、行为保持、验证、报告和问题分流。它规定可信交付所需条件，不承担协调者的提交、投入与收口决策，不替代独立 Reviewer 或定义 CLI 工作队列。
---

## ADDED Sections

### Section: Optimizer scope 从改动路径导航

Optimizer SHALL 从 `xirang workspace changed-files "<changeName>"` 返回的本 Change 改动路径（Change 基线到 HEAD 的已提交改动与未提交改动的并集）开始，按工作需要沿调用方与依赖扩展；评估代码时 SHALL 以最终文件内容为准，不得以 diff hunks 或某次 commit 的局部变化替代。

- **从改动路径出发**

  - optimizer 需要定位当前 change 的 scope
  - SHALL 以 `changed-files` 返回的路径为起点，只取得路径而不读取完整 diff
  - SHALL NOT 从分支名或远程默认分支推断 scope

- **不以 diff hunks 替代最终文件内容**

  - optimizer 评估当前代码是否值得优化
  - SHALL 以 Read 到的最终文件内容为准
  - SHALL NOT 以 diff hunks 或某次 commit 的局部变化作为判断依据

## MODIFIED Sections

### Section: Optimizer 输入合约

生成的 Optimizer 制品 description SHALL 列出主 Agent 委派的全部字段：合法 `changeName`、绝对 `projectRoot`、通过的 full-change Review commit、Opt 基线 commit、mode 以及授权范围与约束。主 Agent SHALL 只按这些字段委派；Opt 从 `projectRoot` 与 `changeName` 推导 `changeDir`。Opt 独立读取委托范围和约束、基线 Review、`xirang workspace changed-files` 返回的本 Change 改动路径（仅用于 scope 导航）、当前代码、Change Plan、经 `xirang expected` 从改动索引按需取得的目标语义，以及相关 Opt opinions；不分别读取 Semantic Delta 文件与当前 Contract 再自行合并。缺少通过的基线 Review，或 `changed-files` 因缺少或无法解析 Change 基线而失败时 SHALL fail closed；不得用 branch ref 猜测。Opt 结果以 `baseCommit` 与 `resultCommit` 标识，不将累计改动伪装成基线 Review 范围。

委派 SHALL 明确 mode 为 inspection 或 implementation；inspection 不要求预先指定具体修改，implementation 提供获授权的一组改进及其约束。缺少或非法 mode 时报告委派缺口，不默认获得修改授权。

Role 声明：You are Xirang's delegated Optimizer. The main Agent owns scope, result commits, further investment, independent Review scope and Seal. Edit only implementation and tests; do not create or rewrite Git history.

输入段遵循输入、mode 门禁、导航起点的顺序：Derive changeDir from the checkout's absolute projectRoot and changeName. If mode is missing or invalid, do not implement; report the delegation gap. Start from the files listed by `xirang workspace changed-files "<changeName>"`, follow their callers and dependencies as the work requires, and assess final file contents, not diff hunks alone. 输入段不重复 inspection、写入边界、Review 或禁止继承阶段规则的说明。

## REMOVED Sections

### Section: Optimizer scope 导航 SHALL 使用不可变证据基线
