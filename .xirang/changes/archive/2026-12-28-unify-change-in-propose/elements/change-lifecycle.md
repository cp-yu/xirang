---
operation: MODIFIED
entity: element-declaration
identity: change-lifecycle
definition: "Change Lifecycle 是一个 Change 从探索到交付或放弃的整个过程。Explore 澄清意图与设计，Propose 在实现之前、期间或之后形成或修订完整 Change，Apply 实施、验证并组织审查，Archive 交付或放弃。进入一个阶段就是把授权扩大到这个阶段的工作，在授权范围内可以往返。制品是否齐备、实施进度和独立审查情况分别反映这个过程的不同方面。"
---

## MODIFIED Sections

### Section: 从意图或已有实现形成 Change

无论实现尚未开始、部分完成还是全部完成，都由 [Propose](element:propose) 形成或修订完整的 Change。Agent 分别判断：

- **设计是否充分。** 需要系统澄清意图、范围、影响或方案时，进入 [Explore](element:explore)。独立探索满足交接条件后，在会话中呈现 Design Summary。已有设计依据充分时，可以直接在 Propose 中复用仍适用的确认与证据，不必先取得或接受 Design Summary。
- **本次工作完成到什么程度。** 对照完整改进目标和项目现状，记录本次改进的实施目标，核实已完成的部分，安排尚需实施或验证的工作。已经实现的部分仍在验收和完整审查范围内。

无论从哪里出发，Agent 都在形成 Change 时完成必要的审查与确认。关键语义尚未确认时，不能认为已形成完整 Change。Agent 核对各项改进的目标、方案、单项与整体的验收标准及全部适用的模型承诺。尚有实质冲突、所依赖的决定未解决或遗漏必要工作时，Change 不具备实施条件。

需要用户参与的事项集中在 Explore 和 Propose 处理。这时方案尚在确定，Agent 可以随时请用户决定，并在交接前问清实施和验证还需要用户决定、授权或亲自核对什么。[Apply](element:apply) 按既定方案推进，尽量不打断用户。

### Section: 何时可以开始或恢复实施

完整的 [Change Plan](element:change-plan) 与 [Semantic Delta](element:semantic-delta) 提供实施依据，不授予实施权限。

Agent 每次开始或恢复实施前，都须核实以下条件全部满足：

- 用户已明确授权实施。
- 影响改进目标的决定都已解决，Plan 和 Delta 完整，整个 Change 已就绪。
- 满足 [Apply](element:apply) 的入口要求。

满足条件后即开始或恢复实施，不要求用户另行接受 Design Summary 或整份 Change。不能因其中一部分已就绪而局部开工。Apply 发现缺少必需制品、缺少实施目标声明或已有任务文件不合法时，按具体缺口返回 Propose 修订。

实施进行中发现需要用户裁决的设计疑问时，Agent 暂停依赖该决定的实施和追加验证，先完成不受影响的工作，再按 [Apply 的要求](element:apply)请用户裁决。重新进入 Apply 时，仍须核对整个 Change 是否就绪。

成文或实施期间需要返回 Explore 时，只解决待决问题及其影响，解决后继续已授权的工作，无需另作完整 Design Summary。

已有实现时，Apply 核实已有成果，完成剩余工作，不重做已经完成的实现。即使没有剩余实施工作，验证和[完整审查](element:review)的要求仍然适用。
