---
entity: decision-record
semanticModelFingerprint: f22928edeed4e1bb1d0807eb5834708c6066ec0357e0de5a1303a7a32c61cb5c
baseCommit: 7c3529ff4f1984ee1e02de1d4b716c4f202a3014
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
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
