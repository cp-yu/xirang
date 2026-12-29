---
identity: semantic-delta-application
parent: archive
definition: 应用 Semantic Delta 是交付一个 Change 时，将它确定的 Expected Semantic Model 写入 current Semantic Model 的能力。它负责核实写入依据、只改动有差异的模型单元，并在本次交付失败时恢复原件。选择 Change、取得授权和移动归档制品属于 Archive。
---

## Contract

### Section: 交付前核实完整模型

只有[交付归档](element:archive)才把 Semantic Delta 应用到 current Semantic Model。这项操作沿用归档选定的 Change，不单独选择，也没有独立命令。它不执行测试，不改变测试或审查的绑定，不改写[质量记录](element:quality-record)。

基准是实际交付的检出目录中的 current Semantic Model。按 [Semantic Delta 的基准和合成规则](element:semantic-delta)核实基准与合成结果，任一不合格都拒绝交付。

写入前，对照同一份基准处理两个分区的全部 Entry，按实体类别和 identity 找出实际差异。交付与只读 Change 校验共用 Delta 的记法、操作类型和 identity 规则，都对完整的 [Expected Semantic Model](element:expected-semantic-model) 联合校验声明、层级、关系、每份 Contract 和引用。Section 的解释和正文校验范围与预览一致。

交付时逐个核对 Entry 的前提，以下两种情况视为已经生效：

- `ADDED` 的对象已经存在，且语义与要新增的内容相同。
- `REMOVED` 的对象已经不存在。

这两种情况只免除相应的已存在或不存在错误，不要求其他 Entry 也已生效。新增的内容与已有对象不同，或 `MODIFIED` 的对象不存在，仍然拒绝交付。不能把冲突的新增当作修改。

上述检查有一项失败，就指出涉及的语义对象和路径，保留原件，不写入模型、不移动活动 Change。预览和未通过的写入准备都不创建模型目录。

### Section: 写入前复查基准与路径

写入前再次核对 current Semantic Model 的内容指纹和受管路径的安全性，保护准备期间被其他进程改动的原文件。基准已变时，指出相关对象和路径，保留现有模型和活动 Change，拒绝全部写入并提示重新校验。只增加安全的空分区目录不算基准变化。

不同类别即使 identity 相同也分别确定写入位置。目标路径不安全或冲突时，写入前指出相关对象和路径并停止。准备和恢复文件时都使用原路径的各个组成部分。

### Section: 只写实际变化的单元

通过全部交付检查后，只写仍有差异的模型单元。没有 Entry 或全部改动已经生效时，只归档，不重写模型。未涉及的分区和无关单元保持原字节不变。只为实际写入的单元创建所需的目录，不为保留空分区生成 `.gitkeep`。

重写单元只写框架定义的内容，不保留该单元里的[用户元数据](element:model-structure)。成功后可从模型内容重建标识索引。对照 current Semantic Model 和 Change 的活动目录，就能核实写入范围和结果是否符合预期。

- 新建 Contract 时，保留预览所用的[语言要求和原文标记](element:writing)，包括规范标题、identity 和代码记号。不向无关 Section 添加内容。
- Section 写入作者的 Markdown 原文，不是校验时提取的文字。交付后回读的 Section 和示例与预览一致。
- 按 [Delta 的移除规则](element:semantic-delta)写回完整的 Element 或删除整个文件。关系声明和实例按同一 Kind 共同写回，保留未改的定义或实例，移除最后一个实例仍写出空列表；只有声明和全部实例都移除才删除文件。

### Section: 本次交付失败时恢复模型

在同一次调用中，模型写入与后续正式归档共同处理失败。写入或正式移动失败时，撤回本次模型写入，恢复原文件及其权限，保留活动 Change。保留预先存在的模型目录；交付第一个模型时，只撤销本次写入和本次创建的目录，不删除其他进程创建的目录。

归档移动的撤回和恢复失败的处理见 [Archive](element:archive)。这项保证不包括进程终止后的恢复。按[诊断规则](element:results-and-diagnostics)只报告实际发生的警告和错误。

### Section: Key Examples

#### 模型已写入而 Change 仍活动

一个仍活动的 Change 所新增的单元已经写入，内容与预期相同。`xirang check <change>` 和 `xirang model show-diff --change <name>` 都报告重复新增。交付通过其余检查后，只归档，不重写模型文件。若这个 Change 还修改了另一个文件里的 Section，交付只写入后一个文件。若同一 identity 下已有的内容与新增内容不同，则报告冲突，不写入也不归档。

#### 同名与同路径

一个 Element 与一个 Relationship Kind 同名，写入不同路径时分别保留。若实际映射到同一路径，写入前就报告二者和冲突路径。

#### 第一个 Change 的完整性

项目已初始化，尚无模型目录。同一 Delta 声明了定义和 Contract 完整的唯一 Project Root。预览成功但不写模型。通过交付检查后，只凭实际写入的单元就能读回完整模型，无需空分区。非空的结果若无根、有两个根或引用不存在的 Relationship Kind，交付失败，Change 仍活动，模型目录仍不存在。

#### 准备后其他进程创建了空目录

从空集准备交付时，另一进程只创建了空的 `relationships/`。复查时内容没变、路径安全，继续交付。此后即使正式归档失败需要回滚，也保留这个目录。如果另一进程写入了语义内容，或路径变得不安全，则停止，不覆盖。

#### 只有被重写的单元失去用户元数据

`inventory` 和 `billing` 都含有 `owner: supply-chain-team`。本次只改 `inventory` 的一个 Section。交付后，`inventory` 的框架字段和各 Section 符合预期，文件中没有 `owner`；`billing` 的文件逐字节不变。
