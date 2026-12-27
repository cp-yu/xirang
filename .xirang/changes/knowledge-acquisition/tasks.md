## Goals

- [x] G1: 让用户和程序从所选模型取得同一份总览，在实际起点为 Project Root 时直接读到已有的完整根 Contract。
  - Proposal: 以合理成本取得当前判断的充分依据
  - Design: 从整体认识到当前判断
  - Contract: `arch-outline` / Section "从起点展开层级"
  - Contract: `arch-outline` / Section "呈现分支与全局规模"
  - Contract: `arch-outline` / Section "选择呈现方式"
  - Contract: `arch-outline` / Section "空层级与读取失败"
  - Contract: `arch-outline` / Section "Key Examples"
  - Contract: `model-reading` / Section "选择要读的模型"
  - Verify: 按知识获取验收标准第 1 项对照所选模型核实三种输出、空结果与失败诊断，排除混用来源、预期内容无效时回退和局部分支重复附带根正文；核实原有附加数据、其他查询、帮助、补全和集成说明。

- [x] G2: 让各阶段与独立角色从实际工作入口按判断取得、复用和补足依据，按职责交接实施所需的知识。
  - Proposal: 以合理成本取得当前判断的充分依据
  - Design: 把依据送到作判断的人；工作指导的定稿依据
  - Contract: `context-design-principles` / Section "充分性"
  - Contract: `model-reading` / Section "从总览找到负责的承诺"
  - Contract: `model-reading` / Section "当前判断需要的充分依据"
  - Contract: `model-reading` / Section "恢复整体理解与补读缺失内容"
  - Contract: `model-reading` / Section "读取活动 Change 的预期内容"
  - Contract: `agent` / Section "处理大输出"
  - Contract: `explore` / Section "查明已有承诺和影响范围"
  - Contract: `explore` / Section "Key Examples"
  - Contract: `propose` / Section "核实既有承诺和方案"
  - Contract: `apply` / Section "开始或恢复前核对整个 Change"
  - Contract: `apply` / Section "从适用承诺追到实际行为"
  - Contract: `subagents` / Section "独立取得判断依据"
  - Contract: `reviewer` / Section "从承诺追到受审实现"
  - Contract: `optimizer` / Section "从当前实现独立调查"
  - Contract: `guidance` / Section "按执行者和需要的时机组织"
  - Verify: 按知识获取验收标准第 2 项核对定稿、生成入口、角色顺序、读取来源与委派边界。确认旧的固定检索步骤、全文和祖先限制、扩大前陈述及停止条件不再支配判断，主动调查、方案求证、截断补读和项目指定的读取要求仍有效。提示词持久化逐字断言仅限协议标记、失败即停止的门禁、禁止操作和明确退役的标记，不固定解释文案、标题顺序或示例措辞。

- [x] G3: 在已有模型上用可比的实际工作评价知识获取的充分性、成果与全任务成本。
  - Proposal: 以合理成本取得当前判断的充分依据
  - Design: 以合理成本取得当前判断的充分依据；共同效果与取证
  - Contract: `model-reading` / Section "怎样评价知识获取的改进"
  - Contract: `model-reading` / Section "Key Examples"
  - Verify: 按知识获取验收标准第 2、3 项及行为对照要求，用 `llmgw/gpt-6.2-sol` 对比基线和新版，核实各自判断之前真正取得的内容与未发现的问题，区分不同失误来源；对照基线评价决定性遗漏、工作成果、成本与波动，不能仅凭指令可达或答对判定成功。
  - [-] 追加行为试跑，补测完整有效总览的复用、丢失或过期后的恢复和实施委派中不明行为的反馈。
    - Skip: 用户决定不再新增 LLM 试跑；只评价已有轨迹，未覆盖的行为仍未验证。

- [x] G4: 让项目独立选择动态维护方法，安装、更新、配置读取、校验和工作开始时的检查均能使用正确的指导。
  - Proposal: 随 Change 保持并改善建模质量
  - Design: 让项目独立选择维护方法
  - Contract: `project-config` / Section "新建与更新"
  - Contract: `project-config` / Section "分解与复审指导"
  - Contract: `project-config` / Section "分解、动态维护与复审指导"
  - Contract: `project-config` / Section "Key Examples"
  - Contract: `config-command` / Section "发现项目配置"
  - Contract: `config-command` / Section "查询有效值"
  - Contract: `config-command` / Section "读取指导文件"
  - Contract: `config-command` / Section "校验范围与结论"
  - Contract: `extensions` / Section "Hook 的作用与边界"
  - Contract: `extensions` / Section "读取与预览指导"
  - Contract: `guidance` / Section "使用命令结果与项目配置"
  - Contract: `guidance` / Section "复用与读取失败"
  - Contract: `shared-references` / Section "内置文件的位置和清单"
  - Contract: `shared-references` / Section "项目选择的指导"
  - Contract: `workspace-and-configuration` / Section "让工作指导与配置一致"
  - Contract: `workspace` / Section "项目配置的创建与保护"
  - Contract: `workspace` / Section "安装与更新后的提示"
  - Contract: `workspace` / Section "Key Examples"
  - Contract: `agent-workbench` / Section "同步、保护用户文件与失败恢复"
  - Verify: 按建模质量验收标准第 1 项核对默认与自选文件、跨平台路径、升级与恢复、无工具安装、配置说明和实际结果。确认不再限于原有三项策略，不合并或替换不可用的选择，既有分解与复审能力、完成时的检查例外和用户文件均保留。

- [x] G5: 让维护与分解指导在判断改动范围前生效，落实可替换的默认策略和不能随策略取消的修订责任。
  - Proposal: 随 Change 保持并改善建模质量
  - Design: 判断维护范围，不以已经决定修改为前提；工作指导的定稿依据
  - Contract: `model-maintenance` / Section "判断改动范围前取得两份指导"
  - Contract: `model-maintenance` / Section "项目可选择的策略与共同责任"
  - Contract: `model-maintenance` / Section "默认策略下主动审视哪些内容"
  - Contract: `model-maintenance` / Section "默认策略下怎样重新抽象"
  - Contract: `model-maintenance` / Section "默认策略下从未来的工作审视知识获取"
  - Contract: `guidance` / Section "写作、配置与记录的读取入口"
  - Contract: `model-authoring` / Section "形成和重组层级"
  - Contract: `model-authoring` / Section "Key Examples"
  - Contract: `model-authoring` / Section "归并共同的概念与规则"
  - Contract: `model-authoring` / Section "修订受影响的内容"
  - Contract: `explore` / Section "何时讨论具体的模型修改"
  - Contract: `propose` / Section "把设计写入制品"
  - Contract: `change-authoring` / Section "分析影响"
  - Contract: `change-authoring` / Section "内容归入哪份制品"
  - Contract: `change-authoring` / Section "修订已有的 Change"
  - Contract: `semantic-delta` / Section "怎样确定演进后的模型"
  - Contract: `snack` / Section "辨别行为和结构的变化"
  - Contract: `snack` / Section "按证据调和制品"
  - Verify: 对照定稿和建模质量验收标准第 1、2 项，核实共享指导与各生成入口在需要时可用。确认不再等到重组层级才取分解指导、不再一律先问是否改善仅使用的内容，也不再排除只改组织的修订。核实分解指导的编写责任、共同写作要求、术语一致性和无关内容保护；沿用 G2 的提示词验证限制。

- [x] G6: 用实际演进结果评价默认与自选维护方法，验证主动审视、按需改善与完整处理关联影响可以同时成立。
  - Proposal: 随 Change 保持并改善建模质量
  - Design: 随 Change 保持并改善建模质量；共同效果与取证
  - Contract: `semantic-model` / Section "模型质量的判断标准"
  - Contract: `model-maintenance` / Section "Key Examples"
  - Contract: `snack` / Section "Key Examples"
  - Verify: 按建模质量验收标准第 2、3 项与行为对照要求，用 `llmgw/gpt-6.2-sol` 对比基线和新版，依据实际读取时机、用户交互和完整的 Expected Semantic Model 核实策略选择、范围、重新抽象、关联后果与授权边界，区分有益改善、必要修订和无谓改写。
  - [-] 追加行为试跑，补测单纯实施与维护策略建议超出授权的边界。
    - Skip: 用户决定不再新增 LLM 试跑；保留已有边界证据及其限制。

- [x] G7: 以独立读者完成下一次工作的结果，验证两项改进的共同效果。
  - Proposal: 以合理成本取得当前判断的充分依据
  - Proposal: 随 Change 保持并改善建模质量
  - Design: 共同效果与取证
  - Verify: 核实 Agent A、Agent B 均使用 `llmgw/gpt-6.2-sol`，两次工作真实衔接且上下文隔离；分别对照完整项目意图、后续读者实际可用的模型与规范、最终成果和全程成本作出判断，不能以读全有缺陷的模型或节省成本抵消承诺遗漏。

## Required Corrections

- [x] R1: 修正多处规则一同演进时只归并改动部分、仍重复规定共同前提的问题。
  - Contract: `model-authoring` / Section "归并共同的概念与规则"
  - Verify: 对照 G6 的重复场景和独立新题，核实演进后的完整模型只在适当归属表达一次共同规则，包括仍适用的未改部分；保留各自不同的条件、例外和实际关联后果，不把相似但独立的要求强行合并。

- [x] R2: 修正从当前模型转向预期内容时跳过适用默认总览的问题。
  - Contract: `model-reading` / Section "恢复整体理解与补读缺失内容"
  - Contract: `model-reading` / Section "读取活动 Change 的预期内容"
  - Verify: 核对实际入口的读取顺序和内容，区分当前总览、预期总览、改动索引与对象正文；已有完整有效的预期总览时可复用，缺失或失效时先独立取得，再按需查阅详情。
  - [-] 用新试次复验补明命令后执行者是否按要求取得或复用预期总览。
    - Skip: 用户决定不再新增 LLM 试跑；本次只核实入口、指导与实际命令，不把修订后的执行效果判为通过。

- [ ] R3: 在 Reviewer 的独立入口明确要求取得改动索引，并区分模型没有实际改动与 Semantic Delta 没有 Entry。
  - Contract: `reviewer` / Section "从承诺追到受审实现"
  - Verify: 从生成的 Reviewer 入口核实完整计划、预期总览、改动索引和委派范围内正文的读取要求。对照总览未展示的深层修订和原文未变的 Entry，检查索引判断边界，不扩大其他角色的读取要求。
