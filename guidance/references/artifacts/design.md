---
purpose: Explain how the solution achieves the intended improvements and why it was chosen.
compilationRole: Specify the solution, binding implementation constraints and acceptance criteria.
content:
  includes:
    - Solution, key decisions and rationale, implementation constraints, trade-offs, risks and mitigations.
    - Relevant Element identities, migration decisions and acceptance criteria.
  excludes:
    - Task progress, repeated motivation and durable requirements missing from the Expected Semantic Model.
writePolicy: agent-authored
validation:
  - xirang check <name>
---
Organize `design.md` around the solution. A reader unfamiliar with the discussion should be able to understand from `proposal.md` and `design.md` how the solution works, why it was chosen, and how to judge success.

When part of the solution is already in place, you can explain what works and what remains. Explain key decisions and the trade-offs behind them in the context of the solution. Include significant alternatives, binding constraints and any necessary migration arrangements.

Reference the Elements the solution changes or relies on by identity and explain their role in the solution. Use plain-text identities, including for unchanged Elements the solution depends on.

Preserve agreed evidence requirements, including when revising an existing design or documenting completed work. Leave test analysis, design and maintenance to Apply.

For a design gap in Propose, follow `xirang-propose#stage-handoff`.

## Template

## Solution

<!-- Explain how the solution delivers the intended improvements. Describe significant risks and how they are addressed. Include key decisions, trade-offs, constraints and relevant Element identities. -->

## Acceptance Criteria

<!-- Describe the conditions and observable outcomes that demonstrate success for each improvement and for the Change as a whole. Explain how to assess them and specify any required evidence. -->
