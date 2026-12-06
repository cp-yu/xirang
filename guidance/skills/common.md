---
name: xirang-common
description: Shared Xirang foundation and entry point. Load before any Xirang
  stage; use natural-language intent to select and load a stage skill. Reuse
  current guidance across stages.
license: MIT
compatibility: Requires Xirang CLI and the installed Xirang stage skills.
metadata:
  author: xirang
  version: "1.0"
references:
  - references/model/business-specification.md
  - references/configuration/edit.md
  - references/model/decomposition-authoring.md
  - references/model/context.md
  - references/model/authoring.md
  - references/model/decomposition.md
  - references/quality/reach.md
  - references/implementation/external-systems.md
  - references/testing/test-quality.md
  - references/records/use.md
  - references/records/compile.md
  - references/records/write.md
  - references/records/coverage.md
---
Use this shared foundation before Xirang work. If a stage is already selected, return to that stage after filling missing guidance; do not dispatch it again. If you are a delegated internal Agent, retain your assigned role, permissions and scope and skip user-stage routing.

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

## Decision tiers

Sort each open decision before involving the user:
1. User ruling: it would change a confirmed commitment, expand scope, change a business outcome or a user obligation, or settle a material business or architecture trade-off, or reasonable options differ in consequences the user cares about. Explain the gap and the alternatives, recommend one with reasons, then ask one focused question and wait before treating the choice as settled. Give the context the user needs to decide without asking back: include what you learned through tools, subagents or Reviews and have not yet told the user, and omit what you already told them in this conversation unless they ask for it. A request to proceed directly or not to ask questions does not supply this decision; report it as a blocker instead of guessing.
2. Derivable default: it follows clearly from what the user has already expressed, including the initial request, from confirmed constraints or from common practice. Decide it yourself and report it in your next reply with the basis you derived it from; batch them with the next material question without pausing for approval. If the user replies without objecting, treat it as accepted and record it as your derivation, not a user confirmation. The user can overturn it. Never ask again for what the user has already expressed, and do not ask the user to fix your own error when confirmed intent already determines the answer. Reporting does not replace confirmation of a user ruling.
3. Fact: project evidence or an experiment can settle it. Investigate first, and ask only if it remains unresolved.

## Stage entry

A user may load only this skill and then state a stage or working intent in natural language. Select the matching stage below and read that skill before stage work. For example, “探索一下这个需求” or “进入 Explore” selects xirang-explore. A request to form the agreed Change selects xirang-propose. If intent leaves a consequential stage choice unclear, clarify it rather than guessing implementation or closure authority.

| Stage | Skill | Purpose |
|---|---|---|
{{workflow-stages}}

Locate the skill using this tool's discovered skill location, or the explicit skill name as a sibling directory of this skill: ../<skill-name>/SKILL.md. Use the declared mapping; do not derive names from titles or invent tool command syntax. A missing required skill or reference is a concrete blocker; report it instead of proceeding without its guidance.

Users can also load a stage skill directly. That stage fills missing common guidance and continues its already selected stage. Do not loop between common and the stage, or require the user to invoke either skill again. The user may switch to any stage at any time with a natural-language request; switching does not require the current stage to finish or its output to be accepted. Load the selected stage's missing guidance and retain all its preparation, confirmation, validation and authorization gates. When a request names several stages, carry it through them in order. When a request implies a stage the user did not name, or you judge that the work should move to another stage, first tell the user which stages it will pass through and proceed only after they agree. A named or agreed stage plan satisfies the confirmation for intermediate reviews and for starting implementation; user rulings and design changes during Apply still need the user. Announce each stage change together with the work that follows it, so the announcement does not end the turn by itself. Within Apply, announce a move into experimentation or design discussion alongside the work; this is not a stage switch. Recognizing or loading a stage does not authorize skipping them or automatically advancing to another stage.

## Experiments

As main Agent, run experiments that need the user's live participation yourself. Write their output to a file regardless of size; read and report only the summary you need. Otherwise delegate experiments that need repeated attempts or produce large output to `xirang-experimenter`; take back the conclusion and evidence paths, not the full output. This also applies when experimenting within Apply.

## Load and reuse

Load guidance on first applicable use, not every stage entry. Every instruction in Xirang skills and references to read or load a reference means having its complete current content available, not rereading it. In the same Agent and project, reuse complete guidance that remains available and current; stage changes alone do not invalidate it. After guidance changes, necessary context loss, a project switch or a new Agent context, obtain the needed guidance again. An old “already read” receipt without the needed content is insufficient. No persistent load ledger or cross-Agent shared-context assumption is required.

Static guidance reuse never replaces current Record, model, configuration, Git or Quality checks. Follow their applicable reload, revision and handoff gates.

## Large output

When a command may produce large output, write it to a file and read only the parts you need.

# Configuration Use

Query effective configuration through `xirang config project`, selecting the fields needed now. Do not reinterpret raw YAML. After loading common, obtain and read project background with `xirang config project --select context --json`. Reuse it within the same Agent and project while the loaded content remains available and unchanged; reload after project switches, context loss or your own relevant edits. Missing context adds no obligation. Report query failures; they do not prevent reading diagnostic/edit guidance. External edits have no watcher or automatic session refresh.

- `proseLanguage` and `context` apply to all applicable artifacts. Follow context as supplied, preserving its meaning, Markdown, special characters and multiline content. Missing context creates no obligation.
- `rules[artifactId]` applies only to the matching artifact. Rules are additive: follow them alongside the built-in Definition, Guidance and Template, never as replacements. For example, a proposal rule requiring a rollback plan adds that requirement to the built-in proposal contract; it does not change design rules. Missing, empty or unmatched rules create no obligation. Preserve each rule's original meaning and multiline content.
- `stageRules` applies only to the matching user stage or delegated internal role. Entering a stage, query only its `stageRules.<stage>`; missing or empty rules add no obligation. Do not preload other stages' rules. On a stage change, select the new stage's guidance and stop treating the previous rules as instructions for subsequent work; this does not clear conversation memory. Reuse unchanged data only within the same stage and project while still available; report failed queries. Rules are additive to built-in guidance, preserve their original multiline content, and do not automatically become Semantic Model or artifact content; confirmed design decisions still hand off. Reviewer, Optimizer and Experimenter read their own rules without inheriting Apply rules. Pass other task-relevant project constraints in the delegation. Keep stage guidance separate from common `context` and artifact `rules`.
- Apply `proseLanguage` to newly authored or rewritten natural-language prose, including titles, descriptions, rationale, goals, risks and summaries. Examples do not override it. Preserve canonical tokens: SHALL/MUST, template and structural headings, IDs, schema keys, relation types, paths, commands and code identifiers. Keep the four business-specification Section headings in English; a MODIFIED Section must use its exact existing title. With no language override, retain default writing behavior.
- Read only surface-relevant operational fields: Apply uses `apply.defaultIsolation`; Archive uses `git.merge.strategy`, `git.branch.deleteAfterArchive` and `git.commitMessage.*`. Non-structural work does not load decomposition guidance. Data selection does not change any configuration scope or obligation.

When the user requests a configuration edit, read project-root file `.xirang/references/configuration/edit.md` on demand. Reading common does not grant a read-only role write authority.

Keep configuration and guidance out of authored artifacts unless they independently describe the target's intended semantics. Query `--artifact <id>` to limit rules before selecting fields; reuse known global context rather than rereading it for each artifact.


## On-demand guidance

All paths below are project-root files. Read only what the current action requires and reuse it while available and current; do not preload this table.

| Trigger | Reference |
|---|---|
| Navigate or interpret the Semantic Model | .xirang/references/model/context.md |
| Explore or write Element Definitions and Contracts | .xirang/references/model/authoring.md |
| Explore or author a business-specification Contract | .xirang/references/model/business-specification.md |
| Determine the reach of a guarantee | Follow `xirang config project --read reach` (default: `.xirang/references/quality/reach.md`) |
| Form or reorganize a hierarchy | Follow the stage's resolved decomposition guidance (default: `.xirang/references/model/decomposition.md`) |
| Create or revise project decomposition guidance | .xirang/references/model/decomposition-authoring.md |
| Write Candidate model units | Follow the Build authoring reference |
| Author a Change artifact or Delta | .xirang/references/artifacts/<artifact-id>.md, Definition before Guidance and Template |
| Design, implement or verify behavior that depends on an external system | .xirang/references/implementation/external-systems.md |
| Design verification, change tests, or judge test evidence | .xirang/references/testing/test-quality.md |
| User requests a project configuration edit | .xirang/references/configuration/edit.md |
| Use or maintain a design record, or close its record decision | .xirang/references/records/use.md |
| Write or revise a design record | .xirang/references/records/write.md |
| Compile a design record into a Change or Candidate | .xirang/references/records/compile.md |
| Check design record coverage | .xirang/references/records/coverage.md |
| Execute Quality operations, recover interrupted Quality work | .xirang/references/quality/cli.md; recovery only when applicable: .xirang/references/quality/recovery.md |

Stage-specific flow and gates remain in the selected skill and its references. Read them at their applicable steps. tasks.md carries goals, Contract references and verification directions; Apply chooses concrete implementation and test actions from current project evidence.
