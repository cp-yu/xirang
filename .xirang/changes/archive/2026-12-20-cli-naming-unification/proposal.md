## Why

息壤 CLI 的对外名称和文案长期各写各的，`docs/cli-conventions.md` 定下规则后，存量仍大量不符：

- **错误码有两种构成顺序。** 约定是“领域 + 对象 + 状况”（如 `CONFIG_VALUE_INVALID`），可现有 294 个码里有 129 个把状况放在最前（如 `INVALID_CONFIG`、`MISSING_PARENT`），还有一批同义并存（`INVALID_CONFIG` 与 `CONFIG_VALUE_INVALID`；`RECORD_WRITE_BUSY` 与 `QUALITY_RECORD_LOCKED`）和缺领域的码（如 `CANCELLED`、`FINAL_NEWLINE`）。Agent 和测试按字面引用错误码，两种风格并存会让它们无从判断哪个才是规范写法。
- **同一个概念有两个名字。** 当前生效的 Semantic Model 在 CLI、提示词和模型正文里叫 “Formal”，在术语表里叫 current Semantic Model；状态取值写作 `formal`，指纹字段又有 `formalFingerprint` 与 `semanticModelFingerprint` 两种。
- **诊断与文案格式不一。** 诊断级别内部同时写作 `'ERROR'`、`level`、`severity`，修复建议同时写作 `suggestion` 与 `fix`；约 18 条 CLI 消息还是中文，其余消息的句式、字面值引用也没有统一。

Semantic Browser 会从本仓库拆离。它读取的正是要改名的这批数据（`formal`、`ERROR`、指纹字段），还带着只为画图服务的 Views 概念、Kind 呈现字段和依赖 vendored LikeC4 的 `arch export`。为它保留旧名或转换层不值得，这次一并删除，统一命名就不必绕开它。

## What Changes

- **删除 Semantic Browser 及其附属能力**：
  - **BREAKING**：删除 `xirang view` 和 `xirang arch export`，以及整个 vendored `likec4/` 工作区、相应的构建、打包、CI 与测试。
  - **BREAKING**：Semantic Model 不再包含 Views。删除 `views` 分区和 Authored View（`authored-view` 实体）的全部支持，删除 Element Kind 的 `nodePresentation` 与 Relationship Kind 的 `presentation`。已有的 `views/` 文件和这两个字段不迁移、不删除，CLI 像对待其他非标准文件和未知字段一样忽略它们。
  - 息壤自身模型删除 Browser、Views、`arch export` 相关的 Element 与 Kind，并从其余 Element 中删去对它们的描述。
- **错误码按约定统一**：
  - **BREAKING**：165 个错误码按“领域 + 对象 + 状况”改名，领域用具体对象（如 `MISSING_PARENT` → `ELEMENT_PARENT_MISSING`），同义的码合并，一码多义的按用途拆分。已符合约定的码不变；来自 `yaml` 库、原样透传的码不改。
  - `docs/cli-conventions.md` 补充状况词表，作为以后新增错误码的依据。
- **模型三态改名（T5）**：
  - **BREAKING**：状态取值 `formal` → `current`，`formal-only` → `current-only`，`formal-model-invalid` → `current-model-invalid`；字段 `formalFingerprint` → `semanticModelFingerprint`。
  - CLI 文本、写作指导、项目文档和 Semantic Model 正文中的 “Formal” 全部改为 current Semantic Model（不致歧义时写 Semantic Model）。
- **持久化格式**：
  - **BREAKING**：Change 质量记录 `.quality.json` 中 `opt.disposition` 的取值 `not_performed` 改为 `not-performed`；Build 历史 `promotion.yaml` 的 `previousFormalFingerprint` 改为 `previousSemanticModelFingerprint`。
- **诊断与文案**：
  - 诊断级别统一为 `level` 字段的 `error`、`warning`、`info`，修复建议统一为 `suggestion`。
  - CLI 的帮助、消息和诊断全部用英文，并按约定修订句式、字面值引用与建议的写法。

不在本次范围内的内容：

- 命令名与选项名（如 `validate` / `arch validate`、`--details`、`--assign`）。只修订它们的说明文字，不改名称，留待以后单独处理。
- 用途不同、名字相同的 JSON 键（如 Review 与 Opt 的 `scope`），以及含义不同的状态取值（如 `not-performed`、`not-run`、`skipped`）。
- 提示词元词汇统一（T17）与模型正文的其他用词修订（T10）。
- 活动 Change `test-change-derived-view`。它依赖被删除的 Views 内容，本次之后将无法通过校验，按用户决定保持不动。

## Impact

- **用户项目**：
  - 升级后 `xirang view`、`xirang arch export` 不再可用；`views/` 文件和 Kind 呈现字段被静默忽略。
  - 记录过“不执行 Opt”的活动 Change，需要手动把 `.quality.json` 中的 `"not_performed"` 改为 `"not-performed"`，否则质量记录读取失败。CLI 不提供迁移工具，也不针对旧值给专门提示；changeset 写明改法。
- **Agent 与脚本**：引用旧错误码、`formal` 取值、`formalFingerprint`、诊断级别 `ERROR` 的提示词、测试和脚本需要改用新名称。生成的写作指导会随 `xirang update` 一并更新。
- **Semantic Browser**：从本仓库移除。拆离后的仓库以本 Change 开始前的 main 提交为基础另建。
- **全局 CLI 与其他工作区**：合并后需要重装全局 `xirang`；基于旧 main 的其他 worktree 在变基后同样受上述改动影响。
