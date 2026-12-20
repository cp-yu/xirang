---
{}
---
# Build: Promotion

14. After the user confirms the exact independently reviewed digest, re-run `xirang candidate check --json`. Require `data.valid: true` and compare `data.reviewDigest` with the independently reviewed and confirmed digest. Any Candidate edit, by the user or the Agent, invalidates the prior independent review and digest confirmation. The digest includes `candidate.yaml` as well as the Candidate content and any provenance.
    - When the digest differs from the reviewed version or a Candidate edit is known, or when the check fails, read `.xirang/references/build/review.md`, renew applicable provenance and checks, and repeat Step 12 with a fresh reviewer before asking for confirmation through Step 13. Apply this gate even without a Record; editing the Candidate is not approval of its new digest.
    - If the Candidate has Record provenance, immediately before promotion use the exact snapshot filename, resolve that active `.xirang/records/<filename>` by exact name, and compare its exact bytes with Candidate `records/<filename>`. A missing, unreadable, or different source blocks promotion: the prior confirmation is no longer usable; reconcile the active source or its absence and return to `.xirang/references/build/review.md` at Step 11 under its Semantic correction gate for source checks, exact copy, checks, independent review, and digest confirmation as applicable.
    - Keep the reviewed snapshot’s exact filename and byte hash for the post-promotion check. Only after the check and the applicable source check pass, run `xirang candidate promote --digest <reviewDigest>` with the exact confirmed digest.
    - Promotion replaces the three Semantic Model partitions in `.xirang/model/` with the Candidate as a whole; a unit absent from the Candidate is not retained. Likewise, legacy fields such as Kind `nodePresentation` and `presentation` that the Candidate omits are not carried over; their previous values remain in Build history. Treat multiple review rounds and repeated checks as the expected flow.
15. After promotion succeeds, verify these postconditions in order:
    - Run `xirang candidate status` and verify that `active` is false.
    - Verify `.xirang/model/metamodel`, `.xirang/model/elements`, and `.xirang/model/relationships` are real directories, even when a partition is empty.
    - Run `xirang arch check` and require success. Report warnings without failing the postcondition.
    - Verify the reported history path is a real entry under `.xirang/history/builds/` for this digest. Check its promotion metadata, build.md and previous model. For a copied Build Record, verify its sole `records/<filename>` snapshot by exact name and byte hash against the reviewed copy. Check containment and reject links before reading. Without a source, expect no snapshot.
    - For a copied Record, check the reported cleanup result and the active source. Only the byte-identical version under the same exact name may have been removed. Report missing, changed or retained sources.
    - Report Build complete only after all checks pass. On failure, report whether promotion succeeded, the failed condition, and the state of the Semantic Model and Candidate; MUST NOT retry promotion automatically.
