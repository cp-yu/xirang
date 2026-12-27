---
entity: element-declaration
identity: workspace-and-configuration
---

## MODIFIED Sections

### Section: 让工作指导与配置一致

所选工具都能使用公共入口 `xirang-common`（下称 `common`）、六个 stage skill、工具支持的 Subagent 制品和适用的[共享 Reference](element:shared-references)。从 `common` 用自然语言选择阶段和直接进入阶段，都能按[工作指导](element:guidance)补齐和复用所需内容。同步只增删改明确登记的受管内容，保留用户自己的分解方法、动态维护方法、skill 和未登记的内容。

框架为模型写作、Decision Record、默认分解方法和默认动态维护方法提供[工作指导](element:guidance)，每条完整规则只有一个来源。同步后，各工具的引用都指向同一版本的可读正文。Build、Explore、Propose 和 Snack 按工作需要读取，不依赖用户级的 `problem-framing` skill。

Agent 按 `common` 的指引取得项目共同背景 `context`。配置说明、查询、校验、Agent 工作台和 `.xirang/hooks.md` 共用同一张[挂接点表](element:extensions)。[Agent 工作台](element:agent-workbench)在各显式读取位置提供指令。共同背景和[各挂接点的追加指导](element:project-config)分别生效。挂接点没有内容时仍使用内置指导。
