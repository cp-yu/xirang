---
name: xirang-project-decomposition
description: 形成或重组息壤 Semantic Model 的层级时，决定内容归到哪里、怎样划分 Element。
---

# 息壤的分解方法

第一层是理解息壤所需的产品概念，以及贯穿全局的原则。其余内容归到它所属的概念之下：

| 内容 | 归到哪里 | 例子 |
|---|---|---|
| 活动 | 它作用的对象 | 模型构建归 Semantic Model；Explore 至 Archive 归 Change |
| 角色 | 它承担的活动；不专属某个活动时归 Agent | Reviewer 归审查；Experimenter 归 Agent 之下的 Subagent |
| 命令 | 它操作的对象 | `xirang record` 归 Decision Record |
| 指导 | 它服务的对象或阶段；几个对象共用时归工作指导 | 取证与诊断归 Apply；写作归工作指导 |
| 对整个项目都成立的承诺 | `project.root` | 跨平台行为一致 |

划分 Element 时：

- 一个阶段或活动用一个 Element 完整描述，包括谁来做、怎样推进、怎样判断和交接；其中需要单独查找或引用的概念才另设下级。
- 同级 Element 都回答关于父级的同一个问题。例如，Change 之下都回答「一次演进包含什么」。
- Element 表达用户和 Agent 看得到的概念与结果。CLI、代码模块和文件目录是实现上的分组，不据此设 Element。
