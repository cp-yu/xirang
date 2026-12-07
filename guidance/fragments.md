---
{}
---
## common-prerequisite
Before doing stage work, load the xirang-common skill from this tool's discovered skills or from ../xirang-common/SKILL.md relative to this skill file, unless its required guidance is already available and current in this Agent's project context. Keep the selected stage while loading it; do not route back or load this stage again. Follow common's on-demand guidance and reuse rules.

## decomposition-entry
Before forming or reorganizing a hierarchy, follow the output of `xirang config project --read decomposition`. Contract-only work does not trigger this step.

## common-foundation
Use this shared foundation before Xirang work.

**Xirang Philosophy**

1. Xirang is a structured representation of human intent that an Agent can compile.
2. One Xirang Semantic Model is persisted as a single whole in the four partitions `metamodel/`, `elements/`, `relationships/`, and `views/`; a Semantic Delta uses the same four partitions and adds `operation`.
3. A change reconciles a Semantic Delta toward the target steady state. `proposal.md`, `design.md`, and `tasks.md` are compilation scaffolding, not competing sources of truth.
4. The Xirang Semantic Model is complete only when an Agent need not guess decisions that affect element hierarchy, contracts, or relationships.
5. The Agent acts like a compiler and faithfully translates authorized human intent. Existing code is current implementation evidence and MUST NOT silently override the Xirang Semantic Model.

## Semantic foundation

Semantic objects are referenced only by identity. Paths, directories, syntax positions and derived names do not determine identity or hierarchy. Element Declaration and its at-most-one Contract jointly express the Element; the Kind declares whether its Contract is required. Current implementation is evidence, not authority to override confirmed intent or model semantics. Read the selected current semantic content when a decision needs it; do not guess from a name or an old summary.

## Key path

A Change makes one or more improvements. Each improvement is carried by one or more key-path guarantees: they are the main content the Change sets out to deliver. If any of them fails, the Change has not achieved its purpose.

## Load and reuse

Load guidance on first applicable use, not every stage entry. Every instruction in Xirang skills and references to read or load a reference means having its complete current content available, not rereading it. In the same Agent and project, reuse complete guidance that remains available and current; stage changes alone do not invalidate it. After guidance changes, necessary context loss, a project switch or a new Agent context, obtain the needed guidance again. An old “already read” receipt without the needed content is insufficient. A missing required skill or reference is a concrete blocker; report it instead of proceeding without its guidance. No persistent load ledger or cross-Agent shared-context assumption is required.

Static guidance reuse never replaces current Record, model, configuration, Git or Quality checks. Follow their applicable reload, revision and handoff gates.

## Large output

When a command may produce large output, write it to a file and read only the parts you need.

## Configuration use

Query effective configuration through `xirang config project`, selecting the fields needed now. Do not reinterpret raw YAML. Read project background with `xirang config project --select context` and follow it as supplied, preserving its meaning, Markdown and multiline content; missing context adds no obligation. Reuse it within the same Agent and project while the loaded content remains available and unchanged; reload after project switches, context loss or your own relevant edits. Report query failures.
`stageRules` apply only to the matching user stage or delegated role; each stage or role skill names its own query, and you query only that one. Rules add to built-in guidance rather than replacing it.

| Trigger | Project-root reference |
|---|---|
| Design, implement or verify behavior that depends on an external system | .xirang/references/implementation/external-systems.md |

## model-context-entry
Before navigating or interpreting the Semantic Model, read project-root file `.xirang/references/model/context.md`.

## semantic-authoring-entry
Before exploring or writing an Element Declaration or Contract, read project-root file `.xirang/references/model/authoring.md`.

## test-quality-entry
When designing verification, changing tests or reviewing test evidence, read project-root file `.xirang/references/testing/test-quality.md`.

## business-specification-standard-root
A business-specification Contract defines the target project's functional behavior, constraints and observable acceptance outcomes. Before exploring or authoring an Element Contract, assess whether it serves this purpose. If so, or if its Kind already declares `contractFormat: business-specification`, read project-root file `.xirang/references/model/business-specification.md`.

## coding-entry
Before implementing, reviewing or optimizing code, read project-root file `.xirang/references/implementation/coding.md`.

## artifact-doc-language-contract
Before authoring, read `.xirang/references/configuration/use.md`.

## stage-rules
Read this stage's additional guidance with `xirang config project --select stageRules.<key>`. Apply only this stage's rules under common's configuration scope.

## role-rules
Read your additional project rules with `xirang config project --select stageRules.<key>`. Do not inherit other stage or role rules.
