# 构建依据

本 Candidate 由 Change `semantic-model-restructure` 交付，替换整个 Semantic Model。用户只对本次授权这种做法（`build-or-change`、`hybrid-delivery`）。

## 范围

按产品概念重新组织息壤自身的 Semantic Model。项目的承诺以旧模型为准，除下列已确认的改变外，不增加、不减少承诺。

## 依据

1. 用户的决定：`.xirang/records/semantic-model-decomposition.md` 中已采纳的条目。结构见 `target-structure`、`element-identities`、`element-kinds`、`relationships-and-kinds`，写法见 `model-writing-rules`、`trial-writing-decisions`，承诺的改变见 `second-look-decisions`。
2. 本次约定：`.xirang/changes/semantic-model-restructure/` 中的 `proposal.md` 和 `design.md`。
3. 旧模型：`.xirang/model/`，是原有承诺的来源。
4. 现有命令和 `guidance/`：旧模型互相矛盾或与命令不一致时，以它们的实际行为为准。

用词以 `docs/glossary.md` 为准。命令的字段名和文本格式由 `docs/cli-conventions.md` 与 `docs/cli.md` 规定，不写入模型。

## 明确排除

- View，由后续 Change 重新引入。
- Neovim 和编辑接口的格式。
- 已退役的用法、代码结构和测试写法。
