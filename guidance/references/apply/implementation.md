---
{}
---
# Apply Implementation Guidance

{{coding-entry}}

## Implementation Discipline

- Reuse semantic context read in Preparation; read further target content only for the identities the current goal needs.
- Consider the guarantees in the target Contracts and Acceptance Cases that the work affects, including those not named in a goal or correction. Identify the key-path guarantees: use those named in design.md; when not named, identify the guarantees that carry each improvement using common’s Key path definition. Establish evidence for them before hardening other cases.
- Resolve actionable Required Corrections first. Follow the user's order for goals, otherwise choose by dependencies and current code and test evidence. Work from the applicable Contract Sections and verification direction. Require credible evidence for corrections even when their Contract or Verify fields are absent.
- Before editing, compare the current implementation and available evidence with the applicable commitments in the target Semantic Model. Trace how the implementation fulfills or violates those commitments. Identify affected dependencies and existing behavior to preserve. Decide what evidence would reveal a violation.
- After comparing the current behavior with the target Contract, select guidance for the facts you have now. Open only the references whose conditions are met. If none applies, continue without them. Recheck if new evidence changes what you are doing.
  - **Restoring behavior:** You have a reported or observed defect to diagnose, or an operation failed unexpectedly. Read `.xirang/references/debugging/diagnosis.md`.
  - **Feasibility experiment:** A feasibility question needs an experiment to settle. Read `.xirang/references/experiments/routing.md`.
  - **Retiring behavior:** All or part of an existing responsibility no longer belongs where it is implemented now, so you need to decide what remains at the former location. Read `.xirang/references/implementation/code-retirement.md`.
- Choose an efficient implementation that fulfills the goal. For a defect, identify and fix its cause.
- After editing, repeat the pre-edit checks and verify that the implementation fulfills the affected commitments. Confirm that any original failure is resolved. Check affected dependencies and the preservation of existing behavior to the depth the Guarantee check sets. Reuse existing evidence where it remains valid for the implementation, conditions and outcomes being assessed.
- For config, schema, template and instruction changes, take evidence from their runtime or generated-surface consumers.
- For the same guarantee failing again after a correction, follow .xirang/references/quality/review-findings.md before editing again.
- Verify affected behavior, commit the work and keep reproducible evidence. Mark a goal or correction complete only after its implementation and verification are established.

Keep tasks.md current throughout implementation.

You may request an early partial Review of committed goals that establish or affect a key-path guarantee and can be verified without the remaining goals, when the remaining work, especially work that reuses the same mechanism, would benefit from finding a problem early. Delegate it as described in .xirang/references/quality/review.md and keep implementing while it runs.
