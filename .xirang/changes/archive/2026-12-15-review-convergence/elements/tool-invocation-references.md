---
entity: element-declaration
identity: tool-invocation-references
operation: MODIFIED
kind: capability-specification
parent: agent-tool-integration
title: "Tool Invocation References"
definition: "Tool Invocation References 定义 workflow 引用在不同工具表面上的渲染规则：通过显式工具表面元数据渲染用户可调用 workflow 引用，缺少精确语法时使用中性 skill invocation 文案，不通过字符串猜测生成引用。"
---

## ADDED Sections

### Section: Scope and Non-goals

工作流调用引用 SHALL 按已登记的阶段、工具能力与实际交付名称呈现可用的 skill 入口和参数。引用只给出定位与调用方法；阶段授权和设计裁决由 common 与相应阶段处理。

### Section: Business Logic

生成器 SHALL 只转换 skill 源中显式标记且已登记的阶段引用，按 `workflowId` 查同一清单中的 `skillDirName`，区分入口引用和附带实参的调用。使用工具元数据指定的语法：Codex 为 `$<skillDirName>`，Claude Code 为 `/<skillDirName>`，Pi 为 `/skill:<skillDirName>`；没有明确语法时使用含实际 skill 名的中性表述。参数在 Markdown 渲染后仍可见。阶段 identity 和交付名称各有唯一来源，不从标题或阶段名拼接。

common 按显式映射定位阶段 skill，阶段入口以已登记的 common 标识补足依赖，使用所在工具发现的位置或生成面明确给出的路径，保留已选阶段。Windows、macOS、Linux 按工具路径元数据通过 Node.js 路径 API 定位；内置 reference 仍从项目根定位。用户以自然语言表达意图时不需再输入调用语法。

同一工作面的引用和完整交接指令 SHALL 在触发条件、动作、实参与权限上相符。工具中立的 Apply 归档交接只在 `.xirang/references/apply/output.md` 维护：实施完成且用户已请求归档时进入 Archive，未授权时末句给出实际的 `xirang-archive-change` skill 名称和当前 Change 名，不列工具专属快捷命令。Propose 的设计问题交接只由其阶段 skill 说明：可直接裁决的留在本阶段，需要探索时在同一 Change 已授权范围内返回 Explore，解决后继续；未决时暂停依赖该决定的写入。用户保留设计修改的决定权。交接均用句子表达，所需授权按 common 判断。

### Section: Edge Cases and Exception Handling

未登记的阶段标记、错误地附带参数的 `skill` 标记与普通文本 SHALL 原样保留。只按显式标记语法处理，不推测任意 Markdown 代码、转义或嵌套示例的作者意图。无精确工具语法时不虚构命令。生成内容可用不保证所有模型在所有客户端和会话中必然遵循。

### Section: Key Acceptance Cases

调用引用 SHALL 能定位实际安装的入口并保留动作和权限边界。

#### Acceptance Case: 同一标记与未知阶段

Pi 上 `[[skill:explore]]` 显示 `/skill:xirang-explore`，Codex 显示 `$xirang-explore`，Claude Code 显示 `/xirang-explore`；OpenCode 提示具名 `xirang-explore` skill。`[[skill:explore-extra]]`、`[[skill:explore demo]]`、`[[invoke:archive-preview <change-name>]]` 与普通文本原样保留。

#### Acceptance Case: 交付名与可见参数

工具原生调用标记 `[[invoke:archive <change-name>]]` 使用 `xirang-archive-change` 而非拼接名称，渲染后可见 `<change-name>`。同一工具上的 Apply 仅获实施授权，完成 demo 后末句中性提示 `xirang-archive-change` 与 `demo`，不自行归档。

#### Acceptance Case: 返回探索不新增权限

OpenCode 中用户已授权 demo 的 Propose。需判断设计可行性时返回 Explore，无须先请用户批准阶段切换；改变已确认设计前仍先取得批准。只授权 Explore 时，定位到 Propose 入口也不开始起草。

#### Acceptance Case: 跨平台补齐依赖

Windows 与 POSIX 工具安装目录分隔符不同，直接进入 Apply 时均按对应元数据找到 common，补齐后继续 Apply，能从项目根读到同一份输出指导。

## REMOVED Sections

### Section: Workflow 引用 SHALL 通过显式工具表面元数据渲染

### Section: 公共 skill 与阶段 skill 的定位
