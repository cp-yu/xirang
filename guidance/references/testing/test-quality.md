---
{}
---
**Evidence and Test Quality Guidance**

Every claim that a case holds needs credible evidence: an observation of its outcome that would show the case broken if it were.

Without such evidence, report the case as unverified. Missing evidence blocks completion when the Guarantee check requires it.

Verify with a one-time check by default. For both new and existing tests affected by the Change, assess whether the regression protection they provide is worth maintaining and whether the current verification approach remains appropriate.

When you add or change a persistent test:

1. It is repeatable in isolation: it owns its state and does not depend on execution order or external mutable sources.
2. It fails when the behavior breaks, and survives refactoring, formatting and prose changes that preserve the behavior.
3. It fails for one reason. One test may cover several Acceptance Cases that share the behavior and failure reason.

Trace the behavior to the mechanisms responsible for it and identify how they can fail, individually or together. Check which failures existing tests would catch. Add coverage only for gaps worth protecting, at a boundary that can reliably expose the failure. When checks are equally effective, prefer simpler, more local and faster checks.

When behavior changes or a responsibility moves or ends, trace the former behavior and its failure modes to affected tests, including tests outside the diff. Determine what failure each can still expose in the current implementation. Keep or adapt useful coverage and remove obsolete or redundant checks in the same Change.

Before changing behavior, check whether dependencies can be supplied and results observed. When hidden state or inaccessible results prevent verification, improve the interface. Mock only system boundaries, such as external APIs, databases, clocks or file systems, through injected dependencies. Use real project collaborators.
