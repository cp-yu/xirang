---
{}
---
## Drafting and user review

By default, write the complete draft, then present its concrete differences and remaining questions together for user review. If the user requests interactive drafting, review the actual draft by mechanism or related Elements and their goals and verification directions, including structural changes, reasons and semantic impact, then continue from feedback. Do not mechanically ask for approval of each Element or treat the number of Elements as the review plan.

Preserve artifact dependency order while using these review units. Discuss new ideas and questions as they arise; do not optimize for completing one invocation without interaction. After a local revision, recheck the affected mechanism and artifacts. Unresolved decisions affecting the target block completion; artifact completeness and CLI success do not establish semantic readiness.

When reviewing a draft with the user, identify Propose's own additions, with their basis and locations; if there are none, say so briefly on the first review of the complete draft. On later reviews, explain only material changes since the user's last review and their effects. Also point out non-blocking warnings, evidence gaps and applicability decisions that affect the user's judgment.

Explain why any confirmed content needs no change. During review, distinguish observed CLI results, Agent semantic judgments and still-missing evidence; do not defer information needed for the user's judgment to the final summary.

### Draft review risk check

Before asking for feedback, tell the user in the draft review what could go wrong for them if a guarantee fails across mechanisms, naming the guarantee and the consequence. For a group draft, include interactions with other known groups. Raise newly discovered or materially changed risks before further feedback or readiness.

When a guarantee spans several steps, consider what happens if the operation is interrupted or only some steps succeed. Which states are allowed, what outcomes are required, and which states must be rejected? Reflect the answers in the solution or the enduring requirements according to their scope.

## Flow

5. Analyze the impact of the whole Change as you develop the proposal and design. Before drafting the Semantic Delta, check the analysis against the complete solution.

{{change-impact-analysis}}

Compile each applicable Decision Record through the shared Writing rules, including confirmed structure and concrete examples. Reuse confirmed structural decisions. Where a new or reorganized hierarchy is needed, apply the configured decomposition method to the unresolved scope.

6. Generate ready artifacts in dependency order, using the drafting and review units above.

{{artifact-write-entry}}

Use status for dependencies and existing output paths. Keep static guidance, current configuration and target content separate. Write `proposal.md` and `design.md` first. Preserve the verification strategy in `design.md`, including one-time checks and the reasons for retiring obsolete tests.

7. Once `proposal.md` and `design.md` are complete, use the impact analysis to write the Semantic Delta. The Delta may be empty. Reuse existing identities. For changed or removed Sections, check the Formal text. Use the confirmed design for new target content.

8. Validate the Expected Semantic Model with `xirang arch validate --change "<name>"` and fix all errors before continuing. Then write `tasks.md`. Reflect the relevant verification directions in each implementation goal's `Verify:` field.

9. Check each Change Plan artifact against its Definition and Template.

Continue until all `formation.applyRequires` artifacts are done, applying Documentation and gap handling and `xirang-propose#stage-handoff` to newly discovered omissions.

Resolve local concept boundaries and hierarchy from confirmed intent and modeling rules; multiple compliant organizations alone are not blockers. When a remaining choice would change Element identity, scope, confirmed commitments, or a substantive trade-off, stop and ask one focused question before dependent writing. Otherwise choose a supported organization and present structural changes, reasons, and semantic impact in draft review. Handle only minor details autonomously and discuss substantive additions before settling them.

In interactive drafting, apply the [draft review risk check](#draft-review-risk-check), then show each ready mechanism draft with its goals, verification directions and applicable warnings, and wait for feedback before drafting the next group. An interim group is not a completed Change and does not wait for the whole-Change closing gate. In the default mode, present the complete draft after the closing checks, including the warnings from the [draft review risk check](#draft-review-risk-check). In both modes, complete the closing checks for the whole Change before reporting readiness.
