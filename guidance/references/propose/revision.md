---
{}
---
## Revising a Change

Use this path for both direct requests and returns from Apply. Confirm the intended change under Decisions. Record rulings obtained here or handed over from Apply through the shared protocol, including a Review round’s decisions together. Reuse decisions already recorded by Explore. Bind applicable Records to the selected Change. If its artifacts already express the ruling, keep them intact.

{{artifact-write-entry}}

Assess the revision by its semantic complexity, uncertainty and impact on existing commitments, not by the number of Elements, Sections or files involved. For a straightforward revision with a clear intended outcome and readily identifiable consequences, revise the affected artifacts directly. Check the revised content against the confirmed intent and reconcile affected commitments, acceptance outcomes, design decisions, goals and verification directions. Check that each affected Section needing implementation is referenced by the goal delivering it and that its Verify agrees with the Contract. For a complex revision, follow the full applicable Propose workflow. Expand the review when new findings reveal wider consequences or unresolved dependencies.

Use the current Change, applicable confirmation sources and artifact guidance. Apply the handoff gate in `.xirang/references/records/use.md` to the complete current Records before final validation. Check the affected commitments against those sources, including conditions, exceptions, numbers, timing, positive and negative cases and unchanged clauses outside the edited text. Resolve omissions, conflicts and target-affecting pending decisions.

For a straightforward revision, run `xirang validate --change "<name>" --json` on the final artifacts after rulings. Errors block handoff. Fix at most one round and recheck once. Report remaining errors and keep handoff blocked. Formatting repairs may only restate existing commitments. Recheck affected semantic conclusions after repairs.

Warnings alone do not block handoff. Treat each coverage warning as a tasks gap. Follow the tasks guidance to cover removed Elements and unreferenced Delta Sections. For each Section requiring no implementation, name it and explain why in review. During review, explain new or changed warnings and applicability exceptions that affect the user’s judgment. Give reasons when confirmed content does not apply or a pending question has no effect on the target. Distinguish CLI results from semantic judgments and missing evidence. Report material changes and their effects, inferred details with their basis and locations, risks and evidence gaps. Resume authorized implementation once the whole Change is ready.
