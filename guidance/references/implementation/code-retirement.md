---
{}
---
# Code Retirement

Read this reference when all or part of an existing responsibility no longer belongs where it is implemented now, so you need to decide what remains at the former location. Apply uses it to implement the target; Reviewer uses it to independently assess the submitted state. It does not authorize unrelated cleanup.

## Decide by responsibility and target semantics

Use the Change Plan and the Expected Semantic Model to determine the target, not the old implementation or a repository call-site search. Identify which responsibility is removed and which responsibilities remain. A component may retain a separate valid role even when one of its paths must be retired.

When the target removes a behavior, remove the implementation, entry point, and fallback dedicated to that behavior in this Change. Do not retain the removed behavior because migration is incomplete, because removal is inconvenient, or because a hypothetical consumer might exist. If the same component still fulfills another target commitment, retain only the implementation needed for that commitment. For example, removing new-format parsing from a parser that still must read legacy user files does not remove the required legacy-reading responsibility.

For an internal path, a repository search that finds no callers can support removal, but judge it with the target responsibility and actual entry paths. For a published external interface, no repository caller does not prove no external consumers exist. If the current Change explicitly authorizes the incompatible removal, follow that authorization within its scope. Otherwise explain the impact and ask the user to decide; do not silently preserve or remove the external compatibility behavior.

The old requirement may still be stated at locations the diff does not show. Pick a case where the old and new requirement lead to different actions. For each role or component that acted under the old requirement or acts under the new one, follow its actual entry to everything it loads or runs, and align each location that still gives the old instruction. Verify that case, not only the new path.

## Keep data disposition separate

Removing a feature does not itself authorize migrating, overwriting, or deleting existing user data. If the Change explicitly specifies the data operation, its objects, scope, and result, implement that decision. Otherwise leave the data unchanged. Ask the user only when the unspecified data disposition prevents achieving the target.

For Reviewer, examine the committed implementation and affected entry paths even when they do not appear in the diff. Independently check both that implementation dedicated to removed behavior is no longer available and that user data has not been changed beyond the Change's authorization. Report each evidenced issue without modifying the project.
