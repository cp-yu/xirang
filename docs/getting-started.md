# Getting Started

This guide explains how Xirang works after you've built and initialized it. For source installation instructions, see [Installation](installation.md).

## How It Works

Xirang helps you and your Agent agree on what to build, record that intent and assess the implementation against it. You can also reconcile an existing implementation with the Semantic Model through Snack.

**Default quick path:**

```text
xirang-propose ──► xirang-apply-change ──► xirang-archive-change
```

Start with Propose when the design is ready; use Explore first if a design question needs investigation. The `xirang-archive-change` skill guides authorized delivery through `xirang archive`, which checks and applies the Semantic Delta in the same call that archives the Change. Explicit abandonment archives the Change without applying its Delta.

## What Xirang Creates

`xirang setup` creates the workspace with project configuration, shared references and `changes/archive/`. Build or your first delivered Change creates the Semantic Model. After setup and some project work, the workspace can look like this:

```
.xirang/
├── model/              # The Semantic Model
│   ├── metamodel/      # Element Kinds and Relationship Kinds
│   ├── elements/       # Element Declarations with their Contracts
│   └── relationships/  # Typed Relationships between Elements
├── changes/            # Active Changes and archive history
│   ├── archive/
│   └── <change-name>/
│       ├── proposal.md # Change Plan
│       ├── design.md
│       ├── tasks.md
│       ├── metamodel/  # Semantic Delta (only partitions with changes)
│       ├── elements/
│       └── relationships/
├── references/         # Shared Agent workbench references
├── candidate/          # Optional active Candidate
├── history/            # Includes Semantic Model Build history
└── config.yaml         # Project configuration
```

**Three key directories:**

- **`model/`** - The three-partition Semantic Model: `metamodel/` (Element and Relationship Kinds), `elements/` (Element Declarations and their Contracts), and `relationships/`. Each Markdown unit declares its `entity` and stable `identity` in frontmatter; file positions are organizational only.

- **`changes/`** - Each complete Change under `.xirang/changes/<name>/` includes the Change Plan and a Semantic Delta. The Delta uses `ADDED`, `MODIFIED` and `REMOVED` operations across the three partitions, or `.delta-noop` if no semantic change is needed. The current Semantic Model and the Delta together determine the Expected Semantic Model.

- **`candidate/`** - Optional active Project Build Candidate that can be promoted atomically into the Semantic Model.

## Understanding Artifacts

A complete Change contains these artifacts:

| Artifact | Purpose |
|----------|---------|
| `proposal.md` | Why the improvements matter, their scope and impact |
| `design.md` | Solution, constraints and Acceptance Criteria |
| `metamodel/`, `elements/`, `relationships/` | Semantic Delta units with `ADDED`, `MODIFIED` or `REMOVED` operations; use `.delta-noop` instead for an empty Delta |
| `tasks.md` | Implementation goals, verification directions and any Required Corrections |

**Artifact dependencies:**

```text
proposal.md ──► design.md ──► Semantic Delta ──► tasks.md
```

These dependencies govern drafting, not the order of implementation work. When implementation reveals a need to change the agreed design, return to Propose to revise the Plan. Revise the Semantic Delta only if the enduring requirements are no longer expressed accurately.

## How Semantic Delta Units Work

Semantic Delta units are the key concept in Xirang. They show what's changing relative to your current Semantic Model.

### The Format

Delta units use `## ADDED/MODIFIED/REMOVED Sections` headings for Section changes. This example changes only Sections of the existing `auth` Element; its Declaration is not modified.

```markdown
---
entity: element-declaration
identity: auth
kind: capability
parent: root
title: Authentication
definition: Authenticates users and manages their sessions.
---

## ADDED Sections

### Section: Two-Factor Authentication
When a user with two-factor authentication enabled submits valid credentials, the system MUST present a one-time password challenge.

## MODIFIED Sections

### Section: Session Timeout
The system SHALL expire sessions after 30 minutes of inactivity.

## REMOVED Sections

### Section: Remember Me
```

A REMOVED entry names the Section only; it does not carry a description or a reason for removal. In Delta headings, use `### Section: <name>` without Markdown closing hashes, so the heading identifies the exact Section.

### What Happens on Archive

When you authorize delivery with `xirang archive <change>`, the CLI checks and applies the Semantic Delta to the current Semantic Model. For Section changes:

1. **ADDED** Sections are appended to the Element Contract
2. **MODIFIED** Sections replace the existing version
3. **REMOVED** Sections are deleted from the Contract

Delivered Changes move to `.xirang/changes/archive/` for audit history. To abandon a Change without applying its Delta, use `xirang archive <change> --abandon`. It moves to `.xirang/changes/archive/abandoned/` and leaves the Semantic Model and implementation unchanged.

## Example: Your First Change

Let's walk through adding dark mode to an application. This example assumes the Semantic Model already has a `ui` Element of kind `capability`, under the Project Root `root`.

### 1. Form the Change

```text
You: Propose add-dark-mode from our agreed design: follow the system theme
     until I choose a theme in settings, and remember that choice.

AI:  Created .xirang/changes/add-dark-mode/ with proposal.md, design.md,
     tasks.md and the Semantic Delta in elements/ui.md.
     The CLI checks passed. I inferred that the existing React context can
     apply the theme across pages; that approach is in design.md.
     The Plan covers navigation and reload, and the Expected Semantic Model
     preserves the agreed default and saved choice. Ready for Apply.
```

### 2. What Gets Created

**proposal.md** - Captures the intent:

```markdown
# Proposal: Add Dark Mode

## Why
Users want a less glaring interface at night without selecting a theme every time.

## Improvement Goals
- **Theme selection**: Follow the system preference until the user chooses a theme in settings. Remember that choice. Per-page overrides are out of scope.

## Impact
The settings screen and all themed pages are affected.
```

**design.md** - Explains the solution:

```markdown
## Solution
Use the existing React context and CSS custom properties to update all pages at once. For `ui` / Section "Theme Selection", read the saved choice from localStorage before consulting the system preference.

## Acceptance Criteria
Start with a dark system theme and no saved choice. Choose light, navigate to another page and reload. The interface should start dark, switch immediately and stay light.
```

**`elements/ui.md`** - Delta showing a new Section on `ui`:

```markdown
---
entity: element-declaration
identity: ui
kind: capability
parent: root
title: User Interface
definition: Presents settings and application controls.
---

## ADDED Sections

### Section: Theme Selection
The system SHALL allow users to choose between light and dark themes.

- Clicking the theme toggle switches the theme immediately and persists the preference across sessions.
- With no saved preference, the system's preferred color scheme is used on load.
```

**tasks.md** - Tracks the outcome:

```markdown
## Goals

- [ ] G1: Implement theme selection in settings
  - Proposal: Theme selection
  - Design: Read the saved choice before consulting the system preference
  - Contract: `ui` / Section "Theme Selection"
  - Verify: The toggle switches themes immediately, survives reload, and uses the system preference when no choice is saved.
```

### 3. Implement

```
You: Implement add-dark-mode.

AI:  Implemented the theme toggle. I checked the system default without a
     saved choice, the immediate theme switch, and persistence through
     navigation and reload. G1 is complete. The independent Reviewer also
     checked how the unchanged page layout reads the shared theme state.
     The Overall Review is complete and no findings are outstanding.
```

The Agent chooses how to verify the outcomes described in `Verify:` and the Acceptance Criteria. It follows applicable project requirements; the example does not prescribe a test technique or the order of checks. If the agreed design needs a revision, Propose presents the updated Change to you and Apply resumes only when the whole Change is ready and implementation remains authorized.

### 4. Archive

```
You: Deliver and archive add-dark-mode.

AI:  Applied the Semantic Delta and archived the Change at
     .xirang/changes/archive/2025-01-24-add-dark-mode/.
```

The delivery request authorizes applying the Semantic Delta; there is no separate Delta acceptance step. If delivery has outstanding gaps, the Agent discloses them and confirms that you still want to deliver in that state. See [Archive in the CLI Reference](cli.md#xirang-archive) for command behavior and recovery precautions.

## Verifying and Reviewing

Inspect the active Change before delivery:

```bash
# List active Changes
xirang list

# Read the Change overview and proposal
xirang show add-dark-mode

# Check the Delta, Expected Semantic Model, tasks and bound Decision Records
xirang check add-dark-mode

# Inspect the changed objects or read all target Sections of the ui Element
xirang expected add-dark-mode
xirang expected add-dark-mode ui
```

CLI checks do not establish that the implementation meets the requirements (Verification) or works for users in its intended context (Validation). Apply assesses both with evidence; an independent Reviewer grounds findings in the reviewed commit and follows relevant callers and dependencies, even when their files are unchanged. See [Stage Sequences](workflows.md#standard-change) for Review and delivery conditions.

## Next Steps

- [Stage Sequences](workflows.md) - Common stage sequences and when to use them
- [Stage Skills](commands.md) - Installed stage entry points
- [Concepts](concepts.md) - Deeper understanding of Contracts, Changes, and artifacts
- [Customization](customization.md) - Make Xirang work your way
