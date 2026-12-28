---
entity: element-declaration
identity: agent-workbench
---

## MODIFIED Sections

### Section: 固定的入口与成员

`xirang setup` 和 `xirang update` 使用同一份登记。每个支持 skill 的工具都有公共入口 `xirang-common` 和以下五个[阶段与 Build 入口](element:skill-generation)。每个入口只登记一次，skill 名称也是目录名。

| 入口 | 标识 | skill |
|---|---|---|
| Explore | `explore` | `xirang-explore` |
| Propose | `propose` | `xirang-propose` |
| Apply | `apply` | `xirang-apply-change` |
| Archive | `archive` | `xirang-archive-change` |
| Semantic Model Build | `build` | `xirang-build` |

公共入口和 Subagent 不增加阶段。入口只通过 skill 提供，不能按偏好选取其中一部分。支持原生 Subagent 的工具另有 Reviewer、Optimizer 和 Experimenter 的[角色文件](element:subagent-generation)。未登记角色位置的工具跳过角色，不因此失败，仍可用 skill 和 [共享 Reference](element:shared-references) 完成 Candidate 编写、校验、确认与提升。是否只提供公共 reference，按[共享 Reference 的安装范围](element:shared-references)判断，不取决于工具自身的文件是否需要更新。

各入口传达什么、何时读取，见[工作指导](element:guidance)。安装指导不表示进入阶段或接受委派时就要预读。Agent 负责整体推进，按[决策分级](element:agent)把需要用户决定的设计取舍交用户裁决。Agent 与 Subagent 按各自职责和授权行动。
