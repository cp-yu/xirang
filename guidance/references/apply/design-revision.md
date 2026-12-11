---
{}
---
# Apply Design Revision

Use this when the user requests or rules on a design change during Apply and the revision stays within the Section or Sections the user names in one Element, without adding an Element, changing structure or adding a goal. A named design decision alone is not an eligible scope. Otherwise obtain agreement to return to normal Propose for the affected part. You act under Propose's responsibility for Change artifacts.

{{hook-propose-before}}

Before updating the Record or editing artifacts, present a brief summary of the design change, covering what changes and which Sections or decisions it affects, and wait for the user's confirmation; that confirmation authorizes this revision and the continuation of Apply. A ruling on readings you already presented (including a Review QUESTION) already authorizes them; do not ask again.

Before editing Change artifacts, bind the applicable ruling Records immediately if unbound (including the first Record for this Change): `xirang record bind <filename> --change "<name>"`. Do not edit the artifacts until binding succeeds. If binding was interrupted, recover the applicable unbound Record before resuming the revision. Keep its coverage missing or stale until the revised artifacts are validated and covered. If Apply re-enters with missing or stale coverage, stop the shortcut and explain the need for Propose. Switch only after the user agrees.

1. Revise only the affected wording so it states the confirmed rulings. Handle the eligible rulings from one Review round as one revision of the named Sections, not as separate edit, validation and coverage cycles. If the combined scope is ineligible, stop and obtain agreement to switch to Propose; never split the round to fit this shortcut. Edit the named Section or Sections of this Change's Delta in place. Reconcile any corresponding design decision as needed to keep the Plan consistent. For an unchanged formal Contract Section, add it to this Change's Delta as MODIFIED with its complete target text and list its Element under proposal.md Behavior Source. Follow `.xirang/references/artifacts/semantic-delta.md` and `.xirang/references/model/authoring.md` when not already available.
2. Check the revision against the related Sections and Acceptance Cases of the same Element and the tasks verification directions that reference it; correct any that still assume the replaced reading. If this reveals a conflict beyond the Element or requires a new Element, structural change or new goal, stop the revision, explain the expanded scope, and wait for agreement before switching to Propose.
3. Run `xirang validate --change "<name>" --json`.
4. Follow `.xirang/references/records/coverage.md` to submit coverage for every bound Record after the combined revision. Start from each existing receipt in the Change's `records/` directory: rejudge entries located in revised Sections, cover all confirmed rulings in the applicable Records, and keep the other results unchanged. For a newly bound Record without a receipt, submit its initial coverage under the same gate.
5. Report only what this revision changed, then resume Apply. For a possible wording clarification after a full-change PASS, follow Step 4 before choosing the first Opt baseline.
