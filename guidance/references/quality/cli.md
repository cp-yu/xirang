---
{}
---
# Quality CLI

`.quality.json` keeps this Change's baseline, the imported Reviewer opinions and Opt deliveries, and the reason when Opt did not run. Each Review or Opt assignment has its own directory under `.xirang/exchange/<change>/<assignmentId>/` holding its context and delivery.

{{quality-commands}}

## Review assignments

{{quality-review-inputs}}

## Opt assignments

{{quality-opt-inputs}}

On write failure, read the diagnostic and current history. For contention, confirm the writer has finished and check what was actually recorded before retrying. Leave unsupported Quality files intact and ask the user how to proceed.
