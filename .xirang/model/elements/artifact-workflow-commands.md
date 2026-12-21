---
entity: element-declaration
identity: artifact-workflow-commands
kind: capability
parent: deterministic-operations
title: Artifact Workflow Commands
definition: Artifact Workflow Commands 是建立和查询活动 Change 的 CLI 能力。它管理创建边界，按统一制品依赖呈现当前状态、进度与缺口，与静态写作指导及独立评价内容分开。
---

## Contract

### Section: Scope and Non-goals

命令面 SHALL 负责创建 Change、报告制品依赖和实现推进概况；不生成写作指导或独立 next 命令。

### Section: Business Logic

`xirang new change` 通过程序化创建能力校验名称是否符合 `kebab-case` 且未被占用，在项目的 `.xirang/changes/<name>/` 按需创建父目录和活动目录，建立稳定的 UUID 与 Exchange 归属，按 `--description` 写入 `README.md`。创建不加载制品定义，标识资料不计入形成制品。Windows、macOS 与 Linux 按项目根定位同一相对目录，名称不是路径，不能因分隔符差异改变目录归属。

`xirang status` 只读加载统一的[制品图](element:artifact-graph)，空壳和两条形成路径均要求 `proposal`、`design`、`semantic-delta` 和 `tasks`，`applyRequires` 为 `["tasks"]`。不以 `.xirang.yaml` 选择定义、任务布局或形成要求。

JSON 的 `data` 按 [Status Command](element:status-command) 的分块交付：`change`、`workflow`（有效项目模式，默认为 `semantic-model`）、`formation`、`implementation`、`quality`、`records` 与 `blockers`；不提供 `isComplete`、`state` 或 `gaps`。每项制品给出状态（`done`、`ready` 或 `blocked`）、缺失依赖、`outputPath` 与实际存在路径。`semantic-delta` 表达三分区范围及各分区文件数，任一分区的差量或 `.delta-noop` 可满足；逐文件路径在 `--files` 中给出。缺口在 `blockers` 中给出，不嵌入正文。目标语义由 `xirang expected` 投影。

文本给出可直接判读的项目模式、适用制品、依赖与 `applyRequires`、状态、两组进度和具体阻塞项，以 `done`、`ready`、`blocked` 字样标识制品状态。交互终端支持颜色时，文本状态标识可使用绿色（`done`）、黄色（`ready`）、红色（`blocked`）。`--no-color`、`NO_COLOR`、JSON 或非交互调用不输出 ANSI 颜色。非交互调用不显示旋转动画、加载进度或成功装饰。

静态制品定义、写作指导和模板由按需加载的 Skill 和参考指导提供。`xirang config project` 提供当前有效配置，`xirang status` 提供制品与进度，`xirang quality status` 提供当前质量详情。CLI 不注册 `instructions` 命令或另一聚合上下文命令。缺少必需制品、目标声明缺失或已有任务文件不合法时，Apply 根据具体缺口返回 Propose 调和输入。创建和状态命令在帮助中标明 `experimental`。

### Section: Edge Cases and Exception Handling

名称非法、重名或制品定义损坏时，定位问题并报告。创建不读取制品定义，因此定义损坏不阻止创建。创建失败不能覆盖既有 Change。

当前 Semantic Model 无效时，`xirang new change` 拒绝创建，保留具体错误及可靠定位，说明无效基准阻止创建，另以 `suggestion` 指明修复模型须单独取得用户授权。不能按空基准绕过错误。合法的空模型不属于损坏。

创建和状态命令均拒绝 `--schema`，不新建或解释 `.xirang.yaml`，CLI 不提供 `schema`、`schemas` 或 `templates` 命令。

### Section: Key Examples

#### 依赖发现

`xirang new change add-feature` 创建活动目录、UUID 与对应的 Exchange 归属，但不创建形成制品；重名或名称为 `Add Feature` 时失败。空壳的 `proposal` 为 `ready`，其余缺依赖，整体为 `blocked`。已有 `proposal` 和 `design`，无差量或标记时，`tasks` 缺 `semantic-delta`；仅有关系差量即可满足此依赖并列出路径，缺 `tasks` 时整体仍为 `blocked`。

#### 两个 Element 的声明均有错误

当前模型中 `elements/one.md` 和 `elements/two.md` 的第 3 行均为 `identity: 123`。运行 `xirang new change blocked` 或 `xirang new change blocked --json` 均以 `MODEL_INVALID` 拒绝创建，分别列出两处 `IDENTITY_MISSING` 和对应位置，共用的修复提示和模板路径各出现一次。若错误需要不同的修复提示或模板，则分别保留。`suggestion` 指明修复模型须单独取得用户授权。原模型不变，不创建 Change 或对应的 Exchange。

#### 单一定义

定义损坏时可创建带描述的目录，随后 `xirang status <name>` 报错并指出定义路径；定义正常时 Change 内 `schema: bootstrap` 不影响结果。

#### 同一内置定义下的两条形成路径

Change `a` 与 `b` 都有提案、设计和关系差量，缺 `tasks.md`，即便 `b` 留有 `formation: implementation-first`，两者均为 `blocked`。补上合法 `## Goals: none` 后均为 `ready`。删去唯一差量且无空标记则缺 `semantic-delta`。

#### 程序化创建与名称边界

`add-user-auth`、`add-feature-2`、`refactor` 校验返回 `{ valid: true }`；`Add-Auth`、`add auth`、`add_auth`、`add-auth!`、`-add-auth`、`add-auth-`、`add--auth` 返回 `{ valid: false, error: "..." }`。在 Windows 空格项目目录和 POSIX 项目中缺父目录时合法创建补齐路径，重名和非法名调用分别抛出已存在或校验错误。
