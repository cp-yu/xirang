---
entity: element-declaration
identity: quality-writeback
kind: capability-specification
parent: quality
title: Quality Writeback
definition: Quality Writeback 是每个 Change 的正式质量历史存储能力。它负责在单一受管记录中关联基线、委派、原始交付与提交，处理并发和重复写入。委派中的工作材料留在本地 Exchange，进度由任务记录。
---

## MODIFIED Sections

### Section: Edge Cases and Exception Handling

缺少 `.quality.json` 表示无正式记录。读取到不支持的格式 SHALL 明确报告 `QUALITY_RECORD_VERSION_UNSUPPORTED`，损坏或 Change 身份错误时报告相应诊断。保留文件原始字节，由用户决定如何处理。锁冲突、复核不符或替换失败时原记录保持不变，重试以锁内重读结果为准。确未执行的声明不得覆盖已有 OPT 交付。仅缺少 Exchange 文件不影响已导入历史。

保留历史归档和既有忽略规则，不读写、迁移或清理 `.quality-state.json`、`.quality-log.jsonl`、`.quality-lock` 或 `.quality-evidence/`。

### Section: Key Examples

以下场景 SHALL 以正式文件内容和可读历史为准。

#### 分组意见与重试

同一提交的委派 1、2 逆序交付，导入后两条原文均在。重复导入 1 的同一 JSON，历史仍为两条。只改对象键顺序结果相同，改动一句建议则报冲突，文件保持原字节。另一次委派 3 交付与 1 相同的评价，导入后共三条。

#### 互斥保护

Windows 和 POSIX 各有两个写入者竞争，成功操作不丢失。冲突方重读后仍可追加独立有效意见，原子替换失败不留下半条意见。

#### 文件交付后中断

委派 4 写完 `opinion.json`，首次导入写入失败。Quality 未出现该条，原文件仍可重试。导入成功后丢失 Exchange，历史仍有完整评价和受审提交。

#### 旧活动记录

活动 Change 的 `.quality.json` 为版本 7，只有实施基线或已有审查意见。读取或尝试写入均报告 `QUALITY_RECORD_VERSION_UNSUPPORTED`，不转换、不重置，原件逐字节不变。版本 6 同样不支持。没有记录的新 Change 建立基线时写入版本 8。历史归档不受影响。
