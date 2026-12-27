# Xirang Programmatic Integration

The persisted Xirang Semantic Model is the only semantic authority. Programmatic consumers should use the CLI or read the three partitions under `.xirang/model/` through Xirang model APIs. Source paths, imports, calls, and symbols remain implementation evidence; they are not persisted semantic facts.

## Load Semantic Context

```bash
xirang arch outline --json
xirang arch outline --change <name> --json
xirang arch outline <identity> --depth 1 --json
xirang arch outline --all --relationships --metamodel --json
xirang arch search <query> --json
xirang arch impact <identity> --depth 2 --json
xirang arch query <selected-identities...> --contract --json
xirang arch check --json
```

`data.source.model` is `current` by default. With `--change <name>`, it is `expected` and `data.source.change` identifies the active Change. All outline data comes from the same valid model, including unchanged content. If compilation fails, no outline is returned. Repeat `--change` when expanding a branch. For expected details use `xirang expected <name> <identity> --json`; search, impact and query read only current content.

When starting at the Project Root, explicitly or by default, `data.rootContract.sections` contains every `{title, body}` in order. `rootContract` is absent for other branches, a root without a Contract or an empty model.

Outline returns the top three levels by default. Read `data.selection` for the branch root, actual depth, `shown` and `total`, and `data.counts` for global counts. Each Element includes `identity`, `parent`, relative `depth`, the full `definition` string and `hiddenDescendants`. Expand an Element by passing its identity. `--all` removes the depth limit. Only `--metamodel` includes Element `kind`. Relationships and Metamodel are opt-in and always cover the whole model.

Search matches identities, Definitions and Section titles, not Contract bodies. Element names come from identity and Definition, not a `title` field. Impact returns identity-only refinement and Relationship context; add `--paths` for canonical paths. Batch query returns complete Declarations for only the explicit stable identities and optionally their owned Contracts; it does not expand children or Relationships. File paths do not define identity.

## Read Element Contracts

An Element Contract is the `## Contract` body of its Element unit under `.xirang/model/elements/`. Resolve an Element through the model identity index instead of constructing a file path from its identity. Each Section has a stable title within its host Element, and an Example is ordinary content of its host Section, usually in `Key Examples`.

## Change Integration

Use `xirang config project --select decomposition --select modelMaintenance --json` for the two independent paths. To obtain the actual guidance, run `xirang config project --read decomposition` and `xirang config project --read modelMaintenance` separately. Each returns a `# <field>: <path>` line followed by the full file as text. A successful Hook check does not provide either body. If a read fails, report the problem and stop dependent work.

- A complete Change includes both a Change Plan (`proposal.md`, `design.md`, `tasks.md`) and a Semantic Delta. The Plan can constrain implementation even when the Delta is empty. Resolve conflicts between the Plan and the Expected Semantic Model before implementation; neither silently overrides the other.
- Semantic Delta Entries are declared under `.xirang/changes/<name>/{elements,metamodel,relationships}/`. An empty Delta uses `.delta-noop` instead.
- `xirang show <name> --json` returns a compiled Change summary with `data.valid`, object-level `data.counts`, `data.objects`, `data.proposal`, and any `diagnostics`.
- `xirang check <name> --json` checks the Delta, its Expected Semantic Model, tasks and bound Records without writing to the project.
- `xirang expected <name> --json` returns the same `data.objects` and `data.counts` as `show`. `data.counts.parentChanges` counts added, removed and reparented Elements. Only these have `change.parent`: `after` for additions, `before` for removals, both for moves. A root parent is `null`; an absent key means that side does not exist. Use `hierarchy` in object details for navigation, not to identify changes.
- `xirang expected <name> --export <directory> --json` returns `data.change` and an absolute `data.directory` on success. Read the complete snapshot there, including unchanged Sections, without combining earlier content with the Semantic Delta. The directory must be new or empty and outside the project after resolving links. Do not combine `--export` with identities or `--all`. Treat a failed or interrupted export as incomplete. See [Expected in the CLI Reference](cli.md#xirang-expected).
- `xirang archive <name>` checks and applies the Semantic Delta and archives the Change in a single call. Use it only for authorized delivery. Explicit abandonment uses `--abandon` and leaves the Semantic Model unchanged. See [Archive in the CLI Reference](cli.md#xirang-archive) for delivery conditions.

See [Concepts](concepts.md) for the current Semantic Model and Semantic Delta concepts, and the [Glossary](glossary.md) for project terminology.

## External Or Legacy Input

Former Xirang bundles, change-local `specs/`, and `architecture-delta.c4` are never runtime fallbacks. A Semantic Model Build may use them only as explicitly authorized evidence.
