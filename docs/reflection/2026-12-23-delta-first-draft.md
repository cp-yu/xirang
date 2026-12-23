# 把 Propose 首稿交给两版 CLI 校验

`delta-changed-fields-only` 要解决的是 Agent 按指导写完，CLI 却要求补抄无关字段。只看最终通过的 Change，分不清是两者约定一致，还是 Agent 已经返工。

这次用 Pi 和 `llmgw/gpt-6.3-astra` 分别修改「自动保存」、新增「同名文件」两个 Section。两份首稿都只用 `entity` 和 `identity` 定位 Element，新 CLI 首次校验通过，预览中声明不变。同一份首稿交给旧 CLI，两次都报 `ELEMENT_DEFINITION_MISSING`。这个对照把校验规则的影响与 Agent 两次可能写出不同内容的影响分开了。没有用旧指导重跑 Agent，不能据此推算通过率或节省的成本。

以后同时调整编写指导和校验规则时，建议在第一次校验前保留原稿和基线模型。如果要判断返工来自哪里，先固定首稿，分别用两版 CLI 校验并核对实际目标；要判断指导是否更容易让 Agent 写对，再单独比较两版指导下的首次写作。

证据：本次 Change 的 Agent Exchange `verification/propose.json`，案例 `shorten-autosave`、`protect-export` 下的 `firstDelta`、`raw`、`oldCliReplay`、`recheck` 和 `preview`。
