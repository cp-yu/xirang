---
entity: element-declaration
identity: model-authoring
---

## ADDED Sections

### Section: 归并共同的语义

新增或修改语义时，归并模型中关于同一件事的表述。初次建模时同样适用。

1. 收集模型中关于同一件事的全部表述，不限于正在修改的 Element。
2. 逐条对照，包括它们在哪些条件下要求不同的结果，分开共同的部分和各自特有的内容，并判断共同的部分是否来自一条模型还没有表达的上层意图。
3. 共同的部分只表达一次，写在[语义的归属](element:hierarchical-elements)所确定的位置。其他 Element 引用它，只保留自己特有的内容。

修订语义时，在整个 Semantic Model 中找出相关的语义，完整对照后再判断它们有哪些共同的部分。对照涵盖共同决定结果的全部条件、规则和例外。在同一个 Change 内归并全部共同内容，包括本次没有改变的部分。归并只移除重复，保留各处特有的内容。不能仅因归并涉及某个 Element 就顺带扩大修订；其他改善机会按[动态维护](element:model-maintenance)另行判断。

以下内容不算重复：引用共同的判定，并保留各自不同的操作限制；父级在本层级的[完整承诺](element:element-contract)。

## MODIFIED Sections

### Section: 从两个方向形成抽象

从整体和具体要求两个方向形成抽象，使两者相互校正：

- 从整体出发，在每个抽象层级明确整体承担什么职责、各部分如何贡献。
- 从具体要求出发，归纳它们共有的语义。

归纳出的语义在结构中没有位置，或者结构中的职责没有具体要求支撑时，对照用户意图重新审视两者。明确各个抽象及其关系之后，用[层级](element:hierarchical-elements)表达精化，用 [Relationships](element:relationships) 表达层级不能表达的协作、依赖与约束。不根据链接的增减推断关系。

不同的抽象都符合已知要求，却会使项目承诺实质不同的行为时，构造能够区分它们的场景，依据用户意图决定。仍无法决定时，请用户说明该场景中应当发生什么，而不是请用户在抽象概念之间选择。

### Section: 编写 Contract

内容写在哪个 Element、是否成为独立的 Element，按[语义的归属](element:hierarchical-elements)决定；怎样划分 Section，见 [Section](element:section)；一项意图是否属于模型，见 [Semantic Model](element:semantic-model)。

- 复用模型已有的语义。依赖其他 Element 的语义时，用自然的标签链接到它，并说明借用什么、如何适用；本层的承诺仍要能够独立判断。
- 命令、路径、字段名等具体细节写在负责它的 Element 中。其他位置只在承诺或示例依赖确切值时重复该值。
- 规则需要具体情境才能讲清时，写[示例](element:example)：说明条件与可观察的结果。除非精确的表示本身就是承诺，不规定实现结构、排版、标题顺序、完整例句或测试的划分。
- 示例代码写在代码围栏中。普通段落按正文理解，不按 HTML 标签推断意图。

## REMOVED Sections

### Section: 归并共同的概念与规则
