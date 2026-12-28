# CLI Reference

The Xirang CLI (`xirang`) provides terminal commands for project setup, checks, status inspection, Semantic Model browsing, and lifecycle management. These commands complement the managed stage skills documented in [Stage Skills and Semantic Model Commands](commands.md).

By default, commands report requested data and necessary results on stdout, and diagnostics on stderr. A successful operation with neither is silent. Non-interactive commands omit progress and success decoration.

Run project commands in the directory containing `.xirang/`. `PROJECT_DIRECTORY_MISSING` can suggest a parent directory but never switches projects. Setup, global configuration, configuration help, completion, help and version work outside projects.

**Breaking change for scripts:** parse the entire one-shot `--json` stdout once. The result is `{success, data?, diagnostics?, guidance?}`. `success` matches exit code zero; a successful write without a result or diagnostics returns `{"success":true}`. `data` contains the requested result, including empty collections. Checks can return `valid: false` on failure. A partial result is marked incomplete. Status blockers belong to `data.blockers`, not command diagnostics.

Each diagnostic has a `code`, `level` (`error`, `warning`, or `info`), `message` and `scope` (`kind`, `ref`, and available file and line). `affects` names affected data paths, and `cause` links a derived problem to its root. [CLI conventions](cli-conventions.md) lists every field. The optional `suggestion` provides guidance only when the problem and its effects are not enough to decide what to do. `guidance` carries additional instructions grouped by hook point and source after a new successful archive or promotion. Refresh installed guidance with `xirang update` when upgrading the CLI. `arch outline` shows the top three levels by default and includes the Project Root Contract when starting there, if present. Use `xirang arch outline <identity>` to expand a branch or `xirang arch outline --all` for the complete hierarchy. It accepts `--format text` or `--format markdown`; use `--json` for JSON output.

JSON mode never prompts, even in a terminal. Supply required arguments, obtain authorization before passing confirmation flags, and use files or pipes for commands that accept input.

## Summary

Use `xirang --help` or pass `--help` to the specific command or command group. Agent authoring guidance is delivered through skills and references, not command help.

| Category | Commands | Purpose |
|----------|----------|---------|
| **Setup** | `setup`, `update` | Set up and update Xirang in your project |
| **Browsing** | `list`, `expected`, `show`, `arch` | Explore Changes and the Semantic Model |
| **Checks** | `check`, `arch check` | Check Changes or the current Semantic Model |
| **Lifecycle** | `quality`, `archive` | Assign work, inspect results and archive Changes |
| **Change management** | `status`, `new change`, `record`, `candidate` | Inspect Changes, Records and Candidates |
| **Config** | `config`, `hooks`, `extensions check` | Inspect settings and guidance |
| **Utility** | `completion` | Shell integration |

---

## Human vs Agent Commands

Most CLI commands are designed for **human use** in a terminal. Some commands also support **Agent/script use** via JSON output.

### Human-Only Commands

This command needs an interactive terminal:

| Command | Purpose |
|---------|---------|
| `xirang config edit` | Open config in editor |

### Agent-Compatible Commands

These commands support `--json` output for programmatic use by Agents and scripts:

| Command | Human Use | Agent Use |
|---------|-----------|-----------|
| `xirang setup` | Initialize a project with interactive prompts | `--tools <list> --json` to skip the prompts |
| `xirang completion install` | Install shell completions | `[shell] --json` for structured data |
| `xirang list` | Browse active Changes | `--json` for structured data |
| `xirang show <change>` | Read content | `--json` for parsing |
| `xirang check` | Check for issues | `--all --json` for bulk checks |
| `xirang status <change>` | See artifact progress | `--json` for structured status |
| `xirang config project` | Read current effective configuration | Repeat `--select <key>` to choose fields |
| `xirang quality` | Record the baseline, manage assignments and import deliveries | `status <change> --history --json` for original opinions |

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

Initialize Xirang in your project. Creates the folder structure and configures Agent tool integrations.

Default behavior installs the fixed managed stage skills.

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
| `--tools <list>` | Configure Agent tools non-interactively. Use `all`, `none`, or comma-separated list |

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
```

**What it creates:**

```
.xirang/
├── changes/             # Active Changes and archive/
├── exchange/            # Git-ignored local Agent Exchange
├── extensions/git/      # Enabled by default
├── extensions/terminology/  # Optional terminology guidance
├── references/          # Shared Agent references
├── config.yaml          # Project configuration
└── hooks.md             # Generated hook point reference

.claude/skills/          # Claude Code skills (if claude selected)
.codex/skills/          # Codex skills (if codex selected; always skills-only)
.cursor/skills/         # Cursor skills (if cursor selected)
... (other tool configs)
```

Setup does not write project semantics. Build or the first delivered Change creates the Semantic Model under `.xirang/model/`.

---

### `xirang update`

Run `xirang update` after upgrading or rebuilding the CLI. It repairs missing or changed managed skills, Subagent files and shared references, even at the same version. A change to one file does not cause other up-to-date files in that tool to be rewritten.

```
xirang update [path] [options]
```

**Arguments:**

| Argument | Required | Description |
|----------|----------|-------------|
| `path` | No | Optional `.` or another path that resolves to the current project root |

**Options:**

| Option | Description |
|--------|-------------|
| `--force` | Rewrite all applicable managed skills and Subagent files, including up-to-date files |

Run the command from the project root. Scripts that previously passed another directory must change to it first. `setup [path]` still accepts another target.

`xirang update` does not install or refresh built-in extensions. After upgrading the CLI, run `xirang update`, save any local edits under `.xirang/extensions/`, then run `xirang setup --tools none` to install or restore all built-ins. This also syncs shared references without rewriting project settings or tool integrations. Move any user-owned files that conflict with the new `.xirang/extensions/terminology/` files first; setup stops rather than overwriting them.

**Examples:**

```bash
# Repair missing or outdated files
xirang update

# Rewrite all managed tool files
xirang update --force

# Update a different project from a script
(cd "$project" && xirang update)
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
| `--sort <order>` | Sort by `recent` (default) or `name` |
| `--json` | Output `data.changes` with `title`, `changedObjects`, task progress and Quality record status |
| `--long` | Show title, changed object count, Goals and Required Corrections |

`changedObjects` counts compiled changes by object, including each Element only once even when several Sections change. A failed compilation yields `valid: false`, `changedObjects: null` and diagnostics. `goals` and `corrections` each report `total`, `done`, `skipped`, `pending` and `pendingIds`. Pending corrections keep the status `in-progress` even after all Goals are done. Dates are ISO 8601. `quality` describes the availability of the Quality record.

**Examples:**

```bash
# List all active changes
xirang list

# Detailed text output
xirang list --long

# JSON output for scripts
xirang list --json
```

### `xirang expected`

```bash
xirang expected add-dark-mode
xirang expected add-dark-mode ui --json
xirang expected add-dark-mode --all
xirang expected add-dark-mode --export ../dark-mode-snapshot --json
```

With only a Change name, `expected` lists changed `objects` without bodies. Each object has an `entity`, `identity` and `operation`; Relationships use `source`, `kind`, `target` instead of `identity`. For Elements, `change.declaration` lists changed fields and `change.sections` lists changed Section titles and operations.

`counts` reports `objects`, `ADDED`, `MODIFIED`, `REMOVED` and `parentChanges`. The last counts added, removed and reparented Elements, not additional objects. Zero means the hierarchy is unchanged. Only these Elements have a `change.parent` entry:

| Index line | `change.parent` |
|---|---|
| `+ parent: ui` | `{"after":"ui"}` |
| `- parent: theme` | `{"before":"theme"}` |
| `~ parent: theme -> ui` | `{"before":"theme","after":"ui"}` |

A root Element's parent is `(none)` in text and `null` in JSON. An empty index has zero counts. A compilation error returns diagnostics instead of a partial result.

Choose one of three alternatives to the index:

- Pass identities for complete target content, including unchanged Sections.
- `--all` expands all changed objects but lists unchanged Sections by title with `included: false`.
- `--export <directory>` writes a snapshot of the complete Expected Semantic Model in the same three partitions as `.xirang/model/`. It includes unchanged content, not removed objects or previous versions. Use the declared identities, not filenames: long, reserved or case-conflicting names may use short aliases. Export again to a new directory after revising the Semantic Delta.

In details, `target` holds the expected content; `before` appears only for changed or removed content. `hierarchy` describes navigation. A child's `membership: removed` means it left this parent, not necessarily that the object was deleted.

The export directory must be outside the project after resolving links. Keep it and its ancestors stable throughout the export. Relative paths start at the working directory. Missing directories are created; an existing destination must be empty. Compilation and directory checks precede writes. On a write failure, the command removes only what it created and reports paths it could not clean up. An interrupted export can be incomplete. Only use a successful result: text reports the Change and absolute `directory`, and JSON returns them as `data.change` and `data.directory`.

---

### `xirang arch`

Read the current Semantic Model by default. These commands do not write to the project.

| Command | Result |
|---------|--------|
| `arch outline [identity] [--change <name>]` | Hierarchy with Definitions and the Project Root Contract when starting at the root |
| `arch search <query>` | Elements whose identity, Definition or Section titles contain the text |
| `arch query <element-ids...>` | Declarations of the given Elements; `--contract` adds their complete Contracts |
| `arch impact <element-ids...>` | How the given Elements connect to others |
| `arch plan-remove <element-id>` | What still depends on an Element you intend to remove |
| `arch check` | Whether the current Semantic Model is valid |

- `outline` names its source. Pass `--change <name>` on each call to read the valid Expected Semantic Model of an active Change. An invalid target fails without falling back. For expected details use `xirang expected <name> <identity>` instead of `arch query`.
- `search` matches literal text and ignores case. It does not search Contract bodies. Exact identity matches come first. `--limit <n>` limits the matches returned, and the result still reports the total.
- `query` accepts several identities at once and fails as a whole if any is unknown. The error suggests similar identities. The result does not include the hierarchy, Relationships or references.
- `impact` lists ancestors, descendants, Relationships and Markdown links to the given Elements. `--depth <n>` sets the Relationship and descendant depth (default: 2), and `--paths` adds the edges and shortest paths. A connection does not mean the other Element must change.
- `plan-remove` lists Relationships, references and descendants to resolve before removal. With `--change <name>`, it separates those the Change already handles from those still unresolved.

```bash
xirang arch search "dark mode" --limit 5
xirang arch query ui theme --contract
xirang arch impact ui --depth 1 --paths
xirang arch plan-remove theme --change add-dark-mode
```

---

### `xirang show`

Display the Change overview and compiled object index followed by the proposal Markdown.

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
| `--json` | Return the overview, object index and proposal |
| `--editor --json` | Return the editor projection by source file, including both model versions and the Plan |
| `--no-interactive` | Disable prompts |

For the ordinary `show` command, JSON `data` contains:

| Field | Meaning |
|-------|---------|
| `change` | Change identity |
| `title` | Title derived from `proposal.md` |
| `valid` | Whether the Semantic Delta compiles to a valid Expected Semantic Model |
| `counts` | Same `objects`, `ADDED`, `MODIFIED`, `REMOVED` and `parentChanges` counts as `expected` |
| `objects` | The same index as `expected` |
| `proposal` | Original proposal text, or `null` if absent |

Compiler warnings and errors appear in top-level `diagnostics`. Failed compilation exits nonzero and does not provide a usable target.

**Examples:**

```bash
# Interactive selection
xirang show

# Show the overview and proposal Markdown
xirang show add-dark-mode

# Show the compiled object index as JSON
xirang show add-dark-mode --json
```

### Editor interface

External tools can read the model before and after a Change and write small edits back to its Semantic Delta. The [Neovim integration](../integrations/nvim/README.md) uses this interface.

`xirang show <change> --editor --json` returns `change`, `title`, `valid`, `sources` and `plans`. It does not write files. `--editor` requires `--json`.

- `sources` has one item per Semantic Delta file, with `path`, `entries`, `before` and `after`. `before` and `after` hold the complete text of the matching model file, including unchanged content. `before` is empty only when the model has no such file yet, and `after` only when the file is removed. Adding a Section to an existing Element still shows the whole file on both sides. A Relationship file shows every Relationship of that Kind.
- `entries` gives the `entity`, `operation` and `identity` of each change. Relationships use `source`, `kind` and `target` instead of `identity`.
- `plans` contains the `proposal.md`, `design.md` and `tasks.md` files that exist.

`xirang delta writeback <change> --source <path> --json` reads the complete edited `after` text from stdin. `--source` takes a `path` from `sources`.

- Only the `definition` field and Contract Sections are written back. A changed Section becomes `MODIFIED`, a new one `ADDED` and a deleted one `REMOVED`. A renamed Section becomes a removal and an addition.
- Other edits are ignored and listed in `ignored` as `{scope, name, reason}`. `scope` is `field` for a Declaration field and `source` for an edit to a file that does not hold an Element. In text mode, only ignored edits are printed.
- `changed` reports whether the Delta file was rewritten. It is `false` when the text contains no supported change.
- The command compiles and checks the whole Change before replacing the Delta file. The recompiled result must also reproduce the submitted `definition` and Sections, including Section order, so an edit that only reorders existing Sections is rejected. If the input, a check or the write fails, the file is left as it was. The current Semantic Model is never changed.
- There is no version check. The last successful write wins.

---

## Check Commands

### `xirang check`

Check an active Change; use `arch check` for the current Semantic Model.

```
xirang check [change] [options]
```

**Arguments:**

| Argument | Required | Description |
|----------|----------|-------------|
| `change` | No | Active Change to check. With no selection, an interactive terminal offers a single Change or all checks |

**Options:**

| Option | Description |
|--------|-------------|
| `--all` | Check all active Changes and the current Semantic Model |
| `--changes` | Check all active Changes |
| `--strict` | Treat warnings as errors |
| `--json` | Output as JSON |
| `--concurrency <n>` | Max parallel checks (default: 6, or `XIRANG_CONCURRENCY` env) |
| `--no-interactive` | Disable prompts |

**Examples:**

```bash
# Interactive check
xirang check

# Check a specific Change
xirang check add-dark-mode

# Check all active Changes
xirang check --changes

# Check all active Changes and the current Semantic Model (for CI/scripts)
xirang check --all --json

# Strict checking with increased parallelism
xirang check --all --strict --concurrency 12
```

With no issues, the default check is silent. `--all` and `--changes` return `data.total`, `data.passed` and `data.failed` in JSON mode. `--all` counts the current Semantic Model as one additional item, even when there are no active Changes. Discovery failures can fail the call even if all identified objects passed. Errors fail; `--strict` also fails on warnings. A coverage warning means no non-skipped goal provides the reference. Check the current commitments and recorded skips. For one Change, JSON includes `change`, `valid` and `checks` for `delta`, `target`, `tasks` and `records`. Use `xirang expected <change>` for the changed objects and object-level counts. Neither command writes to the project. Passing `check` does not establish readiness for Apply or prove the implementation works.

---

## Lifecycle Commands

### `xirang archive`

End an active Change. Delivery checks and applies the Semantic Delta and archives the Change in the same call. If moving the Change fails, the command rolls back model writes from that call. It does not recover automatically after a process kill or power loss.

```bash
xirang archive add-dark-mode --json
xirang archive alternative-design --abandon
```

- Delivery writes to `.xirang/changes/archive/YYYY-MM-DD-<change>/`. The Agent obtains authorization for delivery, which includes applying the Delta. Before delivery, the Agent discloses incomplete artifacts, pending and skipped work and their known reasons, and any Overall Review that was neither obtained nor skipped at your request. If there are gaps, the Agent needs your authorization to deliver in that state. Already authorized skips do not need reconfirmation. The CLI preserves the Quality record as-is. It requires confirmation if goals or Required Corrections are pending or the task list is invalid or unreadable, but it does not require an independent Review record.
- After a new delivery or abandonment, the CLI moves local Exchange material to `.xirang/exchange/archive/YYYY-MM-DD-<change>/` in the original checkout. A local failure produces a warning without reversing the formal archive.
- `--abandon` moves the active Change unchanged to `.xirang/changes/archive/abandoned/YYYY-MM-DD-<change>/` without validating or applying its Delta or touching implementation. It reports progress for Goals and Required Corrections and asks for confirmation unless `--yes` is supplied.
- Non-interactive calls require a Change name and, if confirmation is needed, `--yes`. Otherwise the command exits without writing. Success returns the archive path as text or `data.archive` in JSON mode; new archives that move bound Records also return the filenames in text or `data.movedRecords`. The Archive delivery behavior uses this list and the pre-delivery Git state to commit byte-identical copies with the deletions of tracked paths bound to the Change. Retries against an existing archive also include `data.alreadyArchived: true` in JSON mode or an “Already archived” notice on stderr in text mode. Apply later edits through a new Change.
- Only one Xirang archive can write at a time in a workspace. Keep the selected Change, its bound Decision Records, the archive destination and the Semantic Model files being written exclusive to Archive until it returns. Archive does not coordinate external writers or overwrite an existing destination. If Archive reports an incomplete destination or execution is interrupted, inspect the Git diff, the model, the active and archived Change directories and the bound Records before retrying. Check any holding or staging directory named by the CLI. Preserve unrelated work; do not remove a write lock unless you can establish that its owner is no longer running.
- **Breaking:** standalone `xirang sync` and archive's `--no-sync`, `--no-validate`, and `--no-verify` are no longer accepted.

### `xirang quality`

Record the baseline in the implementation checkout before any transfer commit. If the implementation already includes commits, use `--base <commit>` to name the ancestor before that work. After committing the work to review and running the required tests, create an assignment. Here the original project root is the implementation checkout:

```bash
xirang quality baseline add-dark-mode --json
xirang quality changed-files add-dark-mode --json
printf '%s' '{"reviewKind":"full","scope":"change"}' | xirang quality assign add-dark-mode review --project-root "$PWD" --json
```

`quality changed-files` reports `baseCommit`, `head` and `files` with repository-relative paths, status (`M`, `A`, `D`, `?`), origin and category. `quality assign` and `quality open` return `operation` (`created`, `opened` or `resumed`), `assignmentId`, assignment details, `commit`, `paths` and `checks`. `assign` reads one JSON object from stdin. Both commands require `--project-root` with the absolute path of the original checkout. `open` and `import` determine the role from the stored assignment.

Register Review evidence inside this Change’s Agent Exchange using absolute paths or paths relative to `--project-root` (for example, `.xirang/exchange/add-dark-mode/apply/test.log`). `context.json` retains the submitted paths. Both `assign` and `open` return absolute paths in `assignment.evidence[].path`, even when the Review runs in another worktree.

For Review, look up `assignment.references` by assignment number in `quality status <change> --history` in the review checkout. Only Optimization results from `assign` and `open` include `related`, which contains prior Optimization deliveries only.

Use the returned assignment number (here `1`). The Reviewer Subagent reads the assignment and writes `opinion.json` at the delivery path. The Agent imports it from the implementation checkout before changing the reviewed state.

```bash
xirang quality open add-dark-mode --project-root "$PWD" --assignment 1 --json
xirang quality import add-dark-mode --assignment 1 --json
xirang quality status add-dark-mode --json
xirang quality status add-dark-mode --history --json
```

`quality status` distinguishes a missing baseline from a recorded one. `assignments` tracks created, delivered and imported work. `outstanding` lists IDs awaiting import. `gaps` reports problems with the local Exchange, assignments and deliveries. It does not check evidence files or list the known evidence gaps registered in `assignment.gaps`. `--history` adds the formal history.

Optimization uses the same numbering. For example, create a read-only assignment and use the returned number (here `2`):

```bash
printf '%s' '{"readOnly":true}' | xirang quality assign add-dark-mode opt --project-root "$PWD"
xirang quality open add-dark-mode --project-root "$PWD" --assignment 2
# After the Optimizer delivers its result:
xirang quality import add-dark-mode --assignment 2
```

Add `--resume` to `quality open` only to resume an interrupted, undelivered Optimization assignment. If Optimization did not run, use `xirang quality skip-opt add-dark-mode --reason "No applicable improvement"` instead. This records `not-performed`.

`.quality.json` (`schemaVersion: 8`) preserves the baseline and imported originals or the reason Opt did not run. Version 7 is unsupported even for a baseline alone. Finish in-flight work with its matching CLI and guidance; unsupported versions are reported and left unchanged. An Overall Review returns `overall: { conclusion, recommendation }`. For a Follow-up Review, assign `reviewKind: follow-up` with `subject` and `basis`; deliver `followUp: { subject, conclusion, recommendation }`. Local assignments live under `.xirang/exchange/<change>/<assignmentId>/`; a delivery there is not yet a formal opinion. Repeating an import with identical content preserves the original binding. See `.xirang/references/quality/cli.md` for inputs. Invalid inputs exit 2; operational errors exit 1.

---

## Change Management Commands

These commands support Change and Decision Record management. They're useful for both humans checking progress and Agents determining next steps.

### `xirang status`

Display artifact completion and task progress for one active Change. The Change name is required when there are active Changes. With none, omitting the name returns an empty result.

```
xirang status [change] [options]
```

**Options:**

| Option | Description |
|--------|-------------|
| `--no-quality` | Report artifacts and goal counts without reading or evaluating Quality; `ready` is not a Quality result |
| `--no-records` | Skip listing bound Records, for example during Archive artifact preflight |
| `--files` | Include individual Semantic Delta paths |
| `--json` | Output as JSON |

**Examples:**

```bash
# Status for specific change
xirang status add-dark-mode

# JSON for Agent use
xirang status add-dark-mode --json
```

Read `formation.status` (`ready` or `blocked`) for artifact readiness and `formation.artifacts` for dependencies and outputs. `formation.applyRequires` lists the artifacts marked as required for Apply; this list does not establish semantic readiness. `implementation` reports separate `goals` and `corrections` with pending IDs, plus skipped items and reasons. A malformed task list is `invalid`, not partial progress. `quality.status` distinguishes `skipped`, `absent`, `present` and `unreadable`. `blockers` identify the problem and its owner. A successful status query may report blocked formation.

### Artifact guidance and current state

Read `.xirang/references/artifacts/<id>.md` only for the artifact being authored, in Definition, Guidance, Template order. Setup and update generate these references from the packaged guidance sources. Reuse a reference already read in the current conversation. For current Element Kinds and Relationship Kinds, use `xirang arch outline --metamodel`.

Use `xirang config project --select proseLanguage --select context --json` for authoring configuration. Read the guidance for an artifact with `xirang hooks --read <id>.before`. For example, `xirang hooks --read proposal.before` returns the guidance from enabled extensions and the project for writing a proposal.

Setup installs `git` and `terminology`; only `git` is enabled by default. To enable both, set `extensions: [git, terminology]` in `.xirang/config.yaml`. The list replaces the default: `[terminology]` disables `git`. Keep any existing project extension paths in the list. A bare `terminology` now selects the built-in; use `./terminology` for a project directory of that name.

Each enabled extension must declare a unique `name` in `extension.yaml`. Repeated paths, aliases of the same extension and different directories with the same name are conflicts. Use `xirang config check` to locate them. Remove duplicate references or give independent extensions distinct names and matching configuration keys. `xirang extensions check <directory>` checks one extension without enabling it.

Use `status <name> --json` for artifact paths, dependencies, separate goal and Required Correction counts, formation state (`blocked` or `ready`), imported facts and blockers; read the returned files when their content is needed. A `ready` state checks artifact presence and task structure, not whether each `Contract:` reference resolves. Run `xirang check <name>` to check active references against the current Semantic Model and the Expected Semantic Model. Use `quality status <name> --json` for created, delivered and imported assignments, adding `--history` only when full opinions are needed.

---

### `xirang new change`

`xirang new change <name> [--description <text>]` creates an active Change directory and assigns it a stable instance ID. It does not form the complete Change. The name `archive` is reserved. An invalid current Semantic Model blocks creation; repairing it requires separate user authorization. An empty starting model is allowed.

Propose follows these artifact dependencies: proposal → design → Semantic Delta → tasks. An old `formation` marker does not waive `tasks.md`. Declare any implementation goals, or use `## Goals: none` before any Required Corrections.

## Configuration Commands

### `xirang config`

Run `xirang config` for configuration documentation. `config project --select <key>` shows effective values and flags fallback values with `affects`. An issue affects a selected field only when it omits, replaces or changes the returned value; other issues are summarized separately. `config check` shows validity, unused files and field sources; an unreadable configuration is not checkable.

`hooks` lists when each point applies, its consumer, delivery and additions. `hooks --read <point> --json` returns ordered `sections` by source. `extensions check` reports all detected extension problems together.

Reading a point checks, before the work starts, for problems that would stop it later: a project configuration that cannot be parsed, is not a mapping or uses incompatible keys, invalid extension declarations, an `extensions` value that is not a list or has an entry that is not a non-empty string, any missing or unreadable guidance declared by an enabled extension, unrepresentable extension values, and the decomposition, model maintenance and review guidance files. Any of these fails the read without returning guidance; resolve them before continuing. Run `xirang update` for a missing default reference or `xirang setup --tools none` for a missing built-in extension file. Other invalid values and unknown keys only warn, as does a missing `git.commitGuide` file when it is read. `archive.before`, `archive.after` and `build.after` check only whether the configuration file is usable, extension declarations and their own guidance.

The management subcommands below operate on global Xirang configuration. Read the selected project guidance independently with `xirang config project --read decomposition`, `xirang config project --read modelMaintenance`, `xirang config project --read correctionReview` (corrections) or `xirang config project --read optimizationReview` (retained improvements). Each selection replaces only its own default. Replace the retired project keys `reassessment` and `optReassessment` respectively and update paths as needed. A retired key blocks its policy even if the new key is also present. Run `xirang config check` to diagnose invalid or unreadable paths.

New projects set `modelMaintenance` to `.xirang/references/model/maintenance.md`. Existing projects use the same default without rewriting their configuration. After upgrading the CLI, run `xirang update` to install it, even without an Agent tool. To customize the policy, copy the default to a separate file and set `modelMaintenance` to its absolute path or a path relative to the project root directory, such as `docs/maintenance.md`. Use `/` and no `..` segments in relative paths. If the selected file is unavailable, restore it or correct the setting; the CLI does not substitute another policy. Extensions named `modelMaintenance` must rename their declaration and corresponding configuration key.

```
xirang config <subcommand> [options]
```

**Subcommands:**

| Subcommand | Description |
|------------|-------------|
| `path` | Show config file location (`path` and `exists` in JSON) |
| `list` | Show all current settings |
| `get <key>` | Get a specific value |
| `set <key> <value>` | Set a value |
| `unset <key>` | Remove a key |
| `reset` | Reset all global settings to their defaults after confirmation (`--yes` skips the prompt) |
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

# Set a custom key as a string
xirang config set user.name "My Name" --string --allow-unknown

# Remove a custom setting
xirang config unset user.name

# Reset all configuration
xirang config reset --yes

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

**PowerShell:** `xirang completion install powershell` installs only `XirangCompletion.ps1`. Run the printed command to load it now, or add that command once to your PowerShell profile (`$PROFILE`) for future sessions. If you use both Windows PowerShell and PowerShell 7, choose which profiles to update. Remove the import yourself when you run `xirang completion uninstall powershell`. Neither operation reads or edits profiles or requires a PowerShell executable. In JSON mode, both return the instructions in `data.instructions`.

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
| `2` | Invalid input to `xirang quality` commands |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `XIRANG_CONCURRENCY` | Default concurrency for bulk checks (default: 6) |
| `EDITOR` or `VISUAL` | Editor for `xirang config edit` |
| `NO_COLOR` | Disable color output when set |

---

## Related Documentation

- [Stage Skills](commands.md) - Managed Agent stage entry points
- [Stage Sequences](workflows.md) - Common stage sequences and when to use them
- [Getting Started](getting-started.md) - First-time setup guide

### Record and Candidate results

`xirang candidate init` creates the active Candidate at `.xirang/candidate/`. Choose exactly one starting point: `--current` for the current Semantic Model, `--clean` for an empty model, or `--from <path>` for the three partitions in another directory. It fails if a Candidate already exists.

`xirang record rename <filename> <new-filename>` renames an active Record. `xirang record discard <filename>` deletes one. Neither asks for confirmation, so the Agent needs your authorization first.

Record identity is its exact contained filename, including case. Agent edits use structured CLI operations. A Decision Record must use the current `entity: decision-record` header and `schemaVersion: 5` YAML body (`context`, `entries`, `structure`); older or malformed documents are rejected without being rewritten. Format diagnostics point to the applicable current template: `record.md` for a complete document, `record-create.yaml` for create input, or `record-update.yaml` for an update patch. JSON diagnostics expose the path as `repair.templatePath`.

```bash
xirang record create design.md --from payload.json --json
xirang record show design.md --entry A --entry C --json
xirang record update design.md --from patch.json --json
xirang record update design.md --from patch.json --diff --json
xirang record status design.md --json
xirang record check design.md --structure --json
xirang record update design.md --refresh-baseline
xirang record bind design.md --change example --json

xirang status example --json
```

Binding sets ownership only: a Change can have several active Records, and each Record can belong to only one Change. `record list --json` shows `binding.state`, `binding.change` when bound, and entry counts by decision. `record show --entry` marks a partial selection and gives the total entry count. Updates and binding are silent on success by default; `record update --diff` returns the current update’s differences. Updates do not require a revision number or digest. Concurrent Xirang Record writers do not overwrite each other; retry `RECORD_WRITE_BUSY` once the other operation has finished. If releasing the lock fails, `RECORD_LOCK_CLEANUP` warns without replacing the operation result; remove the leftover lock only after verifying no writer is active. Concurrent writes from outside the CLI are not supported. Renaming preserves the binding. An explicitly authorized discard removes the active Record and its binding without creating an archive copy.

`status example --json` lists bound Records by exact filename in `data.records`, an empty list when unbound. `--no-quality` leaves this list available. `--no-records` skips the list. Every Archive mode moves active bound Records unchanged.

`record status` reports `filename`, `modelChanged`, and the optional `baseCommit` from creation or the last explicit refresh. Only the effective working-tree Semantic Model determines `modelChanged`, including uncommitted changes. The commit is a reference, not proof of the working-tree state. `record check` reports `checks.modelChanged` when comparison is possible. A change alone prompts review but does not fail validation. Invalid structure or a damaged model still fails. Use `record check <filename> --structure` to include a structural comparison even when the check fails.

Review any impact on decisions before running `record update <filename> --refresh-baseline`. Ordinary edits, binding, renaming and format repair leave the baseline intact. Refresh alone preserves decisions; combine it with `--from <patch>` or pipe a patch to update both atomically. An invalid patch fails the whole operation. Refresh omits `baseCommit` when no Git commit is available.

For an active v4 Record, read `xirang record repair <filename> --json`. Prepare a complete v5 document without `relatedIdentities` or the trailing snapshot, preserving the original fingerprint, binding, context, entries and structure. Do not invent a commit. Submit it with `xirang record repair <filename> --digest <digest> --from <candidate>`. Review the current model before refreshing a historical fingerprint. Do not rewrite archived Records or reviewed Build snapshots.

`xirang check example --json` compares every confirmed structure field in every bound Decision Record with the compiled target. Unspecified fields remain free. Mismatches identify the Record, object and field. Propose reviews the actual commitments and acceptance outcomes. Batch checking applies the same checks.

For Build, review the Candidate against the latest Decision Record selected for that Build. Copy its original bytes to `records/<filename>` inside the Candidate, preserving filename case and line endings. The Candidate may have at most one such snapshot. Candidate validation checks the copied source format, Build context and confirmed structure. Status reports completeness and counts without validating. Successful validation returns `valid` and `reviewDigest`; failures report error counts by source without a digest. The digest binds Candidate file paths and bytes, including `candidate.yaml`; the comparison with the current Semantic Model does not affect it. Add `candidate check --comparison --json` for comparison and inventory, or `candidate status --inventory --json` for inventory and history statistics. Promotion retains the reviewed provenance in history and deletes the active Record only when its exact filename and bytes still match. `candidate promote --json` reports `data.historyPath` and, when provenance was promoted, the cleanup status under `data.record`. If promotion fails, the diagnostic reports that no active Decision Record was removed.
