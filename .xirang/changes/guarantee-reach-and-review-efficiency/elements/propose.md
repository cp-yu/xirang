---
entity: element-declaration
identity: propose
kind: element
parent: intent-first-path
title: Propose
definition: Propose 是 Intent-first Path 的收成阶段。它承接 Explore 形成的 Design Summary，以及存在时的已确认设计记录，按 Design Record 的写作规则将规范性确认内容（含用户确认的例子、数值、时序与例外）编译为完整 Semantic Delta，并以 Change Plan 解释意图、决策与实现路径。它在开始处理目标 Change 时绑定适用记录，每次更新 Change 后完成记录到目标语义的原子细节覆盖检查并经 CLI 记录，并完成目标语义到任务的覆盖复核与必要审查，使 Change 可进入实现；它不实现项目、不更新正式模型，也不关闭 Change。
---

## MODIFIED Sections

### Section: 写明保证的适用边界

对本 Change 新增或修改的保证，Propose SHALL 依据 `xirang config project --read reach` 输出的保证边界指导确定其保证边界；保证边界取决于入口、输入来源或环境时，在其 Contract 或 design 决定中写明覆盖与排除的部分，使 Apply 与 Review 无需推测其范围；不要求每项保证都附边界说明。偏离保证边界指导的保证边界须以已确认设计为依据，否则作为决策缺口询问用户。Propose SHALL NOT 写出保证边界为开放式的保证，判定使用与 Apply、Reviewer 保证检查相同的开放式判据：自行将其约束为有界范围；约束会改变已确认承诺或用户意图不明时，作为决策缺口询问用户。验收 SHALL 检查可区分的决策场景中的实际行为：已确认意图足以确定边界时自行写明有界保证；用户意图不明或划界会改变已确认承诺时先询问，不自行定稿。验收不要求穷举任意自然语言措辞或外部格式特性组合。

- **环境相关的保证**
  - 保证为“partial 独立检出可复现自查依据”，其结果取决于 Git 配置与文件名编码
  - Propose 写明覆盖本组自查实际读取的已跟踪文件、未跟踪文件与目录内容，以及是否排除仓库本地 Git 配置覆盖与非 UTF-8 文件名；是否排除由用户决定

- **偏离默认保证边界须有依据**
  - 默认保证边界不覆盖刻意构造的输入；已确认设计未要求脱敏识别刻意取与响应头相同值的 Cookie
  - Propose 不自行在 Contract 中写入该覆盖；认为需要时作为决策缺口询问用户

- **损坏输入不推断**
  - 已确认设计为“update 不改写无法解析的配置；check 报告引用不可读”
  - Propose 将 check 的引用诊断限定于可解析的配置，损坏配置只报告不可读；不写“损坏时仍推断可确定的旧引用”

