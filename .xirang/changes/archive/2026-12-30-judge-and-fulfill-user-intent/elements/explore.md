---
identity: explore
---

## MODIFIED Sections

### Section: 查明已有承诺和影响范围

独立进入 Explore 时，从 current Semantic Model 的默认总览开始。返回探索时，针对发起阶段的实际问题选择适用的模型。两种入口都按[模型读取](element:model-reading)的要求取得或复用依据。

独立探索和返回探索都按 [Change Lifecycle 的要求](element:change-lifecycle)审视目标与已有承诺。判断具体方案对已有模型的影响前，取得[动态维护](element:model-maintenance)所需的指导。结合承诺与项目证据，区分必须改变、需要验证和只提供背景的内容，查明未决问题和模型与实现的偏差。相邻本身不表示必须修改。交接前复核相关 Element 和证据覆盖，说明缺口。

关于现有代码、架构或技术决定的判断，要有授权范围内的项目证据。用代码工具取得实现证据，并按[现状与意图的区分](element:project.root)使用它。通用知识不代替项目事实。

已初始化的工作区还没有语义内容时，首次探索接受普通查询的有效空结果。依据用户意图和授权的项目证据识别拟建范围，随用户确认记录，不要求先构建模型。已有的模型无效时，不能以空模型为依据记录确认。

### Section: 何时讨论具体的模型修改

用户要求或解决设计问题需要时，讨论具体模型修改，不按受影响的 Element 逐个请求确认。

- 概念内涵或范围变化时，先请用户裁决影响改进目标、范围或方案的重要选择。在 Design Summary 中保留已确认的概念边界和 Definition。
- 对所依据的模型中缺失、过时或不清楚的内容，按[动态维护](element:model-maintenance)判断纳入哪些改善，在 Design Summary 中说明。指导不扩大 Explore 的写入权限。
- 需要新增、移动或重组 Element 时，按[模型写作](element:model-authoring)规定的项目分解方法比较结构方案，在 Design Summary 中保留已确认的结构方向。只改规范行为时，不为此修改 Declaration。

能按已确认的意图和建模规则决定的局部组织，不阻碍交接。无需预先完成层级设计或逐条审阅 Contract。Agent 在 Propose 中把决定展开为完整的 Definition、Contract（包括各 Section 和示例）及必要的局部层级，写入 Semantic Delta，并编写任务。
