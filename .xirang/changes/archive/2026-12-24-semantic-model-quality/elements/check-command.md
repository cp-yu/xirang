---
entity: element-declaration
identity: check-command
---

## MODIFIED Sections

### Section: Business Logic

Change 校验 SHALL 先识别三分区的记法、操作及 identity 前置条件，再在同一基线上物化完整目标：已初始化且无语义内容时使用有效空基准，分区目录缺失等同该分区没有对象；非空模型无有效唯一根、来源不安全或不可读时不得当作空基准，联合检查 Metamodel、层级、引用、Contract 与任务结构。不能将源文件作为附加模块复制。声明与 Section 可在同一单元共同生效；仅有 Contract 操作时不要求结构操作。Contract 与结构源分别诊断，合并判定。

Section 输入只接受 ADDED、MODIFIED、REMOVED；按宿主与 trim 后区分大小写的标题映射。ADDED 要求该 Section 尚不存在（新 Element 可以新增 Section）；MODIFIED、REMOVED 要求它存在。映射后只检查本次 ADDED、MODIFIED 的完整目标 Section，不只检查修改行。REMOVED 没有目标正文；未改动的旧 Section 不因正文规则阻塞本次 Change。此范围不缩小完整目标的结构与引用校验。

current Semantic Model、Delta、改动投影、校验与交付 SHALL 按同一 Markdown 边界区分操作、Section 和字面示例；结构标记须出现在可承载该结构的位置。Section 正文不能完全为空：去掉 HTML 注释后只剩空白的 Section 报 `SECTION_EMPTY`；段落、列表、表格、代码围栏、非注释的原始 HTML 块与小标题都算内容，不按规范关键词判定。LF、CRLF、CR 不改变判断。Markdown 认出的 HTML 块整体保留，不解释标签，也不跨节点追踪 script、template 或注释状态。校验不改变 current Semantic Model 或归档中的 Markdown 原文。

单项与批量中的 Change 校验 SHALL 对同一份成功编译的 Expected Semantic Model 逐份核对本 Change 绑定记录的 `structure`。按 identity 定位 Element、Kind 或有向 Relationship。已声明存在的对象必须存在，只比较明确指定的字段，显式 `parent: null` 也须相符，`removed: true` 要求对象不存在。未提及对象和未指定字段不受记录约束。无绑定时跳过此项。记录不参与合成目标，current Semantic Model 的校验不读取 Change 记录。

正文长度不是划分 [Section](element:section) 的依据，单项与批量校验 SHALL 不因它产生拆分建议或任何诊断；结构和正文规则仍独立适用。
