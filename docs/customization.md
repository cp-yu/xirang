# Customization

## Project Configuration

The `.xirang/config.yaml` file is the easiest way to customize Xirang for your team. It lets you:

- **Set document prose language** - Tell Xirang which language to use for natural-language artifact body text
- **Inject project context** - Make project background available to the Agent
- **Add per-artifact rules** - Scope authoring rules to their matching Change artifact

### Quick Setup

```bash
xirang setup
```

Setup creates `.xirang/config.yaml` and installs both built-in extensions. Only `git` is enabled by default. The Agent uses existing Semantic Model terms even without extensions.

To prefer established industry terms in Explore, Propose and Build, set `extensions: [git, terminology]`. The Agent needs your agreement to change an existing term. In Explore and Propose, the extension also asks the Agent to check for differences before self-review. This is an LLM judgment, not a CLI check; it can miss differences. The list replaces the default: `[terminology]` disables `git`. Keep any project directories in the list, using `./terminology` for a local directory of that name.

After upgrading, run `xirang update` and then `xirang setup --tools none` before enabling `terminology`. Only setup installs or refreshes built-in extensions. See [CLI setup and update](cli.md) for file ownership and recovery.

Merge the following fields into `.xirang/config.yaml`. If `hooks` already exists, add the listed points under the existing key.

```yaml
# Fields to merge into .xirang/config.yaml
proseLanguage: zh-CN

context: |
  Tech stack: TypeScript, React, Node.js, PostgreSQL
  API style: RESTful, documented in docs/api.md
  Testing: Jest + React Testing Library
  We value backwards compatibility for all public APIs

hooks:
  proposal.before:
    - Include rollback plan
    - Identify affected teams
  semantic-delta.before:
    - Use Given/When/Then format
    - Reference existing patterns before inventing new ones
```

`.xirang/config.yaml` stays intentionally small. Xirang validates and normalizes supported fields for effective configuration queries.

`proseLanguage` only applies to natural-language prose in Xirang artifacts. Template headings, IDs, schema keys, relation types, file paths, commands, and code identifiers stay in their canonical form.

### How It Works

Xirang uses one package-owned Change artifact definition. `schema: semantic-model` remains a supported project configuration field; it does not select a different execution process. New Changes do not contain `.xirang.yaml`, and existing per-Change files are ignored.

Run `xirang config project --json` to inspect effective configuration. To read only the values needed for a particular artifact:

```bash
xirang config project --select proseLanguage --select context --json
xirang hooks --read proposal.before
```

The relevant skill and `.xirang/references/artifacts/<id>.md` provide static guidance. The CLI returns current values and diagnostics, not a combined writing prompt.

Each stage and Subagent reads its hook point before starting work. That read fails, listing the problems, when something would stop the work later, such as a missing project configuration, extension guidance file or review guidance file, even one for a later step. Fix them and read again; `xirang config check` reports the whole configuration.

For Archive's Git follow-up, `xirang config project --select git --json` returns the effective merge and branch-retention policies even without project configuration. The defaults are `no-ff` and `deleteAfterArchive: false`; explicit valid settings override them. Set `git.commitGuide` to provide project-specific commit guidance.

## See Also

- [CLI Reference: Change Management Commands](cli.md#change-management-commands)
