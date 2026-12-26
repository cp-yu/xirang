---
entity: decision-record
semanticModelFingerprint: 595662b8d13eb085822531245a3231134651367aed5beb180f43df5e84ed6790
baseCommit: 26a583ff2db8316a48f9c01a3b8f5d827dc48e7c
---
schemaVersion: 5
context: change
entries:
  - identity: exploration-scope
    nature: informative
    decision: accepted
    content: |
      用户 2026-12-25 按 Roadmap 条目「重新引入 View，让用户和 Agent 从不同角度读取 Semantic Model 的局部」发起探索。条目要求的前置条件是先定好息壤的新结构，已由归档 Change 2026-12-24-semantic-model-restructure 交付。
      条目要求的顺序：「先用小实验比较有无 View 时，Agent 理解局部和判断影响范围的差别，再决定格式。」
      来历见该归档 Change 的记录 semantic-model-decomposition.md 的 view-aids-understanding、view-reintroduction 和 candidate-views。
  - identity: initial-ideas
    nature: normative
    decision: excluded
    content: |
      Roadmap 条目列出的初步设想，随 stored-or-on-demand 一并不做：
      - View 说明从什么角度看、选出哪些 Element。它不承载规则，不改变归属，不含布局等画图字段。
      - 用户和 Agent 都通过 CLI 读取。
      - View 只是阅读入口，不是影响范围的完整清单，须避免 Agent 因此漏查 View 之外的内容。
  - identity: stored-or-on-demand
    nature: normative
    decision: accepted
    content: |
      不存 View，模型、CLI 和指导都不改。用户 2026-12-25：「那么就不做。看起来现在已经足够了。」
      取代用户 2026-12-24「重新引入 View」的决定。
      需要按角度看时，直接让 Agent 整理；想固定范围，用已有的 `xirang arch query <identity...>` 一次列出选定的 Element，标识失效时会报错。
      理由，依据 view-comparison-results 和 selection-experiment-results：
      - 对 Agent 看不出帮助，也看不出害处。不按角度提问时，Haiku 一次也没有打开 View。
      - 存下来的好处主要归用户：范围固定，一条命令就能看，不必等 Agent 现选。
      - 代价是新增格式、读取命令和失效检查；新增的 Element 该不该进 View，CLI 判断不了，View 会悄悄过时。
      没有测过让 Agent 先读 View 再回答。Agent 判断不值得补：View 只给出 Definition，`xirang arch outline` 已经能看到，而漏答的是 Contract 里的具体条件。
  - identity: selection-experiment
    nature: normative
    decision: accepted
    content: |
      实验方案由 Agent 拟定，用户 2026-12-25 确认（「看着可以」）：
      1. 第一步只测现状，共 15 次。让 Agent 按推进过程、参与者、CLI 命令各挑一组 Element，每个角度 3 次。另问两道跨分支的理解题，各 3 次，例如「用户在哪些环节必须作决定或授权」。旧模型里这三个角度各是一个分支，可以换算出参考答案。
         - 每次都选全：建议不新增存储格式，只在指导里说明怎样现选。
         - 有遗漏或每次不同：存储就有了理由，再做第二步。
      2. 第二步加上 View 对照。重跑有遗漏的题，再加两道影响范围题，把部分答案放在 View 之外，看 Agent 会不会因此漏查。
      受测模型用 kfc-claude/claude-haiku-5-5，由用户提议：「为了实验，甚至可以改用 kfc-claude/claude-haiku-5-5 这个模型」。设计、执行和判分由 xirang-experimenter / llmgw/gpt-6.3-astra 负责，每一步委派一次。
      实验只覆盖息壤的模型，也测不出 View 对用户本人有没有用。从第一步的结果里挑一份排成 CLI 文本，由用户判断。
  - identity: lightweight-model-follow-up
    nature: normative
    decision: accepted
    content: |
      Haiku 漏选的题，再用 llmgw/gpt-6.3-astra 跑 1 次，两者都漏才算存 View 的理由。
      次数由用户 2026-12-25 决定：「Haiku漏选的，astra多跑一次就行，单次抽样即可。」原提议为 3 次。
      复测规则由 Agent 推导，用户只改了次数，未反对其余部分。理由：Haiku 是轻量模型，它都能选全，更强的模型多半也能；它漏选，不能说明平时用的模型也会漏。
      只有 1 次抽样，所以 astra 选全只说明它能做到，不说明每次都能做到。
  - identity: old-view-files
    nature: normative
    decision: accepted
    content: |
      不兼容旧 View 文件。理由：它们没有写明从什么角度看。Agent 推导，2026-12-25 向用户说明，用户回复时未反对。
  - identity: existing-view-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-25 核对，脚本在 /home/yunxin/xirang-experiments/2026-12-25-view-selection/scan/：
      - 旧 View 现存 54 份：上次记录的 35 份中还剩 34 份（息壤那份已随重组删除），加上 ~/tmep/lab-ai-research 的 20 份。旧格式选中父级就带上全部后代，按此计算，14 份选的是全部 Element，19 份是一棵子树，2 份是全部减去若干，19 份是层级给不出的组合。
      - 建好以后没有 Change 更新过 View。goFate 的 containers（「应用与数据容器」）没有失效的标识，却因为带上后代，混入了后来新增的 web.play.presentation 和 web.play.progress。
      - 有局部 View 的 Edera 与 goFate 中，改动至少两个 Element 的归档 Change 有 9 个，只有 2 个完整落在某份 View 内，这 2 个用一棵子树也能圈出。
      - candidate-views 记下的三个角度现在都有入口：推进过程是 change-lifecycle 与 semantic-model-build 两棵子树；其他参与者都能从 agent 的 Contract 链接找到；命令列在 docs/cli.md。64 个 Definition 共约 1.1 万字。
      - 这些文件所在的 12 个项目中，现行 CLI 只读得了 pi-wechat-bridge 的模型，其余 11 个还是旧的 Contract 写法。
      - 现存 bash 历史中 xirang view 有 14 次，xirang arch 为 0 次。前者打开的是 Browser，看不出看的是 View 还是整个模型。
  - identity: selection-experiment-results
    nature: informative
    decision: pending
    content: |
      2026-12-25 第一步实验的结果，报告为 /home/yunxin/xirang-experiments/2026-12-25-view-selection/REPORT.md。数字是答出的必需项 / 全部必需项：

      | 题目 | Haiku 三次 | astra 一次 |
      |---|---|---|
      | 按「推进过程」选 | 8/9、8/9、8/9 | 9/9 |
      | 按「参与者」选 | 6/6、6/6、6/6 | 未触发 |
      | 按「CLI 命令」选 | 18/19、18/19、19/19 | 19/19 |
      | 用户在哪些环节必须作决定或授权 | 13/17、13/17、11/17 | 17/17 |
      | 正式写入的版本保护与失败恢复 | 11/11、10/11、7/11 | 11/11 |

      - 推进过程三次都漏 semantic-model-build，也都写明了理由：它不经过 Change。这是对角度的理解不同，不是没有找到。
      - CLI 命令两次各漏一个：change-lifecycle（xirang status）和 delegation（委派命令）。
      - 两道理解题漏的是具体条件。多数相关规则已经出现在读到的内容中，只是没有答出。
      - 核心之外，附带列出的相关 Element 每次不同：参与者三次共列 24、12、20 个，其中 12 个三次都有。
      - 现选一次，Haiku 用 47–137 秒，astra 用 184–212 秒。
      - Haiku 的回答里有写错父级等小错。
      限制：只测了息壤的模型；astra 每题只有一次，参考答案和判分也出自 astra。Agent 用脚本核对了选择题的必选项，抽查了 astra 两道理解题的部分要点，没有发现误判。没有比较有无 View。
  - identity: default-decomposition-perspective
    nature: normative
    decision: pending
    content: |
      承接归档记录 semantic-model-decomposition.md 的 candidate-views：默认分解方法 guidance/references/model/decomposition.md 仍教其他项目用 perspective Kind 表达角度，息壤自身已不再使用。
      Agent 建议保持不变，2026-12-25 向用户说明，用户尚未回复。依据：查到的 20 个本机项目中，7 个声明了这个 Kind，只有 pinpane（3 个 Element）和 lab-ai-research（18 个）实际使用。没有专门检查这两个项目是否因此重复维护规则。以后有项目遇到这类问题时再改。
  - identity: view-comparison
    nature: normative
    decision: accepted
    content: |
      selection-experiment 第二步的具体安排。Agent 推导，2026-12-25 向用户说明，用户回复时未反对。委派说明在 /home/yunxin/xirang-experiments/2026-12-25-view-selection/step2/BRIEF.md：
      - 有 View 的一组只加三处：三份 View（用第一步参考答案中的必选项）；arch outline 列出 View 并能按 View 读取；指导中加一条，说明 View 只是阅读入口，不是影响范围的完整清单。
      - 重跑两道理解题，有 View 各 3 次，与第一步的 3 次对照，去掉组别后一起重评。
      - 两道影响范围题，有无 View 各 3 次：新增一种专门查外部资料的 Subagent；完整审查通过后由 Agent 直接归档。答案都有一部分在对题的 View 之外。
      - 「推进过程」「CLI 命令」两道选择题各跑 1 次，只看 Agent 会不会用 View、省多少开销，因为答案在 View 中是现成的。
      - 受测模型仍为 Haiku。影响范围题有遗漏时，有无 View 各用 astra 跑 1 次。
      差别小于同组内部的波动时，按看不出差别处理。
  - identity: view-comparison-results
    nature: informative
    decision: pending
    content: |
      2026-12-25 有无 View 的对照结果，材料在 /home/yunxin/xirang-experiments/2026-12-25-view-selection/step2/。每格是 Haiku 三次答出的必需项：

      | 题目 | 没有 View | 有 View |
      |---|---|---|
      | 用户在哪些环节必须作决定或授权（17） | 12、13、10 | 14、11、9 |
      | 正式写入的版本保护与失败恢复（11） | 10、9、7 | 8、7、8 |
      | 新增一种查外部资料的 Subagent，影响哪些 Element（5） | 5、5、5 | 5、4、5 |
      | 审查通过后直接归档，影响哪些 Element（8） | 8、7、7 | 8、8、7 |

      - 四道题的差别都小于同组三次之间的波动，看不出差别。对题的 View 之外的必需项，两道影响范围题合计没有 View 命中 19/21，有 View 命中 20/21。
      - 有 View 的 12 次都读到了说明，其中 9 次看到了 View 列表，没有一次打开。所以测到的是「有 View 可用」的效果，不是「读了 View」的效果。
      - 直接按角度提问时，「推进过程」「CLI 命令」各 1 次都打开了对应的 View，核心 Element 选全，此外还建议补看 19 个和 7 个。用时 64 秒、70 秒，没有 View 时平均 67 秒、105 秒。
      - 四道题每次平均用时 86 秒和 87 秒，token 21.3 万和 26.8 万，都看不出稳定差别。
      - astra 的两道影响范围题，有无 View 各 1 次，全部答齐；其中 1 次打开了 View。
      两组回答隐去组别后一起评分。第一步的两道理解题也重评过，因此比 selection-experiment-results 中的分数略低。Agent 另列了一份影响范围题的答案（agent-reference.md），有两处取舍不同，换用后结论不变。
      限制：每格 3 次，只能看出明显差别；只测了息壤的模型。委派在 30 分钟时限处中断，运行和评分均已完成，REPORT.md 缺最后几节，相应数据在 scores.txt 和 costs.csv。
  - identity: user-attention-case
    nature: informative
    decision: pending
    content: |
      用户 2026-12-26 重新提出加入 View 时的理由，结论见 view-home。用户原话：
      - 「增加 view 的话，有一个好处就是，在change的时候，我发现有一些概念，它确实不在同一个 element 旗下，但是它对于使用维护有点有些方便。它们可能是本来就有 relationship 的一个联系，但也可能是其他的情况。那增加这个 view 之后呢，可以让模型可以更快的定位相关的问题。」
      - 「之前有做过测试，可能没有作用。但是我还是感觉需要增加，你需要说服我。我感觉view可以更好的让用户查看，因为确实人的注意力其实是有限的，如果可以有view辅助软聚类，可以更好的理解情况。」
      - 「现在agent不需要，可能是因为有code_query 语义检索。 可能没有语义检索的时候比较有用。这个view（不一定用这个名称） 有一个缺点就是需要维护，这个算是一个代价，应该不算高昂。」
  - identity: cochange-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-26 用归档 Change 检验「一起改的概念不在同一个 Element 之下」，脚本和输出在 /home/yunxin/xirang-experiments/2026-12-26-view-cochange/。旧 Element 按重组时的 Section 对照表换算到当前模型。
      - 语义检索不是 View 没起作用的原因：view-comparison 的两组都只有 bash，没有 code_query（step2/run.mjs 的 toolSpec）。
      - 用户观察到的现象属实：改动 2–12 个当前 Element 的 43 个 Change 中，34 个跨一级分支。一起改的 Element 对有 46% 没有直接入口（父子、Relationship、Contract 链接都没有）。
      - 过去常一起改的组，提示不了下一次：用较早的 28 个 Change 归组，检验较晚的 15 个，现有入口能提示 45%，加上归组后 48%。换切分点和归组方法，增加 0–5 个百分点；连之后的 Change 也用来归组，增加 6–8 个百分点。
      - 9 月 25 日以来改动 Element 的 84 次提交中，21 次增删或改名了 Element。
      - Change 已经自带按目标的归组：tasks.md 的实施目标用 `Contract:` 引用所落实的 Section。11 月 28 日以来的 38 个 Change，改了正文的 Element 有 962/975 已归组。
      限制：已在重组前删除的旧 Element 无法换算，占 345/1477 份文件，会少算一起改的 Element。只看了息壤。
  - identity: change-goal-grouping
    nature: normative
    decision: pending
    content: |
      Agent 2026-12-26 的建议：审阅 Change 时，Element 按 tasks.md 的实施目标分组显示。
      用户说明 View 主要在平时看（见 reading-moment），所以它不是这次要的 View，现在不做。是否另行改进审阅页，用户没有表态。
      依据见 cochange-evidence。已知不足：分组依据是实施工作，不一定等于用户心中的概念；少数目标涉及几十个 Element；Explore 阶段还没有 tasks.md。
  - identity: reading-moment
    nature: normative
    decision: accepted
    content: |
      View 主要供用户平时读模型时看，不是为了审阅 Change。用户 2026-12-26：「我看这个 View 的话，主要是想要在平常的时候看」。
  - identity: topic-view-trial
    nature: normative
    decision: excluded
    content: |
      先手写一份「用户的决定与授权」给用户试用，再定 View 的格式。
      2026-12-26 撤回：试用页列的是规则摘要，不是 view-definition 所说的 View。用户反馈没有什么作用，并同意删除，见 trial-outcome。
  - identity: everyday-reading-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-26 核对用户平时怎样读模型：
      - 用户在 Browser 时期就需要局部查看：2026-08-12 的 Roadmap 条目要求 View 能排除内容，「因为有些内容并不是本view关注的」；2026-11-13 的条目说元素一多「文字几乎看不清楚」。2026-08-06 称赞 screenAnswer 的 app-overview，说的是关系线和布局。
      - 现存 bash 历史中 xirang view 14 次，xirang arch 0 次；Neovim 最近打开的 100 个文件中没有息壤的模型文件。
      - 用户 2026-12-26 新建了 xirang-Browser，打算把已删除的 xirang view 做成单独的项目。
  - identity: view-home
    nature: normative
    decision: accepted
    content: |
      View 由 xirang-Browser 提供，息壤的模型、CLI 和指导不改，与 stored-or-on-demand 一致。Agent 提出，用户 2026-12-26 确认：「可以，那么就把应该有的形式放到xirang-browser写到文档中，方便后续处理。」
      应有的形式写在 xirang-Browser 仓库的 docs/view.md，其中注明了哪些是用户的要求，哪些是 Agent 的建议，哪些待定。
      理由：
      - View 让用户看清一件事涉及哪些概念、怎么连起来，主要靠图，而画图是 Browser 的职责。
      - View 不承载规则，不属于 Semantic Model。
      - 画图所需的数据，现有命令已能一次给出。
      - 对 Agent 几乎没有信息增量，见 agent-increment。看 View 时发现该连而没连的地方，把 Relationship 补进模型，Agent 才用得上。
      本次探索在息壤不形成 Change。
  - identity: trial-outcome
    nature: informative
    decision: pending
    content: |
      用户 2026-12-26 对试用页的反馈：「感觉好像没有什么作用，如果真的需要看看局部，那么让aegent整理出来直接看文字好像也行。 维护view现在好像也没辅助agent的效果。   view还会有什么用吗 ？」
      试用页列的是规则摘要，不是 view-definition 所说的 View，所以这次反馈只说明那一页没有用，不能说明 View 没有用。Agent 据此提出的「不做」建议已撤回。
      附带得到的事实：同一主题在 2026-12-25 的实验中，astra 现场整理一次答齐 17 个必需要点，用 220 秒；Haiku 三次答出 12、13、10 个。查规则时，现场整理可以代替固定页面。
  - identity: view-definition
    nature: normative
    decision: accepted
    content: |
      View 指什么，用户 2026-12-26 确认：「view是将semantic model的元素、relationship聚焦出来，不看其他的元素.」
      - 从整个模型中挑出与一件事有关的 Element，不管它们挂在哪个父级下，只看它们和彼此之间的 Relationship。同一个 Element 可以出现在多个 View 中。
      - 用户确认的例子：screenAnswer 的「截图问答路径」，从 23 个 Element 中挑出 11 个。
      - 规则摘要、Section 摘录和 Change 改动分组都不是 View。
  - identity: focused-view-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-26 按 view-definition 重新核对，脚本为 /home/yunxin/xirang-experiments/2026-12-26-view-cochange/density.py。
      - 本机现存 29 份手选的局部 View：聚焦后，58% 的 Element 与图中其他 Element 有连线；所选标识全部有效。关系多的模型更能看出内容，如 Edera（97 个 Element、116 条关系）的「Persistence and Lifetime Boundaries」，22 个 Element 之间有 37 条关系。
      - 息壤现有 64 个 Element、28 条 Relationship，40 个 Element 没有任何 Relationship。有关系的分成三组，各 19、3、2 个，有内容的图基本只有「一次 Change 怎么推进」。
      - 只画 Relationship 不够：Apply 与 Review 是上下级，之间没有 Relationship，不表示层级就会显得无关。
      - `xirang arch impact <几个 Element> --depth 0 --paths` 已能只列出所选 Element 之间的 Relationship，但会附带大量正文引用。`xirang arch outline --all --relationships --metamodel --json` 一次给出画图所需的 Element、父级、Definition、Kind 和 Relationship。
      - 10 个有 View 的旧项目中，现行 CLI 只读得了 pi-wechat-bridge，其余 9 个仍是旧写法。
      - 维护代价低：View 只保存一组标识，关系从模型现取。Element 改名或移除能自动发现，新增的 Element 要不要加入仍须判断。
      - 2026-12-25 的实验只测了不带关系的文字清单对 Agent 的作用，没有测图，也没有测用户。
  - identity: agent-increment
    nature: informative
    decision: pending
    content: |
      用户 2026-12-26 问：按 view-definition 的 View 还能否带给 Agent 信息增量。核对结果，脚本为 /home/yunxin/xirang-experiments/2026-12-26-view-cochange/increment.py：
      - View 中的 Element 和 Relationship 都取自模型，新增的只有「选了哪些」。
      - 本机 29 份手选的局部 View 共 293 个成员，99% 与图中其他成员已有联系（父子、同一父级、Relationship 或正文链接），25 份完全连成一片。Agent 沿模型就能走到，几乎没有新事实。
      - 增量在于排除：平均每份选 10 个，沿现有联系走一步还会看到图外的 26 个。
      - 只有问题恰好与 View 的主题一致时，这种筛选才省事。view-comparison 中，不点名角度的 12 次都没有打开 View，结果看不出差别。那次的 View 不带关系。
      - 少数成员与图中其他成员没有任何联系。这类判断才是模型没有的信息，应当补进模型，Agent 查影响范围时才看得到；只写在 View 里，Agent 多半读不到。
      - 不宜指望补关系带来很大改善：息壤中一起改过却没有直接联系的 286 对，204 对只出现过一次。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
