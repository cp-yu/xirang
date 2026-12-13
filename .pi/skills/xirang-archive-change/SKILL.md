---
name: "xirang-archive-change"
description: "Deliver or abandon a Change in the Xirang change workflow. Use when the user wants to deliver a change or explicitly abandon it without applying its Delta."
license: "MIT"
compatibility: "Requires xirang CLI."
metadata:
  author: "xirang"
  version: "1.0"
  generatedBy: "0.3.0"
---

Deliver or abandon a Change in the Xirang change workflow.

Before doing stage work, load the xirang-common skill from this tool's discovered skills or from ../xirang-common/SKILL.md relative to this skill file, unless its required guidance is already available and current in this Agent's project context. Keep the selected stage while loading it; do not route back or load this stage again. Follow common's on-demand guidance and reuse rules.

Follow the output of `xirang hooks --read archive.before`.

For workflow-managed writes, read the resolved file definition before its instruction and template, and MUST NOT copy definitions, config projections, or reasoning into artifacts.

**Input**: Change name (optional). Follow the selection rules for the requested mode below.

**Steps**

1. **Select change and mode**
   Default to delivery with Quality. Select quick or abandon only on explicit user instruction. The modes are mutually exclusive. Dispatch abandon to step 2 before any delivery checks. If the delivery name cannot be inferred, ask for the exact Change name; do not run `xirang list --json` because it reads Quality. Do not guess. If the explicitly named Change is no longer active, ask the CLI for its existing archive location and stop.

2. **Abandon without delivery**
   Only when the user explicitly requests abandonment, read `.xirang/references/archive/abandon.md`.

3. **Check delivery artifacts**
   Read the commit guide with `xirang config project --read git.commitGuide` alongside the artifact check. Use `schemaName` and `artifacts` from `xirang status --change "<name>" --no-quality --no-records --json` for this artifact check. List incomplete artifacts and confirm before proceeding if any artifact is not `done`. The CLI requests confirmation for incomplete goals and for invalid or unreadable task lists, even with zero pending goals. Do not pass `--yes` to bypass that confirmation without user authorization.

4. **Run archive CLI**
   Run `xirang archive "<change-name>" --json` for default delivery or `xirang archive "<change-name>" --quick --json` for quick delivery. In default mode the CLI is the only Quality gate: the recorded Seal must be valid and its Seal commit must exist in Git. Do not preflight Quality, recheck Review or Opt eligibility, or compare the Seal to HEAD or the working tree. If the CLI rejects the Seal, relay its diagnostic and return to Apply; do not repair Quality in Archive. Quick skips the Seal check; do not create a Seal or report Quality as passed. Every mode moves bound records with the Change unchanged.

   A single call validates and applies the Delta before moving the Change. MUST NOT write Formal manually. If the CLI did not complete a new delivery, including cancellation, failure, or `alreadyArchived`, report the result and stop. Do not treat the presence of an old archive as a new delivery.

   If unrelated uncommitted paths block delivery, commit only implementation that belongs to this Change by the same guide. Leave unrelated work to its owner before retrying.

5. **Commit the new delivery**
   After default or quick delivery, inspect the Git changes and separately commit the actual model sync, archived Change and moved Records, including tracked source deletions. Use the reported archive path and movedRecords; preserve unrelated staged and unstaged work. Stop if ownership is unclear. Follow git.commitGuide; for a file-list guide, group the archived Change and the model sync as one entry each. Without a readable guide, write a concise message for this commit. If Git refuses the commit, report “archived, not committed”; do not rerun archive or merge. After a successful commit, follow archive.after from the receipt using the commit you just made.

6. **Display summary**
   Include change, schema, archive location, quality gate result, and Semantic Model sync result. If reporting Review, Opt or Seal evidence, use the preserved archive record and previously observed evidence; never run a new Quality gate. Disclose known abandoned optimization attempts and remaining warnings. Do not report that CLI created an archive commit, performed a merge or deleted a feature branch.

**Output On Success**

```
## Archive Complete

**Change:** <change-name>
**Schema:** <schema-name>
**Archived to:** .xirang/changes/archive/YYYY-MM-DD-<name>/
**Quality Gate:** <valid Seal commit / skipped by explicit quick request>
**Semantic Model:** <Delta applied or no model writes needed>
```

**Guardrails**
- Keep the selected Change, archive destination, and Formal files it writes exclusive to Archive until the command returns; do not edit or move those paths concurrently.
- Show Review and test evidence only when observed; CLI does not run tests or make Git commits.
- Do not attempt cross-process recovery. If an interrupted execution left local changes, inspect Git diff and the actual model and Change paths before any corrective action; protect unrelated edits.
