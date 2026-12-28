## Goals

- [x] G1: 让 Agent 在所有阶段和 Build 中使用模型已有的术语，沿用原话时只替换术语。
  - Proposal: 与模型已有的术语保持一致
  - Design: 与模型一致是共同要求，采用业内术语由项目选择；工作指导的定稿依据中的 `core-wording` 与 `authoring-line-40-wording`
  - Contract: `writing` / Section "使用模型已有的术语"
  - Contract: `writing` / Section "Key Examples"
  - Verify: 按「与模型已有的术语保持一致」的验收标准，核对生成的各入口和角色制品，完成 3 次实测并依据完整会话判断。提示词的含义与措辞只作一次性评估，不写持久测试。

- [x] G2: 提供默认不启用的内置扩展 `terminology`，并使安装、启用、停用、诊断和恢复对全部内置扩展表现一致。
  - Proposal: 可选地采用业内既定的术语
  - Design: 内置扩展 `terminology`；内置扩展由一份名单确定；工作指导的定稿依据中的 `extension-wording` 与 `self-review-wording`
  - Contract: `terminology-extension` / Section "启用与追加位置"
  - Contract: `terminology-extension` / Section "确认内容前选定术语"
  - Contract: `terminology-extension` / Section "自查前核对术语"
  - Contract: `terminology-extension` / Section "Key Examples"
  - Contract: `extensions` / Section "声明与启用扩展"
  - Contract: `extensions` / Section "识别扩展与配置归属"
  - Contract: `extensions` / Section "校验扩展"
  - Contract: `extensions` / Section "Key Examples"
  - Contract: `project-config` / Section "启用扩展与确定字段归属"
  - Contract: `workspace` / Section "工作区保存什么"
  - Contract: `workspace` / Section "Key Examples"
  - Verify: 按「可选地采用业内既定的术语」的验收标准，用自动化测试核实程序行为，用 3 次实测记录自查前核对的结果。确认 `git` 扩展、项目扩展和没有启用新扩展的项目保持原有行为，用户文件和已有配置不被改写，现行文档与实际命令一致。

- [x] G3: 让指导、模型和术语表用同一套词描述模型内容，保持模型写作的要求和归并效果。
  - Proposal: 统一息壤描述模型内容的用词
  - Design: 统一描述模型内容的用词；工作指导的定稿依据中的 `authoring-other-lines-wording` 与 `authoring-line-36-wording`
  - Contract: `hierarchical-elements` / Section "概念与规则的归属"
  - Contract: `hierarchical-elements` / Section "语义的归属"
  - Contract: `model-authoring` / Section "从两个方向形成抽象"
  - Contract: `model-authoring` / Section "归并共同的概念与规则"
  - Contract: `model-authoring` / Section "归并共同的语义"
  - Contract: `model-authoring` / Section "编写 Contract"
  - Contract: `section` / Section "按能独立演进的机制划分"
  - Verify: 按「统一息壤描述模型内容的用词」的验收标准，核对指导源文件、生成的 Agent 工作台、Expected Semantic Model 和术语表，确认现行内容不再用并列说法作总称、历史材料保持原样，并完成 3 次归并实测。

## Required Corrections

- [x] R1: 两个内置扩展指向同一目录时，按每次引用要求的身份校验声明，不送达其他扩展的指导。
  - Contract: `extensions` / Section "识别扩展与配置归属"
  - Verify: 核对双向链接、两种启用顺序和路径别名；身份不符时配置校验、扩展校验和挂接点读取都失败，独立启用正确的扩展不受影响。

- [x] R2: 同一声明的所有引用都参与重复判断，身份不符的引用不能授予或掩盖配置归属。
  - Contract: `extensions` / Section "识别扩展与配置归属"
  - Verify: 两种顺序和不同路径都列出全部重复位置，完整查询略去冲突值，显式选择失败；其他合法字段和单独启用正确扩展时的查询仍正常。
