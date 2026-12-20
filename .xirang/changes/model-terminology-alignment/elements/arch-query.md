---
operation: MODIFIED
entity: element-declaration
identity: arch-query
kind: capability
parent: deterministic-operations
title: Arch Query
definition: Arch Query 定义 `xirang arch query` 的显式语义读取行为：它接受一个或多个稳定 Element identities，确定性返回这些显式请求对象的完整 Element Declarations，并仅在调用方指定 `--contract` 时附加同一批对象的完整 Element Contracts；它不发现影响范围、不展开 children/refinement 或 semantic relationship adjacency，也不接受派生 FQN。
---

## MODIFIED Sections

### Section: Scope and Non-goals

`arch query` SHALL 只读取得显式指定的 当前 Semantic Model 中的 Element 的完整声明及按需请求的自身契约，不发现邻接范围，不根据路径或 FQN 猜测标识。
