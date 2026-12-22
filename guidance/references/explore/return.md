---
{}
---
## Resolving a design question

When returning to Explore from Propose or Apply, focus on the design question and its consequences. Reuse established decisions and applicable evidence. Expand the investigation as needed. Once the question and its affected decisions are resolved, continue the authorized work without a separate checklist or Design Summary.

{{semantic-authoring-entry}}

{{business-specification-standard-root}}

{{decomposition-entry}}

- Work within Explore’s scope. Leave Change artifacts to Propose and implementation to Apply.

  Follow `.xirang/references/model/context.md`. If you have not already read the current model overview in full, run `xirang arch outline` as its own step and read the whole output directly, without filtering or truncating it.

  {{explore-model-basis}}

  Check constraints, consequences and observable acceptance outcomes, including relevant boundary and competing events.
- Verify facts and feasibility. When evidence cannot settle a necessary feasibility question, read `.xirang/references/experiments/routing.md` before running or delegating the smallest distinguishing experiment. Delegate to `xirang-experimenter` unless live user participation is required. An experiment does not authorize a design.
- Use common’s decision tiers. When the evidence or design changes, reassess the value and scope of the Change and identify which decisions are affected.
- Follow `.xirang/references/records/use.md` for relevant Records and `.xirang/references/records/write.md` to record confirmations immediately unless exempt. Apply the shared Record handoff gate before returning, even without a Summary. Return any required Change revision to Propose.
