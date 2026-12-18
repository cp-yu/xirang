---
entity: element-declaration
identity: show-command
kind: capability-specification
parent: deterministic-operations
title: Show Command
definition: Show Command 是活动 Change 的只读展示入口。它支持在允许交互时选择活动 Change，以文本或 JSON 同样呈现编译后的概况、对象级改动列表与 proposal.md 原文，显式 review 模式交付完整审阅投影；诊断按调用模式交付。它不提供 Element 或 Contract 选择，也不将展示结果作为新的规范来源。
---

## Specification

### Section: Scope and Non-goals

顶层 `show` SHALL 只读展示单个活动 Change。它不提供 Element 或 Contract 选择，不写入投影或把展示作为语义来源。

### Section: Business Logic

指定名称时直接展示。未指定时仅当允许交互且有活动 Change 时列出候选并展示选中项。

`show` SHALL 编译所选 Change，文本与 JSON 交付同一内容：概况、对象级改动列表与 `proposal.md` 原文。文本首行为 `Change <name> — <title>` 及有效性，随后是与 `xirang expected` 改动索引相同的改动列表，再以分隔行 `--- proposal.md ---` 接 proposal 原文；无标题时不重复输出名称。JSON 的 `data` 为 `{change, title, valid, counts, objects, proposal}`，`counts` 按对象计数（`objects` 与 `ADDED`、`MODIFIED`、`REMOVED`），`objects` 与 `xirang expected` 改动索引同形；缺少 `proposal.md` 时 `proposal` 为 null 并在文本中注明。

显式 `--review --json` 返回完整模型对照、Plan 和有效性，编译诊断进入 `diagnostics`；`--review` 只与 `--json` 一同使用。

### Section: Edge Cases and Exception Handling

无活动 Change、名称未知或已归档、非交互却未给名称时 SHALL 退出 1。分别提示无候选、未知项与可用的近似匹配、或提供名称的用法。JSON、非 TTY、`--no-interactive` 或 `XIRANG_INTERACTIVE=0` 不提示选择。编译失败非零退出，交付原因和处理建议，不把局部 entries 当作有效目标。

### Section: Key Acceptance Cases

以下场景 SHALL 按实际输入、操作与可观察结果验收。

#### Acceptance Case: 交互选择活动 Change

- 执行 `xirang show` 而不带参数且 stdin 为 TTY
- 列出活动 Changes 供用户选择，然后展示选中 Change

#### Acceptance Case: 无活动 Changes

- 执行 `xirang show` 而不带参数
- 不存在活动 Change
- 显示 "No changes found." 并以 exit code 1 退出

#### Acceptance Case: 非交互不发起选择

- 指定 --json（即使在 TTY）、stdin 不是 TTY 或提供了 `--no-interactive` 或设置了 `XIRANG_INTERACTIVE=0`
- 执行 `xirang show` 而不带参数
- 不提示并打印示例提示（`xirang show <change>`）
- 以 exit code 1 退出

#### Acceptance Case: 展示活动 Change

- 执行 `xirang show <change>` 且 `<change>` 是活动 Change
- 展示该 Change

#### Acceptance Case: 未知或非活动 Change 被拒绝

- `<change>` 不是活动 Change（不存在或已归档）
- 打印 `Unknown item '<change>'` 错误
- 给出最近匹配建议（如有）
- 以 exit code 1 退出

#### Acceptance Case: 文本与 JSON 展示同一内容

- 用户不带 `--json` 执行 `xirang show <change>`
- CLI 先输出 Change 名称、标题与有效性，再输出与 `xirang expected <change>` 相同的改动列表，最后以 `--- proposal.md ---` 分隔输出 `proposal.md` 原文
- 同一 Change 加 `--json` 时，`data` 含同样的概况、对象级 `counts`、`objects` 与 `proposal` 原文

#### Acceptance Case: 编译与审阅

活动 Change 可编译但有警告时，普通 --json 从 data 取得概况、objects 与 proposal，diagnostics 含警告；显式 --review --json 才交付完整审阅投影，只带 --review 时非零退出。编译失败非零退出，不提供 objects 或可审阅的有效目标。
