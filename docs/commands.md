# Workflow Skills And Architecture Commands

`xirang setup` installs the workspace and tool guidance without writing project semantics. Remove the obsolete `--project-definition` argument. Use Build or the first Change to create the complete formal model. The four formal partitions are logical: empty partitions need not exist on disk or in Git. The initial delivery does not create `.gitkeep` files; existing placeholders may remain and carry no semantics. Malformed content in an existing partition is still rejected.

Xirang exposes managed workflows as skills. It does not generate a parallel slash-command surface.

## Workflow Skills

| Skill | Purpose |
|---|---|
| `xirang-explore` | Investigate requirements without modifying code or artifacts |
| `xirang-propose` | Create or revise a complete Change Plan and Semantic Delta |
| `xirang-apply-change` | Implement and verify the agreed improvements and their combined effect |
| `xirang-archive-change` | Deliver a Change, or abandon it without applying its Delta |
| `xirang-build` | Build a versioned Semantic Model candidate from repository evidence |
| `xirang-snack` | Create or update a complete Change from an existing implementation |
| `xirang-common` | Shared foundation loaded before any stage; selects a stage from a natural-language request |

Invocation syntax varies by agent tool. See [Supported Tools](supported-tools.md).

## Architecture CLI

### Browse

```bash
xirang view [--port <n>]
```

Starts the vendored LikeC4 engine in the project root and serves the Semantic Model with on-demand Contracts.

### Outline

```bash
xirang arch outline [--definitions] [--definition-depth <n>] [--relationships] [--metamodel] [--format text|markdown|json]
xirang arch snapshot [--format text|markdown|json]
```

Projects all Elements in preorder with `parent` and `depth`. `selection` shows which expansions are loaded. `snapshot` selects all Definitions, Relationships and Metamodel Kinds. It gives the same output as `arch outline --definitions --definition-depth <n> --relationships --metamodel` with `n` set to the deepest Element's depth (0 for an empty model). Definition depth controls only which Element Definitions are loaded; it does not hide Elements or load Contracts.

### Search

```bash
xirang arch search <query> [--limit <n>] [--json]
```

Check `matching` for search rules and `result` for `total`, `returned`, `limit` and `truncated`. Individual hit excerpts also report truncation and original length. Use `query` for complete content.

### Impact

```bash
xirang arch impact <identities...> [--depth <n>] [--paths] [--json]
```

Separates `containment`, `relationships` and `referencedBy`. Depth bounds descendant levels and relationship hops; ancestors and direct references are independent of this limit. `relationships.counts` includes every edge whose endpoints are both in the set of focus Elements and relationship neighbors. Being an ancestor or descendant alone does not qualify an Element. `--paths` adds edges and canonical shortest paths with arrows in the actual relationship direction. Use the returned identities to select a bounded semantic read.

### Query

```bash
xirang arch query <identities...> [--contract] [--json]
```

Reads complete Declarations for explicit stable identities, with complete owned Contracts only when `--contract` is present. `contract` distinguishes `required`, `present`, `sectionCount` and `included`. If a requested Element lacks a required Contract, the query returns its Declaration with a warning, `present: false` and `sectionCount: 0`. `arch validate` still reports the missing Contract as an error. The command is atomic for a batch: an unknown identity fails the whole request. LikeC4 FQNs are derived generation artifacts and never address the persistent source; use `xirang arch search` to find identities first.

### Validate

```bash
xirang arch validate [--json]
xirang arch validate --change <name> [--json]
```

Validates the formal Semantic Model under `.xirang/model/`, or the Expected Semantic Model of an active change with `--change`. JSON reports `scope`, `valid` and error/warning counts. Use `xirang validate --change <name> --preview` to include workflow checks and computed changes.

### Plan a removal

```bash
xirang arch plan-remove <identity> [--change <name>] [--json]
```

Without a Change, `analysis.mode` is `formal-only` and `handled` is `null`. With an active Change, inspect unresolved Relationships, references and descendants separately from handled dependencies. An unknown or archived Change fails both removal planning and model validation.

### Export

```bash
xirang arch export [--format png|svg|pdf] [--output <directory>]
```

Exports architecture diagrams without changing the semantic model.

## Project Candidate

```bash
xirang candidate init --from current
xirang candidate init --from clean
xirang candidate init --from-path <path>
xirang candidate status [--details] [--json]
xirang candidate validate [--details] [--json]
xirang candidate promote --digest <reviewDigest>
```

Build authors the Semantic Model in one isolated Candidate. Status reports completeness without validation. Use `validate --details` for inventory and the Formal comparison. Validation is read-only, and promotion requires the exact digest confirmed by the user.
