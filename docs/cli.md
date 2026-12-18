# CLI Reference

The Xirang CLI (`xirang`) provides terminal commands for project setup, validation, status inspection, architecture browsing, and lifecycle management. These commands complement the managed workflow skills documented in [Workflow Skills And Architecture Commands](commands.md).

By default, commands report requested data and necessary results on stdout, and diagnostics on stderr. A successful operation with neither is silent. Non-interactive commands omit progress and success decoration.

**Breaking change for scripts:** for one-shot commands, parse the entire `--json` stdout once. The result is one object, even for argument errors and successful writes. A successful write without data or diagnostics returns `{"success":true}`. `success` is true exactly when the exit code is zero. Read the previous result (including arrays and empty values) from `data` and warnings and errors from `diagnostics`, not stderr. Each diagnostic has `level`, `code` and `message`; warnings and errors include `suggestion`. Read the diagnostic scope before relying on data returned with a failure. `arch outline` and `arch snapshot` accept `--format json` equivalently. The long-running `view` service still sends `{urls}` at startup and streams diagnostics on stderr.

JSON mode never prompts, even in a terminal. Supply required arguments, obtain authorization before passing confirmation flags, and use files or pipes for commands that accept input.

## Summary

Use `xirang --help` or pass `--help` to the specific command or command group. Agent authoring guidance is delivered through skills and references, not command help.

| Category | Commands | Purpose |
|----------|----------|---------|
| **Setup** | `setup`, `update` | Set up and update Xirang in your project |
| **Browsing** | `list`, `view`, `show` | Explore Changes and the Semantic Model |
| **Validation** | `validate` | Check Changes and Element Contracts for issues |
| **Lifecycle** | `workspace`, `quality`, `archive` | Delegate work, inspect results and close Changes |
| **Workflow** | `status`, `new change` | Inspect Change progress and create Change directories |
| **Config** | `config` | View and modify settings |
| **Utility** | `completion` | Shell integration |

---

## Human vs Agent Commands

Most CLI commands are designed for **human use** in a terminal. Some commands also support **agent/script use** via JSON output.

### Human-Only Commands

These commands are interactive and designed for terminal use:

| Command | Purpose |
|---------|---------|
| `xirang setup` | Initialize project (interactive prompts) |
| `xirang view` | Local Semantic Model and Element Contract browser |
| `xirang config edit` | Open config in editor |
| `xirang completion install` | Install shell completions |

### Agent-Compatible Commands

These commands support `--json` output for programmatic use by AI agents and scripts:

| Command | Human Use | Agent Use |
|---------|-----------|-----------|
| `xirang list` | Browse active Changes | `--json` for structured data |
| `xirang show <item>` | Read content | `--json` for parsing |
| `xirang validate` | Check for issues | `--all --json` for bulk validation |
| `xirang status` | See artifact progress | `--json` for structured status |
| `xirang config project` | Read current effective configuration | Repeat `--select <key>` to choose fields |
| `xirang workspace` | Create or read Review and Opt assignments | `--assign -` or `--assignment <id>` |
| `xirang quality` | Record the baseline, import deliveries and inspect history | `status <change> --history --json` for original opinions |

Agents run tests and judge the evidence. The CLI verifies the assignment, checkout and commit associations; neither artifact readiness nor a recorded opinion establishes completion. See [Quality and assignments](#xirang-quality) and [Archive](#xirang-archive).

---

## Global Options

These options work with all commands:

| Option | Description |
|--------|-------------|
| `--version`, `-V` | Show version number |
| `--no-color` | Disable color output |
| `--help`, `-h` | Display help for command |

---

## Setup Commands

### `xirang setup`

Initialize Xirang in your project. Creates the folder structure and configures AI tool integrations.

Default behavior installs the fixed managed workflow skills.

```
xirang setup [path] [options]
```

**Arguments:**

| Argument | Required | Description |
|----------|----------|-------------|
| `path` | No | Target directory (default: current directory) |

**Options:**

| Option | Description |
|--------|-------------|
| `--tools <list>` | Configure AI tools non-interactively. Use `all`, `none`, or comma-separated list |
| `--force` | Auto-cleanup legacy files without prompting |

**Supported tool IDs (`--tools`):** `amazon-q`, `antigravity`, `auggie`, `claude`, `cline`, `codex`, `codebuddy`, `continue`, `costrict`, `crush`, `cursor`, `factory`, `gemini`, `github-copilot`, `iflow`, `kilocode`, `kiro`, `opencode`, `pi`, `qoder`, `qwen`, `roocode`, `trae`, `windsurf`

**Examples:**

```bash
# Interactive initialization
xirang setup

# Initialize in a specific directory
xirang setup ./my-project

# Non-interactive: configure for Claude and Cursor
xirang setup --tools claude,cursor

# Configure for all supported tools
xirang setup --tools all

# Skip prompts and auto-cleanup legacy files
xirang setup --force
```

**What it creates:**

```
.xirang/
├── model/
│   ├── metamodel/       # Element and Relationship Kinds
│   ├── elements/        # Declarations and Element Contracts
│   ├── relationships/   # Typed semantic Relationships
│   └── views/           # Authored Views
├── changes/             # Proposed Semantic Deltas and Change Plans
└── config.yaml          # Project configuration

.claude/skills/          # Claude Code skills (if claude selected)
.codex/skills/          # Codex skills (if codex selected; always skills-only)
.cursor/skills/         # Cursor skills (if cursor selected)
... (other tool configs)
```

---

### `xirang update`

Run `xirang update` after upgrading or rebuilding the CLI. It repairs missing or changed managed skills, agent files and shared references, even at the same version. A change to one file does not cause other up-to-date files in that tool to be rewritten.

```
xirang update [path] [options]
```

**Arguments:**

| Argument | Required | Description |
|----------|----------|-------------|
| `path` | No | Target directory (default: current directory) |

**Options:**

| Option | Description |
|--------|-------------|
| `--force` | Rewrite all applicable managed skills and agent files, including up-to-date files |

**Example:**

```bash
# Repair missing or outdated files
xirang update

# Rewrite all managed tool files
xirang update --force
```

---

## Browsing Commands

### `xirang list`

List active Changes in your project.

```
xirang list [options]
```

**Options:**

| Option | Description |
|--------|-------------|
| `--changes` | List Changes explicitly (default) |
| `--sort <order>` | Sort by `recent` (default) or `name` |
| `--json` | Output `data.changes` with `title`, `deltaCount`, task progress and Quality record status |
| `--long` | Show title, Delta count, and task status |

`deltaCount` counts parsed Delta entries, not effective model differences. Use `xirang show <name> --json` for the compiled differences. A missing `tasks.md` reports `no-tasks`; an explicit `## Goals: none` reports `no-goals`, even with pending Required Corrections. Use `xirang status --change <name>` to see both groups.

**Examples:**

```bash
# List all active changes
xirang list

# Detailed text output
xirang list --long

# JSON output for scripts
xirang list --json
```

**Output (text):**

```
Active changes:
  add-dark-mode     UI theme switching support
  fix-login-bug     Session timeout handling
```

---

### `xirang view`

Start the vendored LikeC4 browser for the nearest `.xirang/` project.

```
xirang view [--port <n>]
```

The browser renders the Semantic Model generated from `.xirang/model/`. Elements whose units contain a Specification expose an on-demand Contracts tab. The SPA loads the selected Formal or Change-derived Contract through the read-only `/__xirang/contract` endpoint. The command uses the vendored LikeC4 engine and does not require or resolve an external installation.

---

### `xirang show`

Display an active Change proposal as Markdown or a compiler-derived semantic diff.

```
xirang show [change-name] [options]
```

**Arguments:**

| Argument | Required | Description |
|----------|----------|-------------|
| `change-name` | No | Active Change identity (prompts if omitted) |

**Options:**

| Option | Description |
|--------|-------------|
| `--json` | Output the compiled Change view as JSON |
| `--no-interactive` | Disable prompts |

On success, JSON `data` contains:

| Field | Meaning |
|-------|---------|
| `id` | Change identity |
| `title` | Title derived from `proposal.md` |
| `valid` | Whether the Semantic Delta compiles to a valid Expected Semantic Model |
| `summary` | Entity-level `total`, `ADDED`, `MODIFIED`, and `REMOVED` counts |
| `entries` | Concise semantic differences keyed by entity kind and stable identity |

Compiler warnings and errors appear in top-level `diagnostics`. Failed compilation exits nonzero and does not provide a usable target.

**Examples:**

```bash
# Interactive selection
xirang show

# Show the proposal Markdown
xirang show add-dark-mode

# Show the compiled Change view
xirang show add-dark-mode --json
```

---

## Validation Commands

### `xirang validate`

Validate Changes and Element Contracts for structural issues.

```
xirang validate [item-name] [options]
```

**Arguments:**

| Argument | Required | Description |
|----------|----------|-------------|
| `item-name` | No | Specific item to validate (prompts if omitted) |

**Options:**

| Option | Description |
|--------|-------------|
| `--all` | Validate all Changes and Element Contracts |
| `--changes` | Validate all Changes |
| `--contracts` | Validate all Element Contracts |
| `--change <name>` | Validate one named Change |
| `--type <type>` | Specify an ambiguous item type: `change` or `contract` |
| `--strict` | Enable strict validation mode |
| `--json` | Output as JSON |
| `--concurrency <n>` | Max parallel validations (default: 6, or `XIRANG_CONCURRENCY` env) |
| `--no-interactive` | Disable prompts |

**Examples:**

```bash
# Interactive validation
xirang validate

# Validate a specific change
xirang validate add-dark-mode

# Validate all changes
xirang validate --changes

# Validate all Element Contracts
xirang validate --contracts

# Validate one Element Contract by Element identity
xirang validate payment.authorize --type contract

# Validate everything with JSON output (for CI/scripts)
xirang validate --all --json

# Strict validation with increased parallelism
xirang validate --all --strict --concurrency 12
```

With no issues, default validation is silent. `--all`, `--changes` and `--contracts` return `data.total`, `data.passed` and `data.failed` in JSON mode. Discovery failures can fail the call even if all identified objects passed. Errors fail; `--strict` also fails on warnings. A coverage warning means no non-skipped goal provides the reference. Check the current commitments and recorded skips. `--preview` requests a semantic difference (`data.summary` and `data.entries` in JSON), available even when separate task checks fail. No presentation artifact is persisted.

---

## Lifecycle Commands

### `xirang archive`

End an active Change. Delivery validates and applies the Semantic Delta to the formal model, then archives the Change in the same call. If moving the Change fails, the command rolls back model writes from that call. It does not recover automatically after a process kill or power loss.

```bash
xirang archive add-dark-mode --json
xirang archive alternative-design --abandon
```

- Delivery writes to `.xirang/changes/archive/YYYY-MM-DD-<change>/`. Pending goals or Required Corrections and invalid or unreadable task lists require confirmation. Before delivery, the Agent discloses incomplete artifacts, pending and skipped work, reasons and any missing full Review. The user authorizes delivery with outstanding gaps. The CLI preserves Quality as-is and does not require a Review record.
- After a new delivery or abandonment, the CLI moves local Exchange material to `.xirang/exchange/archive/YYYY-MM-DD-<change>/` in the original checkout. A local failure produces a warning without reversing the formal archive.
- `--abandon` moves the active Change unchanged to `.xirang/changes/archive/abandoned/YYYY-MM-DD-<change>/` without validating or applying its Delta or touching implementation. It reports checked goals when present and asks for confirmation unless `--yes` is supplied.
- Non-interactive calls require a Change name and, if confirmation is needed, `--yes`. Otherwise the command exits without writing. Success returns the archive path as text or `data.archive` in JSON mode; new archives that move bound Records also return the filenames in text or `data.movedRecords`. The delivery workflow uses this list and the pre-delivery Git state to commit byte-identical copies with the deletions of tracked paths bound to the Change. Retries against an existing archive also include `data.alreadyArchived: true` in JSON mode or an “Already archived” notice on stderr in text mode. Apply later edits through a new Change.
- Only one Xirang archive can commit at a time in a workspace. Retry a competing call after the first one finishes. Archive does not overwrite an existing destination. Run Archive with exclusive access to the selected Change, the archive destination, and the Formal files it writes. Do not edit, move, or replace those paths from another program or command until Archive returns; Archive does not detect or coordinate external writers. If Archive reports an incomplete destination, inspect the workspace before retrying; it does not report partial output as a successful archive.
- **Breaking:** standalone `xirang sync` and archive's `--no-sync`, `--no-validate`, and `--no-verify` are no longer accepted.

### `xirang quality`

Record the baseline in the implementation checkout before any transfer commit. If the implementation already includes commits, use `--base <commit>` to name the ancestor before that work. After committing the work to review and running the required tests, create an assignment. Here the original project root is the implementation checkout:

```bash
xirang quality baseline add-dark-mode --json
xirang workspace changed-files add-dark-mode --json
printf '%s' '{"reviewKind":"full","scope":"change"}' | xirang workspace review-check add-dark-mode --project-root "$PWD" --assign - --json
```

Use the returned assignment number (here `1`). The Reviewer reads the assignment and writes `opinion.json` at the delivery path. The main Agent imports it from the implementation checkout before changing the reviewed state.

```bash
xirang workspace review-check add-dark-mode --project-root "$PWD" --assignment 1 --json
xirang quality review add-dark-mode --assignment 1 --json
xirang quality status add-dark-mode --json
xirang quality status add-dark-mode --history --json
```

Opt uses the same numbering. Use `xirang workspace opt-check` to create or read an assignment, adding `--resume` only when explicitly resuming an interrupted, undelivered assignment. Import the actual result with `xirang quality opt add-dark-mode --assignment 2` if its number is `2`. If Opt did not run, use `xirang quality opt add-dark-mode --not-performed --reason "No applicable improvement"` instead.

`.quality.json` (`schemaVersion: 7`) preserves the baseline and imported originals or the reason Opt did not run. Unsupported active versions are reported and left unchanged. Local assignments live under `.xirang/exchange/<change>/<assignmentId>/`; a delivery there is not yet a formal opinion. Repeating an import with identical content preserves the original binding. See `.xirang/references/quality/cli.md` for inputs. Invalid inputs exit 2; operational errors exit 1.

---

## Workflow Commands

These commands support the artifact-driven Xirang workflow. They're useful for both humans checking progress and agents determining next steps.

### `xirang status`

Display artifact completion status for a change.

```
xirang status [options]
```

**Options:**

| Option | Description |
|--------|-------------|
| `--change <id>` | Change name (required when active Changes exist) |
| `--no-quality` | Report artifacts and goal counts without reading or evaluating Quality; `ready` is not a Quality result |
| `--no-records` | Skip listing bound Records, for example during Archive artifact preflight |
| `--json` | Output as JSON |

**Examples:**

```bash
# Status for specific change
xirang status --change add-dark-mode

# JSON for agent use
xirang status --change add-dark-mode --json
```

With only the proposal present:

**Output (text):**

```text
add-dark-mode (semantic-model): blocked
Apply requires: tasks
1/4 artifacts complete
Goals: 0 total, 0 completed, 0 skipped, 0 remaining
Required Corrections: 0 total, 0 completed, 0 skipped, 0 remaining
[x] proposal: proposal.md
  .xirang/changes/add-dark-mode/proposal.md
[ ] design: design.md
[-] semantic-delta: {elements,metamodel,relationships,views}/**/* (requires: design)
  .xirang/changes/add-dark-mode/.delta-noop: missing
[-] tasks: tasks.md (requires: semantic-delta)
design.md: Missing required artifact: design
{elements,metamodel,relationships,views}/**/*: Missing required artifact: semantic-delta
tasks.md: Missing required artifact: tasks
```

**Status fields inside JSON `data`:**

```json
{
  "changeName": "add-dark-mode",
  "schemaName": "semantic-model",
  "isComplete": false,
  "artifacts": [
    {
      "id": "proposal",
      "outputPath": "proposal.md",
      "status": "done",
      "outputs": [
        ".xirang/changes/add-dark-mode/proposal.md"
      ]
    },
    {
      "id": "design",
      "outputPath": "design.md",
      "status": "ready",
      "outputs": []
    },
    {
      "id": "semantic-delta",
      "outputPath": "{elements,metamodel,relationships,views}/**/*",
      "status": "blocked",
      "missingDeps": [
        "design"
      ],
      "outputs": [],
      "completionMarker": {
        "path": ".xirang/changes/add-dark-mode/.delta-noop",
        "present": false
      }
    },
    {
      "id": "tasks",
      "outputPath": "tasks.md",
      "status": "blocked",
      "missingDeps": [
        "semantic-delta"
      ],
      "outputs": []
    }
  ],
  "applyRequires": [
    "tasks"
  ],
  "state": "blocked",
  "goals": {
    "total": 0,
    "completed": 0,
    "skipped": 0,
    "remaining": 0
  },
  "requiredCorrections": {
    "total": 0,
    "completed": 0,
    "skipped": 0,
    "remaining": 0
  },
  "gaps": [
    {
      "path": "design.md",
      "message": "Missing required artifact: design"
    },
    {
      "path": "{elements,metamodel,relationships,views}/**/*",
      "message": "Missing required artifact: semantic-delta"
    },
    {
      "path": "tasks.md",
      "message": "Missing required artifact: tasks"
    }
  ]
}
```

---

### Artifact guidance and current state

Read `.xirang/references/artifacts/<id>.md` only for the artifact being authored, in Definition, Guidance, Template order. Setup and update generate these references from the packaged guidance sources. Reuse a reference already read in the current conversation. For current Element Kinds and Relationship Kinds, use `xirang arch outline --metamodel`.

Use `xirang config project --select proseLanguage --select context --json` for authoring configuration. Read the guidance for an artifact with `xirang hooks --read <id>.before`. For example, `xirang hooks --read proposal.before` returns the guidance from enabled extensions and the project for writing a proposal.

Each enabled extension must declare a unique `name` in `extension.yaml`. Repeated paths, aliases of the same extension and different directories with the same name are conflicts. Use `xirang config check` to locate them. Remove duplicate references or give independent extensions distinct names and matching configuration keys. `xirang extensions check <directory>` checks one extension without enabling it.

Use `status --change <name> --json` for artifact paths, dependencies, separate goal and Required Correction counts, formation state (`blocked` or `ready`), imported facts and gaps; read the returned files when their content is needed. A `ready` state checks artifact presence and task structure, not whether each `Contract:` reference resolves. Run `xirang validate --change <name>` to check active references against the formal and expected models. Use `quality status <name> --json` for created, delivered and imported assignments, adding `--history` only when full opinions are needed.

---

### `xirang new change`

`xirang new change <name> [--description <text>]` creates an active Change directory. The name `archive` is reserved for archived Changes. The command does not write per-Change metadata. Propose and Snack use the same artifact definition: proposal → design → Semantic Delta → tasks. An old `formation` marker does not waive `tasks.md`. For an existing Change, declare remaining implementation goals or use `## Goals: none` before any Required Corrections.

## Configuration Commands

### `xirang config`

View and modify global Xirang configuration. Read the selected project guidance independently with `xirang config project --read decomposition`, `xirang config project --read reassessment` (corrections) or `xirang config project --read optReassessment` (retained improvements). Each selection replaces only its own default. Run `xirang config check` to diagnose invalid or unreadable paths.

```
xirang config <subcommand> [options]
```

**Subcommands:**

| Subcommand | Description |
|------------|-------------|
| `path` | Show config file location |
| `list` | Show all current settings |
| `get <key>` | Get a specific value |
| `set <key> <value>` | Set a value |
| `unset <key>` | Remove a key |
| `reset` | Reset to defaults |
| `edit` | Open in `$EDITOR` |

**Examples:**

```bash
# Show config file path
xirang config path

# List all settings
xirang config list

# Get a specific value
xirang config get featureFlags.example

# Set a value
xirang config set featureFlags.example false

# Set a string value explicitly
xirang config set user.name "My Name" --string

# Remove a custom setting
xirang config unset user.name

# Reset all configuration
xirang config reset --all --yes

# Edit config in your editor
xirang config edit

```

---

## Utility Commands

### `xirang completion`

Manage shell completions for the Xirang CLI.

```
xirang completion <subcommand> [shell]
```

**Subcommands:**

| Subcommand | Description |
|------------|-------------|
| `generate [shell]` | Output completion script to stdout |
| `install [shell]` | Install completion for your shell |
| `uninstall [shell]` | Remove installed completions |

**Supported shells:** `bash`, `zsh`, `fish`, `powershell`

**Examples:**

```bash
# Install completions (auto-detects shell)
xirang completion install

# Install for specific shell
xirang completion install zsh

# Generate script for manual installation
xirang completion generate bash > ~/.bash_completion.d/xirang

# Uninstall
xirang completion uninstall
```

---

## Exit Codes

| Code | Meaning |
|------|---------|
| `0` | Success |
| `1` | Error (validation failure, missing files, etc.) |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `XIRANG_CONCURRENCY` | Default concurrency for bulk validation (default: 6) |
| `EDITOR` or `VISUAL` | Editor for `xirang config edit` |
| `NO_COLOR` | Disable color output when set |

---

## Related Documentation

- [Workflow Skills](commands.md) - Managed Agent workflows
- [Workflows](workflows.md) - Common patterns and when to use each command
- [Getting Started](getting-started.md) - First-time setup guide

### Record and Candidate results

Record identity is its exact contained filename, including case. Agent edits use structured CLI operations:

```bash
xirang record create design.md --from payload.json --json
xirang record show design.md --entry A --entry C --json
xirang record update design.md --from patch.json --json
xirang record update design.md --from patch.json --diff --json
xirang record bind design.md --change example --json

xirang status --change example --json
```

Binding sets ownership only: a Change can have several active Records, and each Record can belong to only one Change. `record list --json` includes `change` for bound Records. Updates and binding are silent on success by default; `record update --diff` returns the current update’s differences. Callers do not supply versions or hashes. Concurrent Xirang Record writers do not overwrite each other; retry `RECORD_WRITE_BUSY` once the other operation has finished. If releasing the lock fails, `RECORD_LOCK_CLEANUP` warns without replacing the operation result; remove the leftover lock only after verifying no writer is active. Concurrent writes from outside the CLI are not supported. Renaming preserves the binding. An explicitly authorized discard removes the active Record and its binding without creating an archive copy.

`status --change example --json` lists bound Records as `data.records` entries with a `filename` field. With no bindings the field is omitted. `--no-quality` leaves this list available. `--no-records` skips the list. Check model context changes with `record status`. Every Archive mode moves active bound Records unchanged.

`xirang validate --change example --json` compares every confirmed structure field in every bound Record with the compiled target. Unspecified fields remain free. Mismatches identify the Record, object and field. Propose reviews the actual commitments and acceptance outcomes. Batch validation applies the same checks.

For Build, review the Candidate against the latest Build Record. Copy its original bytes to `records/<filename>` inside the Candidate, preserving filename case and line endings. The Candidate may have at most one such snapshot. Candidate validation checks the copied source format, Build context and confirmed structure. It returns the necessary `reviewDigest` by default. The digest binds Candidate file paths and bytes, including `candidate.yaml`; the Formal comparison does not affect it. Add `candidate validate --details --json` for comparison and inventory, or `candidate status --details --json` for inventory and history statistics. Promotion retains the reviewed provenance in history and deletes the active Record only when its exact filename and bytes still match. `candidate promote --json` reports `data.historyPath` and, when provenance was promoted, the cleanup status under `data.record`. If promotion fails, the diagnostic reports that no active Build Record was removed.
