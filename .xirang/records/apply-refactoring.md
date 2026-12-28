---
change: apply-refactoring
entity: decision-record
semanticModelFingerprint: 78693766073756ab66b8cdbd579e0ce26660f307283e010c959c0a310c2f78e4
baseCommit: a237cddc5b7a9627a2b4f8b7294ee57657edf2b7
---
schemaVersion: 5
context: change
entries:
  - identity: refactoring-during-implementation
    nature: normative
    decision: accepted
    content: |
      用户选择 B「有益时重构」：即使直接写也能实现，只要重构能让本次实现、验证或修正明显更简单、更可靠，就可以自主进行。
      这是 Apply 中实施者选择实现方法的权限，可以在写功能之前、实现过程中或修正时行使。重构本身保持可观察行为，不借重构改变已确认的行为、设计决定或突破用户明确限定的范围。
  - identity: optimization-boundary
    nature: normative
    decision: accepted
    content: |
      用户确认 C 所指的工作由 Optimization 负责：遇到值得改善的已有代码，但对当前工作没有直接帮助时，不在实施中顺手重构，留给完整审查的发现处理后的可选优化判断。
  - identity: motivation-and-example
    nature: informative
    decision: accepted
    content: |
      用户举例原文：
      比如.xirang/changes/archive/2026-12-23-record-interaction-and-fidelity/这个附近的修改，我记得当时就让它重构了，重构之后更好编写
      这个和opt好像有点关系，不过有的时候实现之前就是和重构
      Agent 的分析：只允许非重构不可时再做，容易让实施者继续在不合适的结构上打补丁。等到完整审查之后再做，也无法降低这次编写的难度。若仅因碰巧遇到就改，则容易扩大范围。
      历史依据：7df9876e0 提取文件名问题判定，563f87478 让创建与改名共用重名错误处理。该 Change 没有执行 Optimization。这两个提交同时包含诊断行为的改变，能说明结构调整发生在实施与修正中，不能证明当时的对话或先后操作。
  - identity: preparatory-refactoring-term
    nature: normative
    decision: accepted
    content: |
      在 guidance/references/apply/implementation.md 选择实现方法的指导中使用 Preparatory Refactoring（预备性重构）指先重构再做需要的改动。重写原句「Choose an efficient implementation that fulfills the goal.」，而非在原句后追加说明。
  - identity: implementation-guidance-wording
    nature: normative
    decision: accepted
    content: |
      用户确认将 guidance/references/apply/implementation.md 的 Implementation Discipline 中「Choose an efficient implementation that fulfills the goal.」整句替换为以下原文，保留原列表项位置：
      Choose an approach that achieves the goal efficiently. You may use Preparatory Refactoring or refactor as you go when doing so would make implementation, verification or correction significantly easier or more reliable. Leave incidental cleanup to Optimization.
  - identity: evaluation-criteria
    nature: normative
    decision: accepted
    content: |
      用户确认本次改进的验收标准：
      - 直接实现可行，但先重构能明显降低复杂度：Agent 能自主选择先重构，无须额外请示或等待 Optimization。
      - 实现、验证或修正过程中发现结构妨碍当前工作：Agent 能适时调整结构，保持应当保留的行为。
      - 发现附近代码有改善空间，但对当前工作没有直接帮助：Agent 不顺手扩大修改范围，留给 Optimization。
      不以重构次数增加作为成功标准。我们给予的是判断权，直接实现更合适时，不重构同样是正确的选择。
  - identity: evaluation-model-and-comparison
    nature: normative
    decision: accepted
    content: |
      按用户最新指定，本次行为对照实验的改前和改后两组都使用 llmgw/gpt-6.2-sol，保持其他设置一致。对照修改前后的实际行为、代码成果、返工及执行成本，不能仅凭提示词中出现了重构一词就判定有效。
  - identity: evaluation-scenario-sources
    nature: normative
    decision: accepted
    content: |
      用户同意本次实验的选材原则：至少选一个真实历史案例，再用人工构造的配对场景补足覆盖。具体案例允许 Agent 自行寻找和设计，不把某个特定例子写死为验收要求。
  - identity: original-session-lead
    nature: informative
    decision: accepted
    content: |
      用户提出的历史线索原文：「然后我觉得可以使用我提出问题的那个会话对应的历史情况 、」。用户确认指的是 record-interaction-and-fidelity 合并后紧接着的 delta-changed-fields-only。Pi 会话 01a2a17f-d24f-748d-b127-75f42855242c 第 504 行，2026-12-23 20:22:24（UTC+8）用户原话：「需要注意历史实现可能有问题， 同时对应的semantic model可能有过分要求。看情况重构」。
      Agent 核实：实施基线 bb3d5cadb。MODIFIED 从整项替换改为只改显式字段。提醒时常规回归已通过，还没有提交和送审。提醒前已在查 readOnlyTarget 的调用；之后第 515 行的操作删除了无调用的旧路径，交付重试也不再为 MODIFIED 重复合并字段。两者和功能一同提交于 50306bf6a，未另行执行 Optimization。不能据此把重构归因于提醒，也不能当成先重构后写功能的实例。
      回放依据：第 396、412 行的 Git 差异可从基线分别还原 src/core/change-compiler.ts 与 src/core/model/delta.ts 的阶段性版本（文件对象前缀 f73f86bcc、1059f6759），后者在第 484、494 行还改过。未取得提醒时整个工作区的独立快照。若仅按关键条件构造则注明为改编。
  - identity: original-session-replay
    nature: normative
    decision: accepted
    content: |
      本次行为对照优先用 delta-changed-fields-only 会话验证实施过程中的自主判断。尽量恢复用户提出重构建议之前的状态，保留当时的需求、设计、实施进度和已有验证结果。新旧指导两组都拿掉用户那句提醒，不让 Agent 看到后续提交或答案。Preparatory Refactoring 另选场景验证。具体案例仍以可重放性和覆盖为准。
  - identity: modest-behavioral-expectations
    nature: informative
    decision: accepted
    content: |
      用户对效果的预期原文：「实际上现在很多时候不会重构， 模型没有那么高的自主性，这也是人工训练的结果。 我们增加这个不应该有太高的预期。」这是用户的使用观察和对成因的判断，不是本次对照已验证的结论。本次明确授予选择权，不要求模型每次都选择重构。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
