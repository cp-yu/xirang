---
name: "xirang-archive-change"
description: "Deliver or abandon an Xirang Change. Use when the user wants to deliver a change or explicitly abandon it without applying its Delta."
license: "LicenseRef-MITNC-1.1"
compatibility: "Requires xirang CLI."
metadata:
  author: "xirang"
  version: "1.0"
  generatedBy: "0.3.3"
---

Deliver or abandon an Xirang Change.

Before doing stage work, load the xirang-common skill from this tool's discovered skills, unless its required guidance is already available and current in this Agent's project context. Keep the selected stage while loading it; do not route back or load this stage again. Follow common's on-demand guidance and reuse rules.

Follow the output of `xirang hooks --read archive.before`.

Before navigating or interpreting the Semantic Model, read project-root file `.xirang/references/model/context.md`.

**Input**: Change name (optional). Follow the selection rules for the requested mode below.

**Steps**

1. **Select change and mode**
   Default to delivery. Select abandon only on explicit user instruction and dispatch it to step 2 before any delivery checks. If the delivery name is unclear, ask for the exact Change name. If the explicitly named Change is no longer active, ask the CLI for its existing archive location and stop.

2. **Abandon without delivery**
   Only when the user explicitly requests abandonment, read `.xirang/references/archive/abandon.md`.

3. **Help the user decide whether to deliver**

   Read the commit guide with `xirang config project --read git.commitGuide` if you do not have it yet. Check `formation`, `blockers`, `implementation` and imported Review facts in `quality` with `xirang status "<name>" --no-records`, and the implementation goals and Required Corrections in tasks.md, if you do not already know them.

   Distinguish a full Review from group-only opinions. If Quality is unreadable, report that Review cannot be established and check the artifacts with `--no-quality`.

   Explain what remains incomplete or was skipped and why. Report unknown reasons as unknown. Tell the user if a full Review was neither obtained nor skipped at their request. Explain any known delivery risks, including unmet commitments and evidence gaps that affect the decision.

   You may recommend addressing these issues first. The user decides whether to deliver the Change as it stands.

   When gaps or risks remain, ask whether to deliver in that state. Include a missing, invalid or unreadable task list in that request. Do not ask again when the only outstanding items are user-authorized skips or the user has already explicitly authorized delivery with the same gaps and risks. Pass `--yes` only after the user authorizes delivery.

4. **Run archive CLI**
   Run `xirang archive "<change-name>"`. Bound Records move with the Change unchanged.

   A single call checks and applies the Delta before moving the Change. Do not write the Semantic Model manually. If the CLI did not complete a new delivery, including cancellation, failure, or a previously archived location, report the result and stop. Do not treat the presence of an old archive as a new delivery.

   If unrelated uncommitted paths block delivery, commit only implementation that belongs to this Change by the same guide. Leave unrelated work to its owner before retrying.

5. **Commit the new delivery**
   After delivery, inspect the Git changes and separately commit the actual model sync, archived Change and moved Records, including tracked source deletions. Use the reported archive path and the exact Record filenames moved in this delivery; preserve unrelated staged and unstaged work. Stop if ownership is unclear. Follow git.commitGuide; for a file-list guide, group the archived Change and the model sync as one entry each. Without a readable guide, write a concise message for this commit. If Git refuses the commit, report “archived, not committed”; do not rerun archive or merge. After a successful commit, follow archive.after from the receipt using the commit you just made.

6. **Display summary**
   Report the actual result and any Exchange notices or other warnings that affect the user's decisions. Distinguish CLI archival from later Git operations.

**Output On Success**

```
## Archive Complete

**Change:** <change-name>
**Schema:** <schema-name>
**Archived to:** .xirang/changes/archive/YYYY-MM-DD-<name>/
**Review:** <full Review obtained / skipped at the user's request / not obtained>
**Exchange:** <notices, if any>
**Semantic Model:** <Delta applied or no model writes needed>
```

**Guardrails**
- Keep the selected Change, archive destination, and Semantic Model files it writes exclusive to Archive until the command returns; do not edit or move those paths concurrently.
- Show Review and test evidence only when observed; CLI does not run tests or make Git commits.
- Do not attempt cross-process recovery. If an interrupted execution left local changes, inspect Git diff and the actual model and Change paths before any corrective action; protect unrelated edits.
