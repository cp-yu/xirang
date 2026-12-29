# Xirang Scripts

Utility scripts for Xirang maintenance and development.

## update-flake.sh

Updates `flake.nix` pnpm dependency hash automatically.

**When to use**: After updating dependencies (`pnpm install`, `pnpm update`).

**Usage**:
```bash
./scripts/update-flake.sh
```

**What it does**:
1. Reads version from `package.json` (dynamically used by `flake.nix`)
2. Automatically determines the correct pnpm dependency hash
3. Updates the hash in `flake.nix`
4. Verifies the build succeeds

**Example workflow**:
```bash
# After dependency updates
pnpm install
./scripts/update-flake.sh
git add flake.nix
git commit -m "chore: update flake.nix dependency hash"
```

## postinstall.js

Post-installation script that runs after package installation.

## pack-version-check.mjs

Validates package version consistency before publishing.

## Root test suite

The root README covers everyday test commands. This section covers what the runner (`run-tests.mjs`) and its inventory (`test-suite.mjs`) guarantee.

| Group | Covers |
|---|---|
| `semantic-model` | Model, parsing, checks and semantic diffs |
| `change-lifecycle` | Candidate, Semantic Delta, writeback, Records, Archive, Quality, Exchange and workspace flows |
| `project-tooling` | Project configuration, setup and update, hooks and tool integration |
| `architecture` | `model` queries |
| `agent-workbench` | Templates, skills, prompts and UI |
| `cli-and-utilities` | CLI entry and output, completion and shared utilities |

- **Assignment.** Each default test file belongs to exactly one group, chosen by its main responsibility, and one tier. An unassigned, missing or doubly assigned file fails the run, so a new file cannot be skipped unnoticed. A file at the same path relative to the project root has the same assignment on Windows, macOS and Linux.
- **Tiers.** Put pure logic and light file access in `light`. Put tests that start extra CLI, Git or Vitest processes, install packages or write many files in `heavy`. The tiers never run at the same time.
- **Selection.** Selecting several groups runs their union once per file. An unknown group, or a selection that matches no file or test name, fails. A tier with no selected files is skipped.
- **Preparation.** When a selected file uses the built CLI or repair templates, the runner type-checks, compiles and prepares the templates before the first test. A failure stops the run; older output is never used instead.
- **Results.** A full run succeeds only if every selected file passes in both tiers. A group run proves only that selection. Tests skipped for platform or missing tools are not passes. The default suite never starts Neovim; only `pnpm test:nvim` proves the adapter's `:write` path.
- **Isolation.** Each file runs in its own process. Tests and hooks time out after 30 seconds, teardown after 3.

During development, run the groups your change affects, including those covering shared contracts. Run the full suite once on the complete change.

To claim that the suite got faster, compare full runs from the starting commit and the new commit in isolated, identical conditions. Measure wall time from command start to exit, including preparation. Report versions, environment, changes in scope and skipped tests, and consider memory across the process tree, CPU and file system contention, stability and coverage. If the difference cannot be told apart from environment or run-to-run variation, the evidence is insufficient. Do not claim a speedup if necessary checks were weakened or moved outside the measured time.

## Delivery environments

- **Nix.** `flake.nix` defines the package and the default development shell for Linux and macOS with Node.js 20 and pnpm 9. The package version comes from `package.json` and its dependencies from the pnpm lockfile. The GitHub workflows do not build it, so check it separately with `nix build`.
- **GitHub.** `.github/workflows/xirang-v2-cross-platform.yml` runs install, lint, build and tests on Linux, macOS and Windows with Node.js 22.22.3 and pnpm 11.15.0, for pull requests and pushes to `main`. `.github/workflows/windows.yml` adds Windows path checks and the Neovim adapter.

When you change a package, task, command, platform or tool version in these files, update this section in the same Change.
