---
"xirang": patch
---

**BREAKING**：统一 CLI 对外命名，并移除 Semantic Browser 及其附属能力。

- 删除 `xirang view`、`xirang arch export` 及其补全，不再随 CLI 提供 Semantic Browser 或 LikeC4 运行时。
- Semantic Model、Candidate 和 Semantic Delta 不再支持 Views。Semantic Model 只包含 `metamodel/`、`elements/`、`relationships/` 三个分区。已有 `.xirang/model/views/` 文件，以及 Element Kind 的 `nodePresentation` 和 Relationship Kind 的 `presentation` 字段，CLI 会静默忽略，不迁移、不删除。Build 提升以经确认的 Candidate 整体替换模型分区：Candidate 中重写的 Kind 若未保留这两个字段，提升后字段随之消失，旧值可在 `.xirang/history/builds/` 中找到。
- 错误码按“领域 + 对象 + 状况”统一命名，领域使用具体对象，如 `MISSING_PARENT` → `ELEMENT_PARENT_MISSING`。同义码合并，一码多义时按用途拆分；不保留旧码别名，`yaml` 库透传的码不变。完整对照与删除清单见本仓库的 Decision Record `cli-naming-unification.md`（Change 归档后随 Change 保存在 `records/` 下）的 `error-code-mapping` 条目，实施中的补充与拆分见该 Change 的 `design.md` 第 3 节。
- 模型状态取值 `formal` → `current`，与 `expected`、`candidate` 构成三态。取值 `formal-only` → `current-only`；字段 `formalFingerprint` → `semanticModelFingerprint`。诊断使用 `level` 字段，取值为小写 `error`、`warning`、`info`；建议使用 `suggestion` 字段。
- 已记录不执行 Optimization 的活动 Change 需要手动迁移：打开 `.xirang/changes/<name>/.quality.json`，把 `opt.disposition` 的 `"not_performed"` 改为 `"not-performed"`。CLI 不再读取旧取值，不提供迁移命令。
- 新写入的 `.xirang/history/builds/*/promotion.yaml` 使用 `previousSemanticModelFingerprint` 取代 `previousFormalFingerprint`，并不再写入 `previous.views`。CLI 不读取旧的 `promotion.yaml`，无需迁移。
- 如果旧版 CLI 的 Candidate 提升被中断、留有待恢复状态，请先用旧版 CLI 完成恢复，再升级。新版遇到旧版恢复文件时报 `MODEL_TRANSACTION_VERSION_UNSUPPORTED` 并停止，不改动任何文件。
