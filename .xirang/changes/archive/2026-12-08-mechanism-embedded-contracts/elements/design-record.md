---
entity: element-declaration
identity: design-record
kind: element
parent: explore
title: Design Record
definition: Design Record 是形成过程中维护当前设计及确认依据的方法。它独立建模以支持 Build、Explore 与 Propose 的记录维护、冲突调和、编译和覆盖检查；包含待确认内容捕获、用户确认、局部更新与交接，不负责结构分解、完整 Change 编写或项目实现。
---

## MODIFIED Sections

### Section: 按写作规则编译细节

从记录编译目标语义时，仅将已采纳、适用的规范内容编成目标承诺，不能将待确认建议或实验事实当作用户决定。编译时 SHALL 区分用于讨论的例子和已确认、适用的规范验收场景。后者不分 Contract 类型，统一写成 `Key Acceptance Cases` 内的 Acceptance Case，原样或以等价的具体形式出现，SHALL NOT 抽象为概括性描述；已确认的数值、时序与例外 SHALL 写进宿主 Contract 的业务机制或例外处理内容，SHALL NOT 换成泛化描述。记录的结构对象 SHALL 编成对应的 Delta 条目，或在正式模型已一致时作为 no-op。

## ADDED Sections

### Section: Key Acceptance Cases

编译后的目标 SHALL 保留已确认场景、数值与结果。

#### Acceptance Case: 具体标签不泛化

记录确认“当前画像为 A、C 时，事件 ABC、ACD 可以入选；事件 AB 不行”，则验收区保留 A、C、ABC、ACD、AB 及各自结果，只写“一个事件覆盖全部当前标签，另一个只覆盖部分标签”不足以覆盖该场景。

#### Acceptance Case: 默认上限不泛化

记录确认每路候选上限 K 可配置、默认 32，则目标机制写明默认值 32，而不是“存在一个可配置上限”。
