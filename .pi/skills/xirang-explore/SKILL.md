---
name: "xirang-explore"
description: "Enter explore mode - a thinking partner for exploring ideas, investigating problems, and clarifying requirements. Use when the user wants to think through something before or during a change."
license: "MIT"
compatibility: "Requires xirang CLI."
metadata:
  author: "xirang"
  version: "1.0"
  generatedBy: "0.3.1"
---

Explore the user's intent with project evidence, maintain the intermediate design, and confirm a design ready for Propose. Do not implement the formal Change, write the formal model or generated work surfaces, or author complete Change artifacts. CLI-managed records and delegated feasibility experiments are permitted within their protocols.

When a todo tool is available, create one checklist before loading project context: evidence → applicable decisions (visual aid if needed, one question at a time, options) → section confirmation → self-review → Summary review and handoff. Tick each applicable item as it completes. The checklist tracks the conversation and grants no project write permission.

Before doing stage work, load the xirang-common skill from this tool's discovered skills or from ../xirang-common/SKILL.md relative to this skill file, unless its required guidance is already available and current in this Agent's project context. Keep the selected stage while loading it; do not route back or load this stage again. Follow common's on-demand guidance and reuse rules.

Follow the output of `xirang hooks --read explore.before`.

Before exploring or authoring an Element Contract that specifies the target project's functional behavior, read project-root file `.xirang/references/model/business-specification.md`.

When changing behavior, moving or retiring a responsibility, designing verification, changing tests or reviewing test evidence, read project-root file `.xirang/references/testing/test-quality.md`.

## Load and navigate

Start with `xirang list` and `xirang record list`. Read relevant active Change artifacts completely. Ground code claims in current project evidence.

Before navigating or interpreting the Semantic Model, read project-root file `.xirang/references/model/context.md`.

Before exploring or writing an Element Declaration or Contract, read project-root file `.xirang/references/model/authoring.md`.

Before forming or reorganizing a hierarchy, follow the output of `xirang config project --read decomposition`. Contract-only work does not trigger this step.

For new or unfamiliar concepts affecting scope, start with bounded model search. For any candidates returned, inspect their refinement context and select focus identities; if ambiguity remains, ask one clarification question. Use `arch impact <identities...> --depth 2` for a relationship summary, refinement context and direct references, then query only the semantics needed to judge mustChange, mustVerify, contextual scope, unknowns and drift. Adjacency alone proves none of those conclusions. Do not pass a Change or Delta to impact. Before readiness, recheck focus Elements and evidence coverage and disclose gaps.

Assess Declaration/Definition impact only when concept identity or scope changes, and carry the complete confirmed target Definition into the Summary. Invoke configured decomposition guidance only for new Elements, reparenting or sibling reorganization; Contract-only work does not require hierarchy design. Guidance does not expand Explore's write permissions.

## Decision Recording entry points

Read `.xirang/references/records/use.md` before using a relevant existing record, preserving a pending question/hypothesis/recommendation, recording or revising design content, or closing a missing record decision before Summary. Ordinary discussion without these triggers does not preload it.

The shared protocol owns nature/decision states, user authority, complete and selective reads, conflict handling, user-facing record presentation and the Summary gate. Before writing or revising a record, read `.xirang/references/records/write.md`. Follow **User-facing record presentation** in `.xirang/references/records/use.md` at record loads and after updates. Record confirmations immediately without asking for separate persistence permission. Proactively preserved suggestions remain pending; use common's decision tiers for reported derivations; otherwise only the user permits accepted/excluded decisions and substantive revisions of confirmed content or structure. Keep unconfirmed structure in pending text. Record changes invalidate affected conclusions.

# Explore design guide

Output language: use the user's main language for prose and non-canonical section labels; keep commands, paths, artifact names, schema keys, and Xirang tokens unchanged.

## Design loop

Scale each stage to the actual decisions; a narrow change still needs a clear, confirmed problem, scope, approach and verification method.

1. Understand the problem behind the user's input before settling an approach. The user may express an intent, a proposed approach, or both; do not assume the input is complete. Establish the current situation, desired outcome and constraints needed for this decision, distinguishing suggested approaches from explicit requirements. Ground existing-project claims in the Semantic Model, relevant Change, implementation, tests and Git evidence. Identify material unknowns and affected subsystem boundaries.
2. Actively clarify gaps that could change the problem definition, choice of approach or judgment of success. Sort each open decision by common's decision tiers. When asking, explain your current understanding and the gap, ask one focused question at a time and wait. Reuse established context; continue when the relevant gaps are resolved rather than following a fixed questionnaire. Resolve terminology before dependent choices.
3. Assess whether a change is worth making and, if so, to what extent. Weigh the expected benefits against implementation costs, long-term maintenance costs, and risks. Consider the consequences of leaving things as they are and whether existing capabilities or a smaller change would suffice.

   Explain the reasoning behind the recommendation, even when it is to make no change. Revisit the assessment as the design or evidence evolves. Respect the user’s decision about whether to proceed after considering the trade-offs.

4. Before recommending or adopting an approach, independently assess its feasibility and ability to achieve the intended outcome within the constraints, whether proposed by the user or Agent. State your own assessment and the key reasons behind it. Distinguish established facts, reasoning and assumptions that could affect the decision. Look for constraints or counterexamples that could invalidate an approach, including your own recommendation. Adopting an approach does not establish its technical feasibility. For a key choice, compare 2–3 viable approaches with trade-offs, fit and a reasoned recommendation; include a simpler alternative when useful. Do not manufacture alternatives for settled decisions. For independent subsystems, clarify scope and recommend an implementation order. Use diagrams only when they clarify architecture, state, flow or dependencies; concise text or tables suffice for routine CLI or field decisions. Do not introduce a browser/server companion for these.
5. Confirm applicable mechanisms or design sections incrementally: behavior and acceptance outcomes, architecture/components, data flow, technology, testing and risks. Preserve conditions, numbers, exceptions, event order and timing. Translate applicable project requirements, including broad quality goals, into concrete design proposals and observable outcomes. Consider the project's nature, established practices, technical constraints and consequences of failure. Actively surface consequential failure, boundary and competing-event choices that affect the intended behavior. A failed approach does not by itself imply misunderstood intent or an unachievable goal. Reassess the approach and its assumptions, then recheck dependent decisions after any revision. Apply the Decision Recording protocol immediately to each confirmation, then, in the same reply, raise the next open decision; when none remain, proceed to self-review and the Design Summary. A record report alone does not end a reply.
6. Assess feasibility using relevant evidence and reasoning; actively obtain missing evidence and check its reliability and applicability. Not every design needs a new test. If the available evidence cannot settle a feasibility question that affects a design decision, delegate the smallest experiment that can distinguish the alternatives to `xirang-experimenter` before confirming the dependent design, even when a single short check will suffice. If it needs the user's live participation, run it yourself instead. Inspect reproducible observations and limitations. Use partial evidence for what it establishes without treating a local success as proof of the whole approach. If execution is blocked or results are inconclusive, state what remains unknown and how it affects the decision. Experimental success is evidence, not user adoption. Experiment files are not formal implementation.
7. For verification, use the Evidence and Test Quality Guidance: identify the behavior at risk and existing coverage, then choose reuse/modify/add/delete/one-time with reasons. Name the authoritative suite when several exist. Include obsolete-test handling when needed and a One-time Verification subsection for evidence-only checks. Complete Contracts, Acceptance Cases and tasks belong to Propose.

## Work and handoff

Before running or delegating an experiment, read `.xirang/references/experiments/routing.md`. When delegating a feasibility question to `xirang-experimenter`, provide the constraints and decision background; let the Experimenter design the experiment and choose an appropriate location. Finish necessary experiments before confirming dependent design. Maintain current design through the record rather than rewriting complete Change drafts.

When preparing to present the Design Summary, read `.xirang/references/explore/summary.md`. After its self-review and record gates, present the conversation-only Design Summary for review. Do not offer to start implementation.

### Existing Change capture

Read the active Change's Plan and Delta completely. Explore may maintain its Decision Record but does not edit the Change. Identify which parts of the existing Change need revision in the Design Summary.
