---
operation: MODIFIED
entity: element-declaration
identity: collaboration-structure
kind: perspective
parent: realization
definition: 协作结构是从协作角度组织 Realization 的 Perspective。它区分承担工作与决策的 Participants、为执行者提供知识与行动指引的工作指导、维护意图与依据的 Decision Record 机制、提供操作的 Interaction Surfaces、注入知识的 Extensions 和存放本地交接资料的 Agent Exchange。落实工作的阶段与顺序由推进过程表达。
---

## MODIFIED Sections

### Section: 协作结构维度组织

协作结构 SHALL 明确 Participants 的授权、判断与编排职责，[工作指导](element:guidance) 为各执行者提供的知识与行动指引，Interaction Surfaces 的配置、呈现与确定性操作，以及 Extensions 在框架登记点提供的阶段知识。Agent Exchange 为同一 Change 的委派、交付与证据提供独立于 Git 的本地空间，实施及审查检出共享原始工作区的资料，归档后保留本地历史。

[Decision Record 机制](element:decision-record-mechanism) 在多个阶段之间维持当前意图与确认依据。主体、工作指导、Decision Record 机制、界面、扩展与交接资料各自完整描述其职责和边界。Agent role 可表达所承担活动的相关语义。协作结构和推进过程允许跨维度覆盖，双方均独立表达自身承诺。
