---
{}
---
# Optimization

Optimization is optional. When you run it, start from an implementation whose full Review has been handled; when you decide not to, record that with a brief reason through the CLI.

Delegate to `xirang-optimizer` using its description and `.xirang/references/quality/cli.md`. The first assignment covers the whole Change; later assignments may narrow the scope.

Import each result with the CLI before further implementation changes and read its summary. Decide whether to continue based on the results and expected benefits. Stop repeating an attempt when it yields no new evidence or substantive progress.

When Optimization ends, assess the cumulative effect of all retained changes. Check which verification evidence still applies and obtain any missing required evidence. Follow `xirang config project --read optimizationReview` to decide whether to request a Follow-up Review. If needed, delegate it as described in .xirang/references/quality/review.md.

- For problems introduced by optimization, fix or revert only the responsible changes and verify the result. If safe recovery is uncertain, bring the evidence to the user.
- Treat pre-existing defects reported by the Optimizer as Review findings under `.xirang/references/quality/review-findings.md`.
