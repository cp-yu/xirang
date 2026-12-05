---
entity: element-declaration
identity: validation-commands
kind: capability-specification
parent: deterministic-operations
title: Validation Commands
definition: Validation Commands 是顶层 validate 的确定性校验能力。它支持活动 Change 与 Element Contracts 的单项、批量和类型选择，联合验证完整目标模型与任务结构，并按显式请求呈现共享编译器的差异预览；它只报告问题，不修改规范来源或生成持久审阅制品。
---

## MODIFIED Sections

### Section: Business Logic

Change 校验 SHALL 先识别四分区的记法、操作及 identity 前置条件，再在同一基线上物化完整目标：已初始化且无语义内容时使用有效空基准，分区目录缺失等同该分区没有对象；非空模型无有效唯一根、来源不安全或不可读时不得当作空基准，联合检查 Metamodel、层级、引用、Contract 与任务结构。不能将源文件作为附加模块复制。声明与 Section 可在同一单元共同生效；仅有 Contract 操作时不要求结构操作。Contract 与结构源分别诊断，合并判定。

Section 输入只接受 ADDED、MODIFIED、REMOVED；按宿主与 trim 后区分大小写的标题映射。ADDED 要求该 Section 尚不存在（新 Element 可以新增 Section）；MODIFIED、REMOVED 要求它存在。映射后只检查本次 ADDED、MODIFIED 的完整目标 Section，不只检查修改行。REMOVED 没有目标正文；未改动的旧 Section 缺少关键词不阻塞本次 Change。此范围不缩小完整目标的结构与引用校验。

Formal、Delta、预览、校验与交付 SHALL 按同一 Markdown 边界区分操作、Section、Acceptance Case 和示例；结构标记须出现在可承载该结构的位置。规范正文只取 Section 自身在首个案例前的 Markdown 正文文字，其中须有独立大写单词 SHALL 或 MUST；仅有 MAY 不满足。首行或后续正文行均可，包括仅有 `**Constraint**: The system MUST ...` 的情形。围栏、代码示例、原始 HTML 节点、链接地址和链接标题不提供关键词；链接标签的正文可以。围栏后的真实正文仍计入。LF、CRLF、CR 不改变判断。Markdown 认出的 HTML 块整体保留，不解释标签，也不跨节点追踪 script、template 或注释状态。用于校验的文字不替代 Formal 或归档中的 Markdown 原文。
