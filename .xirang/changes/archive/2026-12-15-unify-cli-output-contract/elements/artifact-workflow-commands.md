---
entity: element-declaration
identity: artifact-workflow-commands
kind: capability-specification
parent: deterministic-operations
title: "Artifact Workflow Commands"
definition: "Artifact Workflow Commands 是创建和查询活动 Change 的 CLI 能力。它呈现当前形成路径所需的制品依赖、可读的进度与缺口。写作指导由工作流文件承载，委派详情与评价原文由质量查询提供。"
---

## MODIFIED Sections

### Section: Business Logic

`new change` SHALL 校验名称与唯一性，创建活动目录、稳定 Change UUID 和对应 Exchange owner，并可按 `--description` 写 README.md；UUID 与 owner 属于框架元数据，不计作 Change 形成制品。创建不加载制品定义。`status` 只读校验唯一内置定义，适用于空壳和已有 Change。普通 Change 使用 proposal、design、semantic-delta 和 tasks，`applyRequires` 为 `["tasks"]`。只有 Change 目录内 `.xirang.yaml` 明确声明 `formation: implementation-first` 时，使用前三项，`applyRequires` 为 `["design", "semantic-delta"]`，二者仍依赖 proposal。形成标记只决定任务制品和任务布局的适用性，内置定义和 schema 来源保持统一。

JSON 的 `data` SHALL 返回 changeName、schemaName（有效项目 schema，默认 semantic-model）、isComplete（仅适用制品是否齐全）、artifacts、applyRequires、state、goals、requiredCorrections、gaps 及适用的 Quality 概况。进度来自实际任务文件，无任务文件的 Snack 两组均计零。Apply 后续仅跟踪修正时，目标数为零，修正按实际状态统计；不把任务文件变为形成所需制品。每个适用制品给出 done、ready 或 blocked、缺失依赖、outputPath 与实际存在路径。semantic-delta 表达四分区范围及实际路径，可由任一差量或 `.delta-noop` 满足。缺口指出缺少的前提，避免嵌入正文。目标语义由 `xirang expected` 投影。

文本给出可直接判读的 schema、适用制品及路径、依赖与 applyRequires、状态、两组进度和具体缺口，以 [ ] 标识可创建制品。交互终端支持颜色时，文本状态标识 MAY 使用 green（done）、yellow（ready）、red（blocked）。`--no-color`、NO_COLOR、JSON 或非交互调用 SHALL 不输出 ANSI 颜色。非交互调用不显示 spinner、加载进度或成功装饰。

静态制品定义、写作指导和模板由按需加载的 skill/reference 提供。`config project` 提供当前有效配置，`status --change` 提供制品与进度，`quality status` 提供当前质量详情。CLI 不注册 instructions 命令或另一聚合上下文命令。缺少必需制品、要求目标却缺少有效目标清单或已有任务文件不合法时，Apply 根据具体缺口返回 Propose 调和输入。创建和状态命令在帮助中标明 experimental。
