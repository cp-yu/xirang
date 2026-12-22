---
entity: element-declaration
identity: semantic-delta
kind: element
parent: change
definition: Semantic Delta 是 Change 中相对于当前 Semantic Model 表达本次演进所引起模型变化的条目集合。它与当前模型共同唯一确定 Expected Semantic Model，区别于对本次实施的安排。
---

## ADDED Sections

### Section: Key Examples

#### 修改现有实体

- 一个现有实体在目标状态中内容变化
- MODIFIED Entry 直接声明其完整目标态而不叙述变化过程

#### 改变 kind 使用 MODIFIED Declaration

- element 的 kind、Definition 或 parent 在相同稳定 identity 下发生变化
- delta SHALL 使用携带完整目标态的 `MODIFIED` Element Declaration
- 该 Element 的稳定 identity SHALL 保持不变

#### identity 变化使用 REMOVED + ADDED

- element 的稳定 identity 本身发生变化
- delta SHALL 使用 `REMOVED` old element 与一个完整 `ADDED` new element
- MUST NOT 使用 `MODIFIED` 改变 identity

#### 禁止 raw extend reconciliation

- skill 指导 delta authoring
- MUST NOT 将 raw LikeC4 `extend` 描述为 canonical operation
- SHALL 指引使用 identity-level 单元记法

## MODIFIED Sections

### Section: 统一操作类型

Semantic Delta 的操作类型 SHALL 只有 ADDED、MODIFIED 与 REMOVED；ADDED 与 MODIFIED 携带对应实体的完整目标内容，REMOVED 只声明需要移除实体的 identity。
