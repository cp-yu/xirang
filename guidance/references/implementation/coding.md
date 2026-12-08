---
{}
---
## Guarantee check

Judge each Contract guarantee by its observable outcome from the user's starting point, including where the Contract requires different outcomes. Use the reach stated by the Contract and design decisions; for conditions they leave unstated, follow `xirang config project --read reach`. A general outcome does not by itself establish every combination of preconditions. When bounding an open-ended guarantee, retain the finite cases it expressly promises. Within that reach, enumerate how the implementation can satisfy or break it. Treat a case beyond the main use as within reach only when you can name the user action or supported environment that realistically produces it; do not search for other cases, and report one you notice anyway as at most a non-blocking WARNING.

To identify open-ended reach, read `.xirang/references/quality/open-ended-reach.md`.

Raise open-ended reach as a scope question for the user with a bounded reading, and judge by that bounded reading until the user rules. When the wording admits several reasonable readings, judge by the one it clearly commits to and raise the wider reading as a scope question for the user. Every included case needs credible evidence as defined in the Evidence and Test Quality Guidance.

## Code design

Prefer deletion, the standard library, native platform support, installed dependencies and direct expressions before new code. Choose abstractions and code organization that make responsibilities and control flow clear and changes easy to localize: keep each part of the Change cohesive, and route necessary dependencies between parts through explicit, minimal shared mechanisms rather than duplicated implementations or scattered edits to the same code; do not force dependent parts apart. Add structure only for a concrete benefit to the current implementation.
