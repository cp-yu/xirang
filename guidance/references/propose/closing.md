---
{}
---
## Closing

10. Run the closing gate: conduct the Propose Review, then run the deterministic checks.

Review the entire Change.

{{propose-plan-check}}

- Assess whether the proposed solution meets the acceptance criteria under relevant boundary conditions, competing events and failures.
- Apply the draft review risk check to the whole Change. Check that the solution addresses the identified risks.
- After applying any user rulings, run `xirang check "<name>"` to check the complete Change. When the check passes, run `xirang model show-diff --change "<name>" --summary` and compare the changed objects and counts with the intended scope. Do not archive the Change or write the Semantic Model.

{{propose-validation-outcome}}

11. Finish with `xirang status "<name>"`. Present the complete Change and your findings together.

    Explain what would change and why, including the semantic impact of structural changes. Identify any details you inferred, their basis and where they appear in the Change. If you made no additions of your own, say so briefly the first time.

    {{assumption-disclosure}}
    Skip points already covered in a Design Summary.

    Summarize the artifacts created or updated and the CLI results, including errors and warnings. Explain any risks and applicability decisions that affect the user's judgment.

    State separately whether the Change is ready for `xirang-apply-change`. Support your assessment with concise findings from the semantic and dependency checks, citing relevant artifact locations. Identify any unresolved issues and remaining evidence gaps.
