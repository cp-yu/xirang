---
{}
---
## Verification and Validation

Verification. Use the Change Plan and the Expected Semantic Model to determine what the implementation must deliver and preserve, and which constraints it must satisfy. Apply appropriate test analysis and design techniques to identify relevant conditions, their interactions, and the expected outcomes. Verify requirements that span multiple steps or components through their combined behavior. Use risk-based testing to determine test scope, priorities, and depth.

Follow applicable project verification requirements and user instructions. Testing depth does not change the commitments.

Assess existing test coverage against plausible failure modes of the implementation, including those arising from interactions between components.

Determine what evidence is needed to verify the affected behavior and which regressions warrant ongoing protection. For both new and existing tests, weigh the additional regression protection each provides against its maintenance cost.

Before relying on a new or modified persistent test, assess its repeatability, isolation, effectiveness at detecting regressions, resilience to behavior-preserving changes, and diagnostic value. Confirm that the test reaches the intended behavior and distinguishes failure from success. Correct and rerun inadequate tests before relying on them.

When using test doubles, assess how differences from real dependencies affect what the test can establish.

When behavior changes or a responsibility moves or ends, use impact analysis to identify affected tests, including those outside the diff. Keep or adapt useful coverage and remove obsolete or redundant checks in the same Change.

Validation. Prioritize evidence that shows whether the improvements in scope fulfill the user's intent in the intended context of use, individually and together. Choose evidence suited to the behavior or constraint being assessed.

Every claim that a case holds needs credible evidence: an observation of its outcome that would show the case broken if it were.

Without such evidence, report the case as unverified.

When a commitment is ambiguous, explain how the plausible interpretations affect implementation or assessment and raise the unresolved choice. Defer judgments that depend on it.

When a commitment appears infeasible or disproportionate to the intended outcome, explain the issue and recommend a revision. Assess the implementation against the current commitment until the target is revised.

## Code design

Prefer deletion, the standard library, native platform support, installed dependencies and direct expressions before new code. Choose abstractions and code organization that make responsibilities and control flow clear and changes easy to localize: keep each part of the Change cohesive, and route necessary dependencies between parts through explicit, minimal shared mechanisms rather than duplicated implementations or scattered edits to the same code; do not force dependent parts apart. Add structure only for a concrete benefit to the current implementation.

Design for testability. Assess whether the relevant conditions can be established and the resulting behavior observed. Improve the interface when its design prevents either.
