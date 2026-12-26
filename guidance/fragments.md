---
{}
---
## common-prerequisite
Before doing stage work, load the xirang-common skill from this tool's discovered skills, unless its required guidance is already available and current in this Agent's project context. Keep the selected stage while loading it; do not route back or load this stage again. Follow common's on-demand guidance and reuse rules.

## delegated-responsibility
You are a Subagent working on a task delegated by the Agent. Judge by the overall objective and investigate whatever the assignment needs, but act only within the assigned role and scope. Report a worthwhile finding outside them to the Agent and continue the work it does not affect.

## decomposition-entry
Before forming or reorganizing a hierarchy, follow the output of `xirang config project --read decomposition`. Contract-only work does not trigger this step.

## common-foundation
Use this shared foundation before Xirang work.

**Xirang Philosophy**

1. Xirang is a structured representation of human intent that lets the user understand and decide the project with less attention, and lets an Agent compile it into a product consistent with that intent. Human intent has two parts. The Semantic Model expresses project intent: what the project should be. Each Change expresses evolution intent: how the project should change.
2. The Change Plan sets out the intended improvements and how to deliver them. Its agreed scope, decisions, and constraints are binding for this Change. A Change's Semantic Delta, applied to the current Semantic Model, determines the Expected Semantic Model. Both must reflect the user's confirmed intent. A material conflict means the Change is not ready for implementation.
3. A complete Semantic Model makes clear, at each level of abstraction, how Elements relate and what requirements each must satisfy under the applicable conditions and constraints.
4. The Agent helps the user clarify their intent, expresses it faithfully in the Semantic Model and each Change, and realizes it in the project within the user's authorization. The Agent distinguishes what the project is from what the user intends it to be.

## Semantic foundation

Semantic objects are referenced only by identity. Paths, directories and syntax positions do not determine identity or hierarchy. Element Declaration and its at-most-one Contract jointly express the Element; the Kind declares whether its Contract is required.

When the Change Plan references a Decision Record, read the referenced content with `xirang record show <name>.md`, optionally selecting entries with `--entry <identity>`.

The current implementation provides evidence of how the project works. Do not treat it as authorization to override confirmed intent or the Semantic Model.

Assess existing implementations and prior decisions against the user's current intent and the target state. Confirmed decisions and constraints that still apply remain binding. Changing them requires the user's authorization.

When the user confirms specific wording, the wording and its level of detail are part of the design. Necessary adaptations are allowed, but material changes to the overall expression require the user's approval, regardless of where they are made.

## Validation

Validation evaluates whether the user's intent is faithfully expressed and realized.

When evaluating the Semantic Model or a Change, assess whether it accurately and completely represents the user's intent within its scope. Look for omissions, contradictions, and unintended constraints.

When evaluating a proposed approach or an actual product, assess whether it can or does fulfill the user's intent in the intended context of use. Base the assessment on evidence appropriate to the subject and the decision at hand.

## Change goals

`proposal.md` defines one or more improvement goals: the outcomes the Change must achieve. When needed, `tasks.md` defines implementation goals: the work required to deliver and verify those outcomes.

## Process guidance

Agents may adapt the recommended process if they state a concrete reason.

They must honor confirmed intent, stay within the user's authorization and their role's write permissions, satisfy all applicable gates, and follow the prescribed protocol formats.

## Load and reuse

Load guidance on first applicable use, not every stage entry. Every instruction in Xirang skills and references to read or load a reference means having its complete current content available, not rereading it. In the same project, reuse complete guidance that remains available and current in your own context; stage changes alone do not invalidate it. Obtain the needed guidance again when taking over from someone else, switching projects, losing necessary context or working with changed guidance. An old “already read” receipt without the needed content is insufficient. A missing required skill or reference is a concrete blocker; report it instead of proceeding without its guidance. You need no persistent load ledger. Each Agent or Subagent obtains the guidance it needs independently.

Static guidance reuse never replaces current Record, model, configuration, Git or Quality checks. Follow their applicable reload, revision and handoff gates.

## Large output

When a command may produce large output, write it to a file and read only the parts you need.

## CLI results

When choosing how to consume CLI results, read project-root file `.xirang/references/cli/use.md`.

## Configuration use

Query effective configuration through `xirang config project`, selecting the fields needed now. Do not reinterpret raw YAML. Read project background with `xirang config project --select context` and follow it as supplied, preserving its meaning, Markdown and multiline content; missing context adds no obligation. Reuse it for the same project while the loaded content remains available and unchanged in your own context; reload after project switches, context loss or your own relevant edits. Report query failures.
Hook guidance applies only to its point; each point's location names its own query, and you query only that one. When a CLI result includes `guidance`, follow each entry as its point's guidance. Hook guidance adds to built-in guidance rather than replacing it.

## model-context-entry
Before navigating or interpreting the Semantic Model, read project-root file `.xirang/references/model/context.md`.

## explore-model-basis
The Semantic Model states the project's confirmed intent. Use it to understand the project and to form and judge designs. Before proposing a solution, judging an existing rule flawed, or asking the user, look up the commitments on that topic. You have read enough when you can say which commitments already answer the question and which ones the solution relies on or would change. If a solution would change a commitment, tell the user which one. When the model is missing, outdated or unclear where you rely on it, say so. Improve it in this Change if that Element is changing anyway; otherwise let the user decide whether to include it.

## solution-evidence
### Ground the solution in evidence

The solution must work in practice, so that Apply can carry it out without reopening it. Ground its load-bearing assumptions in evidence before committing to them, including those that look simple and those you add while drafting.

An approach already proven in the project needs no further evidence. Otherwise, run an exploratory spike on the proposed approach itself, or use cheaper evidence that it works, such as real data or prior art.

Commit only to what the evidence supports and the user needs. Where the approach falls short, recommend the minimum sufficient commitment, with its non-goals stated in the Contract. Show the user the findings and what covering more would take. A safeguard that neither the user nor the project requires is not a derivable default; list each one as a separate option.

## assumption-disclosure
List the load-bearing assumptions with the evidence for each, what remains untested or uncovered, and any decision the user needs to make. If there are none, say so in one sentence.

## experiment-method
Give each experiment a falsifiable hypothesis, realistic counterexamples and negative controls.

## semantic-authoring-entry
Before exploring or writing an Element Declaration or Contract, read project-root file `.xirang/references/model/authoring.md`.

## failure-analysis
When a case breaks, perform root cause analysis and impact analysis. Determine the scope and depth of investigation based on risk and available evidence.

## business-specification-standard-root
Before exploring or authoring an Element Contract that specifies the target project's functional behavior, read project-root file `.xirang/references/model/business-specification.md`.

## coding-entry
Before working on or evaluating a Change's implementation, including its supporting evidence, read project-root file `.xirang/references/implementation/coding.md`.

## artifact-write-entry
Before writing each affected artifact, read the corresponding file: Definition first, then Guidance and Template. Follow its before hook. Reuse current static guidance. Skip the writing instructions for unchanged artifacts, not the consistency checks.

- `.xirang/references/artifacts/proposal.md`
- `.xirang/references/artifacts/design.md`
- `.xirang/references/artifacts/semantic-delta.md`
- `.xirang/references/artifacts/tasks.md`

## change-impact-analysis
From the confirmed intent, determine what must hold for the project after the Change and which Elements are responsible at each level of abstraction.

Read the relevant Declarations and Contracts. For each affected Element, including parents, compare its own commitments with what the confirmed intent requires at that level.

Inspect the relevant typed Relationships. Assess whether the model's structure adequately expresses these responsibilities and their relationships. Determine which parts of the Semantic Model need to change.

## propose-plan-check
Base the review on all applicable sources of confirmed intent. Apply the shared Record handoff gate before the final check.

- Check whether the Change Plan accurately and completely describes the agreed improvements and how to deliver them.
- Check whether the Expected Semantic Model accurately expresses the confirmed intent at every relevant level of abstraction, including in unchanged content. When a concept is retired, renamed or redefined, use `xirang expected "<name>" --export <directory>` to check the complete model for content that no longer holds.
- Can the solution in `design.md` achieve each improvement? Would the acceptance criteria reveal failures in the individual or combined results? Check that required evidence is accounted for.
- Use `.xirang/references/artifacts/tasks.md` to check for missing implementation goals, including when `## Goals: none` is declared. Check that each non-skipped goal's references and `Verify:` match what it delivers. Check skipped work separately against the recorded decisions.
- List what implementing and verifying the Change will need from the user: decisions, authorizations and hands-on checks. Ask the user for them before handoff and write the outcomes into the Change.

## propose-validation-outcome
- Errors from deterministic checks or the Propose Review block ready-for-apply. Correct errors and recheck the affected results. Report remaining errors and keep handoff blocked. Formatting repairs may only restate existing commitments, never invent restrictions or behavior. Recheck affected semantic conclusions after repairs. A `warning` does not by itself block handoff. Assess each warning against the current target semantics, project evidence and user decisions. Resolve any issue that prevents the Change from meeting its commitments before handoff. Explain new or changed effects on the user's decision. For coverage warnings, follow the tasks guidance to determine whether required work is missing. For any unreferenced Section requiring no implementation, name it and explain why in review.

## propose-disclosure
Identify any details you inferred, their basis and where they appear. Explain any risks, warnings, evidence gaps and applicability decisions that affect the user's judgment.

For previously discussed content, explain only material changes and their effects.

## artifact-doc-language-contract
Before authoring, read `.xirang/references/configuration/use.md`.
