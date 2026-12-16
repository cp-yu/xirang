## Why

单独的 `reach` 策略既能替模型补写产品义务，又能让执行者按自行收窄的范围判定合格。息壤把按需精化写成任意深度、再以极端规模验证，正说明应从承诺形成时解决范围与强度问题。

## What Changes

- 结合用户意图与适用项目要求完善设计，忠实写出目标模型；由模型决定实现义务，按保证性质、关键路径和风险选择证据。
- 在实施、审查与修正中区分已知偏差、未决解释和语义修订建议，按共同机制查证影响。
- **BREAKING**：移除框架的 `reach` 配置、读取接口、两份专项指导及其依赖，不提供专用迁移。保留两项独立复审策略。
- 息壤自身的层级承诺改为按需逐层精化，保留正常多层模型的完整查询与呈现，不承诺极端深度可用性。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `project.root`: 用户意图、项目要求与全部规范性承诺的关系；区分程序保证与协作判断的证据。
- `authoring-conventions`: 承诺强度、实际义务与解释边界的共享写作原则。
- `explore`: 讨论时主动结合适用项目要求补全设计。
- `explore-role`: 把抽象质量目标转化为相称方案的责任与裁决边界。
- `design-exploration`: 形成可观察的保障与验收结果，识别重要失败、边界及竞争事件。
- `change-formation`: 按已确认意图与项目要求完整形成目标语义。
- `propose`: 忠实补全、明确实质边界与局部修订后的分支核对。
- `post-propose-validation`: 以完整机制和验收结果为依据自查。
- `agent-prompt-guidance`: 按目标模型判定实现义务，按保证性质、风险和项目要求取证。
- `change-implementation`: 忠实落实所有适用承诺，区分关键工作流与其他保证。
- `apply`: 修改前后核实承诺，区分进场就绪与进行中的局部暂停。
- `apply-role`: 主 Agent 对适当证据与缺口的交接责任。
- `apply-workflow`: 实施前后证据闭环及待决事项的处理时机。
- `task-decomposition`: 按目标承诺与受影响的依赖确定验证范围。
- `optimizer-protocol`: 优化后按所涉保证选择证据。
- `review`: 独立评估实现符合性，分别报告语义问题与已证实的缺陷。
- `reviewer`: 按机制交付已证实、仍成立和未验证的范围。
- `reviewer-protocol`: 追踪跨保证影响，引用歧义依据并解释不同判断。
- `apply-quality-integration`: 按当前目标处置发现、决策与复发。
- `recovery-protocol`: 复发时重评修正依据、共同机制及方案的适用性。
- `project-config-management`: 项目要求的作用域和两项独立复审定制。
- `project-config-loading`: 指导路径、默认值与独立校验的字段集合。
- `config-command`: 配置说明、查询、文件读取及检查的有效接口。
- `extension-mechanism`: 区分扩展与受支持的替换型定制。
- `references-home`: 同步共享指导的内容、清单、交付与更新边界。
- `agent-workbench-projection`: 工作面按需取得统一指导并保护用户内容。
- `skill-generation`: 各阶段有效读取入口和复用条件。
- `semantic-model`: 以按项目需要逐层精化的层级表达意图。
- `hierarchical-elements`: 多层精化的有效性与完整查询结果。

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `hierarchical-elements`: 定义按项目需要逐层精化的抽象结构。
- `extensions`: 定义中列举的框架定制点与有效配置面一致。

#### Removed Elements

None

#### Architecture Relations

None

## Impact

影响共享写作与质量指导、阶段和内部角色工作面、配置接口及模板、setup/update 的托管产物、项目定义与使用文档、相关回归验证。既有用户配置和自定义文件不自动改写；依赖旧读取接口的调用方需自行调整。不引入新依赖或数据格式，不涉及全量测试性能、并发与内存策略。
