---
entity: element-declaration
identity: tasks-document
kind: element
parent: change-plan
title: Tasks Document
definition: Tasks 是 Change Plan 中组织实施目标、完成依据与验证方向，跟踪工作、修正及处置的任务文档。实施目标是取得或验证成果所需的工作，区别于 Proposal 界定的改进目标，也区别于已取得的证据。
---

## MODIFIED Sections

### Section: 任务粒度对齐规范容器

每个需要实施的 ADDED、MODIFIED 或 REMOVED Section SHALL 由实际交付它的未跳过目标以 Contract 引用。整 Element 移除需要实施且原有 Contract 时，至少引用一项 当前 Semantic Model 中的 Section。计划引用、修正、子项和跳过历史均不抵充该覆盖。一个目标可同时交付多个 Section；纯语义整理无需虚构工作。移除行为时 Verify 须说明如何确认该行为不再出现；责任迁移要核实保留的能力。

Agent SHALL 核对遗漏，即使无实施目标或没有覆盖警告。覆盖计数不证明实施完成。

### Section: Key Examples

两类任务 SHALL 适用以下处置。

#### 数字编号与示例边界

G1 和 R1 可并存，G01、R01 即使单独出现也不合法，同组重复 G1 或 R1 均不合法。跨行代码或 HTML 注释中的 `- [ ] 示例` 后接普通说明仍不产生待办或报错。空 Skip 后的 Verify 若过度缩进而被 Markdown 并入同一段落，不能当作原因通过校验。

#### 整项跳过

`- [-] G3: 执行 Windows CI 验证` 保留目标引用和 Verify，另附 `- Skip: 用户确认本次无需 Windows CI` 时合法；删掉原因则非法。

#### 仅取消一次验证

跨平台迁移 G1 下只列 `- [-] 执行 Windows CI 验证` 和 `Skip: 用户确认本次无需 Windows CI。`，无需补列 Linux 和实施工作。有充分其他证据时 G1 可为 [x]，否则仍 [ ]；不得宣称 Windows 验证通过或取消平台支持。

#### 子项不是进度证明

R1 的“检查其他迁移入口”拆为同级“检查导入入口”[x]、“检查恢复入口”[ ] 时 R1 仍待办；后者完成也不自动关闭 R1。

#### 父目标取消

G2 提供配置导出能力：实现配置序列化已完成，实现文件导出、验证导出结果待办。用户取消 G2，父项 [-] 附“用户决定本次不再提供配置导出能力。”，三项为 [x]、[-]、[-]，后两者不重复原因；任一仍 [ ] 均非法。Propose 从目标中撤掉尚未实现的配置导出承诺。若 G2 原本只引用本次拟新增的「配置导出」Section，该 Section 在 current Semantic Model 与修订后的目标中均不存在，保留原引用、Verify 和原因的 G2 仍合法。

#### 修正跨对象

`- [ ] R1: 统一配置迁移对空值的处理行为` 可同时涉及代码与制品。“修复配置迁移时特殊字符丢失的问题”可不附 Contract 或 Verify；缺一或两者皆缺均不免除实际验证。

#### 已有实现只有修正待跟踪

已完成的实现声明 `## Goals: none`。Review 后跟踪 R1「修正导出逻辑并验证其他共用入口」、R2「处理配置迁移中的数据丢失问题」，追加修正组，二者可分别细化、验证或由用户明确跳过。删去无目标声明只留修正不合法。

#### 重构不改变模型

四个入口原本都正确。G1 引用 Proposal「消除重复判定」与 Design「共享版本检测机制」，Verify 同时核实四处共用一套判定和原行为不变。只证明原 Contract 仍满足不足以完成 G1。

#### 真正没有目标

仅纠正模型概念且实现无须跟进时，`## Goals: none` 可为全部内容。若另有独立验证尚需完成，则列出相应目标。
