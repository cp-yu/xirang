## Goals

- [ ] G1: 确认本 Change 的 Semantic Delta 在 Change-derived View 中正确呈现四类 ADDED 条目
  - Contract: `test-entity` / Section "被 Change-derived View 正确识别"
  - Verify: `xirang check --change test-change-derived-view --preview --json` 的 `data.valid` 与 `data.preview.complete` 均为 `true`，`data.preview.objects` 含 `element`、`element-kind`、`relationship-kind`、`relationship` 四类新增对象。另在实际视图中核实新增对象的呈现。

- [ ] G2: 确认伪代码形式的 Acceptance Case 正文被接受
  - Contract: `test-entity` / Section "支持伪代码形式的 Acceptance Case 正文"
  - Verify: `xirang check --change test-change-derived-view --json` 的 `data.valid` 为 `true`，诊断中无伪代码正文（如 `if a[j] < a[i]: swap(a[i], a[j])`）格式错误。
