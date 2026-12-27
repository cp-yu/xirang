---
{}
---
**Xirang Semantic Model Context**
- Resolve the absolute path to the project root directory. The Semantic Model is stored in `.xirang/model/{metamodel,elements,relationships}/`. Use the CLI queries below to retrieve the context you need without loading the entire model. You can combine them with any available tools that suit the question. Use the CLI-reported source for the current semantic state.
- Use `identity` as the only way to reference a semantic object, not its file path or position in a file.
- Read relevant parent and children as abstraction/refinement context. Do not assume a fixed element-kind hierarchy or treat nesting as ownership.
- An Element Contract is the body of its Element unit: one Element has at most one Contract, expressed as `## Contract`, and whether a Contract is required comes from the `contract` field of its Element Kind.
- Reuse the default outline of the applicable model if it is complete and up to date in your context. Otherwise, run `xirang arch outline` as a separate step and read the full output. For the Expected Semantic Model, add `--change <name>` to every outline command. Indentation shows parentage and `(+N)` counts hidden descendants. Use the Definitions to choose relevant branches, and expand them with `xirang arch outline <identity>`. Use `--all` to expand the entire branch.

For the current Semantic Model:

- Use `xirang arch impact <identity> --depth <n>` for `containment` (ancestors and descendants), `relationships` (neighbors and hops) and `referencedBy` (direct reference locations). Use `--paths` only when relationship paths are needed; impact never returns Element Definitions or Contracts.
- Use `xirang arch query <identity>` for the complete Declaration of a selected identity; add `--contract` only when that Element Contract is needed.
- `xirang arch search` matches only identities, Definitions and Section titles; to cover Contract bodies, use your available search tools within `.xirang/model/`.

For details of the Expected Semantic Model, use `xirang expected`.

- Read as much of each relevant Element as the current decision requires. Follow references that supply part of the answer.
- You can use progressive disclosure to bring the Semantic Model into context. Definitions, Section titles and example headings can help identify what you need to read, but cannot by themselves establish that you have read enough.
- Look further if what you have read does not answer the question, your decision depends on an unsupported assumption, or an unchecked lead could change your decision.
- If you cannot resolve a material gap, narrow your conclusion or state what remains unknown.
- Keep each batch or expanded read focused on a specific question.
- Use concurrency only for bounded, independent reads. Do not emit or retain raw nested JSON when a concise projection or selected fields answer the question.
- If a tool truncates output, treat it as incomplete: narrow the query or split it into bounded reads, then retrieve and verify the missing portion before relying on the result.
- If specific semantic context is missing, query that identity rather than expanding every identity returned by impact. If global model understanding is lost after context compression or session switch, recover with `xirang arch outline` and selected semantic reads.
- Before authoring or revising artifacts, read `.xirang/references/configuration/use.md` and reuse current effective configuration and guidance.
- Do not guess missing Definition or Contract semantics from identity, an old summary, residual conversation context, or implementation evidence.
- Default unit naming is `elements/<identity>.md`, `metamodel/<kind identity>.md`, and `relationships/<relationship kind identity>.yaml` grouped by Relationship Kind; a change reuses these names under `.xirang/changes/<name>/`. Directory and file names carry no model semantics: every entry declares its own `entity` and `identity`, and loading locates entries by those, never by path.
- Treat code paths, symbols, imports, and calls from CodeGraph or ACE/`rg`/`read` as current implementation evidence only; do not promote them to elements or relationships without declared model intent.
- Distinguish a valid empty result from an unavailable source (`Semantic Model unavailable`). Report the CLI diagnostic and use only the evidence or target source it identifies as available for the work. In read-only exploration, disclose limits and use available evidence. Stop compiling or writing semantics if a required baseline is invalid. Never present an unavailable model as a valid empty model.
