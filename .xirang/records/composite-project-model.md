---
entity: decision-record
semanticModelFingerprint: 9624c7af4fd3f431e3e9e2a0ddfae086060762d93a2c82b80aedb4a42802de2a
baseCommit: bbc8c206b8f5520180c8cec380e8e0faad6a2fe4
---
schemaVersion: 6
context: change
entries:
  - identity: composition-goal
    nature: normative
    decision: accepted
    content: |
      一个产品的多个子项目组合在同一个 Semantic Model 中，在根上看到完整架构，按子项目的 Element 查看局部。
      范围已随 single-directory 缩小：不支持子项目带着自己的模型加入多个产品。用户最初的表述：“我觉得想要的有点类似于semantic model的组合框架一样。在一个位置放根源，声明链接到其他位置。根源可以看到完整的内容。其他位置可以看到局部的。change归档放两边。产品多个项目组合可以实现自由组合。”
  - identity: bidirectional-declaration
    nature: normative
    decision: excluded
    content: 用户曾要求根源与成员双向声明（“肯定是要双向声明的，不然可能有问题。”）。采用 single-directory 后没有独立的成员模型，不再适用。
  - identity: archive-both-sides
    nature: normative
    decision: excluded
    content: 用户曾要求“change归档放两边”。采用 single-directory 后，Change 只归档在产品的 .xirang 中。
  - identity: declaration-semantics
    nature: normative
    decision: excluded
    content: 根源与成员两侧声明各写什么，随 bidirectional-declaration 不再适用。
  - identity: synchronization
    nature: normative
    decision: excluded
    content: 模型内容只在一个 .xirang 中，随 single-directory 的采用而不再需要同步或软链接。各检出之间由 Git 管理。
  - identity: archive-content
    nature: normative
    decision: excluded
    content: 成员侧归档内容的选择，随 archive-both-sides 不再适用。
  - identity: delivery-stages
    nature: normative
    decision: excluded
    content: 多模型组合的分阶段安排，随 single-directory 的采用而不再需要。
  - identity: composition-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-30 用 CLI 0.3.2 和临时原型实测：
      - 两个成员都有 project.root 时，直接合并报 IDENTITY_DUPLICATE；加命名空间后通过，含息壤自身 67 个 Element 的模型也通过。
      - 涉及两个成员的一份 Semantic Delta，整体交付与按归属拆分交付后再组合，导出的模型一致。只测了 Section 的 MODIFIED。
      - 成员引用另一成员的 Element 时，成员单独校验失败。成员删除被根源关系引用的 Element 时，成员自身校验通过，组合后的校验失败。
      - model/ 目录、分区内子目录和单个文件换成软链接，都被当前 CLI 拒绝。
      - 指向同仓库子目录的相对路径在 worktree 中仍可解析；指向相邻仓库的相对路径在 .worktrees/<change>/ 中失效。
      - 子目录项目运行 quality baseline 报 “is not a checkout root directory”，交付时还会把本 Change 自己的未提交文件误判为外部改动。
      - birdRepllent 的三个仓库把同一个 LoRa 子模块固定在三个不同提交。
  - identity: worktree-support
    nature: normative
    decision: accepted
    content: |
      必须支持多个 Change 在各自的 worktree 中同时进行，并能从 Git 历史的不同时间点开始。用户原话：“不太行，实际上还要处理 work tree 的情况”；“有个问题，怎么做到worktree，同时多个change呢？甚至支持git版本管理，多个时间点开始呢？”
  - identity: member-location
    nature: normative
    decision: excluded
    content: 成员位置与检出绑定规则只服务于多模型组合，随 single-directory 的采用而不再需要。
  - identity: worktree-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-30 用临时仓库和组合原型实测，覆盖组合读取与校验，不含完整的 Apply 和 Archive：
      - 同一仓库：两个 Change 的工作树各自读到自己的成员内容，main 不受影响。
      - 相邻仓库且固定读取原始位置：Change A 未合并的内容出现在 Change B 和 main 的全貌中，校验仍全部通过。
      - 相邻仓库且每个 Change 绑定专用检出：相互隔离。
      - 相邻仓库分别合并：Change 同时新增和删除被根源引用的 Element 时，先合并哪一边，中间状态都校验失败。
      - submodule：根源的一次提交同时更新关系和成员版本，提交前后校验都通过。
      - submodule 在新工作树中为空，须运行 git submodule update --init。git worktree remove 不加 --force 会被 Git 拒绝；加 --force 后，未推送的成员提交丢失，主检出随后无法取得该提交。
  - identity: single-directory
    nature: normative
    decision: accepted
    content: |
      一个产品只有一个 .xirang，子项目是模型中 Project Root 下的 Element，子项目位置不放息壤内容。同仓库产品使用现有能力。
      用户提出：“或者更简单的，其实不用管理。因为可以放到一个处理目录。然后agent知道应该去哪里处理。一个目录就够了，项目位置不需要有xirang内容。或者只有skill，索引过去semantic model。好像也可以？”Agent 说明须放弃双向声明、归档放两边和跨产品的自由组合后，用户答复：“但目录ok”（指单目录）。
  - identity: single-directory-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-30 用 CLI 0.3.2 在临时仓库实测，未改代码：
      - 同一仓库：两个 Change 各用一个工作树，依次完成基线、改动清单、交付、合并和工作树清理，合并后 main 的模型校验通过。未包含独立审查。
      - xirang model show-outline <子项目 Element> 只显示该子项目的分支。
      - 在子项目目录运行 CLI 会报错，并提示含 .xirang 的上级目录。
      - 代码在被忽略的独立仓库时，改动清单漏掉代码改动且不提示，工作树中也没有代码。
      - 代码在 submodule 时，改动清单只列出 submodule 一项；git diff --submodule=diff 可以看到具体改动。
  - identity: check-before-merge-back
    nature: normative
    decision: accepted
    content: |
      合回前先并入目标分支并检查的要求写入 docs/multi-repository-agent.md，不修改内置的 archive-after.md。单仓库仍没有这项检查：两个 Change 各自通过时，合并后模型可能失效而 Git 不报冲突。
  - identity: parallel-change-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-30 用 CLI 0.3.2 在临时仓库实测，未包含独立审查：
      - 从不同提交开始的 Change 修改不同 Element，或同一 Element 的不同 Section，都能自动合并，模型校验通过。
      - 修改同一 Section 时，Git 报告冲突。
      - 一个 Change 删除 Element，另一个新增对它的引用：各自交付成功，Git 合并无冲突，合并后 main 的模型校验失败（ELEMENT_REFERENCE_UNKNOWN）。现行 Git 扩展的指导在合并后不校验模型。
  - identity: multi-repository
    nature: normative
    decision: accepted
    content: |
      息壤正式支持多个独立 Git 仓库共用一个 Semantic Model。用户原话：“必须独立。因为我需要为这个用户场景构建方案。确实有可能多git仓库一个semantic model，这个场景合理的。”此前的场景说明：“a是semantic model b c是分开实现的两个仓库。”
      Agent 当时给出的选项是“必须独立：用上面的 submodule 方案，我把这些步骤和上次的‘合回前先检查’合成一段指导，再请你确认措辞”。据此采用：
      - A 保存唯一的 .xirang，用 submodule 固定 B、C 的提交；A 的提交是产品版本的唯一依据。B、C 不放息壤内容。
      - 开工时为 Change 建立 A 的工作树，再从 A 中的 B、C 检出各拉一个工作树放入对应位置，起点为 A 所记录的提交。
      - A 归档后，先合并并推送 B、C，再更新 A 所固定的提交，最后合回 A。
  - identity: multi-repository-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-30 用 CLI 0.3.2 和 Git submodule 在临时仓库实测，未改 CLI，未包含独立审查：
      - 一个 Change 同时修改 B 和 C，两个 Change 从同一旧提交并行，均完成交付和合并。
      - B 已合并推送而 C、A 尚未合并时，A 的 main 仍使用原来的 B、C 提交。
      - 两个 Change 都改 B 时，不先合并 B 就合回 A，Git 报告 submodule 冲突；先合并 B 再更新 A 则通过。
      - 从旧提交建立工作树，得到当时的模型和当时的 B、C 代码。
      - B、C 使用关联工作树时，先移除它们再移除 A 的工作树，不需要 --force，B 的提交保留。这取代了 worktree-evidence 中 submodule update --init 方式的清理问题。
      - 改动清单只列出 b、c 两项，具体改动要用 git diff --submodule=diff 查看。
  - identity: multi-repository-review-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-30 用 CLI 0.3.2 实测：
      - 整体审查的委派、打开、导入，提前局部审查的委派，以及可写优化的恢复都可用。B 有未提交改动时，导入报 CHECKOUT_DIRTY。
      - Reviewer 现用的 git diff <baseCommit> HEAD --name-only 只列出 b，不列内部文件。
      - 独立检出中 B 默认为空，补入后状态干净。
      - 并入 A 的 main 后，c 停在旧提交，git submodule update 后恢复一致。
      - B 压缩合并并删除分支后，A 历史中的审查提交在 B 的远端不可达，git push --recurse-submodules=check 拒绝推送；保留分支后通过，只打标签仍被拒绝。
      - B 自带 submodule 时逐层补入可用，由内到外移除不需要 --force。
      - 未测：branch 和 none 隔离方式、Windows、真实的托管平台 PR、由真实 Agent 按指导执行。
  - identity: support-boundary
    nature: normative
    decision: accepted
    content: |
      息壤推荐并负责一种可靠的多仓库形式，其他摆法不拦，也不保证。用户原话：“所以这里假定了一个工作形式，也是推荐的工作形式，完全散乱的行为由用户自己负责。我们只负责这个相对可靠的 submodule 形式？同时加强了需要有git的假设。”对下列边界答复“感觉可以”：
      - 单仓库，子项目是子目录：完整流程。
      - A + submodule，使用工作树：完整流程。
      - A + submodule，不使用工作树：也须覆盖。用户原话：“这个也需要覆盖吧，不使用worktree也是常见的情况。”
      - 相邻仓库、被 A 忽略的仓库、软链接等：模型可用；这些代码的版本对应、改动清单、审查范围和合并由用户负责。
      单仓库对 Git 的要求不变：Apply、Quality 和交付本来就需要 Git。多仓库新增的前提是，Change 要改的代码须在 A 的检出之内。
  - identity: multi-repository-documentation
    nature: normative
    decision: accepted
    content: |
      README 增加多仓库使用形式，链接到 docs/ 中新建的指导文件。散乱形式不在审查和交付范围内的提醒只写在该文档，不写进 Agent 指导，CLI 也不检测。
      用户原话：“然后readme中增加这个多仓库使用形式，链接到docs/ 创建一个指导文件。提醒放到文档就可以了。因为不会影响正常的使用。”
  - identity: changed-files-submodules
    nature: normative
    decision: excluded
    content: |
      不修改 xirang quality changed-files 和 Reviewer 提示词，改由 Agent 按文档运行 git diff --submodule=diff 查看 submodule 内部改动。曾确认的展开方案做过原型并通过相关的 60 个现有测试。在 A 中执行 git diff -- b/one 会返回空且不报错，以后若重新采用，输出须给出 submodule 的起止提交。
  - identity: single-checkout-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-30 用 CLI 0.3.2 实测 branch 和 none 两种方式：基线、整体审查的委派与导入、交付、合并 B、更新 A 均可用。
      - submodule 检出后默认不在分支上。直接在其中提交，再运行 git submodule update，代码退回 A 所记录的版本，该提交不属于任何分支。先建分支则保留。
      - 切换 A 的分支不会切换 B 的代码，须再运行 git submodule update；切回 Change 时还须让 B 回到自己的分支。
      - none 方式没有隔离记录，现行 archive.after 指导直接结束，B 的提交仍停在未合并的分支上。
      - B 的检出不在 A 所记录的提交时，记录基线被拒绝。
  - identity: submodules-guidance
    nature: normative
    decision: accepted
    content: 用户确认的 submodules.md 正文移入 docs/multi-repository-agent.md，不作为内置指导安装。增加了查看 submodule 内部改动的命令和合回前检查。
  - identity: submodules-guidance-evidence
    nature: informative
    decision: pending
    content: |
      2026-12-30 按上述草稿的命令逐条执行，B 带有嵌套的 submodule：worktree、branch、none 三种方式，以及 B 经 PR 压缩合并的情况，都完成交付、合并和推送，模型校验通过，全新克隆的代码与主检出一致。
      移除 submodule 的工作树后若不重建空目录，Git 会拒绝移除外层工作树。
      submodule.recurse 为 true 时，切换分支会丢弃 submodule 中未提交的改动，没有提示。
      未测：Windows、真实托管平台的 PR、由真实 Agent 按指导执行。
  - identity: validation-scope
    nature: normative
    decision: accepted
    content: |
      真实 Agent 按指导执行的试用、Windows 和真实托管平台的 PR 不作为本次的前置条件，使用中出现问题再处理。用户原话：“这样可以。后面具体使用有什么问题再处理就可以”。
  - identity: git-guidance-entry-points
    nature: normative
    decision: excluded
    content: |
      不在内置的 apply-before.md 和 archive-after.md 中增加 submodule 入口。用户原话：“1 2修改不用，因为我不会用到，写到readme是给想要用的人知道原来可以这样用,可以看到docs那个文件。”
  - identity: change-scope-exclusions
    nature: normative
    decision: pending
    content: |
      Agent 推导，不纳入本次：feynman-helper 等项目的旧格式模型迁移；Edera 两个扩展并入根模型；子目录自带 .xirang 的支持；CLI 自动执行 submodule 的 Git 操作；检测散落在 A 检出之外的仓库。
  - identity: documentation-only
    nature: normative
    decision: accepted
    content: |
      多仓库是可选用法，只由文档提供，不建 Change，不改 CLI、内置指导和 Semantic Model。用户原话：“那其实回合前检查可以放到文档中，让用户查看的时候知道怎么操作。文档可能需要两个，一个是配置准备，一个是让agent跟着做的。cli就不需要修改，那其实不需要change了都。你前面说的cli修改支持submodule递归，改为agent手动执行，现在这个意思是这样？”
      落实为 README 一段、docs/multi-repository.md（配置准备）和 docs/multi-repository-agent.md（Agent 照做）。
structure:
  elements: []
  relationships: []
  relationshipKinds: []
