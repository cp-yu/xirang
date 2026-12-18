---
{}
---
# Build: Validation and review

**Semantic correction gate.** If any review or recovery step requires changing Candidate semantics, return to authoring and read `.xirang/references/build/authoring.md` before editing the Candidate. Repeat the Modeling Decision Gate if needed. After authoring, restart Step 11 with the revised Candidate and any applicable Record. This gate also applies when resuming review after a failed source or digest check; refreshing provenance alone does not require a return to authoring.

11. After all five layers exist, validate the complete Candidate and prepare any applicable Record provenance. If resolving a conflict or validation error requires changing Candidate semantics, follow the Semantic correction gate.
    - Reconcile existing provenance with the selected active Build Record or documented no-Record decision. Stop on unresolved differences. Preserve an in-progress Candidate with an unsupported layout for explicit reconciliation.
    - When an applicable active Build record exists, reload it under **Inputs and authority** and reconcile conflicts. Classify nature, decision, and applicability; resolve target-affecting pending issues and justify non-applicability or no effect. Excluded and informative material belongs in `build.md` or provenance, not invented Contract obligations. Check the Candidate against the latest Record. Verify that each applicable confirmed commitment is faithfully represented, including its conditions, numbers, timing, exceptions and acceptance outcomes. Resolve omissions and contradictions before continuing.
    - Copy the exact active record bytes to the Candidate's `records/<filename>` under **Output and handoff** below, including its required pre-copy path check on both fresh and resumed Candidates. `xirang candidate validate` checks the Record format and confirmed structure against the Candidate. Any failure blocks promotion readiness.
    - Run `xirang candidate validate --details` after copying. Retain the actual Formal comparison and diff, or the explicit unavailable reason, for independent review and final presentation. Do not reuse a pre-copy digest. The final `reviewDigest` includes `records/<filename>`; review and user confirmation must use this final version. With no record, skip copying, not validation or independent review, and confirm the declared record decision on `build.md` before promotion readiness.
12. After deterministic validation succeeds, delegate one complete semantic review to a generic read-only subagent with a clean context.
    - Provide the absolute project root, Candidate root, `candidate.yaml`, `build.md`, any `records/<filename>`, current `reviewDigest`, authorized scope, authority order, recorded user rulings, validation result, review checklist, and output contract.
    - Require the subagent to independently read candidate.yaml, build.md, all four Candidate partitions, any `records/<filename>`, authority sources, and necessary project evidence. Main-Agent completion claims are not evidence.
    - Review authorization coverage, unauthorized durable semantics, hierarchy, Kinds, Definitions, Definition boundaries against parent/children/siblings, Contracts, mechanism-based Section boundaries, whether rule Sections are free of illustrative examples, whether Acceptance Cases contribute information and are consistent with the rest of the Contract, confinement of those cases to Key Acceptance Cases, Relationships, Authored Views, cross-level overlap, and exception provenance. Apply the mechanism and acceptance criteria only to Contracts this Build writes or revises; a Contract carried over unchanged from the Formal model is not a finding under those criteria alone. When a record source exists, additionally require the subagent to independently recheck accepted normative content applicable to this Candidate, the reasons for non-applicability, and every pending entry's effect on the target. Do not force excluded or informative content into obligations. Report any applicable accepted detail that has no corresponding Candidate semantics, any unresolved pending decision affecting the target, and any Candidate obligation based only on an unconfirmed suggestion or unsupported claim. Check that the selected decomposition guidance is applied consistently and that the same sibling set does not mix responsibility, lifecycle, deployment, or implementation dimensions. Check that recovered legacy/formal content matches current behavior and does not resurrect retired vocabulary or recorded exclusions. Any Candidate modification invalidates the review.
    - Require one structured result with this exact contract:

```json
{
  "result": "PASS | FAIL",
  "findings": [
    {
      "severity": "BLOCKER | HIGH",
      "identity": "element-or-entry-identity",
      "issue": "problem",
      "authorityEvidence": ["path:line"],
      "correction": "required correction"
    }
  ],
  "coverage": {
    "metamodel": true,
    "elements": true,
    "relationships": true,
    "views": true,
    "build": true,
    "authority": true
  }
}
```

    - Only `BLOCKER` and `HIGH` findings fail the gate. If a review finding requires a semantic correction, follow the Semantic correction gate.
    - Any Candidate modification invalidates the review. Rerun `xirang candidate validate --details` to refresh the comparison and digest, and delegate another new clean-context subagent; never resume or reuse the previous review context.
    - If a clean-context subagent is unavailable, fail closed. Do not substitute author self-review or use `xirang-reviewer`.
13. After independent review passes, re-run `xirang candidate validate` and check `valid` and `reviewDigest`.
    - When the digest differs from the reviewed version or a Candidate edit is known, or when validation fails, do not request confirmation. Return to Step 11 under the Semantic correction gate for applicable provenance and validation; repeat Step 12 with a fresh reviewer before requesting confirmation. Apply this gate even without a Record.
    - Before requesting digest confirmation, if the Candidate has Record provenance, use the exact snapshot filename, resolve that active `.xirang/records/<filename>` by exact name, and compare its exact bytes with Candidate `records/<filename>`. Do not infer unchanged active bytes from Candidate validation.
    - A missing, unreadable, or different source invalidates the review and any prior digest confirmation. Do not request confirmation for that version. Reconcile the active source or the no-Record decision, then restart at Step 11 under the Semantic correction gate for applicable source checks, exact copy, validation, and independent review before requesting confirmation again.
    - Only after validation and the applicable source check pass, present the Project Root, Metamodel, hierarchy, Element Definitions, Element Contracts, Relationships, Authored Views, important confirmed decisions, Formal comparison, semantic-review result, and returned `reviewDigest` directly to the user, and ask the user to confirm that exact digest.

## Output and handoff

Copy zero or one Build Record to the Candidate. Use the exact active filename including case. Verify both directory chains with `lstat` before copying, including `.xirang`, the active records directory and the Candidate. Create the Candidate's `records/` directory only if absent under the verified root. Confirm real directories and exact directory entries. Require a regular source and an absent or same-name regular destination. Reject links (including dangling links), extra entries, non-regular files and paths outside the managed roots. Reconcile any different identity before continuing.

Publish raw bytes via an exclusively created temporary file in the verified destination directory and rename it into place. Never write through the destination or reconstruct the snapshot from CLI output. Preserve the active source on failure or interruption. Repeat checks on resume. A missing required snapshot blocks review. Revalidate and independently review the copied version before requesting digest confirmation. Promotion retains the original name and bytes in Build history outside the formal partitions. Only an identical active Record with that exact name may be cleaned up after successful promotion.

Read `.xirang/references/build/promotion.md` only after the user confirms promotion.
