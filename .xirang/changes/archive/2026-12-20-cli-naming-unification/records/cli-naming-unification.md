---
entity: confirmed-design-record
change: cli-naming-unification
semanticModelFingerprint: 35a9f98d3d21c4510e3966fad0206c107fe0baa52870d1b32cfb4c0ba92130fa
---
schemaVersion: 4
context: change
relatedIdentities: []
entries:
  - identity: change-scope
    nature: normative
    decision: accepted
    content: |
      本 Change 合并术语调研 TODO 的 T16（CLI 文本与对外命名统一）与 T5（模型三态命名），作为一个 Change 完成，直接破坏兼容，不设别名或过渡期。
      规则以 docs/cli-conventions.md 为准（语言、大小写、字面值引用、错误消息、对外命名）；用词以 docs/glossary.md 为准。
      工作清单来源：.xirang/docs/terminology-audit/cli-prompt-terminology.md 的 K、M、N、P 组。
      用户于 2026-12-20 选定此项为下一个 Change（相对 T17、T6+T18、T10/T11），理由：先固定对外协议名，后续提示词与正文修订直接引用最终名称。
  - identity: three-state-naming
    nature: normative
    decision: accepted
    content: |
      （T5，用户此前在术语调研中已确认）模型状态取值 `formal` → `current`，与 `expected`、`candidate` 构成三态；
      `formal-only` → `current-only`，`formal-model-invalid` → `current-model-invalid`；
      字段 `formalFingerprint` → `semanticModelFingerprint`（与 Decision Record frontmatter 同名字段对齐）；
      CLI 文案需要对比时写 current Semantic Model，不致歧义时写 Semantic Model；
      内部变量名（`formalRoot`、`formalDiagnostics` 等）同一 Change 内一并改名。
  - identity: persisted-formats-included
    nature: normative
    decision: accepted
    content: |
      持久化格式（写入项目文件的键名、取值与格式）中不符合约定的名称也在本 Change 内改名，而不是只改 CLI 输出与对外文本。
      用户于 2026-12-20 在三个选项中选择此项；被否决的选项：只改输出、持久化格式另起小 Change；不走 Xirang 流程、事后用 snack 补记。
      背景：上一个 Change（contract-syntax-simplification）改了模型语法，全局 CLI 读不了分支模型，流程命令与被改代码版本错位。本选择意味着本 Change 自身的 Change 文件、质量记录等在实施中会被两个版本的 CLI 交叉读写，自举需专门安排（见 bootstrap-arrangement）。
  - identity: bootstrap-arrangement
    nature: normative
    decision: accepted
    content: |
      自举安排（Agent 依据持久化盘点推出的默认，用户未提出异议，2026-12-20）：本 Change 自身 `.quality.json` 写入新取值之后（即记录 Opt 时），本 Change 的流程命令统一使用分支 CLI（`node bin/xirang.js`）；Review 配对使用分支 CLI 与分支生成的提示词，不混用新提示词与旧输出。全局 CLI 在合并到 main 后再重装。
  - identity: user-project-migration
    nature: normative
    decision: accepted
    content: |
      用户项目中已有的旧持久化文件：不提供迁移工具，也不加专门诊断。changeset 写明手动迁移方法：把活动 Change 的 `.quality.json` 中 `"not_performed"` 改为 `"not-performed"`。旧 promotion.yaml 不读取，不受影响。
      用户于 2026-12-20 确认。理由：受影响的只有一个取值，且只出现在记录过不执行 Opt 的活动 Change 中；与 contract-syntax-simplification 的处理一致。
      被否决的选项：读到旧值时给出专门错误（需在代码中永久保留识别旧值的分支）；提供一次性迁移命令（投入与范围不相称）。
  - identity: command-option-names-deferred
    nature: normative
    decision: accepted
    content: |
      命令名与选项名不在本 Change 范围内，留到以后单独处理（可与 T17 提示词元词汇统一一起考虑）。涉及调研条目 P-8（validate / arch validate；--preview / --review）、P-9（view 与 Semantic Browser）、P-26（--history）、P-28（--details）、P-29（--assign 与 created / opened）等。
      选项与命令的说明文字（help 文案）仍按 docs/cli-conventions.md 修订，只是不改名称本身。
      用户于 2026-12-20 确认；理由：命令名是用户与提示词里最常写的名称，改动面与 T17 重叠；本 Change 已包含持久化格式改名，避免叠加自举风险。
  - identity: semantic-browser-excluded
    nature: normative
    decision: excluded
    content: |
      （已被 semantic-browser-removal 取代）原决定：本 Change 不修改 Semantic Browser 相关内容（likec4/**），理由是 Browser 后续会拆离、同步改名不值得。
      用户于 2026-12-20 随后改为在本 Change 中直接删除 likec4 相关内容。
  - identity: semantic-browser-removal
    nature: normative
    decision: accepted
    content: |
      本 Change 顺手直接删除 likec4 相关内容（Semantic Browser 及其 vendored likec4 工作区），不为它保留数据协议旧名或转换层。
      用户于 2026-12-20 决定；后续拆离以“删除前的当前提交”加未来息壤架构为基础另建仓库，因此本仓库无需保留 Browser 代码。
      被否决的选项：CLI 内部改名、在 view.ts 生成 Browser 数据时转回旧名；Browser 读取的名称本次全部不改。
  - identity: likec4-removal-scope
    nature: normative
    decision: accepted
    content: |
      删除范围的边界已由 arch-export-removal、views-removal、kind-presentation-removal、removal-code-build-ci-tests、removal-model-docs-skills 确定。
  - identity: arch-export-removal
    nature: normative
    decision: accepted
    content: |
      `xirang arch export` 随 likec4 一起删除：命令、src/core/likec4/ 的生成器与产物缓存、arch/runner.ts、模型元素 `arch-export` 及相关文档示例。
      用户于 2026-12-20 确认。理由：它依赖与 Browser 共用的 likec4 生成、缓存与运行基础设施，可视化能力随拆离后的仓库一起走。
      被否决的选项：改用 npm 发布的 `likec4` 包保留导出（需重写运行方式并单独维护生成器与缓存）。
  - identity: views-removal
    nature: normative
    decision: accepted
    content: |
      Views 概念随 Semantic Browser 一起拆离：删除 `views` 维度及其子树的模型元素（views、view-composition、authored-views、full-model-view、view-presentation、text-presentation、visual-presentation 及其下 3 个 browser-specification），以及 CLI 对 Authored View 的全部支持（`views` 分区、`authored-view` 实体的解析、校验、Delta、diff、序列化、同步与写回）。
      已存在的 Views 内容不做处理：CLI 不再读取 `.xirang/model/views/` 这类非标准文件，与模型目录中其他非标准文件一样忽略，不报错、不迁移、不删除。
      用户于 2026-12-20 决定，条件是“Views 实际没怎么使用”；Agent 已核实：
      - 本仓库只有 1 个 Authored View（.xirang/model/views/workflow.md），git 历史中只有一次渲染修复提交触及，从未经 Change Delta 修改；
      - include / exclude / autoLayout 的语义只被 Browser（src/core/view.ts、src/core/likec4/）消费，其余代码只是通用的解析、校验、Delta、diff、序列化管道；
      - 现行 CLI 已忽略模型目录下的非标准目录（实测加入 `.xirang/model/notes/` 后 `check --all` 仍通过）。
      被否决的选项：保留 Views 概念与 Authored View 格式，只删 Browser 实现。
  - identity: removal-code-build-ci-tests
    nature: normative
    decision: accepted
    content: |
      删除清单第 1 组（代码、构建、CI、测试），用户于 2026-12-20 确认：
      - 整个 likec4/ 目录；
      - 命令 `xirang view`、`xirang arch export`（arch/export.ts、arch/runner.ts）及补全条目；
      - src/core/view.ts、view-source-watcher.ts、src/core/likec4/（local-names.ts 迁出保留，供 arch 元素查找使用）；
      - `views` 分区与 `authored-view` 实体在解析、校验、Delta、diff、序列化、同步、写回、show、expected 中的处理；
      - build.js 的 LikeC4 构建步骤；package.json 的 files 中 likec4、likec4:* 与 test:likec4 脚本、likec4 依赖、Playwright 依赖与 test:e2e* 脚本；playwright.config.ts；scripts/test-packed-install.mjs 的 likec4 部署与校验；
      - test/e2e/、tests/e2e/、test/core/likec4/、view* 测试、test/fixtures/contract-browser/ 删除，scripts/test-suite.mjs 去掉相应条目，部分涉及的测试删除相应用例；
      - CI：删除 test-windows.yml 与 windows-semantic-browser.yml；windows.yml 删除 Candidate View 与 Contract handler 步骤，保留 Neovim 与记录路径检查并改为名副其实的名称；xirang-v2-cross-platform.yml、release-assets.yml 去掉 likec4 与 Playwright 步骤。
      CI 文件只在 Apply 中修改；未经用户确认不运行 CI。
  - identity: kind-presentation-removal
    nature: normative
    decision: accepted
    content: |
      删除 Kind 上的呈现字段：Element Kind 的 `nodePresentation`（shape、color、border）与 Relationship Kind 的 `presentation`。
      范围：解析与校验（含诊断码 `INVALID_NODE_PRESENTATION`、`INVALID_RELATIONSHIP_PRESENTATION`）、`arch outline` 中对应输出、模型元素 `metamodel` 中映射到 LikeC4 的规定。
      已有的值不处理：作为未知字段被静默忽略（Agent 实测：Kind frontmatter 加入无关字段 `foo: bar` 后 `check --all` 仍通过）；本仓库 metamodel/perspective.md 中的值原样保留。
      用户于 2026-12-20 确认。理由：与 Views 相同，只为画图服务，Browser 拆离后没有消费者。
      被否决的选项：保留格式与校验，留给拆离后的 Browser。
  - identity: example-change-untouched
    nature: normative
    decision: accepted
    content: |
      活动 Change `test-change-derived-view` 保持不动：不放弃、不修改。用户于 2026-12-20 说明它是一个示例 Change（Example Change）。
      已知影响：它的 Delta 修改 `authored-views`、在 `view-composition` 下新增元素并使用 `supports-presentation` 关系，本 Change 删除这些内容后它将无法通过校验；`check --all` 会因它报错，这是已接受的结果，本 Change 的验证据此区分该已知失败。
      被否决的选项：在 main 上先用 abandon 流程放弃它。
  - identity: removal-model-docs-skills
    nature: normative
    decision: accepted
    content: |
      删除清单第 2 组（模型、项目文档、技能），用户于 2026-12-20 确认：
      - Semantic Delta：删除 18 个 Element——web 子树（web、semantic-browser、xirang-contract-delivery、xirang-diff-overlay、diff-overview-navigation、text-diff-presentation、xirang-projection-service）、views 子树（views、view-composition、authored-views、full-model-view、view-presentation、text-presentation、visual-presentation、full-model-layout-selection、nested-container-presentation、zoom-level-presentation）与 arch-export；删除 Element Kind `browser-specification` 与 Relationship Kind `supports-presentation` 及其 3 条关系；修改约 20 个 Element，删去 Browser、LikeC4、Views、`views/`、呈现字段、`xirang view`、`arch export` 相关内容（cli、interaction-surfaces、deterministic-operations、semantic-model、metamodel、semantic-delta、semantic-delta-entry、semantic-validation、arch-validate、arch-outline、arch-plan-remove、expected-command、change-sync、neovim、semantic-model-build、explore、design-exploration、delivery-validation、authoring-conventions、relationship-semantics，编写 Delta 时新发现的提及同样处理）。
      - 项目文档：xirang-definition.md 删除 Views（含 Authored Views）一节与 Realization 下的 Semantic Browser；xirang-contract.md 删除 `views/` 分区与 Authored View 存储规定；docs/architecture-integration.md 删除 LikeC4 部分，剩余若与 xirang-contract.md 重复则整篇删除并把 docs/xirang-integration.md 的链接改指 xirang-contract.md；docs/glossary.md 删除 View、Authored View、Derived View、Model View、Change-derived View、Semantic Browser 词条；README.md 与 docs/ 下 cli、commands、concepts、getting-started、installation、workflows、xirang-integration 删除相关命令、示例与说明；新增 changeset 写明 BREAKING 删除项。
      - 项目技能：删除 .pi/skills/context2skill-created/xirang-browser-testing/；xirang-release 技能删除 likec4 部署、`xirang view` HTTP 检查与已删除 CI 的名称说明。
      - 写作指导（build/authoring.md、model/context.md、artifacts/semantic-delta.md、build/promotion.md）的删除按 explore.before 钩子逐处确认。
      - 记录 model-classification-and-presentation.md 中 `view-presets-for-rendering` 因此失效；该记录不属本 Change，不修改，只在 design 中注明。
  - identity: guidance-build-authoring-views
    nature: normative
    decision: accepted
    content: |
      guidance/references/build/authoring.md（第 13–20 行，Build 编写 Candidate 的格式表）确认改法，用户于 2026-12-20 确认：
      - 删除表格行 `| \`authored-view\` | \`identity\`, \`include\`; optional \`exclude\`, \`of\`, \`title\`, \`autoLayout\` |`；
      - `parent: null` 一条只保留 “`parent: null` marks the single Project Root.”，删除 include / exclude / of 的说明；
      - 删除 “- A `views/` unit has no body.”；
      - 默认文件命名中删除 “`views/<view identity>.md`,”。
      理由：Authored View 已从模型格式删除，`views/` 不再被读取；include、exclude、of 只是 authored-view 字段说明。
  - identity: mechanical-edits-no-confirmation
    nature: informative
    decision: accepted
    content: |
      用户于 2026-12-20 说明：随已确认决定产生的机械修改（如删除已退役格式的字段说明、路径列举）不需要逐处询问；explore.before 钩子的逐处确认只针对提示词的主要修改。
  - identity: guidance-views-mechanical
    nature: normative
    decision: accepted
    content: |
      写作指导中随 Views 删除的机械修改（第 1 处 build/authoring.md 格式表已由用户逐处确认，见 guidance-build-authoring-views；decomposition.md 第 2 条见 guidance-decomposition-view；其余按用户说明不再逐处询问）：
      - guidance/references/model/context.md：第 5 行 `.xirang/model/{metamodel,elements,relationships,views}/` 改为 `{metamodel,elements,relationships}`；第 18 行默认命名删除 “`views/<view identity>.md`,”（用户已确认）；
      - guidance/references/build/authoring.md：第 26 行删除 “, or Authored View” 一类对 Authored View 语义的列举；第 27、30 行依赖顺序删除末尾 “→ Authored Views”；
      - guidance/references/artifacts/semantic-delta.md：frontmatter 描述中的 “relationships, and views” 改为 “and relationships”；分区列举改为 “across `elements/`, `metamodel/`, and `relationships/`”；删除 “- authored-view: identity, include; optional exclude, of, title, autoLayout”；“Declaration, Kind, and View entries” 改为 “Declaration and Kind entries”；删除 “- `views/` units contain one Authored View entry.”；删除 `views/<view identity>.md` 模板块；
      - guidance/references/build/promotion.md 第 13 行目录列举删除 `.xirang/model/views`；
      - guidance/references/model/decomposition.md 第 3 条 “cross-view collaboration” 改为 “cross-perspective collaboration”（View 删除后 view 一词易误读）；
      - 项目分解技能 .pi/skills/xirang-project-decomposition/SKILL.md 第 28 行 “它不是 View/呈现投影层” 改为 “它不是呈现投影层”；
      - CLI 内置的 Delta / Candidate 模板与 definitions/change-artifacts.yaml 的 generates glob 中同类内容一并删除。
      起因：用户于 2026-12-20 要求全局搜索 view，Agent 据此补齐此前遗漏的位置。
  - identity: persisted-rename-inventory
    nature: normative
    decision: accepted
    content: |
      持久化格式中需要改名的只有两处（Agent 盘点：其余 Decision Record、配置、.git-isolation.json、candidate.yaml、Delta 与模型 frontmatter 已符合约定）：
      - Change 的 `.quality.json`：`opt.disposition` 取值 `not_performed` → `not-performed`（status 输出已用 `not-performed`）；CLI 只回读活动 Change 的质量记录；
      - `.xirang/history/builds/*/promotion.yaml`：`previousFormalFingerprint` → `previousSemanticModelFingerprint`（T5）；该文件 CLI 只写不读；随 Views 删除，新文件不再写 `previous.views`。
      Agent 盘点后呈现，用户未提出异议（2026-12-20）。
  - identity: error-code-full-rename
    nature: normative
    decision: accepted
    content: |
      错误码全部按 docs/cli-conventions.md 的“领域 + 对象 + 状况”改名：包括状况前置的码（盘点时 294 个中有 129 个，如 `INVALID_CONFIG`、`UNKNOWN_CHANGE`、`MISSING_PARENT`、`MALFORMED_FRONTMATTER`）、缺领域的码（如 `CANCELLED`、`FINAL_NEWLINE`）与同义并存的码（如 `CONFIG_VALUE_INVALID` / `INVALID_CONFIG`；`RECORD_WRITE_BUSY` / `ARCHIVE_WRITE_BUSY` / `QUALITY_RECORD_LOCKED`）。随 Browser 与 Views 删除的 16 个码直接移除。
      做法：Agent 出完整新旧对照表，按领域分组请用户过目，仅命名有歧义处单独询问。测试与指导中的引用同步修改。
      用户于 2026-12-20 确认。理由：约定允许直接修改现有写法；错误码被 Agent 与测试按字面引用，部分修改会让两种风格长期并存；本 Change 已破坏兼容，一次改完代价最低。
      被否决的选项：只合并同义并存的码，约定改为“新增遵循、存量不追溯”。
  - identity: error-code-domain-granularity
    nature: normative
    decision: accepted
    content: |
      错误码的“领域”用具体对象（Element、Element Kind、Section、Assignment、Baseline、Record、Config 等），不加 `MODEL_`、`QUALITY_` 等大领域前缀。
      例：`MISSING_PARENT` → `ELEMENT_PARENT_MISSING`；`INVALID_KIND_ROOT` → `ELEMENT_KIND_ROOT_INVALID`；`ASSIGNMENT_NOT_FOUND` → `ASSIGNMENT_UNKNOWN`；`DIRTY_BASELINE` → `BASELINE_CHECKOUT_DIRTY`。
      用户于 2026-12-20 确认。理由：码更短、直接指出出问题的对象；与已符合约定的 `SECTION_EMPTY`、`CONFIG_VALUE_INVALID`、`RECORD_WRITE_BUSY` 一致。
      被否决的选项：模型类统一加 `MODEL_`、质量流程类统一加 `QUALITY_`。
      来自 `yaml` 库、CLI 原样透传的码不改名（如 `BAD_COLLECTION_TYPE`、`BAD_DIRECTIVE`、`KEY_OVER_1024_CHARS`、`NON_STRING_KEY`、`TAG_RESOLVE_FAILED`）。
  - identity: error-code-mapping
    nature: normative
    decision: accepted
    content: |
      错误码新旧对照（Agent 起草，2026-12-20）。第 1 组（模型）经用户过目确认；用户表示对照无问题，其余组不需逐组询问，由 Agent 按同一规则确定。
      规则：领域 = 具体对象；状况词：MISSING（必需的东西不存在）、UNKNOWN（给出的名字找不到对应对象，原 NOT_FOUND 归入）、INVALID（值违反规则）、MALFORMED（结构无法解析），其余沿用 UNSUPPORTED、MISMATCH、CONFLICT、DUPLICATE、AMBIGUOUS、BUSY、FAILED、UNREADABLE、UNSAFE、ALREADY_EXISTS、REQUIRED 等；同义并存的码合并；一码多义的按用途拆分。
      已符合约定、不改名的 106 个码保持原样（如 SECTION_EMPTY、CONFIG_VALUE_INVALID、ASSIGNMENT_*、ARCHIVE_*、RECORD_WRITE_BUSY）。
      随 Browser 与 Views 删除的码：INVALID_NODE_PRESENTATION INVALID_RELATIONSHIP_PRESENTATION INVALID_VIEW_AUTO_LAYOUT INVALID_VIEW_EXCLUDE INVALID_VIEW_INCLUDE INVALID_VIEW_OF INVALID_VIEW_TITLE LIKEC4_DIAGNOSTIC LIKEC4_IPC_FAILED LIKEC4_STALE_BUILD RESERVED_VIEW_IDENTITY UNRESOLVED_VIEW_REFERENCE VIEW_BODY_UNSUPPORTED VIEW_CACHE_PUBLICATION_FAILED VIEW_RUNTIME_REFRESH_FAILED VIEW_SOURCE_WATCH_FAILED CANDIDATE_RUNTIME_FAILED CHANGE_RUNTIME_FAILED。
      来自 yaml 库、原样透传不改：BAD_COLLECTION_TYPE BAD_DIRECTIVE KEY_OVER_1024_CHARS NON_STRING_KEY TAG_RESOLVE_FAILED。
      Apply 中如发现对照表遗漏或用法与说明不符，按同一规则处理。
      [模型-Element]
      INVALID_ELEMENT_KIND -> ELEMENT_KIND_FIELD_INVALID  # Element 的 kind 字段；加 FIELD 以免误读为 Element Kind 本身无效
      INVALID_ELEMENT_PARENT -> ELEMENT_PARENT_INVALID
      INVALID_ELEMENT_TITLE -> ELEMENT_TITLE_INVALID
      MISSING_ELEMENT_DEFINITION -> ELEMENT_DEFINITION_MISSING
      MISSING_PARENT -> ELEMENT_PARENT_MISSING
      UNRESOLVED_PARENT -> ELEMENT_PARENT_UNKNOWN  # Decision Record structure 中
      MISSING_REQUIRED_CONTRACT -> ELEMENT_CONTRACT_MISSING
      UNSUPPORTED_CONTRACT_CONTENT -> ELEMENT_CONTRACT_CONTENT_UNSUPPORTED
      UNRESOLVED_ELEMENT_REFERENCE -> ELEMENT_REFERENCE_UNKNOWN  # Contract 中引用了不存在的 Element
      LEGACY_ELEMENT_SUMMARY -> ELEMENT_SUMMARY_RETIRED
      CONTAINMENT_CYCLE -> ELEMENT_CONTAINMENT_CYCLE
      INVALID_CONTAINMENT -> ELEMENT_CONTAINMENT_INVALID
      ELEMENT_NOT_FOUND -> ELEMENT_UNKNOWN  # arch 查询给出的 identity 不存在
      [模型-Kind]
      INVALID_KIND_ROOT -> ELEMENT_KIND_ROOT_INVALID
      MISSING_CONTRACT -> ELEMENT_KIND_CONTRACT_MISSING  # Element Kind 未声明 contract
      UNDECLARED_ELEMENT_KIND -> ELEMENT_KIND_UNKNOWN  # 合并：与下一行同义
      UNKNOWN_ELEMENT_KIND -> ELEMENT_KIND_UNKNOWN  # 合并
      UNDECLARED_RELATIONSHIP_KIND -> RELATIONSHIP_KIND_UNKNOWN  # 合并：与下一行同义
      UNKNOWN_RELATIONSHIP_KIND -> RELATIONSHIP_KIND_UNKNOWN  # 合并
      INVALID_KIND_CONSTRAINT -> KIND_CONSTRAINT_INVALID  # Element Kind 与 Relationship Kind 共用
      UNRESOLVED_KIND_REFERENCE -> KIND_REFERENCE_UNKNOWN  # Kind 约束引用了不存在的 Kind
      [模型-Relationship]
      DUPLICATE_RELATION -> RELATIONSHIP_DUPLICATE
      INVALID_RELATION_ENDPOINT -> RELATIONSHIP_ENDPOINT_UNKNOWN  # 合并：与下一行同义
      UNRESOLVED_RELATIONSHIP_ENDPOINT -> RELATIONSHIP_ENDPOINT_UNKNOWN  # 合并
      PRECEDES_CYCLE -> RELATIONSHIP_PRECEDES_CYCLE
      UNSUPPORTED_RELATIONSHIP_FIELD -> RELATIONSHIP_FIELD_UNSUPPORTED
      UNSUPPORTED_RELATIONSHIP_CONTAINER_FIELD -> RELATIONSHIP_CONTAINER_FIELD_UNSUPPORTED
      [模型-Section]
      MALFORMED_SECTION_HEADER -> SECTION_HEADER_MALFORMED
      DUPLICATE_SECTION_NAME -> SECTION_NAME_DUPLICATE  # 合并：与下一行同义
      AMBIGUOUS_SECTION_IDENTITY -> SECTION_NAME_DUPLICATE  # 合并（消息为 Duplicate Sections）
      [模型-Identity]
      INVALID_IDENTITY -> IDENTITY_INVALID
      MISSING_IDENTITY -> IDENTITY_MISSING
      DUPLICATE_IDENTITY -> IDENTITY_DUPLICATE  # 合并：下两行同义
      DUPLICATE_FORMAL_IDENTITY -> IDENTITY_DUPLICATE  # 合并
      DUPLICATE_KIND_IDENTITY -> IDENTITY_DUPLICATE  # 合并
      AMBIGUOUS_IDENTITY -> IDENTITY_AMBIGUOUS
      UNKNOWN_IDENTITY -> IDENTITY_UNKNOWN
      [模型-Project Root]
      INVALID_PROJECT_ROOT -> PROJECT_ROOT_INVALID  # 模型中的根元素
      MISSING_PROJECT_ROOT -> PROJECT_ROOT_MISSING
      MULTIPLE_PROJECT_ROOTS -> PROJECT_ROOT_DUPLICATE
      [模型-Semantic Model]
      SEMANTIC_MODEL_INVALID -> MODEL_INVALID  # 与已有 MODEL_EMPTY、MODEL_ROLLBACK_FAILED 统一用 MODEL
      SEMANTIC_MODEL_MISSING -> MODEL_MISSING
      INVALID_SEMANTIC_DIRECTORY -> MODEL_DIRECTORY_INVALID
      UNREADABLE_SEMANTIC_DIRECTORY -> MODEL_DIRECTORY_UNREADABLE
      FORMAL_STAGING_CLEANUP -> MODEL_STAGING_CLEANUP  # T5
      [模型-Unit]
      MALFORMED_UNIT -> UNIT_MALFORMED
      MALFORMED_FRONTMATTER -> UNIT_FRONTMATTER_MALFORMED
      UNKNOWN_ENTITY -> UNIT_ENTITY_UNKNOWN
      ENTITY_PARTITION_MISMATCH -> UNIT_PARTITION_MISMATCH
      UNREADABLE_SEMANTIC_UNIT -> UNIT_UNREADABLE
      UNSAFE_SEMANTIC_UNIT -> UNIT_PATH_UNSAFE
      NON_UTF8_UNIT_CONTENT -> UNIT_ENCODING_INVALID  # 合并：与 UTF8_REQUIRED 同义
      UTF8_REQUIRED -> UNIT_ENCODING_INVALID  # 合并（Candidate 文本格式检查）
      NON_UTF8_UNIT_PATH -> UNIT_PATH_ENCODING_INVALID
      UTF8_BOM -> UNIT_BOM_UNSUPPORTED
      FINAL_NEWLINE -> UNIT_FINAL_NEWLINE_INVALID
      LINE_ENDING_LF -> UNIT_LINE_ENDING_INVALID
      TRAILING_WHITESPACE -> UNIT_TRAILING_WHITESPACE_INVALID
      UNICODE_NFC -> UNIT_NORMALIZATION_INVALID
      [Delta]
      ADDED_IDENTITY_EXISTS -> DELTA_ADDED_TARGET_EXISTS
      ADDED_IDENTITY_MISSING -> DELTA_ADDED_TARGET_MISSING  # 由操作名拼接：Section 的宿主 Element 不存在
      MODIFIED_IDENTITY_MISSING -> DELTA_MODIFIED_TARGET_MISSING  # 由操作名拼接
      REMOVED_IDENTITY_MISSING -> DELTA_REMOVED_TARGET_MISSING  # 由操作名拼接
      CONFLICTING_OPERATIONS -> DELTA_OPERATION_CONFLICT
      DUPLICATE_OPERATION_BLOCK -> DELTA_OPERATION_BLOCK_DUPLICATE
      EMPTY_OPERATION_BLOCK -> DELTA_OPERATION_BLOCK_EMPTY
      INVALID_OPERATION -> DELTA_OPERATION_INVALID
      MISSING_OPERATION -> DELTA_OPERATION_MISSING
      UNSUPPORTED_OPERATION -> DELTA_OPERATION_UNSUPPORTED
      MALFORMED_SECTION_OPERATION_HEADER -> DELTA_SECTION_HEADER_MALFORMED
      UNSCOPED_SECTION_CONTENT -> DELTA_CONTENT_UNSCOPED
      UNEXPECTED_REMOVED_CONTENT -> DELTA_REMOVED_CONTENT_UNEXPECTED
      UNSUPPORTED_DELTA_FIELD -> DELTA_FIELD_UNSUPPORTED
      RELATIONSHIP_MODIFIED_UNSUPPORTED -> DELTA_RELATIONSHIP_MODIFIED_UNSUPPORTED
      SECTION_HOST_REMOVED -> DELTA_SECTION_HOST_REMOVED
      INVALID_DELTA -> DELTA_INVALID
      TARGET_ROUNDTRIP_MISMATCH -> DELTA_ROUNDTRIP_MISMATCH  # 当前模型加 Delta 无法重建 Expected Semantic Model
      INVALID_SOURCE -> WRITEBACK_SOURCE_INVALID  # delta writeback
      INVALID_TARGET -> WRITEBACK_TARGET_INVALID  # delta writeback
      [Change]
      UNKNOWN_CHANGE -> CHANGE_UNKNOWN  # 合并：与下一行同义
      INVALID_CHANGE -> CHANGE_UNKNOWN  # 合并（writeback：需要有效的活动 Change）
      INVALID_CHANGE_NAME -> CHANGE_NAME_INVALID
      INVALID_CHANGE_DIRECTORY -> CHANGE_DIRECTORY_INVALID
      UNSAFE_CHANGE_DIR -> CHANGE_DIRECTORY_UNSAFE  # 质量记录存储
      INVALID_CHANGE_PATH -> CHANGE_PATH_INVALID
      EMPTY_CHANGE -> CHANGE_EMPTY
      INVALID_PLAN_ENCODING -> PLAN_ENCODING_INVALID
      UNREADABLE_PLAN -> PLAN_UNREADABLE
      INVALID_TASKS -> TASKS_INVALID  # 合并：与已有 TASKS_INVALID 同义
      UNREADABLE_TASKS -> TASKS_UNREADABLE
      INCOMPLETE_GOALS -> TASKS_GOALS_INCOMPLETE
      ARCHIVE_ALREADY_ARCHIVED -> CHANGE_ALREADY_ARCHIVED  # 原名领域与状况重复
      INVALID_ARCHIVE_HISTORY_DIRECTORY -> ARCHIVE_DIRECTORY_INVALID
      UNSUPPORTED_ARCHIVE_ENTRY -> ARCHIVE_ENTRY_UNSUPPORTED
      INVALID_EXCHANGE_PATH -> EXCHANGE_PATH_INVALID
      EXCHANGE_ROOT -> EXCHANGE_ROOT_UNRESOLVED  # 原名缺状况
      [Candidate]
      NO_ACTIVE_CANDIDATE -> CANDIDATE_MISSING
      INVALID_CANDIDATE_PATH -> CANDIDATE_PATH_INVALID
      CANDIDATE_FILE_TYPE -> CANDIDATE_FILE_INVALID  # 原名缺状况（不是普通文件）
      CANDIDATE_METADATA -> CANDIDATE_METADATA_INVALID  # 原名缺状况
      CANDIDATE_RECORD_SOURCE -> CANDIDATE_RECORD_SOURCE_INVALID  # 原名缺状况
      CANDIDATE_RECORD_STRUCTURE -> CANDIDATE_RECORD_STRUCTURE_INVALID  # 原名缺状况
      CANDIDATE_SEMANTIC_MODEL -> CANDIDATE_MODEL_INVALID  # 原名缺状况
      CANDIDATE_SYMLINK -> CANDIDATE_SYMLINK_UNSUPPORTED  # 原名缺状况
      PROMOTION_FAILED -> CANDIDATE_PROMOTION_FAILED
      [Record]
      RECORD_NOT_FOUND -> RECORD_UNKNOWN / WORKSPACE_MISSING  # 拆分：按文件名找不到 Record → RECORD_UNKNOWN；工作区不存在 → WORKSPACE_MISSING
      RECORD_ENTRY_NOT_FOUND -> RECORD_ENTRY_UNKNOWN
      MANAGED_PATH_CONFLICT -> RECORD_ALREADY_EXISTS  # 消息即 Record already exists
      CONTEXT_MISMATCH -> RECORD_CONTEXT_MISMATCH
      INVALID_RECORD -> RECORD_INVALID
      UNREADABLE_RECORD -> RECORD_UNREADABLE
      UNVERIFIABLE_RECORD -> RECORD_SOURCE_UNVERIFIABLE
      UNSUPPORTED_RECORD_VERSION -> RECORD_VERSION_UNSUPPORTED
      INVALID_RECORD_ROUTING -> RECORD_ENCODING_INVALID  # 现消息为 Record must be valid UTF-8
      MALFORMED_DOCUMENT -> RECORD_DOCUMENT_MALFORMED
      INVALID_METADATA -> RECORD_METADATA_INVALID
      INVALID_BASELINE -> RECORD_BASELINE_INVALID  # modelState 取值
      INVALID_PAYLOAD -> RECORD_PAYLOAD_INVALID
      EMPTY_PAYLOAD -> RECORD_PAYLOAD_EMPTY
      INVALID_PATCH -> RECORD_PATCH_INVALID
      EMPTY_PATCH -> RECORD_PATCH_EMPTY
      PATCH_CONFLICT -> RECORD_PATCH_CONFLICT
      PATCH_TARGET_NOT_FOUND -> RECORD_PATCH_TARGET_UNKNOWN
      INVALID_STRUCTURE -> RECORD_STRUCTURE_INVALID
      STRUCTURE_MISMATCH -> RECORD_STRUCTURE_MISMATCH
      RELEVANT_DRIFT -> RECORD_SCOPE_CHANGED  # Record 相关范围内的对象在保存后变化
      [Quality]
      ASSIGNMENT_NOT_FOUND -> ASSIGNMENT_UNKNOWN
      ORIGINAL_ROOT_MISMATCH -> ASSIGNMENT_ORIGINAL_ROOT_MISMATCH
      EARLY_GOALS_INVALID -> ASSIGNMENT_GOALS_INVALID  # early partial Review 的目标选择
      DETACHED_BASELINE -> BASELINE_BRANCH_DETACHED
      DIRTY_BASELINE -> BASELINE_CHECKOUT_DIRTY
      HEAD_CHANGED -> CHECKOUT_HEAD_CHANGED
      INVALID_OPT_COMMIT -> OPT_COMMIT_INVALID
      INVALID_QUALITY_RECORD -> QUALITY_RECORD_INVALID
      MALFORMED_QUALITY_RECORD -> QUALITY_RECORD_MALFORMED
      UNSUPPORTED_QUALITY_VERSION -> QUALITY_RECORD_VERSION_UNSUPPORTED
      QUALITY_CHANGE_MISMATCH -> QUALITY_RECORD_CHANGE_MISMATCH
      QUALITY_RECORD_LOCKED -> QUALITY_RECORD_WRITE_BUSY  # 与 RECORD_WRITE_BUSY、ARCHIVE_WRITE_BUSY 统一用 WRITE_BUSY
      QUALITY_READ_FAILED -> QUALITY_RECORD_UNREADABLE
      UNSAFE_PATH -> QUALITY_RECORD_FILE_INVALID  # 消息为 must be a regular file，与 ASSIGNMENT_FILE_INVALID 一致
      UNSAFE_SYMLINK -> QUALITY_PATH_UNSAFE
      [配置与工具]
      INVALID_CONFIG -> CONFIG_KEY_UNKNOWN / CONFIG_VALUE_INVALID  # 拆分：未知字段 → CONFIG_KEY_UNKNOWN；值无效 → CONFIG_VALUE_INVALID
      INVALID_CONFIG_KEY -> CONFIG_KEY_INVALID  # 键路径语法无效（与 KEY_UNKNOWN 区分）
      INVALID_CONFIG_SELECTION -> CONFIG_SELECTION_INVALID
      IGNORED_CONFIG -> CONFIG_FIELD_RETIRED  # 已退役字段被忽略
      UNKNOWN_HOOK -> HOOK_POINT_UNKNOWN  # 合并：与已有 HOOK_POINT_UNKNOWN 同义
      HOOKS_PROJECT_ONLY -> HOOK_SCOPE_PROJECT_ONLY
      NO_EXTENSIONS_ENABLED -> EXTENSION_NONE_ENABLED
      NO_CONFIGURED_TOOLS -> TOOL_NONE_CONFIGURED
      NO_TOOLS_AVAILABLE -> TOOL_NONE_AVAILABLE
      INVALID_TOOL_SETTINGS -> TOOL_SETTINGS_INVALID
      RESTART_REQUIRED -> TOOL_RESTART_REQUIRED
      UNMANAGED_FILE -> TOOL_FILE_UNMANAGED  # 保留了用户自有文件
      UNSUPPORTED_SHELL -> SHELL_UNSUPPORTED
      [通用]
      INVALID_ARGUMENT -> ARGUMENT_INVALID
      INVALID_INPUT -> INPUT_INVALID
      INVALID_INPUT_PATH -> INPUT_PATH_INVALID
      CANCELLED -> OPERATION_CANCELLED  # 原名缺领域
      INTERACTIVE_ONLY -> TERMINAL_INTERACTIVE_REQUIRED  # config edit 需要交互式终端
      TARGET_REQUIRED -> TARGET_MISSING  # check 没有可检查的对象
      AMBIGUOUS_ITEM -> TARGET_AMBIGUOUS  # 名称同时匹配 Change 与 Element Contract
      UNKNOWN_ITEM -> TARGET_UNKNOWN
      PROJECT_ROOT_NOT_FOUND -> PROJECT_DIRECTORY_MISSING  # 指项目根目录；避免与模型中的 Project Root 混淆
      MISSING_WORKSPACE -> WORKSPACE_MISSING
      UNSAFE_MANAGED_PATH -> MANAGED_PATH_UNSAFE
  - identity: formal-term-full-scope
    nature: normative
    decision: accepted
    content: |
      T5 的概念改名（Formal → current Semantic Model；不致歧义时写 Semantic Model）本 Change 全部完成：CLI 文本、写作指导（盘点时 10 处 / 7 个文件）、项目文档（17 处）与 Semantic Model 正文（114 处 / 32 个 Element），按 docs/glossary.md 改写。模型正文中写到的 CLI 具体取值（如 `formal-only`）同步为新取值。模型部分沿用上一个 Change 的做法，用脚本做精确替换生成 Delta。
      用户于 2026-12-20 确认。理由：T5 改的是概念名，只改 CLI 会让同一概念在产品、提示词与模型中长期并存两个名字；替换是机械的。
      被否决的选项：只改 CLI 文本与模型中的具体取值，概念名留给 T17 / T10。
  - identity: json-naming-derived
    nature: normative
    decision: accepted
    content: |
      JSON 字段与枚举的其余处理（Agent 依据约定与现行代码核查后推出，用户未提出异议，2026-12-20）：
      - 按规则处理：内部诊断统一为 `level` 小写取值（`error` / `warning` / `info`）与 `suggestion`，去掉 `'ERROR'`、`severity`、`fix` 及输出层对它们的兼容转换；hooks 内部字段 `guarantee`、`location` 改名为与对外键一致的 `when`、`consumer`；T5 取值与字段改名（`formal` → `current`、`formal-only` → `current-only`、`formal-model-invalid` → `current-model-invalid`、`formalFingerprint` → `semanticModelFingerprint`）及内部变量名；约 18 条中文 CLI 文本改为英文，消息按约定修订句式、反引号与 `suggestion`。
      - 核查后不改：`done` / `ready` / `blocked` 与 `complete` / `incomplete`（不同对象的状态集合）；`not-performed` / `not-run` / `skipped`（含义不同）；Review 与 Opt 的 `scope`、派工 context 与 Record `context`、派工 `kind` 与 Element Kind（不同对象的同名键；Opt 的 `scope` 写入质量记录，改名会增加持久化改名）；`version` / `generatedBy`、补全内部枚举。
  - identity: conventions-condition-vocabulary
    nature: normative
    decision: accepted
    content: |
      在 docs/cli-conventions.md 的错误码规则中补充状况词表（MISSING：必需的东西不存在；UNKNOWN：给出的名字找不到对应对象；INVALID：值违反规则；MALFORMED：结构无法解析；以及 UNSUPPORTED、MISMATCH、CONFLICT、DUPLICATE、AMBIGUOUS、BUSY、FAILED、UNREADABLE、UNSAFE、ALREADY_EXISTS、REQUIRED 等的用法），作为以后新增错误码的依据。
      Agent 推出的默认，用户未提出异议（2026-12-20）。
  - identity: browser-split-base
    nature: informative
    decision: accepted
    content: |
      design 中写明：Semantic Browser 拆离仓库以本 Change 的 base commit（删除 likec4 之前的最后一个 main 提交）为基础。
      Agent 推出的默认，用户未提出异议（2026-12-20）。
  - identity: guidance-decomposition-view
    nature: normative
    decision: accepted
    content: |
      guidance/references/model/decomposition.md 第 2 条：纯删除末尾一句 “when grouping merely presents the same set of concepts, use a View instead of duplicating Elements or Contracts.”，该条以 “A Perspective must have a real semantic boundary that needs child refinement.” 结束。
      用户于 2026-12-20 确认。理由：View 已删除，原句的替代做法不存在；是否用 Relationship 表达分组关联由用户与运行时 Agent 自行判断，不在指导中引导。
      被否决的写法：改写为 “do not create a Perspective or duplicate Elements or Contracts merely to present the same concepts in another grouping.”；另补一句指向类型化 Relationships。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
<!-- XIRANG:SEMANTIC_MODEL_BASELINE
modelState: present
objects: {}
reached:
  element-kind:browser-specification:
    identity: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    body: 778efee11d836072811ea2c4c5aeca823cecaa44b6169350e7c47d7ee92071e5
  element-kind:capability-specification:
    identity: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    body: 6e8fb97b9ef99b80689ec160aabb64add4cbb4819007783663dda50b2f22603f
  element-kind:element:
    identity: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    contract: 47d1d0b33374b93a697dddf5b4b1947f2247dccef58b3eab195e7678da749d52
    body: c8b988a260c72a7d044e7deefa02690141813f37a659518fc8acd968043067b4
  element-kind:perspective:
    identity: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    contract: 47d1d0b33374b93a697dddf5b4b1947f2247dccef58b3eab195e7678da749d52
    nodePresentation: ca39e84a6ef535696faae7ce459143ea6f6c7cb513418701620971a228cb27da
    body: 4022b943517b7dcc478da2029020d323c2574f1ec199cc8c09e11e555cd5bf0d
  element-kind:project:
    identity: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    contract: cf51937bad8b2f6948b8edf1bd3289f3bc332ec610f99df2f5aff0218b3a554b
    root: b5bea41b6c623f7c09f1bf24dcae58ebab3c0cdd90ad966bc43a45b44867e12b
    body: 9228549fcba6fb49110cb0cfb820fecf9b01b5675dcd876916a078d285b93f53
  element:agent:
    identity: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: aa7e6ee1e235416d3a78563dacb10d0a1e28726e11174523a1b1c487e0387b5c
    definition: 25bb990244004f83f5e7fbf345d4bfd06829680c53675808f0b6038c2060e201
    sections: 11e829c6ff500e5e39dbd5506699b44ddf89179e2437a0d95be87d4c92295a02
  element:agent-exchange:
    identity: daef7b1a1a9f0bce26688a5dd06f15e6d61baa10deed3357e27dc61b8820567a
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 957856217ae8325d4eaba8d64ef4988ed21a6c885ccbcb613b67b065ab8ed5a8
    definition: b05b7b3ab23aea22b44b4b40a7ee5f3b87e2b33d373e2ff8ea1232a745862334
    sections: 3314172b467a80b594daec5e954a695354b74e69f0bc949bcc89f921c2cf1d1e
  element:agent-prompt-guidance:
    identity: 62bf6ecfb80ff56772e548c10b3b054310fd9c24bfea6ab9f867693bc6335d8c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 348f3748f8fd98ae9746067d1f911aaec1e0df75869c6cce8128b69c991ce3d3
    definition: 230d9f1062ec355174ef200bb06be1868152ede06d6409c1eebeb176777cf1e6
    sections: 5060466d84490ed00338c1474c2cd42cae59313debbf6cd7d9420bb22270130f
  element:agent-tool-integration:
    identity: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 67fa6993a637d1c89cdd72412962280d2f3a96b41376f612d5af38d86cdd3110
    definition: 2e657b49272cd433f90106d346a319cde5bc7c8f2ee15ddbb2f8c9610c3cee05
    sections: 5dc04e9cecc23b95f533e910fccb0a3bb72ae1b65800c5960262459e22b07874
  element:agent-workbench-projection:
    identity: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 4d014b54a3cd99e6ba969e68afeff21c76fb840b4f91d48a83f9528824f64b1f
    definition: 3035fc0a05cee29e5873439de14bc7120545bc5afc4f57f42a29be7936889bb9
    sections: acfb0916ef0e8db75e37872129c9881e378c5d537d89856ee9d7972ad30c275a
  element:agents:
    identity: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 21cf98a292e9401545813f9dce5eb1fb63e96c9701376b931f0bd7ed326b78d6
    definition: 80da8396b78f729e35a514911ddc37d9cad1cf4b6a557f81b9591bd1f0f0a73c
    sections: 9be7fbb0b396f807e9b57b091465714359dee8a41601a6643969c1dc8da2db3e
  element:apply:
    identity: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: 417cf9c08b0b8d6c7b661371dbe0bfc75445bb4b2a1ca626afd4e4ca1dcbd8d1
    definition: 874b6e5fbfab53a2e3bb9814430a1b07e58cc72a0254871ae5434a4fadb47c7b
    sections: 309f405385b738fb21f3ca8edd0d7abc6f0bae264d93374d60f9dbfddc86ffa7
  element:apply-quality-integration:
    identity: 75da9390cee58efcd225244ebb7924de856e0ade9f0951590e0b9a0e375cfdb4
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: a1243c16f7896d658b258ad91c0c9265d17ef73a30082f5024bcc81472b25d28
    definition: cfb66bdc0402137797930867582b6dc46bbfdf787cc77c072d0415828d7e809b
    sections: 91a0dac9869ba6ef9c3a206aa39abb44504a958ec76aedd07173b8f4dc3c59a3
  element:apply-role:
    identity: fa9b7ee342cdaf2ceee230b7787c22057947d0861679566524853aa89bb470a8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 656c41de4a7abf365a6e9a3c33ab7fc12c26069a1cd0448442c20cb4f54e273a
    definition: 2e7d57d17f0f40bc6148885e4b29331cf3d0322ffcc3b0f4b3d6f9c311a54eba
    sections: c0ef8d06d3be7872226b30cee47b3c7c8cdd5b13b306ac282c7536ca407d12f8
  element:apply-workflow:
    identity: 5a356230cad55254a6d462284b700a018a86a15c779462718ca9fecd15906a57
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 53fe65fe9eb2970a85cf63355e262ee65c15e027393753872f5d5aac00f0132f
    definition: 7fbe024bda3f8bcdd2fe2467fb2e2c830d5c628aa0893dacb57efdb82be06f51
    sections: 6296429ea151647f138ecfdacc4735b568e04abfe8e259a72fca1bd47c134061
  element:arch-export:
    identity: 6ddc34e10801dbf85ff964578642184882ef1ff91042c06f5fd73c87a3b25eeb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 38588e4038954651a388e56dbd8052008ae66f5c0e40168826340e9239a29bbc
    definition: 10b9efea5c3b05c1f2d5eecbcb3eca92894817d8866e9ed5be6f0d81a5bcf179
    sections: 1ce74cb746a42b3ac19f6a41f4680facbd29a4d0c902c28ec098e48c46109040
  element:arch-impact:
    identity: 5b63302a46d9a58567fde98c524260ea77d74acadef1ec167c72914c87201496
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9400b14993bda271ba3e2197cf5ca102f7d3f312b6436cbe3f08dd02c3b66d83
    definition: 2e3078c527cc60196e5bca4b825868f5435c5d8f793c623e8d1e986e56c72241
    sections: bb29c7593033a469e2b89aed8d6f01fe39d3391b2e10f0fb6de73e529f34d151
  element:arch-outline:
    identity: c83a1959fc5522b7d40adf551407a8fe5d1958c3e418e0c1fdbca9811399fe50
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 51650d2eb8e3668c45cb6cd5beda035bbbb7f9ba1ea9caa597dc88d85231e4e1
    definition: b52f06d7fd8653c4af7648179ff05e71a6b822328bc025ab758a9899ce0baf51
    sections: 1a5f71d55fbe5c9b3ef68e9647b0c7b7de4640f1b2ea67f851a0e978e489f42c
  element:arch-plan-remove:
    identity: d04a55fa6e6f0960af581ad8030f3cbd422043006de1953668a4d44f1902b7f1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 73148aaf280cd51735652cfa818ba8488d03df08f74552a0ede9179b2b9f9354
    definition: 3f94e6b1a3136603d0c1bfb215fc7621aaeebc5291a3d44627dd8bf300f949ed
    sections: 10082e7c03f75e66a48048591544c4783b97f43f0c75f32423715089050d2de6
  element:arch-query:
    identity: eec4765ca7404ab5a2c492d29a001335fcb46bdf6643f96bfda0bc75c825be23
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 42fb0fd5426770c4c36ec20938d03e91996fe98609a277205f50ab9abfead92d
    definition: 6f76b7eb21abc07b2440396f623b97916267f10f8d07eaef255c8a4b2910b3cb
    sections: 9d2875908a595e5eca849cd20daec6c5124097095c3f917d86f758f3795a61bb
  element:arch-search:
    identity: 4b2a55ac4d236471bc1ee565b81770e4b4b807e0dcc0d887b8560edf1fff989e
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a6076f1d0e38fab34102f669e76dee6dcca2fe8174aacd749a02160ebb79e92d
    definition: cbc92fae6d1b578f29b657beb227d6cf42f309190f484dba2d040c8108049709
    sections: ab1ab26379784cd49f5a2de3dfdf106eee6ed8f42022bcc3ea627318d9e81e59
  element:arch-snapshot:
    identity: 45374da2bf0aafe1662b251a92815f2439480b26beeddc16ef77f61b80f7dfea
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e3a0da5ceb0c4f3bc0ce6c373cae8cde53cbc7261e87cff69a1d452a51eda55b
    definition: 2b8cd429d15b7c4b0b63c66c675ad9aa00971d2775ff9ac3e102d8eb56d539e4
    sections: 939131be2fa2435f43b937516071358efb0d8a345a4edef9fddfb84a90c5e151
  element:arch-validate:
    identity: 8690888e4c79e9b6d9d393ef1df2997d0c78f210933edf6d7bfa52b061b943a1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 8793ac3d384dc3b43032fc1eb5e2ad1f915930f025af951d4c6e5e2ea8150e85
    definition: ee6e2b92e0e172726ad69b0aad3b4033e3fbd4066664e596c7e5f1fd25351099
    sections: b85a2aa4c4d9965eb707eff89e751f47bc8b1c34f64570196e8e144b2b6fe78a
  element:archive-role:
    identity: 39b74c6f1eb26ed311ff58539d0b5d81cb051a006b6f6ce1051bdc4b8aa2eb20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 0d7a5516af65293799608363a561a803504ae319cb3bb19f24bbadf3d6eb0a98
    definition: ae46813545465754af16bb4b2e13260a1c4ca070055c1ee28179b9e4f4ab7950
    sections: c92aded4591b81e7ccb13113a31bab2cc93e5ff4f93c0825525cc077f964a695
  element:artifact-authoring:
    identity: 4bda770104051cc314f8f6c8ccefceaa871ad3ba9c2e742cc894579a0983e0da
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 1169726e9ad4ab359bf8126c21f2991bb942e6486d8ca057aea3f0603596ed17
    definition: 726fff214ca05677a46efe9484e34ac64863b256f2a79909d3330c0a57027c46
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:artifact-graph:
    identity: ac1ce99542c6ad9d8dd1ff2c6c345d0f0c8ccc83b33cf5bf22b0fa8d0b13228e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: a748f837965e21c52d207d5de10d69b49bb7abd94ca080d802d16f2bee654b99
    definition: 1931888e6b278ce211fa7e25b7e2b085004ff76aade5ced988c97abf08cd4463
    sections: 4bb2ff58f28353da804e535347a356cb0e32947c1816ff557167d466ca9a61de
  element:artifact-workflow-commands:
    identity: 3c6e9c3b9a0cf987a35a95536af838b96ed37d5ca03985768f87b1e46f851832
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 2d72472cbd876325da8d187e464b440a38b93f20d76fef2d80cb6d57732aadbc
    definition: 8d1fd7bf676e900b8644aa42c07fb269bccf67b1bb7c10ac3f4e80c9d477499f
    sections: 37ee1bed039f0ab848228eaca9fdbafc48f69026cffc3f1efa9e659c8ac32dc6
  element:authored-views:
    identity: 7f46fa7d7561a033f0af3fbe24fff04fe9d014cd26dec4439f4a7197caee38b0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f702f4cf234fec557e751397a92cfe850194212afbb449a03de2f4cb38bfd5ad
    title: d00b554826e6231ee3d52c77fac087c3c790c911216278818ff33d57391ef2b8
    definition: f3a9e1cfd0b209ca00e9a53f6aa5604a56b4974ba4eb477dce733cc3e49b4b0a
    sections: ea7af78ffa6cff8eb44bcff333ca9576267915bc3e92c9b3d2678bc3193ff929
  element:authoring-conventions:
    identity: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    title: 3807562bebb9c6d8304f8b67c6a1091b533ab61a1b0543cec61869509493f446
    definition: 06c5b6594f3552aef7fda685323d2d441bb0bfd4620a173db3e3d86e3f49b4e1
    sections: c6e11cff45e9dc3e2aad78ca62d2766f9a81940bed68c022085b83f2a989f529
  element:branch-isolation:
    identity: c4fc9fab1e60ffb12f2cce1f9a55870188e7bf76b7f5652540a4d2dd769b9229
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    title: cd3859ddddf26adf7871be51b76428c146a1ff51870e5d0339563b3e12231262
    definition: d1eeb4100802855c4f84346410b3bda6d0f32df895dc2eeb23586e2914ec502e
    sections: ea762a4e64ce03c880348f0c9b2fbf882ac8e6633ad7113cada465399b3faf87
  element:business-specification-standard:
    identity: 152e246f6878c4e1e2246375a27cb37cdcecc27bbb142a6b4fdbbcdd623ae0ef
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3609386b29ca94a8432a6231d887fa4bf1f873fd1c9f40c0a8a01c9b2ac13c82
    title: 8bf8876062341c0b51ae152a7bfa926b90fe4e1ae0ff08fa653afc0d8f34d082
    definition: d48512c2371fd1dba6a83d40e2a8aa465a2df143afd20a5b5b9d4f162e340f1f
    sections: 8942101cffb00ca408e4b0e39fc38f45c25d53d47b2b807df6de8bbc5ff59462
  element:candidate:
    identity: 6201e275c993fded1b6a1b7b64f106686c702d9fdff8af32b560aad5d781015c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    title: db6efafb36497e3314b9535cfae8057d1ef7fa7ba0d12fe1bd8b0fb8d52cd9b7
    definition: ea6670cf89d4e94b91494b3afda7655fd026535f7f8297b93517371011c1a976
    sections: cba76619cbe0f2cf2708464b33b040c69fcc3940adc02e6a6578e270d3a91447
  element:candidate-commands:
    identity: c288d36aaac85a7f284d767439e902f9898e6fe7f749c6dc2924b7326f9dd8ba
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9d55959e9ace19b5a748dfa07b533f95d870b66191f97603fcd14de89284d32a
    definition: 1c02701076531d2edfb6bfdf2bf38f9027520b5172f0aaffb07b7b6ae6c84321
    sections: 27e3318e526e1a86eefbc8ca62dd52195b1039cb86881e65fcec238c1014b5e9
  element:change:
    identity: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: a6b1ba0f36034cb8a7bd6177d21ed52f6411741070965d34871e1f949c8458c7
    definition: a4d1dc4947b4be33d12d531cc8442e0ee456c23cc6bd819111872bf9c2c0ac67
    sections: 73c612035329a353c40ba6a8c7b16ff2414aebc5ce6e8fcd22383acc2650f4a7
  element:change-archive:
    identity: e636deff29a5f4c9736b06529f3637241bc7b4723d0ef9b4f5443359904d786c
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    title: eaceb283c9fa761daa75490628a22d2725095c9c6f4fa4c8c021e9cea662b6b0
    definition: a4f0f5b102042c80f08671411cb43433ee7ed7d508abed5ae3f4d6caafaf2a89
    sections: dcec2c276dab4f88310811b9723f1dc347b005f3d8a4b597f554fec58296a6d4
  element:change-closure:
    identity: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 51e53fecae3107e402a3289a856656aba69599ac6f40a0e2c51ba8d6322fdaa5
    definition: 439ce667b2a5fdf3e6df2a4749f41eab56b9dd06e22e0c870bd09c7ecf0ac7f6
    sections: 289bc4afc3ce249811dec7346747143618ec256689f981e7f3bdd3cd9b829bbf
  element:change-formation:
    identity: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 84cb0440d34dbaaea2cc3901a87cf8a7167bb48c5716d564a26b0387546874eb
    definition: f9eaabcddf0f3ff71d56e9c8f792f10cb04da7193bf73e7cc22c7d4588329530
    sections: c0f2b97880e82c1b12ca1791c88d451419638a6ef354125c34f7a9840c132771
  element:change-implementation:
    identity: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 3596b1bb8b6585684d401d30f69ce92b5a9fac3a434aa4b55c5261e2bf19dce3
    definition: 61689edfb44f3bc7eb2c079f306c5cf578ddd15567e97e6bff1f927b96e4cbee
    sections: 43a467cbf40c4052b0cf8aa2f82442b28b7f92c10e50a41ac525701e6138e9f6
  element:change-plan:
    identity: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 8f9db307efd65815895b439ec910cb2765e097c7d45b30177ce86b48900cdf44
    definition: 8f8067a1c7b95ec2371187ccb4d6fe4a8ead5523b412d15f5fbcc1c00d27d3d7
    sections: 4991ba7e0543300194a57db2c06b8c438ef6ec3faecab06dfbb45b3c0782ebf6
  element:change-realization:
    identity: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 08be0bf45ab651b00bf2601bf363244735c649ee5f80e67cf30d6edc42afc3dc
    definition: 741edf678cc6ba819eef3091bd7c7e4ec6815c7a09b224ccde22cf0b3e25b93f
    sections: d875c593e6a6eed63af30b540ae52f74a9f171761cd258ec6f5a83fcf92882c9
  element:change-sync:
    identity: 3bebd566e05278671b5a98ceeab2a79d67df9c7ca26733b1cd944da644ddddd2
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 81e4f1b7ffdbd9c8ab58e518d8a3f8b5e63a81575cd91f54d9bc4f44cab515c4
    title: 600dae25da404c60378eeaddd68133c2c5d3fd4c4646801eb7a590e2a99f990a
    definition: a9da209851e76accaf0c28ee220b3ef0ff5a40fce66b33a379a75e6054aa7af5
    sections: a1d55b8ed599ae40d4b18e9d8bce7a65e959be432bab40af106178e650829333
  element:cli:
    identity: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 071ed5e9e01f128b1d2ea74b8f97331b9ca31e7c94ee97c654a19da4487b2cd0
    definition: 7ac948bce6c2e22107679d440f1b8ae0ddb34960f52600ced01b3a1e1ad2197e
    sections: 19d8b13bfaf568043ecbf8828a5b8c431f19729ab4685761fab9b82910dfecf5
  element:collaboration-structure:
    identity: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 8edab7f0c381469c842fc0b70332aeed7ec2a8a7f847c100779425e07899d585
    definition: b2999aed10afd5ef869d1fcca6de2b80b7630618a510eb4d37da8a79b2298b03
    sections: b028f2a891076732c330cd8bc7fd8f16de93fdf1a4c7c47aa0cabd8f89f5718d
  element:command-reference-consistency:
    identity: d8dd3d75e92234d7803b636a53ddf5880a896e7822d7c358fc01167a56bfdfa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a2f78953ecba4e27f68ad2628167007d998b59a0fb0404eaeeb3643e6e81637f
    definition: f2af96cc4c09567defdd7e379c3ea681a12e36f707647bdfb501e3da2078f4de
    sections: 917a93d8dbd545d9ee4f6c777fc36fe079a711b0de11f9215dd360faea5c5e4a
  element:completion-command:
    identity: 0c8e46fbf8cee3e7aac234711e0fdcf6f9e1f579d65449bf45693842704124d5
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: b6dacdc32542e12ce4883400da1f37570fc297c71dddbfe1d11eb8745ecf4599
    definition: 32afde3ddbd0b08cae24a64ffb57c1d8b3b15da842190e6686c556a84c7ce5fb
    sections: a46fac3d14936e6f4d918c8767d9888385f34ea3ef1c9b608861d0700a233685
  element:completion-introspect:
    identity: 1374009876bb4122a0b95d9e89b58a3c59462bb7a9c571e01c0121300b9ff78c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ec008c1a8836b31f9e5230de7cd7d87992e254be18aa2574dd3ca3058b9e3510
    definition: e486977c94c363b476b46091dcec6d326f4fac10eb58a15c21f9cdd1d592e0ee
    sections: eee69ce62082d24aeb04ceb54af099366934e99138fd4b3bc48d9e039f7c4d27
  element:config-command:
    identity: 581fd96082a01af79f6e20d1701b7d02d9770dd75d34d1e996aa9c3222c3e71b
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: ca3e4fb40a9be0c7c26cae50599d5e17b828ed8120690082207a0826e769cdb0
    definition: ec9e87548d39a16ee01dead6b4fc2a5476610db5af313373236d310148efb8fc
    sections: 97883b8d314343fce4a5dc19291503f166a1f76dbd85b9c436e51a65d5993858
  element:confirmed-design-record:
    identity: 24fd0ff9358f15a185383104c480adc9c3ca5b790cd2d733939117b7fe0740cb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2aad0bb9aa1aad5e04172ff95636b7dc399c29d162513ded67e00f7141ef97b8
    title: 4d9dbbcddd08d7863a3bf70b71f41df9024fc80e15a21ffbbb990e9791428d8b
    definition: b9fa0d7532680fc42736e48180ad6b6cb33642000f438e32649453c41fffb742
    sections: 4e4132263dcfdb1af1eb3a6ac1fae4b53f2e1e95fe9f09de62c080cb315ba5c8
  element:delivery-validation:
    identity: 810d042b7634474e842a6b24234b315e3394f1ad73231faf156e182b8f2f51be
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 180cee4c08f03db82675dba097fe019df72fed505cf40b838169727830e46d70
    definition: f348fd21913e503737f0892ea7f6c5c862cd6d46dafcfb410dada2854cb5a801
    sections: 5d723573d8e5bbb5ea70b23fea5e2da9a7d35f945812a3e244428a6799040386
  element:design-document:
    identity: ff658c58487a68899650e236782e78c1aacb3d0f70cd4982795353772f07cb8d
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: aa307100543212222e9be913caedf04e019606bd82c5f0b6ca636ea9bb798989
    definition: 1d7c6d1261c6a543720b62fce22c9c32d76d3daed76deb2701b934d837001781
    sections: fe1d083bb191a6bc20dc33406b0ed1d347b1ae3101ebf7f87c30e98ff8759605
  element:design-exploration:
    identity: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    title: 4ea5956a9f840a6cf74eb2cd8bfc483fdc479049a7d61fa321c92dab3dbb1cfe
    definition: 9201e595bef5e208a0d29e94350ead5959be90bc04507038b55104f8f7d082bb
    sections: fe16727846f347c99e685abe50ad17bd24baae4848d3ffefbb4d60371ef5b529
  element:design-record:
    identity: 2aad0bb9aa1aad5e04172ff95636b7dc399c29d162513ded67e00f7141ef97b8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: ec9e9ed66443d057047bfaab5efb937784e3302231c2f4d796a54a38d90d88a5
    definition: dfd4cd1bb2cb2e907f435af9eee925f9f0370bd33a02ab1418bfdad1b3bc9640
    sections: 1e818e8ead7901dc90bdb683539133ef3f19d9e1970629fcbb7079509fc1a4c3
  element:design-record-operations:
    identity: cfa940c1dd5001488530b8f6327aa421e770558b61d9c072965312e8d2c754ab
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: c2a7de81db2aab654838f9d80b225fa4f992bfbff727971a1fb4e9fbc164c8be
    definition: 5a426fb6f504e81fa429455a1d92b8bfe702a430de42a0eae31564226a545569
    sections: 48683da07113f4302a54c788abb85484afd3fd119e462b65be4450559948ef41
  element:deterministic-operations:
    identity: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: a7adb063c8258acbcd408b30054dcfcd3edb31a4990ed54c7b269298e61275c3
    definition: 89c1f49bda7a0566cb3a2250caa262e5a614c4fbe6c378ff90491035f2cd99a5
    sections: 7c30c6bd388395053bcfbd097282fa8ea8b9e1f4801f81f7e29590dcfe9a6ccd
  element:diff-overview-navigation:
    identity: 9556f905c0f16a20a1c5ae93c7f7a9607d5ad29c29b829e669f79264594e9a65
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    title: dd15b5ec3220d5a89618b7a74b99de62a5a87406a5b5edd393a3ecd7ba59e5ae
    definition: 531d04039b1b088849eb3291038c139f7d0ab40924c82ee0da3fcdc4875bcf69
    sections: 4b8ff9eab4f115abbc037d0388c40116ebf7ce6f5b8218c6b80e8ca63aa14957
  element:element-contract:
    identity: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: 2023f07b148b9d0d3e896fca41c1a1780ac671efb8d89feeb11ae2031e72858c
    definition: 19489ee6f28f4ad60b9457477bb3f9b9fbf536a7b9489bbb0122088bd8c64545
    sections: 3ceecf4c8922d85d4bd770e3ec7475edf4c731b551f8dc5953ce509f761f3dbe
  element:element-declaration:
    identity: a1ed483286f16a4d2e913037dcd3c42fe5f79724834d406049b65f4fc975a0e7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    title: a0eb3962fc2b614abc1695f3089cc5d7b82822fb54da3467bac23466208d9a62
    definition: 2079f85dd73fb01f757c616d75cdf2665bd84e9e7e7628c6e0c1e1a53081f701
    sections: e2c3c9738586263565d50695fa4689366e68512ed5114613adecd352a4aec540
  element:element-kind:
    identity: ccfe1666d514746a8627e3b53265dc51db112520f15c6bff5fa3611941cbe614
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: 9595fd9d7c53792d1d3f90e857dc170d2b9b5411576f89753fc38ffee7ae5a77
    definition: 83ce1e44ba625103cc5e0d743105a136735c6cb54991db8c1f273d4f4c5886ca
    sections: 88a4555fbebda7f58fe4fc632164bb427f2bc3ec7213723d7363966524d3ffa0
  element:example:
    identity: 2e23250164957d519115f2dd253384e487806e87cb3557eb1372b937dff93959
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: c6b2ce7837f7d3f4dc09849711ca94ef7d83fdc6d39014a5607305c55b33bea4
    definition: 9c74cbe9697d9725ad73ae176860c343d69ab5fa204d67b8ef153ec89f8cf212
    sections: 33c4760dcb3a5b10be431ae4f01f6e65814654e25ac5d5baf47f65d8fadfedc8
  element:expected-command:
    identity: d745dc19e17bf0aff97e023515dbd1759b8b3995739e01304ae17b79316c8625
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 0e55e3c2a43171041f1a16d9f2539df73acb7feef86e31223638585bd5ed57b1
    definition: 674637d08a3f00a9011786a6d1ddaf5066df055860b6904eec32c65e3881a780
    sections: 6e5f3ee27522aa0f735e5fa33438e11f1a4c0a5bae48d4c47353faf430a268b0
  element:experimenter:
    identity: 3d2e597c3a9a9cf648fa7f1c77c6203f14fa60b2563fab5df8aad8f5705d5ff8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: d4f82eac168202819b862406f5aee199801adfb0206cdc41a2967f49ab3fe084
    definition: 4984cab25a51d8db3e7a306a01493df7deedc9de2cb96c98274e566737fcbf3d
    sections: 0024b7b3fe3b20d477d6a42c2f610d041d1427662ed903c2196c147c4b37f2dd
  element:explore:
    identity: 702558c442aac4de75b95eba9cf909f3a4b26d61c686ea22ab4d71a67ea2dbf2
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: e3abd89f854ecdf2057ff5efc6248d1047d33d11db8b2ccbec8aedd1c2c45cdc
    definition: 90ee5778307664cc0c79b5450ea360bc4e8655acfc75fcfeab2ade413d557f28
    sections: c9c1785afb1a428dc880a56a0f5c49595c6064fda180c7212cc017f57aeeb080
  element:explore-brainstorming:
    identity: 183bd0d2382233e40d4b0b3a64f8d6e788329a9b110ad5f6749bbc0be4726186
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 473c5006661cbf5daecc91991ebcd64c32a569c2f27e9b421b27c9e690d91819
    title: bafab4d00dd045c46dc85530df2b92c7300b77e6d5cdb5318a303fcb68da0339
    definition: 2bf10072456405ab3af3b85551ef70063ee253f1ab8d4c0ed1d01eeff0919322
    sections: ddd3cee7e580922435c994e52abb2818bee1f5ff3e985b51c91bef2a2d7431f9
  element:explore-role:
    identity: 48aca3b2253a00feb85af263f2afdc140498a18b2398162197a08a420b4a5a87
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 1a7fa1b41f8ac15976bfd880124312c8c2719c9b0cccbbd64daf1e7f3fab3af7
    definition: 1d5d4c202c7fd77dba6d192a8b1102a8ca80123e9871129558e7e6c0a76039ae
    sections: aca52457477c1c510968cde6eaf4a015b1f35a8052d99f48648c1192b49221be
  element:extension-mechanism:
    identity: 3eb4f2bd108dd63bfc8d4c7c58c847e932ffe913e4f54583bb7b0aafeffee303
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 61a8af7c9ddfd63b5250d51ff28c7083f75d8a3720ccb94bebadcfbc5e666922
    definition: e92a3fa50178e91d89b3a2c3ff31dcb6d8001c6e8cfb8c77136e8532c5971668
    sections: acf82e83c058625fb33d47517280c9de7aab4a41b385eb8bcd9b6caff1337db4
  element:extensions:
    identity: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: e2053fc07ecfd03162a4a046094f3cd2afbaf2a4633ebfc828099f474e7dc856
    definition: b8d3b8b7a398068079d74e1845e67c23d0054810b1658b2a1948c754572409f0
    sections: 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945
  element:framework-identity:
    identity: 38657ce1b18267c82f5024c491729a5857c4bb7f0df4c99ac0362bd7f9cd1327
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 9beb0010a496ed24db7195fc9c50e0d36fff7e0d7096e8da2baf2652bf3f6422
    definition: 5c564235eb0d8086a50190e0eede647b7cfa386807b58b52acd1806bcc40c576
    sections: d12719a213e4ac90032e2e69e578e3eb1db222be91e64aa2e52890d64f6dd15f
  element:full-model-layout-selection:
    identity: c64f96b7c81f79a242f36a607063e50cc14745658b20130d79edadf7aec23b91
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: 043298b29e8b40bcc5ad5f468e1cb71d5add4529e4be49299aebbbb57be98926
    definition: abbddec49127a4f382ee4cb0c9fe52d93c98c2578e81ae7ddb63949cdda0d319
    sections: 5e7391f8f5e3a94bdb54673d5d518a1ed9d7eeab6e14d6d9de54c383c7a51f99
  element:full-model-view:
    identity: 115016dc780b32e32552a624b82dbde92736746e1cd7aba07a5e0ac05d88cf85
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f702f4cf234fec557e751397a92cfe850194212afbb449a03de2f4cb38bfd5ad
    title: 63894cd814e765b4c8ab56b896a090996eac7d3b9e13eb701962c8de0f5b34cd
    definition: cc7482de3663da19b857e16ccb2bd2054171112a42ed1cc6d09f24c852166063
    sections: 3aec08d503ed26ee49797e1be1d2c5baea43c9e0b28659f27a33bb3a100fec42
  element:git-adapter:
    identity: cb6d0e3542ba34a0d470441b84887b1bffbfb8c54ee9519635ad4f24e9b93e0c
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: dc4cc8132466f641acd606681ee1efb88467d98250b4830b9434925eed0ecaaf
    title: 64c8299555d5cb7ab864e128386f50321e04b488a77a876164a06351fb306899
    definition: 928911b6a102d09f0948967bcf22f4d76000aae6c0e2936740e305dc8d7c2336
    sections: 8a7245dc5afd6e8f7f22a9b58702656cae5fb65950864907cdf9446f0e6dc842
  element:global-config:
    identity: e8a6a84d9db52d9aaef168c824ebe50ff87ff16d7e83af4ceec5cbf158cf5964
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: f30ec7d794f9f3c47465eea300066bbf525f422e02020bc036644d1e93fc5e68
    definition: e54f1a64ecc69dc7c1f4d8489244e836108f5445cc710490e85d16118fed6239
    sections: 8a4cbc3f4f2d8a5de809b1176315aa24d201e7797c12ab47101b85750851110d
  element:hierarchical-elements:
    identity: a6a7899c4db4714c81f65d85fff26e73d6ae4d6be619174ba0deab6c79f6920f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: e5db0a0edb17504e5d7672d4ee11d8c92121002eff63560bc2f5c139188be413
    definition: 3ddfcb7b91ec270a3d8751d793f8cee9f8a451606ef3aaa4940733720201ae48
    sections: 6479a509749e43e564aa8a3b86c7ce7b066daff9da4a14d7f90aafcdec5a2b11
  element:implementation-first-path:
    identity: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 5b5fee6214f25bdc6919dab48ff3bb2edf0eecf2c7c45256d72980770d68eb75
    definition: de177f70080b652ef13bf4d792ab80214b7a3e8e1ddf56fbcaf38e925f1975f3
    sections: 0290652840618ed377640ed2e91af64696e6b9ba5bde39bf6d43ee3839ca962d
  element:instruction-loader:
    identity: e8ef7763659d2ad1103f8f13214a3827382deda7c42b2e32c067f3f3af3f581f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: bef08875f2d5b572b5b77908d63b0e0b63fcb08e3da33f88fd474c88221dc32e
    definition: 54ec37569eccbf38e3959cd00e3080618f98bc4a4f61cd50613f9c9286966af9
    sections: c744f94e0cc9f21882cc18da7527e05f3d34772aa4e3aff2d9bce76a65e1c7fa
  element:intent-first-path:
    identity: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8b7dfa2498a34feecc4adc5f46806e80dadd4f82e005aadd378cbee0aca1619d
    title: 180571d4cd1a627485655c856bb3725628e0d15ef5bb3cc4c87a2af5280ddf6a
    definition: 0b0225f983bdcbf517cad1255695dbdfaafb1796a7b2c09d999affecda1d4167
    sections: f754a255c43500f5fd659840f52e251fa299dc61ecef7ec09d326495fabc8c0b
  element:interaction-surfaces:
    identity: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: 4c1dce8c4bdc98e513ae54c5abf04de1a310b195db1c5fb80b04f178cd201d95
    definition: 1c03f86b9eca417f47702256be1b500a32813981e8c2418f31e1254dc9eea0f6
    sections: 45990902ef25e5edebd4e9f3d09696fe6d68af2b265a8e99659d797f639e2180
  element:internal-agents:
    identity: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bc425324302e17abaf8dbf8fc0eff46061f1bfdea33dd761ede75f05d7bb87eb
    title: a10561b19237b58efd1f04d0349d44311df43b6e4852799120aeb31ce83d8b61
    definition: 9a50da6920144f42d0e505d0a6bfed0298266e5740943fd3e3b5caf45e9cfe08
    sections: f8545c003983f8afb166ff5b31dcf19c6fae37b69dc0ff23840c4c90e5b102a0
  element:internal-subagent-generation:
    identity: a978330f85400344ff868c6762ea8ee789cd83ec750297620c4fd5e2f9e2a530
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 46a5dbed75c6c78e6fb2028adc3cc2a13439759f539f691d40a2ca79dfad9795
    definition: e5e2e9bde242879da995e41927d411c749ba340058fb9d51b1b0b25eaf8f282f
    sections: 03e53168fc73c5bc0d06ee2eb54de805ce7b3842793416dba617f7b773caecc2
  element:list-command:
    identity: bf2e58a4f76d7d4d7a10ee50991aabe7ad499caf637fea7da7af2f3d296b258a
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 9e0c77cb31ada4c07667c8e9d302bff3f9b3b346bfab6e9c84a31d4af0709e60
    definition: f98f5a9cb00a3fbb877af4757ff02bc7fa45a9048ac113cf3f99a4f850d76762
    sections: c5c9ae8cbd5585ea4f3525f89e1fcc6558b4a8a827010ccaf05749235eae8dd3
  element:mechanism-expression-authoring:
    identity: b93127e33add47fc0994f0bc428b8ba90b70347bc192054838a815343ff1f035
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    title: 81842e479140a9ec42c99f6e6b953da2b0bf0bf41eef31597506009511f30f29
    definition: f32942624448484f6e0171d869d7c19977a687592e70bd02345ca91bfdc293f9
    sections: 593e8dd0b2e5cabe9e9d7a2b7090792944dcaabdcbd422cb1e33efec072f5383
  element:metamodel:
    identity: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 1e7f0570a1c76d18977e022d8ff4d689eb27c9974ac9d270d039c689abce150b
    definition: 6cbea66c4488bf956bbe55cd7773b1ae30dee2b5988d068da463d7b49e708d16
    sections: de71f79772ff7ad8828c7397801a817afd1323e5f35cda62102a49aff19f4058
  element:neovim:
    identity: 10ed681bd09542730d9acfe62a1a4e440228273d64bfec911d1227078f60d925
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 3f143896d4a685691679b936d622d0a8473ba7c75e176dd02272830f862c1235
    definition: b4a473fd89ec9d478a1ce192d0e6119df9037aa9ed9f3aef669a9e4fe44bd06c
    sections: 589f76fecde6a18565705fed52a9588ef2c2d875c27c85a34dbe2420a4345d0c
  element:nested-container-presentation:
    identity: 8898fae9be837cdafdb97c508da2b5eff7507716012bb2785ef1a8f89832ff56
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: c7e1de8d3ae1233731b2f4c09f94edf4c77bc70a6a4083278e7281c2ccbb4a3f
    definition: 64e2006ff8495dff2e627b72bb610189dcd76cfdaa854eb1cdd7259fd81f534e
    sections: 0722c0eac27b09a38f8e272bb7692c80b39a6f45d1b1bc6614f423a693ffc735
  element:optimization:
    identity: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 7822a13c86af94a328998e5d55ea508af0d6f87e7c337d8ebbac02fa9d952f9e
    definition: c8b96999a30f9b097a132c169abaabab837f88310216e2405e9389ed8b9350fc
    sections: 402798de3ee1c7e85acba07840e20699bbc7a36fe070b54feb26229d04db8fed
  element:optimization-execution:
    identity: b61746a667cd2a7d2e6876da6e7cde79f6ba6a78873e4774a33c833b0d1c1a20
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: c630d9512aaa63817bb8c75191c8a06c9873cc897166836c52a8143b3d8c60c1
    definition: a42ecec73295d1579501f6d33a44f80150c70e794da409c61ecbb35728c03ea8
    sections: a61f3d6e785cbf9d78e78cb6a229ce5423abc6faafad86918eb19eead900703f
  element:optimizer:
    identity: ec3070a22a384ffbf681f211b09160ce00d6ea014adeb6621565a8b9b392eaa3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: 0cf7e95b1dd25eda5eabdb6d4b8298070df4245e506c4d490bbffb4476318524
    definition: 442bf734fc6e0b14f61d41d7c11c383688c4e1b4ceeb5f71a1cc585a05b18ed2
    sections: 4391c74515b249d510a7bb7af64a89b664905a0b8b0f44a37cd4b661b76c0590
  element:optimizer-findings:
    identity: 7f4c82aa510eba4735afc393ee7efead54a4788349d323f3921d5e6cc00bbdc7
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 359ef1e5427700070bedcc2588cded3f517f968fa0f0d5cb1584b33df4873f2b
    definition: 2a5b39129428499b926ffca2c300bf8c4c161a604c3ec808a139dc26d81176f3
    sections: 2746f28ee234d631796048f56b7fa74ee044cf3032d62e860f8a84934febcfe6
  element:optimizer-protocol:
    identity: 80b7f64bd3a88746456715ae8fafd8c570e72564d196e9feaa0b11027748cd9a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 85e3e20442ca2f809f9f0ffa1b9775470cac2f563afa0b833dbbd58fc14c7147
    definition: fa2f8eb49a4c2087942d53f1a3e167ba97d40eb5cd06cd2a6f803ff2bb2fdb7f
    sections: e4384169af722d924d61bd46b2e3e19083b85da0a1125e8d7489771a55814329
  element:optimizer-smells:
    identity: e16250db14760d53dba894fa70e9624dfbb833a66a57c9b6cc5763e765199b7a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 028423bdf188fdc351f95a1ab2612c34c979459da63e5a0a493e08970ae33feb
    title: 9a448a779d102293f3c36ac659fa999c8fc05ece5aee288cb5a20a93a0fa5172
    definition: 1bce3b1da560f368d6404334310248c89e64a4c43b74cef9a5f311a3b3d124a4
    sections: 3bebb6d4aa97e3cbe534f6b1df62c186bd6280a072ad765ef852bb1afe7f5ee0
  element:participants:
    identity: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 6653febaf7eb789d4fd325bbaf84fa13875f952eed3cef7fedcf4e1974cff1d8
    title: df7357f6075de61f97ca0bf7d0b33f59eee1e431c85e2a02da41aa1a9dfa57dd
    definition: 32c3a2b5d51ac9204165969f3a8ee0237196d855e2d3499e0186431b865e3016
    sections: 05e3801db90b82b532a3bfdd7c771cb53d6b2553c32f6af2385443f669808037
  element:post-propose-validation:
    identity: bc06a1d2bb8565fd989e0e7dd6bf2e82812d50264ead707f276c89143a71153c
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    title: 28648d23325cd9c9917c6d262b939e51f3e67ce37ab3707fb72c12877efa1a3b
    definition: dbe1dbc13ff41438bd6861a2a862d52719613e3a4f6c621a3758f1edb2d70617
    sections: 51a037a0ba867424e376eee5e5eac741e23fe3cad654bcf57bbca92b244f7600
  element:project-build-role:
    identity: a83cf71f743b26e362a1750f00d5e09a6d395070f34b9700dc0e3eecfa4cb423
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 210a9ee9fd800181be408285acbed8791006e5edc9139b2b4443b7a06473e997
    definition: a69f1f7fa8a863922ae87352c2d2135e3acff4c7c41dd352979fef8f2e94e82a
    sections: 41128c9d7535838d7f85aff8d17acdb8fc86fa0ec5711e40bf3379bf7b3cc424
  element:project-config-loading:
    identity: 12a918bd793ae4076a2bf33387ec81b04ff67c7c37d5db77f0f8d282d98c0e8d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    title: 21f4ff0974fb77299d7675de0e7f2e5221205a7bcfe1ff136d9c0e61f6ce87d3
    definition: 98936f0c592a7d6c202450f02a4975fe2c2260141ae7d908e968a2d17119e6dd
    sections: 10ae98841aafa6482f4ccde607a5060aa00601e9a4cb202e247322eda3cb8bf6
  element:project-config-management:
    identity: ef80ee6b371aa48f67313a59cb2b72ca73d47091145a9c38585f56a28d57fc61
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: 747b4a31bd3c8089ac987f65138b02462469da474d517e0866e6ae05356c3dee
    definition: 415dd80417b50536d7beb29af3b16282388d06658e30a34d20f66732bfe4bb68
    sections: 8d75636251156c75b9fc43818d02167f1e59e185c6499a84a6798706d420d60c
  element:project-tooling-configuration:
    identity: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: a11227468aefe83968eedd6e1c9be2b8aaf601b84be32c39ba85bdeb41f8b373
    title: 7bcd0ffbe5077b3e545ff81124a3ed1992eda09d18a11ac7c55d92a797bdff40
    definition: c117207e16e4c8cbb80e946f647245f9dc6e0e3f9ffe81bf6051004e5889c727
    sections: bfc250683d6256a2c75522b41db81d9eeb63f380671096db6a6b9efd91edfc3f
  element:project.root:
    identity: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    kind: 471cacee86a419f75111098ba664eeb1e7db51b9436a9821c23851df5ed52c15
    parent: 74234e98afe7498fb5daf1f36ac2d78acc339464f950703b8c019892f982b90b
    title: 3d275a760b7854fcfa8506d12261693b8490cec12e3e38d155781db83888e7de
    definition: 0cf6ee9e76a10df62518af09db9330ca6c839c15b31b076683851940773aea3f
    sections: a58ce240e70a4d268e9b94214eedb64f4205c923a6e7c2a73d0f6fb1fe9b645d
  element:proposal-document:
    identity: eee93097cb25d87c8f39236f2e439064a1b0cbaa3223b40e1b6bf0e7476a50f3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 00c063f76f0bddf495f4301c3bf53e9825ce8a6378b7ca65f34ade1ecb3da71d
    definition: 54c3ec5c9c3722cbe9dfad983d6a7afe5d767d6aae0a8bbbe83f97a2cb14d195
    sections: 27eb901366e85753659d7e1065265126b7f7f750f5aff4bdd1ca703b47c15a4d
  element:propose:
    identity: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 97d3e47d1c56ba93ee79ba18009a8007dc0609bc3946413010f393550bccf8b6
    title: b52be7b2543459b0b82084b6b7b9c91e0e77bab1af9fb64ec1e5a67ae30ca46f
    definition: c088252221e5ae993e6a698a0cc9c209de5b678f03e802c55a41fc05f845c92b
    sections: dab972faedbe7f4a2fd266c539305eff905f884fb502abb8fb791b5af5a71ebc
  element:propose-role:
    identity: bdfb15a27b19f22203d2a994e42dc552c0b96a5a12092bcc7fa7f29f9569b285
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: 370d07974fbc0308f49734f29e2754c8baea9e3fab81cc4caf4c4d5009d41371
    definition: 1e2984df3fff1a421d6ff33ec071991d72a25198b895d21a46d68ea2f99c325c
    sections: 8f27a680bc7fecc7a87aa368617d1acd11b41b17e2690922d760f156af68258d
  element:propose-workflow:
    identity: 4159298e52760be221853af67cd41a8b40ae5373214dabb3968120de44764cfd
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: b6a91f60a335157c252542f12a5fb513c001b3d74553e0f4216a2de18792370a
    title: e88408199703a497abfd691c279a7338245375440a416880ab31838d322f4c5b
    definition: 8df984a790565e8f6dc98987c077a0ec639f8f5e38930cc0bc9ca7401ad27dee
    sections: 4cf379d212b271ff5068d82901d487987495381c8c8913b8e35b4cd183d0fac5
  element:quality:
    identity: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 3edc8056aa470457965c2d3de588f1fbde9fded07b06fb67d743c11c2636669e
    title: bfeb28708d3d10ce90b88d45a0793885f315c9cb1e4cfb2b6fe3b0a870aecb96
    definition: 19b7b1d6cf873aecfefba10bef3af5ff4070d84b51d955856ad1cb2f5e548608
    sections: 2494d4c59e3759a898422c0d72409202bc7e3ee77b05564d957b77c6b6c19947
  element:quality-aware-instructions:
    identity: 27d7950bff7f15288825d8208119746baef0336ff1e86a5010451ef0c7eb034d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e64914166be4581f8247b3065a5d0f68023ad8cb877fa1b417d13cce272fb53f
    definition: 830c7f1c911b0f1c7e15dfd256995f875ced65e3d773a4a2bc09945ef60db737
    sections: 58cfd4457f1530359fbf486ef315a8824b70fdba447ddaa3103e35e660d69929
  element:quality-cli-gate:
    identity: 04b097505cda97bb6aa3ff2b36e83faaa1ea2d33408d6be5e11c27575026ee0d
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 28812498c8cf3c2d6e33a67b36b735e49dc45dafc50468d85c3412fc45141a11
    definition: 43dfc5710ec9ab24b198213fa4475fb677431e1be84848d4ac3cf66e52b7c393
    sections: 173df0206931778aafe1d9c05ae45e685db85dc80c2ccd1d734e4060eb0acea0
  element:quality-execution-model:
    identity: 337ad23304834e246da6a6a82b51a160fd43918b8007df69a26a181df27180f0
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: e12cdabd86213052a488f125050ecbc8fb8bd600ddc4066b333a8e06428e9fa1
    definition: 0852278dbab175459d854653650c4d19d51176fa5d9ac17a7f92e83745e68b3f
    sections: d8fcf9d2404e4477826c5bb11474c58d1a11356c3a81efbb25012ac29334475d
  element:quality-orchestration:
    identity: 5189a47ae101effef39301bc8f25880c726b7cd0f9771d3af27bf77101590d51
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: eba95ec2f43d9e0374ff0c7f358a2dbef653835567b3f162ec388df4701139cd
    definition: 1453e5aca49b1db0fbd0dbcb7e53c027297bb792b29e61bac85c7123856fc7e3
    sections: 062043583290717acc289f58426d22729f1a4559c6ee85a4af970da98629f223
  element:quality-writeback:
    identity: a818b47858a6ef29f08a6750fa8576b836fa26f70e2556153cc163ac97a93284
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: a4462a8712669318b61f0b3580dd6ac7633d4d3fb1278aa5c6280e9ab2310b30
    definition: 9f15a22dd88e65868c9e3beb22dbaf3487d6d61fcdfd24dddaa87d3e49504073
    sections: 4b2dfb86a037a86bf246dee847717e26a935e18f13f5f73625b3dbe12cb8cc10
  element:realization:
    identity: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: e5ec28c57ff60eae560321c3fabf785de38dc252908cc1a067721ca51fd1e966
    definition: 59f3851bf2a4ebe6c3368fc3ed29b087eb699c15dce6bfb3d7cd223ad348ab0c
    sections: 503e9c83652449097e2e8635462d8ec078312d5d89deb6142a6a5133aff42456
  element:realization-process:
    identity: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: d878bf086efe32b60036f4ab5b2d31c307947cabf1d3b4e42d84dc751bfefc0b
    title: 3df6ae8d312b66369e8fc0ff1b46bdc39252d389d0bc158406b28fe0e252c628
    definition: 4f5dffce9c76910f18e92bbd836656f71f7cf04083355c1f98b3c151b8a7dfe6
    sections: bf7a0118149720de4a6af63c50aed01f073db4190bb2f62c9b65b59b63d11846
  element:recovery-protocol:
    identity: 314d6a2218afe0bae40aa0de7e1500c09b7b62cbdbd794502ba8c0a7b75906a9
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 5cf0717ee17672fff4ca81bc8f62f767b6f93e9e860b2bcb022a6ec2aece93c1
    definition: 38679204d4b2e5e7142705d5468c20e6e9952b6f12dca08b61d8c93e840ff7e1
    sections: ffcb735c176c811a7fc35dd1364c4464cea3185275eb7747fdabc5ce2bd65bf3
  element:references-home:
    identity: 91fb5066deb9dd7cb6ccf7cb2fb01fb38e558b129a6caaf08252777247f79e3e
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: d0fa4578bfa36d254f0af7a10dab55622afd341368f3e30d60fc60d18f8706b6
    definition: af948ddaaaf30ae85f1944f1508d8d0baad856ed6b631f2c8f3fce645e9b2eb3
    sections: 3d1aef86dc5c40189da05eeb3b97e7c9bd9007a431d5ab201f805517cb35d817
  element:relationship-kind:
    identity: 89ebae5e1dc8a3c5d3d818b674a9518913e45c7122ccad7262b399fb3d45d90f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 5f43f89d11cfd7e1b76d2ab39e19c9268ba778d2f6a655b6000a1cb5d2056c7b
    title: bf3643edc17cf5a6afe238606f0799781252f4cb8cdd0450ba34ed73201740bd
    definition: 3b1c32c5c7e68e938e6b29986067a2616c3b428c6cfcb7654a1c338ffe97024b
    sections: 7678be1f2f46f5ddfc0052f82cefa2f46291d39d81df9944fc158c6b3538625c
  element:relationship-semantics:
    identity: d773987b10841f16c711473887117717bd4ea0b3704264488558fd0537801412
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    title: 62d38c742f1bf689fad449d8813600ab37c2a8a4b933f00eadb356a29c5da10a
    definition: f1cb30a5b8eb22841a3eb9e914f010600b17f47f899b8ae9766dba75ae161cc8
    sections: 9285169d95c8af3c4331efef627eba224c8b5b1ee05987a41f0ff2662cc3ba6f
  element:relationships:
    identity: 53d6805849666edc54fd22260a690f017369b617cfeded0348dd87b745450230
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: eea2e4c7bedec689e7b9d2769837cb769252ba373f33b4bb55dbf045542bbd84
    definition: b83aba49568c0ac6d01de59d7bfcb72814ff3d403caecbce046b4c64d663e559
    sections: c97068ff9d970ddd29d3ea5079adb4f69353038d47dc46ea1f7b0fc0394bb98a
  element:review:
    identity: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: ff610fb106a3a1c1cedcc6589f563a9a1da99b391e061593d0965d58ddaddceb
    title: 552e425de43e12fc97c2b0ca14848411831b4f0018b5f3b3437403c4e4172ef2
    definition: c1a12a6a93cc6bee6620e70353b1f1853e7eadf709b22c012bb92db9a4aa08e9
    sections: 4c252774eb451ba2ef4aef564e255abfb410706cc4dfe1c8c0d2e44aefe923a5
  element:reviewer:
    identity: 02b93b284a355f07b100886c95994a31e0fe6600d5efcc80d96d4e74ffdba0a5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: 290ed313c738b007c0a615cd7e8c109dafb5a24a2a4da15eaf39ea8d2c2e761c
    definition: c6dbbff6cf354ca032a595e128c618bf56994da8318e3a11eee3f988377219f7
    sections: e34f864fd4b8fdc1b8d196a244eebca06275db2ad6264ad21f42e1f5ca177477
  element:reviewer-protocol:
    identity: 11d94b3f45bddd6c8edb39971e51c4d7e9aa2ee5f512816d1f30b60cdb32544e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: fe82cb229e29dfc87a309c8d1679ff9f58be239c8e6f3ff52bc431efb3709b6b
    title: 2ba1190a120287733ff42ecc9dc5b276eec0f559394c08c4a8d15a00225a420d
    definition: db89ed667c87bfce50f1ddc1b7a260e233e569d05ec0c6f4e843a3aa5cb5301b
    sections: 2f8a8a5f15e36b0a9e1df8a335073e74153f51aeb7a6d01a7750bfa5ca742c7f
  element:section:
    identity: 49870c64726fe16c88abb75ac8bdce868a3cd7d6390a52a930340278bc04c7c5
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7e98f6240b50f45c2efa1c776889584fa36761e13fd533620322ca5802cadba0
    title: dba6a7b56cf7083fa449cf5ebf367dc47556f7fc8e450685383e031fe19c3c26
    definition: 436f73b5ef83035469d0ce29b8a2b484733ef93322112c8c691dc1e7df17d502
    sections: efca2ad0cb08bc5142019d19075c0c8885e562ee14a2a9bd989699f60af84d38
  element:semantic-browser:
    identity: 354d37cb472c47293f87dba3572e44c9142c31809514bd5cc1cf368014243cb3
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: ac94f092a2db89f4e34000de046f5f10f454b7a2b323b6851c24c439ec826a92
    definition: 09fd07460768b1a3270fdb11eb767aa8742c5c0d82722a1693fa85bb34bb8f02
    sections: 2f7a9152d35b37f690220b65932417b4a8977bda6c2f14a4e40eeae522db02d0
  element:semantic-delta:
    identity: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f1d58fbb264a7ece6a4e03fa9ad57b1745758ffd61a54c329426da9108dabea1
    title: 99e73477a0f8549856185d6c9cdfe31c82c15c331eb424e289dd655dd04382f8
    definition: 27c180fcd3d99796f254c7eaf47288aa5e43ec5067f117ff906f89f0e06e6ba6
    sections: 4cd3814f1292edbeb8973e7e203866969998eaf50c561dd9e6f1bd2d17e61063
  element:semantic-delta-entry:
    identity: 9f4aba02561b618b97c3ebe9026736a1e8f022e04a9a728a5d0fbf6cb486c840
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 8d43e48937c7222da18e0c70eb64cfc5557aec12728a1c0ba4e557925c0b7fa1
    title: d88ab7e14968b638a122375f37457616dc061e762c920b40454315236ca2466a
    definition: 7dab2785bc8d06912a5be44de233832f570ccefd0df880b57cd7fed3727c9cf4
    sections: 96f7c4b457ef6bc673bbd86d5e1590628c78f93d94984960a044bb703f0c60cb
  element:semantic-model:
    identity: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    title: 96062cf864f95fc786b1ebf3df4c1aff15d1fae59e46225b76299295303fe17b
    definition: 920d88283203a967a7e6eb1f5c74ad655244da4e6ff1732e36cd9a48c3f0a706
    sections: 6e51d698e50d4e12f6e00a98e20bbe356a176bff292c57559b9a29b272229e87
  element:semantic-model-build:
    identity: 7354e7ff7969b0f11eb44f7c60a1fdc4387e0ba9c1faa7719b60648de74ca92a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2a38ee6f18a5b9daaad315827da60f23c380e8b95e4ebcb605e32e5c5374bad4
    title: 4121ad1be5994d0d71d9225be0da6612115a05150e1bd8e263b30395ed147439
    definition: 1fe4fb4a596314e90579f5a0010251125691116b6cc27c92ef51cb797e23ecb4
    sections: 4ff6aca4720ad10100cada988d883fdadd66247411bc33e192c506bf18505d70
  element:semantic-objects:
    identity: f56973d85fbe0254a70ea65ef87cf340ade389927e4a6016503ca6f494d3c83b
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: ec21cae5a57a6fff6aa21aa53a65399052efa6c5a42d205089a5a3a587670bbf
    title: fe96cbb3d4460d2f411b1c182b44bde3a890f3e77aca5ecf2981fb0a8ec464e0
    definition: 711945614491d5666d8887f20263303cf09ef1008642e7a9bd44822aa368c39d
    sections: 65fae14045a967872baabd842835e5eb9021d511daf85c5156e08cea8a65ee41
  element:semantic-validation:
    identity: 0f92578bf8c1a00a99b9e39d2418831cb7faf3cb2c2a0c95cd5a555e8965289f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: 0abdf819752fc80d8ad8fbdc0ecbf19d4a5430c8add6ddffd6d7ae5ee7ca6529
    definition: 1464022db75f077649d8ba18267bc17089792c741673dfc154836a31ec5ad368
    sections: d13ceecacbdfc8e301303867e8e93274fbc6d3377950acec696ef21906e64989
  element:show-command:
    identity: bb0f88698ec56d5bcd5f8cc69bcd626f1f45033e01ae9303ac6a3c867cdd8c51
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 13a253033e4d147636f295cb394e07003af00b3d3aa417a06130914619c99dfe
    definition: 1078230a747ead0d02027866bb105908908fce9b8dd000fe13e22ca4bae44ec0
    sections: e076db239d802e916924481f29763a8aeb1664394c0016668e30f19d9caf2270
  element:skill-generation:
    identity: 11fed5e462d14e623b46679a4bb84eac5851be35352138a58a60c48ad636a2d8
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 30ad6e4b67d056007831059f90afa30e9c01c2c7596dd6f345b90dc3611465f0
    title: 658d49995ff7e0e11a29cd309ee07ee9fe9d1786ba98d8aedb6ff0dc7d96c923
    definition: a85c8bbbad2f4f13c3700b9d344a8d5c9cb1a349eba3bfd340c41a145ef02f7f
    sections: 94e1e278158e836a4914620182490e2c73e5e7d328d9627b1c70f13ad71d753b
  element:snack:
    identity: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: be7607bcd1d44490d2d5eaab13457941da19168fca2b9a46338f866bf6d0295a
    title: 89bdc73ad29e6901b6576207b8831bc6f9ca9fcbb318de62fae7054625fed79e
    definition: 250e962bfd3406b94d530524a79d3831f2a5da2c9488ef1e5bfb5b6484e9136c
    sections: 3b640f3a2a35c078a07379ac97de25a02cf89f4cf4e60339a1736bd8a2b8656c
  element:snack-role:
    identity: 02a3f94a6bac58e2d2e436165b903792f53d1dc71217084be8350fe538ee31f1
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 7649b444a37e5ea51af536af65bdde29d549803a064bdd0707db6a00c9285673
    title: b04071cbe1c1b533e80347c25012742aced6a7f282d42b847d1ee9e37d10affc
    definition: 640b93048591ac345e043e2fad252fcef7cc6915c67c9b503e793b224fd0d66e
    sections: 73c126af51a159708ede6f390a5dfedf5f0cf72f5c1d3b48627751f6c80d2d94
  element:snack-workflow:
    identity: 301e19f2187381838253cefad8dd02ca81fa0f8e1ffcdc215c6e8fcb3314bd1f
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 176fabc59f5999b35a637537307adcad5b993e0c555bf86e403953b5bdd86a7e
    title: f777e78628762f79b25cacf21e612731a495f965d0dee14c44e9f4fc1b71ac2a
    definition: 89f6beee31a7a91a32e562ac118f2d0793d42f462e164476f958e73b55669778
    sections: 495f34271e6277cd33a9644488697e5c90bad1c2f3863336ca3704da22d5e084
  element:status-command:
    identity: d28ed6e50ff60282496f2a27f28fd5c9512c6ed968936da36cf8a7550cb4cdcf
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: e4d1860e4a7c519451132166357ad4f19a381b623e8cdb341a1b65bc1f7dc84b
    definition: e7a72a132ae604f5da145829e5fff9753c3ceffaabf0f1c2ee6fcbbd34e7265a
    sections: 452f06862da4b75eb82d3552820436d393f810861e50d7161efbdf01bfeeb5a0
  element:subagent-self-read:
    identity: 90a3be9d76b1362ef33dad0ef6afaeb2252f84657778d421f42dd6c74539753b
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 797ceee92d627ee256ab9cfc7be1d5d56b30304bd8a85c34116df5bf76b6a9d1
    title: f48f6a15fb824c79821ec79213d31d2269e84e641acb20145766d2cb97a5c5ab
    definition: 076ca92330bb9a39f101fcdeacd311c41f96a835e9031e9507536db67bc53c61
    sections: 55270cc9ccbf71813b2355434b3a4d00c3b13d9fe0b09180dc91af3811426249
  element:task-decomposition:
    identity: af4c7845e2e0d4c272b6e05635b813b3684cc24103fd58d5377edb88126b9c3a
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 2de92c8721196a7a472d40b9df3aad617a2e72ad9ff6c6a9f21040f0729156e6
    title: 61014f38edb0fb219c2901ef3c87b296c17d760fdf4b94c182d14294f2bd1815
    definition: 365d817c942e6b857b062a73a91828ca2c349f45ff9ff914a0798091e66c1f3e
    sections: 598f70190730e319ca230953013250377bfbcc7d725292074327eb7dce46aa5e
  element:tasks-document:
    identity: 9a2bd4973f992690db946a2667ab6fd548b8fe710170f4e071461cfe61eb52ec
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 1e51469284abbd2adf73218daac5a07699e4bc86a0190ac9f389ee56b6c1b720
    title: 624b598f19ddf234489891174b73af316b76e198ed8b9ef9fc3d25881ec85cd1
    definition: ec442466ab57d573fcd70a8761348fad24a6bcfdf39a24783fd9576ecbcf9a83
    sections: 5ffaae92e3885bccbcd56c680a82569bb6265db860c912fa927c825df4b1a256
  element:text-diff-presentation:
    identity: 0e2fa4d72c9e51994b56b221b9ba8e2ce4b8f8830dbef9f8b4b8abf0edadc029
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    title: f65b50434dba8c89711336e3e8cebb706344b1542ae9c9d66bb5cc348a3f0eb2
    definition: 90660fd8ccd2a8f21684e0a285fc7984274a2f55aa2ae08471da57be8b7a0e39
    sections: 042f60ca0c010c3a78d63bb695332449f97a94b7cb4baef0097912da75d9ec89
  element:text-presentation:
    identity: db645a3226b0a6530898f0b7f7675d08cfd4a50e69c8fb0cd0d5fc0ad3586f55
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 34d229ce38e1dd2f62ca8ea86e241fac9a46543e8015cf9e248140374cca5d3f
    title: 5d3e50cdda61fd7c785928fa0a091811e0c5b077aaef9e5118fe42afdc4b4923
    definition: 18ebf19c9b7040d68d7befc8376d282cb3921d39f9ea1ed0a6476ddfc9b89d7b
    sections: 2eb81253035c4af518d0afd5512d890f316a32fa2e7a65d13c4a4fb05b0eb789
  element:tool-invocation-references:
    identity: 1f4db3f1da4f92b4539d190dcfb5d85ca955edddb88946f90a2ba6f0c6129745
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 7f00aa69d6aba75bf0b4833bbd9d2630f3d801c9ae0bb79d67a3730bc052cded
    definition: f49210256cf4b9849eb19390b03afb9b59312bcb13012ee5d71c09d397e27aeb
    sections: 1e4cb29550c379451876e72bd3316257ca0da25169d8fb0e1df0c347016bddab
  element:tool-paths:
    identity: dd81b99e2b85f789ad68f6e07ac514c19a050a01c239d9657c00040f7ff97ce8
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 4fc188618670bc9d53d6aa3d52b6d9b951b218def787711f6d63fb226c9e99d0
    title: 3472c2450b6f7b0240eba0573e473f13f8970dd20a68ad1857dad069502f0600
    definition: cdc409faf9f6ae74d07a1f543a15ff4f6638c21502ad74672c7e0695477fe4c6
    sections: eac3f9b4b27f6e211a29aa330e680395a17d006a2befb8ba4ab47efdd7461b40
  element:user:
    identity: 3190d261d186aeead3a8deec202737c7775af5c8d455a9e5ba958c48b5fd3f59
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 45ca9071383537d3da8ce7a14e310575533ddec1bada7201ff76e55e40a05293
    title: 3ff564cde918a018d17ffe15357b04fcfd8ae7d238e011ea841b43535546a20f
    definition: ede867d61480df716a2ce23b1ad8042dc9d44c7092d726bce628f49840872c13
    sections: 24ab519c4c94700ebcee9148890e9002c1f048dc3372207869c52ee6710de9dd
  element:validation-commands:
    identity: da5309333ed02fdba9c20c7f4f9f7fcfac87878c5299adfa155e9c896427ce52
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 4cb55e180d5f75c18b1790be95009ef2473f78fe4b3a2a4e99ddc997ba90019c
    definition: d09adc40406135e9550d56b48cd83139340c10d6891aac3daec7c2bca41c29ef
    sections: 89abe6068c0f2f42163b9aeb8b4f29e3e99f6ddf957317a2d732ef223baba5ec
  element:view-composition:
    identity: f702f4cf234fec557e751397a92cfe850194212afbb449a03de2f4cb38bfd5ad
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: f51ad48275128167febf6df5118a91cb43b2080462177f4cf12c4c8232092dba
    title: 3f99d570aa8051134e7e0b5dd9f97e7cd13f3109fcfa0912abe313c6b4041ed8
    definition: e4986d0224f4ede8c369323207e9af7577106426e0f0a168b9e2606dc7126741
    sections: ba6a6858060aaecc6546244abcc20f68775ed3d0aba9e40c1592cbfa2f3c774a
  element:view-presentation:
    identity: 34d229ce38e1dd2f62ca8ea86e241fac9a46543e8015cf9e248140374cca5d3f
    kind: e44ce7e0063be34fb283439db69e0ef33c6d4bc5684abf286c157f79f61a9a9a
    parent: f51ad48275128167febf6df5118a91cb43b2080462177f4cf12c4c8232092dba
    title: ee51fac6846dd48170abcf49c118db1ba8911dc844270d70f96cbbb18507b761
    definition: bb4dd49022810150c6381f489193cd6e812eff83bad5aa97712d69f0ecb526e0
    sections: 7fac297df5e34c599a658cd10168c04e1006f46848f842a0dd83cd9e1a01e916
  element:views:
    identity: f51ad48275128167febf6df5118a91cb43b2080462177f4cf12c4c8232092dba
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: 310e7017a949bde5af3c89e9e1bcb1194a1e475f2f1603d12fc39fb94fc15666
    title: fb82f09f8ed3059e3b6ae88f711059d5027708fc741b62a73d9a74fa3c8ffaab
    definition: fefe8d75445ef22b17c9155b1dbdd1a9e478fa473ca9b15745aab2e71b14821f
    sections: f1cd1bfbac720097b71d11e43bf8616fa6d6c2c0f78bba05935e63309a183c0a
  element:visual-presentation:
    identity: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: 34d229ce38e1dd2f62ca8ea86e241fac9a46543e8015cf9e248140374cca5d3f
    title: 3b6219f8633dcb41756f367890c941d6cbb94a76eaf76edf47ba3f7f43df69aa
    definition: 8e13507208dc12b5c3fbbcc68e785003db1f0dcae3e3e05a619bdc088c4aee40
    sections: e471d1f71843e589838225553ead5cb388e2e1c970cc7f70564077eff473cd12
  element:web:
    identity: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: e816ff5e196fa1cfc87fee6bbb07e647df9bfbce38d01f372a681543b217eb73
    title: 6350f0c2ac05de0bb56b9e8a30a05a84d22ac153482c57b3ff129dbcfe8b2553
    definition: 61c21ebffb7ff23c7b13e7a400ea66f5a7d52ede4917d1fd58a7980d32b5ada1
    sections: f7cc04bbfe6399afb5b4612890860793796a98293725f6e20e3d3d35fe442bf9
  element:workspace-commands:
    identity: f56f0926544d505a0c25c6ee3543b2cfd7c846be1eab05328491ca6ca9e370c9
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 28be3c132f430d15dbfdd688159be535dba7641152d6ed083d085edcf823bab3
    title: 696f3bea8a13586339060f3825905ff046a42f060100f9ddb3ff47259e3510e3
    definition: 274a3148fd131776636327cf624b32bb8d0ddecef5548216c513a8865acd629c
    sections: e7b29392bceec9c1c33e4284908a893a8358696f21db3e6d55d471676d11b557
  element:workspace-init:
    identity: 58480888b99ca6de2cf3d3811a9357e6af5338483b33188f9ae6da369b23d1c1
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 1c83025d79cf22e8a80f36fe90e5a8413b125667dd2ba4941936b40b3f1a8bff
    definition: ad750849eaaff9d168b7b0e9892450cbf76197367974b14dd420f3a410563ad6
    sections: 45c33d062517e7ba0fad60dd28a32d1e2de7bf442c974e33235012a922b04776
  element:workspace-init-update:
    identity: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 666ba1aee39fb0e03f9e0e0555350d2652774c92f29e56d56eb339a9bab717b0
    title: deeec319f70e9ad11895722fd6f78db49c3474feff408456d506982cee8db616
    definition: 25bac195e922489b596e21804dd4ceaf95c6639e3e4be5e9bf33c8e6c219a9df
    sections: 58201e046d36805d1e25ec57a7a16dbb5b9343ab81e81394d1101cc0f142b706
  element:workspace-update:
    identity: 567a407f54293dfe6e9a1d71ae85e574b3f25de5142433c540a8a4ddfbbdf350
    kind: 6447ae6a9bd66a65ce632b71925e13760e40494acd5e76d03ce5df9df5300a6c
    parent: 1e6908d26bbd9a9dffea3da1b87510986d94684526a5ecc717c3465228caf43b
    title: 2c1dd85420d4e9602fd305721eda76cfe48ae82b5b1b30384d60e46d83b27133
    definition: a2c8364c7e562eb555da6131d747d5cdfbd46d95b57d67dc135e2f6f94d12b97
    sections: 938146e597dac040b54ff737a4581735581f6581a21d9384bc71aed1e7c0a85a
  element:xirang-contract-delivery:
    identity: 7ef6ddbeb334736272072f175d6f6fd7a777bdfee0bf7e61f1f70dc3a307de8e
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: 8b41fa568636d6349a1362a232a42d93513e3a14140196b04aa8bf74ca81f6d0
    definition: 5513844357ba303de43b95d37c08b7c958ed1a41ad786ccb60f293b272b260a0
    sections: 0e1658ac07e6780cc57e64389716f626c27fbb91641e9e9a49be726116e7aa00
  element:xirang-diff-overlay:
    identity: 420b336dd2f5629b9d1c68329a00e9f8a96c5aa10c538da194fc1d488bf848c0
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: fb47056045a8a5e44438348aacd4af7fd1073a5028f8b0f1139be691cd2496ab
    definition: f232cb61889b4a43990ec13d9f637dba014dbbf67ee52745e79a902f47523cf1
    sections: d67ded1b9203cba378241b79e0cd458e3299c04a30724a262f686c11ba573bf0
  element:xirang-projection-service:
    identity: e0515796e4d39daee058f92491f6618827a3a3da7a77fbff6472820cad02d0e2
    kind: e31e765b605903c6b93124c2398ebb487b4d6631d23285fecb1a4002aefe2acd
    parent: bde1489624c3f4f8041d716bfb56754a5bbf2c99054424bc25eddc8a9139ad1a
    title: 0b53a3dc2135f1e68dc2eba007b156c3423a2576b71c0b9b9d6445f78e4f038b
    definition: 4902feb1a91c6a7269695c2cf1dfd4e52858eab41bea050ddd25f2cb55e7fd5c
    sections: e49224cbaa6cd9661cf1357b09e7ba2533734d181359223ae960a55f9e0217ac
  element:zoom-level-presentation:
    identity: cb8b7a901f126d1d62af1681181979e0d60d09c165cab290874a5d6dc7b33107
    kind: 783b4138626dfb6b6cd16d11d432f72533ef586b125d6a488b8f00a53c1dd201
    parent: d6ac6e33f6b6d2fa8233c3540b2100798a3983015e0cd7e9492de262f96f8d3a
    title: 0131cf4ef6c1c8b45b77439a6ae676d84e1185be68333f9ebfbe138551f9bf5d
    definition: f61f25cb44c73e9a84114c51ff36820557e3dc02de1572be3b93b3235c88b2d9
    sections: be58b24bcdb93f983594b1f38a4b600aa1e16e70a293bbfbe1c14c98e3556f3f
  relationship-kind:constrains:
    identity: 8d9b7f801636fda4cba967b73b900e0c927c2a1ad0f0f847cb7dd1b5e2f909eb
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:consumes:
    identity: efcf3ab4002a04ed95b2a65db18b985f1fc5a19feef2e1bd972ad948e59cd526
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:extends:
    identity: aadc5e04ec0e928d8a48193536aa1f90fd8502d49ffed06eac2f13f8e013a510
    body: df61beecbf6198400469022404d1b509c9431e0f8e5b08bebdf75d7573e62ed7
  relationship-kind:invokes:
    identity: 72887034afc431ffb213370e6584ee4ca573791072eec808d07cfe9f48c52c30
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:precedes:
    identity: c86196a0d5ffa587fa181c82838d980e9096d8411006e2edc196d2f29b49a951
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:produces:
    identity: a5819895c05400faf7253f8fc1a2feb4f06554cf7cb084ee7f4f356625ebbacd
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  relationship-kind:responsible-for:
    identity: 780fce9f3468a6690b24d46cfdeec228be02457ff8358b137d843e1ea0709a8f
    body: 7b40b898c1f61c3a0fa4a25d8ac03c632c8a32481fd2035b4e3b2491c497868a
  relationship-kind:supports-presentation:
    identity: 6242e6212fb5ec8a29fc6d55de4bb0a6f66a6704f64c72bab1f4a79806fc1b2f
    body: a7b7e26ee71b9465819724f15b0c2c1353f179a2612a49be6047f408c33040cb
  relationship-kind:validates:
    identity: d9429084e2d9f3264efc764dedf56e5db8a39f72db3230610f92d1d950cc7076
    body: 12ae32cb1ec02d01eda3581b127c1fee3b0dc53572ed6baf239721a03d82e126
  "relationship:agent\0invokes\0deterministic-operations": {}
  "relationship:apply\0consumes\0change-plan": {}
  "relationship:apply\0consumes\0semantic-delta": {}
  "relationship:apply\0precedes\0review": {}
  "relationship:apply-role\0responsible-for\0apply": {}
  "relationship:archive-role\0responsible-for\0change-closure": {}
  "relationship:change-closure\0consumes\0agent-exchange": {}
  "relationship:change-closure\0consumes\0semantic-delta": {}
  "relationship:change-closure\0invokes\0deterministic-operations": {}
  "relationship:change-closure\0produces\0semantic-model": {}
  "relationship:change-formation\0consumes\0semantic-model": {}
  "relationship:change-formation\0precedes\0change-implementation": {}
  "relationship:change-formation\0produces\0change": {}
  "relationship:change-implementation\0consumes\0change": {}
  "relationship:change-implementation\0precedes\0change-closure": {}
  "relationship:change-plan\0constrains\0apply": {}
  "relationship:change-realization\0consumes\0change": {}
  "relationship:cli\0supports-presentation\0text-presentation": {}
  "relationship:delivery-validation\0validates\0framework-identity": {}
  "relationship:design-exploration\0consumes\0confirmed-design-record": {}
  "relationship:design-record\0produces\0confirmed-design-record": {}
  "relationship:deterministic-operations\0consumes\0change": {}
  "relationship:deterministic-operations\0consumes\0confirmed-design-record": {}
  "relationship:deterministic-operations\0consumes\0semantic-model": {}
  "relationship:deterministic-operations\0produces\0confirmed-design-record": {}
  "relationship:deterministic-operations\0validates\0semantic-delta": {}
  "relationship:deterministic-operations\0validates\0semantic-model": {}
  "relationship:explore\0invokes\0design-record": {}
  "relationship:explore\0invokes\0deterministic-operations": {}
  "relationship:explore\0precedes\0propose": {}
  "relationship:explore-role\0responsible-for\0explore": {}
  "relationship:framework-identity\0constrains\0workspace-init-update": {}
  "relationship:git-adapter\0extends\0apply": {}
  "relationship:git-adapter\0extends\0change-closure": {}
  "relationship:metamodel\0constrains\0hierarchical-elements": {}
  "relationship:metamodel\0constrains\0relationships": {}
  "relationship:neovim\0consumes\0cli": {}
  "relationship:neovim\0supports-presentation\0text-presentation": {}
  "relationship:optimization\0consumes\0agent-exchange": {}
  "relationship:optimization\0consumes\0change": {}
  "relationship:optimizer\0responsible-for\0optimization": {}
  "relationship:post-propose-validation\0invokes\0deterministic-operations": {}
  "relationship:project-build-role\0responsible-for\0semantic-model-build": {}
  "relationship:propose\0consumes\0confirmed-design-record": {}
  "relationship:propose\0invokes\0design-record": {}
  "relationship:propose\0invokes\0deterministic-operations": {}
  "relationship:propose\0precedes\0apply": {}
  "relationship:propose-role\0responsible-for\0propose": {}
  "relationship:quality\0validates\0change-implementation": {}
  "relationship:quality-cli-gate\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0agent-exchange": {}
  "relationship:review\0consumes\0change": {}
  "relationship:review\0precedes\0optimization": {}
  "relationship:review\0validates\0change-implementation": {}
  "relationship:reviewer\0responsible-for\0review": {}
  "relationship:semantic-delta\0constrains\0apply": {}
  "relationship:semantic-model-build\0consumes\0confirmed-design-record": {}
  "relationship:semantic-model-build\0invokes\0design-record": {}
  "relationship:semantic-model-build\0produces\0semantic-model": {}
  "relationship:snack\0invokes\0deterministic-operations": {}
  "relationship:snack\0precedes\0quality": {}
  "relationship:snack-role\0responsible-for\0snack": {}
  "relationship:user\0constrains\0agent": {}
  "relationship:validation-commands\0consumes\0confirmed-design-record": {}
  "relationship:web\0supports-presentation\0visual-presentation": {}
  "relationship:workspace-commands\0consumes\0agent-exchange": {}
  "relationship:workspace-init\0produces\0agent-exchange": {}
  view:workflow:
    identity: 1688d51cb2decc79d2c2d21d78c57a76c7ed3e9bd2a2e245da0c35e213c857a9
    include: 1dd5d515256a683800cb48ec2ed27f8bfbe73b0bb7d8eea1aff168ee364d4a4d
    of: 8692baf38d2eae430180fc24027d6bcd8a34a3a88192e9ffba4cbde4a3207e2c
    title: 5fa5c70451b7823d34a7160c73497c84878d6e262570cc2ace863b0e95d467a2
-->
