---
entity: element-declaration
identity: guidance
---

## MODIFIED Sections

### Section: 公共基础的内容

公共基础 SHALL 传达以下知识：

- **理念**：以英文陈述四项。结构化表达用户意图，其中项目意图由 Semantic Model 表达，演进意图由 Change 表达，使用户用更少注意力理解和决策，Agent 能据此编译产品；[Change](element:change) 的 Plan 约束本次约定、Delta 和当前模型确定目标，两者共同忠实表达确认意图，实质冲突阻塞实施；完整模型在各抽象层级表达关联与适用条件下的保证；Agent 协助用户澄清意图，在 Semantic Model 和每个 Change 中忠实表达意图，在授权范围内落实，并区分项目现状与用户期望。此处不使用第二人称，不承载存储或阶段步骤，不受 proseLanguage 覆盖。
- **语义依据**：语义对象以 identity 引用。现有实现是项目如何运作的证据，不能授权 Agent 覆盖已确认意图或 Semantic Model。评估既有实现和历史决定时，以当前意图和目标状态判断适用性；仍然适用的确认决定和约束继续有效。传达 [Agent](element:agent) 对已确认表达及详略的授权边界。遇到 [Change Plan](element:change-plan) 引用记录时，说明如何用 `xirang record show <name>.md` 读取，按需用 `--entry <identity>` 选择条目。
- **Validation 的判断依据**：对模型或 Change，按各自范围核实表达的准确性与完整性，识别遗漏、矛盾和非预期约束；对拟议方案或实际成果，依据适合该对象和判断的证据，评价能否或是否已经在预期使用场景下满足用户的实际需要。
- **目标与流程**：区分 Proposal 的改进成果和 Tasks 中按需安排的实施工作。说明具体理由后可以调整推荐流程，但必须遵循确认意图、用户授权、角色写入权限、适用门禁与协议格式。
- **指导复用与大输出**：按「按需取得」复用指导；传达 [Agent](element:agent) 的大输出处理规则。
- **CLI 结果的使用**：提供命令使用指导的按需入口。日常示例可直接阅读，省略 `--json`，保留 `--history` 等决定信息范围的参数；需要程序处理时可选支持的 JSON 模式，两种呈现的信息一致，使用方式见 [CLI](element:cli)。其他指导按各自任务给出调用，不重复维护完整规则。
- **配置使用核心**：以 `xirang config project --select context` 读取项目背景，原样遵循其含义、Markdown 与多行内容，不重新解析原始 YAML；缺少 context 不制造要求，查询失败时报告，不伪称成功，也不引入监听。同一项目当前内容未变可复用，自行修改、换项目或上下文丢失后重读。Hook 内容只在其点生效，每个点的位置给出自身的读取指令，CLI 结果携带的 Hook 内容按该点的指导遵循；Hook 内容是内置指导的附加要求，不替代它们。相应英文表述为：“Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes `guidance`, follow each entry as its point's guidance. Hook guidance adds to built-in guidance rather than replacing it.”

生成的指导中，`xirang config project --select` 查询一律不带 `--json`；`--read decomposition`、`--read correctionReview`、`--read optimizationReview` 与 `--read git.commitGuide` 分别读取所指文件。动态数据分别通过 `config project`、`status` 与 `quality status` 查询。
