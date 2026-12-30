<p align="center">
  <a href="https://github.com/cp-yu/xirang">
    <picture>
      <source srcset="assets/xirang_bg.png">
      <img src="assets/xirang_bg.png" alt="Xirang logo">
    </picture>
  </a>
</p>

# Xirang

Xirang is a human-intent programming framework for Agent-driven software development. A Semantic Model expresses project intent through Elements, their Contracts and typed Relationships. A Change describes how the project should evolve.

## Core Model

```text
.xirang/
├── model/
│   ├── elements/         # Element Declarations and Contracts
│   └── relationships/    # Relationship Kind definitions and instances
├── changes/              # Change Plans and Semantic Deltas
├── references/           # Managed Agent workbench references
└── config.yaml           # Project configuration
```

Every Element has a stable `identity`, a `definition` and a position in the hierarchy. Its Element Contract is the `## Contract` body of its `elements/` unit. A complete Change consists of a Change Plan (`proposal.md`, `design.md`, `tasks.md`) for the intended improvements and how to deliver them, and a Semantic Delta for changes to the enduring requirements. An empty Semantic Delta is marked by `.delta-noop`.

## Requirements

- Node.js 22.22.3 or newer
- pnpm 9 or newer

Xirang currently runs from source. The project does not publish an npm package.

```bash
git clone https://github.com/cp-yu/xirang.git
cd xirang
pnpm install --frozen-lockfile
pnpm build
node bin/xirang.js --help
```

## Start A Project

```bash
cd your-project
/path/to/xirang/bin/xirang.js setup
```

Then use the managed stage skills installed for your Agent tool:

| Skill | Purpose |
|---|---|
| `xirang-explore` | Clarify intent, scope and design when decisions are still open |
| `xirang-propose` | Create or revise a complete Change before, during or after implementation |
| `xirang-apply-change` | Implement the agreed improvements, verify the results and coordinate independent Review |
| `xirang-archive-change` | Deliver a Change, or abandon it without applying its Delta |
| `xirang-build` | Build or rebuild the Semantic Model as one reviewed Candidate |

Tool-specific invocation syntax is documented in [Supported Tools](docs/supported-tools.md).

## Common CLI Commands

```bash
xirang list
xirang show <change>
xirang check --all --strict
xirang model show-outline
xirang model show-outline <element-id> --depth 1
xirang model search-elements "timeout" --tag retry
xirang model get-elements <element-id> --change <change> --json
xirang model list-relationships --element <element-id>
xirang model show-neighborhood <element-id> --max-hops 2 --json
xirang model show-diff --change <change> --summary
xirang model check
```

There is no legacy CLI alias, previous-workspace fallback, runtime grammar fallback, migration command family, or secondary Semantic Model preview command. External or legacy material can only be used as user-approved evidence for a Semantic Model Build or as an explicit Candidate starting point.

## Change Lifecycle

If the design is ready, start with Propose; Explore is available when a design question needs investigation. For example:

```text
You: Propose add-dark-mode from our agreed design.
AI:  Created the Change Plan and the Semantic Delta for the ui Element.
     The Change passed the CLI checks. The Plan and Expected Semantic Model
     reflect the agreed behavior and acceptance criteria. Ready for Apply.

You: Implement add-dark-mode.
AI:  Verified that the theme follows the system preference until the user
     chooses one and that the choice survives navigation and reload.
     The independent Review is complete and its findings are resolved.

You: Deliver and archive add-dark-mode.
AI:  Applied the Semantic Delta and moved the Change to
     .xirang/changes/archive/YYYY-MM-DD-add-dark-mode/.
```

See [Stage Sequences](docs/workflows.md) for revisions, verification and delivery conditions.

## Multiple Repositories

One Semantic Model can cover a product whose code lives in several Git repositories. Keep `.xirang` in one repository and add the others as submodules. See [Multiple Repositories](docs/multi-repository.md) for setup and the [Agent guide](docs/multi-repository-agent.md) for the steps your Agent follows.

## Documentation

- [Getting Started](docs/getting-started.md)
- [Stage Sequences](docs/workflows.md)
- [Stage Skills](docs/commands.md)
- [CLI Reference](docs/cli.md)
- [Glossary](docs/glossary.md)
- [Supported Tools](docs/supported-tools.md)
- [Concepts](docs/concepts.md)
- [Customization](docs/customization.md)
- [Multiple Repositories](docs/multi-repository.md)

## Development

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm build
pnpm test
```

### Root tests

`pnpm test` runs the root Vitest suite in two sequential tiers (light, then heavy),
without Neovim. Worker limits default to available CPUs capped at 8 and 4;
set `VITEST_MAX_WORKERS` to a positive integer to override both. When a selection
uses the built CLI or repair templates, it first compiles and type-checks the core
and prepares templates once.

Use `pnpm test:group` with one or more of `semantic-model`, `change-lifecycle`,
`project-tooling`, `architecture`, `agent-workbench`, `cli-and-utilities`.
Use `--` after group names for Vitest file filters. For example:

```bash
pnpm test:group semantic-model change-lifecycle
pnpm test:group project-tooling -- setup -t 'tools'
pnpm test:nvim  # requires Neovim; exercises a real headless :write
```

Register new root test files in `scripts/test-suite.mjs` with one group and tier;
include built-artifact consumers in the preparation list. Direct `pnpm exec vitest run`,
`test:watch`, `test:ui`, and `test:coverage` remain separate workflows.

## License

Xirang is available under the [MIT + No Capture License (MITNC-1.1)](LICENSE).
This is a source-available license, not an OSI-approved open source license.
It permits commercial use by parties not excluded under Section 2.
