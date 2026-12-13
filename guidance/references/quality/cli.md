---
{}
---
# Quality CLI

Quality stores commit-bound Review opinions and wording clarification records by reviewKind, an explicit Opt disposition and a main-agent Seal in one .quality.json record.
`xirang quality baseline <change-name>` records or verifies the active Change’s Git checkout and base commit. Use `--include-dirty` to authorize existing unrelated edits at first entry.

{{quality-commands}}
Exit 0: the baseline was recorded or verified, an opinion was recorded, or status was read successfully
Exit 1: a workflow prerequisite or referenced Git commit is missing
Exit 2: the payload, path or stored format was rejected

{{quality-review-usage}}

A Reviewer opinion carries the Review Context and scope. For incremental Review without early goals, scope.subject must identify the assigned work. Quality rechecks the actual review checkout on write. A main-Agent clarification must reference a selected full-change PASS with a QUESTION, bind its distinct Git descendant, and precede any Opt disposition. The commit diff may only touch this Change directory or add or update Design Records bound to it in the commits. Clarification is not an independent Review.

{{quality-review-inputs}}

{{quality-opt-usage}}

Record actual delivered Opt opinions bound to baseCommit/resultCommit, including inspections with equal commits; not_performed means Opt did not run and cannot replace delivered history. Use the selected full-change PASS as reviewedCommit. The first base is its effective clarification commit or, without clarification, reviewedCommit itself. Each subsequent base follows the prior delivery or a later passing Review on its result or descendant; within a batch, follow the preceding result. The coordinator commits retained changes first. The CLI does not select the disposition or run tests.

{{quality-opt-inputs}}

{{quality-seal-usage}}

The main Agent declares canRun, testsExpectedToPass, testScope and assessment for an existing commit. After the last changed Opt delivery, require an independent full-change/incremental PASS on its result or Git descendant and bind Seal to that reviewed commit. A later no-change Opt does not clear the obligation; clarification does not satisfy it. POST_OPT_REVIEW_REQUIRED means obtain the missing independent Review; SEAL_REVIEW_COMMIT_MISMATCH means use the reviewed commit. Seal does not compare that commit to HEAD or the workspace.

{{quality-seal-inputs}}

On write failure, read the diagnostic and current history. For contention, confirm the writer has finished and check what was actually recorded before retrying. Never overwrite or migrate unsupported Quality files. Stop and report uncertainty about ownership, history or a remaining lock.
