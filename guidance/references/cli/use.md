---
{}
---
# CLI results

Use the default CLI output for direct reading. When processing command results programmatically, consider adding `--json` where supported.

For one-shot commands in JSON mode, supply the required arguments and any authorized confirmations up front. Parse stdout once. `success` reflects the exit status; read `data` for the requested result and `diagnostics` for problems, their scope and next steps. A failed call can still supply usable data.
