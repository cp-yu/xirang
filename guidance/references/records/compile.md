---
{}
---
# Decision Record Compilation

## Writing rules

Compile only accepted normative content applicable to the current target into commitments. Check each requirement where it applies: in the Change Plan, the Expected Semantic Model, or the complete Candidate.

Compile confirmed normative scenarios that express enduring project requirements as Acceptance Cases in `Key Acceptance Cases`, verbatim or with equally concrete inputs and outcomes. Discussion examples alone do not establish acceptance outcomes. Keep A and C with events ABC, ACD, and AB and their results; a generic "all tags versus some tags" case is not equivalent. Preserve confirmed numbers, timing, and exceptions wherever the corresponding requirements are expressed. If the confirmed per-source candidate limit K is configurable with default 32, write default 32, not just "a configurable limit".

Compile each confirmed `structure` object into the matching Delta or Candidate entry, or leave it as a no-op when the target already matches. Pending suggestions do not become settled design. Excluded alternatives and informative entries retain necessary reasons or evidence in Plan, `build.md`, or provenance; do not invent Contract obligations for them.

## Output and handoff

Consumers explicitly select the named Change or active Candidate; never infer a target from cwd.

For a Change, use the records bound to it plus applicable unbound Change-context records; a record bound to another Change does not apply. Once the Change identity is resolved, bind each selected unbound record with `xirang record bind <filename> --change "<name>"`. A Change may bind several records; a record belongs to one Change. Binding fixes ownership only: the record stays active and may still be updated. Check the affected commitments against the confirmed sources. `xirang validate --change "<name>"` checks the confirmed structure of every binding against the complete target. Archive moves bound records with the Change.
