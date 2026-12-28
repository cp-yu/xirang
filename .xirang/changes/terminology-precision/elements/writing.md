---
operation: MODIFIED
entity: element-declaration
identity: writing
definition: "写作是编写 Semantic Model、Change 制品与 Decision Record 时共同遵循的要求，使内容脱离讨论过程仍能读懂，同一事物沿用同一个术语，修订之后仍然准确。怎样表达模型的语义由模型写作规定，怎样形成一个 Change 由 Change 写作规定，单份文档包含什么、怎样算有效由该文档规定。"
---

## ADDED Sections

### Section: 使用模型已有的术语

Semantic Model 已有术语的事物，Agent 编写内容和与用户交流时都使用模型的术语，自己的表述也不另起说法。用户使用别的说法时，告诉用户两者怎样对应，解释时仍用[用户熟悉的说法](element:agent)。不清楚是否指同一事物时，先询问用户。

以当前工作所依据的模型为准。活动 Change 改用了新的术语时，依据 [Expected Semantic Model](element:expected-semantic-model)；Build 中依据正在编写的 [Candidate](element:candidate)。

沿用原文（包括用户的原话）时，保留句子，只把指同一事物的其他说法换成模型的术语。以下内容保留原词：

- 作为依据引用的用户原话，例如 [Decision Record](element:decision-record) 中的确认原文。
- 用户确认过的具体修改。

这项要求适用于所有阶段和 Build，不取决于启用了哪些扩展。它只要求与模型一致，模型的术语是否符合业内用法，由可选的[术语扩展](element:terminology-extension)核对。

### Section: Key Examples

#### 用户换了一个说法

模型把设备与主机的一次通信称为“会话”。用户说“主机每次通话时告知一次”。写进模型的是“主机每次会话时告知一次”，并告诉用户“通话”对应模型中的“会话”。Decision Record 引用用户这句话时仍写“通话”。

#### 在另一个 Element 中提到同一事物

模型已把流程中的执行单位称为“节点”。编写描述执行顺序的 Element 时，Agent 仍写“节点”，不改称“位置”。

#### 相近的说法指不同的事物

模型中的“欠压保护”指电池电压低于阈值时停止工作。用户说“突然断电时把没写完的事件存好”。两者的触发条件不同，不写成“欠压保护”。
