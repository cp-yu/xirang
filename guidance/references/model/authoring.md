---
{}
---
# Authoring the Semantic Model

Write the Semantic Model as a coherent description of the project as a whole. It also guides designs not yet made, so include design principles and other enduring intent, even when they are not directly visible in the product. Ask: when a different design question arises later, would the user still want the Agent to judge it by this intent? If so, express it in the model.

When authoring a Semantic Delta, the Change determines what needs to evolve; the role of each Element in the resulting model determines how its content is organized, the level of detail it requires, and the emphasis it deserves.

Work in both directions. From the top, at each level of abstraction, establish what the whole is responsible for and how its parts contribute. From the bottom, derive the concepts and rules that specific requirements share. Where a derived concept has no place in the structure, or the structure implies a responsibility that no requirement supports, reconsider both against the user's intent. Once the abstractions and how they relate are clear, use the hierarchy to express refinement and Relationships to express collaboration and constraints.

When different abstractions fit the known requirements but would commit the product to materially different behavior, construct a scenario that tells them apart and decide by the user's intent. If that does not settle it, ask the user what should happen in that scenario.

Build the Semantic Model through abstraction and composition. Identify the concepts, rules, and behaviors that the model already expresses and reuse them by reference. When relying on another Element's semantics, reference it using a Markdown link of the form `[label](element:<identity>)`. Choose a label that reads naturally in context and make clear how the referenced semantics apply.

When adding or changing a concept or rule, gather every statement the model already makes about the same matter. Compare them, including the conditions under which they require different outcomes, to separate what they share from what is specific to each. Consider whether what they share follows from a broader intent the model does not yet express.

State each part once, where the readers who need it can find it. An Element can be found through its Definition in the outline and referenced directly, while a Section is reached only through its Element. Give a concept its own Element when it has its own meaning and boundaries and readers need to find or use it on its own. Otherwise, express it in the Contract of the most specific Element whose Definition covers everything it applies to. If none does, either a Definition is out of date or an abstraction is missing; resolve that first. Elsewhere, keep only what is specific to that Element.

Express each Element's semantics in terms of these abstractions, so that readers can understand its complete commitments at its own level and follow references to explore the underlying details. Specify concrete details such as commands, paths and field names in the Element responsible for them. Elsewhere, refer to the concept or link to that Element; repeat the exact value only where a commitment or example depends on it.

Identify the collaborations, dependencies, and constraints between Elements that the hierarchy alone does not express. Maintain the corresponding typed Relationships as these connections evolve.

## Hierarchy formation

For hierarchy formation, use one decomposition dimension per sibling set.

Make each child's boundary and its contribution to the parent clear in relation to its siblings.

Project decomposition guidance selects concrete dimensions and refinement depth within these constraints.

## Revising an Element

When revising an Element, trace the impact of the revision within the Element and across the Semantic Model, using the Element hierarchy, Relationships, References, and available search tools. Review all affected content, including rules and examples, against the intended model. Update whatever is no longer accurate, complete, or consistent.

First identify which Elements must change to deliver the intended improvements. Then bring their existing semantics and organization up to date. Consolidate a concept or rule completely within the same Change: for each part, including parts that remain unchanged, find every other Element that restates it. Remove only the repetition, preserving what each Element adds. Explain any additional revisions during review.

Reuse existing wording, including the user's own, where it remains clear, accurate, and appropriate at the intended level of abstraction.

Preserve all commitments that still apply, including their conditions, numbers, exceptions, timing, and confirmed examples.

Review each affected Element's Declaration and Contract together, in the context of the resulting Semantic Model, as a reader with no knowledge of the Change. What would that reader understand to be the Element's primary responsibilities, its contribution to the whole, and the relative importance of its commitments? Make sure that understanding matches the intended model.

## Element Identity and Definition

Choose an identity that names the concept itself, so that the name alone tells a reader what the Element is. When the concept has changed and its identity no longer fits, rename it as part of the same revision.

Open the Definition with the concept's name, in the project's prose language, and what it is.

Express the essential characteristics of the concept an Element represents, why it stands as a concept in its own right, and where its boundaries lie at its level of abstraction. Distinguish it from its parent, children, and siblings where needed.

Include a detail only when it is essential to understanding the concept itself or distinguishing it from other concepts.

Define the concept independently of its current implementation and Change history. A reader should be able to understand what a reference to this Element means elsewhere in the model from its Definition alone, and to judge whether the branch below it is relevant to their question.

The Definition establishes what the concept means. The Element Contract specifies what must hold for it.

## Element Contract

In the Element Contract, fully express the Element's responsibilities, requirements, constraints, and behavior at its own level of abstraction.

Judge completeness at that level: can a reader who understands the concepts used in the Contract determine when its commitments apply, what they require, and whether they are fulfilled, without reading its children's Contracts?

Children may refine or jointly fulfill these commitments.

Scope states this Element's responsibilities and necessary exclusions.

Match the scope and strength of each commitment to the user's intent and applicable project requirements. Check what the wording would require in practice, including at its limits. Where different readings would lead to materially different obligations, make the intended boundary explicit.

Everything a Contract states is binding. State explicitly which behaviors and outcomes are permitted and which are prohibited. State each commitment definitely; where it depends on circumstances, state the conditions. When multiple outcomes are possible, distinguish the flexibility allowed by the user's intent from decisions that remain unresolved.

Distinguish enduring project requirements from decisions made for this Change. Ask: once the Change is complete, could a future maintainer choose a different approach without violating the user's intent for the project?

Specify what must hold regardless of the approach. Include a particular approach in the Contract only when that choice itself is an enduring requirement.

Record the solution, implementation decisions, constraints specific to this Change, and their rationale in `design.md`.

Organize the Contract into Sections by independently evolvable mechanisms or bodies of rules. Keep each mechanism's conditions, behavior, and commitments together.

Where the title is not prescribed, name the Section for the mechanism or body of rules it defines. Choose a title that remains accurate as the details evolve.

A Section body is free-form: prose, lists, tables, decision tables, formulas, pseudocode blocks, event triples, or any other carrier that expresses the item completely. Do not force a carrier, require fixed sub-headings, or treat sub-headings as identity. `### Section:` headers are the only structural unit inside `## Contract`.

## Key Examples

Use examples in discussion to clarify intent.

Rules and examples together define the Contract's commitments. Use rules to express general behavior. When a concrete scenario and its expected outcome can resolve an ambiguity more effectively than elaborating the rule, express them as an example.

Check each example's outcome against the user's intent and the rest of the Contract.

Group all of an Element's examples under `### Section: Key Examples`. Omit this Section if there are none.

Start each example with a level-4 heading that names the situation, and specify the relevant conditions, inputs, actions, and expected observable outcomes.
