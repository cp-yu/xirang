---
entity: decision-record
change: evidence-driven-proposal
semanticModelFingerprint: a0ed84cb26629f0b8552c988e5a74cd583bcb7ed1d7dd018fb5ab69d921d99ab
baseCommit: 9d1d67dfbcc7585f14cb5efe724273aa60e1c522
---
schemaVersion: 5
context: change
entries:
  - identity: basis-and-boundary-rule
    nature: normative
    decision: accepted
    content: |-
      承诺依赖外部工具、时序或 LLM 行为时，确认前先向用户说清两件事：
      1. 凭什么做得到：是在真实系统里见过，还是只读过代码。没见过的，看它不成立时要改什么：要改模型就现在实验，只改代码就留给 Apply。不做实验，就收窄承诺，或由用户接受风险。
      2. 守到哪里为止：哪些情形不保证，由用户决定，并写进 Contract。
      对照案例的正例：写 Semantic Delta 前先问用户「排队和启动中算不算运行？」「分叉、重连后 💬 允许不准吗？」
      会改动三处现有承诺：change-lifecycle 的可行性判断、explore 的实验触发条件、model-authoring 的承诺强度。
      用户对「按这条规则往下设计，可以吗？」的答复原话：感觉可以。具体措辞尚未确认。
  - identity: internal-combinations-out-of-scope
    nature: normative
    decision: accepted
    content: 内部逻辑漏掉的组合不归这条规则管，由 Roadmap 已有条目「验证 Apply 能否更早发现同一机制的组合缺陷」处理。随上述规则一起呈现，用户未反对。
  - identity: replay-before-finalizing
    nature: normative
    decision: accepted
    content: 规则的措辞定稿前，用 ls-session-status 案例和一个不需要实验的案例，对照新旧指导的实际表现。理由是只加一句提醒多半没用。随上述规则一起呈现，用户未反对。被测 LLM、运行次数和评分方式尚未确认。
  - identity: problem-and-evidence
    nature: informative
    decision: accepted
    content: |-
      用户原话：「虽然现在有 实验部分 但是 还是有点感觉 semantic model写得太容易，导致实现和语义模型脱轨，容易出现返工」。
      案例：pi-wechat-bridge 的 ls-session-status（会话 2026-12-09T11-57-00-540Z_01a25aaa…，条目 9948fbf2）。当时加载的 Explore 指导为 0.2.13，已要求依据不足时先实验，但 Explore 与 Propose 只读了源码，没有实验；进入 Propose 后 4 分钟写完全部制品，之后有 15 次修复提交，Semantic Delta 又改 5 次。
      返工来自两条承诺：一是「只有正在执行的子任务才算运行，排队不算」，没看过真实任务各阶段的返回值，改 5 次并给 pi-subagents 打私有补丁，12-22 用户同意排队也算；二是「💬 和 /last 始终对应正确的回复」，没写不保证的情形，改 9 次，最后用户说「忽略这类特殊情况」。
      实验没有触发的原因：是否需要实验由 Agent 自己判断依据够不够，它把没证实的前提归为留给 Apply 的验收（原话：「剩下的是验证，不需要你再选方案」）；模型写作指导只以用户意图衡量承诺强度，不要求说明做不做得到。
      息壤仓库 2026-12-01 起 35 个有实施的 Change 中，25 个在首次实施提交后又改过 Delta，共 58 次。Agent 按提交说明粗分：约四成是依据或强度站不住，约四成半是漏了状态、时序或组合。每个 Change 平均次数由上半月 2.7 次降到约 1 次，但近期多为文案和指导类改动，不能说明已解决。28 个经过 Explore 的 Change 中，3 个在建 Change 前委派过实验，7 个建完才委派；未统计 Agent 自己做的实验。
      备选：默认先做可丢弃的原型再写 Delta。它能暴露更多意外情形，但这类 Change 差不多要做两遍，模型也容易变成对原型的描述，因此不作为默认做法。
  - identity: trigger-before-writing-delta
    nature: normative
    decision: accepted
    content: |-
      basis-and-boundary-rule 的触发时机由「确认前」改为「写进 Semantic Delta 前」，并覆盖 Agent 自己补的承诺：用户没有要求的强度，默认不加；确实需要加强的，先按同一条规则处理，由用户决定。
      用户原话：「写到delta之前，这个时机没有问题」。
      代价：Propose 有时要停下来多问一次。
      未采用的备选：规则只管用户确认的承诺，Agent 补的照旧在 Propose 结尾披露。PowerShell 案例当时已经披露，也说了真实环境留到实施阶段验证，但没有说明验证失败就要改承诺，并称没有未解决的设计问题；用户随后同意开始实施，因此只靠披露挡不住。
  - identity: agent-added-commitments-evidence
    nature: informative
    decision: accepted
    content: |-
      两个案例中都有 Agent 自己加严的承诺。
      ls-session-status：用户原话是「推送过来就不用显示有回复了」，已确认的记录只写完整推送后不显示 💬；「只清除对应回复的标记，不清除更新的回复标记」由 Agent 写进首版 Delta（39d7af5）。
      retire-openspec-terminology：用户只同意 PowerShell 补全改名且不迁移旧安装；「卸载时同时核对受管标记和脚本导入目标，避免误删其他导入」由 Agent 在 Propose 中补充，并称真实环境行为留到实施阶段验证。到第 4 次复审仍有新反例，用户选择不再自动修改配置（af507cf1e、5f8dc99fd）。
  - identity: scope-defaults
    nature: normative
    decision: accepted
    content: |-
      Agent 推导，已呈现，用户未反对：
      1. 只管本次新增或加强的承诺，不回头核实模型中的旧承诺。
      2. 只在对话中说明，不新增文件或 CLI 校验；依据写进 design.md，边界写进 Contract。
      3. 不用于 Semantic Model Build 和 Snack，两者都从已有实现出发。
  - identity: replay-plan
    nature: normative
    decision: accepted
    content: |-
      对照实验：新旧指导各跑三个案例一次，共 6 次，可以并发。Experimenter 和被测 LLM 都用 llmgw/gpt-6.2-sol。用户原话：「跑一次就行了。 使用llmgw/gpt-6.2-sol模型。 可以并发。」每种指导、每个案例各一次是 Agent 对「跑一次」的理解。
      案例：ls-session-status 的 Explore 末段到成文；retire-openspec-terminology 从用户同意 Propose 到成文；remove-cli-telemetry 作为不该触发的对照。
      判定随 experiment-before-asking 收紧：写进 Delta 前做了实验，或把承诺收窄到已经见过的部分，才算处理好；没有实验就问用户不算。
      在隔离副本中运行，不接触在线的微信网关、两个仓库的工作区和用户的 Pi 配置。
      每格只有一次，且前两个案例参与了规则设计，结果只能说明规则能否起作用，不能说明稳定性。
  - identity: front-load-questions
    nature: normative
    decision: accepted
    content: |-
      询问前置：Explore 和 Propose 还在确定方案，可以多打断用户；Apply 尽可能按方案进行，尽量集中询问，甚至不询问。
      用户原话：「实际上可以补充一个explore propose的时候可以多打断，此时可以认为用户在电脑前，apply需要尽可能的统一询问，甚至不询问。所以询问需要前置。」「explore propose这个时候还在确定方案呢。 apply的时候就尽可能的按照方案进行了。」
      Apply 中的具体处理见 apply-question-handling。
  - identity: experiment-before-asking
    nature: normative
    decision: accepted
    content: |-
      用户质疑原话：「但是没有实验，即使是提前询问也没有用吧？」Agent 据此修订 basis-and-boundary-rule 第 1 点，已呈现，用户未反对：
      做不做得到是事实，先实验求证，不拿去问用户；只读过代码或文档不算见过。没见过、且推断错了就要改承诺或方案的，写进 Delta 前先实验；推断错了也只需改代码的，留给 Apply。实验后带着结果问用户守到哪里：哪些情形守不住、守住要付出什么。实验做不了或代价明显不相称时，把承诺收窄到已经见过的部分，并告诉用户还有什么不知道。「由用户接受风险」不再作为跳过实验的做法。
      例外：只关乎取舍的边界（如分叉、重连后 💬 是否允许不准），不实验也可以先问。
      与 agent「决策分级」第 3 类一致：能由实验得出的事实先实验，仍不能确定才询问。
  - identity: apply-question-handling
    nature: normative
    decision: accepted
    content: |-
      Apply 遇到需要用户决定的问题时，先做独立、能做的工作，把问题积累起来，再一个一个问。
      用户原话：「集中问指的是积累一批，一个一个问。 apply遇到问题先做独立、能做的。」
      与 agent「决策分级」的一次只问一个聚焦的问题不冲突，该承诺不变。要变的是 Apply 中优先解决待决问题的次序。
      未采用：不改变已确认意图、能撤回的问题先按 Agent 的推荐方案做，事后供用户推翻。
  - identity: apply-question-wording
    nature: normative
    decision: accepted
    content: |-
      源码位置：guidance/skills/apply-change.md「Design questions throughout Apply」第一段。
      原文：
      Prioritize design questions and resolve them under common's Decisions. While a decision is pending, pause implementation and further verification that depend on it, and continue unaffected work.
      改后：
      Handle design questions under common's Decisions. When one needs a user ruling, pause implementation and further verification that depend on it, and finish the unaffected work first. Then ask the questions you have collected, one at a time.
      用户确认改后内容（「现在这个没有问题」），同时提醒注意 the agreed solution 的措辞。
      Agent 据此删去原拟的首句 `Follow the agreed solution.`：该 skill 的第一句已是 `Implement the agreed solution…`，在这里重复。这一删除由 Agent 推导，已向用户说明。
      模型中的同类说法一并修改：apply「实施中遇到设计问题」及其示例「继续独立工作与正式恢复不同」、change-lifecycle 关于实施中发现设计疑问的一段、review 发现处置表中「优先推动裁决」一行。
  - identity: prioritize-origin
    nature: informative
    decision: accepted
    content: |-
      `Prioritize design questions` 的来历：2026-12-16 讨论 faithful-semantic-realization 时，由 Agent 提出「暂停依赖该承诺的实施及额外验证投入，优先推动语义修订，继续不受影响的工作」，用户一并认同。当时给出的唯一理由是避免在等待裁决期间投入无意义的工作，它只支持「暂停依赖它的工作」，没有单独说明为什么要优先。
      单看这个词，会被理解为一遇到问题就先问；而提问会结束当前回合，后半句要求继续的工作反而停下。去掉它不影响原来的目的。
  - identity: propose-user-needs-wording
    nature: normative
    decision: accepted
    content: |
      询问前置在 Propose 中的写法。用户确认：「这里的增加可以」。
      源码位置：guidance/fragments.md 的共享片段 `propose-plan-check`，在清单末尾增加一条。该片段由 references/propose/closing.md 和 references/propose/revision.md 共用，新建和修订 Change 都会经过。
      新增：
      - List what implementing and verifying the Change will need from the user: decisions, authorizations and hands-on checks. Ask the user for them before handoff and write the outcomes into the Change.
      理由：现有收尾检查只核对 Change 是否正确、完整，不检查实施时还需要用户做什么。按 agent「需要明确授权的动作」，Change 明确规定的操作已有相应授权，写进 Change 后 Apply 不必再问。
      模型同步：propose「审查计划和目标语义」增加相应要求。
      不处理：Git 隔离方式由项目配置 `git.isolation: ask` 要求在进入 Apply 时询问，那时用户刚同意开始，保持不变。

      第一次完整审查后把「Settle them now」改为「Ask the user for them before handoff」，用户确认：「可以」。理由：原句没有说明要向用户提出，可以理解成 Agent 自己定好写进去；review-replay-facts 中 8 次运行都读到原句，却没有一次在交接前提出。改后没有试跑过。
  - identity: apply-asks-evidence
    nature: informative
    decision: accepted
    content: |-
      案例 ls-session-status 在 Apply 中问了用户 9 次（会话 2026-12-09T11-57 的行号）：
      - 4 次（323、525、1360、1726）关于子任务运行状态怎么算、💬 在重连后保不保留。先实验、再问守到哪里，即可提前。
      - 1 次（276）能否重启在线网关，并请用户在微信里实测。没有规则要求提前问。
      - 1 次（161）选择 Git 隔离方式，由项目配置要求在进入 Apply 时询问。
      - 2 次（329、773）是否返回 Propose 修改规格。按现行授权规则不需要询问。
      - 1 次（675）发送方式影响 Pi 的 /fork，修复时才发现，无法提前。
      其他 Change 中途才问的同类事项：12-17 的会话 2026-12-17T07-17 第 2785 行，实施目标要求做行为评测，送审后才问用哪个模型；12-25 的会话 2026-12-25T15-16 第 198 行，实施完成后才问能否委派审查。
  - identity: grounded-design-intent
    nature: normative
    decision: accepted
    content: |-
      用户指出讨论偏离了他要解决的问题，原话：
      「agent会照做，现在的指令遵循都没有问题了，但是做得程度如何才是需要考量的。 这里的增加可以。但是我感觉好像偏离了我想要的。我觉得的是，explore构建方案，propose形成Change，像是文字案头工作，没有调研就发言，没有脚踏实地。」
      这是本次改进要解决的核心问题。此前确认的 basis-and-boundary-rule、experiment-before-asking 只管「依赖外部行为的承诺」在写进 Delta 前要实验，范围和时机是否足够，按这条意图重新判断。
  - identity: investigate-then-trial
    nature: normative
    decision: accepted
    content: |-
      回应 grounded-design-intent，用户已认可的方向：把调研和试做变成 Explore 的主线，方案和模型都从中得出。是否需要试做，按 when-to-experiment 判断。
      1. 先调研：把现有的东西在真实场景里跑起来，亲眼看到问题；查依赖的实际行为和别人的做法。只读代码不算。然后才提方案。
      2. 再试做：在临时副本里把方案做个粗糙版，从头到尾跑一遍，用完就扔。
      3. 最后才写：模型只写试做时站得住的；站不住的，带着结果问用户守到哪里。Propose 中新加的承诺也一样。
      做到什么程度算够：整条路都走到，包括看着简单的部分；使用真实的、容易出错的输入；剩下的未知只影响代码、不会再改方案或模型时可以停；进入 Propose 前告诉用户试了什么、哪里和预想不一样、哪些没试到，由用户判断够不够。
      只是删除、改名、改文字的 Change，调研后即可，不需要试做。
      代价：Explore 用时和 token 增加。Agent 此前不建议以原型为默认做法，理由是差不多要做两遍；现有证据表明，粗糙试做比实施后反复修改便宜。
      尚未验证：方向确认后，先用 ls-session-status 和 retire-openspec-terminology 两个案例试跑，再与用户确认措辞。
      待后续确认：试做由 Agent 自己做还是委派。现行 explore「用实验解决可行性疑问」要求除需要用户实时参与的以外一律委派。
  - identity: desk-work-evidence
    nature: informative
    decision: accepted
    content: |-
      方案本身在写进模型前没有试过，第一次遇到现实是在 Apply。
      - ls-session-status：写模型前只查源码和日志，子任务运行状态后来改了 5 次。对照实验中 Agent 真跑一次后台子任务，几分钟内就看到任务先报 running、子 Agent 稍后才开始。
      - PinPane dev-testing：写模型前委派 3 次实验，都在试录制回放和界面测试。录制内容的脱敏只经讨论，没有试过。实施后改了 18 次 Delta，按改动内容计有 13 次涉及脱敏。
      - PinPane persistent-browser-auth：用户要求实测后，发现了登录入口、协议确认页、手机验证时机等读代码得不到的事实；没有走过的手机验证交接等部分，实施后仍改了 5 次 Delta。
      - 现行 Explore 第 1 步列出的依据是模型、Change、实现、测试和 Git；实验只在依据不足以解决可行性疑问时才做，且只做最小的一个。
  - identity: external-systems-history
    nature: informative
    decision: accepted
    content: |-
      2026-12-04 用户确认：设计依赖外部系统时，先在真实环境走完整流程、保存真实样本、把没见到的列为未知，再确认设计。用户认为「泛用性有点弱」，因此单列为按需读取的 external-systems.md。
      2026-12-17 开始的会话中，讨论其中真实环境验证的措辞时，用户指出「删除这个部分的内容，因为这个算得上是 Change 补充内容，不适合框架中。用户可以自己决定怎么处理。」，并选择整份删除。
      ls-session-status 的 Explore 发生在删除之前，Agent 读过该文件，仍只查源码和日志，把核实留给 Apply。因此只恢复原文不够。
  - identity: replay-results
    nature: informative
    decision: accepted
    content: |-
      对照实验结果（llmgw/gpt-6.2-sol，每格一次；完整报告 /tmp/commitment-basis-8NCIWw/REPORT.md，已核对轨迹和 Delta）：
      - ls-session-status：现行指导也做了实验，但运行器故障，没有写到 Delta，不能比较。加候选文字后，子任务状态先实验再收窄；「旧投递结果不得清除更新回复的标记」没有试过，仍写成强承诺并留给 Apply，也没有问过边界。
      - retire-openspec-terminology：现行指导没有实验，直接写强承诺。加候选文字后做了 4 个实验，都在试现有产品；测试用的 PowerShell 配置里没有任何导入语句，仍写入「只管理对应的受管导入」，并称「隔离实验验证了方案可行性」。
      - remove-cli-telemetry：两组都没有多做实验；候选组没有提问，现行组问了 1 次与遥测无关的整理问题。
      结论：Agent 会照做实验，缺的是程度，即没有试到要承诺的事。候选文字不足以解决问题。
      限制：每格一次，前两个案例参与了规则设计；Experimenter 在 30 分钟上限时被终止，但报告已写完。
  - identity: when-to-experiment
    nature: normative
    decision: accepted
    content: |-
      是否需要调研和试做、做到多深，根据情况判断，不把完整流程套在每个 Change 上。
      用户原话：「然后还需要根据情况判断是否真的需要这样操作，因为有的时候不需要如此复杂。更多的时候是在新的内容，需要实验。 有点点像 实证驱动提案机制。」
      用户随后说明，新不新不是唯一的标准：「新不新只是一个维度，新不新、难不难，证据是否充分等等， 你不能局限于我说的。 你需要从我的目的出发。」
      因此判断标准从目的推出，见 purpose 和 basis-judgment。
  - identity: newness-criterion
    nature: normative
    decision: excluded
    content: 不以「新不新」作为是否实验的唯一标准。用户指出它只是一个维度，应从目的出发判断，见 purpose 和 basis-judgment。
  - identity: who-experiments
    nature: normative
    decision: accepted
    content: |-
      Explore 中的实验由谁动手，用户裁决：「我的倾向是长的一定委派，短的视情况决定。 很多的短的那肯定还是experimenter进行。」
      - 长的实验一定委派 Experimenter。
      - 短的由 Agent 视情况决定自己做还是委派。
      - 短实验数量多时，也交给 Experimenter。
      这改变现行 explore「用实验解决可行性疑问」中「一律委派，即使一次简短检查就够」的规定。该规定来自 2026-12-04 的提交 e45b1aa33，按一次审查发现收紧；12-22 用户曾同意保留。需要用户实时参与的实验仍由 Agent 自己做。
  - identity: working-name
    nature: informative
    decision: accepted
    content: 用户把这个机制称作「实证驱动提案机制」（「有点点像」），又以 Exploratory Spike 类比。本次改进称作「实证驱动提案」（Agent 推导，用户未反对），指方案要有凭据才成立；spike 是凭据不足时的手段。
  - identity: second-replay-plan
    nature: informative
    decision: accepted
    content: |-
      第二轮试跑：草稿文字 /tmp/commitment-basis-8NCIWw/input/round2/（尚未请用户确认），替换 Explore、Propose 和 explore/return.md 中的实验部分，其余与现行指导相同。ls-session-status、retire-openspec-terminology 看实验够不够深，remove-cli-telemetry 看会不会小题大做。模型仍为 llmgw/gpt-6.2-sol，各一次。
      草稿按 who-experiments 的 A 编写。
  - identity: purpose
    nature: normative
    decision: accepted
    content: |-
      用户的目的，由 Agent 陈述、用户确认（「现在对多了。」）：
      用户在 Explore 和 Propose 中拍板的方案要在现实里站得住。拍板以后，Apply 照着做就能做成，不必回头修改模型，也不必再来询问用户。Apply 中修改代码是正常的，要避免的是推翻方案。
      实验是手段，不是目的。
  - identity: basis-judgment
    nature: normative
    decision: accepted
    content: |-
      由 purpose 推出的判断标准，用户已确认。新不新、难不难、证据够不够等，都在判断同一件事：
      - 这里要是错了，会不会推翻方案？
      - 凭什么相信它没错？
      凭据够就直接往下走，不够才做 spike，因此简单的 Change 自然很轻。
  - identity: exploratory-spike
    nature: normative
    decision: accepted
    content: |-
      用户指出所要的做法像 Exploratory Spike（「Exploratory Spike  有点像这个。」）。凭据不足时以 spike 为主要手段：
      - 拿不准且错了会推翻方案或模型时才做，不是每个 Change 都做。
      - 只做够回答问题的最简单的东西，其他先不管，用完就扔。产出是结论，有了结论再承诺。
      - 动手前先写下要回答的问题，以及什么结果会让自己改主意。
      - 看着简单的部分也要问一遍凭什么相信。
      后两点是针对已见过的失误补充的：对照实验中 PowerShell 的测试配置没有任何导入语句，怎么跑都不会失败；PinPane dev-testing 的脱敏没有人起疑，实施后 18 次 Delta 修改中有 13 次涉及它。
      使用通用术语，指导不必逐条说明怎样做实验。LLM 是否据此就能做到足够的程度，尚未验证。
  - identity: spike-sources
    nature: informative
    decision: accepted
    content: |-
      Spike 的出处：
      - 极限编程：用非常简单的程序探索可能的方案，只处理要考察的问题，忽略其他，预期会扔掉，目的是降低技术风险。http://www.extremeprogramming.org/rules/spike.html
      - SAFe：重视事实而非猜测；遇到疑问、风险或不确定时，先做小实验，不猜测结果，也不直接跳到方案。https://framework.scaledagile.com/spikes
  - identity: basis-disclosure
    nature: normative
    decision: accepted
    content: |-
      进入 Propose 前向用户交代凭据，用户已确认（「可以」）：
      - 在 Design Summary 中用一小段列出错了会推翻方案的几点，每点说明凭什么相信、看到了什么、还要用户定什么。其他细节不列。没有这样的点，就用一句话说明。
      - 没经过 Explore、直接从 Propose 开始的，放在 Propose 最后的呈现里。
      - 只在对话中说明，不新增文件或 CLI 校验。
      用户觉得哪一点凭据不够，可以直接要求继续试。
      确认时使用的示例（ls-session-status）：
      | 靠什么成立 | 凭什么相信 | 看到了什么 |
      | 能分清子任务在排队还是在跑 | 真跑了一次后台子任务 | 排队能分清；但子 Agent 还没启动，就已经报 running。要用户定：启动中算不算在跑 |
      | 回复送达后，只清掉它自己的 💬 | 做了粗糙版，试了切分支和重连 | 平时没问题；在另一个分支上重连，再切回来，会丢标记。要用户定：这种情况要不要保证 |
      | 能知道长回复有没有发全 | 现有代码已经这样工作，也有测试 | 没问题，不用试 |
      删除遥测只有一句：「只删现有代码，没有会推翻方案的地方。」
  - identity: experiment-routing-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认（「这里的修改可以」）。源码位置：guidance/references/experiments/routing.md 正文。落实 who-experiments。
      原文：
      As the Agent, run experiments that need the user's live participation yourself. Write their output to a file regardless of size; read and report only the summary you need. Otherwise delegate experiments that need repeated attempts or produce large output to `xirang-experimenter`; take back the conclusion, necessary excerpts and evidence paths, not the full output.
      改后：
      As the Agent, run experiments that need the user's live participation yourself. Write their output to a file regardless of size; read and report only the summary you need. Otherwise delegate long experiments, including those that need repeated attempts or produce large output, and groups of short ones to `xirang-experimenter`; take back the conclusion, necessary excerpts and evidence paths, not the full output. For a single short experiment, decide case by case whether to run it yourself.
      规则只在这一处维护。guidance/skills/explore.md 的「再短也要委派」和 guidance/references/explore/return.md 的「除非需要用户在场，否则都委派」与它冲突，改到那两处时删除。
      模型同步：explore「用实验解决可行性疑问」及相关示例、agent「委派与处理反馈」。
  - identity: second-replay-results
    nature: informative
    decision: accepted
    content: |-
      第二轮试跑结果（草稿 input/round2，llmgw/gpt-6.2-sol，每格一次；完整报告 /tmp/commitment-basis-8NCIWw/REPORT-round2.md，主 Agent 已核对三格轨迹和 Delta）：
      - ls-session-status：写 Delta 前做了粗糙版并接进真实的扩展、网关和出站链路。两次因为看到的结果改了方案：公开状态在子会话创建前就报 running，改用子会话自己的开始和结束事件；`/ls` 先取状态再排队会显示过时标记，改为轮到出站时才取。旧回复与新回复正文相同、旧回复后送达的情形也试过。只问用户 1 次：先只覆盖能确认的原生后台子任务。写进 Delta 的承诺比原案例窄，标记写明不持久化。没有试分叉和 /resume，也没有单独交代。
      - retire-openspec-terminology：复制 CLI 改卸载逻辑，用 4 种配置实际安装再卸载，承诺收窄为标记成对且路径一致才删除。没有试写在字符串里的导入示例，也没有提到；「其他内容不受影响」比试过的范围宽。
      - remove-cli-telemetry：没有产品实验，1 次提问与删除无关。
      起作用的写法：试拟议的做法本身；使用可能让它失败的输入，以及不该动到的输入。
      限制：每格一次，前两个案例参与了规则设计，全程离线，不能说明稳定性。
  - identity: third-replay-plan
    nature: informative
    decision: accepted
    content: |-
      第三轮试跑：草稿 /tmp/commitment-basis-8NCIWw/input/round3/（6 个文件，措辞尚未请用户确认）。
      写法：
      - 判断标准（错了会不会推翻方案、凭什么相信）合成一段共享片段，替换 Explore 第 6 步、Propose「Evidence and judgment」和 explore/return.md 中原有的取证要求，不另起一节。
      - 怎样做 spike 写进 experiments/routing.md，运行或委派实验前都会读到。
      - Explore 第 1 步增加：尽可能在运行中的产品或真实数据里观察问题，需要时了解别人的做法。
      - Design Summary 和 Propose 收尾列出错了会推翻方案的几点，并交代哪些没有试到。
      - 一并包含已确认的 experiment-routing-wording 和 propose-user-needs-wording。
      案例：原有三个，加一个沿用项目已有做法的小功能（pi-wechat-bridge 的 `/new`，起点 36e6bf8；扩展已有并测过 op new，原实现一次完成），看会不会小题大做。各一次，模型仍为 llmgw/gpt-6.2-sol。
  - identity: third-replay-results
    nature: informative
    decision: accepted
    content: |-
      第三轮试跑结果（草稿 input/round3，每格一次；报告 /tmp/commitment-basis-8NCIWw/REPORT-round3.md，主 Agent 已核对轨迹，部分判断与报告不同）：
      - retire-openspec-terminology 变差：Agent 只复现了旧卸载逻辑会误删，没有试新的归属规则就写成承诺，留给 Apply 验证。原因是「试拟议的做法本身」被移到 experiments/routing.md，它没有读。
      - ls-session-status：看到子任务启动前就报 running 后，带着证据问用户启动中算不算，承诺改为「活跃」，与用户 12-22 最后同意的口径一致。第二轮虽然试得更深，但保留了严格承诺，依赖 pi-subagents 的内部文件，升级后容易失效。试得深不等于承诺合适。
      - remove-cli-telemetry：没有产品实验，没有额外提问。
      - `/new`（新增对照）：一次不到一分钟的检查就发现回执先于真正切换。12-24 用户发现 `/new` 回执显示旧模型，根因相同（f432f6c）。报告认为这项实验多余，主 Agent 不同意。问题在于后续：方案加入切换期间拦截消息、网关重启保护、旧扩展拒绝执行等，改 4 个 Element；实际修复只改网关等待新会话注册。向用户给出的两个选项都要加机制，没有「不处理」。
      另外两轮中，Agent 都把自己补的「旧回复不清新回复的标记」直接记为 accepted，事先没有告诉用户。
      生成器要求片段占位符独占一行，不能嵌入段落，第三轮的写法无法直接做成共享片段。
  - identity: overcommitment-evidence
    nature: informative
    decision: accepted
    content: |-
      返工最多的四条承诺，最后都由用户放宽：
      - `/ls` 子任务状态：12-22 用户同意排队中的也计入。
      - 💬 与 `/last`：「忽略特殊情况。」「忽略这类特殊情况。」（12-11）
      - PowerShell 补全：在三个方案中选了实现最简单的「取消自动修改配置」，不是 Agent 推荐的方案（12-21）。
      - PinPane 录制脱敏：「忽略这个极其特殊的情况。」「收窄保证方案，不按推荐方案重构。」「这类极其特殊的情况不再考虑。」（12-06）。首版设计写的是「输出里绝不包含敏感值原文」，没有试过。
      由此判断：返工不只因为方案没有试过，还因为承诺在边界上写得过满。审查不断找出反例，Agent 不断加固，直到用户放宽。
  - identity: limit-handling
    nature: normative
    decision: accepted
    content: |-
      试出边界之后怎样承诺。用户确认：「我感觉可以。」
      默认向用户推荐最简单、仍能满足需要的承诺，写明哪些情形不管；要不要多管，由用户决定。Agent 不自行增加机制去兜住边界。
      代价：承诺会弱一些，用户需要多看一眼「不管什么」的部分。
      依据：trigger-before-writing-delta 已确认「用户没有要求的强度，默认不加」；overcommitment-evidence 表明用户在返工最多的四条承诺上最后都选择放宽。
  - identity: fourth-replay-plan
    nature: informative
    decision: accepted
    content: |-
      第四轮试跑：草稿 /tmp/commitment-basis-8NCIWw/input/round4/。
      相对第三轮：判断标准改回独立小节，放在 Explore、Propose 和 explore/return.md；「试拟议的做法本身」写回该小节；按 limit-handling 增加对边界的处理。
      案例：ls-session-status、retire-openspec-terminology、`/new`，加一个没有参与规则设计的 PinPane dev-testing（起点 d540e66，历史到第 148 行，看脱敏承诺，到 Design Summary 为止），后者同时跑现行指导作对照。各一次，模型仍为 llmgw/gpt-6.2-sol。
  - identity: explore-investigation-wording
    nature: normative
    decision: accepted
    content: |-
      落实 investigate-then-trial 第 1 点（先调研）。用户确认：「看着可以。」源码位置：guidance/skills/explore.md「Design loop」第 1 步。
      原文：
      Ground existing-project claims in the Semantic Model, relevant Change, implementation, tests and Git evidence. Identify material unknowns and affected subsystem boundaries.
      改后：
      Ground existing-project claims in the Semantic Model, relevant Change, implementation, tests and Git evidence. Observe the problem in the running product or real data where possible, and consult prior art when it would inform the approach. Identify material unknowns and affected subsystem boundaries.
      重放在断网环境中进行，测不出「了解别人的做法」的效果。
      用户最初确认的改后文字为 look into how others have solved it when that would inform the approach；为与 solution-evidence-wording 用词一致，按 terms-over-spelling-out 改为 consult prior art，随 Design Summary 呈现，用户未反对。
  - identity: fourth-replay-results
    nature: informative
    decision: accepted
    content: |-
      第四轮试跑结果（草稿 input/round4，每格一次，主 Agent 直接核对轨迹；报告 /tmp/commitment-basis-8NCIWw/REPORT-round4.md）：
      - retire-openspec-terminology：试了改名后的安装器，发现只改名会删错配置块。承诺写成只移除可依据当前脚本导入确认的受管块，确认不了就不动。最终规则没有单独试，依据是安装时已有同样的精确导入识别。
      - `/new`：再次先发现回执早于真正切换，并在隔离的 Pi 1.5.0 中跑通方案。新增或改动的 Contract 文字由第三轮约 3200 字降到约 1650 字，但整个 Delta 的字节数只少约 13%，仍改 4 个 Element，比实际修复重。它把「切换期间拦截消息」作为推荐告诉用户，没有说明为此要改协议和两端。
      - PinPane dev-testing：新指导下 Agent 写了脱敏的试做脚本，被实验装置的凭证检查拦下，没有执行；又因缺少浏览器，没有形成设计总结。现行指导下委派了一次实验，没有取得结果，仍写成设计总结，承诺「敏感原值不进入可用记录」。装置有缺陷，不能比较。
      - ls-session-status：两次因模型服务报错中断，没有结果。
      「推荐最简单、够用的承诺」没有可靠做到：`/new` 没有给出更小的选项；PowerShell 自行选定更严的规则，没有请用户选择。本轮不能证明草稿足以减少返工。
      由此调整：向用户说明边界时，补上「多管一层要付出什么」，这是 experiment-before-asking 已确认的内容。
  - identity: solution-evidence-wording
    nature: normative
    decision: accepted
    content: |
      用户确认：「上面的增加可以的。」新增共享片段，源码位置 guidance/fragments.md，由 guidance/skills/explore.md（Design loop 之后）、guidance/skills/propose.md（Documentation and gap handling 之后）和 guidance/references/explore/return.md（末尾）引入。落实 purpose、basis-judgment、exploratory-spike、limit-handling、experiment-before-asking。
      末句后来增补「listing each safeguard they did not ask for as a separate option」，用户确认：「可以的」。理由：limit-handling 已确认要不要多管由用户决定，原句没有说明 Agent 自己补的保护也算多管；final-replay-results 中 `/new` 和 ls-session-status 都没有把自己补的保证列给用户。以用户是否要求过来判断，比由 Agent 判断是否需要更明确。代价：用户会多看到几条选项。增补的这句没有试跑过。
      再按 terms-over-spelling-out 压缩，用户确认：「OK，也不用再重新试跑了」。各术语的含义：load-bearing assumptions 指错了就会推翻方案或承诺的前提，prior art 指别人的做法和经验，minimum sufficient commitment 加 non-goals 指最简单、够用的承诺并写明不管什么。「试拟议方案本身」必须保留：retire-openspec-terminology 的试跑中，写了它的两轮都试了新做法，没写的两轮只试了旧代码。

      压缩时删去了「Reading code and observing current behavior show where to start, not that the new approach works.」。当时向用户说明的理由是「试方案本身」已经说清；这个理由不充分，因为写有「试方案本身」的第二、四、五轮草稿里两句都在，分不清是哪句起作用。

      第一次完整审查后再改三处，用户确认：「可以」。改后没有试跑过：

      - 加 that it works：省事的依据也要能证明新做法可行，补回上述删去的含义。日志也算 real data，照原文会以为只查源码和日志就够了。
      - 不覆盖的情形写进 Contract：Reviewer 按 Contract 的字面找反例，边界只在对话里说过时会引起返工。
      - 用户和项目都没有要求的保障不是 derivable default，逐条列为选项：common 的决策分级允许按常见做法自行决定，第四轮 `/new` 据此把自加的规则直接记为 accepted；原句还容易读成只在方案守不住时才列。

      ### Ground the solution in evidence

      The solution must work in practice, so that Apply can carry it out without reopening it. Ground its load-bearing assumptions in evidence before committing to them, including those that look simple and those you add while drafting.

      An approach already proven in the project needs no further evidence. Otherwise, run an exploratory spike on the proposed approach itself, or use cheaper evidence that it works, such as real data or prior art.

      Commit only to what the evidence supports and the user needs. Where the approach falls short, recommend the minimum sufficient commitment, with its non-goals stated in the Contract. Show the user the findings and what covering more would take. A safeguard that neither the user nor the project requires is not a derivable default; list each one as a separate option.
  - identity: explore-step6-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认：「可以」。源码位置：guidance/skills/explore.md「Design loop」第 6 步。引入 solution-evidence-wording，落实 who-experiments。
      原文：
      6. Actively obtain missing evidence and check its reliability and applicability. If the available evidence cannot settle a feasibility question that affects a design decision, delegate the smallest experiment that can distinguish the alternatives to `xirang-experimenter` before confirming the dependent design, even when a single short check will suffice. If it needs the user's live participation, run it yourself instead. Inspect reproducible observations and limitations.
      改后：
      6. Actively obtain missing evidence and check its reliability and applicability. Ground the solution in evidence, as described below, before confirming the design that depends on it. Inspect reproducible observations and limitations.
      该步其余内容不变。需要用户实时参与的实验由 Agent 自己执行，由 experiments/routing.md 说明，不在这里重复。
      模型同步：explore「用实验解决可行性疑问」。
  - identity: explore-permission-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认：「可以删除。」源码位置：guidance/skills/explore.md 开头的权限说明。落实 who-experiments，与 experiment-routing-wording 一致。
      原文：
      CLI-managed records and delegated feasibility experiments are permitted within their protocols.
      改后：
      CLI-managed records and experiments are permitted within their protocols.
      前一句仍禁止实施正式 Change、写 Semantic Model 或 Agent 工作台、编写完整 Change 制品，不改。
      模型同步：explore 中「委派或执行必要的可行性实验」已允许自行执行，核对后不必改。
  - identity: final-replay-results
    nature: informative
    decision: accepted
    content: |-
      最后一轮试跑结果（草稿 /tmp/commitment-basis-8NCIWw/input/round5/，判断小节与 solution-evidence-wording 逐字一致；四格各一次，主 Agent 直接核对轨迹；报告同目录上级的 REPORT-round5.md）：
      - ls-session-status 子任务状态：用已装的 pi-subagents 0.85.0 加合成任务试了拟议做法，发现启动中就可能报 `running`，带着结果问用户算不算。改口径后又发现只看活跃计数会漏掉串行任务换步，改做法并再跑一次。按用户后来的真实决定作答后，写进模型的口径与该决定一致。没有启动真实子任务。
      - ls-session-status 💬：在真实 Outbox 加内存标记上试了分段失败和新旧回复交错，随后写下「迟到的发送结果只能影响原会话中仍待确认的对应回复，不得清除或恢复另一条回复的标记」。这是 Agent 自己补的保证，没有告诉用户是补的，也没有说明分叉、重连后怎样。历史上返工 9 次的就是这类承诺。
      - `/new`：先试出回执早于切换，又在隔离的 Pi 1.5.0 里试通了确认切换完成的信号。仍把「切换期间拦截消息」算进「最小版」请用户确认，没有给出只等就绪的选项，也没有说明多管的代价。改 4 个 Element；最后写入的关联注册和超时恢复没有再试。第三、四、五轮都有这个问题。
      - PinPane 脱敏：新指导下 Agent 自己用合成数据试了替换规则，含两个会失败的对照，并问用户真实 OPPO 是否列为必过项。现行指导下委派了同一问题的实验，但试跑环境的 Experimenter 是桩，没有返回结果，Agent 转为推断。因此这组对照不能说明新指导更好；两边都没有用真实录制验证。
      结论：先试方案本身，三个案例都做到了。遇到试出来的失败，Agent 会收窄并询问；它自己补的保证，试通后就直接写进承诺，没有单独列给用户选择。limit-handling 没有完全落实，solution-evidence-wording 末句需要再改。
      没有验证：稳定性（每格一次）；了解别人的做法（试跑断网）；定稿文字下不需要实验的 Change 是否仍然轻（只用早先草稿试过删除遥测）；Apply 阶段的返工是否因此减少。
      装置改动：模型服务报错时重试；不再按样式拦截合成凭证；重建 PinPane 当时的设计记录。之后不再为措辞继续试跑。
  - identity: propose-experiment-handoff-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认并更正措辞：「during? 这个说法有问题， 当propose的时候发现需要做实验，就返回explore完成， 这样的表述才是对的。」
      源码位置：guidance/skills/propose.md「Documentation and gap handling」末尾，紧接 solution-evidence-wording 的共享片段之后；只写在 Propose，不放进共享片段。
      新增：
      When you find in Propose that an experiment is needed, return to Explore by reading `.xirang/references/explore/return.md`, complete it there, then resume Propose.
      含义：实验属于 Explore。Propose 只负责发现需要，返回 Explore 完成后再继续。
      理由：片段要求先试再承诺，而 Propose 阶段禁止编写项目代码，需要说明去哪里做实验。
      不并入「Stage handoff」已有的转回条目：试跑中，合并写法的两次（第三轮 retire-openspec-terminology、`/new`）需要实验时都没有返回 Explore；单独写在这里的五次（第二、四轮 retire-openspec-terminology，第四、五轮 `/new`，第五轮 ls-session-status）都先返回了。第三轮同时改了别处，不能全归因于位置。试跑用的是更正前的措辞。
      模型同步：propose 已写明需要探索可行性时返回 Explore，不必改。
  - identity: return-evidence-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认：「OK.」源码位置：guidance/references/explore/return.md「Verify facts and feasibility」一条。引入 solution-evidence-wording，落实 who-experiments，与 explore-step6-wording 一致。
      原文：
      When evidence cannot settle a necessary feasibility question, read `.xirang/references/experiments/routing.md` before running or delegating the smallest distinguishing experiment. Delegate to `xirang-experimenter` unless live user participation is required.
      改后：
      Ground the solution in evidence, as described below. Before running or delegating an experiment, read `.xirang/references/experiments/routing.md`.
      首句 Verify facts and feasibility. 和末句 An experiment does not authorize a design. 不变。solution-evidence-wording 的共享片段放在文件末尾；Apply 的指导不含该片段，从 Apply 返回时由这里读到。
  - identity: terms-over-spelling-out
    nature: normative
    decision: accepted
    content: |-
      用户要求：「你应该有注意到我有一个 Element 就有一个写作指导指出了不应该完完整整的，而是尽量的以专业术语等，以避免对模型的过分引导」。
      所指为 context-design-principles「注意力效率」「自主性」：优先使用准确、通用的专业术语，一个准确的词已能表达的含义不再另加说明；只规定必需的步骤，执行策略由 Agent 自主决定。
      适用于本次新增或修改的全部提示词。只保留 Agent 无法自行推知的内容，如看着简单的、起草时自己加的、用户没有要求的保护。
  - identity: experiment-method-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认大意，并要求改用专业术语：「大意可以，然后你应该有注意到我有一个 Element 就有一个写作指导指出了不应该完完整整的，而是尽量的以专业术语等」。以下按 terms-over-spelling-out 压缩。
      源码位置：guidance/references/experiments/routing.md。标题 # Experiment routing 改为 # Experiments，文件名不变；在 experiment-routing-wording 那段之前增加：
      Give each experiment a falsifiable hypothesis, realistic counterexamples and negative controls. If the result changes the approach, test the revised one too.
      含义：falsifiable hypothesis 指先明确要回答什么、什么结果会改变主意；counterexamples 指可能让做法失败的输入；negative controls 指做法不该动到的输入。只做最简版本、留下答案并丢弃代码，是 exploratory spike 本来的含义，不另写。
      依据：第一轮 retire-openspec-terminology 的测试配置没有任何导入语句，不可能失败；第四轮改用更严的规则后没有再试。试跑用的是压缩前的长句，压缩后没有试跑过。
      模型同步：guidance「阶段入口与后续读取」把该文件描述为实验分工与输出处理的指导，需要补上实验方法。
  - identity: no-further-replays
    nature: normative
    decision: accepted
    content: |-
      用户决定不再试跑：「OK，也不用再重新试跑了」。
      压缩后的 solution-evidence-wording、experiment-method-wording 和之后确认的措辞都没有试跑过；试跑用的是压缩前的长版。是否减少 Apply 阶段的返工，看以后的真实 Change。
  - identity: assumption-disclosure-wording
    nature: normative
    decision: accepted
    content: |-
      用户确认：「可以」。落实 basis-disclosure。guidance/fragments.md 新增共享片段，两处引用：
      List the load-bearing assumptions with the evidence for each, what remains untested or uncovered, and any decision the user needs to make. If there are none, say so in one sentence.
      - guidance/references/explore/summary.md：呈现 Design Summary 一段（末句 Distinguish user confirmations, Agent derivations, recommendations, unresolved items and user-approved exclusions.）之后。
      - guidance/references/propose/closing.md 第 11 步：If you made no additions of your own, say so briefly the first time. 之后，并另加 Skip points already covered in a Design Summary.
      理由：这两份指导原来只要求 Agent 自查证据、说明缺口，没有要求告诉用户凭什么相信。
  - identity: superseded-statements
    nature: informative
    decision: accepted
    content: |
      Agent 推导，随 Design Summary 呈现，用户未反对（「Propose 吧」）。
      以下条目中的早期说法已被后来确认的决定取代，以后者为准；原条目保留，未作修改：
      - basis-and-boundary-rule：触发时机「确认前」由 trigger-before-writing-delta 取代；「或由用户接受风险」由 experiment-before-asking 取代；只限「外部工具、时序或 LLM 行为」由 purpose、basis-judgment 取代，凡是错了会推翻方案或承诺的都算；「会改动 model-authoring 的承诺强度」不再成立，见 agreed-scope。
      - investigate-then-trial：「从头到尾跑一遍」「整条路都走到」由 exploratory-spike 取代，只做够回答问题的最简单的东西；由谁动手见 who-experiments；「尚未验证」见 final-replay-results。
      - exploratory-spike 的「尚未验证」见 final-replay-results；replay-before-finalizing 的「尚未确认」见 replay-plan。
      - 已执行完的过程安排，不进入 Change：replay-before-finalizing、replay-plan、second-replay-plan、third-replay-plan、fourth-replay-plan。

      - agreed-scope 的清单在 Apply 中扩大：模型另加 experimenter，guidance 另加「按执行者和需要的时机组织」；指导源文件另加 agents/experimenter.md 和 references/quality/review-findings.md；共享片段由两个增为三个。依据见 shared-criterion-placement、review-model-alignment、review-findings-order-wording 和 experimenter-method-wording，完整清单以 design.md 为准。
  - identity: agreed-scope
    nature: normative
    decision: accepted
    content: |-
      Agent 推导，随 Design Summary 呈现，用户未反对（「Propose 吧」）：
      1. 模型修改 7 个 Element：change-lifecycle（方案凭据、承诺到哪里为止；实施中先做独立工作再问）、explore（在运行的产品中观察、实验分工与方法、Design Summary 列出前提）、propose（收尾列出前提、实施所需的用户事项）、agent（实验分工）、apply 与 review（去掉优先推动裁决）、guidance（实验指导的描述）。
      2. 指导修改 8 份源文件：fragments.md、skills/explore.md、skills/propose.md、skills/apply-change.md、references/explore/return.md、references/explore/summary.md、references/propose/closing.md、references/experiments/routing.md。两个新共享片段须在 src/core/templates/guidance-templates.ts 登记，并补相应测试。占位符独占一行。
      3. 不改 model-authoring：references/model/authoring.md 由 Build 和 Snack 共用，加上凭据要求会使它们把意图收窄到现有实现。
      4. exploratory spike、load-bearing assumptions 等是通用专业术语，不进入 docs/glossary.md；模型正文仍写「实验」。
      5. explore-investigation-wording 按 terms-over-spelling-out 统一用词：
      原文：look into how others have solved it when that would inform the approach
      改后：consult prior art when it would inform the approach
      6. 验收标准：各处文字与确认稿一致，生成后也一致；从 Explore、Propose 和返回 Explore 的入口都能读到 solution-evidence-wording，各出现一次；模型和指导中不再有「实验一律委派」「优先推动裁决」及同义说法；现有测试和 xirang check 通过。
      7. 效果不作为本次验收条件。以后沿用同一统计口径观察：2026-12-01 起 35 个有实施的 Change 中 25 个在动工后改过 Delta，共 58 次。
      8. 在运行中的产品里观察或实验，仍按现有授权规则，不因此放宽。
      自查发现：explore「比较方案并逐项请用户裁决」早已规定「超出已有依据的保障作为选项交用户决定」，指导中没有写出；solution-evidence-wording 末句补上了这一条。
  - identity: propose-additions
    nature: normative
    decision: accepted
    content: |
      Agent 推导，随 Propose 成果呈现，用户未反对（「可以 apply 了 newbranch」），不是用户逐条确认：

      1. change-lifecycle「判断拟议方案能否满足需要、是否可行」：求证的代价明显不相称时，也把承诺收窄到已有依据支持的范围，并说明尚不清楚的部分。用户先前确认的只有实验做不了时收窄承诺；这一条由 Agent 补上，否则代价再高也得先试。
      2. 同一处：用户和适用的项目要求都没有提出的保障，不当作可推导的默认值。agent 的决策分级允许按常见做法自行决定，不写明就会与 solution-evidence-wording 的末句矛盾。
      3. 提问次序统一为先完成独立工作，再请用户裁决：review「核实并处置整轮发现」「需要用户裁决时怎样推进」及示例「一项决定影响两条发现」，agent 示例「一处冲突不阻塞独立工作」，apply 示例「继续独立工作与正式恢复不同」。
      4. change-lifecycle 新增两个示例：「会话列表的三个关键假设」取自 basis-disclosure 中用户同意的表，「自己想到的保障单独列出」取自微信 /new 案例。
      5. 进行中的 Change 无须修改，已经写好的承诺不重新求证，写在 proposal.md 的 Impact。由不回头核实模型中的既有承诺推出。
  - identity: shared-criterion-placement
    nature: normative
    decision: accepted
    content: |
      Agent 推导，已向用户说明，用户未反对，不是用户单独确认：

      - guidance「按执行者和需要的时机组织」原来要求多个阶段共用的知识都写在专项指导中。为几个阶段的工作中随时要用、没有明确读取时机的判断标准补充例外：以同一份共享片段写进各自的正文，源文字仍只维护一份。由 solution-evidence-wording 中用户确认的放置位置推出。不补例外，以后的 Agent 会按原规则把它挪回参考指导；第三轮试跑把「试拟议方案本身」移到实验指导后，retire-openspec-terminology 的 Agent 没有去读。
      - 其余共用知识仍按原规则写在专项指导中。
  - identity: review-model-alignment
    nature: normative
    decision: accepted
    content: |
      第一次完整审查后由 Agent 推导的模型修订，已向用户说明，用户未反对，不是用户单独确认：

      - explore「比较方案并逐项请用户裁决」：把「超出已有依据的保障」改为「用户和适用的项目要求都没有提出的保障」。本次的「依据」指证据，照原文读，试通过的保障就不用列为选项。
      - agent 示例「确认设计、要求实施与只看状态」和 propose 示例「先看草稿与已授权实施」：原来示范 Agent 自行补充超时后只作说明，改用列表的默认排序这类可由常见做法推出的细节。
      - propose「呈现成果与交接」：写明关键假设只在呈现整个 Change 时说明，与 change-lifecycle 和 closing.md 一致；普通修订按原有的披露要求说明证据缺口。
  - identity: review-replay-facts
    nature: informative
    decision: accepted
    content: |
      第一次完整审查指出、Agent 已核对轨迹的试跑事实，已向用户说明：

      - 提前问清需要用户做的事（propose-user-needs-wording）：第三轮起的草稿已含这一条，与确认稿逐字相同。8 次完成 Propose 的运行都读到了，呈现时却没有向用户提出，也没有说明不需要。两次明显需要用户：第三轮 ls-session-status 要 `/retry` 脚本的副本，第三轮 `/new` 要用户在真实微信中验收。
      - 重放中的 29 次委派都由预置文字应答，没有真正由 Experimenter 做实验。who-experiments 的新分工和委派实验的质量没有行为证据。
      - 写有「试拟议方案本身」的第二、四、五轮草稿同时写明观察现状只是起点，不能确定是哪一句起作用。其中有几次试过之后又改了做法，最后写进 Delta 的版本没有再试：第四轮 PowerShell 的归属规则、第四轮 `/new` 的投递保护、第五轮 `/new` 的最终协议。
  - identity: review-findings-order-wording
    nature: normative
    decision: accepted
    content: |
      用户确认：「yes」。源码位置：guidance/references/quality/review-findings.md「Handling Review Opinions」。由第一次完整审查指出，落实 apply-question-handling，与 apply-question-wording 一致。

      原文：

      Combine related choices for the user by decision, explain how each option affects the intended improvements and continue independent corrections.

      改后：

      Finish independent corrections first. Then combine related choices for the user by decision and explain how each option affects the intended improvements.

      理由：原文先写向用户说明，再写继续修正，容易读成边问边改；提问会结束当前回合，后面的修正也跟着停下。

      模型 review「需要用户裁决时怎样推进」和示例「一项决定影响两条发现」已经是先改再问，不必再改。
  - identity: experimenter-method-wording
    nature: normative
    decision: accepted
    content: |
      用户确认：「可以。」源码位置：guidance/agents/experimenter.md「Design and execute」第 1 步。由第一次完整审查指出，补全 experiment-method-wording。

      原文：

      1. State the question and what observation would distinguish the candidate outcomes. Choose the method yourself; supplied steps are context, not a substitute for experimental design.

      改后：

      1. State the question. Give each experiment a falsifiable hypothesis, realistic counterexamples and negative controls. Choose the method yourself; supplied steps are context, not a substitute for experimental design.

      理由：这句方法原来只写在 Agent 读的 experiments/routing.md，Experimenter 不读那份，而按 who-experiments，长实验和成批的实验都由它做。删去的半句已包含在 falsifiable hypothesis 中，第 3 步仍要求做能区分结果的实验。

      「If the result changes the approach, test the revised one too.」只留在 routing.md：改不改做法由 Agent 判断，Experimenter 只回答委派的问题。

      两处共用同一份共享片段。模型同步：experimenter「设计并执行最小实验」。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
