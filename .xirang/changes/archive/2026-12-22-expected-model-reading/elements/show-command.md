---
entity: element-declaration
identity: show-command
kind: capability
parent: deterministic-operations
title: Show Command
definition: Show Command 是活动 Change 的只读展示入口。它支持在允许交互时选择活动 Change，以文本或 JSON 同样呈现编译后的概况、对象级改动列表与 proposal.md 原文，显式 editor 模式交付完整审阅投影；诊断按调用模式交付。它不提供 Element 或 Contract 选择，也不将展示结果作为新的规范来源。
---

## MODIFIED Sections

### Section: Business Logic

指定名称时直接展示。未指定时仅当允许交互且有活动 Change 时列出候选并展示选中项。

`show` SHALL 编译所选 Change，文本与 JSON 交付同一内容：概况、对象级改动列表与 `proposal.md` 原文。文本首行为 `Change <name> — <title>` 及有效性，随后是与 `xirang expected` 改动索引相同的改动列表，再以分隔行 `--- proposal.md ---` 接 proposal 原文；无标题时不重复输出名称。JSON 的 `data` 为 `{change, title, valid, counts, objects, proposal}`，`counts` 按对象计数（`objects`、`ADDED`、`MODIFIED`、`REMOVED` 与 `parentChanges`），`objects` 与 `xirang expected` 改动索引同形；缺少 `proposal.md` 时 `proposal` 为 null 并在文本中注明。

显式 `--editor --json` 返回供编辑器集成使用的完整模型对照、Plan 和有效性，编译诊断进入 `diagnostics`；`--editor` 只与 `--json` 一同使用。
