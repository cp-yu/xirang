---
{}
---
## Closing

10. Run the closing consistency gate: first the plan consistency review, then the deterministic validation.
    - Before checking the complete version, rerun `xirang record list` and apply the shared selection and binding rules to every applicable Record. Load the compilation reference when one applies. Do not reuse an entry-time no-Record decision if a Record now applies.
    - Review the entire Change against all applicable sources of confirmed intent: the latest Decision Records in full, the confirmed Design Summary, and the user's decisions during Propose. Apply the shared Record handoff gate. Resolve target-affecting pending decisions and justify non-applicability or no effect.
    - For commitments in the Expected Semantic Model, check the actual wording at each responsible level of abstraction, including relevant unchanged content. Compare conditions, numbers, examples, timing, exceptions and outcomes. Check what each statement requires, forbids or leaves open.

{{propose-plan-check}}
- Challenge the complete mechanism and its acceptance outcomes: try relevant boundary or competing-event sequences, tracing initial state, event order and expected outcome against invariants, timing and failure behavior. Apply Evidence and judgment to the assumptions supporting those outcomes. An approach failure alone does not establish an intent mismatch or an unachievable goal. Do not substitute a list of scenario names for the reasoning. Repair expression or derivation errors without changing confirmed decisions; otherwise use Documentation and gap handling.
- Reapply the draft review risk check to the whole Change. Check that the solution addresses the identified risks; raise any newly identified or materially changed risk with the user during review before reporting readiness.
- Run deterministic validation on the current artifacts after applying any user rulings: `xirang validate --change "<name>" --preview`, then inspect the returned effective-diff entries against the intended scope before completion. This command performs combined validation and task structure validation. Do NOT archive the Change or write the formal model.
{{propose-validation-outcome}}

11. Finish with `xirang status --change "<name>"`. Summarize artifacts created or updated and validation errors and warnings. Artifact completion and CLI success do not establish semantic readiness: unresolved material decisions affecting target behavior, scope or implementation approach block ready-for-apply; disclosed inferred details do not block readiness solely because they lacked separate confirmation. Report readiness for `xirang-apply-change` separately, without claiming unconfirmed content came from Explore. Do NOT generate a presentation artifact or run a separate Diff command.
    Separate observed CLI results, Agent semantic findings and remaining evidence gaps. Support readiness with concise findings from the actual semantic and dependency checks, identifying relevant artifact locations and any unresolved issue; do not infer coverage or coherence from artifact counts, valid references or declared dependencies. No full review transcript or new report artifact is required.
