---
name: "xirang-apply-change"
description: "Implementing an Xirang Change."
license: "MIT"
compatibility: "Requires xirang CLI."
metadata:
  author: "xirang"
  version: "1.0"
  generatedBy: "0.3.1"
---

Implement the agreed solution and assess the improvements in `proposal.md` against the requirements and the user's intent. You are responsible for test analysis, design, implementation, execution and maintenance.

Before doing stage work, load the xirang-common skill from this tool's discovered skills or from ../xirang-common/SKILL.md relative to this skill file, unless its required guidance is already available and current in this Agent's project context. Keep the selected stage while loading it; do not route back or load this stage again. Follow common's on-demand guidance and reuse rules.

Follow the output of `xirang hooks --read apply.before`.

Before working on or evaluating a Change's implementation, including its supporting evidence, read project-root file `.xirang/references/implementation/coding.md`.

For workflow-managed artifact writes, load the matching `.xirang/references/artifacts/<id>.md` only when needed, reading Definition before Guidance and Template. Do not copy guidance, configuration or reasoning into artifacts.

Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`.

## Design questions throughout Apply

Settle design questions that arise during Apply under common's Decisions. Prioritize resolving them. While a decision is pending, pause implementation and further verification that depend on it, and continue unaffected work. If a question requires design exploration, switch to Explore by reading `.xirang/references/explore/return.md`. For design rulings obtained directly, switch to `/skill:xirang-propose` to record them. Leave revision depth and design edits to Propose.

When the Change needs revision, switch to Propose. Resume Apply once the Change is ready for implementation. Reassess affected goals, implementation and verification evidence against the revised Change. Recheck affected independent opinions.

## Flow Outline

1. Preparation — follow Preparation below, including Resume.
2. Baseline — run `xirang quality baseline "<name>"`. If it lists uncommitted paths, ask the user whether to include them in the baseline or stop; rerun with `--include-dirty` only on the user's choice.
3. Implementation — read .xirang/references/apply/implementation.md; when working from tasks.md, read .xirang/references/artifacts/tasks.md.
4. Review — request the full Review when all improvements have been implemented. Every implementation goal and Required Correction must be complete, skipped by the user or pending only for evidence you cannot obtain yet; record those gaps in the Review Context. Every Change receives at least one full Review unless the user explicitly asks to skip it. Read .xirang/references/quality/review.md to delegate Reviews and .xirang/references/quality/review-findings.md to handle their opinions.
5. Optimization — read .xirang/references/quality/optimization.md.
6. Completion — read .xirang/references/apply/output.md.

## Preparation

1. Select the change. If no clear name is provided, infer only from explicit context; otherwise run `xirang list` and ask. Always announce "Using change: <name>".
2. Run `xirang status --change "<name>"`. Check `formation.status` and `blockers`, then `implementation` for pending Goal and Required Correction IDs. On a task dashboard, use “Tasks Done” for the completed task category.
3. Load the shared Xirang Semantic Model context before reading change artifacts.
Before navigating or interpreting the Semantic Model, read project-root file `.xirang/references/model/context.md`.
4. Stop when `formation.status` is `blocked` or required artifacts are missing, and return the specific gaps in formation artifacts or the task list to Propose. Read the Plan files among the Change artifact paths returned by status.
5. After reading the Plan, follow `.xirang/references/model/expected.md` to read the target semantics. Use the change index and the Element references in `design.md` to identify the commitments the solution changes or relies on.
6. Check that the Change Plan and the Expected Semantic Model are consistent with each other and with the confirmed design. Start or resume implementation only when the whole Change is free of unresolved conflicts or decisions that could alter its goals, scope, or agreed approach.

### Resume

When resuming, run the baseline check in the active checkout, establish where the work stands from tasks.md, Git, the Quality status and this Change's Exchange, and continue at the first Flow Outline step that remains. To resume an interrupted Opt assignment that has not delivered, ask the original Optimizer or a replacement to resume it under the same assignmentId. Confirm the previous writer has stopped and the work can safely continue before handing it over. Protect work of uncertain origin and report the gap.

Use `xirang quality status "<name>"` to locate `assignments` and their `outstanding` IDs. Import outstanding deliveries under their original IDs. Use `--history` as needed to reconcile findings, user decisions and their implementation against current evidence. If local material is missing, use imported originals where available and reassign missing work. For an explicit request to restart verification, obtain a fresh full Review on the current commit and retain the history.

## Review and Opt subagents

`xirang-reviewer` and `xirang-optimizer` each carry their own protocol and obtain the Change, target semantics, evidence and rules they need.
