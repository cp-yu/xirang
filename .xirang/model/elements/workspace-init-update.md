---
entity: element-declaration
identity: workspace-init-update
kind: capability
parent: project-tooling-configuration
title: 工作区初始化与更新
definition: 工作区初始化与更新是 CLI 中初始化和更新息壤工作区的能力。它通过 `xirang setup` 与 `xirang update` 创建或保留 `.xirang` durable workspace、安装固定 Agent workflow 集合、刷新受管 Agent 工作台，并维护配置默认值与退役 workspace 的迁移。
---

## Contract

### Section: Scope and Non-goals

工作区初始化与更新 SHALL 建立并维护 durable workspace、项目配置及所选工具的受管 Agent 工作台，区分首次创建和已有工作区维护。它不从项目证据推断 Candidate 语义，也不将初始化声明为 Project Build 完成。

### Section: Business Logic

setup SHALL 创建或保留 .xirang durable core、changes、references 和项目配置；在原始工作区建立 Git 忽略的本地 Exchange，保留已有资料。新配置含现行默认值及字段说明。首次安装不要求项目定义，不创建 current Semantic Model；已有模型、配置和用户内容保持，用户明确选择工具后刷新对应的 Agent 工作台。

setup/update SHALL 交付固定六阶段 skills：propose、explore、apply、archive、build、snack，连同 common、适用 Subagent 及 references。工具检测和适配以显式元数据与受管 skills 为依据。非交互 setup 使用明确 supported --tools；跨平台操作使用路径 API。

同一次 setup 或 update SHALL 按项目统一规划、校验并同步一份适用的共享指导，无工具时提供公共部分，有工具时完整交付；各工具分别刷新自己的 Agent 工作台。后续调用依据当前内容重新判断，普通更新能恢复缺失与同版本漂移。

只有 setup SHALL 创建项目配置，采用无 configVersion 的当前模板。update 保留已有项目文件、值、注释和排版，不自动迁移、补键或改写。不可解析或存在不兼容旧键时报告来源、原因、已有可靠位置、简短修复提示与模板获取方式，不静默采用默认值。

受管 Agent 工作台按当前模板同步，默认将必要数据写 stdout，具体警告、错误和必要生效引导写 stderr，无结果和诊断的成功操作静默。JSON 模式不交互，以单个对象交付结果与诊断，缺少工具选择或必要确认时明确失败，不执行相应安装或迁移。受管清理只处理明确登记且有息壤所有权依据的退役制品。用户可以同时使用 OpenSpec。`xirang setup` 与 `xirang update`（包括 `--force`）保留 OpenSpec 和 OPSX 制品，不将其他工具的生成者标记作为息壤的所有权依据。对明确支持迁移的非活动 workspace，用户确认后完整移动到 .xirang/history/legacy-<timestamp>/ 并以 manifest 记录原始相对路径，运行时使用当前活动路径。

### Section: Edge Cases and Exception Handling

无工作区的 update SHALL 失败并指引 setup，不创建部分 workspace。非交互 setup 缺少合法 tools 选择时报告可操作错误。项目配置缺失、损坏或不兼容时诊断，不自动恢复。用户拒绝非活动 workspace 迁移时 setup/update 失败，不删除或部分移动该目录。文件权限/写入错误须定位路径；用户文件不因名字相同而成为清理对象。

登记冲突 SHALL 在写入前报告。共享交付受阻不得继续依赖它的刷新；逐工具失败须区分实际成功与失败，不能提前清理仍需保留的旧指导。解除阻碍后重跑可补齐受管内容。

### Section: Key Examples

#### 首次与已有项目

新项目 setup 创建配置、changes/references 和所选工具的 Agent 工作台，不创建 current Semantic Model；已有项目再次 setup 保留模型及用户配置，不推断项目 Elements 或 Contracts。

#### 非交互与跨平台

无 prompts 环境显式传 supported --tools 可完成初始化；无效工具值失败。Windows/POSIX 的逻辑目录与生成内容一致。

#### 重复刷新

含旧规则的 .yml 在重复 update 后字节不变，不生成 .yaml，不自动转换旧规则。

#### 缺失配置与重复更新

删除配置后 update 不创建文件；已有配置成功更新后再次 update 无重复清理或无意义成功回执。

#### 非活动工作区确认

支持迁移的 workspace 在用户确认后完整进入 history 且 manifest 记录原路径；用户拒绝时命令失败、原目录完整不变。

#### 同一项目使用息壤与 OpenSpec

在 Windows、macOS 或 Linux 上，已选工具的目录中同时有 `opsx-new-change`、`opsx-impact-sweeper`、用户自建 skill 和有明确登记及所有权依据的息壤退役制品。运行 `xirang setup`、`xirang update` 或 `xirang update --force` 时，前两项及用户文件的路径和字节不变。即使某个已登记的退役路径上只有 OpenSpec 生成的文件，也保留该文件。息壤仍交付所选工具的工作台，并按各入口的适用范围清理自己的退役制品。
