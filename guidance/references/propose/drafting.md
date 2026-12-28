---
{}
---
## Drafting and user review

When sharing a draft:

{{propose-disclosure}}

### Draft review risk check

Before asking for feedback, explain which requirements might go unmet when mechanisms interact and how that would affect the user. Raise newly discovered or materially changed risks before further feedback or reporting readiness.

When a requirement spans several steps, consider what happens if the operation is interrupted or only some steps succeed. Which states are allowed, what outcomes are required, and which states must be rejected? Reflect the answers in the solution or the enduring requirements according to their scope.

## Flow

5. Analyze the impact of the whole Change as you develop the proposal and design. Before drafting the Semantic Delta, check the analysis against the complete solution.

From the confirmed intent, determine what must hold for the project after the Change and which Elements are responsible at each level of abstraction.

Read the relevant Declarations and Contracts. For each affected Element, including parents, compare its own commitments with what the confirmed intent requires at that level.

Inspect the relevant typed Relationships. Assess whether the model's structure adequately expresses these responsibilities and their relationships. Determine which parts of the Semantic Model need to change.

Compile each applicable Decision Record through the shared Writing rules, including confirmed structure and concrete examples.

Resolve local concept boundaries and hierarchy from confirmed intent and modeling rules. Choose among equivalent structures. If an unresolved choice would change Element identity, scope or confirmed commitments, or involve a substantive trade-off, ask the user to decide.

6. Generate ready artifacts in dependency order.

{{artifact-write-entry}}

Write `proposal.md`, then `design.md`.

7. Use the impact analysis to determine the scope of the Semantic Delta and the confirmed design to determine its target content.

8. Run `xirang check "<name>"` and fix all errors in the `delta` and `target` checks before continuing. Then write `tasks.md`.

9. Check each Change Plan artifact against its Definition and Template.
