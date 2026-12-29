---
{}
---
**Xirang Semantic Model Context**
- Resolve the absolute path to the project root directory. Use the CLI queries below to retrieve the context you need without loading the entire model. You can combine them with any available tools that suit the question. Use the CLI-reported source to distinguish the current Semantic Model from a specific Change's Expected Semantic Model.
- Read relevant parent and child Elements to understand how each child refines its parent. Do not infer ownership or composition from the hierarchy alone.
- Use `tags` and `note` as aids to discovery and understanding, not as requirements.

Reuse the default outline of the applicable model if it is complete and up to date in your context. Otherwise, run the corresponding command as a separate step and read the full output:

- current Semantic Model: `xirang model show-outline`
- Expected Semantic Model: `xirang model show-outline --change <name>`

For the Expected Semantic Model, add `--change <name>` to every model query, including branch outlines.

Use the Definitions to choose relevant branches, and expand them by adding their identity to the outline command.

Both models support the same queries under `xirang model`: `search-elements`, `get-elements`, `list-relationships`, `list-references`, `list-relationship-kinds` and `show-neighborhood`. Consult each command's `--help` as needed.

Use connections as leads. Whether a connected Element is affected depends on the semantics involved.

To see what a Change modifies, use `xirang model show-diff --change <name>`. Add `--summary` for the diff summary. To understand the resulting project requirements, read the Expected Semantic Model, including relevant unchanged content.

When an external tool needs the complete model as files, use `xirang model export-snapshot <directory>` with the same model selection.

- Read as much of each relevant Element as the current decision requires. Follow references that supply part of the answer.
- You can use progressive disclosure to bring the Semantic Model into context. Definitions, Section titles and example headings can help identify what you need to read, but cannot by themselves establish that you have read enough.
- Look further if what you have read does not answer the question, your decision depends on an unsupported assumption, or an unchecked lead could change your decision.
- If you cannot resolve a material gap, narrow your conclusion or state what remains unknown.
- Keep each batch or expanded read focused on a specific question.
- Use concurrency only for bounded, independent reads. Do not emit or retain raw nested JSON when a concise projection or selected fields answer the question.
- If a tool truncates output, treat it as incomplete: narrow the query or split it into bounded reads, then retrieve and verify the missing portion before relying on the result.
- If specific semantic context is missing, query that identity. If global model understanding is lost after context compression or session switch, recover with the applicable model's default outline and selected semantic reads.
- Before authoring or revising artifacts, read `.xirang/references/configuration/use.md` and reuse current effective configuration and guidance.
- Do not guess missing Definition or Contract semantics from identity, an old summary, residual conversation context, or implementation evidence.
- Treat code paths, symbols, imports, and calls from CodeGraph or ACE/`rg`/`read` as current implementation evidence only; do not promote them to elements or relationships without declared model intent.
- Distinguish a valid empty result from an unavailable source. Report the CLI diagnostic and use only the evidence or target source it identifies as available for the work. In read-only exploration, disclose limits and use available evidence. Stop compiling or writing semantics if a required baseline is invalid. Never present an unavailable model as a valid empty model.
