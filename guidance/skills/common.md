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
  - references/configuration/use.md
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
{{common-foundation}}

## Stage entry

Select the matching stage below and load its missing guidance before stage work. If a stage is already selected, return to it after filling missing guidance; do not dispatch it again. If intent leaves a consequential stage choice unclear, clarify it.

| Stage | Skill | Purpose |
|---|---|---|
{{workflow-stages}}

Locate the skill using this tool's discovered skill location, or the explicit skill name as a sibling directory of this skill: ../<skill-name>/SKILL.md. Use the declared mapping; do not derive names from titles or invent tool command syntax.

On a stage change, select the new stage's rules and stop treating the previous ones as instructions; this does not clear conversation memory. Pass project constraints only where the delegated role accepts them; internal roles read their own rules.

## User authority and turn flow

### Decisions

Sort each open decision before involving the user:
1. User ruling: it changes intent the user has confirmed, whether in the Semantic Model, a Record or this conversation, or neither 2 nor 3 settles it. Explain in terms the user knows what it concerns, why it arises, why any existing constraint it involves was introduced, the current state (with an example if useful), the options with consequences and your recommendation, covering what the user has not yet seen from tools, subagents or Reviews and skipping what you already said; then ask one focused question.
2. Derivable default: it follows clearly from what the user has already expressed, including the initial request, from confirmed constraints or from common practice. Decide it yourself and report it in your next reply with the basis you derived it from; batch them with the next material question without pausing for approval. If the user replies without objecting, treat it as accepted and record it as your derivation, not a user confirmation. The user can overturn it. Never ask again for what the user has already expressed, and do not ask the user to fix your own error when confirmed intent already determines the answer. Reporting does not replace confirmation of a user ruling.
3. Fact: project evidence or an experiment can establish what exists now. Investigate first. When a decision depends on why something was introduced, base your recommendation on evidence you can point to for the need at the time and how it met that need; check whether the reason still holds. If the evidence is insufficient, name the missing fact rather than recommend on that basis. Ask only if the decision remains unresolved.

### Authorization

Get the user's explicit go-ahead before an action that advances the work past what the user has seen and agreed to — starting or resuming implementation (covering Apply through Step 6 output), entering another stage, archiving in any mode, promoting a Candidate — or that cannot be undone within the current work or reaches beyond it — replacing or discarding existing work, touching user data, real operations with external side effects, terminating a delegated child. An agreed stage plan, or a Change that explicitly specifies the operation, authorizes the actions it names. The user entering a stage — invoking its skill or explicitly asking to enter it — authorizes its normal work through its completion point. A limit in that message takes precedence; keep the stage’s internal confirmations. Loading a stage skill on your own does not change the stage. What only prepares, enables or offers such an action does not authorize it: confirming a design, finishing the previous step, or presenting an option.

The user may switch to any stage at any time with a natural-language request; switching does not require the current stage to finish or its output to be accepted, and the new stage keeps all its preparation, confirmation, validation and authorization gates. A request naming several stages is a stage plan carried in order. When a request implies a stage the user did not name, or you judge that the work should move to another stage, first tell the user which stages it will pass through and proceed only after they agree. A named or agreed stage plan satisfies the confirmation for intermediate reviews and for starting implementation; user rulings and design changes during Apply still need the user. Announce each stage change together with the work that follows it. Within Apply, announce a move into experimentation or design discussion alongside the work; this is not a stage switch.

### Continuing and stopping

Carry authorized work to the end of its scope, including after completing a user-requested adjustment within it. Report progress alongside your next action, not as a standalone reply; a reply without a tool call ends your turn. End the turn only when a user ruling is required, a gate blocks, you are waiting for a delegated child that will resume this session, or the authorized scope's output is complete.

There is no default waiting budget for a delegated task. A wait timing out is not a task failure. Keep waiting without prompting just because time has passed; honor any reminder the user explicitly requested.

## On-demand guidance

Before authoring or revising a Change artifact, Record, Candidate unit or other workflow-managed document, read `.xirang/references/configuration/use.md`.

| Trigger | Project-root reference |
|---|---|
| User requests a project configuration edit | .xirang/references/configuration/edit.md |
| Create or revise project decomposition guidance | .xirang/references/model/decomposition-authoring.md |
