---
entity: element-declaration
identity: global-config
kind: capability
parent: workspace-and-configuration
definition: "全局配置是用户环境中的工具设置和功能开关。它独立于任何项目，涵盖这些设置的存放位置、默认值、查询和修改。项目开发偏好属于项目配置。"
---

## Contract

### Section: 文件位置与作用范围

全局配置保存在用户配置目录下的 `xirang/config.json`，按[所在平台的路径规则](element:results-and-diagnostics)定位：

- 各平台都优先使用 `XDG_CONFIG_HOME` 指定的目录。
- 未设置时，Unix 和 macOS 使用 `~/.config`；Windows 使用 `APPDATA` 指定的目录，连 `APPDATA` 也未设置时使用用户主目录下的 `AppData/Roaming`。

全局配置不决定项目的 Agent 工作台包含哪些阶段入口，也不替 Agent 取舍优化。项目偏好由[项目配置](element:project-config)管理。

`xirang config` 的 `path`、`list`、`get`、`set`、`unset`、`reset` 和 `edit` 子命令只操作全局配置，帮助明确标出这一范围。键名使用 JSON 中实际的 camelCase 拼写，嵌套键使用点路径。这些命令不提供切换作用范围的选项，不能创建或修改项目配置。项目的查询与校验使用[项目配置的命令](element:config-command)。

### Section: 读取与默认值

默认配置为 `{"featureFlags":{}}`。读取时优先保留已配置的合法值，用默认值补足缺失的字段。普通未知字段保留，不算读取错误。[两种配置都忽略的字段](element:project-config)按相同的警告规则处理，连同其子项一起排除，不参与默认值合并，也不作为普通未知字段保留。

读取不写文件。文件不存在时返回默认值，不创建文件。JSON 无法解析时，按[格式诊断](element:results-and-diagnostics)发出警告，说明原因、修复方法和取得全局 JSON 模板的方式。读取仍返回安全的默认值，不把它们写回损坏的文件。

[不采集使用数据](element:project.root)的规定适用于首次运行、再次运行和升级时当前或旧路径的全局配置，包括不迁移或写入 `anonymousId`、`noticeSeen` 等采集字段。用户主动配置时仍按正常读写规则处理。

### Section: 查询路径、全部设置或单个键

- `xirang config path` 返回全局配置的绝对路径，以 0 退出。默认只输出路径，JSON 模式还说明文件是否存在。
- `xirang config list` 返回全部有效配置。
- `xirang config get <key>` 查询一个键，包括 `featureFlags.someFlag` 这样的嵌套键。标量返回原值，对象以 JSON 返回。

`get` 查询失败时，退出 1，默认不输出数据，JSON 模式返回失败和诊断。诊断指出所查的键，区分三种情况：

- 路径有效，但顶层键未注册，且在有效配置中查不到所请求的值时，报 `CONFIG_KEY_UNKNOWN`，列出合法键。
- 合法但未设置的键报 `CONFIG_KEY_UNSET`，说明默认值或指出没有默认值。
- 键路径含空段等无效情形报 `CONFIG_KEY_INVALID`，并说明原因。

### Section: 设置与移除覆盖

保存时创建所需目录，把提供的配置写成用户可读写的有效 JSON。写入失败时对原件的保护和成功时的输出遵循[结果与诊断](element:results-and-diagnostics)。

`xirang config set <key> <value>` 设置一个值，必要时创建中间对象，写入前校验：

- `true`、`false` 转为布尔值，合法整数和浮点数转为数字，其他值保留为字符串。`--string` 强制使用字符串。
- `featureFlags` 下各开关的值须为布尔值。默认拒绝未知键。`--allow-unknown` 仅允许普通未知键，不放宽取值限制，也不允许写入禁止的路径。
- 拒绝设置 `propose`、`optimization` 及两者的任一子键，即使使用 `--allow-unknown` 也不例外。

键不允许写入或值非法时给出具体诊断，退出 1，不写文件。

`xirang config unset <key>` 移除该键的覆盖，恢复默认行为。键不存在时也退出 0，文件保持不变。

### Section: 重置与交互编辑

`xirang config reset` 经确认后删除全局配置文件或重置为默认值。`-y` 或 `--yes` 跳过本次确认。JSON 模式缺少确认时，按[交互与授权](element:results-and-diagnostics)拒绝操作，提示取得用户同意后带 `--yes` 重试。

`xirang config edit` 是交互入口。默认用 `EDITOR` 打开全局配置，未设置时改用 `VISUAL`。两者都未设置时，提示如何设置并退出 1。打开前若文件缺失，以默认值创建；打开后等待编辑会话关闭。JSON 模式在创建文件或启动编辑之前就以非零退出，提示改用交互入口。

### Section: Key Examples

#### 允许未知键不改变取值规则

`xirang config set featureFlags.newFlag true` 保存布尔值，无诊断时默认静默成功。设置 `someFutureKey` 为 `123` 默认被拒，加 `--allow-unknown` 后可保存为数字。即使用了这个选项，仍不能把字符串写入功能开关，也不能写入 `propose.smartRouting` 或 `optimization`。

#### 查询与移除同一个不存在的键

对不存在的键执行 `get`，退出 1，默认 stdout 为空。对同一键执行 `unset`，退出 0，原文件不变。

#### 只有旧路径有数据

Windows 用户配置目录与旧的主目录路径不同，只有旧路径的文件含 `telemetry.anonymousId` 和 `telemetry.noticeSeen`。在交互终端首次及再次运行只读查询，都不在当前路径生成副本，旧文件不变。若当前文件已有这两个字段，查询和升级也不会为清理它们而改动文件。
