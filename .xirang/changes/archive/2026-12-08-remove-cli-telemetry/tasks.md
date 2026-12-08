## Goals

- [x] G1: 执行 CLI 命令无需遥测模块、服务或开关
  - Contract: `cli` / Section "命令执行与使用隐私"
  - Contract: `cli` / Section "Key Acceptance Cases"
  - Contract: `telemetry` / Section "Command execution tracking"
  - Contract: `framework-identity` / Section "Telemetry command identity SHALL 为 xirang"
  - Contract: `expected-command` / Section "编译 Change 后投影目标"
  - Verify: 首次交互运行也不再提示、采集或上报命令身份；正常投影、全局颜色选项和退出行为保持不变，交付包与使用说明不包含仍可启用的遥测集成。

- [x] G2: 全局配置不承担遥测状态管理，也不清理用户旧数据
  - Contract: `global-config` / Section "Scope and Non-goals"
  - Contract: `global-config` / Section "Business Logic"
  - Contract: `global-config` / Section "Edge Cases and Exception Handling"
  - Contract: `global-config` / Section "Key Acceptance Cases"
  - Verify: 对没有配置、仅旧目录有值、当前配置已有旧字段三种状态，均无遥测引起的创建、迁移或改写，不影响原有显式配置操作。
