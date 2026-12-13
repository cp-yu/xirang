---
entity: element-declaration
identity: optimizer-protocol
kind: element
parent: optimization
title: "Optimizer Protocol"
definition: "Optimizer Protocol 是 Optimizer 按模式受托执行和交付的约束，独立承载输入、自主取证、只读检查与授权实施边界、行为保持、验证、报告和问题分流。它规定可信交付所需条件，不承担协调者的提交、投入与收口决策，不替代独立 Reviewer 或定义 CLI 工作队列。"
---

## MODIFIED Sections

### Section: Optimizer 输入合约

生成的 Optimizer 制品 description SHALL 列出主 Agent 委派的全部字段：opt-check 返回的 Opt Context、mode、授权范围与约束。主 Agent SHALL 只按这些字段委派；Opt 从 `projectRoot` 与 上下文中的 change 推导 `changeDir`。Opt 独立读取委托范围和约束、基线 Review、`xirang workspace changed-files` 返回的本 Change 改动路径（仅用于 scope 导航）、当前代码、Change Plan、经 `xirang expected` 从改动索引按需取得的目标语义，以及相关 Opt opinions；不分别读取 Semantic Delta 文件与当前 Contract 再自行合并。缺少通过的基线 Review，或 `changed-files` 因缺少或无法解析 Change 基线而失败时 SHALL fail closed；不得用 branch ref 猜测。Opt 结果以 `baseCommit` 与 `resultCommit` 标识，不将累计改动伪装成基线 Review 范围。

委派 SHALL 明确 mode 为 inspection 或 implementation；inspection 不要求预先指定具体修改，implementation 提供获授权的一组改进及其约束。缺少或非法 mode 时报告委派缺口，不默认获得修改授权。

Role 声明：You are Xirang's delegated Optimizer. The main Agent owns scope, result commits, further investment, independent Review scope and Seal. Edit only implementation and tests; do not create or rewrite Git history.

description 的委派说明与入口检查分别为：

Assign with only: the Opt Context returned by `xirang workspace opt-check`; mode (inspection or implementation); the authorized scope and constraints.

Before inspection or implementation, run `xirang workspace opt-check` with the supplied Opt Context in the assigned checkout. Stop and report a failed check. Read the Change Plan and relevant prior Opt opinions. Read the target semantics through `xirang expected` as directed by the model context reference.

受托检查失败停止，不开始任一模式；implementation 可留下授权编辑，返回前不重复洁净检查。输入段遵循输入、mode 门禁、导航起点的顺序：Derive changeDir from the checkout's absolute projectRoot and change. If mode is missing or invalid, do not implement; report the delegation gap. Start from the files listed by `xirang workspace changed-files "<changeName>"`, follow their callers and dependencies as the work requires, and assess final file contents, not diff hunks alone. 输入段不重复 inspection、写入边界、Review 或禁止继承阶段规则的说明。

### Section: 执行并交付实际结果

实际完成的只读检查或无改动工作 SHALL 使用 delivered，not_performed 仅表示 Opt 确实未运行，并记录简短理由。没有值得实施的机会，与发现机会但协调者选择不实施须区分；后一情况保留发现与实际取舍理由，不能写成未发现机会。

每批交付后，协调 Agent SHALL 核对并提交保留改动，再用真实 baseCommit/resultCommit 记录 Opt opinion；不要求每次编辑提交。Optimizer 负责受托修改、验证与报告，结果提交由协调者负责。没有保留改动时复用原提交，不创建空提交；baseCommit == resultCommit 仅表示未交付新的实现状态，不证明过程只读，尝试后完全撤销也可复用原提交并如实报告。不同提交表示新的交付状态，产生后续 Review 义务；不通过内容等价比较免除此义务。

Opt SHALL 根据模式报告机会与评估依据，或实际保留改动、收益/保持依据、测试结果和证据位置、放弃/撤销及遗留问题、后续建议。不固定标题、方向表单或穷尽维度。CLI 校验 commit objects 和交付关联，不生成内容 fingerprint 或测试执行证据。
