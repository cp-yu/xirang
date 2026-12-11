---
entity: element-declaration
identity: change-artifacts
kind: element
parent: change-plan
title: Change Artifacts
definition: Change Artifacts 定义 Change 制品集合的结构化语义：proposal/design/tasks 作为 compilation scaffolding，四分区 Semantic Delta 作为 behavior/architecture source；effective diff 仅由只读 `xirang validate --change` 以 ephemeral text/JSON 输出提供，不存在持久化 review artifact；Validation commands 保持只读，generated write behavior 由显式 workflow command 持有。
---

## MODIFIED Sections

### Section: 制品定义先行写作

工作面 SHALL 以制品 Definition、Guidance、Template 的顺序交付静态写作依据。semantic-delta 的指导完整说明四分区对象、修改语与完整目标内容；项目 proseLanguage、context 由 config project 独立查询，制品 `.before` hook 内容由 reference 中的读取指令取得，不改变制品 purpose、compilationRole、content boundary 或 writePolicy。

制品依赖与完成状态通过 status 查询。依赖尚未完成时，静态定义仍可读取，但不得把指导可读当作依赖已完成。通用静态制品指导不编排 sync 或 archive 等状态转换。

- Agent 编写 semantic-delta：读取对应静态 reference；按其中的固定读取指令取得 `semantic-delta.before` 当前内容，作为附加要求，不覆盖定义。
- Change 尚缺 proposal：可读取差量定义，status 仍按制品图报告 blocked。
