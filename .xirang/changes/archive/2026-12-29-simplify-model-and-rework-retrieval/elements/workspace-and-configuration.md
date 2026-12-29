---
identity: workspace-and-configuration
---

## MODIFIED Sections

### Section: Key Examples

#### 查询与总览采用同一个深度

`model.outline.depth` 设为 4，查询得到 4，[模型总览](element:model-outline)也默认显示到深度 4。缺少该字段时，两者都采用默认值，[配置校验](element:config-command)通过。值非法时，两者都告警并采用同一个回退值，其他合法配置仍可用，配置校验则报错。

#### 关闭扩展后仍可按阶段取得项目要求

项目关闭所有扩展，只配置了 `hooks["explore.before"]`。运行 `xirang update` 后，Explore 和 Apply 入口各有自己的读取指令。Explore 取得该要求，Apply 读到空结果，按内置指导工作，不沿用 Explore 的要求。配置查询和校验都表明该要求只适用于 `explore.before`。
