---
"xirang": patch
---

**BREAKING**：Decision Record 的文件头使用 `entity: decision-record`，正文使用 `schemaVersion: 5`，不再保存 `relatedIdentities` 或模型快照。旧格式不能直接读取，原件不会自动改写。格式诊断按完整文档、创建输入或更新补丁指向对应模板。

对第 4 版活动记录，先用 `xirang record repair <filename> --json` 取得原件和摘要。按现行模板准备完整候选，保留原指纹、绑定、上下文、条目和结构，不补造提交标识。用 `xirang record repair <filename> --digest <digest> --from <candidate>` 提交。迁移不等于复核，不改写归档或已审阅的 Build 来源。

统一 Agent 工作台中 Agent 与 Subagent 的委派称谓，保留各角色的职责、工具权限和交接协议。
