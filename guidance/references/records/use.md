---
{}
---
# Decision Record Protocol

The Decision Record mechanism preserves user intent, decisions, their rationale and scope. Build, Explore, and Propose use a Decision Record to maintain that basis. Entries may be pending, accepted, or excluded; an entry is not itself a confirmed obligation. Normative confirmations MUST reach the record before handoff unless the user explicitly grants an exemption. A record may hold only part of the design, and no record is needed to start discussion. Structure formation belongs to the configured decomposition guidance, not to this protocol. This protocol owns recording, conflict handling, reload, and the record decision.

For a Change, make each requirement's scope clear in `content`:

- The Change Plan captures requirements specific to this Change.
- The Expected Semantic Model reflects requirements that must continue to hold afterward.

## Inputs and authority

- Load the Semantic Model, user-authorized scope, project evidence, and any current record. An absent Semantic Model is valid for initial Build; a damaged existing model is an error, never an empty starting point.
- Run `xirang record list`. If a relevant record exists, select it by its contained filename. Build and Change use independent instances; never reuse a record across contexts.
- At first takeover and after context loss, run `xirang record show <filename>` and read the complete latest record. Never reconstruct missing detail from conversation or Summary.
- During a phase, read only needed entries: `xirang record show <filename> --entry A --entry C`. Reuse known content. Unknown entry identities remain errors.
- Use `record status` to distinguish blocking `changed.related` changes from indirect `changed.reached` changes (`--reached` lists them) and `record check` when format or references are uncertain. Add `--structure` to the check for a structural comparison. Do not routinely run `record show`, `record status` and `record check` together. Reconcile relevant drift and unknown details before relying on affected conclusions.
- The CLI checks format, identity, paths, structure references, and explicit related context. The Agent checks that the target faithfully expresses confirmed intent and resolves natural-language conflicts. Users decide unresolved intent. Treat relevant drift as a re-review gate: distinguish authorized evolution from unresolved contradictions and resolve them before continuing.

## User-facing record presentation

Build, Explore, and Propose SHALL apply these presentation rules after reading the shared record:

- On the first complete load in a new conversation, present a concise natural-language baseline of all accepted and excluded design decisions and confirmed structure, plus every pending question or assumption. Summarize the content rather than reproducing entries. Do not announce successful loading or expose the record filename, valid status, or mechanical counts.
- In the same conversation, an ordinary reload does not repeat the full baseline. After a record write, report only the content added, changed, removed, or reclassified by that write; separately identify modifications to confirmed content. Do not repeat unchanged content or report mechanical counts.
- If load, status, or `record check` reports invalid data, relevant drift, or a context conflict, tell the user what is inconsistent and what reconciliation is needed. Do not stay silent or present a bare version.
- With no applicable record, do not announce a successful load. Do not emit mechanical CLI receipts.

The conversation baseline is presentation state, not durable record state. After context loss or when the Agent cannot establish that the current record baseline was already presented in this conversation, reload and present it before relying on the record.

## Record decision and handoff gate

Before handoff, establish the record decision: a record, an explicit user-granted exemption or no normative confirmations. An exemption is user-granted, deliberate, and recorded; do not offer exemption as the default. Carry the exemption and reason into the handoff, the Design Summary when applicable, or `build.md` for Build. A silent skip is never an exemption, and no empty record is created. Re-open the decision when later confirmations add normative content.

Before every handoff, including a return from Explore without a Summary or a straightforward Propose revision, check the complete current contents of each applicable record against the confirmed conversation. Reuse a complete, still-current reading; otherwise reload with `xirang record show <filename>`. Verify that every normative confirmation, including this round’s, is recorded or explicitly exempted. A partial record or a successful structural check cannot establish this. Record missing confirmations first, refresh the complete basis and check internal conflicts, conflicts with the proposed design and pending questions affecting the target.

Apply common's decision tiers to the findings. Check facts against evidence; present derivable defaults with their basis in the next reply without a separate approval question. Follow the shared write protocol: only after a reply without objection may a presented default be recorded as accepted, attributed to the Agent. Bring conflicting commitments and material choices to the user, save the ruling, and recheck affected conclusions. Unresolved conflicts or target-affecting pending decisions still block handoff.

When record-backed, the Summary MUST carry `filename` for Propose to rediscover the source, not a copy of the record or `sourceVersion`. A later record change invalidates affected Summary conclusions until rechecked. Propose must also obtain an undeclared record decision before compiling; a missing decision is not an implicit exemption and does not itself require returning to Explore.
