---
name: xirang-apply-change
description: Implement tasks from an Xirang change. Use when the user wants to
  start implementing, continue implementation, or work through tasks.
license: MIT
compatibility: Requires xirang CLI.
metadata:
  author: xirang
  version: "1.0"
references:
  - references/apply/design-revision.md
  - references/apply/partial-review.md
  - references/implementation/coding.md
  - references/experiments/routing.md
  - references/apply/implementation.md
  - references/apply/repeated-failure.md
  - references/apply/output.md
  - references/quality/review.md
  - references/quality/correction-review.md
  - references/quality/review-findings.md
  - references/quality/optimization.md
  - references/quality/optimization-failure.md
  - references/quality/wording-clarification.md
  - references/quality/seal.md
  - references/quality/cli.md
  - references/quality/recovery.md
  - references/debugging/diagnosis.md
  - references/implementation/code-retirement.md
referenceDependencies:
  - references/quality/open-ended-reach.md
---
Implement tasks from an Xirang change.

{{common-prerequisite}}

{{test-quality-entry}}

For workflow-managed artifact writes, load the matching `.xirang/references/artifacts/<id>.md` only when needed, reading Definition before Guidance and Template. Do not copy guidance, configuration or reasoning into artifacts.

Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`.

## Flow Outline

1. Step 1: Preparation — follow Preparation below. Follow `.xirang/references/quality/recovery.md` for interrupted optimization, an explicit request to start verification again, or a reported recovery gap.
2. Step 2: Baseline — run `xirang quality baseline "<name>" --json`. If it lists uncommitted paths, ask the user whether to include them in the baseline or stop; rerun with `--include-dirty` only on the user’s choice. Never alter those files.
3. Implementation loop — before the first edit or correction, read `.xirang/references/apply/implementation.md`. Process all pending goals and Required Corrections until they are complete. When a group is committed and substantial work remains, consult the partial Review conditions in `.xirang/references/apply/partial-review.md`. Stay in this loop while the early Review runs.
4. [Mode: Delegate Review] Step 3: Review — after all ordinary goals and Required Corrections, read `.xirang/references/quality/review.md` and follow its independent Review and post-Opt routing gates. For QUESTION and FAIL handling, read `.xirang/references/quality/review-findings.md`.
5. Step 4: Optimization — read `.xirang/references/quality/optimization.md`. For optimization failures, use the optional guidance in .xirang/references/quality/optimization-failure.md.
6. Step 5: Seal — read `.xirang/references/quality/seal.md`.
7. Step 6: Output — read `.xirang/references/apply/output.md`.

## Apply Step 1: Preparation

1. Select the change. If no clear name is provided, infer only from explicit context; otherwise run `xirang list --json` and ask. Always announce "Using change: <name>".
2. Run `xirang status --change "<name>" --json`, `xirang config project --select proseLanguage`. Read the effective `proseLanguage`. Query `xirang quality status "<name>" --json` when current conclusions or missing Quality gates are needed. Use this read-only snapshot to plan the resume route, not to load implementation, Review, Opt, Seal or output guidance yet. Do not infer freshness or execution evidence from the CLI.
3. On every entry, including resumption, read each bound record's coverage state from that status output. Missing or stale coverage: stop before implementation, explain why Propose is needed, and wait for the user to agree before switching. Relevant model drift: stop and resolve the design with the user first. When the user requests or rules on a design change during Apply, read `.xirang/references/records/use.md` and `.xirang/references/records/write.md`, then present a brief summary of the change and affected Sections or decisions. Wait for confirmation before writing even the Record, revising Change artifacts or continuing implementation. A ruling on readings already presented supplies that confirmation. Once authorized, update the Record first. If it stays within the Section or Sections the user names in one Element, follow `.xirang/references/apply/design-revision.md` to check eligibility and make the targeted revision; otherwise obtain user agreement to return to Propose before implementation continues.
4. Load the shared Xirang Semantic Model context before reading change artifacts.
{{model-context-entry}}
5. Stop when the status is `blocked` or required artifacts are missing. Read the Plan files among the Change artifact paths returned by status; do not read unrelated files or full Quality history without a concrete need. Inspect Quality status as a read-only projection of commit-bound reviews, Opt disposition and Seal; it does not contain test evidence or completion history. `## Required Corrections`; unresolved CRITICAL/code_fix/artifact_fix items take priority under their ordinary implementation or optimization scope. Read related history when needed, without treating historical PASS as current proof.
6. After reading the Plan, use `xirang expected` from its index to select the target semantics the work needs. Check semantic readiness of the whole Change against the confirmed design, not just the CLI readiness label. If a decision affecting the target remains unresolved, stop before implementation. Do not start or resume only the ready part of the Change.

### Resume

Run the Step 2 baseline check in the active checkout before routing any resumed work. Reassess the current state and evidence, including after code changes; a prior Review or Seal is not proof that a changed implementation was verified. Before resuming corrections, Opt or Seal, follow the QUESTION gate in `.xirang/references/quality/review-findings.md` when formal Review findings or rulings are not established, and use that reference to handle FAIL findings.

Follow the Flow Outline for the next applicable step, not for steps already complete: return to implementation for pending goals or corrections, or to Step 3 when full-change Review or a repair Review is required. If Opt disposition or cumulative verification remains pending after the baseline gates, enter Step 4. If Opt and required Reviews are complete, the evidence still applies and only Seal remains, enter Step 5 directly without reading the implementation, Review or Opt references. With a current Seal, proceed to Step 6.

## Review and Opt subagents

`xirang-reviewer` and `xirang-optimizer` are Xirang subagents: each carries its own complete Xirang protocol and obtains the Change, target semantics, evidence and rules it needs. Delegate with only the fields its description lists.
