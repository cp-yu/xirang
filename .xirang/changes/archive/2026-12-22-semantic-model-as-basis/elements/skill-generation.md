---
operation: MODIFIED
entity: element-declaration
identity: skill-generation
kind: capability
parent: agent-workbench-projection
definition: 公共与阶段 Skill 交付是把公共与阶段的工作指导生成为合法 skill 制品的能力。它负责 common 与六个阶段 skill 的入口登记、文件头、hook 读取指令和格式校验。skill 讲什么、怎样组织由[工作指导](element:guidance)规定，跨工具的组装与同步由[Agent 工作台投影与同步](element:agent-workbench-projection)负责。
---

## MODIFIED Sections

### Section: Scope and Non-goals

公共与阶段 Skill 交付 SHALL 为 common 及六个用户阶段生成合法的 skill 制品并登记入口。skill 的内容、知识分工与取得时机由[工作指导](element:guidance)规定；Subagent 制品和专项 reference 由对应交付能力承担；共享同步与工具适配由 [Agent 工作台投影与同步](element:agent-workbench-projection) 负责。

### Section: Business Logic

Propose、Snack 及共享差量写作入口以 `semantic-delta` 标识完整 Semantic Delta，读取项目根 `.xirang/references/artifacts/semantic-delta.md`；该文件固定交付 `semantic-delta.before` 读取指令。制品依赖及完成状态使用同一标识。

common 交付公共基础与 Agent 部分，六个阶段各交付一份阶段指导。正文按[工作指导](element:guidance)的内容分工取自唯一来源。

#### 生成与验证

Skill 的 name、description、license、compatibility、metadata 写为合法 YAML 字符串，解析后保持模板值。源模板、工具投影与行为验证一致；不以自然语言全文、标题顺序或字节快照代替关键协议、门禁和禁止操作的验证。

#### hook 读取指令

生成的 Agent 工作台在 hook 表登记的每个显式读取位置写入一行 `Follow the output of \`xirang hooks --read <point>\`.`；空点也保留指令，读取结果为空。阶段 `.before` 与角色 `.before` 位于各 Skill 与角色说明的入口位置；自查、Opt、主动读取的阶段 `.after` 与制品 `.before` 位于 hook 表登记的位置。

### Section: Edge Cases and Exception Handling

生成 frontmatter 含特殊字符时 SHALL 仍可解析，不能以表面无引号文本假定正确。

### Section: Key Examples

#### 合法 Frontmatter

description 含 sync:、双引号或换行，在 setup/update 交付的 YAML 中可解析，字段值与原模板语义一致。

#### 固定生成读取指令

仅启用 Git 扩展且项目只配置 `apply.after` 时，update 后 Apply 入口有 `apply.before`，输出指导在判断完成后、总结前有一条 `apply.after` 读取指令。Explore 入口、`explore/summary.md`、Reviewer 说明与 `artifacts/design.md` 中各有本处指令，合法空点返回空。

## REMOVED Sections

### Section: 阶段指导渐进开放
