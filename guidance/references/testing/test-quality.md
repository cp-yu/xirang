---
{}
---
**Evidence and Test Quality Guidance**

Every claim that a case holds needs credible evidence: an observation of its outcome that would show the case broken if it were.

Verify with a one-time check by default. Add a persistent test only when its regression protection is worth maintaining.

When you add or change a persistent test:

1. It is repeatable in isolation: it owns its state and does not depend on execution order or external mutable sources.
2. It fails when the behavior breaks, and survives refactoring, formatting and prose changes that preserve the behavior.
3. It fails for one reason. One test may cover several Acceptance Cases that share the behavior and failure reason.

Extend the test that already owns the behavior before adding one, at the cheapest boundary that can detect the defect. When checks are equally reliable at detecting the defect, prefer the faster one. Add a boundary case only when it can expose a distinct defect. Update or delete tests whose behavior changed, disappeared or became duplicated. When behavior is hard to test because of hidden global state or inaccessible results, improve the interface instead of mocking internals.
