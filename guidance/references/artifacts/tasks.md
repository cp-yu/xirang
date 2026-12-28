---
purpose: Organize and track the work needed to deliver the intended improvements.
compilationRole: Define implementation goals, their completion criteria and verification directions, and track Required Corrections.
content:
  includes:
    - Implementation goals, Proposal, Design and Contract references, verification directions, Required Corrections and task disposition.
  excludes:
    - New observable behavior, architecture semantics, repeated design rationale and non-verifiable narration.
writePolicy: agent-authored
validation:
  - xirang check <name>
---
Every Change requires `tasks.md`.

Start with the improvement goals in `proposal.md`. Use `design.md` and the Expected Semantic Model to identify the implementation and verification work for this Change. Include work already done for these improvements, even before the Change was created. Distinguish it from existing capabilities the solution simply reuses.

Organize this work into implementation goals, each with a clear, verifiable outcome. Group the work by outcome, not by progress, even when several components contribute. A goal may serve several improvements.

In Propose, draft new goals as pending and assess their completion during Propose Review. Leave concrete files, test actions, commands and ordinary technical ordering to Apply. Preserve an order the user explicitly requires and record that constraint in the proposal or design.

When revising `tasks.md`, preserve existing goals and their dispositions, corrections, refinements and skip decisions. If a completed goal still holds, give additional scope its own goal.

### Implementation goals

Start with `## Goals` and one or more `- [ ] G<n>: <goal>` entries, or use `## Goals: none` only when there is no implementation or verification work to record, past or pending.

Include one or more nested references to what each goal delivers. Use any combination of:

- `Proposal: <improvement goal>`
- `Design: <solution, decision, or constraint>`
- ``Contract: `<identity>` / Section "<title>"``

Make each reference specific enough to locate the relevant content.

Include exactly one `Verify:` line stating what to check to establish the goal's completion. Within the goal's scope, address conformance to requirements, fitness for intended use, or both. Refer to applicable acceptance criteria and evidence requirements rather than repeating them. Include relevant combined results, migration outcomes and behavior that must be preserved.

If no reference fits, check whether the work is necessary. Address any omission in the relevant artifact before adding or changing a goal.

Use `Contract:` references in non-skipped goals to cover:

- Every ADDED, MODIFIED or REMOVED Delta Section that requires implementation.
- At least one Section of each removed Element in the current Semantic Model, if the Element has a Contract and its removal requires implementation.

When the Change removes behavior, state in `Verify:` how to confirm that the behavior no longer occurs.

For a coverage warning, check the current commitment against recorded skips. In Propose, add the responsible goal or missing reference for required work. If the user cancelled a goal, reconcile the target with that decision; if they skipped only verification, assess the remaining evidence. Ask the user when it is unclear whether a commitment still applies.

### Required Corrections and subtasks

After either goals declaration, Apply may track corrections under one `## Required Corrections` heading with one or more `- [ ] R<n>: <correction>` entries. A correction can address both code and artifacts without changing who may edit them.

For corrections, references and a single `Verify:` line are independently optional. Use the same field formats as for implementation goals. Verify the applicable behavior even when these fields are absent.

Use a unique decimal number without leading zeros within each group. Keep task and field markers in real Markdown list items, not paragraph continuations. Markers inside code and comments are examples, not tasks.

During Apply, refine goals and Required Corrections into subtasks as needed to track work, not to log execution. Indent each subtask checkbox and description under its parent. Split a subtask into siblings rather than nesting further.

### Task disposition

Leave pending work `[ ]`; mark it `[x]` only with implementation and applicable verification evidence. Resolve all pending subtasks before marking the parent complete. Subtasks need not cover the entire parent task, so completing them all does not establish parent completion.

Skip work only on the user's explicit decision. Mark it `[-]` and record a reason under it with `- Skip: <reason>`. When cancelling a parent, keep completed subtasks and mark each pending subtask `[-]`; these inherit the parent's reason. A separately skipped subtask needs its own reason.

Keep the original references and `Verify:` fields on skipped items as history. Check their format; only non-skipped tasks must resolve their `Contract:` references in the current Semantic Model or the Expected Semantic Model. Skipping a subtask leaves the parent’s obligations intact.

If skipping work would leave an improvement goal or a binding requirement unmet, resolve the conflict with the user and revise the Change through Propose as needed.

## Template

## Goals

- [ ] G1: Show bulk check progress only in interactive runs
  - Proposal: Interactive check progress
  - Design: Terminal detection
  - Contract: `check-command` / Section "选择与输出"
  - Verify: Check progress visibility in both modes and confirm check results and exit codes stay unchanged.

## Required Corrections

- [ ] R1: Keep progress off redirected output
  - [-] Check the Windows terminal
    - Skip: The user excluded this terminal check.
