---
{}
---
## Revising a Change

Use this path for both direct requests and returns from Apply. Confirm the intended change under Decisions. Record rulings obtained here or handed over from Apply through the shared protocol, including a Review round’s decisions together. Reuse decisions already recorded by Explore. Bind applicable Records to the selected Change. If its artifacts already express the ruling, keep them intact.

{{artifact-write-entry}}

Assess the revision by its semantic complexity, uncertainty and impact on existing commitments, not by the number of Elements, Sections or files involved. For a complex revision, follow the full applicable Propose workflow.

For a straightforward revision, update the Change directly. Limit the consistency review to the edits and any other content they could make inaccurate or incomplete. Check affected commitments, acceptance outcomes, design decisions, goals and verification directions. Expand the review when new findings reveal wider consequences or unresolved dependencies.

Use the current Change, applicable confirmation sources and artifact guidance. Apply the handoff gate in `.xirang/references/records/use.md` to the complete current Records before final validation. Check the affected commitments against those sources, including conditions, exceptions, numbers, timing, positive and negative cases and unchanged clauses outside the edited text. Resolve omissions, conflicts and target-affecting pending decisions.

{{propose-plan-check}}

For a straightforward revision, run `xirang validate --change "<name>"` on the final artifacts after rulings.

{{propose-validation-outcome}}

During review, explain applicability exceptions that affect the user’s judgment. Give reasons when confirmed content does not apply or a pending question has no effect on the target. Distinguish CLI results from semantic judgments and missing evidence. Report material changes and their effects, inferred details with their basis and locations, risks and evidence gaps. Resume authorized implementation once the whole Change is ready.
