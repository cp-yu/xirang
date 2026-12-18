---
{}
---
# Apply Implementation Guidance

{{coding-entry}}

## Implementation Discipline

- Reuse semantic context read in Preparation; read further target content only for the identities the current work needs.
- Use the Guarantee check to determine what the current work must achieve and preserve, including commitments not referenced in `tasks.md`.
- Resolve actionable Required Corrections first. Follow the user's order for implementation goals, otherwise choose by dependencies and current code and test evidence. Use the references and `Verify:` directions provided in `tasks.md`.
- Before editing, compare the current implementation and available evidence with the applicable commitments. Trace how the implementation fulfills or violates those commitments. Identify affected dependencies and existing behavior to preserve. Decide what evidence would reveal a violation.
- Open only the references whose conditions are met. If none applies, continue without them. Recheck if new evidence changes what you are doing.
  - **Restoring behavior:** You have a reported or observed defect to diagnose, or an operation failed unexpectedly. Read `.xirang/references/debugging/diagnosis.md`.
  - **Feasibility experiment:** A feasibility question needs an experiment to settle. Read `.xirang/references/experiments/routing.md`.
  - **Retiring behavior:** All or part of an existing responsibility no longer belongs where it is implemented now, so you need to decide what remains at the former location. Read `.xirang/references/implementation/code-retirement.md`.
- Choose an efficient implementation that fulfills the goal. For a defect, identify and fix its cause.
- After editing, repeat the pre-edit checks and verify that the implementation fulfills the affected commitments. Confirm that any original failure is resolved. Check affected dependencies and the preservation of existing behavior to the depth the Guarantee check sets. Reuse existing evidence where it remains valid for the implementation, conditions and outcomes being assessed.
- For config, schema, template and instruction changes, take evidence from their runtime or generated-surface consumers.
- For the same guarantee failing again after a correction, follow .xirang/references/quality/review-findings.md before editing again.
- Group all verification steps that require the user’s participation into one request. Follow common’s Authorization for operations with external side effects.
- Verify affected behavior, commit the work and keep reproducible evidence. Mark a goal or correction complete only after its implementation and verification are established.

Keep tasks.md current throughout implementation. If required evidence is temporarily unavailable, leave the affected work pending and continue independent checks.

You may request an early partial Review of completed, committed implementation goals that can be verified independently.

Weigh the cost of the extra Review against the potential to avoid rework, reduce risk, or inform decisions about the remaining work. Delegate it as described in .xirang/references/quality/review.md and keep implementing while it runs.
