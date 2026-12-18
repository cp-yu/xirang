# 制品更短，Propose 的交互成本却更高

`enduring-model-authoring` 的 G11 用 `llmgw/gpt-6.2-sol:high` 对照旧版 `e1a8b5088` 与新版 `4047d8742`。两例分别以独立会话执行 Propose 和 Apply，每格一次。原案例用同一份 `4bffe0002` 项目输入，止于首次实施编辑前；迁移案例实际实施，两份实现各通过相同的 430 组独立检查。

## 分开衡量制品和过程

原案例重作的 Change 从 36,749 缩至 33,346 字符，迁移案例从 8,885 缩至 4,856 字符。两例合计，Propose 工具返回字符从 410,675 降至 365,231，但交互轮次从 40 增至 64，工具调用从 56 增至 111。Apply 均为 30 轮。两阶段合计含缓存 Token 从 2,933,448 增至 4,085,723（+39.3%），不含缓存的输入加输出也增加 20.3%。这些数字不是账单，也没有测量人的阅读时间。

新版原案例反复取回 `workspace-commands` 和预期模型（`hbP/calls.txt` 第 40–41、54–60 行）。可单独对照按需批量查询与逐项重查，固定输入和验证要求，重复测量轮次、累计用量和漏项。现有样本不足以把增量归因于某个查询或指导变动。

## 先消除可重复的首次校验返工

四次 Propose 首次校验都出现 `MISSING_ELEMENT_DEFINITION`。`guidance/references/artifacts/semantic-delta.md` 列出完整声明字段，但只改 Section 时强调用 frontmatter 定位宿主、不写 `operation`，示例是新增声明。`src/core/model/delta.ts` 的 `parseElementDeclaration` 允许此时省略 `kind`，却仍要求非空 `definition`。

可在只改 Section 的说明旁给出最小合法宿主示例，对照首次校验通过率，并核对是否误改声明。这个返工新旧版都有，不能解释两版全部差异，也不是放松校验的依据。

本地证据：工作流 `b132b72b-9284-4128-9072-e968b0a4c599`，`.xirang/exchange/enduring-model-authoring/g11/` 下的 `results.md`、`summary.txt`、`{haP,hbP,maP,mbP}/evidence.jsonl` 和 `check.mjs`。Exchange 不随 Git 提交。
