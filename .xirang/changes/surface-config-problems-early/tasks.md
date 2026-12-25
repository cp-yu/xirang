## Goals

- [x] G1: 按字段查询配置时，诊断与“影响所选字段”的定义一致
  - Proposal: 说清哪些问题影响所选字段
  - Design: 判断问题是否影响所选字段
  - Contract: `config-command` / Section "按请求范围报告问题"
  - Contract: `config-command` / Section "Key Examples"
  - Verify: 按验收标准“影响所选字段”逐项核对默认输出与 JSON，并确认完整查询和 `xirang config check` 仍列出全部问题。
- [x] G2: 读取挂接点时一次报告以后会让工作停下的配置问题，归档和提升 Candidate 的检查范围不变
  - Proposal: 阶段开始时报告会让工作停下的配置问题
  - Design: 阶段开始时检查
  - Contract: `extensions` / Section "读取与预览指导"
  - Contract: `extensions` / Section "校验扩展"
  - Contract: `extensions` / Section "Key Examples"
  - Contract: `project-config` / Section "分解与复审指导"
  - Verify: 按验收标准“阶段开始时检查”逐项核对失败、修复后重试、仍只警告的情形和归档路径，并确认配置完好时输出不变。
- [x] G3: 用户文档说明新的判断标准、检查范围和处理方法
  - Proposal: 说清哪些问题影响所选字段
  - Proposal: 阶段开始时报告会让工作停下的配置问题
  - Design: 阶段开始时检查
  - Verify: 对照 Contract 和实际 CLI 输出核对 CLI 文档与生成的挂接点说明，没有“只检查所请求挂接点”的过时说法。
- [x] G4: 关闭 Roadmap 中的对应条目
  - Design: Roadmap
  - Verify: 在原始检出的 `.roadmap/roadmap.org` 中确认条目已关闭，并注明实际范围还包括代码修正和提前检查。
- [x] G5: `extensions` 没写成列表或含非法项时，开工读取挂接点失败
  - Proposal: 阶段开始时报告会让工作停下的配置问题
  - Design: 阶段开始时检查
  - Contract: `extensions` / Section "读取与预览指导"
  - Contract: `extensions` / Section "Key Examples"
  - Contract: `project-config` / Section "启用扩展与确定字段归属"
  - Verify: 非列表、非字符串项和空串在开工读取时失败且不返回指导；归档挂接点与普通配置查询仍只警告。

## Required Corrections

- [x] R1: `extensions` 中的非法项丢掉了扩展时，查询该扩展的字段不再把这一项算作“不影响所选字段”
  - Proposal: 说清哪些问题影响所选字段
  - Contract: `config-command` / Section "按请求范围报告问题"
  - Verify: 选这类扩展字段时逐条报告该非法项；只选无关字段时仍合为一条 info。
- [x] R2: 配置无法解析时，开工读取同样要求解决前不继续
  - Contract: `extensions` / Section "读取与预览指导"
  - Verify: 错误事实、定位和修复信息与其他命令一致，开工读取另带停工要求。
- [x] R3: 扩展声明中 `name` 以外的重复键或无法解析的别名，不再使可读的扩展名被当作读不出
  - Proposal: 说清哪些问题影响所选字段
  - Contract: `config-command` / Section "按请求范围报告问题"
  - Verify: 这两类声明指向自身为失败原因；重复的 `name` 与被语法错误吞没的名称仍按读不出处理；非法 `extensions` 项的 `affects` 指向所选字段。
- [x] R4: 配置不是映射时，以及收尾挂接点读取失败时，同样要求解决前不继续
  - Contract: `extensions` / Section "读取与预览指导"
  - Verify: 空文件、仅注释、列表、标量、无法解析和不兼容字段在开工与收尾挂接点都带停工要求。
