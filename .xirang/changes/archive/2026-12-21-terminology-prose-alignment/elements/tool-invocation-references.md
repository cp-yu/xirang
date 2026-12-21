---
entity: element-declaration
identity: tool-invocation-references
kind: capability
parent: agent-tool-integration
title: Tool Invocation References
definition: Tool Invocation References 规定如何把已登记的阶段引用呈现为各工具实际可用的 Skill 调用或具名提示，保留参数和授权边界。
operation: MODIFIED
---

## MODIFIED Sections

### Section: Business Logic

只转换 Skill 源中显式标记且已登记的阶段引用。按阶段标识查同一条目登记的 Skill 名称，区分入口引用和带实参的调用。阶段标识与交付名称各有唯一来源，不从标题或阶段名拼接。若名称为 `<name>`，Codex 使用 `$<name>`，Claude Code 使用 `/<name>`，Pi 使用 `/skill:<name>`。没有明确语法时按实际名称指明 Skill。参数在 Markdown 渲染后仍可见。

公共入口按显式映射定位阶段 Skill，阶段入口以已登记的公共标识补足依赖。工具按名称发现所需 Skill，保留已选阶段。Windows、macOS 和 Linux 均按 [工具安装位置](element:tool-paths) 找到入口，从项目根定位内置指导。以自然语言表达意图时无须再次输入调用语法。

同一 Agent 工作台的引用和完整交接指令在触发条件、动作、实参与权限上相符。工具中立的 Apply 归档交接只在 `.xirang/references/apply/output.md` 维护：实施完成且用户已请求归档时进入 Archive，未授权时末句给出实际的 `xirang-archive-change` Skill 名称和当前 Change 名，不列工具专属快捷命令。Propose 的设计问题交接只由其阶段 Skill 说明：可直接裁决的留在本阶段，需要探索时在同一 Change 已授权范围内返回 Explore，解决后继续；未决时暂停依赖该决定的写入。用户保留设计修改的决定权。交接均用句子表达，所需授权按公共授权规则判断。
