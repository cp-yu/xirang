---
change: simplify-model-and-rework-retrieval
entity: decision-record
semanticModelFingerprint: a5bdfd87aa03c99b4b6ccb054991f03202df400a1b11cde7767b183a5df6014e
baseCommit: ff282c954893c4708dabd15053e310106b169f6e
---
schemaVersion: 5
context: change
entries:
  - identity: separate-queries
    nature: normative
    decision: accepted
    content: |
      本次先让 Relationship 实例和 Relationship Kind 声明都能单独查询，再移除 `xirang arch outline` 的 `--relationships` 和 `--metamodel`。此后需要组合时由调用方处理。总览不另加 `--kinds`。取消 Element Kind 后，也不再需要通过 `xirang arch query` 取得它。
      不把 `relationships` 和 `metamodel` 占作保留的位置参数，它们也是合法的 Element 标识。
  - identity: query-scope
    nature: normative
    decision: accepted
    content: |
      Relationship 可查全部、按直接参与的 Element（起点或终点）查，或按 Relationship Kind 查。按 Element 查时支持 `--direction in|out|both`，默认 `both`。保留真实方向，同时指定两个端点、排除某些关系等复杂筛选交给 Agent。区别于 `xirang arch impact` 的关系子图，按 Element 查时不包含仅在邻居之间的关系。
      一次取得全部 Relationship Kind 的声明、仍适用的约束与正文，按需筛选交给 Agent。以此替代原定的 Metamodel 查询。
      两项查询默认读 current Semantic Model，指定 `--change <name>` 时读该活动 Change 的有效 Expected Semantic Model，包括未改动的内容。标明来源，失败不回退。
  - identity: reason-for-split
    nature: informative
    decision: accepted
    content: |
      当前的两个选项即使只看一个分支也会附带整个模型的数据。以本项目的 `apply` 为例，只显示起点并同时选择两项时，附带了全部 32 条 Relationship 和 9 个 Kind。`apply` 直接参与 9 条 Relationship，`xirang arch impact apply --depth 1 --paths` 给出的 13 条还包含 4 条只在邻居之间的关系。
  - identity: query-entry
    nature: normative
    decision: accepted
    content: |-
      七项检索各有独立的「动词-名词」子命令，不把查询对象作为 `query` 的互斥模式或保留位置参数。以下为用户确认的子命令名，所属命令组见 model-command-group：

      - `show-outline` 浏览全局或指定分支的层级。
      - `get-elements` 按一个或多个 Element 的 identity 读取完整内容，替代 `xirang arch query`。
      - `search-elements` 按关键词或标签检索 Element。
      - `list-relationships` 查询直接的 Relationship 实例。
      - `list-references` 查询直接的正文引用。
      - `list-relationship-kinds` 独立查阅全部 Relationship Kind 声明。
      - `show-neighborhood` 查询图邻域。

      七项检索都支持 `--change <name>` 和 `--json`。例如 `xirang model get-elements relationships metamodel` 按两个合法的 Element 标识读取。此决定替换之前选定的 `outline`、`get`、`search`、`rels`、`refs`、`kinds`、`graph` 七个短名，不保留短名别名，不再为模型检索放宽子命令用动词的约定。
  - identity: retrieval-design-scope
    nature: normative
    decision: accepted
    content: |
      本次 Explore 从 Agent 需要怎样取得 Semantic Model 的知识出发，重新梳理整个检索体系的职责划分、参数设计与返回内容，再设计命令的命名与组织方式。不局限于为 Relationship 和 Metamodel 选两个命令名，也不预设每条现有检索命令都应保留。
  - identity: model-reading-and-comparison
    nature: normative
    decision: accepted
    content: |
      「读取模型」和「了解模型的变化」是两项独立的能力。读取模型时，将查询能力与模型来源解耦。对 current Semantic Model 和 Expected Semantic Model 提供完全一致的检索能力。默认读 current Semantic Model，指定 `--change <name>` 时读该活动 Change 的有效 Expected Semantic Model。换模型只换来源，同一问题的问法和结果含义不变。
      读取一份模型回答项目应该是什么样的。未改动的内容与改动过的内容地位相同，已经移除的对象在 Expected Semantic Model 中不存在。不需要为了读取 Expected Semantic Model 使用查看变化的能力。
      了解模型的变化回答一次演进相对 current Semantic Model 改变了什么，包括移除的对象。校验、删除规划等专门操作按各自的目的设计，不强行套用模型检索的规则。
      例如，current Semantic Model 中 `git-extension` 以 `extends` 分别指向 `apply` 和 `archive`。Change 移除了前一条 Relationship。读取 Expected Semantic Model 时只能看到指向 `archive` 的这一条，查看变化时能看到指向 `apply` 的那条被移除。
  - identity: basic-reading-needs
    nature: normative
    decision: accepted
    content: |
      用户认可以下六类问题覆盖 Agent 读取一份 Semantic Model 时的基本需求，不等于要设计六条命令：
      - 浏览层级：项目由什么组成？某个概念是如何逐层细化的？
      - 检索内容：不知道具体的 Element 时，哪些地方可能规定了这件事？
      - 阅读 Element：这个概念是什么？它承担什么职责？有哪些具体规定？
      - 查询 Relationship：哪些 Element 以什么方式相互关联？
      - 查询正文引用：哪些地方引用了这个 Element 的语义？
      - 查阅 Relationship Kind：项目定义了哪些关系，它们分别意味着什么？
  - identity: element-kind-usefulness
    nature: informative
    decision: accepted
    content: |-
      用户认为 Relationship Kind 仍有作用，怀疑 Element Kind 的作用已几乎消失。对息壤自身的日常阅读，分类提供的额外信息有限；这不足以证明框架应移除 Element Kind。
      在 ff282c954 的 current Semantic Model 中，41 个 `element`、23 个 `capability`、1 个 `project` 全部已有 Contract，未声明父子 Kind 或 Relationship 端点 Kind 限制。通用的 Element Contract 已规定本层承诺完整、按机制组织及说明例外。图形呈现和按 Kind 选择 Contract 格式的用途已经退役。
      现有模型把 Contract 是否必需和 Project Root 的约束放在 Element Kind 上。即使都已有 Contract，清空 `arch-query` 的全部 Section 会因 `capability` 要求 Contract 而失败，清空 `example` 时 `element` 允许不写 Contract。框架还允许项目通过 Kind 声明实例共享的语义和父子、端点限制。
      用户在确认所有 Element 都必须有自己的 Contract 后，裁决取消 Element Kind 和基于分类的硬性约束（见 remove-element-kind）。
  - identity: metamodel-discussion-scope
    nature: normative
    decision: accepted
    content: 先重新审视 Element Kind 和独立的 Metamodel 存在的必要性，再继续设计模型检索体系。这是对讨论范围的确认，不代表已决定修改模型或取消原定查询。
  - identity: simplify-metamodel
    nature: normative
    decision: accepted
    content: |-
      取消 Metamodel 作为独立的模型组成部分。完整的 Semantic Model 按 Element 和 Relationship 两个分区组织，不另设 `metamodel` 分区。每个 Relationship Kind 用一份文件共同维护声明和全部实例。

      - 一个文件声明一个 Relationship Kind。以文件内容中声明的 `identity` 为准，不从文件名推断。
      - 每个实例只写 `source` 和 `target`，不重复声明 `kind`。每条 Relationship 在语义上仍由 `source`、`kind`、`target` 共同确定，保留方向。
      - 允许只有声明、尚无实例，删除最后一个实例也不会自动删除声明。
      - 不再允许同一个文件混合多种 Relationship Kind 或同一种 Kind 的实例分散在多个文件。

      需要独立取得具体关系实例和项目定义的 Relationship Kind 及其含义。具体检索入口另定。
  - identity: contract-for-every-element
    nature: normative
    decision: accepted
    content: 每个 Element 都必须具有自己的 Contract。这既是建模原则，也是模型有效性要求。所有 Element，包括 Project Root，都必须有完整的 Definition 和自己的 Contract，Contract 至少包含一个具有实际规范内容的 Section，不再允许仅有 Declaration 的 Element。不能只为组织其他 Element 或方便引用而创建没有独立规范内容的 Element，也不为通过校验编造 Contract 或复述 Definition。
  - identity: project-root-composition
    nature: normative
    decision: accepted
    content: |-
      每个 Element 都应当在自身的抽象层级上完整表达其语义。对于由多个部分共同构成的事物，应当说明其主要构成、各部分的职责以及它们如何协作，使读者无需展开下级 Element，就能够理解这个事物在当前抽象层级上是如何成立和运作的。

      下级 Element 负责进一步精化，而不是补齐上级缺失的整体认识。

      不要求固定的 Section 标题，也不要求逐个介绍子级。简单概念没有内部构成，就没有必要强行拆分。Project Root 是表达整个项目的最高层 Element，适用同一规则。Definition 主要说明项目是什么，Contract 说明项目的主要构成、职责与协作，以及项目整体遵循的原则和约束。用户提出：「project.root有项目的定义，实际上也需要有项目大概的构成。」
  - identity: composition-and-hierarchy
    nature: informative
    decision: accepted
    content: |-
      用户说明：「项目的构成不等于Element层级， change这里的构成确实不是。 当时我这样处理，确实是想不到怎么弄，后面想清楚了一些， element层级本来觉得需要mece，所以有维度，现在换成构成+演进等内容实际上才会是完整的表达。 多使用一个维度表达没有问题，但是在change这里没有必要。」
      一个 Change 由 Change Plan 和 Semantic Delta 构成，理解它还要涉及 Change Lifecycle 等内容。不能把全部直接子级都当作组成部分。
  - identity: dimensions-as-thinking-method
    nature: normative
    decision: accepted
    content: |-
      用户确认：「维度是一个思考方法，但是不应该被限制。」取消「同级 Element 必须按同一个维度划分」的框架约束。Agent 可以从构成、行为、演进、协作等多个角度进行分解和检查完整性，不必把思考过程映射为最终的层级结构，也不要求同级 Element 互斥或穷尽父级的全部语义。

      形成层级时关注：
      1. 完整性：父级在自己的抽象层级上完整表达其语义。
      2. 精化：每个子级都进一步展开父级的某一方面。
      3. 独立价值：每个子级都有独立的概念边界、规范内容和被单独理解的价值。
      4. 协调性：不同子级之间的职责和语义协调，不产生不必要的重复与矛盾。

      只有当某个维度本身具有值得独立表达的语义时，才将其建为 Element。Change 的构成、演进、决策依据与协作不必分别建成一层 Element。Change Lifecycle 本身有阶段顺序、授权、往返等独立规则，所以它值得成为 Element，而不只是一个分组名称。
  - identity: remove-element-kind
    nature: normative
    decision: accepted
    content: |-
      彻底取消 Element Kind 这套机制，包括 Element Kind 声明、Element 的 `kind` 字段和按 Element Kind 声明的 Contract 策略。所有 Element 都必须有自己的 Contract。非空模型通过唯一的 `parent: null` 确定 Project Root，不另用 `root: true` 标记。
      取消按 Element Kind 对父子关系和 Relationship 端点的硬性约束，不再声明 `parents`、`children`、`sourceKinds`、`targetKinds`。项目仍需要的共享语义或限制归入相应 Element 的 Contract，按需通过正文引用复用，由 Agent 在建模和审查时判断。端点存在、Relationship 不重复、`precedes` 不能成环等与 Element 分类无关的校验保留。
      据此，先前关于从查询取得 Element Kind 的部分不再适用；Relationship Kind 的声明与读取仍有需要，是否保留独立的 Metamodel 另议。
  - identity: element-annotations
    nature: normative
    decision: accepted
    content: 用户提出：「我觉得可以提供tag 甚至再来一个备注字段。  不是当做替代品，而是一个常规的辅助手段。」Element 的标签和备注是常规的辅助信息，不是 Element Kind 的替代品，不决定 Contract、层级或 Relationship 端点资格。
  - identity: annotations-handling
    nature: normative
    decision: accepted
    content: |-
      标签和备注是 Semantic Model 中受框架维护、可以随 Change 演进的辅助信息，但不具有规范效力。作为 Element Declaration 的可选字段，`tags` 提供自由标签的集合，集合可以为空，辅助分类、检索和理解，无须预先声明，没有统一的标签字典；`note` 是允许多行的自由文本，可补充解释、阅读提示或其他有助于理解的信息。两者都可以省略，不决定 Element 的行为、职责、层级或 Relationship，不代替 Definition 或 Contract，不作为判断项目行为是否符合规范的依据。

      框架支持读取、修改和删除，重写文件时保留未改动的标签与备注。可以通过 Semantic Delta 演进，在 Expected Semantic Model 中查看；改动在差异摘要和差异比较中体现。例如，一个 Change 仅为某个 Element 增加一个标签，这是模型内容的变化，不是项目行为要求的变化。
  - identity: annotations-search
    nature: normative
    decision: accepted
    content: Element 的标签（`tags`）和备注（`note`）都参与默认关键词检索。
  - identity: cli-conventions
    nature: normative
    decision: accepted
    content: 用户要求：「注意cli的使用方法需要和业界习惯一致。」
  - identity: tag-filter
    nature: normative
    decision: accepted
    content: |-
      `--tag <标签>` 按完整标签值筛选 Element，允许单独使用或与关键词组合。不带关键词时只按标签筛选；与关键词同用时，在具有指定标签的 Element 中执行关键词检索。两种写法都筛选对象，不是限定关键词只搜索标签字段，也不是只返回标签字段。

      以 `--tag CLI` 为例，`[CLI]` 和 `[CLI, 查询]` 都匹配；`[CLI工具]` 不匹配；只有 `[查询]` 但 Definition 提到了 CLI 也不匹配。`xirang model search` 是讨论中的命令示意，本项确认的是筛选方式，不预定命令组名称。
  - identity: default-content-search
    nature: normative
    decision: accepted
    content: |-
      用户选择 B：Element 关键词检索默认覆盖完整内容，包括 identity、Definition、标签、备注、Section 标题和 Contract 正文。按命中字段排序。检索范围与返回内容分开：给出命中的 Element、命中字段、适用的 Section 位置和必要的命中片段，不附整份 Contract。需要完整内容时再读取相应的 Element。对 current Semantic Model 和 Expected Semantic Model 一致。

      用户说明：「常用词导致多内容这个是使用问题，同时agent也可以在使用的时候使用|二级检索。 我们只需要提供相对完整的基础检索能力即可。」
  - identity: search-matching-lines
    nature: normative
    decision: accepted
    content: |-
      以命中行为基本输出单位，便于管道二次检索。每一行都能独立定位到所属 Element、命中字段和适用的 Section。默认返回全部命中，不设默认条数限制；返回完整命中行，不因长度截断，不只取首次命中；同一行多次命中只返回一次。不附整份 Contract。支持 `--json` 以供程序处理，保留显式 `--limit`，由调用方控制范围。

      例如，`arch-outline` 的 `Key Examples` 中有两行分别提到了 `--all`，只有第二行同时提到 `--relationships`。查询 `--all` 后通过管道筛选 `--relationships` 时，不能因只取首次命中而漏掉第二行。
  - identity: search-limit-unit
    nature: normative
    decision: accepted
    content: Agent 根据逐行输出和便于管道处理的决定推导，告知后用户未提出异议：关键词检索的 `--limit` 按命中行数限制，不按 Element 数量限制。
  - identity: graph-retrieval
    nature: normative
    decision: accepted
    content: |-
      取消 `xirang arch impact` 将层级、Relationship 和正文引用捆绑返回的设计，各类基础查询可独立取得。CLI 负责确定性计算多跳邻居及最短跳数，提供指定范围内的完整子图，保留真实方向。由 Agent 判断链路的语义和实际影响，不从相连直接推定必须修改或验证。

      用户补充：「图分析可以包含 relatinship和 引用。」图分析的范围包括 Relationship 和正文引用，不限于 Relationship。
  - identity: graph-edge-selection
    nature: normative
    decision: accepted
    content: |-
      图分析独立于基础查询，支持三种范围：只沿 Relationship、只沿正文引用、混合遍历。仅在调用方显式选择混合时，允许同一条路径交替经过 Relationship 和正文引用，而非分别遍历再合并两组结果。三种范围都能查询多跳邻居及其最短距离和完整子图。层级不参与图遍历。

      每一步都标明连接依据和真实方向。Relationship 由 source 指向 target，保留 Relationship Kind；正文引用由引用方指向被引用方，保留引用所在的 Definition 或 Section。正文引用不因此成为 Relationship。

      例如，从 `apply` 经 `consumes` 到 `semantic-delta`，再由其「操作类型与写出的内容」Section 中的正文引用到 `element-declaration`。在本项目当前模型中，单独沿任一种联系都无法从 `apply` 在两跳内到达 `element-declaration`，混合遍历可以。
  - identity: graph-traversal-direction
    nature: normative
    decision: accepted
    content: |-
      默认仅沿 Relationship 双向遍历，延续 `xirang arch impact` 的图遍历语义。用 `--edges relationships|references|both` 选择只沿 Relationship、只沿正文引用或混合遍历，默认 `relationships`。三种范围都用 `--traversal-direction in|out|both` 选择遍历方向，默认 `both`：`out` 每一步只沿声明方向，`in` 每一步只逆声明方向，`both` 每一步均可沿两个方向。方向限制参与可达范围和最短距离计算，不是对所得结果的事后筛选。它限制哪些 Element 进入邻域，不按遍历方向删去范围内已有的连接。无论如何遍历，都保留实际的 Relationship 和正文引用方向。不提供逐跳指定方向、不同 Relationship Kind 使用不同遍历方向等复杂组合。

      例如，`arch-query` 和 `arch-plan-remove` 都引用 `results-and-diagnostics`。从 `arch-query` 出发，沿前一个引用到 `results-and-diagnostics`，再逆后一个引用到 `arch-plan-remove`，这条路径需要 `both`。双向遍历不等同于分别进行出向与入向遍历再合并所得结果。
  - identity: graph-relationship-kind-selection
    nature: normative
    decision: accepted
    content: |-
      图分析通过可重复的 `--relationship-kind <identity>` 在遍历前限定允许的 Relationship Kind。不指定时允许全部 Relationship Kind；指定多个时，每一步的 Relationship 可以是其中任意一种，无须全部出现，也不规定顺序。限制同时作用于可达范围、完整子图和最短距离计算，不是计算后再过滤结果。混合遍历时仅限制 Relationship，正文引用仍可参与；仅遍历正文引用时不接受 `--relationship-kind`。不提供按 Kind 排除或按顺序匹配等复杂条件。

      例如，只沿 Relationship 双向遍历时，`review` 经 `precedes` 一跳到 `optimization`；限定 `--relationship-kind consumes` 后，经两者共同使用的 `agent-exchange` 两跳到达。`--relationship-kind produces --relationship-kind consumes` 允许从 `review` 经 `consumes` 到 `agent-exchange`，再逆 `produces` 到 `workspace`，单独指定其中任一种都走不通这条路径。
  - identity: graph-neighborhood-and-paths
    nature: normative
    decision: accepted
    content: |-
      用户重新审视实际使用场景后确认：图分析只提供邻域查询。从起点按跳数、遍历范围、方向和 Relationship Kind 限制取得可达的 Element、各自的最短距离及范围内的完整子图。不提供起点到全部邻居的路径，也不提供指定起点到终点的路径、最短路径集合及其子图或其他专门的路径算法。需要进一步分析链路时，Agent 可处理返回的子图。

      此决定取代此前保留两点之间路径查询的选择。此前用户比较两种路径查询时说：「感觉B就足够了， A提供的信息没有啥增量。」其中 A 是到全部邻居各自的路径，B 是指定两端查路径。
  - identity: graph-neighborhood-depth
    nature: normative
    decision: accepted
    content: |-
      邻域查询支持一个或多个起点，统一用 `--max-hops` 指定最大遍历跳数，默认 1。多个起点共同展开，邻居的距离取从任一起点按选定遍历规则到达它的最短跳数。直接返回范围内的完整子图，包括邻居之间的连接，不只返回遍历过程中经过的连接；不截断结果，不另设开关展开子图。`--max-hops 0` 不发现新邻居，只取得指定 Element 之间符合所选范围的连接。

      例如，以 `explore`、`propose`、`apply` 和 `archive` 为起点，默认只查 Relationship，指定 `--max-hops 0` 能取得这四个阶段之间已有的 Relationship，不引入其他 Element。以 `apply` 为起点指定 `--max-hops 2`，取得两跳邻域及完整子图。
  - identity: direct-element-references
    nature: normative
    decision: accepted
    content: |-
      正文引用可以独立查询全部，也可查指定 Element 直接参与的引用。用户确认：「yes。  可以区分正文的正向反向。」区分正向引用（它引用了哪些 Element）与反向引用（哪些 Element 引用了它）。不跟踪间接引用，不附正文，不加入仅在邻居之间的引用。

      每项保留引用方、被引用方和引用所在的 Definition 或具体 Section。同一引用方在同一位置对同一目标重复引用只列一次；不同位置分别列出。例如，在本项目当前模型中，`git-extension` 在「选择隔离方式」和「将本次工作转入独立工作树」两个 Section 中都引用了 `apply`，应分别列出这两处。
  - identity: direct-query-directions
    nature: normative
    decision: accepted
    content: |-
      直接查询 Relationship 和正文引用时，统一以 `--element <identity>` 指定的 Element 为基准，支持 `--direction in|out|both`，默认 `both`。`out` 是该 Element 作为来源的 Relationship 或它发出的正文引用；`in` 是该 Element 作为目标的 Relationship 或指向它的正文引用；`both` 取两者。方向选择不改变真实方向，不引入仅在邻居之间的连接。不指定 Element 时没有方向选择的基准。此前将直接 Relationship 的入向、出向筛选交给 Agent 的决定已据此调整。

      以本项目的 `apply` 为例，直接 Relationship 的出向、入向和双向结果分别为 5、4 和 9 条；正文引用位置分别为 24、28 和 52 处。
  - identity: outline-ancestor-chain
    nature: normative
    decision: accepted
    content: |-
      分支总览始终提供从 Project Root 到查询起点的完整层级位置，按从根到起点的顺序仅列 identity，取代只显示起点父级的方式。`--depth` 和 `--all-descendants` 只控制从起点向下展开的范围。祖先不计入分支的 Element 数量，不附祖先的 Definition 或 Contract。保留以 Project Root 为实际起点时直接提供完整根 Contract 的规则。无需为祖先查询增加命令或选项。

      例如，查看 `reviewer` 时显示 `project.root > change > change-lifecycle > apply > review > reviewer`。查看 `apply` 时显示 `project.root > change > change-lifecycle > apply`，按选择的深度从 `apply` 向下展开。
  - identity: model-command-group
    nature: normative
    decision: accepted
    content: |-
      将整个 `xirang arch` 命令组替换为 `xirang model`，不保留 `arch` 兼容入口。除重构后的检索能力外，模型校验和删除规划也迁入该组，分别为 `xirang model check` 和 `xirang model plan-remove`。分组反映操作对象，不把这些专门操作改成普通的单模型检索。

      用户提出：「然后依然使用xirang arch这个子命令吗？我觉得不合适吧。」`arch` 源自早期的架构模型，不能准确概括表达完整项目意图的 Semantic Model。`model` 与其他对象命令组及 `.xirang/model/` 对应。
  - identity: read-complete-elements
    nature: normative
    decision: accepted
    content: 按 identity 读取一个或多个 Element 采用方案 B。直接返回每个指定 Element 自身完整的 Element Declaration（包括已提供的 `tags`、`note`）和完整 Contract，不附其他 Element 的内容。不再要求 `--contract`，不提供仅返回 Declaration 的专门选项。Agent 可对 `--json` 等结果按 Section、标题或其他内容二次筛选。用户说明：「这里我倾向是B，后续agent二级处理，同时我记得有对应的提示词告知agent可以二级过滤，by section by heading#### 所以是足够的。」现有指导实际覆盖的范围以核实结果为准。
  - identity: agent-facing-cli-naming-priority
    nature: normative
    decision: accepted
    content: 息壤 CLI 的主要调用者是 Agent。命名优先让 Agent 准确判断何时调用、减少额外提示和执行错误，可以为此增加命令长度，不以命令本身的 token 最少为目标。用户说明：「xirang cli相关的内容大部分会是agent调用的， 这里增加一些指令长度，没有问题， 后面提示词少写，agent执行少出错，远比这里的token精简收益高。」
  - identity: verb-object-retrieval-names
    nature: normative
    decision: accepted
    content: 用户提出：「稍等，用 动词 + 名词 结构，帮助模型准确判断何时调用。 我看到了这个建议，我觉得非常的不错。 这样我们对应的提示词可以少很多内容。」用户确认用「动词-名词」作为模型检索子命令的统一形式，按 query-entry 中的新名称替换短名，不改变已确定的检索职责和行为。
  - identity: cli-help-and-guidance
    nature: normative
    decision: accepted
    content: 命令名称负责表达操作及其对象，CLI 帮助负责表达参数、结果与使用约束，Agent 提示词只补充无法从前两者直接判断的工作要求和决策依据。
  - identity: model-group-and-parameter-clarity
    nature: normative
    decision: accepted
    content: |-
      用户裁决：「好像差不多， 保持model即可，这个也不会有什么理解偏差。   参数可以修改。」命令组保留 `xirang model`，不改为 `xirang semantic-model`。

      - `show-outline` 的起点、`get-elements` 的一个或多个 Element 标识、`search-elements` 的关键词和 `show-neighborhood` 的一个或多个起点使用位置参数。层级保留 `--depth`，将展开当前分支全部后代的 `--all` 改为 `--all-descendants`。
      - `list-relationships` 和 `list-references` 按参与的 Element 筛选时用 `--element <identity>`，用 `--direction in|out|both` 选择方向。`list-relationships` 按 Relationship Kind 筛选时用 `--relationship-kind <identity>`。
      - `show-neighborhood` 的最大遍历跳数用 `--max-hops`，连接类别用 `--edges relationships|references|both`，Relationship Kind 用可重复的 `--relationship-kind`，遍历方向用 `--traversal-direction in|out|both`。例如，`xirang model list-relationships --element apply --direction out` 返回 5 条出向 Relationship；`xirang model show-neighborhood apply --traversal-direction out` 展开一跳找到 5 个邻居，完整子图有 9 条 Relationship，包括 `semantic-delta` 以 `constrains` 指向 `apply`。
      - 保留适用的 `--change <name>`、`--json`、`--format`、`--tag` 和 `--limit`。
  - identity: model-comparison-only-changes
    nature: normative
    decision: accepted
    content: |-
      用户确认：「差异比较可以只提供实际变化， 预期内容通过另外一个方法提供， 可以拆分。」模型差异比较只表达活动 Change 的 Expected Semantic Model 相对 current Semantic Model 实际发生的变化，不兼作完整预期内容读取。支持查看差异摘要和计数，查看全部或指定对象的具体差异；展示新增内容、被移除的内容、修改前后的内容及层级变化，不附未改动的 Section 正文。指定的对象存在但无变化时，明确说明没有变化，不返回其完整内容。

      例如，`semantic-delta` 只有 Definition 变化时，查看差异不返回其 9 个未改动 Section 的正文。需要完整预期内容时，使用 `xirang model get-elements semantic-delta --change my-change`。未改动的 `arch-query` 也可通过单模型检索取得完整预期内容。
  - identity: export-model-snapshot
    nature: normative
    decision: accepted
    content: |-
      用户确认保留完整模型导出，独立为 `xirang model export-snapshot <directory>`。默认导出 current Semantic Model；指定 `--change <name>` 时导出该活动 Change 的有效 Expected Semantic Model，失败不回退。两种来源采用同一套导出规则。快照用于让外部工具取得一份完整模型，不是模型检索的必经步骤。

      - 按 `elements/` 和 `relationships/` 两个分区写出所选模型当时的全部内容，包括未改动的对象和 Section。导出 Expected Semantic Model 时不混入已移除的对象或改动前的旧文。快照不是对原始文件的逐字备份，不随模型后续变化更新。
      - 保留原有导出保护。目录的实际位置须在项目外，目录须不存在或为空。不覆盖已有内容，模型无效时不写入，写入中途失败时只清理本次创建的内容。

      例如，`xirang model export-snapshot /tmp/current-model` 导出当前内容，`xirang model export-snapshot /tmp/expected-model --change my-change` 导出预期内容。
  - identity: export-snapshot-result
    nature: normative
    decision: accepted
    content: Agent 根据既有的导出结果和模型来源标明规则推导，告知后用户未提出异议：`xirang model export-snapshot` 支持 `--json`，成功时返回模型来源及导出目录的绝对路径。
  - identity: model-diff-entry
    nature: normative
    decision: accepted
    content: |-
      用户选择方案 C：由 `xirang model show-diff --change <name>` 提供模型差异比较。`--change <name>` 必填，比较 current Semantic Model 与该活动 Change 的 Expected Semantic Model，表示后者相对于前者的实际改动。只读，不持久化差异报告。彻底取消 `xirang expected`，不保留兼容入口，也不另设 `xirang diff` 或 `xirang show <change> --diff`。原先 `xirang expected` 提供的完整预期内容由模型检索配合 `--change` 取得，完整文件快照由 `xirang model export-snapshot` 提供。

      `xirang show <change>` 仍提供 Change 概况、差异摘要和 `proposal.md` 原文。编辑器接口仍提供改动前后的完整内容，不改成仅列实际变化。`xirang check <change>` 负责校验。
  - identity: model-diff-scope-and-summary
    nature: normative
    decision: accepted
    content: |-
      用户选择 B：`xirang model show-diff --change <name> [identities...] [--summary] [--json]` 默认展示具体差异，`--summary` 只展示差异摘要及计数。对象范围与详细程度彼此独立，可以组合。不给 identity 时面向全部实际改动，不额外提供 `--all`；给出一个或多个 identity 时仅查看所选对象。

      差异摘要包括所选范围内新增、修改、移除的对象及计数，改动的声明字段名、改动的 Section 标题及操作类型、父级变化及其计数和 Relationship 的完整有向三元组。不含 Definition、Section 或 Relationship Kind 正文。

      例如，`xirang model show-diff --change demo` 展示全部实际差异，加 `--summary` 只看全部改动的差异摘要和计数。`xirang model show-diff --change demo apply propose` 只看这两个对象的具体差异；`xirang model show-diff --change demo apply --summary` 只看 `apply` 的差异摘要及计数。
  - identity: model-diff-object-selection
    nature: normative
    decision: accepted
    content: |-
      Agent 根据只比较所选对象和既有按标识读取规则推导，告知后用户未提出异议：`xirang model show-diff` 从 current Semantic Model 和 Expected Semantic Model 的对象并集中按 identity 选择 Element 或 Relationship Kind，已移除的对象也可查。跨类别同名时用 `element:review`、`relationship-kind:review` 等限定类别消歧。对象不存在与对象存在但未改变是两种不同的结果。

      仅比较指定对象本身，不隐式附带子级或其直接参与的 Relationship。Relationship 实例的变化以完整有向三元组列入整体差异摘要和差异。例如，移除 `git-extension` 以 `extends` 指向 `apply` 的 Relationship，不等于修改 `apply` 本身或 `extends` 的声明。
  - identity: model-diff-context
    nature: normative
    decision: accepted
    content: |-
      用户选择 B。`xirang model show-diff` 的文本差异改为 Git 式局部上下文。已有 Section 或多行字段被修改时展示变化行及其前后各 3 行，重叠的上下文合并展示，取代原本展示整个被修改 Section 或字段的规则。新增或移除的 Section 展示完整内容。始终标明所属对象、字段或 Section 标题，不忽略空白变化。

      `--json` 仍提供发生变化的字段和 Section 的完整修改前后原文，不包含未改动的字段和 Section。暂不增加类似 Git `-U<n>` 的上下文行数控制参数。需要更多上下文时可直接读取相关 Element。
  - identity: relationship-kind-definition
    nature: normative
    decision: accepted
    content: |-
      每个 Relationship Kind 都必须有非空的 `definition`，即使它暂时没有任何实例。用户说明：「definition非空是一个简单的条件，如果连这个都不填写，说明不是必要的relationship」。

      `definition` 承担原来 Relationship Kind 正文的职责，表达这种关系的含义、`source` 与 `target` 分别扮演的角色，以及适用于全部该类 Relationship 的共同约束（如有）。简单的关系用一句话说清楚即可。不另设 Contract、Section 或独立的约束字段。CLI 校验 `definition` 存在且非空，语义质量由 Agent 在建模和审查时判断。

      例如，`explore` 以 `invokes` 指向 `experimenter`，不能仅凭名称判断每次都必须调用。应由关系定义讲清共同含义，由相关 Element 的 Contract 说明具体调用条件和要求。
  - identity: relationship-delta-units
    nature: normative
    decision: accepted
    content: |-
      Relationship 的 Semantic Delta 沿用每个 Relationship Kind 一份文件的组织方式。文件负责组织，`operation` 负责表达实际修改的对象，只写需要改变的内容。以顶层 `identity` 定位 Relationship Kind，顶层 `operation` 作用于其声明；`relationships` 列表中每项的 `operation` 作用于该条 Relationship，列表项只需以 `source` 和 `target` 指明在该 Kind 下的实例。声明和实例是独立的语义对象。

      - 只增删实例时，顶层写 `identity` 和 `relationships`，不写顶层 `operation` 或 `definition`。例如移除 `git-extension` 以 `extends` 指向 `apply` 的 Relationship，在 `identity: extends` 下只为这一条实例写 `operation: REMOVED`。
      - 只修改关系定义时写 `identity`、`operation: MODIFIED` 和新的 `definition`，不抄写已有实例。声明和实例也可以在同一个文件中一起改变。
      - 新增 Relationship Kind 时，顶层写 `operation: ADDED` 与完整声明，包括非空的 `definition`。同时新增的每条实例各自写 `operation: ADDED`。Relationship 实例仍只支持 `ADDED` 和 `REMOVED`。
  - identity: explicit-relationship-kind-removal
    nature: normative
    decision: accepted
    content: |-
      用户选择 A：移除 Relationship Kind 时显式移除其全部实例。顶层声明 `operation: REMOVED`，每条仍存在的实例分别在 `relationships` 下写 `operation: REMOVED` 及其 `source`、`target`。不因删除声明而自动级联删除实例。合成的完整模型仍有引用已移除 Kind 的 Relationship 时，校验失败，不能交付。反过来，删除最后一个实例也不自动删除声明。

      例如，移除 `depends-on` 时，`order-service` 分别指向 `pricing-service` 和 `inventory-service` 的两条实例都要明确移除。如果其间另一个 Change 新增了未处理的实例，不能随本次交付把未经审阅的关系一起删除。
  - identity: element-annotation-evolution
    nature: normative
    decision: accepted
    content: |-
      用户认可方案 A 及其理由：「认可的。  你的理由也是我想的。」`tags` 是自由标签的无序集合，单个标签是非空字符串，不允许重复，不规定词汇范围。仅调整排列顺序不构成模型变化，增加、移除标签或删除标签字段构成模型变化。

      `tags` 和 `note` 均作为 Element Declaration 的普通可选字段随 Semantic Delta 演进。`operation: MODIFIED` 时省略字段保持不变，写出字段即整体修改为指定值，`null` 删除可选字段。不为单个标签提供增删语法。例如，原有 `tags: [CLI, 查询]`，改为 `[查询, CLI]` 不构成变化；新增标签时写 `tags: [CLI, 查询, 检索]`。同一声明可同时写 `note: null` 删除备注。
  - identity: tag-field-granularity
    nature: informative
    decision: accepted
    content: 用户认同：Relationship 有独立 identity，值得分别声明增删。标签只是 Element 的辅助属性，没有独立的模型身份，不需要为它增加一套逐项添加、移除、处理重复与冲突的规则。整体修改的代价是多个 Change 各自修改同一字段时，较早写出的列表可能覆盖后来新增的标签。
  - identity: single-change-for-model-and-retrieval
    nature: normative
    decision: accepted
    content: |-
      用户裁决：「这应该是一个change。」简化 Semantic Model 与重构 Semantic Model 检索体系作为同一个 Change 的两项改进目标，分步落实和验证，共同交付，不拆成两个独立 Change。新的检索体系直接面向简化后的模型，不为仅在两次交付之间存在的旧查询设计过渡用法。

      两项改进共同涉及模型结构、建模原则、Semantic Delta、模型读取与比较、导出，以及依赖这些规则的校验、归档、Candidate、Decision Record、编辑器集成和 Agent 工作指导。划分交付整体不等于授权进入后续阶段或直接修改受管制品。
  - identity: repository-model-format-bootstrap
    nature: normative
    decision: accepted
    content: |-
      用户提出：「自举的时候，会有会话记录，我不会创建新的会话完成apply，要不直接以新的内容完成，不要求旧格式，只要求最后完成是对应的样子？  否则现在大量的冲突点。」用户随后以「yes」确认直接面向最终状态的自举方案，替换此前的方案 A，明确授权本次 Change 在以下受阻范围内按本仓库 `AGENTS.md` 的自举例外直接读写受管制品。此授权不是进入后续阶段或执行归档的授权。

      1. Propose 直接用新格式编写本次 Semantic Delta，不另写旧格式版本。先由 Agent 核对旧 CLI 不能处理的部分。依赖新实现的读取和校验可以用其他手段履行或延后至新实现可用时补齐。
      2. Apply 实现新 CLI，直接将本仓库的 current Semantic Model 的记法、配置、已单独授权的活动示例、本次绑定的 Decision Record 和 Agent 工作台调整到新格式。允许中间状态暂时不可用，不要求每个提交都通过完整的息壤校验，不维护两套模型、临时兼容命令或旧版读取指导。
      3. Apply 期间对 current Semantic Model 的直接调整只为形成有效的新格式基准：移除模型源文件的 `entity`、Element 的 `kind` 和已退役的分类机制，合并 Relationship Kind 的声明与实例，按已确定的含义补齐五种缺失的 `definition`，保留 `extends` 的含义，将仍适用的 Element Kind 共同规范迁入相应 Contract。不得借迁移擅自改变项目语义。将 `arch-query` 等替换为新的检索能力层级、修改建模原则、检索行为与提示词编写规范等项目语义变化仍通过本次 Semantic Delta 表达，不能提前应用。
      4. 新实现可用后补齐所有受阻的必要校验。在完成 Apply 前，新 CLI、模型、Semantic Delta、配置、示例和 Agent 工作台须相互一致；新 CLI 能正常取得完整 Expected Semantic Model、检查 Change、比较差异。独立审查使用最终版本的工具和指导，不依赖主会话记录。
      5. 另经用户授权后，由新 CLI 正常归档，交付时应用 Semantic Delta。取消旧 CLI 归档和归档成功后再转换模型的安排。

      不向产品增加旧模型格式兼容或自动迁移，不重写历史，不处理其余既有 Decision Record。其他未受阻的约束保持不变。
  - identity: active-example-change-update
    nature: normative
    decision: accepted
    content: |-
      用户同意在本次 Change 内一并更新本仓库的活动示例 Change `test-change-derived-view`，同时适配它的 Change Plan 和 Semantic Delta。此为针对该示例的单独范围确认，不把它当作本次 Change，也不实施或交付示例本身。保持其活动状态和未完成进度。

      示例改为展示一个 Change 如何表达、检索和比较 Semantic Model 的变化，不再验证已删除的 Semantic Browser 或 Change-derived View。保留新增 Element、修改既有 Element 的 Definition、移除已有 Relationship 和伪代码形式的示例正文；移除新增 Element Kind 的内容；按新格式将新增 Relationship Kind 与实例合在一起，增加标签和备注示例。同步调整计划中的用途、对象与验证方式，令其与实际 Delta 一致，替换失效的命令。

      例如，`xirang model show-diff --change test-change-derived-view` 及其 `--summary` 可分别查看具体差异和差异摘要；`xirang model get-elements test-entity --change test-change-derived-view` 能读到新增 Element 的完整内容，`xirang model search-elements --tag 示例 --change test-change-derived-view` 能按示例标签找到它。
  - identity: model-outline-depth-config
    nature: normative
    decision: accepted
    content: |-
      用户同意将项目配置 `architecture.outline.definitionDepth` 改为 `model.outline.depth`。它控制 `xirang model show-outline` 从起点向下展开的层级深度，不是另行控制 Definition 的展示范围。配置行为和默认值不变：非负整数，默认值为 2，起点深度为 0；`--depth` 只覆盖本次调用，`--all-descendants` 展开全部后代且与 `--depth` 互斥。current Semantic Model 与 Expected Semantic Model 使用相同的配置。

      不兼容旧字段，不自动迁移已有项目的配置；旧字段按未知配置处理。本仓库的项目配置随本次 Change 一并调整，保留深度值。
  - identity: confirmed-annotation-fields
    nature: normative
    decision: accepted
    content: |-
      用户裁决「纳入。」将 `tags` 和 `note` 纳入 Decision Record 的 `structure.elements`，允许记录用户明确确认的具体字段值，并在适用的 Change 和 Candidate 校验中自动核对。标签按无序集合比较，备注按具体文本比较。保留部分确认机制，未确认的字段不写入，也不构成结构约束。

      Decision Record 校验的是用户明确确认的模型内容是否得到落实，而不是这些内容是否具有规范效力。标签和备注仍是辅助信息，不参与判断项目行为是否符合规范。
  - identity: record-upgrade-on-use
    nature: normative
    decision: accepted
    content: 用户裁决：「已有的decision record不处理，使用的时候agent再单独处理即可。」本次 Change 不批量迁移、修复或重写已有的 Decision Record，也不在切换新 CLI 和新模型时顺带处理本仓库其余活动记录。留到实际需要使用某份旧记录时，由 Agent 针对该份单独处理。查到其他旧记录不构成处理它们的授权。本次 Change 自己的绑定记录在 Apply 自举期间适配第 6 版，保留全部决定、状态、已确认的有效结构、绑定和历史基准，随本次 Change 由新 CLI 正常归档。
  - identity: record-structure-matches-declarations
    nature: normative
    decision: accepted
    content: |-
      Agent 根据已确认的模型结构和部分确认规则推导，告知后用户未提出异议：Decision Record 的 `structure` 去掉 `elementKinds`、`elements[].kind` 和按 Element Kind 限定端点的字段，`relationshipKinds` 可以按已确认的具体内容记录 `definition`，`relationships` 仍按 `source`、`kind`、`target` 有向三元组独立记录。

      只有完整标签集合已确认，才在 `structure.elements` 中写出 `tags`。例如只要求给订单服务添加「交易」标签、其他标签尚未确定时，通过 `entries` 记录要求，不将一次增量要求当成已确认的整个字段值。
  - identity: record-v6-list-old-versions
    nature: normative
    decision: accepted
    content: |-
      用户裁决「虽然向后兼容了一点，但是这个可以的。」Decision Record 采用 `schemaVersion: 6`。只为 `xirang record list` 保留有限的旧版识别，不提供旧版正文的常规读写或自动迁移。

      新旧记录共存时，新版记录正常展示。对于能可靠识别为旧版本、文件头有效的记录，列出文件名、版本不支持的标记和可确定的绑定信息，不解释旧版决定内容，不猜测上下文或条目计数。例如 `old-design.md  unsupported version (5)  unbound` 和 `old-feature.md  unsupported version (5)  bound:my-feature`。仅存在旧版记录不使清单失败，不要求立即处理。不放宽文件头损坏、路径不安全等其他错误的处理。

      只有实际需要使用某份旧版记录时，才由 Agent 通过 `xirang record repair` 单独处理，保留决定、状态、有效的已确认结构、绑定和历史基准。无法可靠保留原意时保留原件，请用户裁决。列举成功不表示旧版记录的内容已可用或通过校验。
  - identity: record-list-version-evidence
    nature: informative
    decision: accepted
    content: 目前 Explore、Propose 和 Build 都通过 `xirang record list` 发现记录。使用隔离目录中的第 5 版和第 4 版历史样本实测：只有第 5 版时清单成功，加入第 4 版后整个清单失败，仍可按名读取第 5 版，或用 `xirang record repair` 取得第 4 版原件。绑定信息已有独立的文件头读取方式。这样只为列举保留有限识别，旧记录不会阻碍不相关工作。
  - identity: editor-writeback-annotations
    nature: normative
    decision: accepted
    content: |-
      用户选择 B：外部编辑器通过 `xirang delta writeback <change> --source <path>` 微调 Expected Semantic Model 时，可写回 Element 的 `tags` 和 `note`，与 `definition`、Contract Section 一样，由 CLI 将完整目标文件中的受支持编辑转换为 Semantic Delta。不扩大到 identity、parent、Relationship Kind 或 Relationship；不支持的修改仍忽略并明确告知调用方。

      只修改其他内容时，不丢失 Semantic Delta 已声明的标签和备注变化。`xirang show <change> --editor --json` 按新格式给出完整前后文件，包括合并后的 Relationship Kind 声明和实例。写回前重新校验完整 Change，失败时不修改原文件，不直接修改 current Semantic Model。沿用最后一次成功写入生效的规则。Semantic Model 只描述外部工具的读取与微调能力，不纳入 Neovim 的具体实现。
  - identity: editor-writeback-annotations-rationale
    nature: informative
    decision: accepted
    content: 标签和备注是审阅时适合直接微调的辅助内容，不决定模型结构。接口接收完整目标文件，不作并发版本检查，扩大可写字段意味着此前打开的编辑器也可能覆盖后来改过的标签或备注。
  - identity: complete-target-section-validation
    nature: normative
    decision: accepted
    content: |-
      用户选择 B：「可以用你说的。  毕竟这个出现的概率比较小。  其实本来我想使用增量校验的，  因为动态更新。」Change 校验按合成后的完整 Expected Semantic Model 检查每个 Element 的每个 Section 正文非空，取代只检查本次新增或修改的 Section 的范围。未改动的 Section 在结果中仍为空也不通过。每个 Element 仍必须有自己的 Contract 和至少一个 Section。

      不因基准中有空正文就禁止本次 Change 补齐或移除它；以完整目标判定该项，其他基准要求不放宽。只有空白或 HTML 注释仍算空。CLI 检查非空，是否具有实际规范价值由 Agent 和 Reviewer 判断。

      例如，某 Element 的「下单」有正文「订单金额必须大于零。」，「退款」只含 `<!-- 待补充 -->`。删除「下单」只剩空正文，或保留未修改的空「退款」，均不通过。补齐「退款」或只移除「退款」可以通过该项；删除全部 Section 却保留 Element 仍不通过。
  - identity: why-validate-all-target-sections
    nature: informative
    decision: accepted
    content: 用户原先考虑动态更新而倾向增量校验，认为历史空正文出现的概率较小，接受完整目标校验。旧的增量范围曾用于避免未改动的旧 Section 缺少规范关键词而阻塞 Change。取消关键词要求后，正文非空是完整模型的基本有效性条件。隔离样本验证了旧行为：删除唯一有正文的「下单」仍通过 Change 校验，只剩注释的「退款」却不满足完整模型校验。应避免 Change 校验通过、交付后无其他改动却因此校验失败。
  - identity: read-only-valid-model
    nature: normative
    decision: accepted
    content: |-
      用户认可 A。七项模型检索以所选 Semantic Model 有效为前提。current Semantic Model 或所选活动 Change 的 Expected Semantic Model 无效时，拒绝检索，报告错误，不给部分模型结果或回退到另一来源。缺少必需的 Contract 或 Section 正文为空也适用。取消旧 `xirang arch query` 在显式请求缺少必需 Contract 的 Element 时仍返回声明、仅附警告的例外。合法空模型与无效模型仍须区分。

      诊断 current Semantic Model 的问题用 `xirang model check`，根据诊断和源文件定位。读取的有效性条件不改变 Change 修复既有空正文时对合成结果而非修改前正文作该项判定的规则。
  - identity: update-and-validation-scope
    nature: normative
    decision: accepted
    content: Agent 根据动态维护与完整目标校验的决定推导，告知后用户未提出异议：模型增量维护，只修改本次演进需要改变的内容；根据改动及其影响范围判断需要重新审视的语义。确定性校验要求完整目标模型满足有效性规则，约束的是结果而非计算方式，不要求每次都从头计算，也不要求本次实现增量计算。
  - identity: reading-capability-organization
    nature: normative
    decision: accepted
    content: |-
      用户提出：「semantic-delta 这个感觉可以合并到 model-reading因为本质都是读，读导出。」经区分读取能力、Semantic Delta 与 Expected Semantic Model 本身后，用户确认调整后的结构。息壤自身把模型检索、差异比较、分析和快照导出统一归入 `model-reading`。按用户和 Agent 要取得的知识划分 Element，不为每条命令各设一个 Element，也不按 current Semantic Model 和 Expected Semantic Model 分设两套能力。检索单份模型和比较模型变化仍是不同的能力。

      `model-reading` 负责知识获取原则、来源选择、有效性要求、渐进式读取和充分性判断。用以下下级取代原有五个 `arch-*` Element，并调整依赖其语义的引用：
      - `model-outline`：层级浏览、祖先链、展开范围和根 Contract。
      - `element-retrieval`：按关键词或标签检索、按标识读取完整 Element。
      - `direct-connections`：直接查询 Relationship、Relationship Kind 和正文引用。
      - `model-neighborhood`：多跳遍历、范围限制、最短距离和完整子图。
      - `element-removal-plan`：Element 删除依赖和对照 Change 判断处理进度。
      - `model-diff`：查看实际差异、差异摘要和计数。
      - `model-snapshot`：从两种来源导出完整快照及其保护规则。
  - identity: delta-expected-and-reading-boundary
    nature: normative
    decision: accepted
    content: 保留 `semantic-delta` 和 `expected-semantic-model` 两个独立概念，不把它们本身合入 `model-reading`。`semantic-delta` 仍属 `change`，说明变化的表达方式、操作规则、合成与校验。`expected-semantic-model` 仍属 `semantic-delta`，说明完整预期模型的含义、确定条件、有效性以及与 current Semantic Model 和 Change Plan 的边界，不再承担读取、比较、导出命令的规范。`semantic-delta-application` 仍属 `archive`，负责交付时的写入与失败恢复。
  - identity: reading-organization-reason
    nature: informative
    decision: accepted
    content: 原 `expected-semantic-model` 的大部分内容描述旧 `xirang expected` 的用法。独立于命令，Expected Semantic Model 仍是实施、审查、核对绑定记录和交付的依据。调查时有 23 个 Element 在正文中引用它。把取得信息的规则集中在 `model-reading`，可以从同一分支找到两种来源的用法。
  - identity: model-structure-organization
    nature: normative
    decision: accepted
    content: |-
      用户确认方案 A：息壤自身的 `model-structure` 分支移除 `metamodel`，保留其他 Element 的层级。由 `relationships` 在不同的 Section 共同表达 Relationship Kind 和 Relationship 的规范，不另建 `relationship-kind` Element。两者仍是可独立查询和演进的语义对象。

      - `model-structure`：两个分区、标识、存储、比较及完整模型校验，包括 `xirang model check`。
      - `hierarchical-elements`：Project Root、父子关系、抽象与精化。
      - `element-declaration`：`identity`、`parent`、`definition`、`tags`、`note`。
      - `element-contract`：每个 Element 必须具有完整的规范内容。原 `capability` 对职责边界、处理机制、可观察结果及异常行为的要求，在 Element Contract 和模型写作的相应规则中保留，按适用的功能行为表达，不随分类一起删除。
      - `relationships`：关系词汇如何由项目声明、Relationship Kind 的含义和共同约束，实例的方向、端点与标识，声明与实例的组织，以及关系图的有效性。

      显式移除 `metamodel` 以 `constrains` 分别指向 `hierarchical-elements` 和 `relationships` 的两条 Relationship，不人为增补替代关系。按仍适用的语义调整或移除指向 `metamodel` 的正文引用。
  - identity: relationship-kind-organization-reason
    nature: informative
    decision: accepted
    content: Relationship Kind 定义一类 Relationship 的含义，现有 `relationships` 已同时涵盖两者。读者可以在一处理解怎样定义词汇、表达实例与判断关系是否有效；分别维护规则可用 Section，不因查询独立而要求各设一个 Element。对当时的 current Semantic Model 执行 `xirang arch plan-remove metamodel`，列出两条 Relationship 和七个 Element 中的十处引用位置。
  - identity: retired-model-notation
    nature: normative
    decision: accepted
    content: 用户裁决「报错。」对本次退役的模型记法明确报错，不作为普通未知字段或目录静默忽略。适用于 current Semantic Model、Candidate 和活动 Change 的 Semantic Delta。Element Declaration 仍带 `kind`、`metamodel/` 中仍有模型源文件、仍使用旧格式的 Relationship 文件时，诊断指出不支持的记法、实际位置和调整方向，不兼容解释，不自动迁移。空的 `metamodel/` 或仅有 `.gitkeep` 不因此报错。其他普通用户元数据沿用既有规则。已归档 Change 和历史模型不检查、不修改。此项不改变本次交付的自举安排。
  - identity: retired-partition-loss-example
    nature: informative
    decision: accepted
    content: 旧分区可能包含仍适用的 Relationship Kind 定义或修改。隔离实验用现有 CLI 在同一 Change 中修改一个 Element 的 Definition 和 `extends` 的定义。后者用已归档 `2026-12-28-terminology-precision` 中的实际声明修改。将它从 `metamodel/` 移到 CLI 不认识的目录后，校验仍通过且无警告，改动对象从两个降为一个。这模拟了直接将旧分区当作普通目录的遗漏风险，不是对新版的实测。
  - identity: case-insensitive-tag-values
    nature: normative
    decision: accepted
    content: |-
      用户裁决「不用区分， 这个影响不大。」标签值不区分大小写，普通关键词检索同样不区分大小写。`--tag` 仍按完整标签值筛选。标签去重、Semantic Delta、模型差异比较和 Decision Record 的核对使用相同的标签相等规则。

      例如，`tags: [CLI, 查询]` 同时匹配 `xirang model search-elements cli`、`xirang model search-elements --tag CLI` 和 `xirang model search-elements --tag cli`。`CLI` 和 `cli` 是同一个标签，不能在同一集合中重复声明，仅将 `CLI` 改为 `cli` 不构成模型变化。
  - identity: search-matching-defaults
    nature: normative
    decision: accepted
    content: |-
      Agent 根据既有字面检索、按标签筛选与逐行输出规则推导，告知后用户未提出异议：`xirang model search-elements` 的关键词按字面子串匹配，不引入正则表达式或语义检索。关键词与 `--tag` 至少提供一个。单独使用 `--tag` 时，每个符合条件的 Element 返回一行，包含 identity 和匹配的标签。`--limit` 接受正整数，全部命中排序后截取，保留总数、返回数和是否截断的信息。没有命中是正常结果，不报错。

      保留原有字段相对优先级，命中行排序为：identity 精确匹配、identity 部分匹配、Definition、Section 标题、`tags`、Contract 正文、`note`。
  - identity: model-basic-completion
    nature: normative
    decision: accepted
    content: |-
      用户同意 A：本次为 `xirang model` 提供基础 Shell 补全。四种受支持的 Shell 覆盖新的命令和选项，`--change` 的值可补全活动 Change 名称；未指定 Change 时按参数用途提供 current Semantic Model 的 Element 标识建议。已指定 Change 时不建议 Element 标识，不回退到当前模型的标识；`xirang model show-diff` 不补全比较对象标识。不为补全编译 Semantic Delta 或扩展到根据 Expected Semantic Model 动态建议。补全的限制不限制命令实际接受的合法输入。

      例如，`xirang model get-elements --change test-change-derived-view test-` 不提供 Element 标识建议；完整输入只存在于 Expected Semantic Model 中的 `test-entity` 仍能查询。
  - identity: model-basic-completion-reason
    nature: informative
    decision: accepted
    content: 当前模型已有按用途补全 Element 标识的承诺。实测生成的 Bash 脚本可以补全 `xirang arch im` 和 `xirang arch impact --de`，却不能为 `xirang arch impact app` 或 `xirang arch query app` 建议 `apply`。四种 Shell 的生成器均未处理已登记的 `element-id` 类型。补全主要服务于人工交互；没有充分依据要求为此在四种 Shell 中支持完整预期模型及前后模型联合目录。
  - identity: tag-spelling
    nature: normative
    decision: accepted
    content: Agent 根据标签匹配与保存相分离的规则推导，告知后用户未提出异议：标签值不区分大小写，但保存和展示时保留原有写法，不强制转换为小写。
  - identity: implementation-description-scope
    nature: normative
    decision: accepted
    content: |-
      用户同意本次涉及的 Element 中，保留产品对外的可观察行为、可靠性保证和必要的技术约束，不把可替换的实现方式写成长期约束。

      - 保留并更新 CLI 命令名、参数、返回内容、诊断、模型文件格式、字段和语义比较规则。保留检索结果的排序、去重及截断规则，以及图遍历范围、最短距离和完整子图的规定。
      - 随专门的路径查询取消，移除等长最短路径的字典序选择算法。内部索引结构、遍历算法、差异计算库等具体实现选择不纳入 Semantic Model，由 Change Plan 与代码说明。
      - 保留 Candidate 审阅摘要、写入保护及失败恢复等已经确认的可靠性要求。
  - identity: stateless-model-retrieval
    nature: normative
    decision: accepted
    content: |-
      用户确认改为由 `model-reading` 统一规定：

      每次检索都依据本次选定的模型、有效配置和参数独立取得结果，不依赖此前的检索或会话状态。输入不变时，结果及其顺序确定。检索不修改项目文件，不持久化缓存、索引、指纹、会话状态或报告。

      例如，`xirang model show-neighborhood` 可以在一次调用内建立临时邻接索引，完成查询后释放，不规定内部数据结构和遍历算法。快照导出按其自身明确的写入规则处理。
  - identity: stateless-model-retrieval-reason
    nature: informative
    decision: accepted
    content: 原总览与影响分析的无状态约束意在避免结果依赖调用历史和跨调用缓存失效管理的复杂度。保证对本次输入独立、确定且不留持久状态，即可保留该目的，不必限制单次调用内的计算方式。
  - identity: candidate-three-steps
    nature: normative
    decision: accepted
    content: |-
      用户同意将 Semantic Model Build 中编写 Candidate 的顺序简化为三步：
      1. 写全部 Element Declaration、Definition 和层级。
      2. 写全部 Element Contract。
      3. 将 Relationship Kind 和 Relationship 实例放在一起，作为最后一步完成。

      首次编写前解决影响模型的关键决策。每完成一步，Agent 检查相应内容。后续发现前一步存在缺陷时，修正并重新核对受影响的内容。中间状态不要求通过完整 Candidate 校验，完成后统一校验和独立审查。这个顺序约束编写，不限制思考过程，不规定 Element 层级本身的遍历顺序。
  - identity: candidate-three-steps-reason
    nature: informative
    decision: accepted
    content: 取消 Element Kind 后，写 Declaration 和 Contract 不再以前置声明分类约束为条件。先建立概念体系，再表达各自的规范，最后集中表达层级无法表达的协作、依赖与约束。例如，理解 Explore 和 Experimenter 各自的职责后，可以更准确地定义 `invokes` 的含义及二者的关系。
  - identity: outline-counts-and-direct-filters
    nature: normative
    decision: accepted
    content: |-
      Agent 根据已确认的总览与直接查询职责及同名选项的含义推导，告知后用户未提出异议：
      - `xirang model show-outline` 保留全局规模计数，不附带 Relationship、Relationship Kind 的具体内容或 Element 的标签和备注。
      - `xirang model list-relationships` 可组合 `--element` 与 `--relationship-kind`，后者与邻域查询一样可重复指定，匹配其中任意一种。直接查询 Relationship 或正文引用时，`--direction` 必须有 `--element` 作为方向基准。
      - 指定的 Element 或 Relationship Kind 不存在时报错；已声明但没有实例的 Relationship Kind 返回空的实例查询结果。
  - identity: element-reference-fields
    nature: normative
    decision: accepted
    content: Agent 根据既有的正文引用来源及辅助信息的定位推导，告知后用户未提出异议：Element 之间的正文引用仍从 Element 的 Definition 和 Section 正文中识别。`note` 不产生正文引用或删除依赖；Relationship Kind 的 `definition` 也不作为 Element 之间的正文引用来源。
  - identity: shared-model-reading-guidance
    nature: normative
    decision: accepted
    content: |-
      用户裁决「完全可以合并。」采用 B：取消独立的 `model/expected.md`，由 `model/context.md` 统一提供 current Semantic Model 和 Expected Semantic Model 的读取指导，取代先前按来源分两份指导的安排。通用指导说明模型来源、默认总览、检索能力、渐进式读取和充分性判断。具体参数、结果与使用限制由 CLI 帮助说明，不在提示词中重复完整命令手册。

      各阶段和角色继续在自身的判断点明确读取对象和范围。Propose 在现有依据不足时按需取得 Expected Semantic Model。Apply、Reviewer、Optimizer 在各自需要取得预期语义的位置明确从预期模型的默认总览开始，并保留各自对差异摘要及相关内容的读取要求。不要把读差异摘要变成所有角色的统一要求，也不强制一律读取两份总览。提示词的具体改法另行逐处讨论。
  - identity: shared-reading-guidance-reason
    nature: informative
    decision: accepted
    content: 以前两种模型使用不同的检索命令，独立的 `model/expected.md` 避免让所有阶段都加载特殊用法。统一检索后，两种来源共用相同的读取能力，差异比较和导出职责清晰。四个原使用者也都有通用读取指导的入口。之前的知识获取评价中，四次新建 Change 虽取得了预期对象正文，却都跳过了预期模型的默认总览。因此合并读取指导时仍要在相应工作位置提醒正确的总览来源，不能以已有的当前总览代替。
  - identity: xirang-relationship-kind-meanings
    nature: normative
    decision: accepted
    content: |-
      Agent 根据息壤自身现有 Relationship 实例与适用的 Contract 推导，告知后用户未提出异议。为本仓库保留的五种暂无正文的 Relationship Kind 补齐以下含义，不作为框架提供给其他项目的默认关系词汇，也不增加新的行为要求。原有 `extends` 定义保留。

      - `constrains`：source 对 target 的行为、结果或可作出的选择施加约束。
      - `consumes`：source 在履行职责时使用 target 提供的内容、能力或资源。
      - `produces`：source 在履行职责时产生、建立或更新 target。
      - `invokes`：source 在适用条件下调用 target 完成特定工作。
      - `precedes`：source 在规定的工作顺序中先于 target。

      `precedes` 表达规定的先后顺序，不表示每个阶段都是必经阶段，也不禁止工作过程中回到之前的阶段。`invokes` 同样不表示每次都必须调用。具体条件由相应的 Contract 规定。
  - identity: model-guidance-outline-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认第一处提示词修改，`guidance/references/model/context.md:9` 选择模型来源与读取默认总览，定稿如下：

      Reuse the default outline of the applicable model if it is complete and up to date in your context. Otherwise, run the corresponding command as a separate step and read the full output:

      - current Semantic Model: `xirang model show-outline`
      - Expected Semantic Model: `xirang model show-outline --change <name>`

      For the Expected Semantic Model, add `--change <name>` to every model query, including branch outlines.

      Use the Definitions to choose relevant branches, and expand them by adding their identity to the outline command.
  - identity: model-guidance-outline-reason
    nature: informative
    decision: accepted
    content: 并列默认总览的两条完整命令，让执行者按判断需要选用一份。每次检索独立选择来源，读过预期总览不表示后续检索会沿用该 Change。保留复用条件、单独运行、读完输出和按 Definition 下钻；缩进、隐藏后代计数及展开全部后代的参数由 CLI 输出或帮助说明。
  - identity: model-guidance-query-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认第二处提示词修改，`guidance/references/model/context.md:11–17` 不再按来源分组；总览外的六个检索子命令只列名称，不逐个解释用途。原 `model/expected.md` 中针对旧 `xirang expected` 输出结构的说明随旧命令取消。定稿如下：

      Both models support the same queries under `xirang model`: `search-elements`, `get-elements`, `list-relationships`, `list-references`, `list-relationship-kinds` and `show-neighborhood`. Consult each command's `--help` as needed.

      Use connections as leads. Whether a connected Element is affected depends on the semantics involved.

      To see what a Change modifies, use `xirang model show-diff --change <name>`. Add `--summary` for the diff summary. To understand the resulting project requirements, read the Expected Semantic Model, including relevant unchanged content.

      When an external tool needs the complete model as files, use `xirang model export-snapshot <directory>` with the same model selection.
  - identity: model-guidance-query-reason
    nature: informative
    decision: accepted
    content: 用户说明：「没有问题。 现在已经不用解释了，  命令本身可以充足说明了。」列出名称让执行者能直接发现检索入口。提示词保留需要判断的地方：连接不等于实际影响，差异不等于完整规范，外部工具需要完整文件时才有导出快照的需要。
  - identity: guidance-common-element-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认第三处提示词修改，`guidance/fragments.md:28` 的 Semantic foundation，由 `xirang-common`、Reviewer 和 Optimizer 共同使用。定稿如下：

      Semantic objects are referenced only by identity. Paths, directories and syntax positions do not determine identity or hierarchy. Every Element has a Declaration and a Contract. The Declaration gives the Element's identity, Definition and place in the hierarchy. The Contract specifies what must hold at that level of abstraction.
  - identity: guidance-common-element-reason
    nature: informative
    decision: accepted
    content: 取消 Element Kind 及 Contract 的可选性后，在公共基础中说明 Element 的组成和 Declaration、Contract 的职责分工。标签、备注、Section、层级划分等具体的读取和编写要求留给专项指导。
  - identity: model-guidance-reading-basics
    nature: normative
    decision: accepted
    content: |-
      用户确认第四处提示词修改，`guidance/references/model/context.md:5–8` 的模型读取基本认识。移除该处存储分区说明和已由公共基础说明的 identity、Contract 规则。定稿如下：

      - Resolve the absolute path to the project root directory. Use the CLI queries below to retrieve the context you need without loading the entire model. You can combine them with any available tools that suit the question. Use the CLI-reported source to distinguish the current Semantic Model from a specific Change's Expected Semantic Model.
      - Read relevant parent and child Elements to understand how each child refines its parent. Do not infer ownership or composition from the hierarchy alone.
      - Use `tags` and `note` as aids to discovery and understanding, not as requirements.
  - identity: model-guidance-reading-basics-reason
    nature: informative
    decision: accepted
    content: 两个来源共用读取指导，Expected Semantic Model 不直接存储在 `.xirang/model/`。文件组织属于编写指导。各阶段和角色能从公共基础取得标识和 Element 组成规则。层级表达精化，不能仅凭它推断所有权或构成，例如 Change Lifecycle 是 Change 的子级，Change 本身由 Change Plan 和 Semantic Delta 构成。标签与备注参与检索，但不具有规范效力。
  - identity: model-guidance-recovery
    nature: normative
    decision: accepted
    content: |-
      用户确认第五处提示词修改，`guidance/references/model/context.md:26` 的上下文恢复指导。定稿如下：

      If specific semantic context is missing, query that identity. If global model understanding is lost after context compression or session switch, recover with the applicable model's default outline and selected semantic reads.
  - identity: model-guidance-recovery-reason
    nature: informative
    decision: accepted
    content: 局部缺失按标识补读，只有丢失整体认识才从适用模型的默认总览恢复。复用前文的来源选择规则，避免正在依据 Expected Semantic Model 工作时无意中改读 current Semantic Model。无需再为已取消的 impact 单列读取策略。
  - identity: model-guidance-unit-naming
    nature: normative
    decision: accepted
    content: Agent 根据已确认的读取与编写指导分工推导，告知后用户未提出异议：从 `guidance/references/model/context.md:29` 移除默认文件命名和定位说明。新记法的文件组织和命名约定由 Build 与 Semantic Delta 的编写指导提供；按 identity 而不是文件路径定位语义对象的原则由公共基础说明。
  - identity: guidance-expected-scope-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认第六处提示词修改。`guidance/fragments.md:120` 供 Propose 新建与修订 Change 时审查。概念退役、改名或重新定义时仍检查完整的 Expected Semantic Model，包括未改动的内容；取消强制导出快照，由 Agent 选择足以覆盖所需范围的检索方式。定稿如下：

      Check whether the Expected Semantic Model accurately expresses the confirmed intent at every relevant level of abstraction, including in unchanged content. When a concept is retired, renamed or redefined, check the complete model (Elements, Relationship Kind declarations and Relationships) for content that no longer holds.
  - identity: guidance-expected-scope-reason
    nature: informative
    decision: accepted
    content: 两种来源共用检索能力后，可以组合 CLI 查询或通过导出供外部工具检索。`search-elements` 单独使用不覆盖 Relationship Kind 的定义和 Relationship 实例。例如本仓库 `extends` 的定义中「在 target 的挂接点追加知识」在调查时的全部 65 个 Element 中均未出现。明确核对范围，不限定检索工具、顺序和策略。
  - identity: cli-driven-guidance-edit-authorization
    nature: normative
    decision: accepted
    content: 用户明确：「ok 此类因为 cli 命令而导致的修改，不用问我」。在本次 Change 中，后续此类由 CLI 命令变化引起的提示词调整由 Agent 按已确认的设计直接处理，无须逐处向用户确认。不改变已确认的语义、角色职责或各阶段的写入与授权边界。
  - identity: guidance-hierarchy-formation
    nature: normative
    decision: accepted
    content: |-
      用户确认第十四处修订版，替换 `guidance/references/model/authoring.md` 第七、十处定稿中的小节标题并整合 Relationship 指导；此前已确认的层级指导正文不变。移除第 10 行末句 “Once the abstractions and how they relate are clear, use the hierarchy to express refinement and Relationships to express collaboration and constraints.” 和原第 22 行段落，将其适用语义纳入原第 24 行开始的小节。合并后的完整定稿如下：

      ## Hierarchy and Relationships

      Use the hierarchy to express refinement.

      In requirements analysis, consider the same concept from multiple perspectives to identify gaps in its meaning or responsibilities and interactions among its requirements.

      Each child must refine an aspect of the parent, have commitments of its own and be worth understanding independently.

      Make each child's boundary and its contribution to the parent clear in relation to its siblings.

      Use the project's decomposition guidance to decide what to refine and how far.

      Identify the collaborations, dependencies, and constraints between Elements that the hierarchy alone does not express.

      Reuse a Relationship Kind whose definition fits the intended meaning, or define a new one. Each Relationship Kind's definition specifies its meaning, the roles of `source` and `target`, and any constraints common to all its instances.

      Express these connections as typed Relationships and maintain them as they evolve.
  - identity: guidance-hierarchy-formation-reason
    nature: informative
    decision: accepted
    content: 用户曾说明「维度是一个思考方法，但是不应该被限制。」用不同角度检查遗漏，不规定同级 Element 使用几个维度。对子级的要求落在精化、独立规范内容、独立理解的价值和同级边界上。不在提示词中复述旧限制或解释 MECE 的去留。
  - identity: guidance-contract-completeness
    nature: normative
    decision: accepted
    content: |-
      用户确认第八处提示词修改并要求「可以，然后 equally to the project root 这一句话不用增加」。`guidance/references/model/authoring.md:62–66` 不加 “This applies equally to the Project Root.”，各层级适用同一完整性要求。定稿如下：

      In the Element Contract, fully express the Element's responsibilities, requirements, constraints, and behavior at its own level of abstraction.

      When the concept has several parts, describe its main parts, their responsibilities and how they work together.

      Judge completeness at that level: without reading the child Elements, can a reader who understands the relevant concepts explain how the whole works? Can they determine when its commitments apply, what they require, and whether they are fulfilled?

      Children may refine or jointly fulfill these commitments.
  - identity: guidance-contract-completeness-reason
    nature: informative
    decision: accepted
    content: 完整性既包括能否判断适用条件、要求和兑现情况，也包括读者不展开子级就能否理解本层的整体构成和运作。只在概念确有多个部分时说明主要构成、职责及协作，不要求固定 Section 或逐个介绍子级。Project Root 本身就是 Element，无需在通用提示词中单列。
  - identity: guidance-default-decomposition
    nature: normative
    decision: accepted
    content: |-
      用户确认第九处提示词修改，`guidance/references/model/decomposition.md:8–11` 的框架默认分解方法。定稿如下：

      1. Identify the current abstraction from domain concepts, capabilities, or user goals. Consider its composition, behavior, evolution and interactions as relevant.
      2. Identify the aspects that readers need to understand or make decisions about independently.
      3. Place each child under the Element it most directly refines. When several placements are equally valid, prefer the one where readers would look for it.
      4. Stop refining when further subdivision would no longer help readers understand the project or make decisions about it.
  - identity: guidance-default-decomposition-reason
    nature: informative
    decision: accepted
    content: 默认分解方法给没有自定义方法的项目提供分解起点、独立理解或决策的需要、归属和停止精化的判断依据。多个归属在语义上同样合理时，优先选择读者会去查找的位置。例如模型差异比较放入 model-reading，读者可在同一分支找到模型知识的获取方式。Relationship 的维护由通用模型写作指导承接。
  - identity: dimensions-as-general-authoring-guidance
    nature: normative
    decision: accepted
    content: 用户确认保留并加强怎样运用维度进行思考的指导，取消的是维度对最终 Element 层级结构的硬性限制。将维度作为分析方法的通用指导放在 `guidance/references/model/authoring.md`，供使用默认或自定义分解方法的项目共同取得。具体项目适合关注哪些维度、如何组织概念，由项目选用的分解方法决定。维度可以用于分析，不要求将它们逐个建为 Element、映射为层级或使所有同级 Element 沿单一维度划分。具体提示词措辞另行讨论。
  - identity: dimensions-as-general-authoring-reason
    nature: informative
    decision: accepted
    content: 用户追问「关于维度方面的指导是在其他地方吗」。默认分解方法与项目自定义方法是替代关系。仅在默认方法列出思考角度，不能帮助使用自定义方法的项目（包括息壤自身）掌握分析方法。已有通用提示只提到从不同角度检查遗漏。可以进一步说明如何通过不同问题发现遗漏和共同语义、检验抽象与归属，而不将这些问题直接转成固定的结构。
  - identity: dimension-guidance-depth-direction
    nature: normative
    decision: accepted
    content: 用户认可运用维度分析的方向，提出要像 coding 指导一样，避免繁杂的引导影响 Agent 的能动性，倾向用对应的专业术语提示。方向认可不等于认可第十处提议的详细提示词或订单取消示例，不据此替换第七处已确认的文字。用户原话：「方向可以，然后这里我意识到一个问题，我们在 coding 的时候，曾经讲过，避免繁杂的引导影响了 agent 的一个能动性嘛。那我觉得这里一样的道理，只需要有一个对应的专业术语，在放在这里，就是这里算是一个新的指导原则吧。不过这里新的指导原则具体是什么样的，还需要详细讨论一下」
  - identity: guidance-principle-open-question
    nature: normative
    decision: accepted
    content: 用户裁决：「Yes，是按照 B，然后同时需要修改，我们的这一个提示词，撰写的元提示词纳入这一个内容」。采用 B：主动提示有价值的专业方法。即使 Agent 本身有能力自行选择，也可以通过准确的专业术语提醒它运用相关知识，但不展开教学，不预设具体执行策略。既要避免限制 Agent 的能动性，也要引导它更充分地发挥已有专业能力。把这一原则纳入息壤自身用于撰写提示词的元提示词，不能只修改当前维度分析的提示词。具体落点和文字另行讨论。
  - identity: specialist-knowledge-guidance-evidence
    nature: informative
    decision: accepted
    content: 以 `guidance/references/implementation/coding.md` 中 “Use risk-based testing to determine test scope, priorities, and depth.” 为例，点明方法和判断目的，没有统一规定工作流都要做端到端测试。现有 `context-design-principles` 已要求注意力效率和自主性，进一步强调使用术语可以提醒执行者想到并运用合适的专业方法，而不仅仅是缩短篇幅。这个选择不是已实测的效果结论。
  - identity: meta-guidance-specialist-knowledge
    nature: normative
    decision: accepted
    content: |-
      用户确认把主动提示专业方法的原则纳入息壤自身用于撰写工作指导的元提示词，写在 `guidance` 的「表达与用户注意力」Section（.xirang/model/elements/guidance.md:133）。不是新增第四个上下文设计目标，不要求 CLI 查询结果等所有上下文都主动推荐专业方法。保留项目共同背景中编写提示词前读取 `context-design-principles` 和 `guidance` 完整 Contract 的入口。该处定稿如下：

      息壤编写的工作指导使用英文和项目术语表中的规范名，用普通大小写或祈使句直接面向当前执行者，不用大写强调词。按当前行动和所需依据组织入口，在判断发生处说清边界。

      充分发挥执行者已有的专业能力。主动用准确、通用的专业术语引导执行者运用有助于当前判断的专业方法，点明其用途，不展开讲解执行者已经掌握的知识。具体方法的选择与运用由执行者在适用约束内自主决定。

      只有省略示例容易误解时才举例，不把每个示例或推论都写成指令，也不在各阶段重复展开同一原则。
  - identity: meta-guidance-specialist-knowledge-reason
    nature: informative
    decision: accepted
    content: 专业术语除了节省注意力，还可以使执行者将当前判断与已有的专业知识联系起来。这是工作指导如何落实自主性的问题，项目已有统一的提示词撰写入口，无需把同一条规则重复写入配置或各阶段。
  - identity: guidance-multiple-perspectives-reason
    nature: informative
    decision: accepted
    content: 以需求分析中的多视角思考表达用户所说的维度。在相同概念上发现语义、职责遗漏和需求间的相互作用，不在通用指导展开维度清单、组合步骤或订单取消示例，不把分析视角直接映射为 Element。IREB 的 Requirements Modeling 教学大纲第 1.2 节和 Foundation Level 第 3.1.4 节分别说明多视角及不同方面需求的相互依赖，无须给息壤另造一种方法名称。
  - identity: xirang-decomposition-siblings
    nature: normative
    decision: accepted
    content: |-
      用户确认第十一处提示词修改：直接删除息壤自用的 `.pi/skills/xirang-project-decomposition/SKILL.md:21` 的「- 同级 Element 都回答关于父级的同一个问题。例如，Change 之下都回答「一次演进包含什么」。」不增加替代句。该处保留如下：

      - 一个阶段或活动用一个 Element 完整描述，包括谁来做、怎样推进、怎样判断和交接；其中需要单独查找或引用的概念才另设下级。
      - Element 表达用户和 Agent 看得到的概念与结果。CLI、代码模块和文件目录是实现上的分组，不据此设 Element。
  - identity: xirang-decomposition-siblings-reason
    nature: informative
    decision: accepted
    content: 该句在项目分解方法中重复施加了同级必须按单一维度划分的约束。多视角分析、精化、独立价值和概念边界由所有项目共用的模型写作指导承担；保留息壤自身对活动、角色、命令、指导等的归属判断。
  - identity: build-review-hierarchy-guidance
    nature: normative
    decision: accepted
    content: |-
      用户确认第十二处提示词修改，`guidance/references/build/review.md:16` 的独立语义审查要求。以精化和独立建模价值取代对同级混用职责、生命周期、部署或实现维度的禁止。定稿如下：

      Check that the selected decomposition guidance is applied consistently and that each child refines its parent and has commitments worth understanding independently.
  - identity: build-review-hierarchy-reason
    nature: informative
    decision: accepted
    content: Build 的独立审查由独立上下文的通用 Subagent 完成，不自动继承编写者已读的模型写作指导。审查要求应直接保留必要的判据，与编写规则一致，不规定具体分析方法。
  - identity: build-authoring-steps-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认第十三处提示词修改，`guidance/references/build/authoring.md:28–32` 的 Candidate 编写指导。该处原有的 Decision Record 处理要求仍保留，以下只列改动涉及的内容。定稿如下：

      Author the Candidate in `.xirang/candidate/` using the notation above. Complete and check each step in dependency order:

      1. Write all Element Declarations and establish the hierarchy. Complete and review each Definition independently before authoring its Contract; reject a Definition when its concept boundary conflicts with its parent, children, or siblings.
      2. Write the Contract of every Element.
      3. Define each Relationship Kind together with its Relationships.

      If a later step reveals a defect, correct it and recheck the affected content without rewriting unrelated content. An intentionally incomplete Candidate need not pass full validation between steps.
  - identity: build-authoring-steps-reason
    nature: informative
    decision: accepted
    content: 直接按编写依赖组织三个步骤，不再另列一次顺序，也不复述通用建模知识。移除 Element Kind 相关判断，保留编写 Contract 前对 Definition 的独立审阅和边界检查、分步检查及对受影响内容的回溯复核。具体怎样检查由 Agent 判断。
  - identity: relationship-guidance-merge-direction
    nature: normative
    decision: accepted
    content: 用户对第十四处的调整方向：「我觉得这里需要和前面的内容合并一下，尤其是可以看到现在的一个呈现顺序的话，不太符合逻辑」。用户已确认合并到 `Hierarchy and Relationships`，定稿见 guidance-hierarchy-formation。先说明层级的作用与划分，再识别层级没有表达的语义联系，选择或定义 Relationship Kind，最后表达与维护 Relationship。此处是呈现顺序，不限制 Agent 的思考顺序。
  - identity: relationship-guidance-merge-reason
    nature: informative
    decision: accepted
    content: 原第 10 行与第 22 行的层级和 Relationship 分工说明分散且重叠。合并后第 10 行专注于怎样形成抽象，小节交代怎样表达精化及其他语义联系，避免在说明层级之前先判断层级未表达的联系，也避免先讲维护 Relationship 再讲定义 Relationship Kind。
  - identity: delta-relationship-guidance-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认第十五处提示词修改，`guidance/references/artifacts/semantic-delta.md:30–39` 的通用操作和 Relationship 编写规则。下面两段分别替换第 30 行和第 38–39 行的原规则，省略中间的其他内容。定稿如下：

      - `operation: ADDED` creates the object and carries its complete content. `MODIFIED` changes only the fields written with it; `null` removes an optional field. `REMOVED` deletes the object and carries only the information needed to identify it.

      In `relationships/`, use one YAML file per affected Relationship Kind, identified by its top-level `identity`. Declare changes to the Kind and its Relationships independently:

      - Set the top-level `operation` only when changing the Kind declaration. Include `definition` for `ADDED` and `MODIFIED`.
      - Under `relationships`, specify `source`, `target` and `operation` (`ADDED` or `REMOVED`) for each affected Relationship.
      - Removing a Kind requires explicitly removing all its Relationships. Removing the last Relationship does not remove the Kind.
  - identity: delta-relationship-guidance-reason
    nature: informative
    decision: accepted
    content: 不同对象的标识方式不同，删除时不能一概要求 `entity` 和 `identity`。同一份文件中的声明与实例独立演进，操作的作用范围和不隐式级联的删除规则属于息壤自有协议，不能靠通用专业知识推断。具体 YAML 写法由模板展示，不在正文重复列举。
  - identity: record-structure-confirmation-guidance
    nature: normative
    decision: accepted
    content: |-
      用户确认第十六处提示词修改，`guidance/references/records/write.md:22` 中的结构确认指导。可以只确认部分字段，但写入的每个字段都必须是已确认的完整目标值。字段清单、版本号和 YAML 示例按已确认的第 6 版格式同步调整。以下为相关两处的定稿，省略中间的其他内容：

      When only a responsibility or the meaning of a Relationship Kind is confirmed, record it in `entries`, not as a `definition`. Set `structure.elements[].definition` or `structure.relationshipKinds[].definition` only when the Definition itself is confirmed, using its exact wording.

      Record only confirmed fields; a partial declaration is valid. Each field must contain its complete confirmed target value. If the user confirms adding a tag but not the full set of `tags`, record the requirement in `entries`.
  - identity: record-structure-confirmation-guidance-reason
    nature: informative
    decision: accepted
    content: 以前的交接中出现过把已确认的职责自行写成 Definition 并当作确认原文的情况，Relationship Kind 也有同样的风险。只要求增加「交易」标签、或要求备注说明历史背景，记入 `entries`。标签集合确定为「交易」「订单」、或备注文字已经确认，才记入 `structure.elements[].tags` 或 `structure.elements[].note`。用完整字段值原则覆盖，无须在提示词中把这些情况逐个列出。
  - identity: remove-source-entity-field
    nature: normative
    decision: accepted
    content: |-
      用户确认彻底取消模型源文件中的 `entity` 字段，不保留为可选字段，也不引入替代字段。这一修改覆盖 current Semantic Model、Candidate 和 Semantic Delta。Markdown 单元表达 Element，独立 YAML 文件表达 Relationship Kind 及其实例。用户补充：「同时其实element和relationship 本身在不同的目录下，这个就是天然的区别。」前面示例中的 `entity: element-declaration` 不再是目标记法；第十七处提示词尚未定稿。

      完整 Element 的 frontmatter 为 `identity`、`parent`、`definition` 及可选的 `tags`、`note`。只修改 Section 的 Semantic Delta 以 `identity` 定位 Element，不写声明操作；只修改 Definition 时写 `identity`、`operation: MODIFIED` 及新的 `definition`。仅移除 Element 时 frontmatter 写 `identity` 与 `operation: REMOVED`。仅移除没有实例的同名 Relationship Kind 时在 YAML 顶层写相同的两项。

      取消源文件中的类型声明不取消语义对象类别。Element 与 Relationship Kind 可以同名，按各自类别及声明的 `identity` 定位。文件名和目录位置不决定 identity 或层级。CLI 在需要消歧的结果中仍区分类别，例如 `xirang model show-diff` 中的 `element:review` 与 `relationship-kind:review`。
  - identity: source-entity-field-reason
    nature: informative
    decision: accepted
    content: 旧 `entity` 区分三种共用 Markdown 记法的语义对象，`kind` 则区分 Element 的语义类别。取消 Element Kind 并将 Relationship Kind 移入 YAML 后，Markdown 单元只剩 Element，`entity` 只能写同一个值。对同名 `review` 的两条移除操作做隔离的记法识别验证：字段相同，现有解析器在校验 `entity` 之前就能区分带 frontmatter 的 Markdown 和独立 YAML；旧版完整解析仍拒绝新记法。分区还为两类对象提供了天然区别。
  - identity: model-partition-determines-type
    nature: normative
    decision: accepted
    content: |-
      用户确认将分区从文件组织约定提升为明确的对象类别约束。current Semantic Model、Candidate 和 Semantic Delta 均按所在分区选择记法：`elements/` 中用带 frontmatter 的 Markdown 表达 Element，`relationships/` 中用 YAML 表达 Relationship Kind 和它的 Relationship。记法与分区不符时报错，不尝试按另一种对象类别解释，不沿用 `UNIT_PARTITION_MISMATCH` 仅警告后继续的机制。旧 `entity` 字段按本次退役记法明确报错，不作为普通用户元数据忽略。

      文件内容中的 `identity` 决定 Element 或 Relationship Kind 的标识，`parent` 决定 Element 的层级，`source` 和 `target` 指明相应 Relationship Kind 下实例的端点。文件名和分区内的目录结构仅用于组织文件，不参与语义判定。例如 `elements/business/cancellation.md` 的 `business/` 不决定父级，`cancellation.md` 不决定 Element 的 identity。
  - identity: model-partition-determines-type-reason
    nature: informative
    decision: accepted
    content: "此前错分区仅警告，是因为多种 Markdown 单元可以通过 `entity` 自声明类别。现在两个分区天然对应两种记法。用已有 frontmatter 和 YAML 读取逻辑按分区进行隔离试验：同为 `identity: review` 与 `operation: REMOVED`，正确的 Markdown 和 YAML 分别定位 Element 和 Relationship Kind；将内容互换，或在 `elements/` 中漏掉分隔符，均能拒绝。这样不会因漏写 Element 的 frontmatter 分隔符就改为删除同名 Relationship Kind。这是记法可行性试验，不是新版 CLI 验证。"
  - identity: build-notation-subdirectories-and-identity
    nature: normative
    decision: accepted
    content: "用户对第十七处的修改意见：「Do not encode 这句已经是历史内容了，我感觉可以删除。    然后element relationship 是可以放到子目录的。 注意一下。」从 `guidance/references/build/authoring.md:17` 的拟议指导中删除 “Do not encode a parent path or hierarchy position into an identity: position changes over time while identity does not.”。两个分区都可以使用子目录，在编写指导中明确这一点。默认命名不限制文件只能放在分区顶层。"
  - identity: build-notation-tag-wording-question
    nature: normative
    decision: accepted
    content: '用户针对空标签选择 A，澄清：「A    集合可以为空，   可以没有tags ，  空字符串没有意义。」`tags` 可以省略，写出时允许空集合 `tags: []`，取代先前只允许一个或多个标签的限制。单个标签仍须是非空字符串，`tags: [""]` 和 `tags: [CLI, ""]` 均不合法。这里放宽的是集合大小，不是单个标签的有效值。'
  - identity: build-model-notation-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认「现在这个提示词先这样可以。」第十七处 `guidance/references/build/authoring.md:4–18` 的提示词采用下列合并后的版本。用户随后选择 A，明确允许空集合；据此将下文 `tags` 的 “one or more” 相应改为 “zero or more”，其他措辞不变。

      **Semantic Model Unit Notation**

      The partition determines the unit type and notation. Both partitions may contain subdirectories.

      **`elements/`**

      - Use one Markdown file per Element.
      - In the frontmatter, supply `identity`, `parent` and a nonempty `definition`. `parent: null` marks the single Project Root.
      - Optional fields:
        - `tags`: a YAML list of zero or more tags, unique regardless of case.
        - `note`: free text, possibly multiline.
      - The body consists of `## Contract` with one or more `### Section: <name>` entries, each with a nonempty, free-form body.

      **`relationships/`**

      - Use one YAML file per Relationship Kind.
      - Declare its `identity` and nonempty `definition` at the top level.
      - List all its Relationships under `relationships`, each with only `source` and `target` Element identities. Use `relationships: []` for a Kind with no instances.

      **Identity and file naming**

      - `identity` uses `[A-Za-z0-9._-]+` and contains no path separator. Element and Relationship Kind identities are unique within their respective categories.
      - Default file naming, non-normative: `elements/<identity>.md`, `relationships/<relationship kind identity>.yaml`.
  - identity: build-model-notation-reason
    nature: informative
    decision: accepted
    content: 按分区组织记法，指出两个分区都可以用子目录。名称不参与标识和层级的判定。`tags` 和 `note` 分开说明，标签忽略大小写是比较规则；不把所有校验条件堆叠成提示词中的类型描述。通用模型写作指导已要求按概念命名。
  - identity: delta-identity-encoding-guidance
    nature: normative
    decision: accepted
    content: Agent 根据用户对第十七处的意见推导，告知后用户未提出异议：与 Build 记法指导保持一致，从 `guidance/references/artifacts/semantic-delta.md:26` 也移除 “and must not encode parent hierarchy” 这项重复提示。仍按概念命名，保留标识的字符约束和层级不由路径决定的规则。
  - identity: element-delta-notation-guidance
    nature: normative
    decision: accepted
    content: |-
      用户确认第十八处提示词修改，`guidance/references/artifacts/semantic-delta.md:21–37` 中 Element 的编写规则。按分区组织，不再按 `entity` 区分。以下是相关部分的定稿，不替换第十五处已确定的通用操作与 Relationship 规则：

      In `elements/`, identify the Element by `identity` in the Markdown frontmatter.

      - For `ADDED`, supply `parent` (`null` for the Project Root) and a nonempty `definition`. Optional fields are `tags` and `note`.
      - When modifying `tags`, replace the entire set. Use `tags: []` to set an empty collection and `tags: null` to remove the field.
      - When only Contract entries change, write only `identity` in the frontmatter. When only the Declaration changes, leave the body empty.
  - identity: empty-tags-vs-missing-field
    nature: normative
    decision: accepted
    content: "用户确认 `MODIFIED` 中省略 `tags` 保持原值，写 `tags: [CLI]` 替换为指定集合，写 `tags: []` 置空但保留字段，写 `tags: null` 删除字段。空集合与字段不存在的标签检索效果相同，但声明内容、修改和差异比较区分这两种状态。第十七处 `tags` 的写法已从 “one or more” 修正为 “zero or more”。"
  - identity: element-delta-notation-guidance-reason
    nature: informative
    decision: accepted
    content: 按分区说明 Element 的记法，与 Relationship 一致。对可选字段整体赋值和删除字段是两种不同的操作，空集合与删除按现有规则即可区分，不必另设标签操作协议。
  - identity: direct-format-bootstrap-evidence
    nature: informative
    decision: accepted
    content: 保留旧格式直至归档会使受审提交中的新工作指导要求使用不能读取本仓库旧格式的命令，而延后同步工作台又会违背提交与生成物一致的要求。在隔离 Git 仓库给示例绑定测试记录，原 Change 校验通过；只从一份 Element Delta 去掉 `entity`，旧 CLI 即拒绝校验和读取预期内容，但状态仍可查询，实施基线可正常记录且与原 HEAD 一致，Quality 状态也可取得。状态可读不证明语义有效。核对时 65 个 Element 都有 Contract，32 条 Relationship 按六种 Kind 分组后能还原全部有向三元组。这些事实支持分开处理记法迁移与语义演进，不是对新 CLI、审核或归档的验证。
  - identity: diff-summary-terminology
    nature: normative
    decision: accepted
    content: 用户同意只将「改动索引（change index）」改为「差异摘要（diff summary）」，与具体差异区分。统一调整本次涉及的 Semantic Model、术语表、CLI 文档和工作指导，包括 Apply、Reviewer、第二处模型读取指导的 “Add `--summary` for the diff summary.”。不改变命令、参数、返回内容或各角色的读取责任。其余此次核对的术语保持不变，保留 Relationship Kind、`identity`、正文引用和直接参与的关系，不为此改动标识符。此项不涉及检索用的内部数据结构。
  - identity: diff-summary-terminology-reason
    nature: informative
    decision: accepted
    content: Jujutsu 的 `--summary` 和 Subversion 的 `--summarize` 都能列出不含正文的变化；息壤的 `xirang model show-diff --summary` 呈现即时计算的对象级差异摘要，不是加速检索的索引或 Git 的暂存区。LikeC4 也使用 Relationship Kind；其他常见说法包括 relationship type、identifier、cross-reference、incident edges。保留项目既有称呼可以维持模型、字段和调用的一致性，并明确正文引用的来源和直接参与的范围。
  - identity: acceptance-scope
    nature: normative
    decision: accepted
    content: |-
      用户选择 B。验收包括自动化测试、实际 CLI 操作、生成指导检查和正常的独立审查；在此基础上，用新版进行少量真实任务的 Agent 评价，约 4 次独立试跑。不要求专门的新旧版本对照。

      1. 简化 Semantic Model：新记法、完整性校验、Semantic Delta、Candidate、Decision Record、编辑器写回均符合新规则，既有有效语义不丢失。
      2. 重构模型检索体系：两种模型来源具有一致的检索能力，查询范围准确，差异、快照、邻域等结果符合各自职责。
      3. 共同效果：息壤自身能够使用新的模型、CLI 和工作指导完成实际工作，不依赖旧机制或临时兼容方案。

      新版的真实任务评价集中在两类判断：
      - 判断一次 Change 的实际影响。能否区分当前与预期内容、直接关系与间接关联，并发现未改动内容中仍然适用的约束。
      - 核对一次模型演进是否完整。能否发现遗漏和多余的修改，包括仅凭差异摘要无法发现的问题。

      不给受测 Agent 指定检索命令或操作路径，观察它能否自主选择合适的工具并最终作出正确判断。这是本次 Change 的验收范围，不是现在进入 Apply 或发起试跑的授权。
  - identity: acceptance-new-agent-tasks-reason
    nature: informative
    decision: accepted
    content: 在此前对完整模型的职责核对中，Agent 漏掉了 project-config-loading 的一个 Section，工具已两次返回相应原句，后一次没有截断。命令返回所需内容不等于 Agent 识别并实际使用。选择 B 检验新版能否支持实际工作；不以 token 净降、检出率提升或相对旧版更优为验收要求，少量试跑也不足以证明这些结论。
  - identity: agent-eval-subject-model
    nature: normative
    decision: accepted
    content: 用户指定：「使用llmgw/gpt-6.2-sol完成对比测试。」本次 Agent 实际任务评价的受测 LLM 使用 `llmgw/gpt-6.2-sol`。不将此指定扩展到其他用途。
  - identity: agent-eval-comparison-scope
    nature: normative
    decision: accepted
    content: 用户再次确认 B：「对比测试」指新版的实际任务结果与各自的预期结果对照，不另跑旧版。仅在新版上使用 `llmgw/gpt-6.2-sol`，判断一次 Change 的实际影响、核对一次模型演进是否完整这两类任务各独立试跑 2 次，共 4 次。保留 acceptance-scope 中的其他验收要求。
structure:
  elements:
    - identity: model-reading
      parent: semantic-model
    - identity: model-outline
      parent: model-reading
    - identity: element-retrieval
      parent: model-reading
    - identity: direct-connections
      parent: model-reading
    - identity: model-neighborhood
      parent: model-reading
    - identity: element-removal-plan
      parent: model-reading
    - identity: model-diff
      parent: model-reading
    - identity: model-snapshot
      parent: model-reading
    - identity: arch-outline
      removed: true
    - identity: arch-query
      removed: true
    - identity: arch-search
      removed: true
    - identity: arch-impact
      removed: true
    - identity: arch-plan-remove
      removed: true
    - identity: semantic-delta
      parent: change
    - identity: expected-semantic-model
      parent: semantic-delta
    - identity: semantic-delta-application
      parent: archive
    - identity: model-structure
      parent: semantic-model
    - identity: hierarchical-elements
      parent: model-structure
    - identity: element-declaration
      parent: hierarchical-elements
    - identity: element-contract
      parent: hierarchical-elements
    - identity: section
      parent: element-contract
    - identity: example
      parent: element-contract
    - identity: relationships
      parent: model-structure
    - identity: metamodel
      removed: true
  relationships:
    - source: metamodel
      kind: constrains
      target: hierarchical-elements
      removed: true
    - source: metamodel
      kind: constrains
      target: relationships
      removed: true
  elementKinds: []
  relationshipKinds: []
