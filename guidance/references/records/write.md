---
{}
---
## Record on confirmation

A user's design confirmation authorizes recording that content. Record it right after the user confirms a design section. Do not ask for a separate persistence confirmation, and do not show the complete proposed record before writing. Build, Explore, and Propose may proactively capture and maintain questions, assumptions, and recommendations as `pending`. A derivable default presented under common's decision tiers may be marked `accepted` after the user replies without objection; identify it as an Agent derivation without user objection, not user confirmation. Otherwise only the user's decision permits `accepted` or `excluded`; an experiment succeeding establishes evidence, not adoption. Obtain user permission before substantively revising, deleting, or changing the decision state of accepted or excluded content, or revising confirmed structure fields, including withdrawal. Do not first downgrade confirmed content to pending to bypass that permission. Agent derivations must not be labeled as user confirmations. With no record, the first design content needing preservation may create a nonempty record; an empty record list is a starting state, not an exemption.

After each write, report only this write's content delta and decision-state changes; separately flag every modification of already-confirmed content. Do not re-present unchanged content or announce mechanical counts. When a new statement conflicts with recorded content, explain the conflict and its impact and let the user rule. Do not treat the latest statement as overriding earlier confirmation. After the ruling, write the result.

## Entry writing standard

Each entry has stable `identity`, `nature` (`normative` or `informative`), `decision` (`pending`, `accepted`, or `excluded`), and free-text `content`.

Nature and decision are independent.

Use `normative` for requirements that would bind the project or a specific Change if accepted. Use `informative` for context, rationale, and evidence.

Pending entries preserve the question, assumption, or recommendation.

The Record must enable a reader unfamiliar with the conversation to understand the user's intent, what was decided, why, and where each decision applies. Keep the Record concise. Preserve confirmed decisions in full, using the original wording of confirmed proposals and rules whenever possible, and the exact wording of confirmed edits. Keep the Agent's explanations and rationale separate in `informative` entries. Limit supporting analysis and evidence to what the reader needs to understand the decisions. Preserve the judgments about value, trade-offs and implementation constraints that informed the decisions. Keep confirmed conditions, numbers, exceptions, timing, and the positive and negative examples used to align. Record user examples verbatim; do not rewrite them into a general rule. For example, keep "When the current profile is A and C, events ABC and ACD qualify; event AB does not (missing C)" instead of only "tags must be covered". Keep only the necessary content and reasons for excluded alternatives, not the full discussion transcript. Material the user asks to record takes precedence over the Agent's importance filter. Keep details in multiline content, without fixed examples, counterexamples, or timing subfields.

Confirmed component structure goes into `structure`, not only into entry text. Inclusion confirms the object and the fields supplied. When only a responsibility or the meaning of a Relationship Kind is confirmed, record it in `entries`, not as a `definition`. Set `structure.elements[].definition` or `structure.relationshipKinds[].definition` only when the Definition itself is confirmed, using its exact wording.

Keep an unconfirmed parent or other structural proposal in a pending entry as free text until the user confirms it. `structure` states the confirmed target state, keyed by semantic identity: `elements` (`parent`, `definition`, `tags`, `note`), `relationships` (`source`, `kind`, `target`), and `relationshipKinds` (`definition`). Record only confirmed fields; a partial declaration is valid. Each field must contain its complete confirmed target value. If the user confirms adding a tag but not the full set of `tags`, record the requirement in `entries`.

`removed: true` states a confirmed deletion; an unmentioned object is unconfirmed, not deleted. `parent: null` means Project Root. The CLI derives added, modified, removed, or unchanged against the current model; do not write Delta operations into the record.

```yaml
schemaVersion: 6
context: change
entries:
  - identity: retry-window
    nature: normative
    decision: accepted
    content: |
      Retry at most 3 times within 30 seconds, except after cancellation.
      Example the user confirmed: a cancelled request at second 10 is not retried.
  - identity: retry-rationale
    nature: informative
    decision: excluded
    content: The user rejected unbounded retries because they could outlive cancellation.
  - identity: candidate-parent
    nature: normative
    decision: pending
    content: Should the unrelated reporting Element belong under analytics?
  - identity: report-export
    nature: normative
    decision: accepted
    content: The separate reporting change must export CSV.
structure:
  elements:
    - identity: retry-policy
      tags: [reliability]
      parent: service
  relationships:
    - { source: retry-policy, kind: depends-on, target: clock }
    - { source: service, kind: depends-on, target: legacy-queue, removed: true }
```

Use `context: build` for a separate Build instance, including before Candidate init. Entry identities stay stable through revisions; the filename is the record identity.

## Write protocol

Build, Explore, and Propose share this record maintenance protocol. Create or update pending content proactively; other accepted/excluded decisions and substantive revisions to confirmed content require the user's permission as above. For a design gap in Propose, follow `xirang-propose#stage-handoff`. Record maintenance never authorizes Semantic Model, implementation, or unrelated project writes.

1. Create with the complete first content on stdin: `xirang record create <name>.md`.
2. Update with only this write's changes on stdin: `xirang record update <name>.md`. The patch holds `entries.upsert` / `entries.remove`, `structure.upsert.<type>` (fields merge; list fields to drop under `clear`), and `structure.withdraw.<type>` (object returns to unconfirmed; distinct from `removed: true`). Each upsert supplies the complete entry target, including `identity`, `nature`, `decision`, and `content`; removals use identity. Unmentioned entries and objects stay unchanged. `parent: null` sets Project Root, not a cleared field.
3. Use `xirang record` structured operations for Agent writes. Do not directly edit managed Record files. Successful updates are silent by default. Add `--diff` only when differences are needed to verify a complex change.
4. When differences are requested, compare entry before/after and structure added, changed, cleared or withdrawn fields with intent. An unintended change requires reconciliation. Report only the content changed, separately flagging revisions to confirmed content.
5. Use `xirang record rename <name>.md <new-name>.md` or `xirang record discard <name>.md` only with explicit user authorization for that action.

When a record changes, inspect known related entries for present-tense assertions about the changed decision, using selective CLI reads when needed. In pending entries, reconcile only stale dependent status text through a partial CLI update; preserve experiment inputs, observed results, limitations, and statements that describe a past state. Do not change an entry's decision merely because a related entry was accepted or excluded. Substantive revisions of accepted or excluded content still require user permission under Record on confirmation.

A changed decision invalidates conclusions that depend on it. Recheck them before relying on them or handing them off.
