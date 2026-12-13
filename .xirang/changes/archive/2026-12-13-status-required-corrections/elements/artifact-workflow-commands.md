---
entity: element-declaration
identity: artifact-workflow-commands
operation: MODIFIED
kind: capability-specification
parent: deterministic-operations
title: "Artifact Workflow Commands"
definition: "Artifact Workflow Commands 是 Change 制品推进的 CLI 命令面。它通过 status 展示制品依赖、完成概况与实现推进状态，通过 new change 创建活动 Change；适用于 scaffolded 与已有 Change。静态制品写作和推进指导由工作流文件承载，Quality 详情由专门的质量查询提供。"
---

## ADDED Sections

### Section: Scope and Non-goals

命令面 SHALL 负责创建 Change、报告制品依赖和实现推进概况；不生成写作指导或独立 next 命令。

### Section: Business Logic

new change SHALL 校验名称与唯一性，只创建活动目录并可按 --description 写 README.md，不加载制品定义。status 只读校验唯一内置定义，适用于空壳和已有 Change。JSON 返回 changeName、schemaName（有效项目 schema，默认 semantic-model）、isComplete（仅制品）、artifacts、固定 applyRequires 为 ["tasks"]、state、goals、requiredCorrections、gaps；适用时只带 quality 概况。两组各统计顶层总数、完成、跳过、待办。每个制品给出 done、ready 或 blocked、缺失依赖、outputPath 与实际存在路径；semantic-delta 表达四分区范围及实际路径，可由任一差量或 .delta-noop 满足。缺口定位 prerequisite，不内嵌制品或任务正文，不提示目标读源；目标语义由 xirang expected 投影。

文本给出等价状态、进度与具体缺口，以 [ ] 标识可创建制品。交互终端支持颜色时，文本状态标识 MAY 使用 green（done）、yellow（ready）、red（blocked）；--no-color、NO_COLOR、JSON 或非交互调用 SHALL 不输出 ANSI 颜色。非交互调用 SHALL 不显示 spinner、加载进度或成功装饰。

静态制品定义、写作指导和模板 SHALL 由按需加载的 skill/reference 提供；config project SHALL 提供当前有效配置，status --change SHALL 提供制品与推进状态，quality status SHALL 提供当前质量详情。CLI SHALL 不注册 instructions 命令或用另一统一 context 命令重新聚合这些提示词与数据。

缺少必需制品或有效目标清单时，Apply workflow SHALL 根据 status 的具体缺口返回 Propose 调和输入，不自行创建缺失的形成制品。制品依赖与校验 SHALL 继续由 CLI 确定，静态指导不替代动态门禁。

Apply 要求任务制品就绪；进度固定来自 tasks.md 的 Goals 和 Required Corrections，不由定义配置。命令均集中在 src/commands/artifact-workflow.ts 并在 help 标明 experimental。

### Section: Edge Cases and Exception Handling

非法名称、重复创建或定义损坏 SHALL 定位报错；创建不受损坏定义影响。无目标与非法目标按 status 的查询边界处理。两命令拒绝 --schema，既不创建也不消费 Change 的 .xirang.yaml；不提供 schema、schemas 或 templates 命令。

### Section: Key Acceptance Cases

以下场景 SHALL 以Artifact Workflow Commands 的实际输入与结果判定。

#### Acceptance Case: 依赖发现

new change add-feature 只创建目录；重名或 Add Feature 失败。空壳 proposal ready，其余缺依赖，整体 blocked。已有 proposal 和 design，无差量或标记时 tasks 缺 semantic-delta；仅有关系差量即可满足此依赖并列路径，缺 tasks 仍 blocked。

#### Acceptance Case: 单一定义

定义损坏时可创建带描述的目录，随后 status 报错并指出定义路径；定义正常时 Change 内 schema: bootstrap 不影响结果。

## REMOVED Sections

### Section: Status Command

### Section: New Change Command

### Section: Next Artifact Discovery

### Section: Output Formatting

### Section: Experimental Isolation

### Section: 以文件指导与查询协同推进

### Section: Semantic Delta 制品查询

### Section: 单一内置 Change 制品定义

### Section: Apply 门槛与目标进度
