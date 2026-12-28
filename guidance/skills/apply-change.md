---
name: xirang-apply-change
description: Implementing an Xirang Change.
license: LicenseRef-MITNC-1.1
compatibility: Requires xirang CLI.
metadata:
  author: xirang
  version: "1.0"
references:
  - references/model/expected.md
  - references/implementation/coding.md
  - references/experiments/routing.md
  - references/apply/implementation.md
  - references/apply/correction.md
  - references/apply/self-review.md
  - references/apply/output.md
  - references/quality/review.md
  - references/quality/review-findings.md
  - references/quality/optimization.md
  - references/quality/review-after-corrections.md
  - references/quality/review-after-optimization.md
  - references/quality/cli.md
  - references/debugging/diagnosis.md
  - references/implementation/code-retirement.md
referenceDependencies:
  - references/explore/return.md
---
Implement the agreed solution and assess the improvements in `proposal.md` against the requirements and the user's intent. You are responsible for test analysis, design, implementation, execution and maintenance.

{{common-prerequisite}}

{{coding-entry}}

For Change artifact writes, load the matching `.xirang/references/artifacts/<id>.md` only when needed, reading Definition before Guidance and Template. Do not copy guidance, configuration or reasoning into artifacts.

Write every commit message in Apply by the guide from `xirang config project --read git.commitGuide`.

## Design questions throughout Apply

Handle design questions under common's Decisions. When one needs a user ruling, pause implementation and further verification that depend on it, and finish the unaffected work first. Then ask the questions you have collected, one at a time.

- If a question requires design exploration, switch to Explore by reading `.xirang/references/explore/return.md`.
- If you obtain a design ruling directly or the Change needs revision, switch to the `xirang-propose` skill.

Reassess affected goals, implementation, verification evidence and independent opinions against the revised Change.

## Flow Outline

1. Preparation — follow Preparation below, including Resume.
2. Baseline — run `xirang quality baseline "<name>"`. If it lists uncommitted paths, ask the user whether to include them in the baseline or stop; rerun with `--include-dirty` only on the user's choice.
3. Implementation — read .xirang/references/apply/implementation.md; when working from tasks.md, read .xirang/references/artifacts/tasks.md.
4. Self-review — before delegating a Review, read `.xirang/references/apply/self-review.md`.
5. Review — Unless the user explicitly asks to skip it, request a full Review once all improvements are implemented and every implementation goal and Required Correction is complete or explicitly skipped by the user.

   If required evidence is temporarily unavailable, proceeding with a full Review despite that gap and any resulting pending work requires the user's explicit approval.

   Follow `.xirang/references/quality/review.md` to delegate Reviews and `.xirang/references/quality/review-findings.md` to handle findings.

6. Optimization — read .xirang/references/quality/optimization.md.
7. Completion — read .xirang/references/apply/output.md.

## Preparation

1. Identify the Change from the user's request or explicit context. If unclear, run `xirang list` and ask the user to select one. Tell the user which Change you will implement.
2. Run `xirang status "<name>"`. If `formation.status` is `blocked` or required artifacts are missing, stop and return the specific gaps to Propose. Otherwise, check `implementation` for pending Goal and Required Correction IDs. Use `blockers` and the returned artifact paths to identify formation gaps.
3. Read the complete Change Plan using the paths returned by `xirang status`.
4. For the Expected Semantic Model, follow `.xirang/references/model/context.md` and `.xirang/references/model/expected.md`. Use the change index and the Element references in `design.md` to identify the commitments the solution changes or relies on.
5. Check that the Change Plan and the Expected Semantic Model are consistent with each other and with the confirmed design. Start or resume implementation only when the whole Change is free of unresolved conflicts or decisions that could alter its goals, scope, or agreed approach.
6. If no baseline exists, use Git and any evidence in this Change's Agent Exchange to determine whether any implementation for this Change has already been committed. If so, use the commit preceding that work as `--base <commit>` when recording the baseline. If the starting point remains unclear, ask the user.

### Resume

Check the baseline in the active checkout. Use `tasks.md`, Git, `xirang quality status "<name>"` and the Change's Exchange, including any `apply-notes.md`, to determine where the work stands and resume from the first unfinished step.
