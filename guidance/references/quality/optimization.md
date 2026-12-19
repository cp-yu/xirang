---
{}
---
# Optimization

Opt is optional. When you run it, start from an implementation whose full Review has been handled; when you decide not to, record that with a brief reason through the CLI.

Create the Opt Context with the CLI as described in .xirang/references/quality/cli.md and delegate to xirang-optimizer with the fields its description lists. The Optimizer finds, selects, implements, verifies and commits improvements across the whole Change in one assignment. An inspection-only assignment reports opportunities without changing the implementation.

Import each returned delivery with the CLI before further implementation changes and read its summary. Decide from the actual result and the expected value whether to stop or continue with the same Optimizer or a fresh one; a later assignment can narrow the scope. Stop repeating an attempt when it yields no new evidence or substantive progress.

When Opt ends, assess the cumulative effect of all retained changes. Check which verification evidence still applies and obtain any missing required evidence. Follow `xirang config project --read optimizationReview` to decide whether to request a Follow-up Review. If needed, delegate it as described in .xirang/references/quality/review.md.

When a retained improvement causes a problem, start from the observed failure and revert or repair the responsible change, preserve the reliable work and verify the result; when you cannot establish a reliable restoration, bring the evidence to the user. Handle a pre-existing defect the Optimizer reports as a Review finding, as described in .xirang/references/quality/review-findings.md.
