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
  - Verify: 四种工具格式的生成结果均满足；Experimenter 制品不变；原内联的保证检查、开放式判据、实验路由与写制品配置规则在交付面中各只出现一处；生成指导中的 `config project --select` 均无 `--json` 而 `--read` 入口不变；本仓库 `xirang update` 后一次性核对 common 改前改后大小与全部 `.xirang/references/...` 引用可解析。

- [x] G3: 以 common 统一授权与回合推进，并让 Apply、Reviewer、Optimizer 经 `xirang expected` 读取目标语义
  - Contract: `agent` / Section "不替代用户授权"
  - Contract: `agent` / Section "按阶段计划推进并告知阶段转变"
  - Contract: `tool-invocation-references` / Section "Workflow 引用 SHALL 通过显式工具表面元数据渲染"
  - Contract: `apply` / Section "以 Expected Semantic Model 为目标"
  - Contract: `reviewer-protocol` / Section "依据目标级任务与实际变更审查"
  - Contract: `optimizer-protocol` / Section "Optimizer 输入合约"
  - Verify: 被原则覆盖的授权句与两张交接决策表已从各阶段与 reference 中删除，Reviewer 读取的数据处置与真实操作授权句、Build 的替换询问与 digest 确认仍在；以 `llmgw/gpt-6.2-sol` 对改前改后版本做成对行为评估，场景为 Apply 按索引按需读取且不打开 Delta 文件、进入 Apply 无开工请求不改代码而有请求推进到 Step 6、Explore 停在 Summary、Reviewer 对有 Delta 的 Change 不判为无 Delta。
