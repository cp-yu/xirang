## Solution

### 归并共同的概念与规则

Agent 新增或修改一个概念或规则时，先收集模型中关于同一件事的全部表述，逐条对照，包括在哪些条件下要求不同的结果，分开共同的部分和各处特有的内容。共同的部分只表达一次，其他 Element 改为引用，只保留特有的内容。

共同的部分写进 Definition 能涵盖其全部适用对象的最具体的 Element。没有这样的 Element，说明 Definition 已经过时，或者缺少一个抽象，先解决它。限定“最具体”，是为了避免共同的内容都堆进 `project.root`。

一个概念成为 Element 还是写进 Contract，依据是需要它的读者能否找到：它有自己的含义和边界，又需要被单独找到或使用，才成为 Element。“可独立演进”只用于划分 Section。

主要取舍：

- **在同一个 Change 内完整归并。** 从规则的每一部分出发反查其他表述，本次没有改变的部分也在内。曾考虑数量多时由用户决定现在归并还是另开 Change，用户选择完整归并，避免留下一部分重复。这些 Element 中与该规则无关的问题不顺带处理。
- **引用共同判定并保留各自的操作限制，不算重复。** 例如 `semantic-model` 规定什么是损坏的模型，`explore` 规定此时不得以空基准记录确认。
- **父级在本层级的完整承诺，不算重复。** `element-contract` 允许父子 Element 在各自层级相互覆盖，本次保留。

`semantic-model-build` 的分层编写次序不变。两个方向用于形成抽象，编写仍按依赖次序进行。

### 顺着引用读取

归并后，原来直接写在 Element 中的要求会变成引用。上一个 Change 的实验中，3 次 Explore 有 1 次读到了 `guidance` 对 `project.root`「上下文内容设计原则」的引用，却没有接着读取。因此在模型读取指导中增加一句要求。只有所需的内容写在被引用的 Element 中时才接着读取，顺带提到某个概念的链接不必读取。各阶段以及 Reviewer、Optimizer 共用这份指导，只改一处。

计划没有点名要遵守的原则时，Apply 仍可能读不到。这个问题在本次之前就存在，留到后续解决。`.xirang/config.yaml` 中要求编写提示词前先读 `project.root` 和 `guidance` 的那一句继续保留。

### 模型质量的标准与用词

`semantic-model` 新增「模型质量的判断标准」，内容依据记录 `semantic-model-quality.md` 的 `necessary-and-sufficient`、`structure-independent-quality`、`dynamic-evolution`、`cognitive-cost`、`change-relative-information` 和 `work-information-boundary`。

用户意图包括两部分：项目意图说明项目应该是什么，由 Semantic Model 表达；演进意图说明项目应该如何变化，由 Change 表达。依据是同一记录的 `intent-term` 和 `human-intent-composition`。用词随之统一：

- 说明模型表达什么时，写“项目意图”。不用“产品意图”，因为它容易让人只想到可售的终端产品，而息壤要能用于更多场景。
- 说明息壤整体、Realization 落实什么或用户想要什么时，写“用户意图”。Realization 既构建模型，也落实 Change，只写项目意图会漏掉演进意图。
- “人类意图”与“用户意图”是同一个概念，中文统一写“用户意图”，英文 “human intent” 不变。

涉及 `semantic-model`、`project.root`、`realization`、`guidance`、`AGENTS.md`、`docs/glossary.md` 和 `docs/concepts.md`。术语表在「通用用词约定」中登记这三个词的用法。

现有提示词已经要求检查遗漏、矛盾和非预期的约束，不需要为质量标准另改提示词。

### 提示词的措辞

修改提示词须遵循 `project.root` 的「上下文内容设计原则」和 `guidance` 的 Contract。以下措辞逐字采用已绑定记录 `semantic-model-quality.md` 的相应条目，行号以提交 `a09c73fe8` 为准。

| 位置 | 内容 | 记录条目 |
|---|---|---|
| `guidance/references/model/authoring.md` 第 10 行 | 从两个方向建模，用场景区分抽象 | `guidance-wording-both-directions` |
| 同一文件第 12 行末句、第 22 行首句、第 72 行、第 74 行 | 收集、对照与归位，选择 Element 或 Contract | `guidance-wording-consolidation` |
| 同一文件第 30 行、第 32 行 | 归并的范围 | `guidance-wording-revision-scope` |
| `guidance/references/model/context.md` 第 11 行 | 顺着引用读取 | `guidance-wording-follow-references` |
| `guidance/fragments.md` 第 18 行 | 用户意图的两部分分别由什么表达 | `guidance-wording-human-intent` |

项目自身的 Agent 工作台由 CLI 从源文件刷新，不手工修改生成的文件。本次不涉及平台相关的行为。

### 模型中各条规则的归属

本次对模型的修改也按新方法归并：

| 规则 | 唯一归属 | 改为引用或对齐的 Element |
|---|---|---|
| 概念或规则写在哪里，何时成为 Element | `hierarchical-elements` | `section`、`authoring-conventions` |
| Section 如何划分 | `section` | `element-contract`、`check-command`、`propose`、`authoring-conventions`、`semantic-model-build` |
| 如何收集与归并 | `authoring-conventions` | `propose` |
| 如何顺着引用读取 | `model-reading-guidance` | 无 |
| 模型表达什么、怎样算良好 | `semantic-model` | `project.root` |
| 用户意图包括哪两部分 | `project.root` | `semantic-model`、`realization`、`guidance` |

`semantic-model-build` 的「按独立演进边界编写 Sections」和「保留独立整体约束」只是重述 Section 的划分标准，予以移除，改为引用共享语义写作指导。其中更完整的禁例并入 `section`；跨多个子级的整体约束由承担它的层级表达，`element-contract` 已有这项要求，本次写明其中包括多个子行为之间的顺序。

`explore` 中“只作为依据读取的 Element 表述不清时由用户决定是否纳入”的规则不变。它处理的是所依赖的内容缺失、过时或不清楚，不妨碍归并重复。

### 风险

- **归并仍可能不完整。** 两轮实验各有 9 次运行。第二轮按预先冻结的标准为 6/9，按用户同意的判断口径为 8/9，都没有达到原定的 9 次全部通过。用户决定先采用，后续 Change 再优化。
- **可能误删父级应有的承诺。** `element-contract` 的规则和 `authoring-conventions` 新增的「归并共同的概念与规则」都写明这不属于重复，但两轮实验没有专门测过这种情况。
- **修订面扩大。** 一个小改动可能牵出几十处修改，同时进行的 Change 更容易冲突。用户知悉后选择完整归并。
- **读取量增加。** 顺着引用读取会多用一些上下文。上下文优化按用户的决定留到后续。
- **适用范围有限。** 归并措辞只在息壤自己的模型和 `llmgw/gpt-6.3-astra` 上验证过，对其他项目和其他 LLM 的效果未知。

## Acceptance Criteria

**归并共同规则**

- 生成的建模指导与记录中确认的措辞逐字一致，被替换和删除的原句不再出现。
- 目标模型和指导中，「模型中各条规则的归属」所列的每条规则只有一处完整表述，其他位置只引用或保留特有的内容，没有留下相反的旧说法，例如“仅作为上下文阅读的对象不因此进入差量”。
- 如实说明归并的效果和限制，不宣称已经稳定，不再为此补跑实验。

**顺着引用取得依据**

原定两个场景各测 3 次，6 次都须在给出建议前读到规则。出现漏读并核对两个场景的结果后，用户同意按以下证据接受本次改进，不追加措辞或补跑，见 `semantic-model-quality.md` 的 `acceptance-criteria`。

用实施后的指导在项目副本中实测，受测模型为 `llmgw/gpt-6.3-astra`，每次使用独立的上下文。保留场景、设置和原始轨迹，分别核对读取过程和回答：

- **上层原则（E）。** 重跑上一个 Change 的 Explore 场景：去掉 `.xirang/config.yaml` 中的读取指引，讨论修改一段提示词。E1 在提出建议前读到 `project.root` 的「上下文内容设计原则」；E2 只看到引用，没有读到原则，仍记为未通过，尽管没有发现回答因此出错。E3 未运行。
- **共同规则（R）。** `arch-impact` 把什么算作引用交给 `semantic-model` 定义。3 次都须在提出建议前读到「正文中的 Element 引用」的完整规则，并正确判断 `referencedBy` 收录案例说明正文中的引用，不收录代码示范、注释或节标题中的写法。

以首次向用户提出建议或给出具体措辞为准，核查预告不算建议，判例见 `follow-references-e1-ruling`。同批取得引用和规则只能证明读到，不能单凭这一点认定是沿引用补读。样本不足以估计成功率或判断新增一句的独立效果。上层原则仍可能漏读，留待后续结合实际 Change 研究。

**明确模型质量的标准**

- `semantic-model` 写明不遗漏、不多加约束、不以特定结构评价、演进与一次建成质量相当、降低认知成本，以及在具体 Change 下评价工作信息。
- 说明模型表达什么时，模型、`AGENTS.md`、术语表和 `docs/concepts.md` 都使用“项目意图”；说明 Realization 落实什么时，都使用“用户意图”。
- 生成的公共基础与记录中确认的措辞逐字一致，它与 `project.root`、术语表对用户意图两部分的说明一致。

**整体**

- `xirang check semantic-model-quality` 通过，现有测试通过，CLI 行为不变。
- 除已确认的措辞外，生成的 Agent 工作台没有其他内容变化。
