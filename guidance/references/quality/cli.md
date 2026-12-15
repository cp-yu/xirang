---
{}
---
# Quality CLI

`.quality.json` keeps this Change's baseline, the imported Reviewer opinions and Opt deliveries, and the reason when Opt did not run. Each Review or Opt assignment has its own directory under `.xirang/exchange/<change>/<assignmentId>/` holding its context and delivery. On a legacy active Change without `.change-instance-id`, `quality baseline` validates the current Quality record first and initializes identity only when the original Exchange has no unowned local material. If baseline runs in a linked Git worktree before the Change isolation record exists, pass `--exchange-root <absolute-project-root>` to identify the Exchange checkout; the CLI verifies that it is a Git checkout in the same repository and, when an isolation record exists, requires the roots to match. Commit the generated identity file before creating a delegation; ambiguous Exchange files are preserved and reported.

{{quality-commands}}

## Review assignments

{{quality-review-inputs}}

## Opt assignments

{{quality-opt-inputs}}

On write failure, read the diagnostic and current history. For contention, confirm the writer has finished and check what was actually recorded before retrying. Leave unsupported Quality files intact and ask the user how to proceed.
