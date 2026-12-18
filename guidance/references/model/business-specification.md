---
{}
---
# Modeling Business Behavior

The Semantic Model should enable users and Agents to understand how business rules interact and to judge which behaviors and outcomes satisfy the user's intent in a given business situation.

State what this Element is responsible for in fulfilling the business purpose described in its Definition. Include only the exclusions needed to clarify that boundary.

Explain how this Element fulfills its responsibilities. Present related business rules together and show how they interact to determine behavior and outcomes under the applicable conditions. Use subheadings and diagrams where they help readers follow the logic.

Describe exceptions with the mechanism they affect. Give them a separate Section only when they warrant independent maintenance.

Reason through concrete business scenarios from the initial state to the outcome. Trace how the applicable rules interact as events unfold.

Where relevant, vary the initial conditions, timing, and order of events. Consider concurrent events and external failures. Look for conflicting rules and unresolved business decisions.

Make clear which behaviors and observable outcomes are required, permitted, or prohibited. When multiple outcomes are possible, distinguish the flexibility allowed by the user's intent from business decisions that remain unresolved.

## Self-check

1. Could the Contract as a whole permit behavior the user intends to prohibit, or prohibit behavior the user intends to allow?
2. Are the expected outcomes clear for relevant edge cases and failures? Consider invalid inputs, extreme values, missing or exhausted resources, and security risks.
3. What information does each Acceptance Case contribute to the Contract? Are its expected outcomes observable, grounded in the user's intent, and consistent with the rest of the Contract?
