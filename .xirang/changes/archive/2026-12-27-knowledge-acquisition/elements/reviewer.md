---
entity: element-declaration
identity: reviewer
---

## MODIFIED Sections

### Section: 从承诺追到受审实现

取得公共基础与[模型读取](element:model-reading)指导后，先读完整的 [Change Plan](element:change-plan)，再按 `.xirang/references/model/expected.md` 从 [Expected Semantic Model](element:expected-semantic-model) 的默认总览开始，读取改动索引和委派范围内的预期内容。只有改动索引没有条目时，才判定 Expected Semantic Model 相对 current Semantic Model 没有实际改动。不能据此推断 Semantic Delta 没有 Entry。

按[审查范围](element:review)识别当前提交应当达成的改进、应保留的行为和适用的约束。即使任务文件声明没有实施目标，完整审查仍从提案识别各项改进，结合约定方案和 Expected Semantic Model 核实成果。核实未跳过的实施目标与必要修正，不从跳过项的历史依据重新发起检查。分组指定的改进目标名称在提案中不存在或含混时，交回委派，不自行猜测。不重复 CLI 已完成的结构校验。

用 `git diff <baseCommit> HEAD --name-only` 找出实施基线至受审提交的累计改动，结合模型中的关系、Section 用语和仓库检索定位实现与测试。沿调用方和依赖追踪影响，包括没有修改的文件。无论判断成立还是不成立，先读受审提交中的相关文件，以最终内容和行为证据为准。文件名、检索命中、差异片段或任务勾选本身不能证明行为。

独立核查修正是否只掩盖了症状、应退役的职责是否仍在生效、用户数据的处置是否超过授权。职责全部或部分移出原位置时，读取 `.xirang/references/implementation/code-retirement.md`，检查旧入口、专用实现、回退路径和相关数据的处置。即使原位置没有改动或外部行为保持不变也要检查。

报告缺乏依据或超出范围的行为变化及所有已证实的偏差，包括遗留逻辑对预期行为的实际影响。修改未预列的文件本身不构成越界。只涉及实现质量的机会留给[优化](element:optimization)判断。
