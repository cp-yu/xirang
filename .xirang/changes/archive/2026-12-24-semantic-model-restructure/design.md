## Solution

本次的依据是已绑定的记录 `semantic-model-decomposition.md`，下文称“记录”，括号中的英文名是其中的条目。行号以提交 `c1e2a9ac4` 为准。

### 新的层级

第一层是理解息壤所需的产品概念和贯穿全局的原则，其余内容归到它所属的概念之下（`first-level-composition`、`target-structure`、`element-identities`）：

- 息壤（`project.root`）
  - Semantic Model（`semantic-model`）
    - 模型结构（`model-structure`）
      - Hierarchical Elements（`hierarchical-elements`）
        - Element Declaration（`element-declaration`）
        - Element Contract（`element-contract`）
          - Section（`section`）
          - Example（`example`）
      - Metamodel（`metamodel`）
      - Relationships（`relationships`）
    - 模型读取（`model-reading`）
      - arch outline（`arch-outline`）
      - arch query（`arch-query`）
      - arch search（`arch-search`）
      - arch impact（`arch-impact`）
      - arch plan-remove（`arch-plan-remove`）
    - 模型构建（`semantic-model-build`）
      - Candidate（`candidate`）
  - Change（`change`）
    - Change Plan（`change-plan`）
      - Proposal（`proposal-document`）
      - Design（`design-document`）
      - Tasks（`tasks-document`）
    - Semantic Delta（`semantic-delta`）
      - Expected Semantic Model（`expected-semantic-model`）
    - Decision Record（`decision-record`）
      - Decision Record 的命令（`decision-record-operations`）
    - Agent Exchange（`agent-exchange`）
    - Change Lifecycle（`change-lifecycle`）
      - Explore（`explore`）
      - Propose（`propose`）
      - Snack（`snack`）
      - Apply（`apply`）
        - 质量记录（`quality-record`）
        - 委派（`delegation`）
        - 取证与诊断（`evidence-and-diagnosis`）
        - 审查（`review`）
          - Reviewer（`reviewer`）
        - 优化（`optimization`）
          - Optimizer（`optimizer`）
      - Archive（`archive`）
        - 应用 Semantic Delta（`semantic-delta-application`）
  - 用户（`user`）
  - Agent（`agent`）
    - Subagent（`subagents`）
      - Experimenter（`experimenter`）
  - 工作指导（`guidance`）
    - 写作（`writing`）
      - 模型写作（`model-authoring`）
      - Change 写作（`change-authoring`）
    - Agent 工作台（`agent-workbench`）
      - Skill（`skill-generation`）
      - Subagent 制品（`subagent-generation`）
      - 共享 Reference（`shared-references`）
    - 扩展（`extensions`）
      - Git 扩展（`git-extension`）
  - 工作区与配置（`workspace-and-configuration`）
    - 工作区（`workspace`）
    - 项目配置（`project-config`）
      - 项目配置的命令（`config-command`）
    - 全局配置（`global-config`）
    - 命令补全（`completion-command`）
  - 上下文内容设计原则（`context-design-principles`）
    - 结果与诊断（`results-and-diagnostics`）

归类规则写进项目的分解方法 `.pi/skills/xirang-project-decomposition/SKILL.md`，全文采用 `decomposition-method-wording`：

| 内容 | 归到哪里 |
|---|---|
| 活动 | 它作用的对象 |
| 角色 | 它承担的活动；不专属某个活动时归 `agent` |
| 命令 | 它操作的对象 |
| 指导 | 它服务的对象或阶段；几个对象共用时归 `guidance` |
| 对整个项目都成立的承诺 | `project.root` |

几处不容易看出来的归属：

- **Change Lifecycle 的 Definition 依次写出各阶段**，因为默认总览只展开两层，看不到阶段自己的 Definition。它还写明进入一个阶段就是把授权扩大到这个阶段的工作，在授权范围内可以往返。
- **`decision-record` 与 `agent-exchange` 归 `change`**，因为它们随一个 Change 产生和归档。Change 的组成部分仍然只有 Change Plan 与 Semantic Delta。Build 也能使用 Decision Record，只属于 Build 的规则写在 `semantic-model-build`。
- **`writing` 归 `guidance`**，承载模型、Change 制品和 Decision Record 共同的写作要求。`semantic-model` 与 `change` 的分支须各自链接到它，否则从那里看不到怎么写。
- **CLI 不单独成为 Element。** 命令跟着对象走，全部命令的清单由 `docs/cli.md` 提供。

各 Element 的 Kind 沿用主要来源。Relationship 从 67 条变为 28 条，多数是因为一端已撤去、两端已合并，或上下级已经表达了同样的意思。`perspective`、`responsible-for` 和 `validates` 三个 Kind 不再有实例，一并移除（`element-kinds`、`relationships-and-kinds`）。

比较过的其他做法：

- **保留语义对象与 Realization 两个分支，只在其中归并。** 重复主要来自同一件事被拆成多个 Element，但默认总览仍以观察角度开头，看不到主要概念。
- **活动自成一层。** 角色和命令与它们的对象仍会分开。
- **为每个观察角度保留一套层级。** 这会让同一内容写多遍。观察角度以后由 View 提供。

### 归并时怎样取舍

每个来源 Section 的去处见 `section-destinations`：681 个归入新的 Element，32 个不再保留。那里还列出了 9 组别处没有同样说法、归并时必须保留的规则。写作时遵守以下规则（`model-writing-rules`）：

- **不丢承诺。** 来源正文拆成 8,902 条并编号，逐条标明归入哪个 Section，或不保留的理由。
- **同一规则只写一次**，写在 Definition 能涵盖其全部适用对象的最具体的 Element，其他位置引用它，只保留各自不同的限制。例如模型怎样算损坏由一处规定，Explore 与 Propose 各自保留此时不得做什么。
- **只写用户和 Agent 看得到的结果。** 例如「用 `lstat` 核实路径边界」改写为「不跟随符号链接」。
- **不加入来源中没有的规则。** 两处来源互相矛盾时列出来，由用户决定。
- **示例保留**，只合并重复的，删去只讲代码结构或测试写法的。

合并后的 Element 会变长，`arch query` 又只能读取完整 Contract。因此先试写最长的几个之一 `explore`，再决定长 Element 是否拆分。

### 共同规则与整体承诺

- `context-design-principles` 承载充分性、注意力效率与自主性，内容不变。它成为第一层的 Element 后，默认总览直接显示它的 Definition。在试用稿上，两道与它有关的讨论题各跑 3 次，6 次都在提建议前读到全文（`principle-reading-results`）。
- `results-and-diagnostics` 承载所有命令共同的要求：怎样判断调用成功、截断或不完整须标明、诊断说明问题与影响、缺少授权时报错而不擅自执行等。JSON 字段名、错误码构成等格式细则移到 `docs/cli-conventions.md`，由它引用（`shared-result-rules`）。
- 路径规则也写在 `results-and-diagnostics`，因为讨论命令的 Agent 都会读它；写在 `project.root` 时，3 次试验都没有读到。文字为：「命令接受的同一路径在 Windows、macOS 和 Linux 上定位到同一文件；比较路径时考虑文件系统是否区分大小写。项目内的路径以相对项目根的 POSIX 记法写入文件和输出，绝对路径按所在平台的写法输出。」查到现有命令中有 3 处输出的写法不符合，见「程序与文档」（`command-path-rule-placement`）。
- `project.root` 写明息壤在三个平台上行为一致并指向上面这条规则，以及不采集、不发送使用数据。其他 Element 只保留各自的差异，例如相对哪个目录定位、是否拒绝符号链接（`whole-project-commitments`）。

### 移出、删去与更正的内容

| 内容 | 处理 | 记录条目 |
|---|---|---|
| `neovim` 与编辑接口的格式 | 由 `integrations/nvim/README.md` 与 `docs/cli.md` 说明。`expected-semantic-model` 只保留一句：外部工具可以读取改动前后的完整模型，并把微调写回 Semantic Delta | `neovim-out-of-model`、`editor-interface-commitment` |
| `delivery-validation` | README「Root tests」没有写到的部分移到 `scripts/README.md` | `implementation-description-handling` |
| `completion-introspect`、`artifact-graph`、`instruction-loader` | 用户看得到的结果并入 `completion-command`、`change`、`change-lifecycle` 与 `guidance`，其余由代码说明 | `implementation-description-handling` |
| 只为否定已退役名称或格式而写的约 80 句 | 删去，由一般规则承担。今天仍有专门处理的行为改写为正面规则，只写一次 | `retired-usage-wording` |
| 3 处与实现不符的说法 | `decomposition` 只接受指导文件的路径；息壤不提供默认的关系类型；上下级由 `parent` 表达只作为写作要求，不再声称另写关系会报错 | `stale-model-statements` |

「不再声称会报错」放宽了一条承诺。不改为补上校验，是因为关系类型由项目自行命名，按名字拦截，换个名字就会失效。

### 名称与措辞

- **Change Lifecycle** 取代 Change Realization，identity 为 `change-lifecycle`。不用 Change Workflow，因为阶段划分的是授权范围，不是只能依次执行的步骤（`change-lifecycle-term`）。
- `docs/glossary.md` 删去或改写随结构撤去的词条，加入 Change Lifecycle，修订 stage 与 workflow 的释义，并更新词条关联的标识。`README.md`、`docs/installation.md` 与 `docs/workflows.md` 中的旧名称一并修改（`follow-up-text-changes`）。
- `AGENTS.md` 中「语义对象」「Realization」两节按 `agents-md-wording` 改写。
- 提示词逐字采用 `prompt-wording-changes`，共 10 处：`guidance/skills/propose.md` 第 37、108 行，`guidance/skills/common.md` 第 74 行，`guidance/skills/apply-change.md` 第 32 行，`guidance/skills/archive-change.md` 第 3、14 行，`guidance/references/model/decomposition.md` 第 13 行，`guidance/references/cli/use.md` 第 10 行，`guidance/references/model/context.md` 第 6 行，`guidance/fragments.md` 第 25 行，以及内容相同的 `guidance/agents/experimenter.md` 第 14 行与 `guidance/references/experiments/routing.md` 第 6 行。Agent 工作台由 CLI 从源文件刷新，不手工修改生成的文件。
- `.xirang/config.yaml` 逐字采用 `config-wording-changes`，共 3 处：第 10 行改指新的 Element，第 43–44 行改为先读共同的路径规则，第 45–46 行删去。

### 程序与文档

- `xirang status` 输出中表示项目模式的 `workflow` 字段改名为 `schema`，与 `.xirang/config.yaml` 的键一致，取值不变（`status-schema-field`）。不同时输出旧字段，因为息壤不为旧用法提供兼容。
- `xirang config` 对 `schema` 作用范围和 `git.isolation` 的说明改用现行名称，新项目配置中的注释随之变化。已有的项目配置不改写，字段的取值和行为不变。
- 删去识别派生 FQN 的代码：`src/core/model/local-names.ts`，以及 `src/commands/arch/element-lookup.ts` 中的相应部分。已经没有命令产生这种名称，删去后输入它按未知标识报错（`retired-usage-wording`）。
- 项目内的路径统一以 POSIX 记法输出。`xirang archive` 的归档位置（`src/core/archive.ts`）、Candidate 目录不是普通目录时的诊断（`src/core/candidate/validator.ts`），以及派出审查时关于 `tasks.md` 的诊断（`src/core/quality/review-tasks.ts`），在 Windows 上仍用反斜杠，改为与其他命令相同的转换。其他平台的输出不变。
- 比较路径时的大小写处理已逐处核对 41 处：12 处符合，3 处无法确定，26 处不符合。结论来自读代码和在 Linux 上模拟，没有在 Windows 或 macOS 上运行过。按用户决定分两部分处理（`path-case-handling`）：
  - 本次修正会丢文件而不报错的 3 处：归档时移入多份 Decision Record、提升 Candidate、`xirang candidate init --from`。源目录区分大小写而目标目录不区分时，`A.md` 与 `a.md` 会互相覆盖或被跳过，改为报错并停止，已有文件的内容不变。提升失败后不恢复 Candidate 原来的文件权限，这是原有行为，按用户决定留给以后的 Change（`group-review-handling`）。
  - 其余 23 处和无法确定的 3 处留给以后的 Change，已记入 Roadmap。它们大多误报错误或显示不准。`results-and-diagnostics`「路径」表达应当达到的结果，不因此放宽。
- `docs/cli.md` 补上缺少的 7 个命令：`arch query`、`arch search`、`arch impact`、`arch plan-remove`、`candidate init`、`record rename` 和 `record discard`。

### 用 Candidate 交付模型

模型不写成 Semantic Delta，而是在 `.xirang/candidate/` 中写出完整的新模型，经审查和用户确认后整体替换。大部分内容要换位置并改写，写成差量时每次搬动都要分成来源处删除和目标处新增，差量庞大，难以审阅。模型、程序、提示词和文档仍由同一个 Change 交付。这是用户只对本次授权的例外，`semantic-model-build`「不通过 Change 构建模型」的规定不变（`build-or-change`）。

Candidate 的起点是脚本生成的底稿：来源 Section 逐字放到新位置并标明来源，引用指向新标识。写好后删去来源标注。脚本与旧模型的副本见 `restructure-materials`，实施时先复制到本 Change 的 Agent Exchange。

按以下顺序进行（`delivery-and-acceptance`、`subagent-division`）：

1. 改分解方法、术语表、`AGENTS.md`，以及承接移出内容的文档。写新模型时要用到它们。
2. 试写。Agent 写 `project.root`、`context-design-principles`、`results-and-diagnostics`、`writing`、`model-authoring` 和 `change-authoring`，因为其他 Element 要引用它们，写法也由它们定下来。随后由 Subagent 写 `explore`。用户看过后定下写法，并决定长 Element 是否拆分。
3. 其余 57 个 Element 分 12 组，由 Subagent 并行写在各自的目录，核对后由 Agent 并入 Candidate。用户逐条看删去、放宽、改变意思或互相矛盾的内容，以及新 Element 的 Definition。纯粹重复的内容和用户已同意删去的几类只报数量与例子，完整清单留在 Agent Exchange。
4. 改程序、提示词和 `.xirang/config.yaml`，与新模型一致。
5. 独立审查，先分组，再看整体。发现的问题在替换前改完。
6. 用户确认最终版本后，在本 Change 的分支上替换模型，同时把 `test-change-derived-view` 中的 `git-adapter` 改为 `git-extension`，并删除 `.xirang/model/views/workflow.md`（`stale-view-file`）。归档另需用户同意。

审查放在替换之前，因为替换后每次修改都要重新替换和确认。实测替换后的内容与审查过的 Candidate 逐字一致。因此整体审查时，除替换模型以外的目标都已完成，替换留到审查之后。这与 Apply 通常等全部目标完成才做整体审查不同，只适用于本次。

除第 2 步的 6 个 Element 由 Agent 写以外，写作与核对都使用 `llmgw/gpt-6.3-astra`。写作者与核对者是同一模型，可能漏掉同样的地方，因此核对者使用新会话，Agent 抽查每一组，并亲自看完不保留、放宽或改变意思的条目。

### 风险

- **归并时丢失或改变承诺。** 搬动与改写同时发生，不能靠逐字比对证明没有遗漏。由逐条编号、另一会话核对、Agent 抽查和用户逐条查看共同防范。
- **替换前校验一直不通过。** 记录中已确认的结构与当前模型不同，`xirang check semantic-model-restructure` 在替换前会报约 200 条 `RECORD_STRUCTURE_MISMATCH`，这是预期结果，出现其他错误才是问题。替换后应全部消失。
- **审查看错版本。** 替换前 `xirang expected` 呈现的仍是旧模型。委派审查时写明目标模型在 `.xirang/candidate/`。
- **期间的模型改动丢失。** 整体替换不检查当前模型是否变过，合并时 Git 也可能把别处的改动并入历史快照而不报冲突。期间其他工作不改模型，替换前和合并前都比对主分支的 `.xirang/model/` 自分支起点以来是否变过。
- **替换后需要退回。** 替换在分支上进行，旧模型保留在 Git 与 `.xirang/history/builds/`。

## Acceptance Criteria

- **按产品概念组织模型**：替换后 `xirang check semantic-model-restructure` 与 `xirang arch check` 通过，64 个 Element 的上下级与 Kind、28 条 Relationship 和剩余的 Kind 与记录一致。默认总览的第一层为上述七项。分解方法与 `decomposition-method-wording` 逐字一致。
- **一件事只在一处讲清楚**：8,902 条来源内容都有去处或不保留的理由，分给多个 Element 的 Section 每条至少有一处接收，由脚本核对没有漏号。核对者确认意思没有未经说明的改变，也没有来源不明的新规则。按第 3 步应由用户查看的内容和新 Element 的 Definition，用户都已看过并确认。
- **模型只写息壤应该是什么**：「移出、删去与更正的内容」逐项完成，移出的内容能在所列文档中找到。通读新模型，不再有只讲代码结构、测试写法或只为否定已退役用法而写的内容。
- **原则和共同规则在用到的地方能读到**：默认总览显示 `context-design-principles` 的 Definition，路径规则与上文逐字一致。这些规则不再做行为实验。
- **一个概念只用一个名称**：新模型、`docs/glossary.md`、`AGENTS.md`、`README.md`、现行文档和提示词中没有指向旧标识的链接，也没有已撤去的名称。`xirang status --json` 返回 `schema`，不再返回 `workflow`。生成的 Agent 工作台与已确认的提示词措辞逐字一致。
- **整体**：输入派生 FQN 时按未知标识报错。项目内路径含反斜杠分隔符的输入经同一转换后输出正斜杠，可在任意平台上核对。其他命令行为不变，构建、代码检查和测试通过。`docs/cli.md` 覆盖全部命令。独立审查中确认存在的问题都已解决。
