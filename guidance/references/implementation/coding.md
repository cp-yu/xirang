---
{}
---
## Guarantee check

Judge each Contract guarantee by its observable outcome from the user's starting point, including where the Contract requires different outcomes. Use the reach stated by the Contract and design decisions; for conditions they leave unstated, follow `xirang config project --read reach`. For each key-path guarantee, check from its real entry that representative uses get the intended outcome, and probe deeper where a realistic risk has a serious consequence or important existing behavior could regress, even if unlikely. Gather evidence for the other guarantees in proportion to their risk. When bounding an open-ended guarantee, retain the finite cases it expressly promises.

To identify open-ended reach, read `.xirang/references/quality/open-ended-reach.md`.

Raise open-ended reach as a scope question with a bounded reading, and judge by that bounded reading until it is settled. When the wording admits several reasonable readings, judge by the one it clearly commits to and raise the wider reading as a scope question.

## Code design

Prefer deletion, the standard library, native platform support, installed dependencies and direct expressions before new code. Choose abstractions and code organization that make responsibilities and control flow clear and changes easy to localize: keep each part of the Change cohesive, and route necessary dependencies between parts through explicit, minimal shared mechanisms rather than duplicated implementations or scattered edits to the same code; do not force dependent parts apart. Add structure only for a concrete benefit to the current implementation.
