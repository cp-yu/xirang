# Workflow Skills And Architecture Commands

`xirang setup` installs the workspace and tool guidance without writing project semantics. Remove the obsolete `--project-definition` argument. Use Build or the first Change to create the complete Semantic Model. The three partitions are logical: empty partitions need not exist on disk or in Git. The initial delivery does not create `.gitkeep` files; existing placeholders may remain and carry no semantics. Malformed content in an existing partition is still rejected.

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

### Outline

```bash
xirang arch outline [--definitions] [--definition-depth <n>] [--relationships] [--metamodel] [--format text|markdown] [--json]
```

Projects all Elements in preorder with `parent` and `depth`. `selection` shows which expansions are loaded. To include all Definitions, Relationships and Metamodel Kinds, use `xirang arch outline --definitions --definition-depth <n> --relationships --metamodel` with `n` at least the deepest Element's depth. Definition depth controls only which Element Definitions are loaded; it does not hide Elements or load Contracts.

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

Reads complete Declarations for explicit stable identities, with complete owned Contracts only when `--contract` is present. `contract` distinguishes `required`, `present`, `sectionCount` and `included`. If a requested Element lacks a required Contract, the query returns its Declaration with a warning, `present: false` and `sectionCount: 0`. `arch check` still reports the missing Contract as an error. The command is atomic for a batch: an unknown identity fails the whole request. Use `xirang arch search` to find identities first.

### Check

```bash
xirang arch check [--json]
```

Checks the current Semantic Model under `.xirang/model/`. JSON reports `scope`, `valid` and error/warning counts. Use `xirang check <change>` to validate a Change, then `xirang expected <change>` to see its changed objects and counts.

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
