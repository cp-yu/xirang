---
purpose: Explain how the solution achieves the intended improvements and why it was chosen.
compilationRole: Specify the solution, binding implementation constraints and verification strategy.
content:
  includes:
    - Solution, key decisions and rationale, implementation constraints, trade-offs, risks and mitigations.
    - Relevant Element identities, migration decisions and verification strategy.
  excludes:
    - Task progress, repeated motivation and durable requirements missing from the Expected Semantic Model.
writePolicy: agent-authored
validation:
  - xirang validate --change <name>
---
Organize `design.md` around the solution. A reader unfamiliar with the discussion should be able to understand from `proposal.md` and `design.md` how the solution works, why it was chosen, and how to verify each improvement.

Explain key decisions and the trade-offs behind them in the context of the solution. Include significant alternatives, binding constraints and any necessary migration arrangements.

Reference the Elements the solution changes or relies on by identity and explain their role in the solution. Use plain-text identities, including for unchanged Elements the solution depends on.

For a design gap in Propose, follow `xirang-propose#stage-handoff`.

## Template

## Solution

<!-- Explain how the solution delivers the intended improvements. Describe significant risks and how they are addressed. Include key decisions, trade-offs, constraints and relevant Element identities. -->

## Verification

<!-- Explain how to verify that each improvement goal is met and that the improvements work together as intended. -->
