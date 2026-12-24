---
entity: element-declaration
identity: semantic-model-build
---

## MODIFIED Sections

### Section: 按 BFS 语义层编写 Candidate

Semantic Model Build SHALL 依次编写 Metamodel、Element Declarations 与 hierarchy、Element Contracts、Relationships；每个 Declaration SHALL 在对应 Contract 之前完成完整 Definition，并在每层完成后执行针对该层的 Agent 检查。内容的组织、归并与 Section 的划分遵循[共享语义写作指导](element:authoring-conventions)。

- **中间层尚不完整**

  - required Contracts 尚未在 Declaration 层之后写入
  - Build 不对故意不完整的中间状态要求完整 candidate check

## REMOVED Sections

### Section: 按独立演进边界编写 Sections

### Section: 保留独立整体约束
