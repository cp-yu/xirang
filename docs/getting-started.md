# Getting Started

This guide explains how Xirang works after you've built and initialized it. For source installation instructions, see [Installation](installation.md).

## How It Works

Xirang helps you and your AI coding assistant agree on what to build before any code is written.

**Default quick path:**

```text
xirang-propose ──► xirang-apply-change ──► xirang-archive-change
```

Xirang installs a fixed managed workflow surface. The `xirang-archive-change` skill guides delivery through `xirang archive`, which applies the validated Semantic Delta in the same call that archives a Change. An explicitly abandoned Change can be archived without applying its Delta.

## What Xirang Creates

`xirang setup` creates `.xirang/` with project configuration, references and an empty `changes/` directory. Project Build or your first Change creates the Semantic Model. Project Build may also create one active Candidate and durable history:

```
.xirang/
├── model/              # The formal Semantic Model
│   ├── metamodel/      # Element and relationship kinds
│   ├── elements/       # Element Declarations with their Contracts
│   ├── relationships/  # Typed semantic relationships
│   └── views/          # Authored views
├── changes/            # Proposed Semantic Deltas
│   └── <change-name>/
│       ├── proposal.md
│       ├── design.md
│       ├── tasks.md
│       ├── metamodel/
│       ├── elements/
│       ├── relationships/
│       └── views/
├── candidate/          # Optional active Project Build Candidate
├── history/            # Promotion and retired-workspace audit evidence
└── config.yaml         # Project configuration
```

**Three key directories:**

- **`model/`** - The four-partition Semantic Model: `metamodel/` (Element and Relationship Kinds), `elements/` (Element Declarations and their Contracts), `relationships/`, and `views/`. Each Markdown unit declares its `entity` and stable `identity` in frontmatter; file positions are organizational only.

- **`changes/`** - Proposed Semantic Deltas. Each change mirrors the four partitions under `.xirang/changes/<name>/` with `ADDED`/`MODIFIED`/`REMOVED` operations. Combined validation constructs the Expected Semantic Model before delivery.

- **`candidate/`** - Optional active Project Build Candidate that can be promoted atomically into the Semantic Model.

## Understanding Artifacts

Each change folder contains artifacts that guide the work:

| Artifact | Purpose |
|----------|---------|
| `proposal.md` | Why the improvements matter, their scope and impact |
| `design.md` | Solution, constraints and verification strategy |
| `metamodel/`, `elements/`, `relationships/`, `views/` | Semantic Delta units showing ADDED/MODIFIED/REMOVED operations |
| `tasks.md` | Implementation goals, verification directions and any Required Corrections |

**Artifacts build on each other:**

```
proposal ──► design ──► delta ──► tasks ──► implement
   ▲          ▲          ▲                    │
   └──────────┴──────────┴────────────────────┘
            update as you learn
```

You can always go back and refine earlier artifacts as you learn more during implementation.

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

When you deliver a Change with `xirang archive <change>`, the Semantic Delta is applied to the Formal model:

1. **ADDED** Sections are appended to the Element Contract
2. **MODIFIED** Sections replace the existing version
3. **REMOVED** Sections are deleted from the Contract

Delivered Changes move to `.xirang/changes/archive/` for audit history. To keep a Change without applying its Delta, use `xirang archive <change> --abandon`; it moves to `.xirang/changes/archive/abandoned/` and leaves the Formal model unchanged.

## Example: Your First Change

Let's walk through adding dark mode to an application. This example assumes the Formal model already has a `ui` Element of kind `capability`, under the Project Root `root`.

### 1. Start the Change (Default)

```text
You: Propose a change called add-dark-mode.

AI:  Created .xirang/changes/add-dark-mode/
     ✓ proposal.md — why we're doing this, what's changing
     ✓ design.md    — solution and verification
     ✓ elements/ui.md — Semantic Delta for the existing ui Element
     ✓ tasks.md     — implementation goal and verification direction
     Ready for implementation!
```

### 2. What Gets Created

**proposal.md** - Captures the intent:

```markdown
# Proposal: Add Dark Mode

## Why
Users want a less glaring interface at night without selecting a theme every time.

## What Changes
- **Theme selection**: Follow the system preference until the user chooses a theme in settings. Remember that choice.

## Impact
The settings screen and all themed pages are affected. Per-page overrides are out of scope.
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

AI:  Implemented the theme toggle, persistence, and the system default.
     ✓ G1: Theme Selection verification passed.
```

If the solution or requirements need to change, return to Propose and reconcile the Plan and Semantic Delta before resuming implementation.

### 4. Archive

```
You: Deliver and archive add-dark-mode.

AI:  There is no independent full Review yet. Should I obtain one before delivery?

You: Yes, review add-dark-mode first.

AI:  The Reviewer checked the implementation and I resolved the findings.

You: Deliver and archive add-dark-mode.

AI:  Applied the Semantic Delta and archived the Change at
     .xirang/changes/archive/2025-01-24-add-dark-mode/.
```

Your Semantic Delta is now part of the Semantic Model, documenting how your system works.

Only one archive can commit at a time in a workspace. Let Archive finish before editing or moving the selected Change, its destination, or any Formal files it writes. Archive does not recover interrupted work automatically. Before retrying, inspect `.xirang/model/` and the active and archived Change directories, including any `.archive-source-*` holding directory or `.xirang-sync-*` Formal staging directory named in a warning. An `.archive-lock-*` marker does not block retry when the local PID no longer exists or can be identified as a different process. If a marker still blocks Archive, inspect the workspace and remove it only after confirming its owner is no longer running.

## Verifying and Reviewing

Use the CLI to check on your changes:

```bash
# List active changes
xirang list

# View change details
xirang show add-dark-mode

# Validate the Semantic Delta and Expected Semantic Model
xirang check add-dark-mode

# Semantic Browser
xirang view
```

## Next Steps

- [Workflows](workflows.md) - Common patterns and when to use each workflow
- [Workflow Skills](commands.md) - Installed workflow entry points
- [Concepts](concepts.md) - Deeper understanding of Contracts, Changes, and artifacts
- [Customization](customization.md) - Make Xirang work your way
