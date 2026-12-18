---
entity: element-declaration
identity: instruction-loader
kind: element
parent: deterministic-operations
title: Instruction Loader
definition: |-
  Instruction Loader 是制品写作指导与 Change 上下文的加载能力。它独立承载写作指导源文件读取、制品依赖与完成状态加载，将静态指导供工作面文件投影、动态状态供 status 查询；不生成混合当前配置、状态和静态提示词的指令响应，也不承担目标语义创作。
---

## MODIFIED Sections

### Section: 制品写作指导加载

系统 SHALL 按 Change 制品定义中每个制品的 `guidance` 路径，从安装包内 `guidance/` 读取该制品的写作指导源文件：YAML frontmatter 为制品的 FileDefinition，正文为写作指导与模板。路径 SHALL 以 Node.js path API 相对安装包内的指导目录解析，在 Windows、macOS、Linux 上一致。

- **加载制品写作指导**
  - 定义中的每个制品都有可读的写作指导源文件
  - 系统得到该制品的 FileDefinition、写作指导与模板

- **写作指导文件缺失**
  - `guidance` 指向的文件不存在
  - 系统抛出指明制品与路径的错误，不交付缺失指导

FileDefinition SHALL 明确 purpose、compilationRole、内容边界、写入策略和只读校验。缺少必需边界或写入策略时加载失败，定位制品与字段。按 Definition、Guidance、Template 顺序交付一致的静态指引；配置与 `.before` 附加指导按入口取得，不改变制品定义。可读取指导并不代表前置制品齐备。校验只投影诊断与按需预览，状态写入由显式工作流操作承担。
