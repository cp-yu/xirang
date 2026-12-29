---
{}
---
# Build: Checks and review

**Semantic correction gate.** If any review or recovery step requires changing Candidate semantics, return to authoring and read `.xirang/references/build/authoring.md` before editing the Candidate. Repeat the Modeling Decision Gate if needed. After authoring, restart Step 11 with the revised Candidate and any applicable Record. This gate also applies when resuming review after a failed source or digest check; refreshing provenance alone does not require a return to authoring.

11. After all three authoring steps, check the complete Candidate and prepare any applicable Record provenance. If resolving a conflict or check error requires changing Candidate semantics, follow the Semantic correction gate.
    - Reconcile existing provenance with the selected active Build Record or documented no-Record decision. Stop on unresolved differences. Preserve an in-progress Candidate with an unsupported layout for explicit reconciliation.
    - When an applicable active Build record exists, reload it under **Inputs and authority** and reconcile conflicts. Classify nature, decision, and applicability; resolve target-affecting pending issues and justify non-applicability or no effect. Excluded and informative material belongs in `build.md` or provenance, not invented Contract obligations. Check the Candidate against the latest Record. Verify that each applicable confirmed commitment is faithfully represented, including its conditions, numbers, timing, exceptions and acceptance outcomes. Resolve omissions and contradictions before continuing.
    - Copy the exact active record bytes to the Candidate's `records/<filename>` under **Output and handoff** below, including its required pre-copy path check on both fresh and resumed Candidates. `xirang candidate check` checks the Record format and confirmed structure against the Candidate. Any failure blocks promotion readiness.
    - Run `xirang candidate check --comparison` after copying. Retain the actual comparison and diff against the current Semantic Model, or the explicit unavailable reason, for independent review and final presentation. Do not reuse a pre-copy digest. The final `reviewDigest` includes `records/<filename>`; review and user confirmation must use this final version. With no record, skip copying, not the check or independent review, and confirm the declared record decision on `build.md` before promotion readiness.
12. After deterministic checks pass, delegate one complete semantic review to a generic read-only Subagent with a clean context.
    - Provide the absolute project root, Candidate root, `candidate.yaml`, `build.md`, any `records/<filename>`, current `reviewDigest`, authorized scope, authority order, recorded user rulings, check result, review checklist, and output contract.
    - Require the Subagent to independently read candidate.yaml, build.md, both Candidate partitions, any `records/<filename>`, authority sources, and necessary project evidence. Agent completion claims are not evidence.
    - Review authorization coverage, unauthorized durable semantics, hierarchy, Relationship Kind definitions, Element Definitions, Definition boundaries against parent/children/siblings, Contracts, mechanism-based Section boundaries, whether rule Sections are free of illustrative examples, whether examples contribute information and are consistent with the rest of the Contract, confinement of examples to Key Examples, Relationships, cross-level overlap, and exception provenance. Apply the mechanism and example criteria only to Contracts this Build writes or revises; a Contract carried over unchanged from the current Semantic Model is not a finding under those criteria alone. When a record source exists, additionally require the Subagent to independently recheck accepted normative content applicable to this Candidate, the reasons for non-applicability, and every pending entry's effect on the target. Do not force excluded or informative content into obligations. Report any applicable accepted detail that has no corresponding Candidate semantics, any unresolved pending decision affecting the target, and any Candidate obligation based only on an unconfirmed suggestion or unsupported claim. Check that the selected decomposition guidance is applied consistently and that each child refines its parent and has commitments worth understanding independently. Check that content recovered from legacy sources or the current Semantic Model matches current behavior and does not resurrect retired vocabulary or recorded exclusions. Any Candidate modification invalidates the review.
    - This generic review does not require a preinstalled Reviewer, Optimizer or Experimenter artifact. Require one structured result with this exact contract:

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
    "elements": true,
    "relationships": true,
    "build": true,
    "authority": true
  }
}
```

    - Only `BLOCKER` and `HIGH` findings fail the gate. If a review finding requires a semantic correction, follow the Semantic correction gate.
    - Any Candidate modification invalidates the review. Rerun `xirang candidate check --comparison` to refresh the comparison and digest, and delegate another new clean-context Subagent; never resume or reuse the previous review context.
    - If a clean-context Subagent is unavailable, fail closed. Do not substitute author self-review or use `xirang-reviewer`.
13. After independent review passes, re-run `xirang candidate check --json` and check `data.valid` and `data.reviewDigest`.
    - When the digest differs from the reviewed version or a Candidate edit is known, or when the check fails, do not request confirmation. Return to Step 11 under the Semantic correction gate for applicable provenance and checks; repeat Step 12 with a fresh Subagent before requesting confirmation. Apply this gate even without a Record.
    - Before requesting digest confirmation, if the Candidate has Record provenance, use the exact snapshot filename, resolve that active `.xirang/records/<filename>` by exact name, and compare its exact bytes with Candidate `records/<filename>`. Do not infer unchanged active bytes from the Candidate check.
    - A missing, unreadable, or different source invalidates the review and any prior digest confirmation. Do not request confirmation for that version. Reconcile the active source or the no-Record decision, then restart at Step 11 under the Semantic correction gate for applicable source checks, exact copy, checks, and independent review before requesting confirmation again.
    - Only after the check and the applicable source check pass, present the Project Root, hierarchy, Element Definitions, Element Contracts, Relationship Kinds and their Relationships, important confirmed decisions, comparison with the current Semantic Model, semantic-review result, and returned `reviewDigest` directly to the user, and ask the user to confirm that exact digest.

## Output and handoff

Copy zero or one Build Record to the Candidate. Use the exact active filename including case. Verify both directory chains with `lstat` before copying, including `.xirang`, the active records directory and the Candidate. Create the Candidate's `records/` directory only if absent under the verified root. Confirm real directories and exact directory entries. Require a regular source and an absent or same-name regular destination. Reject links (including dangling links), extra entries, non-regular files and paths outside the managed roots. Reconcile any different identity before continuing.

Publish raw bytes via an exclusively created temporary file in the verified destination directory and rename it into place. Never write through the destination or reconstruct the snapshot from CLI output. Preserve the active source on failure or interruption. Repeat checks on resume. A missing required snapshot blocks review. Recheck and independently review the copied version before requesting digest confirmation. Promotion retains the original name and bytes in Build history outside the Semantic Model partitions. Only an identical active Record with that exact name may be cleaned up after successful promotion.

Read `.xirang/references/build/promotion.md` only after the user confirms promotion.
