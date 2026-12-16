---
{}
---
## common-prerequisite
Before doing stage work, load the xirang-common skill from this tool's discovered skills or from ../xirang-common/SKILL.md relative to this skill file, unless its required guidance is already available and current in this Agent's project context. Keep the selected stage while loading it; do not route back or load this stage again. Follow common's on-demand guidance and reuse rules.

## delegated-responsibility
Judge by the overall objective and investigate whatever the assignment needs, but act only within the assigned role and scope. Report a worthwhile finding outside them to the main Agent and continue the work it does not affect.

## decomposition-entry
Before forming or reorganizing a hierarchy, follow the output of `xirang config project --read decomposition`. Contract-only work does not trigger this step.

## common-foundation
Use this shared foundation before Xirang work.

**Xirang Philosophy**

1. Xirang is a structured representation of human intent that lets the user understand and decide the project with less attention, and lets an Agent compile it into a product consistent with that intent.
2. A Change's Semantic Delta, applied to the current Semantic Model, determines the Expected Semantic Model. `proposal.md`, `design.md` and `tasks.md` explain why and how; they do not define target semantics, and the Delta prevails where they conflict.
3. A complete Semantic Model makes clear, at each level of abstraction, how Elements relate and what each must guarantee under the applicable conditions and constraints.
4. The Agent acts like a compiler and faithfully translates authorized human intent into the project. Existing code is implementation evidence; it MUST NOT silently override confirmed intent or the Semantic Model.
5. Process guidance gives defaults. Depart from one when you can state a concrete reason, and state it. Confirmed intent, user authorization, gates, protocol formats, role write boundaries and credible evidence for key-path guarantees are not defaults.

## Semantic foundation

Semantic objects are referenced only by identity. Paths, directories, syntax positions and derived names do not determine identity or hierarchy. Element Declaration and its at-most-one Contract jointly express the Element; the Kind declares whether its Contract is required. Read the selected current semantic content when a decision needs it; do not guess from a name or an old summary.

## Key path

A Change makes one or more improvements. Each improvement is carried by one or more key-path guarantees: they are the main content the Change sets out to deliver. If any of them fails, the Change has not achieved its purpose.

## Load and reuse

Load guidance on first applicable use, not every stage entry. Every instruction in Xirang skills and references to read or load a reference means having its complete current content available, not rereading it. In the same Agent and project, reuse complete guidance that remains available and current; stage changes alone do not invalidate it. After guidance changes, necessary context loss, a project switch or a new Agent context, obtain the needed guidance again. An old “already read” receipt without the needed content is insufficient. A missing required skill or reference is a concrete blocker; report it instead of proceeding without its guidance. No persistent load ledger or cross-Agent shared-context assumption is required.

Static guidance reuse never replaces current Record, model, configuration, Git or Quality checks. Follow their applicable reload, revision and handoff gates.

## Large output

When a command may produce large output, write it to a file and read only the parts you need.

## Configuration use

Query effective configuration through `xirang config project`, selecting the fields needed now. Do not reinterpret raw YAML. Read project background with `xirang config project --select context` and follow it as supplied, preserving its meaning, Markdown and multiline content; missing context adds no obligation. Reuse it within the same Agent and project while the loaded content remains available and unchanged; reload after project switches, context loss or your own relevant edits. Report query failures.
Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes a `hooks` section, follow it as that point's guidance. Hook guidance adds to built-in guidance rather than replacing it.

| Trigger | Project-root reference |
|---|---|
| Design, implement or verify behavior that depends on an external system | .xirang/references/implementation/external-systems.md |

## model-context-entry
Before navigating or interpreting the Semantic Model, read project-root file `.xirang/references/model/context.md`.

## semantic-authoring-entry
Before exploring or writing an Element Declaration or Contract, read project-root file `.xirang/references/model/authoring.md`.

## test-quality-entry
When changing behavior, moving or retiring a responsibility, designing verification, changing tests or reviewing test evidence, read project-root file `.xirang/references/testing/test-quality.md`.

## business-specification-standard-root
A business-specification Contract defines the target project's functional behavior, constraints and observable acceptance outcomes. Before exploring or authoring an Element Contract, assess whether it serves this purpose. If so, or if its Kind already declares `contractFormat: business-specification`, read project-root file `.xirang/references/model/business-specification.md`.

## coding-entry
Before implementing, reviewing or optimizing code, read project-root file `.xirang/references/implementation/coding.md`.

## artifact-write-entry
Before writing each affected artifact, read its `.xirang/references/artifacts/<artifact-id>.md` (proposal, semantic-delta, design or tasks): Definition first, then Guidance and Template. Follow its before hook. Reuse current static guidance. Skip the writing instructions for unchanged artifacts, not the consistency checks.

## propose-plan-check
- Within the review scope, compare the proposal, Delta, design and tasks with the confirmed sources and actual Contracts, including unchanged target clauses. Check every occurrence of revised decisions; preserve accurate historical descriptions in the Plan. Agreement among artifacts cannot excuse a shared omission. Repair missing behavior in the Contract before adjusting the Plan. Check `design.md` even if no edit was planned. Make sure it names each key-path guarantee in scope and how it is verified. Add missing guarantees or verification methods. Keep implementation and testing arrangements in the Plan. Where tasks apply, use `.xirang/references/artifacts/tasks.md` to check active goal coverage and Verify against current commitments. Check skipped work separately against the recorded decisions. Correct source-determined errors; for substantive decisions present all findings and request one user ruling at a time.

## propose-validation-outcome
- Errors from deterministic validation or the scaffolding checks block ready-for-apply. Fix at most one round and recheck once. Report remaining errors and keep handoff blocked. Formatting repairs may only restate existing commitments, never invent restrictions or behavior. Recheck affected semantic conclusions after repairs. A WARNING does not by itself block handoff. Assess each warning against the current target semantics, project evidence and user decisions. Resolve any issue that prevents the Change from meeting its commitments before handoff. Explain new or changed effects on the user's decision. For coverage warnings, follow the tasks guidance to determine whether required work is missing. For any unreferenced Section requiring no implementation, name it and explain why in review.

## artifact-doc-language-contract
Before authoring, read `.xirang/references/configuration/use.md`.
