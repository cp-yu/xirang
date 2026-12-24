---
{}
---
# CLI results

Use the default CLI output for direct reading. When processing command results programmatically, consider adding `--json` where supported.

For one-shot commands in JSON mode, supply the required arguments and any authorized confirmations up front. Parse stdout once. `success` reflects the exit status; read `data` for the requested result and `diagnostics` for problems, their scope and next steps. A failed call can still supply usable data; partial results are marked incomplete.

Results place each kind of information in a fixed field: `change` describes only what changed, `hierarchy` gives navigation context rather than changes, `included: false` marks content that exists but was not returned, `result.truncated` marks a cut list, `data.blockers` lists issues that block progress, and `guidance` carries additional guidance to follow.
