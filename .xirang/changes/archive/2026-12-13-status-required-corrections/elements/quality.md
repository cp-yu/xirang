---
entity: element-declaration
identity: quality
operation: MODIFIED
kind: element
parent: change-implementation
title: "Quality"
definition: "Quality 是 Change Implementation 中以 commit 绑定的 Review、Opt 交付与 Seal 声明协调实现判断并控制进入 Closure 的阶段。它承载独立基线审查、默认独立机会检查、授权改进及保留改动的累计独立审查；主 Agent 负责投入和声明，Reviewer 独立判断，CLI 校验确定性前提与提交关联。它不负责代码恢复或工作区新鲜度判定。"
---

## MODIFIED Sections

### Section: Review 通过后建立 Baseline

Quality SHALL 在 Opt 或 Seal 前要求完整基线审查通过，CLI 检查存在 full-change PASS 仅是必要条件；主 Agent 核实所有必需维度和适用范围。意见逐条记录，不合并或等待整轮写入。Review opinion 绑定已提交且在审查期间 HEAD 不变的 Git commit；完整 Review 失败后的修正形成不同 Git commit，先通过针对修正的 `incremental` Review，再取得新的通过的 full-change Review。通过的完整 Review 是后续 Opt 的基线，不证明 Opt 以后的改动经过独立审查；纯措辞裁定按 `apply-quality-integration` 写入 clarification 时，首次 Opt 基线移到其澄清提交，clarification 不构成独立审查；Quality 不为 commit 保存代码恢复状态。

### Section: 收口后确认可进入 Change Closure

Quality SHALL 仅在基线 Review 与适用的累计独立 Review 均已通过、Seal 前已有真实 Opt 处置、且主 Agent 已记录有效 Seal 声明时认定 Quality 完成并取得默认交付归档的质量资格；quick 的豁免与放弃留档不表示 Quality 完成。已执行 Opt 的处置 SHALL 包含 opinion 及 `baseCommit`、`resultCommit`；未执行 Opt 的处置 SHALL 包含简短理由。Seal 声明 SHALL 绑定一个 Git commit，并由主 Agent 声明该版本可运行且预期通过适用测试。CLI 不执行测试、不保存测试输出、不要求工作区 clean、不要求 Seal commit 等于 HEAD 或工作区内容，也不要求在 Seal 或 Archive 前单独提交 Quality JSON。Archive 的 Quality 门禁只确认 Seal commit 对象仍存在。

Seal 前主 Agent SHALL 收齐所有已委派且仍有效的审查（包括提前部分审查），记录全部有效意见，依据实现、范围、Git 和验证证据判断并处理发现，完成必要修正、验证和复审。缺失或仍未知时不得 Seal。存在变更 Opt 时，CLI SHALL 要求对累计改动的非提前 full-change 或 incremental PASS，受审 commit 等于最后一次变更 Opt 的结果或为其 Git 后继，Seal 绑定该受审 commit。只读交付不能抹去此前义务。写入次序和 Git 祖先关系均不证明发现已解决。

纯措辞裁定按 `apply-quality-integration` 写入 clarification 时，原 full-change PASS 仍关联 A，clarification 关联 A 与其澄清提交 B；clarification 不能满足任何 Review 门禁或 Opt 后补审，未完成的其他 Review 义务不得跳过。

### Section: 单一 Quality Record 承载意见与 Seal

Quality SHALL 以每个 Change 唯一的 Git 跟踪 JSON 互斥、原子保留实施基线、各独立意见与范围、措辞澄清、Opt 意见或未做理由、当前 Seal。schemaVersion 只标识文件格式，旧格式拒绝并保留。实现版本依据 Git，不维护独立业务修订号、意见序号、轮次回执、委派清单或执行进度。不保存代码快照、恢复状态或原始测试输出。
