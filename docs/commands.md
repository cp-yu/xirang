# Stage Skills and Semantic Model Commands

`xirang setup` installs the workspace and Agent guidance without writing project semantics. It does not accept `--project-definition`. Use Build or deliver the first Change to establish the Semantic Model. Empty partitions need not exist on disk or in Git. Xirang does not create `.gitkeep` files; existing placeholders may remain and carry no semantics. Malformed content in an existing partition is still rejected.

Xirang exposes its managed stages as skills. It does not generate a parallel slash-command surface.

## Stage Skills

| Skill | Purpose |
|---|---|
| `xirang-explore` | Clarify intent and design without implementing the Change or drafting its artifacts |
| `xirang-propose` | Create or revise a complete Change before, during or after implementation |
| `xirang-apply-change` | Implement the agreed improvements, verify their individual and combined results, and coordinate independent Review |
| `xirang-archive-change` | Deliver a Change, or abandon it without applying its Delta |
| `xirang-build` | Build or rebuild the Semantic Model as one reviewed Candidate |
| `xirang-common` | Shared foundation loaded before any stage; selects a stage from a natural-language request |

Invocation syntax varies by Agent tool. See [Supported Tools](supported-tools.md) for entry points and [Stage Sequences](workflows.md) for how the stages work together.

Before deciding whether or how a Change affects the existing Semantic Model, Explore (including a return to Explore) and Propose use both `xirang config project --read decomposition` and `xirang config project --read modelMaintenance`. This applies even if the Semantic Delta turns out to be empty. Build uses decomposition guidance for hierarchy work, not the maintenance policy.

## Semantic Model CLI

All seven queries below support `--json`. Read the current Semantic Model by default. To read an active Change's complete Expected Semantic Model, add `--change <name>` to each query. Invalid models fail without partial results or fallback.

```bash
xirang model show-outline [identity] [--depth <n> | --all-descendants] [--format text|markdown]
xirang model get-elements <identities...>
xirang model search-elements [query] [--tag <tag>] [--limit <n>]
xirang model list-relationships [--element <identity> [--direction in|out|both]] [--relationship-kind <identity>]
xirang model list-references [--element <identity> [--direction in|out|both]]
xirang model list-relationship-kinds
xirang model show-neighborhood <identities...> [--edges relationships|references|both] [--max-hops <n>] [--traversal-direction in|out|both] [--relationship-kind <identity>]
```

Only outlines starting at the Project Root include its complete Contract. Depth starts at zero and defaults to `model.outline.depth` (2). The ancestor chain includes both the root and the start. `get-elements` reads complete Declarations and Contracts for the requested identities only.

Search by literal substring, exact tag, or both, ignoring case. Without a query, return one match per tagged Element. Otherwise return every matching line, ranked by exact identity, partial identity, Definition, Section title, tags, body and note, then by identity and content order. A positive limit applies after sorting. Use `--` before a query starting with a dash.

Direct queries include only connections involving the selected Element. Direction defaults to both. Repeat `--relationship-kind` to allow any listed Kind. The neighborhood defaults to one hop in either direction over Relationships only. `--edges both` allows alternating Relationships and references. Traversal direction affects distance, not which edges between reached Elements are shown. See [the CLI reference](cli.md#xirang-model) for examples, comparisons and snapshots.

### Check

```bash
xirang model check [--json]
```

Checks the current Semantic Model under `.xirang/model/`. JSON reports `scope`, `valid` and error and warning counts. Use `xirang check <change>` to check a Change, then `xirang model show-diff --change <change> --summary` to see its changed objects and counts.

### Plan a removal

```bash
xirang model plan-remove <identity> [--change <name>] [--json]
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
