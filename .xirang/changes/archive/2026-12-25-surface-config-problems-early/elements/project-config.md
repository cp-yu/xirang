---
entity: element-declaration
identity: project-config
---

## MODIFIED Sections

### Section: 分解与复审指导

下面三个字段各自选择一份指导。未配置某项时，使用该项的默认文件；指定文件时，整份替换该项默认指导，不与其他项合并。

| 字段 | 默认路径 | 使用时机 |
|---|---|---|
| `decomposition` | `.xirang/references/model/decomposition.md` | [形成或重组层级](element:model-authoring)时，非结构工作不加载 |
| `correctionReview` | `.xirang/references/quality/review-after-corrections.md` | Agent 在整轮修正后判断是否需要 Review after Corrections |
| `optimizationReview` | `.xirang/references/quality/review-after-optimization.md` | Agent 根据累计保留的优化判断是否需要 Review after Optimization |

每项只接受非空的指导文件路径，不接受内联正文。绝对路径包括 Windows 盘符路径。相对路径以项目根目录为基准，遵循[路径规则](element:results-and-diagnostics)。不含路径分隔符的值也按相对路径定位，不按方法名查找。非字符串、空串，或相对路径含反斜杠或 `..` 路径段时，普通读取告警并略去该项，不用默认文件顶替。

普通加载原样提供路径，不检查文件是否存在，也不解释正文。[读取指导和校验配置](element:config-command)时检查所指文件是否存在且可读。工作开始时[读取挂接点](element:extensions)也作这项检查，路径不合法、文件缺失或不可读都按读取失败处理。

Agent 在对应决策点读取并执行各自的复审指导。项目可以单独要求所有修正或所有保留的优化都接受独立复审。这些选择不改变委派、交付或导入协议，也不由 CLI 裁决是否复审。

### Section: 启用扩展与确定字段归属

`extensions` 按顺序列出启用的[扩展](element:extensions)。每项是非空字符串，填写内置扩展名，或以绝对路径、相对项目根目录的路径指向扩展目录。不是列表时告警并略去该字段；列表成员不是字符串或为空串时，只告警并略去该项。工作开始时[读取挂接点](element:extensions)则按读取失败处理。

普通加载、只查询核心字段和 `update` 对项目配置的校验都只读项目配置，扩展损坏不妨碍核心查询。查询时，框架预先定义的 `git` 字段也按核心字段处理。

完整查询和显式选择项目扩展字段时，按[扩展的识别与配置归属规则](element:extensions)读取声明，不读取扩展的指导正文。标识无效、未知或重复时，仍保留能独立确定的其他字段。

普通读取对无归属的未知字段告警并略去，不解释其值。即使值像版本号或指导路径，也不据此选择格式、提供默认路径或校验它指向的文件。

扩展名、目录和 `extension.yaml` 是否完整有效，由配置校验与 Hook 读取按各自范围检查。
