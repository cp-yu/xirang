---
entity: element-declaration
identity: artifact-workflow-commands
kind: capability-specification
parent: deterministic-operations
title: Artifact Workflow Commands
definition: Artifact Workflow Commands 是建立和查询活动 Change 的 CLI 能力。它管理创建边界，按统一制品依赖呈现当前状态、进度与缺口，与静态写作指导及独立评价内容分开。
---

## Specification

### Section: Scope and Non-goals

命令面 SHALL 负责创建 Change、报告制品依赖和实现推进概况；不生成写作指导或独立 next 命令。

### Section: Business Logic

`new change` SHALL 通过程序化创建能力校验 kebab-case 名称及唯一性，在项目的 `.xirang/changes/<name>/` 按需创建父目录和活动目录，建立稳定 UUID 与 Exchange owner，按 `--description` 写 README.md。创建不加载制品定义，身份资料不计入形成制品。Windows、macOS 与 Linux 使用平台路径 API，名称不是路径。

`status` SHALL 只读加载统一的[制品图](element:artifact-graph)，空壳和两条形成路径均要求 proposal、design、semantic-delta 和 tasks，`applyRequires` 为 `["tasks"]`。不以 `.xirang.yaml` 选择定义、任务布局或形成要求。

JSON 的 `data` SHALL 按 [Status Command](element:status-command) 的分块交付：`change`、`workflow`（有效项目 schema，默认 semantic-model）、`formation`、`implementation`、`quality`、`records` 与 `blockers`；不提供 `isComplete`、`state` 或 `gaps`。每项制品给出 done、ready 或 blocked、缺失依赖、outputPath 与实际存在路径。semantic-delta 表达四分区范围及各分区文件数，任一分区的差量或 `.delta-noop` 可满足；逐文件路径在 `--details` 中给出。缺口作为 blockers 给出，不嵌入正文。目标语义由 `xirang expected` 投影。

文本给出可直接判读的 schema、适用制品、依赖与 applyRequires、状态、两组进度和具体阻塞项，以 `done`、`ready`、`blocked` 字样标识制品状态。交互终端支持颜色时，文本状态标识 MAY 使用 green（done）、yellow（ready）、red（blocked）。`--no-color`、NO_COLOR、JSON 或非交互调用 SHALL 不输出 ANSI 颜色。非交互调用不显示 spinner、加载进度或成功装饰。

静态制品定义、写作指导和模板由按需加载的 skill/reference 提供。`config project` 提供当前有效配置，`status --change` 提供制品与进度，`quality status` 提供当前质量详情。CLI 不注册 instructions 命令或另一聚合上下文命令。缺少必需制品、目标声明缺失或已有任务文件不合法时，Apply 根据具体缺口返回 Propose 调和输入。创建和状态命令在帮助中标明 experimental。

### Section: Edge Cases and Exception Handling

非法名称、重名或定义损坏 SHALL 定位报错。定义损坏不阻止创建；创建失败不能覆盖既有 Change。两命令拒绝 `--schema`，不新建或解释 `.xirang.yaml`，CLI 不提供 schema、schemas 或 templates 命令。

### Section: Key Acceptance Cases

以下场景 SHALL 以Artifact Workflow Commands 的实际输入与结果判定。

#### Acceptance Case: 依赖发现

new change add-feature 创建活动目录、UUID 与对应 Exchange owner，但不创建形成制品；重名或 Add Feature 失败。空壳 proposal ready，其余缺依赖，整体 blocked。已有 proposal 和 design，无差量或标记时 tasks 缺 semantic-delta；仅有关系差量即可满足此依赖并列路径，缺 tasks 仍 blocked。

#### Acceptance Case: 单一定义

定义损坏时可创建带描述的目录，随后 status 报错并指出定义路径；定义正常时 Change 内 schema: bootstrap 不影响结果。

#### Acceptance Case: 同一内置定义下的两条形成路径

a 与 b 都有提案、设计和关系差量，缺 `tasks.md`，即便 b 留有 `formation: implementation-first`，两者均 blocked。补上合法 `## Goals: none` 后均 ready。删去唯一差量且无空标记则缺 semantic-delta。

#### Acceptance Case: 程序化创建与名称边界

`add-user-auth`、`add-feature-2`、`refactor` 校验返回 `{ valid: true }`；`Add-Auth`、`add auth`、`add_auth`、`add-auth!`、`-add-auth`、`add-auth-`、`add--auth` 返回 `{ valid: false, error: "..." }`。在 Windows 空格项目目录和 POSIX 项目中缺父目录时合法创建补齐路径，重名和非法名调用分别抛出已存在或校验错误。
