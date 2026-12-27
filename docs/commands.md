# Stage Skills and Semantic Model Commands

`xirang setup` installs the workspace and Agent guidance without writing project semantics. It does not accept `--project-definition`. Use Build or deliver the first Change to establish the Semantic Model. Empty partitions need not exist on disk or in Git. Xirang does not create `.gitkeep` files; existing placeholders may remain and carry no semantics. Malformed content in an existing partition is still rejected.

Xirang exposes its managed stages as skills. It does not generate a parallel slash-command surface.

## Stage Skills

| Skill | Purpose |
|---|---|
| `xirang-explore` | Clarify intent and design without implementing the Change or drafting its artifacts |
| `xirang-propose` | Create or revise a complete Change from a sufficiently established design |
| `xirang-apply-change` | Implement the agreed improvements, verify their individual and combined results, and coordinate independent Review |
| `xirang-archive-change` | Deliver a Change, or abandon it without applying its Delta |
| `xirang-build` | Build or rebuild the Semantic Model as one reviewed Candidate |
| `xirang-snack` | Create or update a complete Change from an existing implementation |
| `xirang-common` | Shared foundation loaded before any stage; selects a stage from a natural-language request |

Invocation syntax varies by Agent tool. See [Supported Tools](supported-tools.md) for entry points and [Stage Sequences](workflows.md) for how the stages work together.

Before deciding whether or how a Change affects the existing Semantic Model, Explore (including a return to Explore), Propose and Snack use both `xirang config project --read decomposition` and `xirang config project --read modelMaintenance`. This applies even if the Semantic Delta turns out to be empty. Build uses decomposition guidance for hierarchy work, not the maintenance policy.

## Semantic Model CLI

### Outline

```bash
xirang arch outline [identity] [--change <name>] [--depth <n> | --all] [--relationships] [--metamodel] [--format text|markdown] [--json]
```

The outline identifies its source. It reads the current Semantic Model by default. Pass `--change <name>` on every outline call to read the Expected Semantic Model of an active Change. If the target is invalid, the command fails rather than switching sources.

Start at the Project Root or the given Element. Only a branch starting at the Project Root includes its complete Contract, if present, even at depth 0. Each entry shows its identity and full Definition. Indentation shows parentage; `(+N)` counts hidden descendants. Pick an identity marked `(+N)` and run `xirang arch outline <identity>` to expand that branch.

The starting Element is at depth 0. The default maximum depth is `architecture.outline.definitionDepth` (2, or three levels). Use `--depth 0` for just the starting Element or `--all` for the whole branch. Neither changes the configuration. `--metamodel` adds Element kinds and the complete Metamodel; `--relationships` includes all Relationships, even those with endpoints outside the branch. For the complete hierarchy and both expansions, run `xirang arch outline --all --relationships --metamodel`. For other Contracts, use `xirang arch query <identity> --contract` for current content or `xirang expected <name> <identity>` for expected content.

### Search

```bash
xirang arch search <query> [--limit <n>] [--json]
```

Literal, case-insensitive matches rank by exact identity, partial identity, Definition, then Section title. Ties sort by identity. Each Element appears once with all its hits; the limit applies after sorting. Search does not inspect Contract bodies. Check `matching` for search rules and `result` for `total`, `returned`, `limit` and `truncated`. Individual hit excerpts also report truncation and original length. Use `query` for complete content.

### Impact

```bash
xirang arch impact <identities...> [--depth <n>] [--paths] [--json]
```

Separates `containment`, `relationships` and `referencedBy`. Depth bounds descendant levels and relationship hops; ancestors and direct references are independent of this limit. `relationships.counts` includes every edge whose endpoints are both in the set of focus Elements and relationship neighbors. Being an ancestor or descendant alone does not qualify an Element. `--paths` adds edges and canonical shortest paths with arrows in the actual relationship direction. Use the returned identities to select a bounded semantic read.

### Query

```bash
xirang arch query <identities...> [--contract] [--json]
```

Reads complete Declarations for explicit stable identities, with complete owned Contracts only when `--contract` is present. `contract` distinguishes `required`, `present`, `sectionCount` and `included`. If a requested Element lacks a required Contract, the query returns its Declaration with a warning, `present: false` and `sectionCount: 0`. `arch check` still reports the missing Contract as an error. The command is atomic for a batch: an unknown identity fails the whole request. Use `xirang arch search` to find identities first.

### Check

```bash
xirang arch check [--json]
```

Checks the current Semantic Model under `.xirang/model/`. JSON reports `scope`, `valid` and error and warning counts. Use `xirang check <change>` to check a Change, then `xirang expected <change>` to see its changed objects and counts.

### Plan a removal

```bash
xirang arch plan-remove <identity> [--change <name>] [--json]
```

Without a Change, `analysis.mode` is `current-only` and `handled` is `null`. With an active Change, inspect unresolved Relationships, references and descendants separately from handled dependencies. An unknown or archived Change fails removal planning.

## Project Candidate

```bash
xirang candidate init --current
xirang candidate init --clean
xirang candidate init --from <path>
xirang candidate status [--inventory] [--json]
xirang candidate check [--comparison] [--json]
xirang candidate promote --digest <reviewDigest>
```

Build authors the Semantic Model in one isolated Candidate. Status reports completeness without running checks. Use `candidate check --comparison` for inventory and comparison with the current Semantic Model. The check is read-only, and promotion requires the exact digest confirmed by the user.
