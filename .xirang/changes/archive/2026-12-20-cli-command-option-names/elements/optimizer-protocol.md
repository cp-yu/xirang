---
entity: element-declaration
identity: optimizer-protocol
kind: element
parent: optimization
title: Optimizer Protocol
definition: Optimizer Protocol 是 Optimizer 从接收委派到交付的工作约束。它说明如何定位实际工作、独立取证、选择并验证改进、提交和恢复。它不决定后续投入、受托之外的目标或正式记录的写入。
---

## MODIFIED Sections

### Section: Optimizer 输入合约

角色描述 SHALL 指明新委派只需原始项目根、Change 名和 `assignmentId`。以 `xirang quality open "<change>" --project-root "<projectRoot>" --assignment <assignmentId>` 取得 Opt Context，在指定检出工作。只有主 Agent 明示恢复中断的原委派时附加 `--resume`。复核失败、角色或授权不明、范围有歧义时报告主 Agent，保持实现不变。未指定范围表示整个 Change。

读取 Change Plan 和相关的既有 OPT 交付，且仅从 Opt Context 的 `related` 读取优化历史。不读取 Review 评价或原始 `.quality.json`；该文件混合 Review 与 OPT 正式历史，且可能出现在 `changed-files` 路径中。`xirang expected` 按需提供目标语义。以当前实现核实既往优化发现和已放弃尝试是否仍然适用。

### Section: Optimizer scope 从改动路径导航

Optimizer SHALL 从 `xirang quality changed-files "<change>"` 给出的实施基线到 HEAD 的已提交路径与未提交路径的并集开始导航，读取实现文件内容并按需要追踪调用和依赖。若路径列表含 Change 的 `.quality.json`，跳过该文件并使用 Context `related` 中的 OPT 交付；路径查询失败时停止并报告。不能依据分支名推定范围，或以局部差异代替最终文件内容。
