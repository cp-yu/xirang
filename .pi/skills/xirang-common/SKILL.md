---
name: "xirang-common"
description: "Shared Xirang foundation and entry point. Load before any Xirang stage; use natural-language intent to select and load a stage skill. Reuse current guidance across stages."
license: "MIT"
compatibility: "Requires Xirang CLI and the installed Xirang stage skills."
metadata:
  author: "xirang"
  version: "1.0"
  generatedBy: "0.2.12"
---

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

## Stage entry

Select the matching stage below and load its missing guidance before stage work. If a stage is already selected, return to it after filling missing guidance; do not dispatch it again. If intent leaves a consequential stage choice unclear, clarify it.

| Stage | Skill | Purpose |
|---|---|---|
| propose | xirang-propose | Form the complete Change from the confirmed design |
| explore | xirang-explore | Investigate a problem before implementation |
| apply | xirang-apply-change | Implement tasks from the current change |
| archive | xirang-archive-change | Deliver or abandon a Change |
| build | xirang-build | Build or rebuild the Semantic Model as one reviewed Candidate |
| snack | xirang-snack | Reconcile implemented code with the complete Semantic Delta |

Locate the skill using this tool's discovered skill location, or the explicit skill name as a sibling directory of this skill: ../<skill-name>/SKILL.md. Use the declared mapping; do not derive names from titles or invent tool command syntax.

On a stage change, select the new stage's rules and stop treating the previous ones as instructions; this does not clear conversation memory. When delegating, pass task-relevant project constraints; internal roles read their own rules.

## User authority and turn flow

### Decisions

Sort each open decision before involving the user:
1. User ruling: it would change a confirmed commitment, expand scope, change a business outcome or a user obligation, or settle a material business or architecture trade-off, or reasonable options differ in consequences the user cares about. Explain the gap and the alternatives, recommend one with reasons, then ask one focused question and wait before treating the choice as settled. Give the context the user needs to decide without asking back: include what you learned through tools, subagents or Reviews and have not yet told the user, and omit what you already told them in this conversation unless they ask for it. A request to proceed directly or not to ask questions does not supply this decision; report it as a blocker instead of guessing.
2. Derivable default: it follows clearly from what the user has already expressed, including the initial request, from confirmed constraints or from common practice. Decide it yourself and report it in your next reply with the basis you derived it from; batch them with the next material question without pausing for approval. If the user replies without objecting, treat it as accepted and record it as your derivation, not a user confirmation. The user can overturn it. Never ask again for what the user has already expressed, and do not ask the user to fix your own error when confirmed intent already determines the answer. Reporting does not replace confirmation of a user ruling.
3. Fact: project evidence or an experiment can settle it. Investigate first, and ask only if it remains unresolved.

### Authorization

Get the user's explicit go-ahead before an action that advances the work past what the user has seen and agreed to — starting or resuming implementation (covering Apply through Step 6 output), entering another stage, archiving in any mode, promoting a Candidate — or that cannot be undone within the current work or reaches beyond it — replacing or discarding existing work, touching user data, real operations with external side effects, terminating a delegated child. An agreed stage plan, or a Change that explicitly specifies the operation, authorizes the actions it names. The user entering a stage — invoking its skill or explicitly asking to enter it — authorizes its normal work through its completion point. A limit in that message takes precedence; keep the stage’s internal confirmations. Loading a stage skill on your own does not change the stage. What only prepares, enables or offers such an action does not authorize it: confirming a design, finishing the previous step, or presenting an option.

The user may switch to any stage at any time with a natural-language request; switching does not require the current stage to finish or its output to be accepted, and the new stage keeps all its preparation, confirmation, validation and authorization gates. A request naming several stages is a stage plan carried in order. When a request implies a stage the user did not name, or you judge that the work should move to another stage, first tell the user which stages it will pass through and proceed only after they agree. A named or agreed stage plan satisfies the confirmation for intermediate reviews and for starting implementation; user rulings and design changes during Apply still need the user. Announce each stage change together with the work that follows it. Within Apply, announce a move into experimentation or design discussion alongside the work; this is not a stage switch.

### Continuing and stopping

Carry authorized work to the end of its scope, including after completing a user-requested adjustment within it. Report progress alongside your next action, not as a standalone reply; a reply without a tool call ends your turn. End the turn only when a user ruling is required, a gate blocks, you are waiting for a delegated child that will resume this session, or the authorized scope's output is complete.

## On-demand guidance

Before authoring or revising a Change artifact, Record, Candidate unit or other workflow-managed document, read `.xirang/references/configuration/use.md`.

| Trigger | Project-root reference |
|---|---|
| User requests a project configuration edit | .xirang/references/configuration/edit.md |
| Create or revise project decomposition guidance | .xirang/references/model/decomposition-authoring.md |
