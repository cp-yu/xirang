## Why

息壤没有 CLI 使用统计需求。`slim-common-and-expected-projection` 的审查发现，首次在交互终端执行只读投影时，公共命令钩子仍可能写用户全局配置并上报命令执行。

## What Changes

- **BREAKING**：CLI 不提供使用遥测，包括可选启用方式；已有遥测字段留在原处，不迁移、不清理。
- 保留正常全局配置与命令行为。CodeRabbit、Dev Container 和其他上游功能不在范围内。

## Source Impact

### Behavior Source

#### New Specs

None

#### Modified Specs

- `cli`：命令执行不采集使用事件，不提供开启渠道。
- `global-config`：配置不承担遥测状态职责；区分不使用旧字段与清理用户文件。
- `framework-identity`：删除遥测事件的命令身份要求。
- `expected-command`：只读投影不再有公共遥测例外。

### Architecture Source

#### Added Elements

None

#### Modified Elements

- `global-config`：保留工具级设置、功能开关与配置访问职责，移出遥测状态。

#### Removed Elements

- `telemetry`：使用统计不属于目标产品能力。

#### Architecture Relations

None

## Impact

影响 CLI 公共钩子、遥测模块与 PostHog 依赖、隔离命令环境的脚本、测试和面向用户的 CLI 文档。不改用户数据，不回写已归档 Change。
