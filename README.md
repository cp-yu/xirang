<p align="center">
  <a href="https://github.com/cp-yu/xirang">
    <picture>
      <source srcset="assets/xirang_bg.png">
      <img src="assets/xirang_bg.png" alt="Xirang logo">
    </picture>
  </a>
</p>

# Xirang

Xirang is a human-intent programming framework for agent-driven software development. Versioned LikeC4 graph modules and element-owned Markdown contract modules form one Xirang Semantic Model. Agents read these persisted files directly and translate authorized human intent into code.

## Core Model

```text
.xirang/
├── model/
│   ├── metamodel/        # Element Kinds and Relationship Kinds
│   ├── elements/         # Element Declarations and Contracts
│   ├── relationships/    # Relationships between Elements
│   └── views/            # Authored Views
├── changes/              # Change Plans and Semantic Deltas
├── references/           # Managed workflow references
└── config.yaml           # Project configuration
```

Every Element has a stable `identity` and a Kind declared in the Metamodel. An Element's contract is the `## Specification` body of its `elements/` unit. A Change Plan (`proposal.md`, `design.md`, `tasks.md`) defines the intended improvements, solution and work for this Change. Its Semantic Delta records what must change in the lasting project requirements.

## Requirements

- Node.js 22.22.3 or newer
- pnpm 9 or newer

Xirang currently runs from source. The project does not publish an npm package or download the LikeC4 runtime during installation.

```bash
git clone https://github.com/cp-yu/xirang.git
cd xirang
pnpm install --frozen-lockfile
pnpm run likec4:install
pnpm run likec4:build
pnpm build
node bin/xirang.js --help
```

The vendored LikeC4 `v1.59.0` subtree is the only browser engine used by the CLI.

## Start A Project

```bash
cd your-project
/path/to/xirang/bin/xirang.js setup
```

Then use the managed workflow skills installed for your agent:

| Skill | Purpose |
|---|---|
| `xirang-explore` | Investigate an idea and resolve ambiguous intent |
| `xirang-propose` | Create a complete change proposal and semantic deltas |
| `xirang-apply-change` | Implement improvements and assess requirements and intended outcomes with evidence |
| `xirang-archive-change` | Deliver a Change, or abandon it without applying its Delta |
| `xirang-build` | Build or rebuild Architecture and Specs as one reviewed Candidate |
| `xirang-snack` | Reconcile already-written code into Xirang artifacts |

Tool-specific invocation syntax is documented in [Supported Tools](docs/supported-tools.md).

## Browse The Semantic Model

From a project or any nested directory:

```bash
xirang view
xirang view --port 5173
```

`xirang view` discovers the nearest `.xirang/`, starts the embedded LikeC4 viewer, and renders the Semantic Model — Metamodel Kinds, Elements and their Contracts, Relationships, and Authored Views — across abstraction levels, together with change-derived diffs for active Changes.

## Common CLI Commands

```bash
xirang list
xirang show <change>
xirang check --all --strict
xirang arch outline --format json
xirang arch impact <element-id> --depth 2 --json
xirang arch query <element-id> --contract --json
xirang arch check
xirang arch export --format svg --output docs/architecture
xirang view --port 5173
```

There is no legacy CLI alias, previous-workspace fallback, runtime grammar fallback, migration command family, or secondary architecture preview command. External or legacy material can only be used as user-approved Project Build evidence or as an explicit Candidate starting point.

## Change Workflow

```text
You: Propose a change called add-dark-mode.
AI:  Created .xirang/changes/add-dark-mode/
     - proposal.md
     - design.md
     - tasks.md
     - elements/, metamodel/, relationships/, views/ delta units

You: Implement add-dark-mode.
AI:  Implemented each behavior through RED -> GREEN -> REFACTOR
     and marked checks only after validation passed.

You: Deliver and archive add-dark-mode.
AI:  Verified and synced the semantic deltas, then moved the change to
     .xirang/changes/archive/YYYY-MM-DD-add-dark-mode/
```

## Documentation

- [Getting Started](docs/getting-started.md)
- [Workflows](docs/workflows.md)
- [Workflow Skills](docs/commands.md)
- [CLI Reference](docs/cli.md)
- [LikeC4 Architecture](docs/architecture-integration.md)
- [Supported Tools](docs/supported-tools.md)
- [Concepts](docs/concepts.md)
- [Customization](docs/customization.md)

## Development

```bash
pnpm install --frozen-lockfile
pnpm run likec4:install
pnpm lint
pnpm build
pnpm test
pnpm run likec4:typecheck
pnpm run likec4:test
pnpm run likec4:build
pnpm run test:e2e:install
pnpm run test:e2e
```

Root and `likec4/` are independent pnpm workspaces. Root scripts use `pnpm --dir likec4` to orchestrate the vendored engine explicitly.

### Root tests

`pnpm test` runs the root Vitest suite in two sequential tiers (light, then heavy),
without Neovim. Worker limits default to available CPUs capped at 8 and 4;
set `VITEST_MAX_WORKERS` to a positive integer to override both. When a selection
uses the built CLI or repair templates, it first compiles and type-checks the core
and prepares templates once. This does not build the vendored engine.

Use `pnpm test:group` with one or more of `semantic-model`, `change-lifecycle`,
`project-tooling`, `architecture-view`, `agent-work-surface`, `cli-and-utilities`.
Use `--` after group names for Vitest file filters. For example:

```bash
pnpm test:group semantic-model change-lifecycle
pnpm test:group project-tooling -- setup -t 'tools'
pnpm test test/core/view.test.ts
pnpm test:nvim  # requires Neovim; exercises a real headless :write
```

Register new root test files in `scripts/test-suite.mjs` with one group and tier;
include built-artifact consumers in the preparation list. Direct `pnpm exec vitest run`,
`test:watch`, `test:ui`, `test:coverage` and `test:likec4` remain separate workflows.

## License

MIT
