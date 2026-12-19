## Why

现在 Contract 的写法里，还留着三条 OpenSpec 时期的规则，已经和息壤的现状不符：

- **每个 Section 必须包含 SHALL 或 MUST。** 这条要求是早期为了让能力较弱的 Agent 形成规范而加的。可是 Element Contract 本来就是 Semantic Model 中的规范性语义，写进去的内容本身就必须遵守，加不加关键词都一样。强制要求关键词，只会逼出套话：现有模型里 83 段 Key Acceptance Cases 的导语，几乎都是为了通过校验而写的。在中文正文里夹英文关键词，读起来也别扭。
- **Acceptance Case 作为语法结构。** 它的实际含义已经变了：现在它是一种可选的增补示例，用来证明或补足 Contract 中其他 Section 的规则。可解析器仍然为它维护着一整套结构、校验、JSON 字段和 diff 类型，而没有哪项功能真正离不开这些。
- **容器标题 `## Specification`。** 这个标题和 Contract 这个概念名不一致。两者在历史上合并之后，标题一直没有跟着改。

这次把三条规则一起改掉，Contract 的写法就能和概念一致。产品写作指导也能借这个机会补上措辞要求和抽象层级规则，让 Agent 按 Contract 的实际含义来写。

## What Changes

- **取消规范关键词校验**：
  - Section 不再要求包含 SHALL 或 MUST，诊断码 `SECTION_NO_NORMATIVE_KEYWORD` 退役。
  - 原来的“首个 Acceptance Case 之前必须有正文”改为“Section 不能完全为空”：代码块、表格、示例都算内容，只有空白和 HTML 注释不算。
  - 现有内容里的 SHALL 等写法仍然有效，不强制改写。
- **示例改为普通内容（Example）**：
  - 解析器不再识别 `#### Acceptance Case:`。示例只是 `Key Examples` 这个普通 Section 里的正文，用按情境命名的四级标题来写，不加前缀。
  - “示例集中写在 Key Examples 中”只作为写作指导里的约定，校验器不强制检查。
  - 元素 `acceptance-case` 调整为 `example`。
  - **BREAKING**：`arch query`、`candidate` 输出中的 `acceptanceCases` 字段，以及语义 diff 中的 `acceptance-case` 类型都直接删除。
- **容器标题改为 `## Contract`**：
  - **BREAKING**：解析器只认 `## Contract`。遇到 `## Specification`，和遇到其他写在容器外的内容一样，报通用诊断 `UNSUPPORTED_CONTRACT_CONTENT`。
  - 不做新旧双读，也不提供迁移工具。用户项目由 Agent 按诊断提示，把这一行标题全局替换。
- **更新产品写作指导**：
  - 写明“Contract 中的内容都具有约束力”，并要求措辞精确：允许什么、禁止什么要写清楚，承诺要表述确定，取决于情况时写明条件。
  - 补充抽象层级规则：具体的接口细节只写在负责它的 Element 中。
  - 改写示例相关的指导，删掉关键词要求和重复的描述。
- **息壤自身模型直接迁移**：
  - 示例标题和 `Key Examples` 的改名已经提前单独提交。
  - `## Specification` 改为 `## Contract` 会和解析器切换放在同一个提交里完成。
  - 这两步都不改变语义，所以不写进 Semantic Delta。

不在本次范围内的内容：

- Semantic Browser 中解析 Acceptance Case 的展示代码，以及描述它的模型元素。它们会随 Browser 拆出仓库后一起处理。
- 现有正文中的 SHALL、套话导语等旧写法。这些在以后修改相关 Element 时逐步更新。
- CLI 文本与对外命名的统一，以及定义层级与术语表的对齐。这两件事各自作为后续的 Change。

## Impact

- **用户项目**：升级后，含 `## Specification` 的模型文件会解析失败，需要按诊断把这一行标题改成 `## Contract`。不含关键词的 Section 不会再报错。原有的 `#### Acceptance Case:` 内容会被当作普通正文保留。
- **Agent**：按新的写作指导写 Contract，不再需要补 SHALL，也不再需要写导语套话。示例集中写在 Key Examples 中。
- **依赖 JSON 输出的脚本**：`acceptanceCases` 字段和 `acceptance-case` diff 条目没有了，示例文本包含在 Section 的 `body` 和 Section 级 diff 中。
- **Semantic Browser**：示例会显示为普通文本。
