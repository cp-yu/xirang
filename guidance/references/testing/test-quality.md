---
{}
---
**Evidence and Test Quality Guidance**

Every claim that a case holds needs credible evidence: an observation of its outcome that would show the case broken if it were. A persistent test is one form of evidence; a one-time check, a final-state inspection or a commit-bound real-environment run is equally valid. A check whose result would survive an obvious behavior mutation is not credible evidence. Do not write a failing test merely to follow the form: a prompt wording change, for example, needs final-state evidence, not a text-matching test written to fail first. Evidence obtained at an earlier commit holds only while the diff since that commit does not touch the path it covers; state that judgment when you reuse it.

Persistent tests protect observable behavior and provide fast, trustworthy feedback. Add one only when its regression protection is worth maintaining.

1. Repeatable in isolation. A test creates and cleans up its own state, does not depend on execution order, shared mutable state, or external mutable sources, and is fast enough for its intended feedback loop.
2. Coupled to behavior, decoupled from structure. A plausible behavioral mutation, such as changing a boundary comparison or deleting a required state update, must make the test fail. Refactoring, implementation replacement, prose changes, formatting changes, or semantic model prose changes must not fail the test when behavior is preserved.
3. One clear failure reason. A failing test identifies one broken behavior. Do not split one behavior merely to mirror multiple specification sentences, and do not combine unrelated behaviors in one test.

Design for testability: when behavior is difficult to test because of hidden global state, mixed responsibilities, or inaccessible results, improve the interface before writing the test. Do not compensate with internal mocks or implementation-coupled assertions.

Before adding a persistent test: inspect existing tests and prefer extending or replacing an existing test that already owns the behavior; choose the cheapest test boundary that can detect the intended defect; one test may cover multiple Acceptance Cases when they describe the same behavior and failure reason; add a boundary case only when it can expose a distinct plausible defect; keep slower integration or end-to-end tests only for cross-boundary behavior a cheaper test cannot prove; use one-time verification for build, typecheck, migration inspection, and other evidence that does not justify a maintained test; update or delete tests whose behavior changed, disappeared, became duplicated, or became coupled to obsolete structure.
