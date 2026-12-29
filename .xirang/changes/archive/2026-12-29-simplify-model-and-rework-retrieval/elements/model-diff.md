---
identity: model-diff
operation: ADDED
parent: model-reading
definition: 模型差异是一个活动 Change 的 Expected Semantic Model 相对 current Semantic Model 实际发生的变化。差异摘要用于核对对象、范围和数量，具体差异用于判断改变了哪些内容，两者都区别于完整的项目规范。
---

## ADDED Sections

### Section: 比较范围与对象定位

`xirang model show-diff --change <name> [identities...] [--summary] [--json]` 必须指定活动 Change。对同一基准按[完整预期模型](element:expected-semantic-model)和[模型相等规则](element:model-structure)即时比较，给出 Change 名。不写项目文件或持久化报告，不代替 `xirang check <change>`。

默认返回全部实际变化的具体差异。`--summary` 只取差异摘要和计数。两种方式都可以给出一个或多个标识，只按参数顺序比较所选对象自身，不附子级或关联关系。不变的对象标为 `UNCHANGED`，不附其内容，不计入变化数。

- 在两个模型的并集中定位 Element 或 Relationship Kind，可以查已移除项。跨类别同名时，要求用 `element:<identity>` 或 `relationship-kind:<identity>` 消歧，诊断的结构化字段列出候选。两侧均不存在时，指出请求的标识并建议实际存在的相近标识。任一项不能确定时整批失败。
- Relationship 实例不作位置参数，变化按完整的有向三元组列入整体差异。不能因为所属文件有变化就判定声明改变。
- 不能形成有效的预期模型时只给诊断，不给部分结果。文本与 JSON 的对象、操作、计数和诊断一致，按[结果与诊断](element:results-and-diagnostics)区分成功与失败。

### Section: 差异摘要与计数

在所选范围内按类别和标识区分对象，列出新增、修改和移除，文本说明操作标记，不附正文或存储位置。标为修改的对象至少有一项实际变化。

- Element 列出变化的声明字段名和各个变化的 Section 标题及操作类型。只改 Section 也算修改该 Element，声明未变，改动字段列表为空。只有父级发生变化时才列父级信息。新增只列新父级，移除只列原父级，改挂同时列出两者，Project Root 标明没有父级。
- Relationship Kind 列出改动的字段名。Relationship 只列操作类型和完整的有向三元组。

计数包括改动对象总数、新增、修改、移除各自的对象数，以及新增、移除或改挂的 Element 合计数（`parentChanges`）。每个对象只计一次，零值也列出。没有实际改动时明确说明，变化列表为空，各项计数为零。差异摘要为空不代表 Semantic Delta 没有 Entry。

### Section: 具体差异的原文与上下文

具体差异包含差异摘要的信息，另给变化的内容。始终标明对象、字段或 Section 标题。未变化的字段及 Section 不附原文；需要完整语义时按[模型读取](element:model-reading)另取。

- 文本中新增给出完整新内容，移除给出完整原内容，包括新增或移除的整个 Element 的声明和 Contract。修改已有 Section 或多行字段时，逐行区分原文与新文，保留变化行前后各 3 行，重叠上下文合并，未变行只列一次。每个 Section 只列一次标题，按预期顺序列出有变化的 Section，再列已移除的 Section。不忽略空白变化。
- JSON 直接提供变化字段与 Section 的完整前后原文，不内嵌格式化差异。新增没有原值，移除没有预期值，空集合与未提供字段不同。

### Section: Key Examples

#### 同一份声明不等于同一条关系

`git-extension` 以 `extends` 分别指向 `apply` 和 `archive`。活动 Change `demo` 移除前一条关系。`xirang model show-diff --change demo --summary` 给出被移除的完整三元组，`xirang model show-diff --change demo apply extends` 则说明二者自身都没有改变。`xirang model list-relationships --element git-extension --direction out --relationship-kind extends --change demo` 只列出指向 `archive` 的一条。

#### 对象数不是 Section 数

一个 Change 修改 `element-retrieval` 的 `definition`，新增 `test-entity` 和它的两个 Section，移除一条 Relationship。差异摘要列出三个对象、`element-retrieval` 改动的字段名 `definition`、两个标为新增的 Section 标题和一条移除的有向三元组，不带正文。

#### 只改一个 Section 的一行

一个 Element 有 15 个 Section，只修改其中一个的第 8 行。差异摘要标为修改，声明未改动，只列这一个 Section，父级改动数为 0。若这一节有 15 行，文本只给第 5 至 11 行的上下文和修改，JSON 给这一节完整的前后原文，均不附其他 14 节。在 `semantic-delta` 有 9 个 Section 的模型中，若只改它的 Definition，这 9 个未改动 Section 都不附带。

#### 只改末尾的空格

给单行 Definition 的末尾，或多行 Definition 最后一行的末尾，加两个空格。文本分别列出原行和新行，后者保留两个空格。JSON 中原值与预期值也相差这两个空格。

#### 跨类别同名

`review` 既是 Element 又是 Relationship Kind 的 identity。`xirang model show-diff --change demo review` 非零退出，列出 `element:review` 和 `relationship-kind:review`。

#### 范围与详略独立

`xirang model show-diff --change demo` 返回全部具体差异。追加 `apply propose` 只比较这两个 Element；改为追加 `apply --summary` 时只给 `apply` 的差异摘要与计数。若只给 `apply` 增加一个标签，差异摘要标出 `tags`，具体差异才给出集合内容。

#### 层级位置和改动计数

在 `store` 下新增 `inventory`，把 `billing` 从 `store` 改挂到 `accounts`，再从 `tools` 下移除 `report`，其余归属不变。差异摘要为三者分别列出新父级、原父级和新父级、原父级，父级改动数为 3。仅选 `store` 不因此报告它自身被修改。
