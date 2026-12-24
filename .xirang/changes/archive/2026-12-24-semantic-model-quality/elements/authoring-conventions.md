---
entity: element-declaration
identity: authoring-conventions
---

## ADDED Sections

### Section: 从两个方向形成抽象

Agent SHALL 从整体和具体要求两个方向形成抽象，使两者相互校正：

- 从整体出发，在每个抽象层级明确整体承担什么职责、各部分如何贡献。
- 从具体要求出发，归纳它们共有的概念与规则。

归纳出的概念在结构中没有位置，或者结构中的职责没有具体要求支撑时，对照用户意图重新审视两者。明确各个抽象及其关系之后，再用层级表达精化，用 [Relationships](element:relationships) 表达协作与约束。

不同的抽象都符合已知要求，却会使项目承诺实质不同的行为时，构造能够区分它们的场景，依据用户意图决定。仍无法决定时，请用户说明该场景中应当发生什么，而不是请用户在抽象概念之间选择。

### Section: 归并共同的概念与规则

Agent SHALL 在新增或修改一个概念或规则时，归并模型中关于同一件事的表述，初次建模时同样适用：

1. 收集模型中关于同一件事的全部表述，不限于正在修改的 Element。
2. 逐条对照，包括它们在哪些条件下要求不同的结果，分开共同的部分和各自特有的内容，并判断共同的部分是否来自一条模型还没有表达的上层意图。
3. 共同的部分只表达一次，写在[概念与规则的归属](element:hierarchical-elements)所确定的位置。其他 Element 引用它，只保留自己特有的内容。

归并 SHALL 在同一个 Change 内完成。对概念或规则的每一部分，包括本次没有改变的部分，都要查出重复表述它的其他 Element。只移除重复，保留每个 Element 增加的内容，不顺带处理其中与此无关的问题。

以下内容不算重复：

- 引用共同的判定，并保留各自不同的操作限制。
- 父级在本层级的完整承诺。父子 Element 在各自层级如何表达，遵循 [Element Contract](element:element-contract)。

## MODIFIED Sections

### Section: 模型演进中的目标表达

Agent SHALL 先依据预期改进识别必须修改的 Element。沿层级、类型化关系、显式引用和搜索结果追查对象内外的影响，包括定义变化的使用方、规则与示例的相互影响。重审抽象层次和职责归属；为层级不能表达的实际协作、依赖与约束维护 [Relationships](element:relationships)，不从链接增减推断关系。

在这些必须修改的对象内同步维护过时、不完整或不协调的语义与组织。归并本次新增或修改的概念与规则时，重复表述它们的其他 Element 同样需要修改。审阅时说明额外修订。表达准确且适合本层时沿用原文，包括用户原话。迁移、合并、拆分与移除时逐一辨别承诺是转移还是终止；保留仍适用的条件、数值、例外、时序与已确认示例。重构或文件删除不授权取消承诺。

### Section: 整体与局部

Agent SHALL 按 [Semantic Model](element:semantic-model) 的归属标准判断一项意图是否由模型表达，包括不直接呈现给产品使用者的设计原则。Change 决定哪些语义需要变化，目标模型中各对象的职责决定如何组织、详略和主次。以不了解本次变更的读者视角联合审阅每个受影响 Element 的声明与契约，核对读者会理解的主要职责、对整体的贡献及各项承诺的相对重要性。

沿 [层级](element:hierarchical-elements) 按需精化，概念与规则写在哪里按其中的「概念与规则的归属」决定；Contract 按 [Section](element:section) 的标准划分。identity 的命名、改名与 Definition 的开头遵循 [Element Declaration](element:element-declaration)，使读者能从名称与 Definition 判断是否展开其下的分支。复用已有的概念、规则和行为。依赖其他 Element 的语义时使用[模型的引用记法](element:semantic-model)，以自然的标签及上下文说明借用什么、如何适用。当前层级的承诺仍须独立可判断。命令、路径、字段名等具体细节写在负责它的 Element 中；其他位置引用概念或链接该 Element，只在承诺或示例依赖确切值时重复该值。
