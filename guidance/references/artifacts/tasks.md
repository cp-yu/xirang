---
purpose: Decompose implementation into executable, evidence-gated work units.
compilationRole: Goal-level implementation objectives and verification
  directions, with separate Required Corrections during Apply.
content:
  includes:
    - Goal-level implementation objectives, Contract references, verification
      directions, Required Corrections and task disposition.
  excludes:
    - New observable behavior, architecture semantics, repeated design
      rationale, and non-verifiable narration.
writePolicy: agent-authored
validation:
  - xirang validate --change <name>
---
When a goal list applies, Propose drafts goals for Apply. Each goal identifies an intended outcome and references the Contract Sections it delivers. Do not prescribe files, tests, test actions, commands, implementation steps, or ordinary technical ordering; Apply derives these from current repository evidence.

**Required structure:**
- Use one `## Goals` section with one or more `- [ ] G<n>: <goal>` entries.
- Each goal MUST include one or more nested `Contract: `<identity>` / Section "<title>"` references and one `Verify:` line stating what the referenced Sections leave open — which part this goal delivers, results of the change itself (removal, migration, behavior that must stay unchanged), or combined and environment-specific results. Do not restate the Contract.
- Every ADDED, MODIFIED or REMOVED Delta Section that needs implementation MUST be referenced by a non-skipped goal. For a removed Element with a Formal Contract, a non-skipped goal MUST reference at least one of its Formal Sections. A goal that references a removed Section or Element MUST state in its Verify that the removed behavior no longer occurs.
- Encode ordering only when explicitly confirmed by the user; ordinary technical dependency order belongs to Apply.
- If target behavior is absent from the Contract, repair the Contract before adding or changing a goal.
- Keep `proposal.md`, `design.md`, and `tasks.md` distinct: scope, key decisions, and goals with verification directions respectively.

For a coverage warning, check the current commitment against recorded skips. Add the responsible goal or missing reference for required work. If the user cancelled a goal, reconcile the target with that decision; if they skipped only verification, assess the remaining evidence. Ask the user when it is unclear whether a commitment still applies.

**Conversion rules:**
- Goal prose follows `proseLanguage` when configured; structural labels remain canonical.
- Derive goals from the confirmed target semantics. Draw goal boundaries by observable outcome, not by Section or Acceptance Case count; one goal may deliver several Sections.

**During implementation:**

For a Change marked `formation: implementation-first` in `.xirang.yaml`, tasks.md is optional. When follow-up needs tracking and there are no goals, create just a nonempty `## Required Corrections` section. Where goals exist, keep the ordinary structure above.

Add corrections under one optional `## Required Corrections` heading as `- [ ] R<n>: <correction>`. Use a unique decimal number without leading zeros within each group. Keep task and field markers in real Markdown list items, not paragraph continuations. Markers inside code and comments are examples, not tasks. A correction can address both code and artifacts without changing who may edit them. Contract references and a single Verify are independently optional for corrections; use the goal field format when present. Verify the applicable behavior even when these fields are absent.

During Apply, refine goals and Required Corrections into subtasks as needed to track work, not to log execution. Split a subtask into siblings rather than nesting further.
Subtasks need not cover the entire parent task, so completing them all does not establish parent completion.
Skip work only on the user's explicit decision. Record the reason under `Skip`. Subtasks skipped with their parent inherit its reason.

Indent each subtask checkbox and description under its parent. Leave pending work `[ ]`; mark it `[x]` only with implementation and applicable verification evidence. Keep completed subtasks when cancelling a parent. Mark the parent and each pending subtask `[-]`. A separately skipped subtask needs its own nested `- Skip: <reason>`. Keep the original Contract and Verify fields on skipped items as history. Check their format; only non-skipped tasks must resolve their references in the formal or expected model. Skipping a subtask leaves the parent’s obligations intact. When skipping would leave target semantics unimplemented, revise the Change through Propose so that its target semantics match what is implemented.

## Template

## Goals

- [ ] G1: Show bulk-validation progress only in interactive runs
  - Contract: `validation-commands` / Section "选择、输出与预览"
  - Verify: Covers bulk validation only; validation results and exit codes stay unchanged in both modes.

## Required Corrections

- [ ] R1: Keep progress off redirected output
  - [-] Check the Windows terminal
    - Skip: The user excluded this terminal check.
