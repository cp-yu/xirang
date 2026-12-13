---
{}
---
# Apply Step 5: Seal

If applicable Review findings or rulings are not established, or a QUESTION remains unresolved, complete the QUESTION gate in `.xirang/references/quality/review-findings.md` before recording Seal, including on resumed or direct entry. When the findings and rulings are established and none remains unresolved, proceed without loading that reference.

When sealing a wording clarification with no retained Opt changes, follow the wording decision in `.xirang/references/quality/wording-clarification.md` with stage=seal. Use the verified clarification commit B and its current verification evidence, not the original reviewed commit A or a disposition reason. On resumed or direct entry, pending edits or later unverified work that affect the intended delivery make B's old evidence insufficient, even when B still exists. Return to verification or Review before Seal. Ignore Quality-JSON-only bookkeeping changes when checking evidence applicability. This does not add a CLI restriction on Seal commit selection.

Before Seal, ensure all delegated Reviews have concluded, all valid opinions are recorded, and all required work, corrections and verification are complete. Assess the final implementation against the Change and the available evidence.

Run `xirang quality seal <change-name>` using the generated Seal schema. Only Quality record commits advancing HEAD do not change the evaluated implementation commit. Seal does not run tests or compare the commit with HEAD/workspace.

After Seal succeeds, Archive may run its independent gates. Do not separately commit Quality JSON before Seal or Archive.
