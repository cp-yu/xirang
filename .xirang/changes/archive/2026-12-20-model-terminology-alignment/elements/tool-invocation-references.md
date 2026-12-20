---
operation: MODIFIED
entity: element-declaration
identity: tool-invocation-references
kind: capability
parent: agent-tool-integration
title: Tool Invocation References
definition: Tool Invocation References 定义 workflow 引用在不同工具中的渲染规则：根据显式声明的工具调用元数据渲染用户可调用 workflow 引用，缺少精确语法时使用中性 skill invocation 文案，不通过字符串猜测生成引用。
---

## MODIFIED Sections

### Section: Business Logic

生成器 SHALL 只转换 skill 源中显式标记且已登记的阶段引用，按 `workflowId` 查同一清单中的 `skillDirName`，区分入口引用和附带实参的调用。使用工具元数据指定的语法：Codex 为 `$<skillDirName>`，Claude Code 为 `/<skillDirName>`，Pi 为 `/skill:<skillDirName>`；没有明确语法时使用含实际 skill 名的中性表述。参数在 Markdown 渲染后仍可见。阶段 identity 和交付名称各有唯一来源，不从标题或阶段名拼接。

common 按显式映射定位阶段 skill，阶段入口以已登记的 common 标识补足依赖，通过所在工具按名称发现 skill，保留已选阶段。Windows、macOS、Linux 按工具路径元数据通过 Node.js 路径 API 定位；内置 reference 仍从项目根定位。用户以自然语言表达意图时不需再输入调用语法。

同一 Agent 工作台的引用和完整交接指令 SHALL 在触发条件、动作、实参与权限上相符。工具中立的 Apply 归档交接只在 `.xirang/references/apply/output.md` 维护：实施完成且用户已请求归档时进入 Archive，未授权时末句给出实际的 `xirang-archive-change` skill 名称和当前 Change 名，不列工具专属快捷命令。Propose 的设计问题交接只由其阶段 skill 说明：可直接裁决的留在本阶段，需要探索时在同一 Change 已授权范围内返回 Explore，解决后继续；未决时暂停依赖该决定的写入。用户保留设计修改的决定权。交接均用句子表达，所需授权按 common 判断。
