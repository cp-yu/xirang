---
{}
---
# Quality CLI

`.quality.json` keeps this Change's baseline, the imported Reviewer opinions and Optimization deliveries, and the reason when Optimization did not run. Each Review or Optimization assignment has its own directory under `.xirang/exchange/<change>/<assignmentId>/` holding its context and delivery. On a legacy active Change without `.change-instance-id`, `quality baseline` validates the current Quality record first and initializes identity only when the Exchange is empty or contains only empty recognized receipt markers, and both original and implementation checkout archive histories are determinate. Pending history on either root or non-empty local Exchange material is preserved and reported. During early Review, keep the detached Review checkout, implementation checkout, assignment Context and Exchange owner on the same Change UUID; a missing or conflicting implementation identity blocks assignment, opening and first import. If baseline runs in a linked Git worktree before the Change isolation record exists, pass `--exchange-root <absolute-project-root>` to identify the Exchange checkout; the CLI verifies that it is a Git checkout in the same repository and, when an isolation record exists, requires the roots to match. Commit the generated identity file before creating a delegation; ambiguous Exchange files are preserved and reported.

{{quality-commands}}

`quality status` reports `baseline.status`, imported Review and Optimization facts, and `assignments`. Match `outstanding` IDs to those assignments; `delivered` means the file has arrived, while `imported` means it is in the formal history. `quality assign` returns `operation: created`; `quality open` returns `opened` or `resumed`. Both return `paths.context` and `paths.delivery`.

## Review assignments

{{quality-review-inputs}}

## Optimization assignments

{{quality-opt-inputs}}

Allow only one writer at a time in the same implementation checkout. A wait timeout alone does not establish that the current writer has stopped.

On write failure, read the diagnostic and current history. For contention, confirm the writer has finished and check what was actually recorded before retrying. Leave unsupported Quality files intact and ask the user how to proceed.
