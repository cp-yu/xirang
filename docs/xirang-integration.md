# Xirang Programmatic Integration

The persisted Xirang Semantic Model is the only semantic authority. Programmatic consumers should use the CLI or read the three partitions under `.xirang/model/` through Xirang model APIs. Source paths, imports, calls, and symbols remain implementation evidence; they are not persisted semantic facts.

## Load Semantic Context

```bash
xirang arch outline --json
xirang arch search <query> --json
xirang arch impact <identity> --depth 2 --json
xirang arch query <selected-identities...> --contract --json
xirang arch check --json
```

Outline returns the complete Element hierarchy. Request depth-bounded Definitions, Relationships and Metamodel Kinds with `--definition-depth <n>`, `--relationships` and `--metamodel`. Impact returns identity-only refinement and Relationship context; add `--paths` for canonical paths. Batch query returns complete Declarations for only the explicit stable identities and optionally their owned Contracts; it does not expand children or Relationships. File paths do not define identity.

## Read Element Contracts

An Element Contract is the `## Contract` body of its Element unit under `.xirang/model/elements/`. Resolve an Element through the model identity index instead of constructing a file path from its identity. Each Section has a stable title within its host Element, and an Example is ordinary content of its host Section, usually in `Key Examples`.

## Change Integration

- Semantic Delta Entries are declared under `.xirang/changes/<name>/{elements,metamodel,relationships}/`.
- The Change Plan (`proposal.md`, `design.md`, `tasks.md`) can constrain implementation even when the Semantic Delta is empty. Resolve conflicts between the Plan and the target model before implementation; neither silently overrides the other.
- `xirang show <name> --json` returns a compiled Change summary with `data.valid`, object-level `data.counts`, `data.objects`, `data.proposal`, and any `diagnostics`.
- `xirang check <name> --json` checks the Delta, its Expected Semantic Model, tasks and bound Records without writing to the project.
- `xirang expected <name> --json` returns the index in `data.objects` and object counts in `data.counts`.
- `xirang archive <name>` applies a valid Semantic Delta and archives the Change in a single operation.
- `xirang archive <name>` enforces lifecycle gates and moves the complete Change into audit history.

See [Concepts](concepts.md) for the current Semantic Model and Semantic Delta concepts, and the [Glossary](glossary.md) for project terminology.

## External Or Legacy Input

Former Xirang bundles, change-local `specs/`, and `architecture-delta.c4` are never runtime fallbacks. Project Build may use them only as explicitly authorized evidence.
