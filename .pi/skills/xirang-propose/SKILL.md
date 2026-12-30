---
name: "xirang-propose"
description: "Create or revise a complete Change before, during or after implementation. Resolve design gaps and review the result."
license: "LicenseRef-MITNC-1.1"
compatibility: "Requires xirang CLI."
metadata:
  author: "xirang"
  version: "1.0"
  generatedBy: "0.3.2"
---

Form or revise a complete Change. Express the confirmed design in the Semantic Delta and Change Plan without inventing material decisions.

## Readiness boundary

Begin drafting or revising Change artifacts only when the design is ready. Until then, investigate the problem, discuss unresolved questions and maintain Decision Records as needed.

If a new decision arises during drafting, pause only the work that depends on it and continue unaffected work.

Before doing stage work, load the xirang-common skill from this tool's discovered skills, unless its required guidance is already available and current in this Agent's project context. Keep the selected stage while loading it; do not route back or load this stage again. Follow common's on-demand guidance and reuse rules.

Follow the output of `xirang hooks --read propose.before`.

Before exploring or authoring an Element Contract that specifies the target project's functional behavior, read project-root file `.xirang/references/model/business-specification.md`.

Before navigating or interpreting the Semantic Model, read project-root file `.xirang/references/model/context.md`.

Before designing or writing any part of the Semantic Model, read project-root file `.xirang/references/model/authoring.md`.

Before forming or reorganizing a hierarchy, follow the output of `xirang config project --read decomposition`.

Before deciding whether or how to revise an existing Semantic Model for a Change, follow both the decomposition guidance and the output of `xirang config project --read modelMaintenance`.

## Stage

| Aspect | Value |
|--------|-------|
| **Stage** | Propose (no implementation) |
| **Allowed** | Generate proposal, design, tasks, and Semantic Delta units in .xirang/changes/<name>/; maintain the shared Decision Record through `xirang record` under its confirmation rules; bind applicable records to the selected Change; as needed, leave Git evidence in this Change's Agent Exchange to help Apply establish the implementation baseline |
| **Forbidden** | Implement code, modify the Semantic Model, or write any other project files |

## Confirmed design inputs

Follow the Decision Record guidance:

- At entry: `.xirang/references/records/use.md`
- When selecting or binding a record: `.xirang/references/records/compile.md`
- Before writing or revising a record: `.xirang/references/records/write.md`

A record is formation evidence, not a complete Delta.

## Documentation and gap handling

The Semantic Model states the project's confirmed intent. Use it to understand the project. Start from the applicable commitments when assessing the problem, developing and evaluating solutions, and deciding what to ask the user.

When developing solutions, use Challenge Assumptions to guard against requirements fixation. Even when the goal is achievable under existing commitments, consider whether changing the goal itself, a commitment, or both would better serve the user's needs.

If keeping a commitment would hinder the goal or changing it would enable a materially better design, propose that alternative. For each goal or commitment you propose changing, explain its purpose and compare the consequences of keeping and changing it. The user decides what, if anything, to change.

When the model is missing, outdated or unclear where you rely on it, say so.

Sort open decisions by common's decision tiers; the items below apply them to drafting.

- **Evidence and judgment**: Reuse confirmed decisions and still-applicable evidence. Before recommending an approach or treating it as ready, independently assess whether it would fulfill the user's intent in the intended context of use and is feasible within the constraints. Obtain missing evidence and check its reliability and applicability; state your assessment and key reasons.
- Existing semantics: When an existing rule, constraint or design decision may hinder the target, even without a literal conflict, investigate why it was introduced, whether that reason still holds and how keeping or changing it affects the target. Revise what confirmed intent determines and disclose it; bring a choice between keeping an earlier commitment and adopting the current direction to the user under common's Decisions.
- **Faithful drafting**: Within the agreed scope and approach, organize the model and examples, fill in reasonable details, and preserve the user's wording where it remains accurate.

  Before presenting a draft and after a local revision, check the affected behavior against the confirmed design and applicable project requirements. Compare the conditions, actions, timing and outcomes of each relevant branch, including defaults, error handling and restrictions.

  Correct errors in wording or reasoning directly. Apply each user decision within its confirmed scope.
- **Propagation and disclosure**: after confirmation, record the decision through the shared protocol. Once the target Change is selected, load the compilation reference if not available and bind the newly applicable Record to the selected Change before continuing, including the first Record created during drafting or review.

  For each confirmed decision or permitted elaboration:

  - Revise the Change Plan if it changes the intended improvements, agreed solution, implementation work, or acceptance criteria. Leave implementation methods not specified by the Change to Apply.
  - Revise the Semantic Delta if it calls for a change to the content or organization of the Expected Semantic Model.

  Track Propose’s own additions for review disclosure, including their basis and locations. Keep unresolved suggestions pending. Do not create a supplement ledger or add authorship or confirmation status to normative Contract text.

### Ground the solution in evidence

The solution must work in practice, so that Apply can carry it out without reopening it. Ground its load-bearing assumptions in evidence before committing to them, including those that look simple and those you add while drafting.

An approach already proven in the project needs no further evidence. Otherwise, run an exploratory spike on the proposed approach itself, or use cheaper evidence that it works, such as real data or prior art.

Commit only to what the evidence supports and the user needs. Where the approach falls short, recommend the minimum sufficient commitment, with its non-goals stated in the Contract. Show the user the findings and what covering more would take. A safeguard that neither the user nor the project requires is not a derivable default; list each one as a separate option.

When you find in Propose that an experiment is needed, return to Explore by reading `.xirang/references/explore/return.md`, complete it there, then resume Propose.

## Stage handoff

- If the options and consequences are clear, ask the user to decide directly.
- If the question requires design exploration, switch to Explore by reading `.xirang/references/explore/return.md`.

Resume Propose once the question is resolved.

## Target semantics

When the available context is insufficient to determine what the Expected Semantic Model requires, follow `.xirang/references/model/context.md` to read the relevant target content.

## Flow

When revising an existing Change, follow `.xirang/references/propose/revision.md`.

1. Resolve a provisional kebab-case Change ID.
2. Gather the relevant project evidence and design inputs.
   - Run `xirang list` and inspect relevant existing Change artifacts.
   - Run `xirang record list`. Check the complete, current contents of each applicable record against the current context. Resolve conflicts and pending decisions affecting the target before proceeding.
   - Use the current Semantic Model as the baseline. Identify the commitments the Change relies on or would affect.
   - Use implementation evidence to understand the current behavior, solution and constraints. Compare the work already done with the confirmed improvement goals to identify what remains to be implemented or verified.
3. Assess semantic readiness.
   - Assess whether the available design inputs sufficiently establish the problem, intended outcome, constraints, scope, approach and acceptance criteria for a coherent Change.
   - For an existing Change, consider its artifacts alongside the user's current input, the current Semantic Model and relevant implementation evidence.
   - Identify unresolved decisions affecting the Semantic Delta, including Element Definitions, Contracts and model structure.
   - If the design is not ready, explain what is missing and follow Stage handoff.
   - Keep the readiness assessment in the conversation only.
4. Resolve the Change identity once the design is ready.
   - If the user explicitly requests a new Change and the ID is unused, run `xirang new change "<name>"`.
   - If the user explicitly requests a new Change and the ID already exists, stop and ask for a different ID. Do not overwrite, continue, or synthesize an alternative ID.
   - If the user explicitly requests an existing Change, update that Change in place without asking for another ID.
   - If intent is ambiguous and the ID exists, ask whether to update the existing Change or create an independent new Change; in non-interactive mode, fail and request an explicit choice.
   - Run `xirang status "<name>"` for `formation.applyRequires`, artifact order, output paths, dependencies and `blockers`.
   - Bind the selected records under the compilation reference.

For a new Change or a complex revision, read `.xirang/references/propose/drafting.md` once preparation passes and `.xirang/references/propose/closing.md` when all artifacts are complete.

## Artifact Contract

Before authoring, read `.xirang/references/configuration/use.md`.
