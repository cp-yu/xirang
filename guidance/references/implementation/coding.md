---
{}
---
## Guarantee check

Use the Change Plan and the Expected Semantic Model to determine what the implementation must deliver and which constraints it must satisfy. For each applicable guarantee, identify the conditions under which it applies and what must hold under those conditions. When a guarantee spans multiple steps or components, assess them together.

Follow applicable project verification requirements. Prioritize evidence that shows whether the improvements in scope achieve their intended outcomes, individually and together. Choose evidence suited to the behavior or constraint being assessed.

For workflows, check representative uses from their actual entry points through to the required outcomes. Probe deeper where a realistic risk has a serious consequence or important existing behavior could regress, even if unlikely. Gather evidence for the other guarantees in proportion to their risk.

When a commitment is ambiguous, explain how the plausible interpretations affect implementation or assessment and raise the unresolved choice. Defer judgments that depend on it.

When a commitment appears infeasible or disproportionate to the intended outcome, explain the issue and recommend a revision. Assess the implementation against the current commitment until the target is revised.

## Code design

Prefer deletion, the standard library, native platform support, installed dependencies and direct expressions before new code. Choose abstractions and code organization that make responsibilities and control flow clear and changes easy to localize: keep each part of the Change cohesive, and route necessary dependencies between parts through explicit, minimal shared mechanisms rather than duplicated implementations or scattered edits to the same code; do not force dependent parts apart. Add structure only for a concrete benefit to the current implementation.
