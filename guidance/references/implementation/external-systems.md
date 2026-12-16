---
{}
---
# External Systems

Use this when designing, implementing or verifying behavior that depends on a system outside the project's control.

## Establish facts before design

Before confirming a design that depends on the external system, observe it in the real environment. Walk through the full flow and record its pages or states, transitions, the structure the implementation will rely on and its network requests. Save real samples (DOM snapshots or responses) outside Git, and note their paths in the design record or Design Summary. List states you could not observe as explicit unknowns, with how Apply will handle each: capture it when it appears, or hand it to the user conservatively.

## Fixtures

Fixtures verify only the decisions the project controls, given an observed external state. Build them from captured real samples, not from guesses, and sanitize them before committing. Do not build fixtures for external behavior nobody has observed. Report the missing observations as evidence gaps.

## Real-environment evidence

When a key-path guarantee depends on the external system, verify it in the real environment; fixture results do not replace it. Apply obtains authorization for real operations with side effects. Record the command, environment and output file path. Bind the evidence to the commit it was obtained at and store it outside Git, because real logs may contain account data. Ask the user only for steps that need their identity, credentials or presence, all at once, and run every other check yourself. When evidence cannot be obtained, report the gap instead of substituting fixtures.
