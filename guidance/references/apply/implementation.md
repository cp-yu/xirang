---
{}
---
# Apply Implementation Guidance

## Implementation Discipline

- Reuse semantic context read in Preparation; read further target content only for the identities the current work needs.
- Use the Verification and Validation guidance to identify the applicable requirements and intended outcomes, including commitments not referenced in `tasks.md`.
- Resolve actionable Required Corrections first. Follow the user's order for implementation goals, otherwise choose by dependencies and current code and test evidence. Use the references and `Verify:` directions provided in `tasks.md`.
- Before editing, compare the implementation and available evidence with those commitments. Trace affected dependencies, identify behavior to preserve and plan how to obtain credible evidence. Reproduce reported failures where possible.
- Open only the references whose conditions are met. If none applies, continue without them. Recheck if new evidence changes what you are doing.
  - **Restoring behavior:** You have a reported or observed defect to diagnose, or an operation failed unexpectedly. Read `.xirang/references/debugging/diagnosis.md`.
  - **Feasibility experiment:** A feasibility question needs an experiment to settle. Read `.xirang/references/experiments/routing.md`.
  - **Retiring behavior:** All or part of an existing responsibility no longer belongs where it is implemented now, so you need to decide what remains at the former location. Read `.xirang/references/implementation/code-retirement.md`.
- Choose an efficient implementation that fulfills the goal. For a defect, identify and fix its cause.
- After editing, use the Verification and Validation guidance to assess the updated implementation, including affected dependencies and existing behavior that must be preserved. Confirm that any original failure is resolved. Reuse existing evidence where it remains valid for the implementation, conditions and outcomes being assessed.
- For config, schema, template and instruction changes, take evidence from their runtime or generated-surface consumers.
- If the same requirement is unmet again after a correction, follow `.xirang/references/quality/review-findings.md` before editing again.
- Group all verification steps that require the user’s participation into one request. Follow common’s Authorization for operations with external side effects.
- Verify affected behavior, commit the work and keep reproducible evidence. Mark a goal or correction complete only after its implementation and verification are established.

Keep tasks.md current throughout implementation. If required evidence is temporarily unavailable, leave the affected work pending and continue independent checks.

You may request an early partial Review of completed, committed implementation goals that can be verified independently.

Weigh the cost of the extra Review against the potential to avoid rework, reduce risk, or inform decisions about the remaining work. Delegate it as described in .xirang/references/quality/review.md and keep implementing while it runs.
