---
{}
---
## Summary gate and handoff

Before a ready Summary:
- Resolve contradictions, scope ambiguities and open questions affecting the target. Where the confirmed design determines the answer, correct the wording or reasoning directly; otherwise, apply common's decision tiers. Excluding or deferring in-scope behavior requires user agreement.
- Exercise relevant boundary/competing-event sequences against the design, and check necessary experimental evidence, acceptance criteria, risks and semantic impact coverage.
- Pass the **Record decision and handoff gate** in the Decision Record protocol.

Present the Design Summary in the conversation only. Explain the problem, the value of the proposed scope and the trade-offs behind it. Preserve confirmed decisions and their scope, behavior, rationale, conditions, numbers, exceptions, timing and acceptance outcomes, with applicable architecture, technology, acceptance criteria and risks. Distinguish user confirmations, Agent derivations, recommendations, unresolved items and user-approved exclusions.

{{assumption-disclosure}}

If the user requests changes, revisit the affected parts of the design. If the user asks to form a complete Change, hand off to the `xirang-propose` skill.
