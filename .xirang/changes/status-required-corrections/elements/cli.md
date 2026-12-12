---
entity: element-declaration
identity: cli
kind: element
parent: interaction-surfaces
title: "CLI"
definition: "CLI 是息壤的配置与确定性操作界面。它建立和维护息壤工作区、项目配置与所选 Agent 工具集成，提供模型与 Change 查询、状态管理、程序化校验、验证证据持久化及原子状态转换，并投影供 Agent 按需读取的工作指导、模板与 references。它负责可复现的操作和明确的结果与诊断，不替代用户授权或 Agent 的语义判断。"
---

## ADDED Sections

### Section: 按现行格式诊断制品

CLI SHALL 对其实际读取并解析的 Agent 编写制品、Record 和配置按当前格式处理，不转换旧格式、批量重写或推测意图。适用于 Change Plan、四分区 Delta、正式及候选模型源、设计记录、项目及工具配置的共享读取路径；单项、批量、状态、校验及写操作前置读取遇同一格式错误时同等交付。仅在解析或格式校验报错时，诊断携带位置、原因、无法解析的原文片段、与当前格式同源的正确模板和如下提示，不另写一套 Expected 格式：

Repair the artifact using the current template, preserving the original intent. Ask the user only when the intended content cannot be reliably determined.

文本与结构化 JSON 均经 stderr。以解析器保留的节点、源码区间、字节偏移、字段地址及可核实的原始行为定位依据。优先给出最小可证明相关的原文；无法精确归属时只给出可证明相关的最小结构范围并明确标注范围不确定，不从相邻注释或内容猜测。空文件或没有可靠位置时不伪造原文，保留实际错误、修复提示、当前模板及适用的受控修复用法；解码失败用可核实的原始字节表示，不用替换字符冒充原文。缺失字段给出可定位的所在结构，不虚构缺失内容。受控写入附合法入口用法。未发生解析的纯列举不新增解析；成功、合法待办、单纯缺文件、权限、引用、上下文变化或业务门禁失败不附格式修复材料。CLI 生成的内部状态不属于 Agent 源制品，不借此开放对 Quality 等内部文件的手改权限。

全局工具配置无法解析时，保留既有向 stderr 明示并提供安全默认值的读取边界，报告中包含原文、提示和全局 JSON 模板，不把回退值写回损坏文件。项目 YAML 无法解析不返回伪造的有效值。

## MODIFIED Sections

### Section: 统一结果与诊断通道

整个 CLI SHALL 将 stdout 限于请求的数据或必须交付的结果，将警告与错误写入 stderr；成功以退出码 0 表达，失败以非零退出码及具体诊断表达。无返回数据且无警告的成功操作 SHALL 使 stdout 与 stderr 均为空，默认和 --json 模式均不得输出仅为确认成功的消息、{"ok":true} 或 {}。--json SHALL 决定有数据时的编码，诊断也 SHALL 使用结构化 JSON，不重复输出成功/失败 envelope。

查询 SHALL 返回所请求的数据，包括有效的空查询结果；已知缺口作为状态查询的结果表达，不冒充命令执行失败。调用方需要继续引用的新身份、委派上下文 与 Candidate reviewDigest SHALL 作为必要结果返回。完整 Contract、snapshot 与 review projection 的请求范围 SHALL 完整保留，不自动摘要或截断。导出位置、completion script、反馈提交 URL 及必要的手工提交材料 SHALL 按其实际交付职责返回。

CLI SHALL 保留 Semantic Model 的 identity 引用语义、Quality 的提交与范围关联及 Candidate reviewDigest 的精确内容绑定，不以输出精简移除这些机制。

- 一次配置写入成功且无警告：文件完成写入，默认与 --json 的两条输出流均为空，退出码 0。
- 查询没有活动 Change：返回可识别的空集合，退出码 0，不以空 stdout 代替查询结果。
- 查询返回有效配置但发现被忽略的非法配置项：stdout 返回配置，stderr 返回对应警告，退出码仍为 0。
- 写入输入非法：退出码非零，stderr 包含具体原因及适用定位；不在 stdout 再输出错误对象。
- Quality 写入成功：无必要结果时静默，不回显刚提交的完整 opinion 或 success envelope。

### Section: 配置发现与只读检查

CLI SHALL 从 setup 完成引导、顶层 help 及 config 命令提供项目配置入口；config 说明可独立于已初始化项目使用，config project 返回有效值，config check 详细检查并解释配置来源和作用范围。配置检查 SHALL 支持 JSON、聚合独立问题，错误返回 1，仅忽略字段警告返回 0；不修改文件，也不证明 Agent 已执行自然语言要求。

只有 setup 创建项目配置。update 保留原文件，不按版本迁移或修复；不兼容输入须报告，不能静默当作未配置。必要配置引导不作为泛化成功装饰；stdout SHALL 交付请求数据，stderr SHALL 交付警告、错误及必要引导。
