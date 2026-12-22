---
entity: element-declaration
identity: change-sync
kind: capability
parent: archive
definition: Change Sync 是交付时将三分区 Semantic Delta 应用于 current Semantic Model 的能力。它编译完整目标、验证并只写实际变化的模型单元，在本次调用内与制品归档共同回滚；它不提供独立 CLI 入口，也不管理 Quality 记录。
---

## MODIFIED Sections

### Section: Target compiler 清空 Contract 时保留 Element Declaration

当 Semantic Delta 以 `REMOVED Sections` 显式删除一个 Element 的全部 Section，且目标中没有剩余、新增或修改的 Section 时，编译器 SHALL 只清除该单元正文中的 Contract，保留同一单元中的 [Element Declaration](element:element-declaration)。

对于 contract policy 为 `optional` 的 Element Kind，序列化后 Element 单元 SHALL 只含 Declaration（declaration-only 单元）；对于 contract policy 为 `required` 的 Element Kind，Target Semantic Model validation SHALL 因 `ELEMENT_CONTRACT_MISSING` 失败。

只有 change-local 显式声明 `REMOVED` Element Declaration Entry，且删除后 containment 与 relationships 等依赖校验通过时（Element 的 Contract 随宿主单元一并删除），atomic writer SHALL 才允许删除整个 Element 单元。

- **全部 Sections 被删除（optional kind）**

  - 当前 Semantic Model 中的 Element 的 Kind contract policy 为 `optional`
  - change 对其全部 Sections 声明精确 REMOVED operation
  - target 没有新增或修改 Section
  - compiler SHALL 保留该 Element 的 Declaration 与稳定 identity
  - SHALL 序列化为只含 frontmatter Declaration 的 declaration-only 单元（正文不含 `## Contract`）

- **全部 Sections 被删除（required kind）**

  - 当前 Semantic Model 中的 Element 的 Kind contract policy 为 `required`
  - target 中该 Element 没有任何 Section
  - Target Semantic Model validation SHALL 返回 `ELEMENT_CONTRACT_MISSING` error
  - sync SHALL 失败且不写入该清空后的 target 状态

- **显式删除 Element Declaration 且依赖校验通过**

  - change-local 对某 Element 声明显式 `REMOVED` Element Declaration Entry
  - 删除后无 surviving descendants、relationships 引用该 identity（Contract 随单元一并删除）
  - atomic writer SHALL 删除整个 Element 单元（Declaration 与 Contract 一并移除）

- **显式删除 Element Declaration 但存在未处理依赖**

  - change-local 声明 `REMOVED` Element Declaration Entry 但该 Element 仍有 surviving children 或 relationships
  - validation SHALL 返回全部 unresolved dependencies
  - MUST NOT 级联删除该 Element 单元

- **删除不完整**

  - 当前 Semantic Model 中的 Element 仍有剩余 Section
  - compiler SHALL 保留该 Contract 正文
  - SHALL NOT 因 Section 数量减少而推断 whole-Contract 或 whole-Element removal

- **删除存在未处理依赖**

  - removed element 仍有 surviving descendants、relationships 或其他 references
  - SHALL 返回所有 unresolved dependencies
  - MUST NOT cascade delete

- **严格 removal**

  - removed element 仍有 surviving descendants 或 relationships
  - SHALL 阻止 sync
  - MUST NOT cascade delete
