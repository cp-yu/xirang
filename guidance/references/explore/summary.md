---
{}
---
## Summary gate and handoff

Before a ready Summary:
- Correct expression or reasoning errors when the confirmed design determines the answer. For new or changed decisions found in self-review, apply common's decision tiers: investigate facts first; decide derivable defaults and report them with their basis in the next reply, without asking for approval. Ask for a ruling when the choice belongs to the user. Do not declare readiness with unresolved contradictions, vague target boundaries or target-affecting pending choices; excluding or deferring in-scope behavior requires user agreement.
- Exercise relevant boundary/competing-event sequences against the design, and check necessary experimental evidence, acceptance criteria, risks and semantic impact coverage.
- Pass the **Record decision and handoff gate** in the Decision Recording protocol. It owns complete latest-record reload, capture completeness, conflicts and filename handoff.

Present the Design Summary in the conversation only. Explain the problem, the value of the proposed scope and the trade-offs behind it. Preserve confirmed decisions and their scope, behavior, rationale, conditions, numbers, exceptions, timing and acceptance outcomes, with applicable architecture, technology, acceptance criteria and risks. Distinguish user confirmations, Agent derivations, recommendations, unresolved items and user-approved exclusions. When record-backed, identify its filename without copying the record. Do not create a separate decision ledger.

User changes return to the affected design section and dependent checks. If the user asks to form a complete Change, hand off to the `xirang-propose` skill. Explore does not author a complete Change, update the Semantic Model or generated work surfaces, commit or implement. Decision Record operations and delegated experimental writes follow their own permissions.
