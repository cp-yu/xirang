---
{}
---
# Quality CLI

Quality stores commit-bound Review opinions and wording clarification records by reviewKind, an explicit Opt disposition and a main-agent Seal in one .quality.json record (schemaVersion 5).
`xirang quality baseline <change-name>` records or verifies the active Change’s Git checkout and base commit. Use `--include-dirty` to authorize existing unrelated edits at first entry.

The CLI assigns each opinion recordedRevision from its atomic CAS write revision. Multiple Opt opinions in one transaction share that revision and retain array order. It validates structure, write ordering, Git commits and post-Opt Review ancestry. Callers do not supply opinion revisions. Opinion writes leave tests, workspace freshness checks, tasks.md and the Opt decision to the caller.
{{quality-commands}}
Exit 0: the baseline was recorded or verified, an opinion was recorded, or status was read successfully
Exit 1: a workflow prerequisite or referenced Git commit is missing
Exit 2: the payload, revision, path or stored format was rejected

{{quality-review-usage}}

Record one commit-bound Reviewer opinion or a main-Agent clarification. A clarification must reference the latest full-change PASS with a QUESTION, bind its distinct Git descendant, and precede any Opt disposition. The commit diff may only touch this Change directory or add or update Design Records bound to it in the commits. Clarification is not an independent Review. Revisions are compare-and-swap tokens.

{{quality-review-inputs}}

{{quality-opt-usage}}

Record actual delivered Opt opinions bound to baseCommit/resultCommit, including inspections with equal commits; not_performed means Opt did not run and cannot replace delivered history. The first base is the latest effective clarification commit, or the latest full-change PASS commit if none. Each subsequent base follows the prior delivery or a later passing Review on its result or descendant; within a batch, follow the preceding result. The coordinator commits retained changes first. The CLI does not select the disposition or run tests.

{{quality-opt-inputs}}

{{quality-seal-usage}}

The main Agent declares canRun, testsExpectedToPass, testScope and assessment for an existing commit. After the last changed Opt delivery, require a later full-change/incremental PASS on its result or Git descendant and bind Seal to that reviewed commit. A later no-change Opt does not clear the obligation; clarification does not satisfy it. Unresolved failures still block Seal. POST_OPT_REVIEW_REQUIRED means obtain the missing independent Review; SEAL_REVIEW_COMMIT_MISMATCH means use the reviewed commit. Seal does not compare that commit to HEAD or the workspace.

{{quality-seal-inputs}}

Read the reported revision and diagnostic. Reconcile concurrent changes before retrying. A .quality.json with schemaVersion 4 or older is unsupported: preserve its bytes and ask the user how to proceed. Preserve other unsupported legacy files unchanged; the new protocol never imports their contents.
