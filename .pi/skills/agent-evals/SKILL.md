---
name: agent-evals
description: Evaluate agent performance on real tasks. Use when assessing capabilities, comparing models or harnesses, evaluating changes to prompts, skills, tools or workflows, or creating and reusing evaluation cases.
---

# Agent Evaluations

Evaluate how reliably and efficiently agents accomplish their goals and how much user effort they require. Use observable behavior and task outcomes to support decisions about model selection, harness design and improvement.

An evaluation may isolate a single factor while measuring its effects on the complete task.

## Applicability and Scope

- Start with the question the evaluation should answer and the decision it will inform. Identify the intended users, representative tasks and relevant operating conditions. Record constraints that must remain true. If tasks cannot be replayed or outcomes observed, state what evidence is unavailable and limit the conclusion accordingly.
- For comparisons, identify what varies and what must remain comparable. When multiple factors change together, evaluate their combined effect unless the experiment can distinguish their individual contributions.

When preparing to collect or interpret detailed measurements, read `references/metrics.md`. For case lookup, storage, replay or reporting in an evaluation library, read `references/library.md`. No library is required to run an evaluation.

## Experimental Loop

1. Define success before making changes or running trials. Choose measures relevant to the evaluation question. Assess each dimension independently:

   - Reliability: correctness, completeness, adherence to constraints, first-attempt success, regressions and consistency across trials.
   - Efficiency: token usage, cost, elapsed time, tool calls, information retrieval, retries and rework.
   - User effort: distinguish necessary decisions and confirmations from avoidable questions, corrections and repeated explanations.

   Define the unit of judgment, required evidence and evaluation point. Use a boundary example when the criteria admit different interpretations. For agent behavior, specify which action or artifact should be observable, under what conditions and by when. Score the behavior, not fixed wording. Projected text establishes what the agent was told; running an embedded command establishes its result on those inputs. Neither establishes what the agent actually did.

2. Reuse cases and comparable evidence. When an evaluation library is available, look for relevant cases and prior results before creating new ones.

   Ask the user which models to evaluate unless already specified. Keep the model and settings consistent unless they are experimental variables. If unavailable, report the gap rather than switching models.

   Reuse prior runs when the conditions relevant to the comparison are sufficiently comparable and saved outputs or traces support the judgment. Rescore them if only the rubric changed and the observations suffice. Preserve the original judgment and explain any revision. Reusing a run does not make it a new sample. Repeat trials only for a decision-relevant gap; state what is missing and rerun only the affected cases.

3. Design the experiment around the evaluation question. For capability assessments, specify what would demonstrate success or expose a limitation. For proposed improvements, state a falsifiable hypothesis, the expected mechanism and tradeoffs.

   Change one causal factor at a time where practical; if a combination is the hypothesis, define it as the tested variant.

   Use independent sessions for independent trials. Keep task inputs, starting state, available tools, evaluation procedure and access to evidence comparable except where deliberately varied. Report differences that limit attribution.

   If testing whether the evaluation detects a regression, use a control with the relevant instruction removed. Judge its observed behavior; removal alone does not prove degradation.

4. Select scenarios for this decision. Prefer representative tasks over artificial difficulty. Choose cases that exercise the capability, expected improvement or plausible regression under evaluation. Do not replay the whole historical suite by default.

   When comparing detection rates, use separate pilot cases to check whether the baseline exhibits relevant omissions. Reserve unseen tasks for the formal comparison. If both groups consistently achieve full scores, report the ceiling effect rather than adding trials until a favorable difference appears.

   Repeat a scenario when variation could change the decision. Include a case not used to design the change when testing transfer. Expand only for a material uncertainty, and limit claims to the evidence collected.

5. Preserve the evidence needed to evaluate and reproduce the experiment. Before execution, save the permitted task inputs, versions, settings and starting state. When process verification matters, preserve the delegation templates and instructions actually supplied.

   Keep evaluation-only materials separate from the agent’s task context. Capture relevant observable actions, tool results, intermediate artifacts, final outputs and resource usage.

   Before relying on the evidence, check what an independent reader can reconstruct from it. Report missing or unavailable evidence and limit conclusions accordingly.

6. Inspect what happened. Examine task outputs, tests or other objective artifacts, tool/action traces, user-facing results, failures, and recovery work. A judge model's preference is supplementary evidence, not a substitute for task results.

   Distinguish first-attempt outcomes from final outcomes. When investigating failures, distinguish whether the agent obtained the necessary information, interpreted it correctly and acted on it. Leave unsupported explanations open.

   Compare reliability, efficiency and user effort across trials. Account for the complete task, including retries, rework and costs shifted between the agent and the user. Do not count omitted work or unmet requirements as efficiency gains.

   Explain any noise or confounders that limit attribution.

7. Decide and record. Answer the evaluation question within the limits of the evidence. When evaluating a change, recommend whether to keep, revise or revert it based on the observed benefits, regressions and costs.

   Iterate on a new hypothesis when evidence identifies a fixable failure; stop when further trials are unlikely to change the decision given the observed variation and coverage. For every decision, explain why evidence is adequate or what remains uncertain.

   When using an evaluation library, associate results with their cases, evaluation criteria and execution conditions. Keep exploratory cases with their experiments. Promote cases to the reusable collection when they are independently replayable, have clear evaluation criteria and are likely to inform future decisions. Check for existing equivalents before adding new cases.

## Completion Checks

- Report the question, tasks, models, conditions and evidence actually evaluated. Distinguish new trials, reused runs and rescoring. Identify what remains untested.
- Report the relevant dimensions separately, including variation, regressions and tradeoffs. Distinguish recommendations from actions taken. If missing evidence or instability prevents a decision, report it as inconclusive.
