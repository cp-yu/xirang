---
entity: element-declaration
identity: quality-writeback
operation: MODIFIED
kind: capability-specification
parent: quality
title: "Quality Writeback"
definition: "Quality Writeback 以每个 Change 的单一受管 JSON 原子保存基线、独立意见、澄清、优化处置及 Seal，保留基于提交与范围的评估历史，不管理任务进度。"
---

## ADDED Sections

### Section: Scope and Non-goals

Quality SHALL 仅通过 CLI 原子维护每个 Change 的单一 Git 跟踪文件 .xirang/changes/<change>/.quality.json。实现历史与恢复由 Git 承担，不保存代码快照、manifest、执行进度、原始测试输出或平行日志。

### Section: Business Logic

记录 SHALL 保留 schemaVersion 作为格式标识、Change 身份、实施基线、逐条独立 Review 与澄清历史、Opt 意见历史或未执行理由及单一当前 Seal。每条 Review 保留上下文、维度与对象、提交、结果、摘要及结构化 findings；CRITICAL 不一致由 Reviewer 报告证据和所需修正，主 Agent 判断并维护任务、提交修正并安排复审，CLI 不变更复选框或代判任务完成。Opt 以实际起止提交关联，空交付不覆盖既往义务。Seal 记录提交、可运行和预期通过声明、验证范围与评估。

写入按 Change 互斥，在锁内重读、复核适用前提、合并追加，以同目录临时文件及原子 rename 替换。不同范围或提交的有效意见不相互覆盖，不因另一意见先写入而失效。没有业务修订号、意见序号、替代计数器、委派清单或轮次回执；历史依据 Git 与原始意见，不按完成或写入先后判断覆盖。Node.js path API 定位，Windows、macOS、Linux 同等保护。

### Section: Edge Cases and Exception Handling

锁冲突、重查不符或提交写入失败 SHALL 保留原记录，不落部分意见；重试须从现有文件重核。已有交付不得用 not_performed 清除。不支持的格式拒绝并保留字节；缺 .quality.json 即无记录。不读取、迁移、轮换、改写或清除 .quality-state.json、.quality-log.jsonl、.quality-lock、.quality-evidence/ 或历史归档，保留既有忽略规则。

### Section: Key Acceptance Cases

以下场景 SHALL 以Quality Writeback 的实际输入与结果判定。

#### Acceptance Case: 交错提交

A 派生 B1、B2、B3，在 B2 完成时从 B2 派生 C。按 B2、C、B1、B3 或其他顺序返回，四条有效意见都能追加。B3 PASS 不冲掉 B1 FAIL，B1 晚到也不能单凭顺序否定 C。

#### Acceptance Case: 互斥保护

Windows 和 POSIX 两个写入者竞争，成功操作不丢失；冲突方重读后仍可追加独立有效意见，原子替换失败不留下半条意见。

## REMOVED Sections

### Section: CRITICAL 不一致触发回写

### Section: Required Corrections 清单生成

### Section: 状态快照持久化

### Section: append-only 历史日志

### Section: 质量记录的受控轮换

### Section: 必要持久化边界
