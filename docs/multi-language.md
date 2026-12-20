# Multi-Language Guide

Configure Xirang to generate artifacts in languages other than English.

## Quick Setup

Set `proseLanguage` in your `.xirang/config.yaml`:

```yaml
schema: semantic-model
proseLanguage: pt-BR

context: |
  Tech stack: TypeScript, React, Node.js
```

That localizes natural-language prose in generated Xirang artifacts through the shared config projection pipeline. Template headings, IDs, schema keys, relation types, file paths, commands, and code identifiers remain unchanged.

## Language Examples

### Portuguese (Brazil)

```yaml
proseLanguage: pt-BR
```

### Spanish

```yaml
proseLanguage: es
```

### Chinese (Simplified)

```yaml
proseLanguage: zh-CN
```

### Japanese

```yaml
proseLanguage: ja
```

### French

```yaml
proseLanguage: fr
```

### German

```yaml
proseLanguage: de
```

## Tips

### Handle Technical Terms

Decide how to handle technical terminology:

```yaml
proseLanguage: ja

context: |
  Keep technical terms like "API", "REST", and "GraphQL" in English.
```

### Combine with Other Context

Language settings work alongside your other project context:

```yaml
schema: semantic-model
proseLanguage: pt-BR

context: |
  Tech stack: TypeScript, React 18, Node.js 20
  Database: PostgreSQL with Prisma ORM
```

## Verification

To verify your language config is working:

```bash
# Check the effective language for artifact prose
xirang config project --select proseLanguage --json

# Read the guidance for writing a proposal
xirang hooks --read proposal.before
```

## Related Documentation

- [Customization Guide](./customization.md) - Project configuration options
- [Stage Sequences Guide](./workflows.md) - Stage sequences and common Change paths
