---
operation: MODIFIED
entity: element-declaration
identity: instruction-loader
kind: element
parent: deterministic-operations
title: Instruction Loader
definition: Instruction Loader 是制品写作指导与 Change 上下文的加载能力。它独立承载写作指导源文件读取、制品依赖与完成状态加载，将静态指导供 Agent 工作台文件投影、动态状态供 status 查询；不生成混合当前配置、状态和静态提示词的指令响应，也不承担目标语义创作。
---

## ADDED Sections

### Section: 向 Agent 工作台交付静态制品指导

制品定义、写作指导与模板 SHALL 从各制品的写作指导源文件投影到 skill/reference，供工作流按当前制品需要读取。semantic-model 的三分区差量制品 ID 为 semantic-delta，其完整静态指导交付到项目根 `.xirang/references/artifacts/semantic-delta.md`；Propose、Snack 及共享 Delta 编写入口读取该文件；该文件固定包含 `semantic-delta.before` 读取指令。

静态交付 SHALL 不嵌入某个 Change 的实时完成状态、当前项目配置或 hook 内容；这些数据分别由 status 与 config project 获取。写作指导加载失败 SHALL 保留带路径的具体诊断，不静默交付缺失指导。

- 为 Propose 与 Snack 生成 Agent 工作台指导：差量指导入口指向可读的 `.xirang/references/artifacts/semantic-delta.md`，hook 点使用同名制品 ID（`semantic-delta.before`）。

## REMOVED Sections

### Section: 向工作面交付静态制品指导
