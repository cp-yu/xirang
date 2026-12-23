---
entity: decision-record
semanticModelFingerprint: 88fc2d771d2bd0f116b076e73eeb1b3291aaf349668a868facd54b204f77d822
---
schemaVersion: 5
context: change
entries:
  - identity: isolation-background
    nature: informative
    decision: accepted
    content: |
      contract-syntax-simplification 的首次独立 Review 中，Reviewer 想在副本里验证 `xirang archive`。`git clone --local` 因跨设备硬链接失败，后续命令未用 `&&` 连接，归档实际在实施检出中执行；Reviewer 自行还原，未发现实际损失。
      现有权限只靠提示词约束。CLI 仅允许 `early-partial` Review 使用独立 detached 检出，其他 Review 与 Optimization 必须在实施检出中进行（`src/core/quality/assignments.ts` 的 `verify`）。2026-12-07 的设计 D6 作此区分时，依据是 Agent 审查期间是否需要继续修改项目，未考虑 Subagent 误写。
      用户目标：无论 Agent 处理时还是 Subagent 返回时，工作环境都尽可能干净；Agent 不会动到 Subagent 的环境，Subagent 也不会误改实施检出。
  - identity: reviewer-worktree
    nature: normative
    decision: excluded
    content: |
      不为所有 Review 改用独立 worktree；`early-partial` 之外的 Review 仍在实施检出中进行，直接使用现成依赖。
      该方案曾由用户提出并确认，后经用户质疑收益、Agent 复核后撤回，用户认可缩小范围。
      理由：关键词检索 54 个归档 Change 的 531 条审查意见，只找到一次误写，且未发现实际损失（未披露的误写无法由此排除）；而每次委派都要承担创建、清理、环境准备等成本，并需修改 CLI 校验与多处模型。回到工作目录执行命令会抵消隔离；由 Agent 搬运命令和输出则损害上下文，用户明确不接受。
      再次发生误写，或确需边审边改时，可重新考虑。
  - identity: optimizer-worktree
    nature: normative
    decision: excluded
    content: |
      Optimizer 维持在实施检出中工作，不改用 detached worktree 加 `git merge --ff-only`。
      该方案曾由用户选定，随 Reviewer worktree 方案一并撤回，用户认可缩小范围。未发现 Optimizer 误写的记录，合并、恢复与导入校验的改动成本与收益不相称。
  - identity: archive-detached-guard
    nature: normative
    decision: excluded
    content: |
      不在 `xirang archive` 中增加对 detached 检出的检测或拒绝。
      用户理由：该次事故是特殊事件，当时的 Change 涉及 Archive 的修改，Reviewer 才需要验证归档；大部分情况下没有见到 Reviewer 使用 `archive`。
  - identity: reviewer-disposable-copy
    nature: normative
    decision: accepted
    content: |
      用户确认：只在 `guidance/agents/reviewer.md` 的检查规则处补一句，并同步 Reviewer 的模型承诺。
      行为意图：会修改项目的检查在项目外的独立副本中执行，副本就绪后才执行。
      理由：事故是执行失误而非设计缺陷。Reviewer 本就打算使用副本，但副本创建失败后命令仍继续执行；现有提示词只说不能改项目，未说明需要改动才能验证时的正常做法。
      不规定误改后的恢复方式，取代此前“停止并报告、不自行恢复”的要求：Reviewer 在事故中已主动披露，导入时也会检查受跟踪文件是否干净。
      局限：仍是提示词约束，只能降低再次失误的概率。若再次发生，再考虑机制上的隔离。
  - identity: reviewer-disposable-copy-wording
    nature: normative
    decision: accepted
    content: |
      用户确认的措辞，接在 `Run only checks without real-world side effects.` 之后：
      Run checks that would modify the project in a separate copy outside it, and only once that copy is ready.
      模型承诺的主体措辞：会修改项目的检查在项目外的独立副本中执行。
  - identity: reviewer-in-place-edits
    nature: normative
    decision: excluded
    content: |
      不允许 Reviewer 在工作目录中临时修改受跟踪文件后再还原。
      用户曾提出委派前已有提交、可借助 Git 恢复；随后请 Agent 按自己的判断给出方案，并认可不放开。
      理由：没有证据表明 Reviewer 缺少该权限；放开需另行处理还原范围（`.quality.json` 可能有未提交的已导入意见）、并行 Reviewer 共用检出，以及不受 Git 跟踪的 Exchange。
  - identity: reviewer-write-scope-wording
    nature: normative
    decision: accepted
    content: |
      用户确认：`guidance/agents/reviewer.md` 第 14 行的写入限制限定为项目内，使项目外的独立副本不与之冲突。措辞：
      Within the project, write only your opinion and your own working files, under the Exchange.
  - identity: direct-edit-without-change
    nature: normative
    decision: accepted
    content: |
      用户要求只改 `guidance/agents/reviewer.md` 的这两处，直接修改，不走 Change 流程。
structure:
  elements: []
  relationships: []
  elementKinds: []
  relationshipKinds: []
