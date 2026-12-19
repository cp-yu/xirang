---
entity: element-declaration
identity: quality-writeback
kind: capability-specification
parent: quality
title: Quality Writeback
definition: Quality Writeback 是每个 Change 的正式质量历史存储能力。它负责在单一受管记录中关联基线、委派、原始交付与提交，处理并发和重复写入。委派中的工作材料留在本地 Exchange，进度由任务记录。
---

## Specification

### Section: Scope and Non-goals

Quality SHALL 仅通过 CLI 原子维护每个 Change 的单一 Git 跟踪文件 .xirang/changes/<change>/.quality.json。实现历史与恢复由 Git 承担，不保存代码快照、manifest、执行进度、原始测试输出或平行日志。

### Section: Business Logic

正式记录的格式为 `schemaVersion: 8`。记录 SHALL 保留 Change 身份、实施基线、逐次 Review 评价与 OPT 交付或确未执行的简短原因。每次导入保留原始评价或交付内容、委派编号、类型与实际范围，Review 绑定受审提交，OPT 绑定起止提交。独立意见均可追溯，包括后到的意见、不同的判断和优化中放弃的尝试。历史只记录这些事实，执行日志、主 Agent 每轮综合判断和完成声明均不属于记录。

写入按 Change 互斥，在锁内重读、复核、追加，用同目录临时文件和原子替换发布结果。以 Change 和 `assignmentId` 关联交付。已导入相同委派和相同内容的重试保留原条目，内容或关联不同则报告冲突。比较 JSON 内容时忽略对象键顺序和排版，保留数组次序及评价原文。不同委派即使同提交、同内容也各自保留。Windows、macOS、Linux 采用平台路径 API 和相同的写入保护。

### Section: Edge Cases and Exception Handling

缺少 `.quality.json` 表示无正式记录。读取到不支持的格式 SHALL 明确报告 `UNSUPPORTED_QUALITY_VERSION`，损坏或 Change 身份错误时报告相应诊断。保留文件原始字节，由用户决定如何处理。锁冲突、复核不符或替换失败时原记录保持不变，重试以锁内重读结果为准。确未执行的声明不得覆盖已有 OPT 交付。仅缺少 Exchange 文件不影响已导入历史。

保留历史归档和既有忽略规则，不读写、迁移或清理 `.quality-state.json`、`.quality-log.jsonl`、`.quality-lock` 或 `.quality-evidence/`。

### Section: Key Acceptance Cases

以下场景 SHALL 以正式文件内容和可读历史为准。

#### Acceptance Case: 分组意见与重试

同一提交的委派 1、2 逆序交付，导入后两条原文均在。重复导入 1 的同一 JSON，历史仍为两条。只改对象键顺序结果相同，改动一句建议则报冲突，文件保持原字节。另一次委派 3 交付与 1 相同的评价，导入后共三条。

#### Acceptance Case: 互斥保护

Windows 和 POSIX 各有两个写入者竞争，成功操作不丢失。冲突方重读后仍可追加独立有效意见，原子替换失败不留下半条意见。

#### Acceptance Case: 文件交付后中断

委派 4 写完 `opinion.json`，首次导入写入失败。Quality 未出现该条，原文件仍可重试。导入成功后丢失 Exchange，历史仍有完整评价和受审提交。

#### Acceptance Case: 旧活动记录

活动 Change 的 `.quality.json` 为版本 7，只有实施基线或已有审查意见。读取或尝试写入均报告 `UNSUPPORTED_QUALITY_VERSION`，不转换、不重置，原件逐字节不变。版本 6 同样不支持。没有记录的新 Change 建立基线时写入版本 8。历史归档不受影响。
