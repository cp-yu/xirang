---
purpose: Express the semantics this Change adds, modifies, or removes.
compilationRole: Semantic Delta compiled against the current Semantic Model.
content:
  includes:
    - Semantic Delta entries across elements, metamodel, and
      relationships.
  excludes:
    - Motivation, implementation decisions, rationale, task planning, change-log
      narration, and Agent reasoning.
writePolicy: agent-authored
validation:
  - xirang check <name>
---
Create or reconcile the Change's Semantic Delta across `elements/`, `metamodel/`, and `relationships/`.

Reuse the identities of existing semantic objects. Before modifying or removing a Section, check its text in the current Semantic Model.

Use the template as a format reference for each unit. If no Semantic Delta is required, create only `.delta-noop`; otherwise remove the marker if present.

Author units by self-declared entity type:
- Frontmatter declares `entity`; the partition does not determine entity type.
- element-declaration: identity, kind, parent, definition
- element-kind: identity, contract; optional root, parents, children
- relationship-kind: identity; optional sourceKinds, targetKinds
- Every identity uses `[A-Za-z0-9._-]+`, never a path separator, and must not encode parent hierarchy.
- Default filenames are organizational conventions only; unchanged partitions stay empty.

Apply Delta semantics per entry:
- `operation: ADDED` creates the object and carries its complete content. `MODIFIED` changes only the fields written with it; `null` removes an optional field. `REMOVED` deletes the object and carries only `entity` and `identity`.
- Element Contract target content is `## Contract`; Delta Section entries factor operation into `## ADDED Sections`, `## MODIFIED Sections`, and `## REMOVED Sections` sections.
- ADDED and MODIFIED Sections contain the complete target Section with a canonical `### Section:` header and a free body; REMOVED names only the Section.
- Express a rename as a REMOVED Section with the old title and an ADDED Section with the new title and complete target content.
- When only Contract entries change, write only `entity` and `identity` in the frontmatter. When only the Declaration changes, leave the body empty.

Follow partition-specific rules:
- `elements/` units combine one Element Declaration entry with zero or more Section entries. A Section identity is `<element identity>#<title>` globally and only `<title>` within its unit; complete concept identity and scope prose belongs only in `definition`.
- `metamodel/` units contain one Element Kind or Relationship Kind entry.
- `relationships/` YAML contains `{operation, source, kind, target}` entries, has no description field, and does not support `MODIFIED` because the three identity fields are its complete content.

A Delta includes only changed Sections; CLI checks the complete Expected Contract.

Route motivation to `proposal.md`, decisions to `design.md`, and implementation work to `tasks.md`. Validate with the commands from `definition.validation`, and do not add placeholders, empty Delta sections, or process notes to authored units.

## Template

<!-- elements/<identity>.md -->
```markdown
---
operation: ADDED
entity: element-declaration
identity: <identity>
kind: <element-kind identity>
parent: null
definition: <complete target definition>
---

## ADDED Sections

### Section: <name>
<normative target-state commitment; body is free — any carrier, any sub-headings>
```

<!-- elements/<identity>.md, changing only a Section -->
```markdown
---
entity: element-declaration
identity: <identity>
---

## MODIFIED Sections

### Section: <existing name>
<complete target content>
```

<!-- metamodel/<kind identity>.md -->
```markdown
---
operation: ADDED
entity: element-kind
identity: <kind identity>
contract: required
---

<shared target-state semantics>
```

<!-- relationships/<relationship kind identity>.yaml -->
```yaml
relationships:
  - operation: ADDED
    source: <source element identity>
    kind: <relationship kind identity>
    target: <target element identity>
```
