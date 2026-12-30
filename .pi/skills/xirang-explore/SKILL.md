---
name: "xirang-explore"
description: "Enter explore mode - a thinking partner for exploring ideas, investigating problems, and clarifying requirements. Use when the user wants to think through something before or during a change."
license: "LicenseRef-MITNC-1.1"
compatibility: "Requires xirang CLI."
metadata:
  author: "xirang"
  version: "1.0"
  generatedBy: "0.3.3"
---

Explore the user's intent with project evidence, maintain the intermediate design, and confirm a design ready for Propose. Do not implement the formal Change, write the Semantic Model or Agent workbench, or author complete Change artifacts. CLI-managed records and experiments are permitted within their protocols.

When a todo tool is available, create one checklist before loading project context: evidence → applicable decisions (visual aid if needed, one question at a time, options) → section confirmation → self-review → Summary review and handoff. Tick each applicable item as it completes. The checklist tracks the conversation and grants no project write permission.

Before doing stage work, load the xirang-common skill from this tool's discovered skills, unless its required guidance is already available and current in this Agent's project context. Keep the selected stage while loading it; do not route back or load this stage again. Follow common's on-demand guidance and reuse rules.

Follow the output of `xirang hooks --read explore.before`.

Before exploring or authoring an Element Contract that specifies the target project's functional behavior, read project-root file `.xirang/references/model/business-specification.md`.

## Load and navigate

Start with `xirang list` and `xirang record list`. Read relevant active Change artifacts completely. Ground code claims in current project evidence.

Before navigating or interpreting the Semantic Model, read project-root file `.xirang/references/model/context.md`.

Start with the default outline of the current Semantic Model.

Before designing or writing any part of the Semantic Model, read project-root file `.xirang/references/model/authoring.md`.

Before forming or reorganizing a hierarchy, follow the output of `xirang config project --read decomposition`.

Before deciding whether or how to revise an existing Semantic Model for a Change, follow both the decomposition guidance and the output of `xirang config project --read modelMaintenance`.

The Semantic Model states the project's confirmed intent. Use it to understand the project. Start from the applicable commitments when assessing the problem, developing and evaluating solutions, and deciding what to ask the user.

When developing solutions, use Challenge Assumptions to guard against requirements fixation. Even when the goal is achievable under existing commitments, consider whether changing the goal itself, a commitment, or both would better serve the user's needs.

If keeping a commitment would hinder the goal or changing it would enable a materially better design, propose that alternative. For each goal or commitment you propose changing, explain its purpose and compare the consequences of keeping and changing it. The user decides what, if anything, to change.

When the model is missing, outdated or unclear where you rely on it, say so.

Determine what must change, what needs verification and what only provides context. Identify unresolved questions and discrepancies between the Semantic Model and the implementation. Before readiness, recheck focus Elements and evidence coverage and disclose gaps.

Discuss specific model edits during Explore when the user requests them or when resolving a design decision requires it. Guidance does not expand Explore's write permissions.

## Decision Record entry points

Read `.xirang/references/records/use.md` before using a relevant existing record, preserving a pending question/hypothesis/recommendation, recording or revising design content, or closing a missing record decision before Summary. Ordinary discussion without these triggers does not preload it.

The shared protocol owns nature/decision states, user authority, complete and selective reads, conflict handling, user-facing record presentation and the Summary gate. Before writing or revising a record, read `.xirang/references/records/write.md`. Follow **User-facing record presentation** in `.xirang/references/records/use.md` at record loads and after updates. Record confirmations immediately without asking for separate persistence permission. Proactively preserved suggestions remain pending; use common's decision tiers for reported derivations; otherwise only the user permits accepted/excluded decisions and substantive revisions of confirmed content or structure. Keep unconfirmed structure in pending text.

# Explore design

Output language: use the user's main language for prose and non-canonical section labels; keep commands, paths, artifact names, schema keys, and Xirang tokens unchanged.

## Design loop

Scale each stage to the actual decisions; a narrow change still needs a clear, confirmed problem, scope, approach and acceptance criteria.

1. Understand the problem behind the user's input before settling an approach. The user may express an intent, a proposed approach, or both; do not assume the input is complete. Establish the current situation, desired outcome and constraints needed for this decision, distinguishing suggested approaches from explicit requirements. Ground existing-project claims in the Semantic Model, relevant Change, implementation, tests and Git evidence. Observe the problem in the running product or real data where possible, and consult prior art when it would inform the approach. Identify material unknowns and affected subsystem boundaries.
2. Use common's decision tiers to resolve gaps that could affect the problem definition, choice of approach or criteria for success. Resolve terminology before dependent choices.
3. Assess whether a change is worth making and, if so, to what extent. Weigh the expected benefits against implementation costs, long-term maintenance costs, and risks. Consider the consequences of leaving things as they are and whether existing capabilities or a smaller change would suffice.

   Explain the reasoning behind the recommendation, even when it is to make no change. Revisit the assessment as the design or evidence evolves. Respect the user’s decision about whether to proceed after considering the trade-offs.

4. Validation and feasibility. Before recommending or adopting an approach, independently assess whether it would meet the user's needs in the intended context of use and whether it is feasible under the applicable constraints. Base both judgments on relevant evidence, regardless of who proposed the approach. State your own assessment and the key reasons behind it. Distinguish established facts, reasoning and assumptions that could affect the decision. Look for constraints or counterexamples that could invalidate an approach, including your own recommendation. Adopting an approach does not establish its technical feasibility. For a key choice, compare 2–3 viable approaches with trade-offs, fit and a reasoned recommendation; include a simpler alternative when useful. Do not manufacture alternatives for settled decisions. For independent subsystems, clarify scope and recommend an implementation order. Use diagrams only when they clarify architecture, state, flow or dependencies; concise text or tables suffice for routine CLI or field decisions. Do not introduce a browser/server companion for these.
5. Confirm applicable mechanisms or design sections incrementally: behavior, architecture/components, data flow, technology, acceptance criteria and risks. Preserve conditions, numbers, exceptions, event order and timing. Translate applicable project requirements, including broad quality goals, into concrete design proposals and observable outcomes. Consider the project's nature, established practices, technical constraints and consequences of failure. Actively surface consequential failure, boundary and competing-event choices that affect the intended behavior. When an approach fails, reassess it and its assumptions before questioning the user's intent or the feasibility of the goal. Apply the Decision Record protocol immediately to each confirmation, then, in the same reply, raise the next open decision; when none remain, proceed to self-review and the Design Summary. A record report alone does not end a reply.
6. Actively obtain missing evidence and check its reliability and applicability. Ground the solution in evidence, as described below, before confirming the design that depends on it. Inspect reproducible observations and limitations. Use partial evidence for what it establishes without treating a local success as proof of the whole approach. If execution is blocked or results are inconclusive, state what remains unknown and how it affects the decision. Experimental success is evidence, not user adoption. Experiment files are not formal implementation.
7. Identify the observable outcomes that would demonstrate success, the conditions under which they must hold, and how to assess them. Address risks and evidence requirements that affect the design. Test analysis, test design, and test maintenance belong to Apply. Complete Contracts and tasks belong to Propose.

### Ground the solution in evidence

The solution must work in practice, so that Apply can carry it out without reopening it. Ground its load-bearing assumptions in evidence before committing to them, including those that look simple and those you add while drafting.

An approach already proven in the project needs no further evidence. Otherwise, run an exploratory spike on the proposed approach itself, or use cheaper evidence that it works, such as real data or prior art.

Commit only to what the evidence supports and the user needs. Where the approach falls short, recommend the minimum sufficient commitment, with its non-goals stated in the Contract. Show the user the findings and what covering more would take. A safeguard that neither the user nor the project requires is not a derivable default; list each one as a separate option.

## Work and handoff

Before running or delegating an experiment, read `.xirang/references/experiments/routing.md`. When delegating a feasibility question to `xirang-experimenter`, provide the constraints and decision background; let the Experimenter design the experiment and choose an appropriate location. Finish necessary experiments before confirming dependent design. Maintain current design through the record rather than rewriting complete Change drafts.

When preparing to present the Design Summary, read `.xirang/references/explore/summary.md`. After its self-review and record gates, present the conversation-only Design Summary for review. Do not offer to start implementation.

### Existing Change capture

Read the Change Plan and Semantic Delta of the active Change completely. Explore may maintain its Decision Record but does not edit the Change. Identify which parts of the existing Change need revision in the Design Summary.
