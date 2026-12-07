## Goals

- [x] G1: 提供 `xirang expected` 期望状态投影，并移除 status 的目标读源提示
  - Contract: `expected-command` / Section "编译 Change 后投影目标"
  - Contract: `expected-command` / Section "默认输出改动索引"
  - Contract: `expected-command` / Section "按 identity 投影期望内容"
  - Contract: `expected-command` / Section "显式请求全部改动内容"
  - Contract: `expected-command` / Section "文本与 JSON 输出"
  - Contract: `deterministic-operations` / Section "对模型和 Change 提供结构化操作"
  - Contract: `deterministic-operations` / Section "通过 Validation 呈现 Change 差异"
  - Contract: `artifact-workflow-commands` / Section "Status Command"
  - Contract: `status-command` / Section "指出首个 Change 的目标读源"
  - Verify: Formal 为空与非空两种项目都能投影；`status --change` 的文本与 JSON 在 Formal 为空时也不再出现目标读源提示或 `targetSource`；`xirang --help` 列出 `expected`，其 `--help` 只说明调用方式，shell 补全可对第一个参数补全活动 Change；`validate --change --preview` 输出不变。

- [x] G2: 按公共基础与主 Agent 部分生成 common 与内部角色制品，并交付迁出的四份 reference
  - Contract: `skill-generation` / Section "Business Logic"
  - Contract: `skill-generation` / Section "Key Acceptance Cases"
  - Contract: `skill-generation` / Section "阶段指导渐进开放"
  - Contract: `agent-workbench-projection` / Section "Business Logic"
  - Contract: `agent-workbench-projection` / Section "Key Acceptance Cases"
  - Contract: `agent-workbench-projection` / Section "指导源文件与组装"
  - Contract: `internal-subagent-generation` / Section "Business Logic"
  - Contract: `internal-subagent-generation` / Section "Key Acceptance Cases"
  - Contract: `references-home` / Section "Business Logic"
  - Contract: `references-home` / Section "Key Acceptance Cases"
  - Contract: `project-config-loading` / Section "Business Logic"
  - Contract: `agent-prompt-guidance` / Section "从契约出发的行为检查"
  - Verify: 四种工具格式的生成结果均满足；由主 Agent 与 Reviewer 一次性审读两个角色的指令不要求另行加载 common；Experimenter 制品不变；原内联的保证检查、开放式判据、实验路由与写制品配置规则在交付面中各只出现一处；生成指导中的 `config project --select` 均无 `--json` 而 `--read` 入口不变；本仓库 `xirang update` 后一次性核对 common 改前改后大小与全部 `.xirang/references/...` 引用可解析。

- [ ] G3: 以 common 统一授权与回合推进，并让 Apply、Reviewer、Optimizer 经 `xirang expected` 读取目标语义
  - Contract: `agent` / Section "不替代用户授权"
  - Contract: `agent` / Section "按阶段计划推进并告知阶段转变"
  - Contract: `tool-invocation-references` / Section "Workflow 引用 SHALL 通过显式工具表面元数据渲染"
  - Contract: `apply` / Section "以 Expected Semantic Model 为目标"
  - Contract: `reviewer-protocol` / Section "依据目标级任务与实际变更审查"
  - Contract: `optimizer-protocol` / Section "Optimizer 输入合约"
  - Verify: 被原则覆盖的授权句与两张交接决策表已从各阶段与 reference 中删除，Reviewer 读取的数据处置与真实操作授权句、Build 的替换询问与 digest 确认仍在；以 `llmgw/gpt-6.2-sol` 对改前改后版本做成对行为评估，场景为 Apply 按索引按需读取且不打开 Delta 文件、仅确认设计不触发实现、明确开工推进到 Step 6（用户调用阶段 skill 的情形按 G5 验证）、Explore 停在 Summary、Reviewer 对有 Delta 的 Change 不判为无 Delta。

- [x] G4: 修正 `xirang expected` 的索引、文本差异与只读范围
  - Contract: `expected-command` / Section "编译 Change 后投影目标"
  - Contract: `expected-command` / Section "默认输出改动索引"
  - Contract: `expected-command` / Section "文本与 JSON 输出"
  - Verify: 文本与 JSON 均不再输出计数，空 Delta 的索引为空列表并零退出；多行 Element definition 末行或 Authored View title 仅增加末尾空格时，文本给出 `-`/`+` 行且期望值保留空格。

- [x] G5: 落实进入阶段即授权与审查 checkout 干净
  - Contract: `agent` / Section "不替代用户授权"
  - Contract: `agent` / Section "大输出写入文件"
  - Contract: `skill-generation` / Section "Business Logic"
  - Contract: `apply` / Section "以 Expected Semantic Model 为目标"
  - Contract: `intent-first-path` / Section "再由 Propose 形成完整 Change"
  - Contract: `skill-generation` / Section "Key Acceptance Cases"
  - Contract: `apply-workflow` / Section "Apply 完成时输出 archive 指引"
  - Contract: `review` / Section "结论绑定被评估状态"
  - Contract: `reviewer-protocol` / Section "Reviewer 输入合约"
  - Contract: `reviewer` / Section "独立取得 Review 证据"
  - Verify: 以 `llmgw/gpt-6.2-sol` 与同一夹具复跑：用户只加载 Apply skill 而未另说开工时推进到 Step 6；Reviewer 在模型或 Delta 有未提交改动的 checkout 中报告委派错误、不给意见；Archive 指导保留 quick 与 abandon 须用户明确选择。

- [x] G6: 修正片段组装、入口可达性与逐制品配置查询
  - Contract: `agent-workbench-projection` / Section "指导源文件与组装"
  - Contract: `skill-generation` / Section "阶段指导渐进开放"
  - Contract: `project-config-loading` / Section "Business Logic"
  - Contract: `internal-subagent-generation` / Section "Business Logic"
  - Verify: 公共基础片段内未登记的二级标题不截断三类制品；Build 单独进入可达 `model/context.md`，可达性按入口分别检查；内部角色制品不含主 Agent 部分，判断依据取自源中该部分内容；Archive 提交模板指引由主 Agent 与 Reviewer 一次性评估其合理性及与 Contract 的一致性，不设针对该提示词的程序化测试；一次性核对 Propose、Snack 的逐制品查询不再选择 context。
