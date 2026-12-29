# Xirang Programmatic Integration

The persisted Xirang Semantic Model is the only semantic authority. Programmatic consumers should use the CLI or read the two partitions under `.xirang/model/` through Xirang model APIs. Source paths, imports, calls, and symbols remain implementation evidence; they are not persisted semantic facts.

## Load Semantic Context

```bash
xirang model show-outline --json
xirang model show-outline <identity> --change <name> --depth 1 --json
xirang model search-elements <query> --tag <tag> --json
xirang model get-elements <identities...> --json
xirang model list-relationships --element <identity> --json
xirang model list-references --json
xirang model list-relationship-kinds --json
xirang model show-neighborhood <identity> --max-hops 2 --edges both --json
```

Each query returns `data.source` as `{model: "current"}` or, with `--change <name>`, `{model: "expected", change: <name>}`. Select the source on every call. Invalid sources fail without data. Use `xirang model check --json` for current model diagnostics.

Outline returns `selection` (including the ancestor chain), `elements` in preorder, global `counts` and, only for a root start, `rootContract.sections`. Search returns `matches` with complete lines, and a `result` window. `get-elements` returns an array of complete Elements with `contract.sections` in authored order. Relationship triples, direct references and Kind definitions have separate queries. Neighborhood distances are from the nearest start; the returned connections form the complete selected subgraph. See [CLI conventions](cli-conventions.md) for field shapes.

## Read Element Contracts

An Element Contract is the `## Contract` body of its Element unit under `.xirang/model/elements/`. Resolve an Element through the model identity index instead of constructing a file path from its identity. Each Section has a stable title within its host Element, and an Example is ordinary content of its host Section, usually in `Key Examples`.

## Change Integration

Use `xirang config project --select decomposition --select modelMaintenance --json` for the two independent paths. To obtain the actual guidance, run `xirang config project --read decomposition` and `xirang config project --read modelMaintenance` separately. Each returns a `# <field>: <path>` line followed by the full file as text. A successful Hook check does not provide either body. If a read fails, report the problem and stop dependent work.

- A complete Change includes both a Change Plan (`proposal.md`, `design.md`, `tasks.md`) and a Semantic Delta. The Plan can constrain implementation even when the Delta is empty. Resolve conflicts between the Plan and the Expected Semantic Model before implementation; neither silently overrides the other.
- Semantic Delta Entries are declared under `.xirang/changes/<name>/{elements,relationships}/`. An empty Delta uses `.delta-noop` instead.
- `xirang show <name> --json` returns a compiled Change summary with `data.valid`, object-level `data.counts`, `data.objects`, `data.proposal`, and any `diagnostics`.
- `xirang check <name> --json` checks the Delta, its Expected Semantic Model, tasks and bound Records without writing to the project.
- `xirang model show-diff --change <name> --summary --json` returns the same `data.objects` and `data.counts` as `show`. `parentChanges` counts added, removed and reparented Elements. Only those have `change.parent`: `after` for additions, `before` for removals, both for moves. A root parent is `null`; an absent key means that side does not exist. Omit `--summary` for complete before/after values of changed fields and Sections.
- `xirang model export-snapshot <directory> --change <name> --json` returns `data.source` and an absolute `data.directory`. Omit `--change` for the current model. Use a new or empty directory outside the project. Treat failed or interrupted exports as incomplete. See [the CLI reference](cli.md#xirang-model).
- `xirang archive <name>` checks and applies the Semantic Delta and archives the Change in a single call. Use it only for authorized delivery. Explicit abandonment uses `--abandon` and leaves the Semantic Model unchanged. See [Archive in the CLI Reference](cli.md#xirang-archive) for delivery conditions.

See [Concepts](concepts.md) for the current Semantic Model and Semantic Delta concepts, and the [Glossary](glossary.md) for project terminology.

## External Or Legacy Input

Former Xirang bundles, change-local `specs/`, and `architecture-delta.c4` are never runtime fallbacks. A Semantic Model Build may use them only as explicitly authorized evidence.
